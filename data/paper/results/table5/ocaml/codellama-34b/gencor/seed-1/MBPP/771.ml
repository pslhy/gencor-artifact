
let rec check_expression (exp : string) : bool =
    let is_balanced (c : char) =
        match c with
        | '(' | ')' | '[' | ']' | '{' | '}' -> true
        | _ -> false
    in
    let rec loop (exp : string) (open_brackets : 'a list) =
        match exp with
        | [] -> open_brackets = []
        | c :: cs ->
            if is_balanced c then
                if c = '(' || c = '[' || c = '{' then
                    loop cs (c :: open_brackets)
                else if open_brackets = [] then
                    false
                else
                    let (head, tail) = List.hd open_brackets in
                    if head = '(' && c = ')' || head = '[' && c = ']' || head = '{' && c = '}' then
                        loop cs tail
                    else
                        false
            else
                false
    in
    loop exp []

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check if the given expression is balanced or not. https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/ *)
