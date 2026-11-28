
let rec triangle_area (r : int) : int option =
  if r <= 0 then
    None
  else
    let (h, base) =
      let h = r - 1 in
      let base = r * r in
      (h, base)
    in
    let area = h * base / 2 in
    if area > 0 then
      Some area
    else
      triangle_area (h - 1)

let largest_inscribed_triangle =
  fun (r : int) ->
      triangle_area (r / 2)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the area of the largest triangle that can be inscribed in a semicircle with a given radius. *)
