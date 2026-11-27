from functools import reduce
from core.grammar import is_nonempty, TreeGrammar
from core.parser import D, Choice, Parser, delta, image
from core.lexing.lexing import LexerSpec
from typing import Callable
from time import perf_counter


class RealizabilityChecker:
    def __init__(
        self,
        constraint: Callable[[TreeGrammar], TreeGrammar],
        initial_parser: Parser,
        lexerspec: LexerSpec,
    ):
        self.constraint = constraint
        self.parser = initial_parser
        self.lexerspec = lexerspec
        self.reset_timings()

    def reset_timings(self):
        """Reset per-task seconds; leave parser, lexer and rewrite caches intact."""
        self.timings = {
            "lexing_time": 0.0,
            "parsing_time": 0.0,
            "syntax_conversion_time": 0.0,
            "type_constraint_time": 0.0,
            "nonempty_time": 0.0,
        }

    def realizable(self, prefix: str, final: bool = False) -> bool:
        """
        Checks if a prefix is realizable.
        If final is True, the prefix must be a complete program.
        """
        started = perf_counter()
        try:
            lexes = self.lexerspec.lex(prefix, final)
        finally:
            self.timings["lexing_time"] += perf_counter() - started

        started = perf_counter()
        try:
            prefix_space = Choice.of(
                reduce(lambda parser, token: D(token, parser), lex, self.parser)
                for lex in lexes
            )
            if final:
                prefix_space = delta(prefix_space)
        finally:
            self.timings["parsing_time"] += perf_counter() - started

        started = perf_counter()
        try:
            trees = image(prefix_space)
        finally:
            self.timings["syntax_conversion_time"] += perf_counter() - started

        started = perf_counter()
        try:
            constrained_prefix_space = self.constraint(trees)
        finally:
            self.timings["type_constraint_time"] += perf_counter() - started

        started = perf_counter()
        try:
            return is_nonempty(constrained_prefix_space)
        finally:
            self.timings["nonempty_time"] += perf_counter() - started
