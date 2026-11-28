
let rec remove_lowercase (str1 : string) : string =
    match str1 with
    | "" -> ""
    | str1 when str1.[0] >= 'a' && str1.[0] <= 'z' -> remove_lowercase (str1.[(0 + 1).(String.length str1)])
    | _ -> str1.[0] ^ (remove_lowercase (str1.[(1 + 1).(String.length str1)]))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to remove lowercase substrings from a given string. *)
