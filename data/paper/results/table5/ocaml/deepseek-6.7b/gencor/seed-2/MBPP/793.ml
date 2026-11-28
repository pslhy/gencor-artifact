
let rec last (arr : int list) (x : int) : int =
  match arr with
  | [] -> -1
  | h::t -> if h = x then max (last t x) else last t x

let rec find_last_pos (arr: int list) (x: int) : int =
  let pos = last arr x in
  if pos = -1 then -1 else List.length arr - pos - 1;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the last position of an element in a sorted list. *)
