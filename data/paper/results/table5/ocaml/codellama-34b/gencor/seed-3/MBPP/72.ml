
let rec dif_Square (n : int) : bool =
  if n = 0 then true else
  let (s, sq) = (sqrt n, n) in
  if s = floor(s) then true else
  if sq = 0 then false else
  let rec loop (sq, i : int * int) : bool =
    if i = sq then false else
    if sq = i * i + sq then true else
    loop (sq, i + 1) in
    loop (sq, 0)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to check whether the given number can be represented as the difference of two squares or not. *)
