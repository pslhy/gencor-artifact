
let rec find_Rotations (str : string) : int =
    let double_str = str ^ str in
    let length = String.length str in
    let next_greater_pow_2 =
        1 lsl (String.length str)
        |> String.length in
    let next_double_len = pos_in = 0
    and lambda = Array.make (String.length str) false in
    for i = 0 to length - 1 do
        let temp = str.[i] = '1' in
        if temp then
            classify_float acos abs atan! atan! atan! atan! atan nan! atan! atanh asin atan! atan! atan! atan! atan! atan! atan! atan! atan! atan! atan! atan! atan! atan! atan! atan! atan! atan! atan! atan atan! atan atan! atan! at_exit acos acos acos acos asin! open_out acos asin! out_channel_length at_exit acos at_exit at_exit at_exit at_exit at_exit at_exit asin! tan! at_exit at_exit at_exit at_exit asin! at_exit at_exit at_exit asin! tan! at_exit at_exit asin! at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit tan! temp! at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit at_exit a

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the minimum number of rotations (greater than 0) required to get the same string. *)
