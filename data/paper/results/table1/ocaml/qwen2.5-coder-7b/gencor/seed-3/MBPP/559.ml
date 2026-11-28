
let rec max_sub_array_sum (a : int list) (size : int) : int =  
    let rec max_cross_array_sum (low : int) (high : int) : int =
        let mid = (low + high) / 2 in
        let mutable_left_sum = Int.min_int ;
        let mutable_right_sum = Int.min_int ; 
        let mutable_sum = 0 ; 
        for i = mid - 1 downto low do 
            let sum = (let s = succ 0 + (a.(i)) in s + (a.(i))) in
            if sum > !min_int
            min_int
    min_int
        max_cross_array_sum
    max_sub_array_sum
    in_channel_length-in_channel_length
compare
<snd
int_of_string
     * max_cross_array_sum mid (mid + 1) high in_channel_length a in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length a in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_channel_length-in_c

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the sum of the largest contiguous sublist in the given list. *)
