
let rec find_Average_Of_Cube (n : int) : float =
    match n with
    | 0 -> 0.0
    | _ -> (find_Average_Of_Cube (n - 1) * float_of_int n) +. sqrt (float_of_int n)

    let int_sqrt (n : int) : float = sqrt (float_of_int n)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the average of cubes of first n natural numbers. *)
