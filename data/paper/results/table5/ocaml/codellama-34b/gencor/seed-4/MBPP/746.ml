
let rec sector_area (r : int) (a : int) : float option = 
    if a >= 360 then None 
    else let (h, alpha) = 
            let h : float = r * r * a in
            let alpha : float = 2 * r * r * sin (a / 2.0) in
            (h, alpha) in
    if a < 90 then 
        Some(2.0 * h + h)
    else if a = 90 then
        Some(2.0 * h)
    else 
        Some(alpha * (a - 90.0))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find area of a sector. The function takes the radius and angle as inputs. Function should return None if the angle is larger than 360 degrees. *)
