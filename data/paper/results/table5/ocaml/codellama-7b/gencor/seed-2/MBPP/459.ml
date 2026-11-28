
let rec remove_uppercase (str1 : string) : string =
  match String.index_opt str1 ~fst:Char.uppercase_ascii with
  | Some (i, _) -> str1.[0..(ignore)] ^ (remove_uppercase (str1.[ignore+1..(-1)]) : string)
  | None -> str1

let main () =
  let input_str = "Hello WorlD" in
  let output_str = remove_uppercase (input_str : string) in
  Printf.printf "%s\n" output_str

let () = main ()

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to remove uppercase substrings from a given string. *)
