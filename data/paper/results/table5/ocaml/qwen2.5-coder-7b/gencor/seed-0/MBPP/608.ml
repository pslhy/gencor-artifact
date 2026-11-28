
let rec bell_Number (n : int) : int = 
  if n <= 0 then 1
  else
    let rec c (k : int) : int = 
      if k == 0 then 1
      else c (k - 1) + (k * bell_Number (n - 1))
    and b = ref 0
    in
      while b < n do
        b := !b + 1;
        if c !b == n then !b
      done;
      !b

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find nth bell number. *)
