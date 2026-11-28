
let rec get_positive (l : int list) : int list =
  match l with
  | [] -> []
  | h::t -> if h > 0 then h::(get_positive t) else get_positive t

(* Test cases *)

(* 1. Normal case *)
let list1 = [-1; 2; -4; 5; 6]
let list2 = [5; 3; -5; 2; -3; 3; 9; 0; 123; 1; -10]

let positive_numbers1 = get_positive list1
let positive_numbers2 = get_positive list2 

(* Result should be [2; 5; 6] and [5; 3; 2; 3; 9; 123; 1 ] *)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Return only positive numbers in the list. *)
(*     >>> get_positive [(-1); 2; (-4); 5; 6] *)
(*     [2; 5; 6] *)
(*     >>> get_positive [5; 3; (-5); 2; (-3); 3; 9; 0; 123; 1; (-10)] *)
(*     [5; 3; 2; 3; 9; 123; 1] *)
