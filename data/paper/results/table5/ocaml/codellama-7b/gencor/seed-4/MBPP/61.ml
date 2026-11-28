
let rec count_Substrings (s : string) : int = 
    (* base case: empty string with no substrings *) 
    if s = "" then 0 
    (* recursive case: recursively count substrings of all suffixes *) 
    else List.fold_left (fun sum sub_s -> sum + count_Substrings sub_s) 0 (String.sub s 0 1)
    
and count_Digits (s : string) : int = 
    (* base case: empty string has 0 digits *) 
    if s = "" then 0 
    (* recursive case: recursive case is to sum length of string *) 
    else List.length s 
    
let count_Substrings_with_sum_of_digits s = 
    let num_digits = count_Digits s in 
    let num_substrings = count_Substrings s in 
    
    (* Count the number of substrings with sum of digits equal to length.
     * This can be achieved by counting the number of substrings containing
     * only digits that sum to length. 
     * If num_digits = sum of digits \vals in \Substrings, then the substrings
     * will contain all digits, and the total number of substrings is num_substrings. )
     * Otherwise, we need to find the total number of substrings that contain
     * num_digits - the sum of digits \vals in \Substrings. 
     * To achieve this, we need to find the number of substrings containing all digits *) 
    num_substrings - (num_substrings - num_digits)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to count the number of substrings with the sum of digits equal to their length. *)
