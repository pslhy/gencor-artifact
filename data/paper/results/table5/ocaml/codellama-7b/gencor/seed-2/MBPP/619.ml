
let rec move_num (test_str : string) : string =
    match test_str with
    | [] -> test_str
    | x :: xs when Char.equal x '0' || Char.equal x '1' || Char.equal x '2' || Char.equal x '3'
                    || Char.equal x '4' || Char.equal x '5' || Char.equal x '6' || Char.equal x '7'
                    || Char.equal x '8' || Char.equal x '9' ->
                    move_num xs ^ x
    | x :: xs -> move_num xs ^ x

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to move all the numbers to the end of the given string. *)
