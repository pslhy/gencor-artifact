
let rec is_multiply_prime (a : int) : bool =
    let rec find_prime (n : int) : int list =
        if n = 1 then []
        else if is_multiply_prime n then n :: find_prime (n - 1)
        else find_prime (n - 1)
    in
    let primes = find_prime (a / 2) in
    let prod = ref 1 in
    let found = ref false in
    for i = 0 to (primes. 
        (if a = !prod then found := true
        prod := !prod * primes.(input(), int_of_string())) = int_of_string(read_line())
print_int(4;
let rec max (a, b) =
if a > b then a else b
in
max(a, bool_of_string" then begin
                                let lb = ( lb + (String.length nm1) + 10 )
                               in
                                let () =
                                let argga = int_of_string{head arg;} in

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that returns true if the given number is the multiplication of 3 prime numbers *)
(*     and false otherwise. *)
(*     Knowing that (a) is less then 100. *)
(*     Example: *)
(*     >>> is_multiply_prime 30 *)
(*     true *)
(*     30 = 2 * 3 * 5 *)
