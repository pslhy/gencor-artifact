
let rec is_polite (n : int) : int =
  let d = n |> string_of_int |> String.split_on_char '0' |> List.length in
  if d = 1 || (d = 2 && n |> string_of_int |> String.get 1 = '1') then
    n
  else
    is_polite (n + 1)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find nth polite number. geeksforgeeks.org/n-th-polite-number/ *)
