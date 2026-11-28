
let rec valid_date (date : string) : bool =
    if date = "" then false
    else
        let segments = String.split_on_char '-' date in
        match segments with
        | [|""; ""; "";|] ->
            let month = int_of_string segments.(0) in
            let day = int_of_string segments.(1) in
            let year = int_of_string segments.(2) in
            valid_date day month year
        | _ -> false

let valid_date day month year =
    if month = 2 then day <= 29
    else
        let is_leap_year = (year mod 4 = 0 && year mod 100 <> 0) || year mod 400 = 0 in
        let days_in_month = [|31; 28; 31; 30; 31; 30; 31; 31; 30; 31; 30; 31|] in
        day >= 1 && day <= days_in_month.(month - 1) && is_leap_year
;;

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
