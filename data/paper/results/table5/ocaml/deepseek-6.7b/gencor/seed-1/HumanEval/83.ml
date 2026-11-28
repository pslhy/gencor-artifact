
let rec starts_one_ends (n : int) : int =
  match n with
  | 1 -> 1
  | _ when n < 1 -> 0
  | _ ->
      let rec loop (n : int) (s : int) : int =
        match n with
        | 1 -> s + 1
        | _ when n < 1 -> s
        | _ -> loop (n-1) (s + starts_one_ends n)
      in
      loop n 0

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given a positive integer n, return the count of the numbers of n-digit *)
(*     positive integers that start or end with 1. *)
