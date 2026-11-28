
let rec toggle_string (string : string) : string = 
    match string with 
    | head :: tail -> 
        (match Char.lowercase_ascii head with 
        | 'a' .. 'z' -> Char.uppercase_ascii head |> string_of_int |> String.make 1
        | _ -> String.make 1 head) @ toggle_string tail
    | [] -> []

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to toggle the case of all characters in a string. *)
