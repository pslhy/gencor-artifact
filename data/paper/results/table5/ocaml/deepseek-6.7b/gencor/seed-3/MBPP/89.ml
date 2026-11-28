
let rec closest_num (n : int) : int =
  if n <= 1 then
    0
  else
    let rec divide (n : int) (i : int) : int =
      if i <= 1 then
        n
      else if n mod i = 0 then
        divide (n / i) (i - 1)
      else
        divide n (i - 1)
    in divide n (n - 1)

(* Test cases *)
let n1 = 360
let n2 = 123
let n3 = 100

let result1 = closest_num n1
let result2 = closest_num n2
let result3 = closest_num n3

let _ =
  Printf.printf "The closest smaller number to %d is: %d\n" n1 result1;
  Printf.printf "The closest smaller number to %d is: %d\n" n2 result2;
  Printf.printf "The closest smaller number to %d is: %d\n" n3 result3;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the closest smaller number than n. *)
