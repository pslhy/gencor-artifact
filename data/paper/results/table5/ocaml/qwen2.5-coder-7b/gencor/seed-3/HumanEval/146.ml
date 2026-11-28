
let rec specialFilter (nums : int list) : int = 
  let isOddDigit (d : int) : bool = 
    d mod 2 <> 0 
  in
  let isSpecial (n : int) : bool = 
    if n < 10 then false else
      let digits = List.map int_of_char (Printf.sprintf "%d" (abs n)) in
      let firstDigit = List.hd digits in
      let lastDigit = List.tl (List.rev digits) |> List.hd in
      isOddDigit firstDigit && isOddDigit lastDigit
  in
  List.filter isSpecial nums |> List.length

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that takes a list of numbers as input and returns *)
(*     the number of elements in the list that are greater than 10 and both *)
(*     first and last digits of a number are odd (1, 3, 5, 7, 9). *)
(*     For example: *)
(*     >>> specialFilter [15; (-73); 14; (-15)] *)
(*     1 *)
(*     >>> specialFilter [33; (-2); (-3); 45; 21; 109] *)
(*     2 *)
