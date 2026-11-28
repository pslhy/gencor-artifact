
let rec is_Diff (n : int) : bool =
  match n with
  | 0 -> false
  | 1 -> (n mod 11 = 0)
  | _ -> is_Diff (n - 1)

(* Test Cases *)

(* print_endline (string_of_bool (is_Diff 10));; *) (* Should return true *)
(* print_endline (string_of_bool (is_Diff 20));; *) (* Should return false *)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find whether a number is divisible by 11. *)
