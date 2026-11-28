
let rec snake_to_camel (word : string) : string =
    let capitalize_first s =
        match s with
        | "" -> ""
        | _ -> Char.lowercase_ascii s.[0] :: s
    in
    match word with
    | "" -> ""
    | _ -> 
        let parts = String.split_on_char '_' word in
        parts
        |> List.map capitalize_first
        |> String.concat ""

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to convert a snake case string to camel case string. *)
