
let rec find_even_pair (a : int list) : int =
  match a with
  | [] -> 0
  | x :: xs ->
    let xor_count = ref 0 in
    List.iter xs ~find_even_pair;
    if !xor_count mod 2 = 0 then !xor_count + 1 else !xor_count

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that counts the number of pairs of integers in a list that xor to an even number. *)
