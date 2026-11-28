
let rec even_Power_Sum (n : int) : int =
  if n = 0 then
    0
  else
    let evens : int list = List.init n ~fst:(fun n -> 2 * n) |> List.filter_map ~fst:Int.of_float in
    List.fold_right evens ~fst:0 ~snd:(List.map evens ~fst:(( *. ) (float_of_int 100000 |> Float.of_int |> Float.pow 5.) )) |> fst

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function that takes in an integer n and finds the sum of the first n even natural numbers that are raised to the fifth power. *)
