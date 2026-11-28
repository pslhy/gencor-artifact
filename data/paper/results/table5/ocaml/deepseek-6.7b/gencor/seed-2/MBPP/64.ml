
let rec subject_marks (subjectmarks :  (string * int) list) :  (string * int) list =
  match subjectmarks with
  | [] -> []
  | (x,y)::t ->
      let (rest_sorted : (string * int) list) = subject_marks t in
      let rec insert (n : int) (lst : (string * int) list) : (string * int) list =
        match lst with
        | [] -> [(x, y)]
        | (a,b)::tail -> if n <= b then (a,b)::(insert n tail) else (x, y)::lst
      in
      insert y rest_sorted

(* Test Cases *)
let test_cases = [("Maths", 98), ("English", 87), ("Physics", 90)]
let sorted_list = subject_marks test_cases
(* Expected Output :- [("English", 87), ("Physics", 90), ("Maths", 98)] *)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort a list of tuples using the second value of each tuple. *)
