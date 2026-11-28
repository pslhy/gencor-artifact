
let rec correct_bracketing (brackets : string) : bool =
    let rec aux (stack : char list) (brackets : string) : bool =
        match brackets with
        | [] -> stack = []
        | '<' :: tl -> aux ('<' :: stack) tl
        | '>' :: tl ->
            if stack = [] then false
            else if (stack, '_') :: tl then false
            else aux (List.tl stack) tl
        | _ -> failwith "Invalid character"
    in
    aux [] brackets

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     brackets is a string of "<" and ">". *)
(*     return true if every opening bracket has a corresponding closing bracket. *)
(*     >>> correct_bracketing "<" *)
(*     false *)
(*     >>> correct_bracketing "<>" *)
(*     true *)
(*     >>> correct_bracketing "<<><>>" *)
(*     true *)
(*     >>> correct_bracketing "><<>" *)
(*     false *)
