
let rec count_distinct_characters (string : string) : int =
  match string with
  | "" -> 0
  | (first::rest) ->
    let char = first in
    let is_distinct = ref true in
    for i = 0 to String.length string - 1 do
      if String.lowercase_ascii char = String.lowercase_ascii string.[i] then
        is_distinct := false
    done;
    let count = count_distinct_characters string in
    if !is_distinct then count + 1 else count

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
