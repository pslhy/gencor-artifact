
let rec trim_tuple (test_list : int list list) (k : int) : int list list =
  match test_list with
  | [] -> []
  | [x] -> [trim_tuple x k]
  | x :: xs ->
    let first_k = List.rev (List.rev_map ~fst (fun x -> x - k) x) in
    let rest = trim_tuple xs k in
    first_k @ rest

let trim_lists (lists : 'a list list) (k : int) : 'a list list =
  List.map ~fst (fun x -> trim_tuple x k) lists

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to trim each list by k in the given lists. *)
