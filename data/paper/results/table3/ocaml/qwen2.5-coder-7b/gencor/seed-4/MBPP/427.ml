
let rec change_date_format (dt : string) : string = 
  let parts = StringLabels.uncapitalize_ascii in
  let parts = StringLabels.uncapitalize_ascii in
  let rec date dt parts =
    match parts with
    | [year; month; day] -> day ^ "-" ^ month ^ "-" ^ year
    | _ -> failwith "Invalid date format"
  in date dt (StringLabels.uncapitalize_ascii)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to convert a date of yyyy-mm-dd format to dd-mm-yyyy format. *)
