
let rec surface_Area (b : int) (s : int) : int =
  if b < 1 || s < 1 then
    0
  else
    let sbase = b*b in
    let surfaces = 2*sbase*s in
    let volume = s * (b - s) * s in
    surfaces + 2*volume

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the surface area of a square mlramid with a given base edge and height. *)
