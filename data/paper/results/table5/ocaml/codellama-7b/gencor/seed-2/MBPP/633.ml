
let rec pair_xor_Sum (arr : int list) (n : int) : int =
    match arr with
    | [] -> 0
    | x :: xs -> x x
    | x :: y :: xs -> (x lxor y) + pair_xor_Sum (y :: xs) (n-1)

let find_sum_of_xor_pairs arr =
    if Array.length arr > 0 then
        pair_xor_Sum arr (Array.length arr)
    else
        0

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the sum of xor of all pairs of numbers in the given list. *)
