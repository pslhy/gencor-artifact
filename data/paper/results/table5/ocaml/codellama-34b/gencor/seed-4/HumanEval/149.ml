
let rec sorted_list_sum (lst : string list) : string list = 
    let insert (e : string) (lst : string list) : string list = 
        let rec loop (e : string) (lst : string list) (acc : string list) : string list = 
            match lst with 
            | [] -> e :: acc
            | hd :: tl when e <= hd -> hd :: e :: acc
            | hd :: tl -> loop e tl (hd :: acc) in 
        loop e lst [] in 
    match lst with 
    | [] -> []
    | e :: lst -> 
        let l = sorted_list_sum lst in 
        if e mod 2 = 0 then insert e l else l

let list_sort (lst : string list) : string list = 
    let rec loop (lst : string list) (acc : string list) : string list = 
        match lst with 
        | [] -> acc
        | e :: lst -> 
            if e mod 2 = 0 then loop lst (e :: acc)
            else loop lst acc in 
    loop lst []

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that accepts a list of strings as a parameter, *)
(*     deletes the strings that have odd lengths from it, *)
(*     and returns the resulted list with a sorted order, *)
(*     The list is always a list of strings and never a list of numbers, *)
(*     and it may contain duplicates. *)
(*     The order of the list should be ascending by length of each word, and you *)
(*     should return the list sorted by that rule. *)
(*     If two words have the same length, sort the list alphabetically. *)
(*     The function should return a list of strings in sorted order. *)
(*     You may assume that all words will have the same length. *)
(*     For example: *)
(*     >>> list_sort ["aa"; "a"; "aaa"] *)
(*     ["aa"] *)
(*     >>> list_sort ["ab"; "a"; "aaa"; "cd"] *)
(*     ["ab"; "cd"] *)
