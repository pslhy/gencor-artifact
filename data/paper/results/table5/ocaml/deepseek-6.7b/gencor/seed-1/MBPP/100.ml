
let rec next_smallest_palindrome (num : int) : int =
  if num < 0 then next_smallest_palindrome (-num)
  else if num > 0 then if (num = num * 2) then (num / 2) else next_smallest_palindrome (num + 1)
  else 10;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the next smallest palindrome of a specified integer, returned as an integer. *)
