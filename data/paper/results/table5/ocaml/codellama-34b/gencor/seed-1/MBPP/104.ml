
let rec sort_sublists (input_list : string list list) : string list list =
    (* Define a function to sort a single string list. *)
    let sort_strings (strings : string list) : string list =
        strings |> List.sort ~compare:String.compare in
    (* Apply the sort_strings function to each sublist in the given input list. *)
    List.map ~format_of_string sort_strings input_list

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort each sublist of strings in a given list of lists. *)
