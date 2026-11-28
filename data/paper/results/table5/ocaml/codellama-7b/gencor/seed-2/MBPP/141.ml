
let rec pancake_sort (nums : int list) : int list =
  match nums with
  | [] -> []
  | [_] -> nums
  | _ ->
    let (smallest, rest) = List.split (List.hd nums) nums in
    let (flip, not_flip) = List.split smallest rest in
    let flipped_rest = flip @ (List.rev not_flip) in
    pancake_sort flipped_rest

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort a list of elements. *)
