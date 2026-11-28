
let rec is_decimal (num : string) : bool =
  if num = "" then false
  else
    let num = String.concat "" (List.map (fun c -> if c = "," then "." else c) (String.split_on_char ',' num)) in
    try
      let (float_num, _) = Scanf.sscanf num "%f" in
      float_num >= 0.0 && float_num <= 100.0
    with
    | _ -> false

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check whether a given string is a decimal number with a precision of 2. *)
