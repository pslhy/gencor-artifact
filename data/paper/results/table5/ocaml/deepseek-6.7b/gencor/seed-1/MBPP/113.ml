
let rec check_integer (text : string) : bool =
  match text with
  | "" -> false
  | "-" -> false
  | "+" -> false
  | _ -> check_integer (String.sub text 1 (String.length text - 1))
and check_digit (text : string) : bool =
  match text with
  | "" -> false
  | _ -> char_of_int (int_of_string (String.sub text 0 1)) <> '+' && 
          char_of_int (int_of_string (String.sub text 0 1)) <> '-' && 
          char_of_int (int_of_string (String.sub text 0 1)) <> ' '

let is_integer (str : string) : bool =
  str |> check_integer |> check_digit

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check if a string represents an integer or not. *)
