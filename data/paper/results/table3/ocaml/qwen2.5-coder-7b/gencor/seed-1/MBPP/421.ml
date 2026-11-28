
let rec concatenate_tuple (test_tup :  string * string * int * string) : string = 
  let rec concat lst acc = 
    match lst with 
    | [] -> acc
    | x::xs -> concat xs (acc ^ x) in
  concat (List.map string_of_int (List.tl (List.rev (List.of_seq (List.to_seq [ fst test_tup; snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [ snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [snd test_tup; string_of_int (List.nth (List.of_seq (List.to_seq [snd test_tup; string_of_int (List.nth (List

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to concatenate each element of tuple by the delimiter. *)
