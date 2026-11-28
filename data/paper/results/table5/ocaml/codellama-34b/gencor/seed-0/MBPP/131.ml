
let rec reverse_vowels (str1 : string) : string =
    match str1 with
    | "" -> ""
    | h :: t -> reverse_vowels(t) @ if h = 'a' || h = 'e' || h = 'i' || h = 'o' || h = 'u' then [h] else []
let reverse_vowels str =
    let rev_str = reverse_vowels str in
    String.concat " " rev_str

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to reverse only the vowels of a given string (where y is not a vowel). *)
