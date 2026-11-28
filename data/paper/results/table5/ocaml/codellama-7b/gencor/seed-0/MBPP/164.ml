
let rec are_equivalent (num1 : int) (num2 : int) : bool =
  if num1 = num2 then
    true
  else
    let div1 = (num1 + 1) / 2 in
    if div1 * (div1 + 1) = num1 then
      let div2 = (num2 + 1) / 2 in
      div1 = div2 && are_equivalent (num1 - div1) (num2 - div2)
    else
      false

let _ = assert (are_equivalent 0 0);;
let _ = assert (are_equivalent (-1) 1);;
let _ = assert (not (are_equivalent (-2) 3));;
let _ = assert (not (are_equivalent (-4) 8));;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to determine if the sum of the divisors of two integers are the same. *)
