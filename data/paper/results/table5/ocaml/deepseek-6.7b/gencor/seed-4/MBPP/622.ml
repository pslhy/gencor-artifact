
let rec get_median (arr1 : int list) (arr2 : int list) (n : int) : float =
  if n = 1 then
    float_of_int (max (List.nth arr1 0) (List.nth arr2 0))
  else if n = 2 then
    float_of_int (max (List.nth arr1 0) (List.nth arr2 0)) /. 2.
  else (
    let median1 = get_median (List.tl arr1) (List.tl arr2) (n - 1) in
    let median2 = get_median (List.tl (List.rev arr1)) (List.tl (List.rev arr2)) (n - 1) in
    (median1 +. median2) /. 2.
  )

let find_median_sorted_arrays (nums1 : int list) (nums2 : int list) : float =
  let length_nums1 = List.length nums1 in
  let length_nums2 = List.length nums2 in
  if length_nums1 <> length_nums2 then
    failwith "The two input arrays must have the same size"
  else
    get_median nums1 nums2 (length_nums1)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the median of two sorted lists of same size. *)
