
let rec first_repeated_char (str1 : string) : string option =
match str1 with
| s when s. 
          (String.
     index str1
 (String. 
   length str1) >= 0) ->
 (match String.index str1
                     (fun c -> String.contains s
                                                 (Char.escaped c) &&
                                 c > Char.chr 65) with
                     None -> None
                     | Some i -> Some (s.[i]))
| _ -> None

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the first repeated character in a given string. *)
