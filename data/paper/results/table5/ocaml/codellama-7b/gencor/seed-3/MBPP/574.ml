
let rec surfacearea_cylinder (r : int) (h : int) : float =
  if h < 0 || r < 0 then
    0.0
  else
    let area = 2.0 *. 3.14 *. float.

  (2) [5.0, 3.0, 4.0, 1.0], [(1.0, 5.0), (2.0, 4.0), (3.0, 3.0), (4.0, 1.0)]
  Int
    . rem (r + r)
    |> function
    | Some r -> r
    | None -> 0.0
    +. h *. 2.0
    +. 2.0 *. (r *. 2.0 *. 3.14 /. 4.0) in
int_of_float (surfacearea_cylinder 5 3)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the surface area of a cylinder. *)
