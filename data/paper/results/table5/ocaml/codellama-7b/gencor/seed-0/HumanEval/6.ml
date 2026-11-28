
let rec parse_nested_parens (paren_string : string) : int list =
  match paren_string with
  | "" -> []
  | '(' :: tail ->
    let num_open_parens = String.length (String.sub paren_string 0 (String.index_from paren_string 0 '(')) in
    let num_close_parens = String.length (String.sub paren_string 0 (String.index_from paren_string 0 ')')) in
    let nesting_level = num_open_parens - num_close_parens in
    num_open_parens :: parse_nested_parens (String.sub paren_string (String.length tail) (String.length paren_string))
  | _ -> []

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Input to this function is a string represented multiple groups for nested parentheses separated by spaces. *)
(*     For each of the group, output the deepest level of nesting of parentheses. *)
(*     E.g. (()()) has maximum two levels of nesting while ((())) has three. *)
(*     >>> parse_nested_parens "(()()) ((())) () ((())()())" *)
(*     [2; 3; 1; 3] *)
