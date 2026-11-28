
let rec sort_matrix (m : int list list) : int list list =
  if m = [] then []
  else
    let (row1, rest) = m in
    let sorted_rest = sort_matrix rest in
    let (least, least_row) = sorted_rest in
    if least < row1 then (least, least_row, sorted_rest @ m)
    else (row1, m, least_row, sorted_rest)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort a given matrix in ascending order according to the sum of its rows. *)
