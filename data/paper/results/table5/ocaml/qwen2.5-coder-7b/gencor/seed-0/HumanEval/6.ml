
let rec parse_nested_parens (paren_string : string) : int list = 
  let rec parse_group group max_depth current_depth = 
    match group with 
    | [] -> max_depth
    | '(' :: rest -> 
        let new_depth = current_depth + 1 in 
        let new_max = max max_depth new_depth in 
        parse_group rest new_max new_depth
    | ')' :: rest -> parse_group rest max_depth (current_depth - 1)
    | _ :: rest -> parse_group rest max_depth current_depth
  in 
  let split_groups str = 
    let rec loop current_group result = 
      match current_group with 
      | [] -> List.rev result
      | ' ' :: rest -> loop rest ("" :: result)
      | x :: rest -> loop rest ((string_of_int(int_of_char x)) :: result)
    in 
    loop str []
  in 
  let groups = split_groups paren_string in 
  List.map (parse_group [] 0 0) groups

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
