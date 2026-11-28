
let rec group_tuples (input : string list list) : string list list =
    match input with
    | [] -> []
    | h::t -> (h, t)::(group_tuples t)

let common_first_element (input : string list list) : string =
    match input with
    | [] -> ""
    | h::t ->
        match h with
        | [] -> ""
        | h_head::_ ->
            let grouped = group_tuples input in
            let sorted = List.map (fun (x, y) -> x, y) grouped |> List.sort (fun (x, _) (y, _) -> compare x y) in
            fst (List.split sorted |> List.hd)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find common first element in given list of lists. *)
