
let rec max_sum (arr : int list) : int =
  let len = List.length arr in
  if len < 3 then
    (* Base case: The empty list or a list with a single element has a sum of 0 *)
    0
  else 
    (* Bitsonic subsequence can either start from the beginning, the ending, or somewhere in the middle.
       Thus, we should find the maximum of (max_sum arr, max_sum (List.tl (List.rev arr))) *)
    max (max_sum arr) (max_sum (List.tl (List.rev arr)))

and max_sum_inc (arr : int list) : int =
  let len = List.length arr in
  if len = 1 then
    (* Base case: A list with a single element *)
    List.hd arr
  else 
    max (List.hd arr) (List.hd arr + max_sum_inc (List.tl arr))
    
and max_sum_dec (arr : int list) : int =
  let len = List.length arr in
  if len = 1 then
    (* Base case: A list with a single element *)
    List.hd arr
  else
    max (List.hd arr) (List.hd arr + max_sum_dec (List.tl arr))
  
(* Find the maximum sum of a bitonic subsequence *)
let bitonic_subseq (arr : int list) : int =
  List.fold_left (fun max_sum num -> max max_sum (num + (max_sum_inc (List.tl (List.rev arr)) + max_sum_dec (List.tl arr)))) 0 arr

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that takes a list and finds the maximum sum of a bitonic subsequence for the given list, where a sequence is bitonic if it is first increasing and then decreasing. *)
