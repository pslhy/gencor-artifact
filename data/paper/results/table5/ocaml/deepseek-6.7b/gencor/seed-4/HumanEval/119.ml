
let rec match_parens (lst : string list) : string =
  match lst with
  | [] -> "No"
  | [s] -> if List.length (String.to_seq s |> List.of_seq) = List.length (String.to_seq s |> List.of_seq) / 2 then "Yes" else "No"
  | h::t ->
      let check_balanced (s : string) : bool =
        let rec inner (count : int) (str : char list) : bool =
          match str with
          | [] -> count = 0
          | h::t -> if h = '(' then inner (count + 1) t
                    else if h = ')' then if count = 0 then false else inner (count - 1) t
                    else inner count t
        in inner 0 (String.to_seq s |> List.of_seq)
      in
      if check_balanced h then "Yes" else match_parens t

let test1 = match_parens ["()("; ")"]
let test2 = match_parens [")"; ")"]

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     You are given a list of two strings, both strings consist of open *)
(*     parentheses '(' or close parentheses ')' only. *)
(*     Your job is to check if it is possible to concatenate the two strings in *)
(*     some order, that the resulting string will be good. *)
(*     A string S is considered to be good if and only if all parentheses in S *)
(*     are balanced. For example: the string '(())()' is good, while the string *)
(*     '())' is not. *)
(*     Return 'Yes' if there's a way to make a good string, and return 'No' otherwise. *)
(*     Examples: *)
(*     >>> match_parens ["()("; ")"] *)
(*     "Yes" *)
(*     >>> match_parens [")"; ")"] *)
(*     "No" *)
