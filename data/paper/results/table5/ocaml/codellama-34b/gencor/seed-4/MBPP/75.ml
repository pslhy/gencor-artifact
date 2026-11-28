
let rec find_tuples (test_list :  (int * int * int) list) (k : int) :  (int * int * int) list = 
    (* base case: if the list is empty, return an empty list *)
    if test_list = [] then [] else
    (* if the first element of the tuple is not divisible by k, return an empty list *)
    if (fst test_list) mod k = 0 then
        (* if the second element of the tuple is not divisible by k, return an empty list *)
        if (snd test_list) mod k = 0 then
            (* if the third element of the tuple is not divisible by k, return an empty list *)
            if (truncate test_list) mod k = 0 then
                (* if the tuple satisfies the condition, add it to the result list and recursively process the remaining elements *)
                (test_list :: find_tuples (List.tl test_list) k)
            else []
        else []
    else []

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find tuples which have all elements divisible by k from the given list of tuples. *)
