
let rec count_divisors (n : int) : bool = 
    let divisors = 
        List.map (fun (x, y) -> y) 
            (List.filter (fun (x, y) -> x <> 0) 
                (List.map (fun x -> (x, n mod x)) (List.rev (List.tl ( List.init (n / 2 + 1) (fun x -> x)))))
            )
    in
    let divisors = List.filter (fun x -> x <> n / 2) divisors in
    let count_divisors = List.length divisors in
    if count_divisors mod 2 = 0 then
        true
    else
        false

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to check whether the count of divisors is even. https://www.w3resource.com/mlthon-exercises/basic/mlthon-basic-1-exercise-24.php *)
