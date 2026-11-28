
let rec is_multiply_prime (a : int) : bool =
  let prime_check (a : int) : bool =
    let rec check_prime (a : int) (i : int) : bool =
      if i > 100 then false
      else if a mod i = 0 && a / i = 1 then true
      else check_prime a (i + 1) in check_prime a 2 in
  let rec factorize (a : int) (factors : int list) : int list =
    if a = 1 then factors
    else factorize a (factors @ [a]) in
  let factors = factorize a [] in
  let rec is_prime (a : int) (factors : int list) : bool =
    match factors with
    | [] -> false
    | x :: [] -> x mod factors.[0] = 0 && x mod factors.[1] = 0 && x mod factors.[2] = 0
    | x :: y :: [] -> x mod factors.[0] = 0 && x mod factors.[1] = 0 && x mod factors.[2] = 0
    | x :: y :: z :: factors -> x mod factors.[0] = 0 && x mod factors.[1] = 0 && x mod factors.[2] = 0 && is_prime a (y :: z :: factors) in
  prime_check a && is_prime a factors

let is_multiply_prime a = is_multiply_prime a (is_multiply_prime a)

(* Tests *)
let () =
  Assert_failure(fun () -> is_multiply_prime (-1); false, "");
  Assert_failure(fun () -> is_multiply_prime 0; false, "");
  Assert_failure(fun () -> is_multiply_prime 1; false, "");
  Assert_failure(fun () -> is_multiply_prime 2; false, "");
  Assert_failure(fun () -> is_multiply_prime 3; false, "");
  Assert_failure(fun () -> is_multiply_prime 8; false, "");
  Assert_failure(fun () -> is_multiply_prime 9; false, "");
  Assert_failure(fun () -> is_multiply_prime 10; false, "");
  Assert_failure(fun () -> is_multiply_prime 20; false, "");
  Assert_failure(fun () -> is_multiply_prime 30; true, "");
  Assert_failure(fun () -> is_multiply_prime 34; false, "");
  Assert_failure(fun () -> is_multiply_prime 45; false, "");
  Assert_failure(fun () -> is_multiply_prime 60; false, "");
  Assert_failure(fun () -> is_multiply_prime 78; false, "");
  Assert_failure(fun () -> is_multiply_prime 89; false, "");
  Assert_failure(fun () -> is_multiply_prime 100; false, "");
  Assert_failure(fun () -> is_multiply_prime 120; false, "");
  Assert_failure(fun () -> is_multiply_prime 139; false, "");
  Assert_failure(fun () -> is_multiply_prime 150; false, "");
  Assert_failure(fun () -> is_multiply_prime 178; false, "");
  Assert_failure(fun () -> is_multiply_prime 189; false, "");
  Assert_failure(fun () -> is_multiply_prime 200; false, "");
  Assert_failure(fun () -> is_multiply_prime 220; false, "");
  Assert_failure(fun () -> is_multiply_prime 239; false, "");
  Assert_failure(fun () -> is_multiply_prime 250; false, "");
  Assert_failure(fun () -> is_multiply_prime 278; false, "");
  Assert_failure(fun () -> is_multiply_prime 289; false, "");
  Assert_failure(fun () -> is_multiply_prime 300; false, "");
  Assert_failure(fun () -> is_multiply_prime 320; false, "");
  Assert_failure(fun () -> is_multiply_prime 339; false, "");
  Assert_failure(fun () -> is_multiply_prime 350; false, "");
  Assert_failure(fun () -> is_multiply_prime 378; false, "");
  Assert_failure(fun () -> is_multiply_prime 389; false, "");
  Assert_failure(fun () -> is_multiply_prime 400; false, "");
  Assert_failure(fun () -> is_multiply_prime 420; false, "");
  Assert_failure(fun () -> is_multiply_prime 439; false, "");
  Assert_failure(fun () -> is_multiply_prime 450; false, "");
  Assert_failure(fun () -> is_multiply_prime 478; false, "");
  Assert_failure(fun () -> is_multiply_prime 489; false, "");
  Assert_failure(fun () -> is_multiply_prime 500; false, "");
  Assert_failure(fun () -> is_multiply_prime 520; false, "");
  Assert_failure(fun () -> is_multiply_prime 539; false, "");
  Assert_failure(fun () -> is_multiply_prime 550; false, "");
  Assert_failure(fun () -> is_multiply_prime 578; false, "");
  Assert_failure(fun () -> is_multiply_prime 589; false, "");
  Assert_failure(fun () -> is_multiply_prime 600; false, "");
  Assert_failure(fun () -> is_multiply_prime 620; false, "");
  Assert_failure(fun () -> is_multiply_prime 639; false, "");
  Assert_failure(fun () -> is_multiply_prime 650; false, "");
  Assert_failure(fun () -> is_multiply_prime 678; false, "");
  Assert_failure(fun () -> is_multiply_prime 689; false, "");
  Assert_failure(fun () -> is_multiply_prime 700; false, "");
  Assert_failure(fun () -> is_multiply_prime 720; false, "");
  Assert_failure(fun () -> is_multiply_prime 739; false, "");
  Assert_failure(fun () -> is_multiply_prime 750; false, "");
  Assert_failure(fun () -> is_multiply_prime 778; false, "");
  Assert_failure(fun () -> is_multiply_prime 789; false, "");
  Assert_failure(fun () -> is_multiply_prime 800; false, "");
  Assert_failure(fun () -> is_multiply_prime 820; false, "");
  Assert_failure(fun () -> is_multiply_prime 839; false, "");
  Assert_failure(fun () -> is_multiply_prime 850; false, "");
  Assert_failure(fun () -> is_multiply_prime 878; false, "");
  Assert_failure(fun () -> is_multiply_prime 889; false, "");
  Assert_failure(fun () -> is_multiply_prime 900; false, "");
  Assert_failure(fun () -> is_multiply_prime 920; false, "");
  Assert_failure(fun () -> is_multiply_prime 939; false, "");
  Assert_failure(fun () -> is_multiply_prime 950; false, "");
  Assert_failure(fun () -> is_multiply_prime 978; false, "");
  Assert_failure(fun () -> is_multiply_prime 989; false, "");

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
