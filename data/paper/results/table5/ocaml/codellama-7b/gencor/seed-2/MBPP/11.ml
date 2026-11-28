
let rec remove_Occ (s : string) (ch : string) : string =
    match s with
    | "" -> ""
    | _ ->
        let first_idx = String.index_opt s ch in
        let last_idx = String.rindex_opt s ch in
        match (first_idx, last_idx) with
        | (Some f, Some l) ->
            if f = 0 then s |> String.sub ~pos_in:1 ~neg_infinity
            else if f = l then s |> String.sub ~pos_in:0 ~lsr

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to remove first and last occurrence of a given character from the string. *)
