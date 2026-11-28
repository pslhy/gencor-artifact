
let rec text_match_one (text : string) : bool = 
  match text with 
  | "" -> false
  | x::xs when x = 'a' -> 
      let rec b_match (lst : char list) : bool = 
        match lst with 
        | [] -> false
        | y::ys when y = 'b' -> b_match ys
        | _ -> true 
      in b_match xs  
  | _ -> false

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that matches a string that has an a followed by one or more b's. *)
