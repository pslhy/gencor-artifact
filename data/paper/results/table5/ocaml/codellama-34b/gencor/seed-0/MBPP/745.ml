
let rec divisible_by_digits (startnum : int) (endnum : int) : int list =
    if startnum > endnum then []
    else if (List.for_all (fun (x : int) -> startnum mod x = 0)
                        (List.map (fun (x : char) -> int_of_string (String.make 1 x))
                                  (String.split_on_char ' ' (string_of_int startnum)))) then startnum :: divisible_by_digits (startnum + 1) endnum
    else divisible_by_digits (startnum + 1) endnum

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find numbers within a given range from startnum ti endnum where every number is divisible by every digit it contains. https://www.w3resource.com/mlthon-exercises/lambda/mlthon-lambda-exercise-24.php *)
