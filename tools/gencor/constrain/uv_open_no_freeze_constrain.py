"""Retain successful name occurrences while preserving uv_open's selector."""
from constrain.undefined_variable_constrain import (
    BOUND,
    UNBOUND,
    NameCheck,
    UndefinedVariableConstrain,
    UndefinedVariableCheckResult,
    can_catch,
    has_throw,
)


class UVOpenNoFreezeConstrain(UndefinedVariableConstrain):
    """Do not retire a successful committed name from later checks.

    The parent still handles pending/throwable occurrences and new candidate
    terminals. Only occurrences absent from those pending lists are restored.
    Their bnd/ctx/future gates and extension hooks still apply at each trial.
    Analysis, LSP handoff, prefix leniency and import reservation are inherited.
    """

    def _reset_state(self):
        super()._reset_state()
        self.retained_names = []

    def on_accept(self, view, terminals):
        start = self.transduced_len
        super().on_accept(view, terminals)
        self.retained_names.extend(
            (start + i, terminal.value.strip())
            for i, terminal in enumerate(terminals)
            if terminal.type in self.attributed_symbols
        )

    def symbols_to_check(self, view, terminal_seq, last_forming=True):
        at_end = bool(terminal_seq and terminal_seq[-1].type == '$END')
        ignore = self.incremental_parser.base_parser.lexer_conf.ignore
        terminal_len = (sum(t.type not in set(ignore) | {'$END'} for t in terminal_seq)
                        if at_end else len(terminal_seq))
        if not at_end and terminal_seq and terminal_seq[-1].type in ignore:
            terminal_len -= 1
        total_len = self.transduced_len + terminal_len
        managed = {idx for idx, _ in self.to_be_open + self.can_throw}
        restored = []
        future_ctxs = None
        for index, name in self.retained_names:
            if index in managed:
                continue  # Preserve the parent's exact pending-name policy.
            n = total_len - index - 1
            if UNBOUND in self._get_nth_last_token_bnd(view, n):
                continue
            ctxs = self._get_nth_last_token_ctx(view, n)
            throwable = {ctx for ctx in ctxs if has_throw(ctx)}
            if throwable:
                if future_ctxs is None:
                    future_ctxs = self._future_terminal_ctxs(view)
                if any(can_catch(ctx, future) for ctx in throwable for future in future_ctxs):
                    continue
            restored.append((index, name))

        # Use the original selection code for bnd, qual, extension deferral,
        # forming-name leniency and new terminals. Roll back trial-only state
        # even if an attribute or backend call raises.
        original = self.to_be_open
        self.to_be_open = original + restored
        try:
            result = (self._symbols_at_end(view, terminal_seq, total_len) if at_end
                      else super().symbols_to_check(view, terminal_seq, last_forming))
        finally:
            self.to_be_open = original
        restored_ids = {index for index, _ in restored}
        self._add_stat('freeze_off_rechecks', sum(
            check.term_idx in restored_ids for check in result.name_checks
        ))
        return result

    def _symbols_at_end(self, view, terminal_seq, total_len):
        """Apply the same uv_open gates with non-shifting EOS offsets.

        Keep the original sequence for LSP cursors and extension EOS hooks.
        Ignored whitespace and $END have no attribute position in the parser.
        """
        checks = []
        for index, name in self.to_be_open:
            n = total_len - index - 1
            if UNBOUND in self._get_nth_last_token_bnd(view, n):
                continue
            if not self._skip_immediate_check(view, n, False):
                checks.append(NameCheck(index, name, qual=self._qual_of(view, n)))
        if self.can_throw:
            future_ctxs = self._future_terminal_ctxs(view)
            for index, name in self.can_throw:
                n = total_len - index - 1
                ctxs = self._get_nth_last_token_ctx(view, n)
                if any(can_catch(ctx, future) for ctx in ctxs for future in future_ctxs):
                    continue
                bnds = self._get_nth_last_token_bnd(view, n)
                if bnds == {BOUND} and not self._skip_immediate_check(view, n, False):
                    checks.append(NameCheck(index, name, qual=self._qual_of(view, n)))
        ignore = set(self.incremental_parser.base_parser.lexer_conf.ignore) | {'$END'}
        shifted = 0
        shifted_len = sum(t.type not in ignore for t in terminal_seq)
        for i, terminal in enumerate(terminal_seq):
            if terminal.type in ignore:
                continue
            n = shifted_len - shifted - 1
            shifted += 1
            if terminal.type not in self.attributed_symbols:
                continue
            if UNBOUND in self._get_nth_last_token_bnd(view, n):
                continue
            ctxs = self._get_nth_last_token_ctx(view, n)
            throwable = {ctx for ctx in ctxs if has_throw(ctx)}
            if throwable:
                future_ctxs = self._future_terminal_ctxs(view)
                if any(can_catch(ctx, future) for ctx in throwable for future in future_ctxs):
                    continue
            if not self._skip_immediate_check(view, n, False):
                checks.append(NameCheck(self.transduced_len + i, terminal.value.strip(),
                                        qual=self._qual_of(view, n)))
        checks.extend(self._extra_name_checks(view, terminal_seq, total_len))
        return UndefinedVariableCheckResult(terminal_seq, name_checks=checks)
