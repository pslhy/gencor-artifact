
let rec find_length (string : string) : int =
  match string with
  | "" -> 0
  | (hd::tl) ->
    let char = String.get string 0 in
    let sub_string = String.sub string 1 (String.length string - 1) in
    if char = '0' then
      find_length sub_string + 1
    else
      find_length sub_string

let find_max_diff (string : string) : int =
  let length = ref 0 in
  let n = String.length string in
  for i = 0 to n - 1 do
    let substring = String.sub string i (n - i) in
    if find_length substring >= !length then
      length := find_length substring
  done;
  !length

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the maximum difference between the number of 0s and number of 1s in any sub-string of the given binary string. *)
