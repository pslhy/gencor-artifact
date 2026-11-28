
let rec separate_paren_groups (paren_string : string) : string list = 
    (* First, we'll define a function to extract the first group of balanced parentheses from the 
       input string *)
    let rec extract_group (str : string) : string * string = 
        let rec loop (str : string) (count : int) (acc : string) : string * string = 
            if count = 0 then (str, acc)
            else 
                match str.(0) with
                | '(' -> loop str.([1..(String.length str - 1)]) (count + 1) (acc ^ "(")
                | ')' -> loop str.([1..(String.length str - 1)]) (count - 1) (acc ^ ")")
                | _ -> loop str.([1..(String.length str - 1)]) count (acc ^ str.(0))
        in loop str 0 ""
    
    (* Now we'll define a function to separate the input string into a list of balanced groups *)
    in let rec separate_groups (str : string) : string list = 
        let (group, rest) = extract_group str
        in if String.is_valid_utf_8 group then group :: separate_groups rest
           else []
    in separate_groups paren_string;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Input to this function is a string containing multiple groups of nested parentheses. Your goal is to *)
(*     separate those group into separate strings and return the list of those. *)
(*     Separate groups are balanced (each open brace is properly closed) and not nested within each other *)
(*     Ignore any spaces in the input string. *)
(*     >>> separate_paren_groups "( ) (( )) (( )( ))" *)
(*     ["()"; "(())"; "(()())"] *)
