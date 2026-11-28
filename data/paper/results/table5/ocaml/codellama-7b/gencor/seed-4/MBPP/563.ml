
let rec extract_values (text : string) : string list =
  let len = String.length text in
  let rec loop (i : int) (values : string list) : string list =
    if i >= len then
      values
    else
      match text.[i] with
      | '"' ->
        let j =
          try
            String.index_from text (i + 1) '}'
          with
          Not_found ->
            len
        in
        String.sub text (i + 1) (j - i - 1) :: values
      | _ ->
        loop (i + 1) values
  in
  loop 0 []

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to extract values between quotation marks from a string. *)
