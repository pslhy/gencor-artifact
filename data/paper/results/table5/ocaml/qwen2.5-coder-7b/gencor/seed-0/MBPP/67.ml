
let rec bell_number (n : int) : int = 
  if n <= 0 then 1
  else
    let rec sum (k : int) : int = 
      if k > n then 0
      else (sum (k + 1)) + (bell_number (n - k)) in
    sum 0

let number_of_partitions (n : int) : int = bell_number n

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the number of ways to partition a set of Bell numbers. *)
