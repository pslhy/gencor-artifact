
let rec text_lowercase_underscore (text : string) : bool = 
    (* base case: empty string with no underscore *)
    let rec text_lowercase (text : string) : bool =
        if String.length text = 0 then true 
        else (List.nth text 0).(Char.lowercase_ascii (List.nth text 0)) :: text_lowercase (List.tl text)
    in
    (* check if text is lowercase *)
    if String.length text = 0 then false
    else if List.nth text 0 = '_' then false
    else text_lowercase (List.tl text)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to that returns true if the input string contains sequences of lowercase letters joined with an underscore and false otherwise. *)
