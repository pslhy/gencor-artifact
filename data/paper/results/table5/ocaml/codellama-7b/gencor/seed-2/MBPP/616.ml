
let rec tuple_modulo (test_tup1 :  int * int * int * int) (test_tup2 :  int * int * int * int) :  int * int * int * int =
    match test_tup1, test_tup2 with
    | x, y when List.length x = List.length y -> List.map2 (fun x y -> x mod y) x y
    | _, _ -> failwith "Error: tuples are of different lengths"

(* Examples: *)
let test1 = (3, 5, 7, 9)
let test2 = (4, 7, 1, 3)
let mod_res = tuple_modulo test1 test2
Printf.printf "%d %d %d %d" (fst mod_float) (snd mod_float) (fst mod_float) (snd mod_float)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function which takes two tuples of the same length and performs the element wise modulo. *)
