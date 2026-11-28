
let rec amicable_numbers_sum (limit : int) : int =
  let amicable_numbers =
    let rec amicable_numbers_aux (n : int) (amicable_numbers : int list) : int list =
      if n > limit then
        amicable_numbers
      else
        let d_of_n = List.fold_left (+) 0 (List.map (fun x -> x * x) (List.rev (List.rev (string_of_int n) |> List.map int_of_char))) in
        let s_of_n = n + d_of_n in
        let rec check_amicable (amicable_numbers : int list) : int list =
          if s_of_n = d_of_n then
            amicable_numbers
          else
            match amicable_numbers with
            | [] -> []
            | x :: xs ->
              if s_of_n = x then
                n :: xs
              else
                check_amicable (xs)
        in
        check_amicable amicable_numbers
  in
  List.fold_left (+) 0 amicable_numbers_aux 1 []

in
amicable_numbers_sum 100

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sum all amicable numbers from 1 to a specified number. *)
