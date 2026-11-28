
let rec remove_kth_element (list1 : int list) (l : int) : int list =
    match list1 with
    | [] -> []
    | h :: t -> 
        if (l = 1) then t
        else h :: remove_kth_element t (l-1)
  
let list = [1; 2; 3; 4; 5; 6]

let k = 2

let result : int list = remove_kth_element list k

print_endline(string_of_int list)

print_endline(string_of_int (List.nth list k))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function which takes a list and returns a list with the same elements, but the k'th element removed. *)
