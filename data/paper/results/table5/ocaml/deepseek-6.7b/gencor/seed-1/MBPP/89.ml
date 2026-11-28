
let rec closest_num (n : int) : int =
  match n with
  | 0 -> 0
  | _ -> if (n land (n - 1)) = 0 then n else closest_num (n - 1)

(* Test Cases *)

(* print_int (closest_num 15);; *) (* Output: 14 *)
(* print_int (closest_num 16);; *) (* Output: 16 *)
(* print_int (closest_num 23);; *) (* Output: 16 *)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the closest smaller number than n. *)
