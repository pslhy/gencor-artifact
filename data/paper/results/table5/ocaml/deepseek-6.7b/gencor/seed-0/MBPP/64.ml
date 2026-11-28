
let rec subject_marks (subjectmarks :  (string * int) list) :  (string * int) list =
    match subjectmarks with 
    |[] -> []
    |(x, y)::xs ->
        let smaller_sorted = subject_marks xs in
        let rec insert y l =
            match l with 
            |[] -> [(x,y)]
            |(a,b)::t -> if y < b then (x,y)::l else (a,b)::(insert y t)
        in insert y smaller_sorted ;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort a list of tuples using the second value of each tuple. *)
