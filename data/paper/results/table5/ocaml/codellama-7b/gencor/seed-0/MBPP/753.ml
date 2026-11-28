
let rec min_k (test_list :  (string * int) list) (k : int) :  (string * int) list =
    match test_list with
        | [] -> []
        | [m] -> [m]
        | _ ->
            let (min_ele, idx) = min_k (List.tl test_list) k in
            if List.mem (List.hd test_list) min_ele == true then
                [List.hd test_list] @ [List.tl min_ele]
            else
                min_ele

let _ =
    let list = ["H", 20;
               "A", 10;
               "C", 30;
               "B", 40;
               "F", 50;
               "E", 60] in
    let k = 3 in
    let expected = ["H", 20;
                   "A", 10;
                   "C", 30] in
    let result = min_k list k in
    if List.for_all2 (fun a b -> a = b) result expected then
        print_endline "Pass"
    else
        print_endline "Fail"

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find minimum k records from tuple list. https://www.geeksforgeeks.org/mlthon-find-minimum-k-records-from-tuple-list/ - in this case a verbatim coml of test cases *)
