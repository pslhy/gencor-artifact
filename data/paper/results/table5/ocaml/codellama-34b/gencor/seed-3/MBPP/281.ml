
let rec all_unique (test_list : int list) : bool =
  if test_list = [] then
    true
  else
    let first_element = test_list.((0,test_list. (-1)) in_channel_length) in
    let rest_of_list = (0,test_list. (-1)) in_channel_length in
    first_element <> rest_of_list.((0,rest_of_list. (-1)) in_channel_length) && 
      all_unique (rest_of_list. ((0,rest_of_list. (-1)) in_channel_length))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to check if the elements of a given list are unique or not. *)
