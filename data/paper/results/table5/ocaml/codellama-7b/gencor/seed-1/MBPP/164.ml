
let rec are_equivalent (num1 : int) (num2 : int) : bool =
    let divisors1 = List.filter (fun x -> x > 0 && num1 mod x = 0) (List.init (num1 / 2 + 1) (fun x -> x + 1)) in
    let divisors2 = List.filter (fun x -> x > 0 && num2 mod x = 0) (List.init (num2 / 2 + 1) (fun x -> x + 1)) in
    List.length divisors1 = List.length divisors2 && List.for_all2 (fun x y -> x + y = num1 + num2) divisors1 divisors2

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to determine if the sum of the divisors of two integers are the same. *)
