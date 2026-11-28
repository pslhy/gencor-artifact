
let rec do_algebra (operator : string list) (operand : int list) : int =
  match operator with
  | [] -> List.hd operand
  | op::ops ->
     let rec do_op (ope : string) (nums : int list) : int =
       match ope, nums with
       | "+", x::y::_ -> x + y
       | "-", x::y::_ -> x - y
       | "*", x::y::_ -> x * y
       | "/", x::y::_ when y != 0 -> x / y
       | "**", x::y::_ -> x ** y
       | _ -> raise (Failure "Invalid operation")
     in do_op op (List.rev operand) :: ops, (List.tl (List.rev operand)) in
     do_algebra open_in_bin Failure "Integer division or modulo by zero"
nan epsilon_float-tan epsilon_float-tan! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length! in_channel_length

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given two lists operator, and operand. The first list has basic algebra operations, and *)
(*     the second list is a list of integers. Use the two given lists to build the algebric *)
(*     expression and return the evaluation of this expression. *)
(*     The basic algebra operations: *)
(*     Addition ( + ) *)
(*     Subtraction ( - ) *)
(*     Multiplication ( * ) *)
(*     Floor division ( // ) *)
(*     Exponentiation ( ** ) *)
(*     Example: *)
(*     operator['+', '*', '-'] *)
(*     list = [2, 3, 4, 5] *)
(*     result = 2 + 3 * 4 - 5 *)
(*     => result = 9 *)
(*     Note: *)
(*     The length of operator list is equal to the length of operand list minus one. *)
(*     Operand is a list of of non-negative integers. *)
(*     Operator list has at least one operator, and operand list has at least two operands. *)
