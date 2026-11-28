
let rec text_match_two_three (text : string) : bool =
    match text with
    | "" -> false
    | "a" -> false
    | "ab" -> false
    | "abc" -> true
    | _ :: rest -> text_match_two_three (String.sub rest 1 (String.length rest - 1))


(* Test cases *)
let t1 = text_match_two_three "aaab" (* true *)
let t2 = text_match_two_three "aab" (* true *)
let t3 = text_match_two_three "aaabb" (* true *)
let t4 = text_match_two_three "aabbb" (* true *)
let t5 = text_match_two_three "ab" (* false *)
let t6 = text_match_two_three "abbb" (* false *)
let t7 = text_match_two_three "ac" (* false *)
let t8 = text_match_two_three "acb" (* false *)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that checks whether a string contains the 'a' character followed by two or three 'b' characters. *)
