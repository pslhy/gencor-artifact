
let rec remove_lowercase (str1 : string) : string =
  match str1 with
  | "" -> ""
  | _ ->
      let letter_option =
        try Some (String.index_from_opt str1 0 (Char.lowercase_ascii)) with
        | Not_found -> None
      in
      match letter_option with
      | Some n ->
          let underscore = String.make (n + 1) '_' in
          let remaining_string = remove_lowercase (String.sub str1 n (String.length str1 - n)) in
          underscore ^ remaining_string
      | None -> str1

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to remove lowercase substrings from a given string. *)
