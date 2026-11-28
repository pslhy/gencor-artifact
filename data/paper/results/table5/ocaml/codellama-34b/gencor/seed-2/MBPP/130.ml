
let rec max_occurrences (nums : int list) : int =
    match nums with
    | [] -> None
    | (x::xs) ->
        let (y, cnt) = (x, 0) in
        let (y', cnt') =
            List.fold_left
                (fun (y, cnt) x' -> if y = x' then (y, cnt + 1) else (y, cnt))
                (y, cnt)
                xs
        in
        if cnt > cnt' then
            Some y
        else
            Some y'

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the item with maximum frequency in a given list. *)
