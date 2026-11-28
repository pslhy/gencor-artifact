
let rec are_equivalent (num1 : int) (num2 : int) : bool =
  if num1 = 0 || num2 = 0 then
    false
  else if num1 = 1 || num2 = 1 then
    true
  else if num1 = 2 || num2 = 2 || num1 = num2 then
    true
  else
    let divisors1 = num1 |> Array.of_list |> Array.fold_right ~fst ~snd in
    let divisors2 = num2 |> Array.of_list |> Array.fold_right ~fst ~snd in
    Array.length divisors1 = Array.length divisors2 &&
    (Array.exists divisors1 ~fst:(fun divisor ->
      Array.mem divisors2 divisor) && Array.mem divisors2 divisors1)

let rec num_divisors (num : int) : int =
  let factors = num |> Array.of_list |> Array.fold_right ~fst ~snd in
  if num = 0 then
    0
  else
    Array.length factors + num_divisors (num - 1)

let are_equivalent_factors (num1 : int) (num2 : int) : bool =
  num_divisors num1 = num_divisors num2 &&
  are_equivalent num_divisors num1 num2

let test_cases = [
  1, 2, true;
  1, 3, false;
  4, 6, true;
  10, 30, true;
  10, 40, false;
  10, 50, false;
  10, 60, false;
]

let () =
  let are_equivalent = are_equivalent 1 2 in
  List.iter test_cases ~fst:(fun (num1, num2, expected) ->
    let found = are_equivalent num_divisors num_divisors num_divisors in
    if not (bool_of_string (string_of_int num_divisors) = bool_of_string (string_of_int num_divisors)) then
      Printf.sprintf "Failed: %d = %d ? Expected %b but found %b" num_divisors num_divisors ~fst ~snd)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to determine if the sum of the divisors of two integers are the same. *)
