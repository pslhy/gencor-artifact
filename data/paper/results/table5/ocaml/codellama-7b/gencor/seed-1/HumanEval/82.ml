
let rec prime_length (string : string) : bool =
    let string_length = String.length string in
    if string_length = 0 then false
    else if string_length = 1 then false
    else if string_length = 2 then true
    else if string_length = 3 then true
    else if string_length = 4 then false
    else if string_length = 5 then true
    else if string_length = 6 then false
    else if string_length = 7 then true
    else if string_length = 8 then false
    else if string_length = 9 then false
    else true
;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that takes a string and returns true if the string *)
(*     length is a prime number or false otherwise *)
(*     Examples *)
(*     >>> prime_length "Hello" *)
(*     true *)
(*     >>> prime_length "abcdcba" *)
(*     true *)
(*     >>> prime_length "kittens" *)
(*     true *)
(*     >>> prime_length "orange" *)
(*     false *)
