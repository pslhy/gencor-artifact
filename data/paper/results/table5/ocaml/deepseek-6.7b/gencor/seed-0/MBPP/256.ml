
let rec count_Primes_nums (n : int) : int =
    if n < 2 then 0
    else if n = 2 then 1
    else if n mod 2 = 0 then (count_Primes_nums (n - 1))
    else 1 + count_Primes_nums (n - 2)

let rec is_Prime_num (n : int) : bool =
    if n = 2 then true
    else if n < 2 || n mod 2 = 0 then false
    else let rec is_Prime_num_helper (i : int) : bool =
             if i * i > n then true
             else if n mod i = 0 then false
             else is_Prime_num_helper (i + 2)
         in is_Prime_num_helper 3

let count_Primes_nums_up_to (n : int) : int =
    let rec count_Primes_nums_up_to_helper (i : int) (count : int) : int =
        if i < 0 then count
        else count_Primes_nums_up_to_helper (i - 1) (if is_Prime_num i then count + 1 else count)
    in count_Primes_nums_up_to_helper (n - 1) 0

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function that takes in a non-negative number and returns the number of prime numbers less than the given non-negative number. *)
