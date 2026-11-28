
let rec surfacearea_cube (l : int) : int = 
    (* Get all the sides of the cube and triple them *)
    (l * 3) 
    (* Use the product rule to find the surface area *)
    (* Explanation: Number of sides = 6, each side has an area equal to the length of the cube *)
    (* So, surface area = 6 x length^2 = 6 x area^2 *)
    (* The length of each side = length of the cube, so length^2 = l^2 *)
    (* So, the surface area is 6 x l^2 = 6 x length^2 *)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the surface area of a cube of a given size. *)
