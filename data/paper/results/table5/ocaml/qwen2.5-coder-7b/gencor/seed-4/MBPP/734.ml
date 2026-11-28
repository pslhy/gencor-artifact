
let rec sum_Of_Subarray_Prod (arr : int list) : int = 
  let rec calculate_subarray_sum products idx sum len remain =
    if idx >= len then sum
    else
      let new_products = List.map (fun p -> p * arr.(idx)) products in
      let current_sum = sum + (List.fold_left (+) 0 (new_products @ products)) in
      calculate_subarray_sum (new_products @ products) (idx + 1) current_sum len (remain - 1)
  in
  let rec helper start total_sum =
    if start >= Array.length (List.to_seq arr |> total_sum
classify_float
    arr |> List.to_seq
    |> List.mapi (fun i x -> (i, x))
    |> List.fold_left (fun acc (_, x) ->
        calculate_subarray_sum [fst (List.nth arr int_of_string
			|>
        (calculate_subarray_sum [snd (List.nth arr in_channel_length)     |>
        (calculate_subarray_sum [fst (List.nth arr in_channel_length * snd (List.nth arr in_channel_length)     |>
        (calculate_subarray_sum [snd (List.nth arr in_channel_length         |>
        (calculate_subarray_sum [fst (List.nth arr in_channel_length * snd (List.nth arr in_channel_length)     |>
        (calculate_subarray_sum [snd (List.nth arr in_channel_length * snd (List.nth arr in_channel_length) * snd (List.nth arr in_channel_length)     |>
        calculate_subarray_sum [] (ignore; sum_Of_Subarray_Prod arr)
  infinity
  (calculate_subarray_sum [] (5, 1) 0 (Array.length (List.to_seq arr |> total_sum
        (calculate_subarray_sum [] (0, 1) 0 (Array.length (List.to_seq arr |> total_sum
((* Helper function to calculate the sum of all elements in a list *)
let rec sum_list lst = 
  match lsr

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find sum of products of all possible sublists of a given list. https://www.geeksforgeeks.org/sum-of-products-of-all-possible-sublists/ *)
