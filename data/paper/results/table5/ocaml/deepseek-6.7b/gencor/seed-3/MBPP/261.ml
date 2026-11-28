
let rec division_elements (test_tup1 :  int * int * int * int) (test_tup2 :  int * int * int * int) :  int * int * int * int =
  match (test_tup1, test_tup2) with
  | ((a, b, c, d), (e, f, g, h)) -> (a/e, b/f, c/g, d/h)

(* Example usage *)
let result = division_elements (10, 20, 30, 40) (2, 4, 5, 8)
let () = Printf.printf "Result: %d, %d, %d, %d" (fst result) (snd result) (truncate (fst (snd result))) (truncate (snd (snd result)))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that takes in two tuples and performs mathematical division operation element-wise across the given tuples. *)
