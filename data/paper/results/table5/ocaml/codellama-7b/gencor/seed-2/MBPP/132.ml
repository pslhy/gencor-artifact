
let rec tup_string (tup1 : string list) : string =
    match tup1 with
    | [] -> ""
    | h::t -> h ^ tup_string t

let rec list_string (lst1 : 'a list) : string =
    match lst1 with
    | [] -> "[]"
    | h::t -> "[" ^ tup_string (List.map ~fst:(fun x -> string_of_int x) h) t ^ "]"

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to convert a list to a string. *)
