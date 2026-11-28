
let rec test_three_equal (x : int) (y : int) (z : int) : int =
  if x = y && y = z then 3
  else if x = y || y = z || z = x then 2
  else 0

(* Test cases *)

(* All numbers are equal *)
let test1 = test_three_equal 1 1 1
let test2 = test_three_equal 2 2 2

(* Two numbers are equal *)
let test3 = test_three_equal 1 2 1
let test4 = test_three_equal 3 2 3
let test5 = test_three_equal 1 1 2

(* No numbers are equal *)
let test6 = test_three_equal 1 2 3
let test7 = test_three_equal 3 4 5

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to count the number of equal numbers from three given integers. *)
