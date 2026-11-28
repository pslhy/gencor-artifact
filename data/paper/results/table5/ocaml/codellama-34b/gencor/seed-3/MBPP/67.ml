
let rec bell_number (n : int) : int =
  if n = 1 then
    1
  else
    List.fold_left (fun acc x -> acc + bell_number x) 0 [1..(n-1)]

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the number of ways to partition a set of Bell numbers. *)
