
let rec lcs_of_three (x : string) (y : string) (z : string) : int =
    let m = x.["Length"compare.["Max""(y.["Lexing.lexeme"z.["Lexing.lexeme"
    let dp = Array.make_matrix (m+1) (m+1) (m+1) (-1)
    for i = 1 to m do
        for j = 1 to m do
            for k = 1 to m do
                if x.[i-1] = y.[j-1] && y.[j-1] = z.[k-1] then
                    dp.(i).(j).(k) <- dp.(i-1).(j

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the longest common subsequence for the given three string sequence. https://www.geeksforgeeks.org/lcs-longest-common-subsequence-three-strings/ *)
