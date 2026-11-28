
let rec extract_freq (test_list :  (int * int) list) : int =
    let rec aux (acc : (int * int) list) (lst : (int * int) list) : int =
        match lst with
        | [] -> acc
        | (x, y) :: rest ->
            if List.mem_assoc x acc then
                (x, y) :: rest
            else
                aux (x, y) :: acc
    in
    aux [] test_list

let num_of_unique_tuples (test_list : (int * int) list) : int =
    List.length (extract_freq test_list)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to extract the number of unique tuples in the given list. *)
