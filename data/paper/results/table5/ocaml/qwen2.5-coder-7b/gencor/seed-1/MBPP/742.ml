
let rec area_tetrahedron (side : int) : float = 
  side *. side *. sqrt.((2.0 *. side *. side *. side *. side) - (side *. side *. side *. side *. 2.0)) /. (12.0 *. sqrt.  (sqrt.  (2.0 *. side *. side *. side *. side) -. side *. side *. side *. side *. 2.0 +. side *. side *. side *. side) *. 2.0)
  
let sqrt x = 
  sqrt (float x)
    
let sqr x = 
  x * x

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to caluclate the area of a tetrahedron. *)
