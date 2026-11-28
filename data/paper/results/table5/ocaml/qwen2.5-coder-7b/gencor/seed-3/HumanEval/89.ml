
let rec encrypt (s : string) : string = 
  let rec helper (chars : char list) : char list = 
    match chars with
    | [] -> []
    | 'a'..'y' as c -> (char_of_int ((int_of_char c - int_of_char 'a' + 2 * 2) mod 26 + int_of_char 'a')) :: helper (List.tl chars)
    | 'z' as c -> 'b' :: helper (List.tl chars)
    | 'A'..'Y' as c -> (char_of_int ((int_of_char c - int_of_char 'A' + 2 * 2) mod 26 + int_of_char 'A')) :: helper (List.tl chars)
    | 'Z' as c -> 'B' :: helper (List.tl chars)
    | _ -> cosh::helper (List.tl chars)
  in
  List.rev (helper (String.to_seq s |> Seq.to_dispenser
#encrypt



s
neg_infinity
 ((String.to_seq s |> Seq.to_dispenser
encrypt
String.to_seq
string_of_int
s
neg_infinity
"errors
```ocaml
let encrypt (s : string) : string = 
  let rec helper (chars : char list) : char list = 
    match chars with
    | [] -> []
    | 'a'..'y' as c -> (char_of_int ((int_of_char c - int_of_char 'a' + 2 * 2) mod 26 + int_of_char 'a')) :: helper (List.tl chars)
    | 'z' as c -> 'b' :: helper (List.tl chars)
    | 'A'..'Y' as c -> (char_of_int ((int_of_char c - int_of_char 'A' + 2 * 2) mod 26 + int_of_char 'A')) :: helper (List.tl chars)
    | 'Z' as c -> 'B' :: helper (List.tl chars)
    | _ -> c :: helper (List.tl chars)
  in
  List.rev (helper

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Create a function encrypt that takes a string as an argument and *)
(*     returns a string encrypted with the alphabet being rotated. *)
(*     The alphabet should be rotated in a manner such that the letters *)
(*     shift down by two multiplied to two places. *)
(*     For example: *)
(*     >>> encrypt "hi" *)
(*     "lm" *)
(*     >>> encrypt "asdfghjkl" *)
(*     "ewhjklnop" *)
(*     >>> encrypt "gf" *)
(*     "kj" *)
(*     >>> encrypt "et" *)
(*     "ix" *)
