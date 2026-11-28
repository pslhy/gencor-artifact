
let rec add_tuple (test_list : int list) (test_tup :  int * int) : int list =
match test_list with
| h :: tl -> h :: (add_tuple tl test_tup)
| [] -> []

(* example usage *)
let tup0 = (1, 2);;
let tup1 = (3, 4);;
let tup2 = (5, 6);;
let tup3 = (7, 8);;
let test_list = [];;
let res0 = add_tuple test_list tup0;;
let res1 = add_tuple res0 tup1;;
let res2 = add_tuple res1 tup2;;
let res3 = add_tuple res2 tup3;;
res0;;
res1;;
res2;;
res3;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to add the given tuple to the given list. *)
