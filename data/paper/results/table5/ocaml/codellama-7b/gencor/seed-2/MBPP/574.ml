
let rec surfacearea_cylinder (r : int) (h : int) : float =
    let diameter = 2 * r in
    let area = (float_of_int diameter) *. (float_of_int diameter / (4.0 *. (3.14))) in
    area +. stderr

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the surface area of a cylinder. *)
