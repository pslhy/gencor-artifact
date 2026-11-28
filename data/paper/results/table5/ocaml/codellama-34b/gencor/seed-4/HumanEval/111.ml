
let rec histogram (test : string) : (string * int) list = 
    let helper (test : string) : (string * int) list = 
        let length = String.length test in
        (* Creates a list of all characters in the input string *)
        let rec all_chars (index : int) : char list = 
            if index >= length then []
            else List.hd test @ all_chars (index + 1) in
        match all_chars 0 with
        | [] -> []
        | hd :: tl ->
            let hd_count = (String.make 1 hd, List.length (String.split_on_char hd test)) in
            let tl_count = (String.make 1 hd, List.length (String.split_on_char hd test)) in
            hd_count :: tl_count :: [] in
    helper test

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given a string representing a space separated lowercase letters, return an association list *)
(*     of the letter with the most repetition and containing the corresponding count. *)
(*     If several letters have the same occurrence, return all of them. *)
(*     Example: *)
(*     >>> histogram "a b c" *)
(*     [("a", 1); ("b", 1); ("c", 1)] *)
(*     >>> histogram "a b b a" *)
(*     [("a", 2); ("b", 2)] *)
(*     >>> histogram "a b c a b" *)
(*     [("a", 2); ("b", 2)] *)
(*     >>> histogram "b b b b a" *)
(*     [("b", 4)] *)
(*     >>> histogram "" *)
(*     [] *)
