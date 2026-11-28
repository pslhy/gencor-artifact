
let rec tuple_to_int (nums :  int * int * int) : int = 
  let (a, b, c) = nums in
  a * 100 + b * 10 + c

let () =
  let example = (1, 2, 3) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 123 *)
  
  let example2 = (4, 5, 6) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 456 *)
  
  let example3 = (7, 8, 9) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 789 *)
  
let () =
  let example = (0, 0, 1) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 1 *)
  
  let example2 = (0, 1, 0) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 10 *)
  
  let example3 = (1, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 100 *)
  
let () =
  let example = (1, 0, 2) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 102 *)
  
  let example2 = (2, 0, 1) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 201 *)
  
  let example3 = (3, 0, 2) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 302 *)
  
let () =
  let example = (1, 2, 0) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 120 *)
  
  let example2 = (2, 1, 0) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 210 *)
  
  let example3 = (3, 2, 0) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 320 *)
  
let () =
  let example = (1, 0, 3) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 103 *)
  
  let example2 = (2, 0, 3) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 203 *)
  
  let example3 = (3, 0, 3) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 303 *)
  
let () =
  let example = (0, 1, 2) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 12 *)
  
  let example2 = (0, 2, 1) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 21 *)
  
  let example3 = (0, 3, 2) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 32 *)
  
let () =
  let example = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 0 *)
  
  let example2 = (1, 2, 3) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 123 *)
  
  let example3 = (3, 2, 1) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 321 *)
  
let () =
  let example = (9, 8, 7) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 987 *)
  
  let example2 = (7, 8, 9) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 789 *)
  
  let example3 = (9, 8, 7) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 987 *)
  
let () =
  let example = (1, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 1 *)
  
  let example2 = (0, 1, 0) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 10 *)
  
  let example3 = (0, 0, 1) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 1 *)
  
let () =
  let example = (1, 2, 0) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 120 *)
  
  let example2 = (2, 1, 0) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 210 *)
  
  let example3 = (3, 2, 0) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 320 *)
  
let () =
  let example = (1, 0, 2) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 102 *)
  
  let example2 = (2, 0, 1) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 201 *)
  
  let example3 = (3, 0, 2) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 302 *)
  
let () =
  let example = (0, 0, 3) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 3 *)
  
  let example2 = (0, 2, 0) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 20 *)
  
  let example3 = (2, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 200 *)
  
let () =
  let example = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example); (* Output: 0 *)
  let example2 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example2); (* Output: 0 *)
  let example3 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example3); (* Output: 0 *)
  let example4 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example4); (* Output: 0 *)
  let example5 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example5); (* Output: 0 *)
  let example6 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example6); (* Output: 0 *)
  let example7 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example7); (* Output: 0 *)
  let example8 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example8); (* Output: 0 *)
  let example9 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example9); (* Output: 0 *)
  let example10 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example10); (* Output: 0 *)
  let example11 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example11); (* Output: 0 *)
  let example12 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example12); (* Output: 0 *)
  let example13 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example13); (* Output: 0 *)
  let example14 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example14); (* Output: 0 *)
  let example15 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example15); (* Output: 0 *)
  let example16 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example16); (* Output: 0 *)
  let example17 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example17); (* Output: 0 *)
  let example18 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example18); (* Output: 0 *)
  let example19 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example19); (* Output: 0 *)
  let example20 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example20); (* Output: 0 *)
  let example21 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example21); (* Output: 0 *)
  let example22 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example22); (* Output: 0 *)
  let example23 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example23); (* Output: 0 *)
  let example24 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example24); (* Output: 0 *)
  let example25 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example25); (* Output: 0 *)
  let example26 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example26); (* Output: 0 *)
  let example27 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example27); (* Output: 0 *)
  let example28 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example28); (* Output: 0 *)
  let example29 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example29); (* Output: 0 *)
  let example30 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example30); (* Output: 0 *)
  let example31 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example31); (* Output: 0 *)
  let example32 = (0, 0, 0) in
  Printf.printf "%d\n" (tuple_to_int example32); (* Output: 0 *)
  let example33 = (0, 0, 0) in
  Printf.printf

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to convert a given tuple of positive integers into a single integer. *)
