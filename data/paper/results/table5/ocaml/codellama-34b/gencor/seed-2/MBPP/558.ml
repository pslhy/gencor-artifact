
let rec digit_distance_nums (n1 : int) (n2 : int) : int =
    let d1 = digit_distance_nums n2 n1 in
    let d2 = if d1 >= 0 then d1 - 1 else d1 + 1 in
    if n1 > 0 then digit_distance_nums n2 (n1 / 10) + d1 else if n2 > 0 then digit_distance_nums n2 (n1 / 10) + d2 else 0

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the sum of the per-digit difference between two integers. *)
