
let rec merge_sorted_list (num1 : int list) (num2 : int list) (num3 : int list) : int list =
    match num1, num2, num3 with
    | (x::_, []), _, [] -> x::[]
    | _, (y::_), []    -> y::[]
    | [], _, (z::_)    -> z::[]
    | (x::xs)          ->
        match num2, num3 with
        | y::ys, _ ->
            match compare (List.hd ys) (List.hd num2) with
            | 1 ->
                List.hd ys :: merge_sorted_list num1 ys num3
            | 0 ->
                List.hd ys :: merge_sorted_list num1 ys num3
            | _ ->
                List.hd num1 :: merge_sorted_list num1 num2 ys
        | _, zs ->
            match compare (List.hd num2) (List.hd num3) with
            | 1 ->
                List.hd num2 :: merge_sorted_list num1 num2 num3
            | 0 ->
                List.hd num2 :: merge_sorted_list num1 num2 num3
            | _ ->
                List.hd num3 :: merge_sorted_list num1 num2 num3
    | _ -> []

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to merge three lists into a single sorted list. *)
