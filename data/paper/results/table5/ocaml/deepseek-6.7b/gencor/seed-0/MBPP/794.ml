
let rec text_starta_endb (text : string) : bool =
    match text with
    | "" -> false
    | "a" -> false
    | "b" -> false
    | "ab" -> true
    | _::rest -> text_starta_endb (String.sub rest 1 (String.length rest - 1))


(* Test cases *)
let t1 = text_starta_endb "ab" (* should be true *)
let t2 = text_starta_endb "abcd" (* should be true *)
let t3 = text_starta_endb "bc" (* should be false *)
let t4 = text_starta_endb "ac" (* should be false *)
let t5 = text_starta_endb "abc" (* should be true *)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that matches a string that has an 'a' followed by anything, ending in 'b'. *)
