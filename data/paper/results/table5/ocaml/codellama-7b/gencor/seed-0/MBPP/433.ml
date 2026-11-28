
let rec check_greater (arr : int list) (number : int) : bool =
  match arr with
  | [] -> false
  | head :: tail -> if head > number then true
                   else check_greater tail number

let arr = [1; 2; 3; 4; 5]
let number = 3

let result = check_greater arr number
print_string (if (check_greater arr number) then "Entered number is greater than the elements of the list"
                                            else "Entered number is not greater than the elements of the list")

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check whether the entered number is greater than the elements of the given list. *)
