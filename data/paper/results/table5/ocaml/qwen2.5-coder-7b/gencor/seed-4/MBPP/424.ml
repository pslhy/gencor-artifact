
let rec extract_rear (test_tuple :  string * string * string) : string list = 
    [String.get (fst test_tuple) ((String.length (fst test_tuple)) - 1); 
     String.get (snd test_tuple) ((String.length (snd test_tuple)) - 1); 
     String.get (truncate test_tuple) ((String.length (truncate test_tuple)) - 1)]

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to extract only the rear index element of each string in the given tuple. *)
