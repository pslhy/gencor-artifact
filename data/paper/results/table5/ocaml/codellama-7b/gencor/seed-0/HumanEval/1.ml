
let rec separate_paren_groups (paren_string : string) : string list =
  match paren_string with
  | "(" :: tl ->
    let (group, rest) =
      match tl with
      | "(" :: tr -> (separate_paren_groups (String.sub paren_string 1 (String.length paren_string - 2)) : string list), ")" :: []
      | ")" :: [] -> ([], [])
      | _ -> assert false
    in
    group :: separate_paren_groups rest
  | _ :: tl -> separate_paren_groups tl
  | [] -> []

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Input to this function is a string containing multiple groups of nested parentheses. Your goal is to *)
(*     separate those group into separate strings and return the list of those. *)
(*     Separate groups are balanced (each open brace is properly closed) and not nested within each other *)
(*     Ignore any spaces in the input string. *)
(*     >>> separate_paren_groups "( ) (( )) (( )( ))" *)
(*     ["()"; "(())"; "(()())"] *)
