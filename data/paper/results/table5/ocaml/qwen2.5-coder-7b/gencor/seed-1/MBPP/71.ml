
let rec comb_sort (nums : int list) : int list = 
  let rec comb (gap: int) (swap: bool) (lst: int list) : int list =
    match gap, swap, lst with
    | _, _, [] | _, _, [_] -> lst
    | gap, swap, h1 :: h2 :: t when gap = 1 ->
        if h1 < h2 then comb 1 false t else comb 1 true (h2 :: h1 :: t)
    | gap, _, h1 :: h2 :: t -> 
        let new_gap = gap - gap / 1.3 |> int_of_float |> max 1 in
        comb new_gap (swap || h1 > h2) ([h2] @ (comb new_gap swap h1 :: t))
  in
  let rec find_max_gap (lst: int list) : int =
    match lst with
    | [] | [_] -> 1
    | h1 :: h2 :: t -> max h1 h2 :: find_max_gap (h2 :: t)
  in
  let init_gap = find_max_gap nums |> (fun g -> g - g / 1.3 |> int_of_float |> max 1) in
  comb init_gap false nums

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort a list of elements. *)
