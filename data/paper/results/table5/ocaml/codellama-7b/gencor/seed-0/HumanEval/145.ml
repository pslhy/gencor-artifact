
let rec order_by_points (nums : int list) : int list =
  match nums with
  | [] -> []
  | h :: t ->
    let sum =
      List.fold_left (fun acc n -> acc + n) 0 (abs h :: t)
    in
    let ordered_nums =
      List.filter (fun n -> n <> h) t
      |> List.sort (fun m n -> compare (sum + abs m) (sum + abs n))
      |> List.map abs
    in
    h :: ordered_nums

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function which sorts the given list of integers *)
(*     in ascending order according to the sum of their digits. *)
(*     Note: if there are several items with similar sum of their digits, *)
(*     order them based on their index in original list. *)
(*     For example: *)
(*     >>> order_by_points [1; 11; (-1); (-11); (-12)] *)
(*     [(-1); (-11); 1; (-12); 11] *)
(*     >>> order_by_points [] *)
(*     [] *)
