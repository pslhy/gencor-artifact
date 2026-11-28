
let rec amicable_numbers_sum (limit : int) : int =
    let amicable_numbers = [] in
    let rec inner_loop (current : int) (total_sum : int) : int =
        if current > limit then
            total_sum
        else
            let pair_sum = (current, current+1) in
            if pair_sum :: amicable_numbers |> List.exists (fun (n1, n2) -> n1+n2 = pair_sum) then
                inner_loop (current + 1) (total_sum + current)
            else
                inner_loop (current + 1) total_sum
    in
    inner_loop 1 0

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sum all amicable numbers from 1 to a specified number. *)
