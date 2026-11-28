
let rec frequency_lists (list1 : int list list) : (int * int) list =
  match list1 with
  | [] -> []
  | h::t -> (frequency_lists h) @ (frequency_lists t)

and frequency_list (list1 : int list) : (int * int) list =
  match list1 with
  | [] -> []
  | h::t -> (h, (List.length (List.filter (fun x -> x = h) list1))) :: (frequency_list t)

let flatten_list (list1 : int list list) : int list =
  match list1 with
  | [] -> []
  | h::t -> h @ (List.concat (List.map (fun sublist -> List.map (fun x -> x) sublist) t))

let get_frequencies (list1 : int list list) : (int * int) list =
  frequency_lists (flatten_list list1)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find frequency of each element in a flattened list of lists, returned in an association list. *)
