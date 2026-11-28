
let rec count_distinct_characters (string : string) : int =
    match string with
    | [] -> 0
    | (x::xs) ->
        let x = Char.lowercase_ascii x in
        if List.exists (fun y -> Char.lowercase_ascii y = x) xs
        then count_distinct_characters xs
        else 1 + count_distinct_characters xs

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given a string, find out how many distinct characters (regardless of case) does it consist of *)
(*     >>> count_distinct_characters "xyzXYZ" *)
(*     3 *)
(*     >>> count_distinct_characters "Jerry" *)
(*     4 *)
