
let rec largest_prime_factor (n : int) : int =
  let rec next_prime (n : int) : int =
    if n = 2 then 3
    else if n mod 2 = 0 then next_prime (n + 1)
    else if List.for_all (fun x -> n mod x <> 0) (List.init (n / 2) (fun i -> i + 2)) then n
    else next_prime (n + 1) in
  let rec factorize (n : int) (p : int) : int list =
    if n mod p <> 0 then []
    else p :: factorize (n / p) p in
  if List.length (factorize n (next_prime 2)) = 1 then n
  else List.fold_right min (factorize n (next_prime 2)) (largest_prime_factor (n / List.fold_right ( * ) (factorize n (next_prime 2)) 1))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Return the largest prime factor of n. Assume n > 1 and is not a prime. *)
(*     >>> largest_prime_factor 13195 *)
(*     29 *)
(*     >>> largest_prime_factor 2048 *)
(*     2 *)
