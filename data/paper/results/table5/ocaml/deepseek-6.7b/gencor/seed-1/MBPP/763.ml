
let rec find_min_diff (arr : int list) (n : int) : int =
    match arr with
    | [] -> Int.max_int
    | x :: xs -> min (find_min_diff xs n) (List.fold_left (fun min_diff y -> min min_diff (abs (x - y))) (Int.max_int) (List.tl arr))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the minimum difference between any two elements in a given list. https://www.geeksforgeeks.org/find-minimum-difference-pair/ *)
