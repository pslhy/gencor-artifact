
let rec get_Inv_Count (arr : int list) : int =
  let rec merge_List (left : int list) (right : int list) (inv_Count : int) =
    match (left, right) with
    | ([], _) -> inv_Count
    | (_, []) -> inv_Count
    | (x::xs, y::ys) when x <= y -> 
         merge_List xs right inv_Count
    | (x::xs, y::ys) -> 
         merge_List xs ys (inv_Count+List.length right + 1)
  in
  match arr with
  | [] -> raise (Invalid_argument "Input list cannot be empty")
  | [x] -> invalid_arg (for witchCrab = [0, 31, 28, 21, 19, 28]
arr!

Failure!


Failure!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure lnot!

Failure atan tan tan tan epsilon_float!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!
Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure unsafe_really_input!

Failure uns

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to count inversions in a list. *)
