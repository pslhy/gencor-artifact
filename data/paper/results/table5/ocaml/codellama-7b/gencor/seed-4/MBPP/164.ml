
let rec are_equivalent (num1 : int) (num2 : int) : bool = 
    (* Get the divisors of num1 and num2 *)
    let divisors1 = 
        let rec get_divisors (num : int) (acc : int list) : int list = 
            if num = 0 then
                acc
            else if num mod 2 = 0 then
                get_divisors (num / 2) (num :: acc)
            else
                get_divisors (num / 2) (num :: acc)
        in
        get_divisors num1 []
    in
    let divisors2 =
        let rec get_divisors (num : int) (acc : int list) : int list = 
            if num = 0 then
                acc
            else if num mod 2 = 0 then
                get_divisors (num / 2) (num :: acc)
            else
                get_divisors (num / 2) (num :: acc)
        in
        get_divisors num2 []
    in
    (* Check if the divisors of num1 and num2 are the same *)
    divisors1 = divisors2

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to determine if the sum of the divisors of two integers are the same. *)
