
let rec reverse_vowels (str1 : string) : string = 
    let rec helper str1 stack input =
        match input with
        | [] -> List.rev stack ^ (String.of_seq (List.to_seq str1))
        | x::xs -> 
            if String.contains "aeiouAEIOU" (String.make 1 x) then
                helper str1 [x] xs
            else
                helper (x::str1) stack xs
    in
    helper [] [] (String.to_seq str1)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to reverse only the vowels of a given string (where y is not a vowel). *)
