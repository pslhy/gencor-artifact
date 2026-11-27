"""sem-lark TypeScript TYPE-constrained decoder constrainer.

Uses ``TypeSemanticConstrain`` with the shared sem-lark candidate driver.
Still-forming keywords and punctuation operators get complete, grammar-defined
trial values so source reconstruction and the type checker see the same reading
as the parser. Only the actual decoded text is committed.

Wired from gencor/gencor.py for mode ``sem_type`` (the new sem-lark type path);
TypeScript checks use the shared sem-lark candidate driver.
"""

import interegular
from lark import Token

from constrainers.semantic_constrainer import SemanticGrammarConstrainer
from constrain.type_constrain import TypeSemanticConstrain


_OPERATOR_CHARS = frozenset("+-*/%<>=!&|^~?.:")


def _operator_spellings(terminals):
    """Read finite punctuation-operator languages from the live grammar.

    Identifiers, numbers, literals and comments keep their existing prefix
    checks. Never enumerate an infinite regex or a large finite character set.
    This is independent of the cached transducer, whose terminal definitions
    are not retained when unpickled.
    """
    result = {}
    for terminal in terminals:
        if terminal.pattern.type == "str":
            spellings = (terminal.pattern.value,)
        else:
            fsm = interegular.parse_pattern(terminal.pattern.to_regexp()).to_fsm()
            try:
                if fsm.cardinality() > 64:
                    continue
            except OverflowError:
                continue
            strings = tuple(fsm.strings())
            if not all(all(isinstance(c, str) and c in _OPERATOR_CHARS
                           for c in chars) for chars in strings):
                continue
            spellings = tuple("".join(chars) for chars in strings)
        if spellings and all(s and set(s) <= _OPERATOR_CHARS for s in spellings):
            result[terminal.name] = tuple(sorted(spellings, key=lambda s: (len(s), s)))
    return result


class TypeSemanticGrammarConstrainer(SemanticGrammarConstrainer):
    def __init__(self, model_name, tokenizer, incremental_parser):
        super().__init__(model_name, tokenizer, incremental_parser)
        self._operator_spellings = _operator_spellings(self.terminals)
        self._keyword_spellings = {
            terminal.name: (terminal.pattern.value,)
            for terminal in self.terminals
            if terminal.pattern.type == "str"
            and terminal.pattern.value.isidentifier()
        }

    def make_semantic_constrain(self):
        return TypeSemanticConstrain(self.incremental_parser)

    def _realizable_tokens(self, realizable, remainder):
        prefix = remainder.lstrip()
        leading = remainder[:len(remainder) - len(prefix)]
        for term in realizable:
            spellings = (self._operator_spellings.get(term.type)
                         or self._keyword_spellings.get(term.type))
            if not spellings or not prefix:
                yield Token(term.type, remainder)
                continue
            # Each interpretation gets a matching, complete value in BOTH the
            # parser trial and semantic terminal_seq. TYPEOF with remainder 't'
            # tries 'typeof'; EQUALITY_OP with '=' tries '==' and '==='.
            # A boundary after '=' cannot match these prefixes and cannot be
            # turned into a comparison. Completed terminals are checked by step().
            for spelling in spellings:
                if spelling.startswith(prefix):
                    yield Token(term.type, leading + spelling)
