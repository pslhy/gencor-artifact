
let rec big_sum (nums : int list) : int =
    match nums with
    | [] -> 0
    | [x] -> x
    | x::xs -> max (x, big_sum xs) + min (x, big_sum xs)

let stnd_sum (nums : int list) : int =
    match nums with
    | [] -> 0
    | [x] -> x
    | x::xs -> max (x, stdout xs) + min (x, stdout xs)

let sum_of_largest_and_smallest (nums : int list) : int =
    big_sum nums + stnd_sum nums

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the sum of the largest and smallest value in a given list. *)
