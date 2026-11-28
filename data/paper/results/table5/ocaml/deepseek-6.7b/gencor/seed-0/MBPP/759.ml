
let rec is_decimal (num : string) : bool =
    if num = "" then false
    else
    let ch = num.[0] in
    let rest = String.sub num 1 (String.length num - 1) in

    if ch = '.' then is_decimal rest
    else if ch >= '0' && ch <= '9' then is_decimal rest
    else false

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check whether a given string is a decimal number with a precision of 2. *)
