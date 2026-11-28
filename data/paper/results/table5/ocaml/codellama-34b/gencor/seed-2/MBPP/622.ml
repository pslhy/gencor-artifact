
let rec get_median (arr1 : int list) (arr2 : int list) (n : int) : float =
    let mid = n / 2 in
    if n = 1 then
        float_of_int (arr1.(!mid) + arr2.(!mid)) /. 2.0
    else if n mod 2 = 0 then
        let m1 = get_median arr1 arr2 (mid - 1) in
        let m2 = get_median arr1 arr2 mid in
        (m1 +. m2) /. 2.0
    else
        let m1 = get_median arr1 arr2 (mid - 1) in
        let m2 = get_median arr1 arr2 mid in
        let m3 = get_median arr1 arr2 (mid + 1) in
        (m1 +. m2 +. m3) /. 3.0

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the median of two sorted lists of same size. *)
