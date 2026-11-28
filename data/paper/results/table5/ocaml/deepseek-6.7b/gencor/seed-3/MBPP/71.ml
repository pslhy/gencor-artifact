
let rec comb_sort (nums : int list) : int list =
  let shrink_factor = 1.3 in
  let rec get_gap (gap : int) : int =
    if float_of_int (gap) /. shrink_factor < 1.0 then
      int_of_float (floor (gap /. shrink_factor))
    else
      gap in
  let rec swap_elements (split_nums : int list) (index_i : int) (index_j : int) : int list =
    if split_nums = [] then split_nums
    else if index_j >= List.length split_nums then split_nums
    else if split_nums.(index_i) > split_nums.(index_j)
    then
      let swap (x : int list) : int =
        if index_i = 0 then
          split_nums.(index_j)
        else if index_i = index_j then
          split_nums.(index_i - 1)
        else
          split_nums.(index_i - 1) in
      let swap_rest (x : int list) : int list =
        if index_i = 0 then
          List.init (List.length split_nums) (fun x -> if x >= index_j then swap split_nums else split_nums.(x))
        else if index_i = index_j then
          List.init (List.length split_nums) (fun x -> if x >= index_i then swap split_nums else split_nums.(x))
        else
          List.init (List.length split_nums) (fun x -> if x = index_i then swap split_nums else if x = index_j then swap split_nums else split_nums.(x)) in
      swap_rest (split_nums) index_i index_j
    else
      split_nums
  in
  let rec sort_list (unsorted : int list) (gap : int) : int list =
    if gap <= 0 then
      unsorted
    else
      let rec sort_iter (remaining : int list) (gap : int) : int list =
        if remaining = [] then
          remaining
        else if List.length remaining <= gap then
          remaining
        else
          let unsorted =
            List.init (List.length remaining) (fun x -> if x >= gap then remaining.(x) else remaining.(gap))
          in
          let sorted =
            List.init (List.length unsorted) (fun x -> if x mod gap = 0 then unsorted.(x) else remaining.(x))
          in
          sort_iter sorted gap
      in
      let sorted =
        List.init (List.length unsorted) (fun x -> if x mod gap = 0 then unsorted.(x) else unsorted.(x))
      in
      sort_list sorted (get_gap gap)
  in
  let rec comb_iter (nums : int list) (gap : int) : int list =
    if gap <= 1 && nums = List.sort (fun x y -> if x < y then -1 else if x = y then 0 else 1) nums then
      nums
    else
      let sorted = sort_list nums gap in
      comb_iter sorted (get_gap gap)
  in
  comb_iter nums (List.length nums);;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort a list of elements. *)
