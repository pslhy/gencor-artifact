
let rec extract_string (str : string list) (l : int) : string list =
    match str with
    | [] -> []
    | _ ->
        let rec extract_string_tail (str : string list) (l : int) (acc : string list) : string list =
            match str with
            | [] -> acc
            | h :: t ->
                if h.("size") < l then
                    extract_string_tail t l acc
                else
                    let new_acc = h.("size") :: acc in
                    extract_string_tail t (l - h.("size")) new_acc
        in
        extract_string_tail str l []
;;

let _ = extract_string ["hello"; "world"; "abc"; "def"; "ghi"] 10;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to extract specified size of strings from a given list of string values. *)
