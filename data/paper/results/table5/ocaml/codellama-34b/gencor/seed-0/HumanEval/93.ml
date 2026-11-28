
let rec encode (message : string) : string =
    match message with
    | [] -> []
    | hd :: tl ->
        let new_hd = if Char.uppercase_ascii hd = hd then Char.lowercase_ascii hd else Char.uppercase_ascii hd in
        let new_tl = List.map (fun c -> if c == 'a' then 'c'
                                       else if c == 'e' then 'g'
                                       else if c == 'i' then 'j'
                                       else if c == 'o' then 'q'
                                       else if c == 'u' then 'x'
                                       else c) tl in
        new_hd :: encode new_tl

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that takes a message, and encodes in such a *)
(*     way that it swaps case of all letters, replaces all vowels in *)
(*     the message with the letter that appears 2 places ahead of that *)
(*     vowel in the english alphabet. *)
(*     Assume only letters. *)
(*     Examples: *)
(*     >>> encode "test" *)
(*     "TGST" *)
(*     >>> encode "This is a message" *)
(*     "tHKS KS C MGSSCGG" *)
