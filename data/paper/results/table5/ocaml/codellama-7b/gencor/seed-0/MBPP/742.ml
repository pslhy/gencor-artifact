
let rec area_tetrahedron (side : int) : float =
  if side <= 0 then 0.
  else
    let area_triangle = area_tetrahedron (side - 1) in
    side *. (area_triangle +. (float_of_int (side - 1)) /. 2.)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to caluclate the area of a tetrahedron. *)
