
let rec flip_case (string : string) : string =
    match string with
    | [] -> []
    | h :: t ->
        if Char.uppercase_ascii h = h then
            Char.lowercase_ascii h :: flip_case t
        else
            Char.uppercase_ascii h :: flip_case t

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     For a given string, flip lowercase characters to uppercase and uppercase to lowercase. *)
(*     >>> flip_case "Hello" *)
(*     "hELLO" *)
