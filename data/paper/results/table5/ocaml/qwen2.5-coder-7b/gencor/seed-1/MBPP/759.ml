
let rec is_decimal (num : string) : bool = 
  let rec check_chars acc = function
    | [] -> acc && (num = "0" || num.[0] <> '0')
    | '0'::tl -> check_chars acc tl
    | '1'..'9'::tl -> check_chars true tl
    | '.'::tl -> check_chars acc tl
    | _ -> false
  in
  try
    let parts = String.split_on_char '.' num in
    match parts with
    | [integer; decimal] -> String.length decimal <= 2 && check_chars false integer
    | _ -> false
  with
  | _ -> false

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check whether a given string is a decimal number with a precision of 2. *)
