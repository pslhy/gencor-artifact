
let rec exchange (lst1 : int list) (lst2 : int list) : string =
  if lst1 = [] && lst2 = [] then
    "NO"
  else if lst1 = [] || lst2 = [] then
    "NO"
  else
    let is_even (x : int) : bool = x mod 2 = 0 in
    match lst1 with
    | [] -> exchange (lst2)
    | hd1 :: tl1 -> if is_even hd1 then
      match lst2 with
      | [] -> "NO"
      | hd2 :: tl2 -> if is_even hd2 then exchange (tl1) (tl2)
      else exchange (tl1) (tl2)
    else
      match lst2 with
      | [] -> exchange (tl1)
      | hd2 :: tl2 -> exchange (tl1) (tl2)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     In this problem, you will implement a function that takes two lists of numbers, *)
(*     and determines whether it is possible to perform an exchange of elements *)
(*     between them to make lst1 a list of only even numbers. *)
(*     There is no limit on the number of exchanged elements between lst1 and lst2. *)
(*     If it is possible to exchange elements between the lst1 and lst2 to make *)
(*     all the elements of lst1 to be even, return "YES". *)
(*     Otherwise, return "NO". *)
(*     For example: *)
(*     >>> exchange [1; 2; 3; 4] [1; 2; 3; 4] *)
(*     "YES" *)
(*     >>> exchange [1; 2; 3; 4] [1; 5; 3; 4] *)
(*     "NO" *)
(*     It is assumed that the input lists will be non-empty. *)
