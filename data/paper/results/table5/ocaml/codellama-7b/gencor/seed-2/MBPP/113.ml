
let rec check_integer (text : string) : bool =
  match text with
  | "" -> false
  | _ ->
      let rec parse_digits (text : string) (acc : int) : int =
        match text with
        | "" -> acc
        | '0' .. '9' :: text_tail -> parse_digits text_tail (acc * 10 + (Char.code char_of_int))
        | '.' :: text_tail -> parse_digits text_tail 0
        | _ :: text_tail -> parse_digits text_tail 0
      in
      match parse_digits text 0 with
      | _ -> true
      | exception Failure "int_of_string" -> false

let () =
  let is_integer = check_integer "42" in
  Printf.printf "%b\n" is_integer;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check if a string represents an integer or not. *)
