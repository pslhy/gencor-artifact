
let rec difference (n : int) : int =
  let sum_of_cubes = 0 in
  let sum_of_numbers = 0 in
  for i = 1 to n do
    sum_of_cubes <- sum_of_cubes + i*i*i;
    sum_of_numbers <- sum_of_numbers + i;
  done;
  sum_of_numbers*sum_of_numbers - sum_of_cubes

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the difference between the sum of cubes of the first n natural numbers and the sum of the first n natural numbers. *)
