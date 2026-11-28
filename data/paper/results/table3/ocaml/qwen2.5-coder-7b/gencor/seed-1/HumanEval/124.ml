
let rec valid_date (date : string) : bool = 
  let split_date date = 
    let str_list = StringLabels. split_on_char '-' date in
    if List.length str_list = 3 then str_list else raise (Invalid_argument "Invalid format") in
  
  let is_valid_month month = 
    try 
      let month_int = int_of_string month in 
      month_int >= 1 && month_int <= 12 
    with 
      | Invalid_argument _ -> false in
  
  let is_valid_day day month year = 
    try 
      let day_int = int_of_string day in 
      let month_int = int_of_string month in 
      let year_int = int_of_string year in 
      if month_int = 2 then 
        if day_int >= 1 && day_int <= 29 then true 
        else false 
      else if month_int = 4 || month_int = 6 || month_int = 9 || month_int = 11 then 
        if day_int >= 1 && day_int <= 30 then true 
        else false 
      else 
        if day_int >= 1 && day_int <= 31 then true 
        else false 
    with 
      | Invalid_argument _ -> false in
  
  try 
    let [month; day; year] = split_date date in 
    is_valid_month month && is_valid_day day month year 
  with 
    | Invalid_argument _ -> false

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
