
let rec substract_elements (test_tup1 :  int * int * int) (test_tup2 :  int * int * int) :  int * int * int = 
  let sub x y = x - y in
  (sub (fst test_tup1) (fst test_tup2), sub (snd test_tup1) (snd test_tup2), sub (truncate (float (List.nth (Array.to_list (Array.of_list [test_tup1; test_tup2])) 2)) (truncate (float (List.nth (Array.to_list (Array.of_list [test_tup1; test_tup2])) 1)) (List.nth (Array.to_list (Array.of_list [test_tup1; test_tup2])) 0)))
; let employee_age = [12; 45; 78] in
let current_age = [10] in
print_int (Array.get (Array.of_list (substract_elements (12, 45, 78) (10, 10, 10))) 1); print_endline "";
print_int (Array.get (Array.of_list (substract_elements (12, 45, 78) (10, 10, 10))) 0); print_endline "";
print_int (Array.get (Array.of_list (substract_elements (12, 45, 78) (10, 10, 10))) 2); print_endline ""
; let print_ages ages = Array.iter (fun age -> print_int age; print_endline "") ages
 in
print_ages (Array.of_list (substract_elements (12, 45, 78) (10, 10, 10)))
; let print_current_age current_age = Array.iter (fun age -> print_int age; print_endline "") current_age
 in
print_current_age (Array.of_list current_age)
; let check_functionality () =
  let expected = (2, 35, 68) in
  let result = substract_elements (12, 45, 78) (10, 10, 10) in
  if result = expected then
    print_endline "Test passed."
  else
    print_endline "Test failed."
in check_functionality ()
; let complex_functionality (tup1, tup2) : bool =
  let expected = tup1 in
  let result = substract_elements (tup1) (tup2) in
  result = expected
in complex_functionality ((12, 45, 78), (10, 10, 10))
; let data_points = [(2, 3, 6); (3, 4, 7); (4, 5, 8)] in
let results = List.map (fun (tup1, tup2) -> substract_elements tup1 tup2) data_points
 in
List.iter (fun result -> print_int (fst result); print_int (snd result); print_int (truncate (float (List.nth (Array.to_list (Array.of_list [result])) 2)) print_endline "") results
; let testing_functionality (tup1, tup2) : bool =
  let expected = tup1 in
  let result = substract_elements tup1 tup2 in
  result = expected
in testing_functionality ((12, 45, 78), (10, 10, 10))
; let complex_data_points = [(1, 2, 3); (4, 5, 6); (7, 8, 9)] in
let complex_results = List.map (fun (tup1, tup2) -> substract_elements tup1 tup2) complex_data_points
 in
List.iter (fun result -> print_int (fst result); print_int (snd result); print_int (truncate (float (List.nth (Array.to_list (Array.of_list [result])) 2)) print_endline "") complex_results
; let test_data_points = [(10, 20, 30); (40, 50, 60); (70, 80, 90)] in
let test_results = List.map (fun (tup1, tup2) -> substract_elements tup1 tup2) test_data_points
 in
List.iter (fun result -> print_int (fst result); print_int (snd result); print_int (truncate (float (List.nth (Array.to_list (Array.of_list [result])) 2)) print_endline "") test_results
; let check_complex_functionality () =
  let expected = [(2, 3, 6); (3, 4, 7); (4, 5, 8)] in
  let result = List.map (fun (tup1, tup2) -> substract_elements tup1 tup2) complex_data_points in
  if result = expected then
    print_endline "Complex test passed."
  else
    print_endline "Complex test failed."
in check_complex_functionality ()
; let check_test_functionality () =
  let expected = [(0, 0, 0); (0, 0, 0); (0, 0, 0)] in
  let result = List.map (fun (tup1, tup2) -> substract_elements tup1 tup2) test_data_points in
  if result = expected then
    print_endline "Test functionality check passed."
  else
    print_endline "Test functionality check failed."
in check_test_functionality ()
; let complex_functionality_check () =
  let expected = [(0, 0, 0); (0, 0, 0); (0, 0, 0)] in
  let result = List.map (fun (tup1, tup2) -> substract_elements tup1 tup2) complex_data_points in
  if result = expected then
    print_endline "Complex functionality check passed."
  else
    print_endline "Complex functionality check failed."
in complex_functionality_check ()
; let functionality_check () =
  let expected = [(2, 3, 6); (3, 4, 7); (4, 5, 8)] in
  let result = List.map (fun (tup1, tup2) -> substract_elements tup1 tup2) data_points in
  if result = expected then
    print_endline "Functionality check passed."
  else
    print_endline "Functionality check failed."
in functionality_check ()
; let print_functionality () =
  let test_tup1 = (12, 45, 78) in
  let test_tup2 = (10, 10, 10) in
  let result = substract_elements test_tup1 test_tup2 in
  print_int (fst result); print_int (snd result); print_int (truncate (float (List.nth (Array.to_list (Array.of_list [result])) 2)) print_endline "")
in print_functionality ()
; let reduce_functionality (tup1, tup2) : bool =
  let expected = tup1 in
  let result = substract_elements tup1 tup2 in
  result = expected
in reduce_functionality ((12, 45, 78), (10, 10, 10))
; let tuple_diff (tup1, tup2) : (int * int * int) =
  let (a1, b1, c1) = tup1 in
  let (a2, b2, c2) = tup2 in
  (a1 - a2, b1 - b2, c1 - c2)
in tuple_diff ((12, 45, 78), (10, 10, 10))
; let test_print_functionality () =
  let test_tup1 = (12, 45, 78) in
  let test_tup2 = (10, 10, 10) in
  let result = substract_elements test_tup1 test_tup2 in
  print_int (fst result); print_int (truncate (float (List.nth (Array.to_list (Array.of_list [result])) 1)) print_int (truncate (float (List.nth (Array.to_list (Array.of_list [result])) 2)) print_endline "")
in_channel_length
mod
seek_out
sin
complex_functionality
;set_binary_mode_out
;seek_out
;
seek_out
; 
seek_out
;
seek_out
;
seek_out
;
seek_out
;
seek_out
;
seek_out
;
seek_out
;
seek_out
;
seek_out
;
seek_out
;
seek_out
;
seek_out
;
seek_out
;
s

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that takes in two tuples and subtracts the elements of the first tuple by the elements of the second tuple with the same index. *)
