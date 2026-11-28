
let rec get_total_number_of_sequences (m : int) (n : int) : int =
  if n = 0 then 1
  else
    let current_sequences =
      List.fold_right (fun x acc -> acc + x) (get_total_number_of_sequences m (n-1)) [1; 2] in
    let previous_sequences = get_total_number_of_sequences (2*m) (n-1) in
    current_sequences + previous_sequences

let main () =
  let m = 5 in
  let n = 3 in
  Printf.printf "Number of sequences of length %d with elements greater than or equal to 2 times the previous element and less than or equal to %d: %d\n" n m (get_total_number_of_sequences m n)

let () = main ()

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that takes in positive integers m and n and finds the number of possible sequences of length n, such that each element is a positive integer and is greater than or equal to twice the previous element but less than or equal to m. *)
