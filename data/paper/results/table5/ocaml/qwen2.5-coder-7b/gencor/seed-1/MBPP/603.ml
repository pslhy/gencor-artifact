
let rec get_ludic (n : int) : int list = 
  let rec check (lst : int list) (num : int) : bool = 
    match lst with
    | [] -> true
    | x :: xs -> if x * num > n then true else check xs num
  in
  let filtered = List.filter (fun x -> check [(1; 2)] x) [1..(2*n - 1)] in
  List.rev (List.filter (fun x -> x mod 2 <> 0 || x = 2) filtered)



(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to get all lucid numbers smaller than or equal to a given integer. *)
