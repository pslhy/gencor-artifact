
let rec sort_counter (dict1 : (string * int) list) :  (string * int) list =
  match dict1 with
  | [] -> []
  | (x,y) :: tl -> min_int tl

let rec min_in (dict : (string * int) list) : (string * int) * (string * int) list =
  match dict with
  | [] -> failwith "No such error"
  | (x, y) :: tl -> 
    let ((min_x, min_y), rest_list) = min_in tl in
    if y < min_y then ((x,y), rest_list @ [(min_x, min_y)])
    else ((min_x, min_y), (x,y) :: rest_list)

let rec sort_counter (dict : (string * int) list) :  (string * int) list =
  match dict with
  | [] -> []
  | _ -> let ((x,y), rest_list) = min_in dict in (x,y) :: sort_counter rest_list

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort an association list by value. *)
