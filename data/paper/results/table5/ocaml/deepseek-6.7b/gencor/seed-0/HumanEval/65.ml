
let rec circular_shift (x : int) (shift : int) : string =
    let num_digits = String.length (string_of_int x) in
    if shift > num_digits then
        let str = String.of_seq (List.to_seq (List.rev (string_of_int x |> String.to_seq |> String.to_seq))) in
        str
    else
        let str = String.of_seq (List.to_seq (List.append (string_of_int x |> String.to_seq |> List.of_seq |> List.rev)[(List.nth (string_of_int x |> String.to_seq |> List.of_seq) (shift))] @ (List.rev (List.tl (string_of_int x |> String.to_seq |> List.of_seq))))) in
        str

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Circular shift the digits of the integer x, shift the digits right by shift *)
(*     and return the result as a string. *)
(*     If shift > number of digits, return digits reversed. *)
(*     >>> circular_shift 12 1 *)
(*     "21" *)
(*     >>> circular_shift 12 2 *)
(*     "12" *)
