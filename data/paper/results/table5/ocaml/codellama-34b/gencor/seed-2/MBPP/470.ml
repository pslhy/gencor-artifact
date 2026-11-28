
let rec add_pairwise (test_tup :  int * int * int * int * int) :  int * int * int * int = 
    let a = (fst test_tup) + (snd test_tup) in 
    let b = (snd test_tup) + (truncate (fst test_tup) + 1) in
    let c = (snd test_tup) + (truncate (fst test_tup) + 1) in 
    let d = (snd test_tup) + (truncate (fst test_tup) + 1) in 
    (a, b, c, d)

let test () = 
    assert (add_pairwise (1, 2, 3, 4, 5) = (3, 4, 5, 6))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the pairwise addition of the neighboring elements of the given tuple. *)
