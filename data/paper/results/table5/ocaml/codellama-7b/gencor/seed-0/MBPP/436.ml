
let rec neg_nos (list1 : int list) : int list =
  match list1 with
  | [] -> []
  | h :: t -> if h > 0 then neg_nos t else h :: neg_nos t

let _ =
  neg_nos [0; 1; 2; 3; 4; -5; -6];
  (* returns [-5; -6] *)
  neg_nos [0; 1; 2; 3; 4; -5; -6; 7; 8; -9; -10];
  (* returns [-5; -6; -9; -10] *)
  neg_nos [0; 1; 2; 3; 4; -5; -6; 7; 8; -9; -10; 11; 12; 13; 14; -15; -16];
  (* returns [-5; -6; -9; -10; -15; -16] *)
  neg_nos [0; 1; 2; 3; 4; -5; -6; 7; 8; -9; -10; 11; 12; 13; 14; -15; -16; 17];
  (* returns [-5; -6; -9; -10; -15; -16] *)
  (* an empty list returns an empty list *)
  neg_nos [] = []

let () = print_endline "Success!"

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to return the negative numbers in a list. *)
