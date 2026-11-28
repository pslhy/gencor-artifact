
let rec words_string (s : string) : string list =
    match s with
    | [] -> []
    | h :: t ->
        let remainder = t in
        let word = h in
        if String.contains h ' ' then begin
            let index = String.rindex h ' ' in
            word :: words_string (String.sub h 0 index) @ words_string (String.sub h (index + 1))
        end else if String.contains h ',' then begin
            let index = String.rindex h ',' in
            word :: words_string (String.sub h 0 index) @ words_string (String.sub h (index + 1))
        end else begin
            [word]
        end

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     You will be given a string of words separated by commas or spaces. Your task is *)
(*     to split the string into words and return a list of the words. *)
(*     For example: *)
(*     >>> words_string "Hi, my name is John" *)
(*     ["Hi"; "my"; "name"; "is"; "John"] *)
(*     >>> words_string "One, two, three, four, five, six" *)
(*     ["One"; "two"; "three"; "four"; "five"; "six"] *)
