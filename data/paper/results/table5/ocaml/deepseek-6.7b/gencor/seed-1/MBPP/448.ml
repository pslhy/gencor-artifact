
let rec cal_sum (n : int) : int =
  if n < 1 then n
  else 
    let p = (cal_sum (n - 1)) + (cal_sum (n - 2)) in 
    p + (cal_sum (n - 3))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to calculate the sum of perrin numbers. *)
