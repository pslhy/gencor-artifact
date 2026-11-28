
let rec is_decimal (num : string) : bool =
    match num with
    | [] -> false
    | _ ->
        let int_part = List.hd num in
        let dec_part = List.tl num |> List.tl in
        let is_int_correct = int_part <= '9' && int_part >= '0' in
        if not is_int_correct then false
        else
            let rec check_dec_part = function
                | [] -> true
                | x :: xs ->
                    if x = '.' then false
                    else if x <= '9' && x >= '0' then check_dec_part xs
                    else false
            in
            check_dec_part dec_part && dec_part <> []

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check whether a given string is a decimal number with a precision of 2. *)
