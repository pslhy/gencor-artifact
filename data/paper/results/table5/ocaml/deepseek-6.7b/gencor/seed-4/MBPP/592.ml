
let rec sum_Of_product (n : int) : int =
  if n <= 1 then n else
  let rec binomial (m : int) (k : int) : int =
    if k = 0 || m = k then 1 
    else binomial m (k-1) * (m-k+1) / k
  in
  (binomial n 0) * (binomial (n-1) 1) + sum_Of_product (n-1)

(* Tests *)

let () =
  assert(sum_Of_product 1 = 1);
  assert(sum_Of_product 2 = 5);
  assert(sum_Of_product 3 = 14);
  assert(sum_Of_product 4 = 30);
  assert(sum_Of_product 5 = 60)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the sum of the product of consecutive binomial co-efficients. *)
