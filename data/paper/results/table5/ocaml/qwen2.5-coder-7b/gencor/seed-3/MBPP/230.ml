
let rec replace_blank (str1 : string) (char : string) : string = 
  let rec helper (str : string) (acc : string) : string = 
    match str with
    | "" -> acc
    | " " :: rest -> helper rest (acc ^ char)
    | x :: rest -> helper rest (acc ^ x)
  in helper (List.of_seq (String.to_seq str1)) ""

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that takes in a string and character, replaces blank spaces in the string with the character, and returns the string. *)
