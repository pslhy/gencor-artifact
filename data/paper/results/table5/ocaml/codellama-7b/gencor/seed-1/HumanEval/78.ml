
let rec hex_key (num : string) : int =
match num with
| "" -> 0
| _ ->
    let num_list = num :: List.tl (String.to_seq num |> List.of_seq) in
    if List.mem (String.get num 0) ["B"; "D"; "F"] then
        let new_num = String.sub num 1 (String.length num - 1) in
        let num_list = new_num :: List.tl (String.to_seq new_num |> List.of_seq) in
        if List.hd num_list = "0" then
            hex_key (String.sub num 1 (String.length num - 1))
        else
            if List.mem (List.hd num_list) ["B"; "D"; "F"] then
                hex_key (String.sub num 1 (String.length num - 1))
            else
                List.length num_list
else
    List.length num_list

;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     You have been tasked to write a function that receives *)
(*     a hexadecimal number as a string and counts the number of hexadecimal *)
(*     digits that are primes (prime number, or a prime, is a natural number *)
(*     greater than 1 that is not a product of two smaller natural numbers). *)
(*     Hexadecimal digits are 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F. *)
(*     Prime numbers are 2, 3, 5, 7, 11, 13, 17,... *)
(*     So you have to determine a number of the following digits: 2, 3, 5, 7, *)
(*     B (=decimal 11), D (=decimal 13). *)
(*     Note: you may assume the input is always correct or empty string, *)
(*     and symbols A,B,C,D,E,F are always uppercase. *)
(*     Examples: *)
(*     >>> hex_key "AB" *)
(*     1 *)
(*     >>> hex_key "1077E" *)
(*     2 *)
(*     >>> hex_key "ABED1A33" *)
(*     4 *)
(*     >>> hex_key "123456789ABCDEF0" *)
(*     6 *)
(*     >>> hex_key "2020" *)
(*     2 *)
