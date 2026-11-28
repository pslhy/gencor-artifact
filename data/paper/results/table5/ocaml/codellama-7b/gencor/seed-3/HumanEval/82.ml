
let rec prime_length (string : string) : bool =
  let len = String.length string in
  match len with
  | 0 | 1 -> false
  | n ->
    let rec check_prime n =
      match n with
      | 0 | 1 -> false
      | n ->
        let rec divisible d =
          d = n || (d <> n && divisible (d + 1))
        in
        not (divisible (n / 2))
    in
    check_prime n

let prime_length string =
  prime_length string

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
