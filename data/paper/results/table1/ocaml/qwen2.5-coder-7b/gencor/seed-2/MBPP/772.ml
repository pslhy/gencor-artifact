
let rec remove_length (test_str : string) (k : int) : string = 
    let words = String. split_on_char ' ' test_str in
    let rec filter acc = function
        | [] -> String.concat " " (List.rev acc)
        | word :: rest ->
            if String.length word <> k then
                filter (word :: acc) rest
            else
                filter acc rest
    in
    filter [] words

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to remove all the words with k length in the given string. *)
