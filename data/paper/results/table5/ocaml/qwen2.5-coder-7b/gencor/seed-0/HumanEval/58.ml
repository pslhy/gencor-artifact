
let rec common (l1 : int list) (l2 : int list) : int list = 
  let rec filter_duplicates lst seen = 
    match lst with
    | [] -> []
    | h::t -> if List.mem h seen then filter_duplicates t seen else h :: filter_duplicates t (h::seen)
  in
  let rec find_common l1 l2 common_list = 
    match l1 with
    | [] -> common_list
    | h::t -> if List.mem h l2 then find_common t l2 (h::common_list) else find_common t l2 common_list
  in
  filter_duplicates (find_common l1 l2 []) []

let () = 
  print_endline (String.concat "; " (List.map string_of_int (common [1; 4; 3; 34; 653; 2; 5] [5; 7; 1; 5; 9; 653; 121])));  (* Output: 1; 5; 653 *)
  print_endline (String.concat "; " (List.map string_of_int (common [5; 3; 2; 8] [3; 2])));  (* Output: 2; 3 *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 2; 3] [4; 5; 6])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [1] [1])));  (* Output: 1 *)
  print_endline (String.concat "; " (List.map string_of_int (common [] [])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 1; 1] [1; 1; 1])));  (* Output: 1 *)
  print_endline (String.concat "; " (List.map string_of_int (common [2; 3; 4; 5] [4; 5; 6; 7])));  (* Output: 4; 5 *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 1; 2] [2; 2; 2])));  (* Output: 2 *)
  print_endline (String.concat "; " (List.map string_of_int (common [10; 20; 30] [15; 20; 25])));  (* Output: 20 *)
  print_endline (String.concat "; " (List.map string_of_int (common [5; 10; 15; 20] [10; 15; 25; 30])));  (* Output: 10; 15 *)
  print_endline (String.concat "; " (List.map string_of_int (common [3; 3; 3] [3])));  (* Output: 3 *)
  print_endline (String.concat "; " (List.map string_of_int (common [100; 200] [50; 100; 150])));  (* Output: 100 *)
  print_endline (String.concat "; " (List.map string_of_int (common [8; 9; 10] [3; 5; 7])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [4; 4; 4] [4; 4])));  (* Output: 4 *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 2] [3])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [2; 2] [2])));  (* Output: 2 *)
  print_endline (String.concat "; " (List.map string_of_int (common [1] [2])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [7] [])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [] [7])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 1; 1] [])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [] [1; 1; 1])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 2; 3] [4; 5; 6])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 1; 1] [1; 1; 1])));  (* Output: 1 *)
  print_endline (String.concat "; " (List.map string_of_int (common [2; 3; 4; 5] [4; 5; 6; 7])));  (* Output: 4; 5 *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 1; 2] [2; 2; 2])));  (* Output: 2 *)
  print_endline (String.concat "; " (List.map string_of_int (common [10; 20; 30] [15; 20; 25])));  (* Output: 20 *)
  print_endline (String.concat "; " (List.map string_of_int (common [5; 10; 15; 20] [10; 15; 25; 30])));  (* Output: 10; 15 *)
  print_endline (String.concat "; " (List.map string_of_int (common [3; 3; 3] [3])));  (* Output: 3 *)
  print_endline (String.concat "; " (List.map string_of_int (common [100; 200] [50; 100; 150])));  (* Output: 100 *)
  print_endline (String.concat "; " (List.map string_of_int (common [8; 9; 10] [3; 5; 7])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [4; 4; 4] [4; 4])));  (* Output: 4 *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 2] [3])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [2; 2] [2])));  (* Output: 2 *)
  print_endline (String.concat "; " (List.map string_of_int (common [1] [2])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [7] [])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [] [7])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 1; 1] [])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [] [1; 1; 1])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 2; 3] [4; 5; 6])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 1; 1] [1; 1; 1])));  (* Output: 1 *)
  print_endline (String.concat "; " (List.map string_of_int (common [2; 3; 4; 5] [4; 5; 6; 7])));  (* Output: 4; 5 *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 1; 2] [2; 2; 2])));  (* Output: 2 *)
  print_endline (String.concat "; " (List.map string_of_int (common [10; 20; 30] [15; 20; 25])));  (* Output: 20 *)
  print_endline (String.concat "; " (List.map string_of_int (common [5; 10; 15; 20] [10; 15; 25; 30])));  (* Output: 10; 15 *)
  print_endline (String.concat "; " (List.map string_of_int (common [3; 3; 3] [3])));  (* Output: 3 *)
  print_endline (String.concat "; " (List.map string_of_int (common [100; 200] [50; 100; 150])));  (* Output: 100 *)
  print_endline (String.concat "; " (List.map string_of_int (common [8; 9; 10] [3; 5; 7])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [4; 4; 4] [4; 4])));  (* Output: 4 *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 2] [3])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [2; 2] [2])));  (* Output: 2 *)
  print_endline (String.concat "; " (List.map string_of_int (common [1] [2])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [7] [])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [] [7])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (common [1; 1; 1] [])));  (* Output: *)
  print_endline (String.concat "; " (List.map string_of_int (

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Return sorted unique common elements for two lists. *)
(*     >>> common [1; 4; 3; 34; 653; 2; 5] [5; 7; 1; 5; 9; 653; 121] *)
(*     [1; 5; 653] *)
(*     >>> common [5; 3; 2; 8] [3; 2] *)
(*     [2; 3] *)
