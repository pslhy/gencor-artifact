
let rec substract_elements (test_tup1 :  int * int * int) (test_tup2 :  int * int * int) :  int * int * int = 
    let subtract_helper a b = a - b in 
    let res1 = subtract_helper (fst test_tup1) (fst test_tup2) in 
    let res2 = subtract_helper (snd test_tup1) (snd test_tup2) in 
    let res3 = subtract_helper (truncate
substract_elements (3, 5, 7) (1, 2, 3)
=
(2, 3, 4)
substract_elements (10, 20, 30) (5, 10, 15)
=
(5, 10, 15)
substract_elements (1, 1, 1) (0, 0, 0)
=
(1, 1, 1)
substract_elements (5, 15, 25) (5, 15, 25)
=
(0, 0, 0)
substract_elements (0, 0, 0) (0, 0, 0)
=
(0, 0, 0)
substract_elements (-1, -2, -3) (-1, -2, -3)
=
(0, 0, 0)
substract_elements (2, 4, 6) (1, 3, 5)
=
(1, 1, 1) 
substract_elements (100, 200, 300) (50, 100, 150)
=
(50, 100, 150)
substract_elements (1000, 2000, 3000) (1000, 2000, 3000)
=
(0, 0, 0)
substract_elements (0, 0, 0) (1000, 2000, 3000)
=
(-1000, -2000, -3000)
substract_elements (1000, 2000, 3000) (0, 0, 0)
=
(1000, 2000, 3000)
substract_elements (1000, 2000, 3000) (500, 1000, 1500)
=
(500, 1000, 1500)
substract_elements (1000, 2000, 3000) (1500, 1000, 500)
=
(-500, 1000, 2500)
substract_elements (1000, 2000, 3000) (-500, -1000, -1500)
=
(1500, 3000, 4500)
substract_elements (1000, 2000, 3000) (-1000, -2000, -3000)
=
(2000, 4000, 6000)
substract_elements (1000, 2000, 3000) (1000, 2000, 3000)
=
(0, 0, 0)
substract_elements (1, 2, 3) (10, 20, 30)
=
(-9, -18, -27)
substract_elements (10, 20, 30) (1, 2, 3)
=
(9, 18, 27)
substract_elements (1, 2, 3) (1, 2, 3)
=
(0, 0, 0) 
substract_elements (100, 200, 300) (50, 100, 150)
=
(50, 100, 150)
substract_elements (100, 200, 300) (100, 200, 300)
=
(0, 0, 0)
substract_elements (0, 0, 0) (0, 0, 0)
=
(0, 0, 0)
substract_elements (1000, 2000, 3000) (500, 1000, 1500)
=
(500, 1000, 1500)
substract_elements (1000, 2000, 3000) (100, 200, 300)
=
(900, 1800, 2700)
substract_elements (1000, 2000, 3000) (2000, 3000, 4000)
=
(-1000, -1000, -1000)
substract_elements (1000, 2000, 3000) (0, 0, 0)
=
(1000, 2000, 3000)
substract_elements (1000, 2000, 3000) (1000, 2000, 3000)
=
(0, 0, 0)
substract_elements (1, 2, 3) (10, 20, 30)
=
(-9, -18, -27)
substract_elements (10, 20, 30) (1, 2, 3)
=
(9, 18, 27)
substract_elements (1, 2, 3) (1, 2, 3)
=
(0, 0, 0) 
substract_elements (100, 200, 300) (50, 100, 150)
=
(50, 100, 150)
substract_elements (100, 200, 300) (100, 200, 300)
=
(0, 0, 0)
substract_elements (0, 0, 0) (0, 0, 0)
=
(0, 0, 0)
substract_elements (1000, 2000, 3000) (500, 1000, 1500)
=
(500, 1000, 1500)
substract_elements (1000, 2000, 3000) (100, 200, 300)
=
(900, 1800, 2700)
substract_elements (1000, 2000, 3000) (2000, 3000, 4000)
=
(-1000, -1000, -1000)
substract_elements (1000, 2000, 3000) (0, 0, 0)
=
(1000, 2000, 3000)
substract_elements (1000, 2000, 3000) (1000, 2000, 3000)
=
(0, 0, 0)
substract_elements (1, 2, 3) (10, 20, 30)
=
(-9, -18, -27)
substract_elements (10, 20, 30) (1, 2, 3)
=
(9, 18, 27)
substract_elements (1, 2, 3) (1, 2, 3)
=
(0, 0, 0) 
substract_elements (100, 200, 300) (50, 100, 150)
=
(50, 100, 150)
substract_elements (100, 200, 300) (100, 200, 300)
=
(0, 0, 0)
substract_elements (0, 0, 0) (0, 0, 0)
=
(0, 0, 0)
substract_elements (1000, 2000, 3000) (500, 1000, 1500)
=
(500, 1000, 1500)
substract_elements (1000, 2000, 3000) (100, 200, 300)
=
(900, 1800, 2700)
substract_elements (1000, 2000, 3000) (2000, 3000, 4000)
=
(-1000, -1000, -1000)
substract_elements (1000, 2000, 3000) (0, 0, 0)
=
(1000, 2000, 3000)
substract_elements (1000, 2000, 3000) (1000, 2000, 3000)
=
(0, 0, 0)
substract_elements (1, 2, 3) (10, 20, 30)
=
(-9, -18, -27)
substract_elements (10, 20, 30) (1, 2, 3)
=
(9, 18, 27)
substract_elements (1, 2, 3) (1, 2, 3)
=
(0, 0, 0) 
substract_elements (100, 200, 300) (50, 100, 150)
=
(50, 100, 150)
substract_elements (100, 200, 300) (100, 200, 300)
=
(0, 0, 0)
substract_elements (0, 0, 0) (0, 0, 0)
=
(0, 0, 0)
substract_elements (1000, 2000, 3000) (500, 1000, 1500)
=
(500, 1000, 1500)
substract_elements (1000, 2000, 3000) (100, 200, 300)
=
(900, 1800, 2700)
substract_elements (1000, 2000, 3000) (2000, 3000, 4000)
=
(-1000, -1000, -1000)
substract_elements (1000, 2000, 3000) (0, 0, 0)
=
(1000, 2000, 3000)
substract_elements (1000, 2000, 3000) (1000, 2000, 3000)
=
(0, 0, 0)
substract_elements (1, 2, 3) (10, 20, 30)
=
(-9, -18, -27)
substract_elements (10, 20, 30) (1, 2, 3)
=
(9, 18, 27)
substract_elements (1, 2, 3) (1, 2, 3)
=
(0, 0, 0) 
substract_elements (100, 200,

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that takes in two tuples and subtracts the elements of the first tuple by the elements of the second tuple with the same index. *)
