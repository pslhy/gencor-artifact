
let rec is_num_decagonal (n : int) : int = 
    let a = n * 4 + 3 
    in a * a * a

let nth_decagonal_number (n : int) : int = 
    is_num_decagonal (n - 1)


(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the nth decagonal number. *)
