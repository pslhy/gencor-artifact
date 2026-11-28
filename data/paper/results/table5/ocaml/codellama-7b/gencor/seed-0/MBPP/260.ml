
let rec newman_prime (n : int) : int =
  if n = 1 then 2
  else if (n mod 2 = 0) then failwith "not a newman-shanks-williams prime"
  else
    let rec is_newman_prime_helper (n : int) (d : int) : bool =
      if d = 1 then true
      else if (n mod d = 0) then false
      else is_newman_prime_helper n (d - 1)
    in
    let rec trial_division (n : int) (k : int) : bool =
      if k = 0 then true
      else if (n mod 2 = 0) then false
      else trial_division n (k - 1)
    in
    let rec newman_williams_prime (n : int) (k : int) : int =
      if k = 1 then n
      else if not (trial_division n k) then newman_williams_prime (n * k) (k - 1)
      else 0
    in
    newman_williams_prime 2 n

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the nth newman–shanks–williams prime number. *)
