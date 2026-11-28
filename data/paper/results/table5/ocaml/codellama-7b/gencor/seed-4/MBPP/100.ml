
let rec next_smallest_palindrome (num : int) : int =
  if num mod 10 = 0 && num mod 100 < 10 then
    num + 1
  else if num mod 10 = 0 && num mod 100 >= 10 then
    num + 2
  else
    let str = string_of_int num in
    let rev_str = String.make (String.length str) '\000' in
    let i = ref 0 in
    let j = ref (String.length str - 1) in
    while !i < !j do
      let temp = str.[!i] in
      rev_str.[!j] := temp;
      i := !i + 1;
      j := !j - 1;
    done;
    if str = rev_str then
      num + 1
    else
      String.concat "" (List.rev (String.split_on_char '\000' rev_str)) |> int_of_string in
next_smallest_palindrome 121

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the next smallest palindrome of a specified integer, returned as an integer. *)
