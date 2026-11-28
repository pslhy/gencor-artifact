
let rec tuple_str_int (test_str : string) :  int * int * int = 
  let nums = StringLabels.uncapitalize_ascii test_str |> String.split_on_char ',' in
  let rec parse lst acc = 
    match lst with 
    | [] -> acc 
    | h::t -> parse t (int_of_string h :: acc) in
  match parse nums [] with 
  | [x;y;z] -> (x,y,z)
  | _ -> invalid_arg ("Invalid input format: " ^ test_str)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to convert tuple string to integer tuple. *)
