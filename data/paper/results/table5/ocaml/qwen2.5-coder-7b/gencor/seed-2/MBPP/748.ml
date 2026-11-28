
let rec capital_words_spaces (str1 : string) : string = 
    let rec find_space idx str2 = 
        match str2.[idx] with
        | 'A' .. 'Z' when idx > 0 -> str2.[0] :: find_space (idx - 1) (" " ^ String.sub str2 1 (String.length str2 - 1))
        | _ -> str2.[idx] :: find_space (idx - 1) str2
    in 
    let find_space_a str2 = 
        match str2 with
        | "" -> []
        | s -> find_space (String.length s - 1) s
    in 
    String.of_seq (find_space_a (Seq.of_dispenser
string_of_int (List.length "helloWorld"))" -> List.rev acc
    | _ ->
        let rec find_char idx acc =
          if idx = String.length s then
            acc
          else
            if s.[idx] >= 'A' && s.[idx] <= 'Z' then


(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to put spaces between words starting with capital letters in a given string. *)
