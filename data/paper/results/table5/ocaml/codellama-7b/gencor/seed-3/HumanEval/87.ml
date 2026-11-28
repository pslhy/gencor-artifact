
let rec get_row (lst : int list list) (x : int) :  (int * int) list =
  match lst with
  | [] -> []
  | h :: t -> begin
      match h with
      | [] -> get_row t x
      | _ ->
        let temp = List.filter (fun (i, _) -> i = x) (get_row t x) in
        List.sort compare (h, List.sort compare ~compare:(fun (_, x) (_, y) ->  compare x 0 - compare 0 x)) :: temp
    end

let () =
  let lst = [[1; 2; 3; 4; 5; 6]; [1; 2; 3; 4; 1; 6]; [1; 2; 3; 4; 5; 1]] in
  let x = 1 in
  let result = get_row lst x in
  Printf.printf "%s\n" (String.concat " " (List.map (fun (x, y) -> String.concat ", " [string_of_int x; string_of_int y]) result))

(* [1, 0]; [1, 4]; [2, 0]; [2, 5] *)

let () =
  let lst = [] in
  let x = 1 in
  let result = get_row lst x in
  Printf.printf "%s\n" (String.concat " " (List.map (fun (x, y) -> String.concat ", " [string_of_int x; string_of_int y]) result))

(* [] *)

let () =
  let lst = [[]; [1]; [1; 2; 3]] in
  let x = 3 in
  let result = get_row lst x in
  Printf.printf "%s\n" (String.concat " " (List.map (fun (x, y) -> String.concat ", " [string_of_int x; string_of_int y]) result))

(* [2, 2] *)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     You are given a 2 dimensional data, as a nested lists, *)
(*     which is similar to matrix, however, unlike matrices, *)
(*     each row may contain a different number of columns. *)
(*     Given lst, and integer x, find integers x in the list, *)
(*     and return list of tuples, [(x1, y1), (x2, y2) ...] such that *)
(*     each tuple is a coordinate - (row, columns), starting with 0. *)
(*     Sort coordinates initially by rows in ascending order. *)
(*     Also, sort coordinates of the row by columns in descending order. *)
(*     Examples: *)
(*     >>> get_row [[1; 2; 3; 4; 5; 6]; [1; 2; 3; 4; 1; 6]; [1; 2; 3; 4; 5; 1]] 1 *)
(*     [(0, 0); (1, 4); (1, 0); (2, 5); (2, 0)] *)
(*     >>> get_row [] 1 *)
(*     [] *)
(*     >>> get_row [[]; [1]; [1; 2; 3]] 3 *)
(*     [(2, 2)] *)
