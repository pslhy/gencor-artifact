
let rec shell_sort (my_list : int list) : int list =
    let gap = List.length my_list / 2 in
    let rec sort (gap : int) (list : int list) : int list =
        if gap = 0 then list
        else
            let rec insertion_sort (list : int list) : int list =
                match list with
                | [] -> []
                | x :: rest -> insertion_sort x rest @ [x]
            in
            insertion_sort (sort gap list)
    in sort gap my_list;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort the given list by using shell sort. *)
