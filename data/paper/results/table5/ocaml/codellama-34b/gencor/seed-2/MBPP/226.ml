
let rec odd_values_string (str : string) : string =
    match str with
    | [] -> []
    | _ :: xs -> xs

let remove_odd_indices (str : string) : string =
    let rec aux (str : string) (i : int) =
        match str with
        | [] -> []
        | x :: xs -> if i mod 2 = 1 then aux xs (i + 1) else x :: aux xs (i + 1)
    in aux str 0

let () =
    let test_str = "hello"
    in let result = remove_odd_indices test_str
    in print_string "Input string : "; print_string test_str;
       print_string "Output string : "; print_string result;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to remove the characters which have odd index values of a given string. *)
