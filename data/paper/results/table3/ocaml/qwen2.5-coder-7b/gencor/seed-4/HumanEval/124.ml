
let rec valid_date (date : string) : bool = 
  let parts = StringLabels.split_on_char '-' date in
  match parts with
  | [month; day; year] ->
      let is_valid_month month = 
        try 
          let m = int_of_string month in 
          m >= 1 && m <= 12
        with _ -> false
      in
      let is_valid_day day month year =
        try 
          let d = int_of_string day in
          let y = int_of_string year in
          if month = "2" then 
            (d >= 1 && d <= 29)
            || (d = 30 && (y mod 4 = 0 && (y mod 100 <> 0 || y mod 400 = 0)))
            || (d = 30 && (y mod 4 = 0 && (y mod 100 <> 0 || y mod 400 = 0)))
          else if month = "4" || month = "6" || month = "9" || month = "11" then
            d >= 1 && d <= 30
          else
            d >= 1 && d <= 31
        with _ -> false
      in
      is_valid_month month && is_valid_day day month year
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
