
let rec first_non_repeating_character (str1 : string) : string option =
  match str1 with
  | "" -> None
  | h::t -> if List.for_all (fun c -> c <> h) (String.to_seq t) then Some h
             else first_non_repeating_character (String.of_seq (String.sub t 1 (String.length t - 1)))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the first non-repeated character in a given string. *)
