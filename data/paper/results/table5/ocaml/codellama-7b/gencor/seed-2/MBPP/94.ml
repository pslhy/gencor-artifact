
let rec index_minimum (test_list :  (string * int) list) : string =
    match test_list with
    | [] ->  failwith "List is empty"
    | x::xs -> let (smallest, _) = x in
              let rec aux acc xs =
                match xs with
                | [] -> acc
                | x::xs -> let (compare, _) = x in
                           if compare < smallest then
                              aux x xs
                           else
                              aux acc xs in
              aux x test_list

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given a list of tuples, write a function that returns the first value of the tuple with the smallest second value. *)
