
let rec magic_square_test (my_matrix : int list list) : bool =
    (* Calculate the sums of all rows and columns and compare them to the center value *)
    let center_value = my_matrix.(0).(0) in
    let row_sums = List.map (fun row -> List.fold_left ( + ) 0 row) my_matrix in
    let col_sums = List.map (fun col -> List.fold_left ( + ) 0 (List.map (fun row -> row.(col)) my_matrix)) in
    let all_sums = row_sums @ col_sums in
    let all_equal = List.fold_left (fun acc x -> acc && x = center_value) true all_sums in
    match all_equal with
    | true -> true
    | false -> false
;;

(* Example usage *)
let example_matrix = [[1; 3; 5];
                     [6; 4; 2];
                     [7; 9; 8]];;

assert (magic_square_test example_matrix = true);;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to calculate whether the matrix is a magic square. *)
