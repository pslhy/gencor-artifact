
let rec make_palindrome (string : string) : string =
  if String.length string <= 1 then
    string
  else if String.equal (String.sub string 0 (String.length string / 2)) (String.sub string ~pos_in:0 ~pos_out:(String.length string) ~neg_infinity:(String.length string - 1)) then
    string ^ (String.sub string ~pos_in:0 ~pos_out:(String.length string / 2) |> String.uppercase_ascii)
  else
    make_palindrome (String.sub string ~pos_in:0 ~pos_out:(String.length string - 1))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Find the shortest palindrome that begins with a supplied string. *)
(*     Algorithm idea is simple: *)
(*     - Find the longest postfix of supplied string that is a palindrome. *)
(*     - Append to the end of the string reverse of a string prefix that comes before the palindromic suffix. *)
(*     >>> make_palindrome "" *)
(*     "" *)
(*     >>> make_palindrome "cat" *)
(*     "catac" *)
(*     >>> make_palindrome "cata" *)
(*     "catac" *)
