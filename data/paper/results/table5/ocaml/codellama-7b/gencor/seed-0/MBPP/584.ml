
let rec find_adverbs (text : string) : string =
  match text with
  | "" -> []
  | _ ->
    let rec find_helper (idx : int) (sub_text : string) : string =
      match sub_text with
      | "" -> []
      | _ ->
        let (word, rest) = String.split_on_char ' ' sub_text in
        match (List.rev (String.split_on_char '-' word)) with
        | "ly" :: _ :: _ -> (word, idx) :: []
        | (word :: rest) -> (word, idx) :: find_helper (idx + 1 + String.length word) (String.concat " " rest)
    in
    find_helper 0 text

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the first adverb ending with ly and its positions in a given string. *)
