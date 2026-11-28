
let rec replace_spaces (text : string) : string =
  if String.contains text ' ' then
    String.sub text ~pos_in:0 ~pos_out:(String.length text - 1) ^ "_" ^ (replace_spaces (String.sub text ~pos_in:(String.length text - 1) ~pos_out:(String.length text) ^ "_"))
  else
    text

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to replace whitespaces with an underscore and vice versa in a given string. *)
