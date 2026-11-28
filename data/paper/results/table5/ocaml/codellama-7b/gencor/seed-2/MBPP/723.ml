
let rec count_same_pair (nums1 : int list) (nums2 : int list) : int =
  match nums1, nums2 with
  | [], [] -> 0
  | h1 :: t1, h2 :: t2 -> if h1 = h2 then 1 + count_same_pair t1 t2 else count_same_pair t1 t2
  | _, _ -> failwith "Lists have different lengths."

let count_same_indices (nums1 : int list) (nums2 : int list) : int list =
  let rec helper (nums1 : int list) (nums2 : int list) (acc : int list) : int list =
    match nums1, nums2 with
    | [], [] -> acc
    | h1 :: t1, h2 :: t2 ->
        if h1 = h2 then
          helper t1 t2 (h1 :: acc)
        else
          helper t1 t2 acc
    | _, _ -> failwith "Lists have different lengths."
  in
  helper nums1 nums2 []

let () =
  let nums1 = [1; 2; 3] in
  let nums2 = [4; 5; 3] in
  print_string "Count same indices of " ;
  Printf.printf "%d, %d, %d\n" (count_same_pair nums1 nums2) (count_same_indices nums1 nums2) (nums1 = nums2) ;
  print_string "Test failure: " ;
  if count_same_pair nums1 nums2 = 1 && count_same_indices nums1 nums2 = [2, 3] && nums1 <> nums2 then
    print_string "SUCCESS"
  else
    print_string "FAILURE"

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     The input is defined as two lists of the same length. Write a function to count indices where the lists have the same values. *)
