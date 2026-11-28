
let rec find_Rotations (str : string) : int =
  let str_len = String.length str in
  let double_str = String.concat "" [str; str] in
  let len_double_str = String.length double_str in
  let next_arr = Array.make len_double_str 0 in
  let i = ref 1 in
  let j = ref 0 in
  while !i < len_double_str do
    if double_str.[char_of_int !j] = double_str.[char_of_int !i] then (
      incr i;
      next_arr.(!i) <- !j + 1;
      j := !j + 1
    )
    else if !j = 0 then (
      incr i;
      next_arr.(!i) <- 0
    )
    else j := next_arr.(!j)
  done;
  str_len - (next_arr.(len_double_str - 1) + 1)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the minimum number of rotations (greater than 0) required to get the same string. *)
