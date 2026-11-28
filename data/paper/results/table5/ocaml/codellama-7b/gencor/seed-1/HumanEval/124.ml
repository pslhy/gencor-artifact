
let rec valid_date (date : string) : bool =
  let month, day, year =
    match String.split_on_char '-' date with
    | [ month; day; year ] -> (month, day, year)
    | _ -> ("", "", "")
  in
  let (month, day, year) =
    match String.split_on_char '/' date with
    | [ month; day; year ] -> (month, day, year)
    | _ -> ("", "", "")
  in
  match month, day, year with
  | "", "", "" -> false
  | month, day, year -> (
    match int_of_string month, int_of_string day, int_of_string year with
    | month, day, year ->
      (match month, month with
      | 1, 31 -> false
      | 1, 31 -> false
      | 2, 29 -> false
      | 3, 31 -> false
      | 3, 31 -> false
      | 4, 30 -> false
      | 5, 31 -> false
      | 5, 31 -> false
      | 6, 30 -> false
      | 7, 31 -> false
      | 8, 31 -> false
      | 9, 30 -> false
      | 10, 31 -> false
      | 11, 30 -> false
      | 12, 31 -> false
      | _ -> false)
  | _ -> false)
  | _ -> false

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     You have to write a function which validates a given date string and *)
(*     returns true if the date is valid otherwise false. *)
(*     The date is valid if all of the following rules are satisfied: *)
(*     1. The date string is not empty. *)
(*     2. The number of days is not less than 1 or higher than 31 days for months 1,3,5,7,8,10,12. And the number of days is not less than 1 or higher than 30 days for months 4,6,9,11. And, the number of days is not less than 1 or higher than 29 for the month 2. *)
(*     3. The months should not be less than 1 or higher than 12. *)
(*     4. The date should be in the format: mm-dd-yyyy *)
(*     >>> valid_date "03-11-2000" *)
(*     true *)
(*     >>> valid_date "15-01-2012" *)
(*     false *)
(*     >>> valid_date "04-0-2040" *)
(*     false *)
(*     >>> valid_date "06-04-2020" *)
(*     true *)
(*     >>> valid_date "06/04/2020" *)
(*     false *)
