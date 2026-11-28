
let rec min_Jumps (steps :  int * int) (d : int) : float = 
  let (x, y) = steps in
  if x * x + y * y < d * d then
    min_Jumps (steps) (d)
  else if x = d then
    0.0
  else
    1.0 +. min_Jumps (x + 1, y) (d)
;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check for the number of jumps required of given length to reach a point of form (d, 0) from origin in a 2d plane. *)
