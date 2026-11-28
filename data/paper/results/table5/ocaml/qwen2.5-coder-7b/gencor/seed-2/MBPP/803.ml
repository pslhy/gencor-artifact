
let rec is_perfect_square (n : int) : bool = 
    let rec find_square (i : int) : bool = 
        match compare (i * i) n with
        | 0 -> true
        | x when x < 0 -> find_square (i + 1)
        | _ -> false
    in
    if n < 0 then false else find_square 0



(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check whether the given number is a perfect square or not. https://www.geeksforgeeks.org/check-if-given-number-is-perfect-square-in-cpp/ *)
