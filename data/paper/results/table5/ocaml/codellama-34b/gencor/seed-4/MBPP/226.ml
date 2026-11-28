
let rec odd_values_string (str : string) : string = 
    (* Declare a new string with the same length as the input string *)
    let result : string = String.make (String.length str)
    (* Loop through each character in the input string *)
    in
    for i = 0 to String.length str - 1 do
        if i mod 2 = 0 then result.[i] str.[i]
    done;
    (* Return the new string *)
    result

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to remove the characters which have odd index values of a given string. *)
