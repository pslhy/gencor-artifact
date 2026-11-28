
let rec text_match_one (text : string) : bool = 
    (* base case: end of string reached and no more 'b's found *)
    if String.length text = 0 then (* Text has been completely matched *)
        false
    (* else case: try to match 'a' followed by one or more 'b's *)
    else if text.[0] = 'a' && text_match_one (String.sub text 1 (String.length text - 1)) then (* Found 'a' followed by one or more 'b's *)
        true
    (* else case: does not match 'a' followed by one or more 'b's, try to find 'a' in the rest of the string *)
    else
        text_match_one (String.sub text 1 (String.length text - 1))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that matches a string that has an a followed by one or more b's. *)
