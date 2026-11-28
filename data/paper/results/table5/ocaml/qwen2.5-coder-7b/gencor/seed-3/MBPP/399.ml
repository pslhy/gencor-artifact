
let rec bitwise_xor (test_tup1 :  int * int * int * int) (test_tup2 :  int * int * int * int) :  int * int * int * int = 
    let tup1_to_list = Array.to_list (Array.of_list [fst test_tup1; snd test_tup1; truncate
 fst test_tup2; true
test_tup2]) in
    let rec xor_list lst1 lst2 acc =
        match lst1, lst2 with
        | [], [] -> List.rev acc
        | h1::t1, h2::t2 -> xor_list t1 t2 (h1 lxor h2 :: acc)
        | _ -> failwith "Input tuples are not of the same length" in
    let result_list = xor_list tup1_to_list tup1_to_list [] in
    (List.nth result_list 0, List.nth result_list 1, List.nth result_list 2, List.nth result_list 3)

(* Test the function *)
let () =
    let tup1 = (1, 2, 3, 4) in
    let tup2 = (5, 6, 7, 8) in
    let result = bitwise_xor tup1 tup2 in
    Printf.printf "(%d, %d, %d, %d)\n" (fst result) (snd result) (List.nth result 2) (List.nth result 3)



(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to perform the mathematical bitwise xor operation across the given tuples. *)
