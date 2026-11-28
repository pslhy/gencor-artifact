
let rec armstrong_number (number : int) : bool = 
  let rec sum_of_powers (n : int) (power : int) : int =
    if n = 0 then 0 else (int_of_float (power























string_of_float
      n mod 10;
  in_channel_length))        sum_of_powers (n / 10) (power)
  in
  let num_digits = string_of_int number |> String.length in
  let original_number = number in
  let power = string_of_int number |> String.length |> float_of_int in
  let sum = sum_of_powers number power in
  sum = Int64.of_int number



(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check whether the given number is armstrong or not. *)
