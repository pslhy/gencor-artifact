
let rec two_unique_nums (nums : int list) : int list =
  match nums with
  | [] -> []
  | _ -> let (n, uniques) = List.fold_left (fun (n, uniques) num ->
      if List.mem num uniques then (n, uniques)
      else (n+1, num::uniques)
    ) (0, []) nums in
    uniques

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to remove duplicate numbers from a given number of lists. *)
