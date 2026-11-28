
let rec solve (s : string) : string = 
  let rec helper (acc : char list) (s : string) : char list = 
    match s with
    | "" -> List.rev acc
    | c :: cs -> 
        if Char.lowercase_ascii c = c then 
          helper ((Char.uppercase_ascii c) :: acc) cs
        else if Char.uppercase_ascii c = c then 
          helper ((Char.lowercase_ascii c) :: acc) cs
        else 
          helper (c :: acc) cs
  in
  let result = helper [] s in
  if List.for_all (fun c -> not (Char.lowercase_ascii c = c || Char.uppercase_ascii c = c)) result then
    String.concat "" (List.rev (List.map (fun c -> if c >= '0' && c <= '9' then c else 'a' ^ Char.escaped c) result))
  else
    String.concat "" (List.map Char.escaped result)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     You are given a string s. *)
(*     if s[i] is a letter, reverse its case from lower to upper or vise versa, *)
(*     otherwise keep it as it is. *)
(*     If the string contains no letters, reverse the string. *)
(*     The function should return the resulted string. *)
(*     Examples *)
(*     >>> solve "1234" *)
(*     "4321" *)
(*     >>> solve "ab" *)
(*     "AB" *)
(*     >>> solve "#a@C" *)
(*     "#A@c" *)
