
let rec is_nested (string : string) : bool =
    if string = "" then
        false
    else if string = "[" then
        false
    else if string = "]" then
        false
    else
        match string with
        | "[]" -> true
        | "["::rest -> is_nested (List.tl (List.tl string))
        | _ -> false

let () =
    assert (is_nested "[[]]" = true);
    assert (is_nested "[]]]]]]][[[[[]" = false);
    assert (is_nested "[][]" = false);
    assert (is_nested "[]" = false);
    assert (is_nested "[[][]]" = true);
    assert (is_nested "[[]][[" = true);;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Create a function that takes a string as input which contains only square brackets. *)
(*     The function should return true if and only if there is a valid subsequence of brackets *)
(*     where at least one bracket in the subsequence is nested. *)
(*     >>> is_nested "[[]]" *)
(*     true *)
(*     >>> is_nested "[]]]]]]][[[[[]" *)
(*     false *)
(*     >>> is_nested "[][]" *)
(*     false *)
(*     >>> is_nested "[]" *)
(*     false *)
(*     >>> is_nested "[[][]]" *)
(*     true *)
(*     >>> is_nested "[[]][[" *)
(*     true *)
