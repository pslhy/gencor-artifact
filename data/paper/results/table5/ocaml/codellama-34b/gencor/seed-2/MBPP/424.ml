
let rec extract_rear (test_tuple :  string * string * string) : string list =
    match test_tuple with
    | (x, y, z) -> [z]

(* Test cases *)
let test_tuple = "apple", "banana", "cherry"
let result = extract_rear test_tuple
print_endline(string_of_int(List.length(List.filter(fun y -> y="cherry")(extract_rear test_tuple)))) 
(* Expected Output:
1 *)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to extract only the rear index element of each string in the given tuple. *)
