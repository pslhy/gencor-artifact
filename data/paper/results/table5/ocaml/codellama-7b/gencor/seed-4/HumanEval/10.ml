
let rec make_palindrome (string : string) : string =
  if string = "" then
    ""
  else
    let prefix, suffix =
      let rec aux (i : int) : string * string =
        if i = 0 then
          ("", string)
        else if string.[i] <> string.[String.length string - i] then
          aux (i - 1)
        else
          (string.[0..(i - 1)], string.[i + 1..(String.length string - i - 1)])
      in
      aux (String.length string / 2)
    in
    prefix ^ (String.concat "" (List.rev (String.to_seq (prefix ^ suffix))))

let () =
  Printf.printf "%s\n" (make_palindrome (read_line ()))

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
