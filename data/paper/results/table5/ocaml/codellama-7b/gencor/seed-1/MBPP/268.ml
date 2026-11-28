
let rec find_star_num (n : int) : int =
  let rec aux (acc : int) (num : int) : int =
    if num > 0 then
      let fact = num in
      let rec factorial (acc : int) (num : int) : int =
        if num <= 1 then acc else factorial (num * acc) (num - 1) in
      let nth_fact = factorial 1 num in
      aux (acc * nth_fact) (num - 1)
    else
      acc in
  aux 1 n

let star_num_n (n : int) = find_star_num n

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the n'th star number. *)
