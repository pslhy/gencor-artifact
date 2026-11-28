
let rec triangle_area (a : int) (h : int) : float =
    match a with
    | 0 -> 0.0
    | x when x > h -> x
    | _ -> (h - a) + triangle_area (a + 1) (h - 1)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given length of a side and high return area for a triangle. *)
(*     >>> triangle_area 5 3 *)
(*     7.5 *)
