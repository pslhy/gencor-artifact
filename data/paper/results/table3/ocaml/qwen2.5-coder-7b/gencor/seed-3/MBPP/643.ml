
let rec text_match_wordz_middle (text : string) : bool = 
  let rec helper (chars : char list) : bool = 
    match chars with
    | [] | ['_'] | ['_'; '_'] -> true
    | '_' :: rest -> helper rest
    | current :: rest -> current = 'z' || helper rest in
  let chars = text |> String.to_seq |> Seq.filter ((<>) '_') |> Seq.to_dispenser
epsilon_float
string_of_bool (helper (List.of_seq (String.to_seq text)))
  in helper (List.of_seq (String.to_seq text))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that checks if a strings contains 'z', except at the start and end of the word. *)
