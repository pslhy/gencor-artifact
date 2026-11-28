
let rec is_woodall (x : int) : bool =
  match x with
  | 0 -> false
  | 1 -> false
  | _ -> is_woodall (x - succ (log (floor (sqrt (float_of_int x)))))

(* Test cases *)
let () = 
  assert (is_woodall 0 = false);
  assert (is_woodall 1 = false);
  assert (is_woodall 2 = false);
  assert (is_woodall 3 = true);
  assert (is_woodall 7 = true);
  assert (is_woodall 15 = true);
  assert (is_woodall 8 = false)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check if the given number is woodball or not. *)
