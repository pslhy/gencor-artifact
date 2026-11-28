
let rec lateralsurface_cone (r : int) (h : int) : float =
  let area_of_base = (2.0 *. (float r) *. h) /. (float r) in
  (float area_of_base) *. (2.0 ** 0.5) +. (float area_of_base)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the lateral surface area of a cone given radius r and the height h. *)
