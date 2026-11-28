
let rec words_in_sentence (sentence : string) : string = 
    let words = sentence |> String.split_on_char ' ' in
    let length = Array.length words in
    (* Creates a list of tuples containing the word and its length *)
    let word_lengths = Array.map (fun word -> (word, String.length word)) words in
    let filtered_word_lengths = Array.fold_left (fun acc (word, length) -> 
        if length |> Int.rem 2 <> 0 then (word, length) :: acc else acc) [] word_lengths in
    filtered_word_lengths |> Array.of_list |> Array.sort (fun (_, length1) (_, length2) -> length1 - length2) 
    |> Array.map fst |> String.concat " "

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     You are given a string representing a sentence, *)
(*     the sentence contains some words separated by a space, *)
(*     and you have to return a string that contains the words from the original sentence, *)
(*     whose lengths are prime numbers, *)
(*     the order of the words in the new string should be the same as the original one. *)
(*     Example 1: *)
(*     >>> words_in_sentence "This is a test" *)
(*     "is" *)
(*     Example 2: *)
(*     >>> words_in_sentence "lets go for swimming" *)
(*     "go for" *)
(*     Constraints: *)
(*     * 1 <= len(sentence) <= 100 *)
(*     * sentence contains only letters *)
