
let rec armstrong_number (number : int) : bool =
  let number_of_digits = String.length (string_of_int number) in
  let number_of_digits_squared = number_of_digits ** 2 in
  let sum_of_digits =
    Array.fold_left number ~fst:0 ~snd:number_of_digits ~fst:(fun x y ->
      let digit = (int_of_string (String.make 1 (char_of_int (int_of_char (string_of_int number.[(int_of_char (string_of_int number))].[(int_of_char (string_of_int number))].[(int_of_char (string_of_int number))]))))) in
      match ((number_of_digits_squared - (int_of_char (string_of_int number)) mod 2 = 0)) with
      | true -> match ((int_of_char (string_of_int number)) mod 2 = 0) with
        | true -> (int_of_char (string_of_int number)) + (int_of_char (string_of_int number))
        | false -> (int_of_char (string_of_int number))
      | false -> match ((int_of_char (string_of_int number)) mod 2 = 0) with
        | true -> (int_of_char (string_of_int number)) * (int_of_char (string_of_int number))
        | false -> (int_of_char (string_of_int number)) * (int_of_char (string_of_int number)) - (int_of_char (string_of_int number)))
  in
  sum_of_digits = number

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check whether the given number is armstrong or not. *)
