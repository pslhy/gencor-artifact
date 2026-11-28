
let rec amicable_numbers_sum (limit : int) : int =
  let amicable_numbers =
    List.filter (fun (x, y) -> x <> y && x + y = 2 * limit)
      (List.init (limit + 1) (fun x -> (x, x :: ref [])))
  in
  List.fold_left ( + ) 0 amicable_numbers

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sum all amicable numbers from 1 to a specified number. *)
