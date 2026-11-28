
let rec big_diff (nums : int list) : int =
  match nums with
  | [] -> invalid_arg "List cannot be empty"
  | [x] -> x - x (* Return 0 if there is only one element *)
  | x :: xs ->
      let min_val = min_int in (* Initial minimum value to compare with *)
      let max_val = max_int in (* Initial maximum value to compare with *)
      let rec loop min_val max_val = function
        | [] -> max_val - min_val
        | hd :: tl ->
          if hd < min_val then
            loop hd max_val tl
          else if hd > max_val then
            loop min_val hd tl
          else
            loop min_val max_val tl
      in
      loop min_val max_val nums

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the difference between largest and smallest value in a given list. *)
