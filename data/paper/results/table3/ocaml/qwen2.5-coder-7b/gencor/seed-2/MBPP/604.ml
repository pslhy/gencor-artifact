
let rec reverse_words (s : string) : string = 
    let trim_spaces = String.escaped (String.escaped s |>
                                     String.escaped ~frexp
                                     ~reverse_words
                                     ~reverse_words)
    in
    String.trim trim_spaces

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to reverse words seperated by spaces in a given string. *)
