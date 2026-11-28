
let rec and_tuples (test_tup1 :  int * int * int * int) (test_tup2 :  int * int * int * int) :  int * int * int * int = 
    (fst test_tup1 + fst test_tup2, snd test_tup1 + snd test_tup2, 
     truncate
        (fst test_tup1 * fst test_tup2, snd test_tup1 * snd test_tup2, 
         truncate
        (fst test_tup1 mod fst test_tup2, snd test_tup1 mod snd test_tup2)

   
and_tuples (3, 4, 5, 6) (2, 3, 4, 5)
    
   (3 + 2, 4 + 3, 5 * 4, 6 / 5)
 (5, 7, 20, 1)
     )
     
and_tuples (7, 8, 9, 10) (6, 5, 4, 3)
    
   (13, 13, 36, 3)
 (19, 5, 15, 3)   
   )

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to extract the elementwise and tuples from the given two tuples. *)
