
let rec are_equivalent (num1 : int) (num2 : int) : bool =
  let divisors1 = num1 |> List.filter (fun x -> num1 mod x = 0) in
  let divisors2 = num2 |> List.filter (fun x -> num2 mod x = 0) in
  let sum1 = divisors1 |> List.fold_left (+) 0 in
  let sum2 = divisors2 |> List.fold_left (+) 0 in
  sum1 = sum2

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to determine if the sum of the divisors of two integers are the same. *)
