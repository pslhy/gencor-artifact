
let rec occurance_substring (text : string) (pattern : string) :  string * int * int option =
    match String.index_opt text pattern ~pos_in:(Some 0) with
    | Some index ->
                let start, end_ = index, index+String.length pattern in
                let pre_str, post_str = String.sub text 0 start, String.sub text end_ (String.length text - end_) in
                (pre_str^pattern^post_str, end_, Some end_)
    | None -> None

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the occurrence and position of the substrings within a string. Return None if there is no match. *)
