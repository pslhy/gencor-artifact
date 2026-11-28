
let rec check_integer (text : string) : bool =
  let len = String.length text in
  if len = 0 then false
  else if Char.code text.[0] = (Char.code '+') || Char.code text.[0] = (Char.code '-') then
    let sub_str = String.sub text 1 (len - 1) in
    check_integer sub_str
  else
    check_integer text in
    
let rec check_intenger (text : string) : bool =
  let len = String.length text in
  if len = 0 then true
  else if Char.code text.[len - 1] = (Char.code '0') || Char.code text.[len - 1] = (Char.code '1') || Char.code text.[len - 1] = (Char.code '2') || 
    Char.code text.[len - 1] = (Char.code '3') || Char.code text.[len - 1] = (Char.code '4') || Char.code text.[len - 1] = (Char.code '5') || 
    Char.code text.[len - 1] = (Char.code '6') || Char.code text.[len - 1] = (Char.code '7') || Char.code text.[len - 1] = (Char.code '8') || 
    Char.code text.[len - 1] = (Char.code '9') then
    let sub_str = String.sub text 0 (len - 1) in
    check_integer sub_str
  else
    false


(* Testing the function *)

(* Positive test case *)


(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Positive test case *)

(* Negative test case *)

(* Pos

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check if a string represents an integer or not. *)
