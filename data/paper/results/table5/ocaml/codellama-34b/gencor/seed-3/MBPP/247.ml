
let rec lps (str : string) : int =
    if str = "" then 0 else
    let (left, right) = (str.[0], str.[str.((String.length str) - 1)]) in
    if left = right then 1 + lps (str.[1..(str.((String.length str) - 2))]) 
    else max (lps (str.[1..(str.((String.length str) - 1))])) (lps (str.[1..(str.((String.length str) - 1))]))

let str = "caba"
let result = lps str
Printf.printf "%d\n" 4

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the length of the longest palindromic subsequence in the given string. *)
