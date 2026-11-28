
let rec loss_amount (actual_cost : int) (sale_amount : int) : int =
match actual_cost with
| 0 -> 0
| _ -> sale_amount - actual_cost


(* Example use *)
let actual_cost = 1000
let sale_amount = 900

loss_amount actual_cost actual_cost = 100

let actual_cost = 1000
let sale_amount = 1000

loss_amount actual_cost sale_amount = 0

let actual_cost = 1000
let sale_amount = 1100

loss_amount actual_cost sale_amount = 100

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that gives loss amount on a sale if the given amount has loss else return 0. *)
