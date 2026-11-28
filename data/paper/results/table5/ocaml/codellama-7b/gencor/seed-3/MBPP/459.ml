
let rec remove_uppercase (str1 : string) : string =
  if str1 = "" then "" else
  let (head, tail) = (String.get str1 0) :: String.sub str1 1 (String.length str1 - 1) in
  if Char.uppercase_ascii head = head then remove_uppercase tail
  else head :: remove_uppercase tail

let remove_uppercase (str1 : string) : string =
  remove_uppercase (String.lowercase_ascii str1)

let () =
  Printf.printf "remove_uppercase(\"HELLO\") = %s" (remove_uppercase "HELLO")

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to remove uppercase substrings from a given string. *)
