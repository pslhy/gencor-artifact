
let rec bell_Number (n : int) : int = 
    if n = 0 then 1
    else 
        let rec sum (k : int) (acc : int) : int = 
            if k > n then acc
            else sum (k + 1) (acc + (Array.get bell_Number k)) 
        in
        sum 0 0
and bell_Numbers (n : int) : int array = 
    let rec build_array (n : int) (acc : int array) : int array = 
        if n < 0 then acc
        else build_array (n - 1) (Array.set acc n (bell_Number n); acc) 
    in
    build_array n (Array.create_float (n + 1))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find nth bell number. *)
