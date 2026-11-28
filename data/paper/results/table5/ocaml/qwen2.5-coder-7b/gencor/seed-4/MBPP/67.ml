
let rec bell_number (n : int) : int = 
  if n = 0 then 1
  else 
    let rec sum (k : int) (acc : int) : int = 
      if k > n then acc
      else sum (k + 1) (acc + (bell_number (n - k) * bell_number k)) 
    in sum 0 0

let bell_partitions (n : int) : int = 
  let rec partitions (k : int) (acc : int) : int = 
    if k > n then acc
    else partitions (k + 1) (acc + (bell_number k * bell_number (n - k))) 
  in partitions 0 0

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the number of ways to partition a set of Bell numbers. *)
