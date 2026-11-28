
let rec make_palindrome (string : string) : string =
  let palindrome =
    String.sub string 0 (List.length (String.to_seq string |> List.filter (fun x -> x = string.[0]) |> List.rev |> List.rev))
  in
  match palindrome with
  | "" -> string
  | _ -> palindrome ^ (String.sub (String.make (String.length palindrome) string.[0]) 0 (String.length palindrome) |> String.to_seq |> List.rev |> List.rev |> String.of_seq)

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
