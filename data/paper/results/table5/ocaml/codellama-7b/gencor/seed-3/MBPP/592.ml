
let rec sum_Of_product (n : int) : int =
  if n = 1 then
    1
  else
    let c1 = n * (n - 1) / 2 in
    let c2 = (n - 1) * (n - 2) / 2 in
    c1 * c2 + sum_Of_product (n - 1)

;;

let main () =
  let n = read_int () in
  Printf.printf "%d\n" (sum_Of_product n);
  (* Do not forget to check the input argument *)
  if n < 0 then Printf.printf "Negative n not allowed."

;;

let () = main ();

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the sum of the product of consecutive binomial co-efficients. *)
