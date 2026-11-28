
let rec sumofFactors (n : int) : int =
  sumofFactors n 2 0

and sumofFactorsHelper (n : int) (i : int) (sum : int) : int =
  if n < i then
    sum
  else if n mod i = 0 && n mod (i * i) != 0 then
    sumofFactorsHelper n (i + 1) (sum + i)
  else
    sumofFactorsHelper n (i + 1) sum

(* Test the function *)
let n = 28;;
let result = sumofFactors n;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the sum of even factors of a number. *)
