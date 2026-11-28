
let rec divisible_by_digits (startnum : int) (endnum : int) : int list =
  if startnum > endnum then []
  else
    let number = startnum in
    let digits = number |> string_of_int |> String.split_on_char '0' in
    let digits_sum =
      digits
      |> List.map (fun digit -> int_of_string digit)
      |> List.fold_left (+) 0 in
    if number mod digits_sum = 0 then number :: divisible_by_digits (startnum + 1) endnum
    else divisible_by_digits (startnum + 1) endnum

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find numbers within a given range from startnum ti endnum where every number is divisible by every digit it contains. https://www.w3resource.com/mlthon-exercises/lambda/mlthon-lambda-exercise-24.php *)
