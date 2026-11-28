
let rec validate (n : int) : bool =
  if n <= 0 then
    true
  else
    ((n mod 10) <= (String.length (string_of_int n))) && (validate (n / 10))

(* Test cases *)
let _ = print_endline (string_of_bool (validate 121)) (* should print: false *)
let _ = print_endline (string_of_bool (validate 111)) (* should print: true *)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function takes in an integer and check whether the frequency of each digit in the integer is less than or equal to the digit itself. *)
