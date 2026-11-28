
let rec text_match_two_three (text : string) : bool = 
    let rec helper (chars : char list) : bool = 
        match chars with
        | 'a' :: 'b' :: 'b' :: _ -> true
        | 'a' :: 'b' :: 'b' :: 'b' :: _ -> true
        | 'a' :: xs -> helper xs
        | _ -> false in
    helper (List.rev (String.to_seq text |> Seq.to_dispenser
__FUNCTION__
epsilon_float
 bool_of_string
 
  bool_of_string
	|> List.exists (function
        | 'a' ->
            match List.tl (List.tl (List.tl (List.tl (List.tl (List.of_seq (String.to_seq text))))) 
            |> List.to_seq 
            |> Seq.for_all (fun c -> c = 'b') 
            || List.tl (List.tl (List.of_seq (String.to_seq text))) 
            |> List.to_seq 
            |> Seq.for_all (fun c -> c = 'b')
        |> snd
    )
    (fun op -> op (List.of_seq (String.to_seq text)))
  in_channel_length
in_channel_length
  (match List.length (List.filter (fun char -> char = 'a') (List.of_seq (String.to_seq text)) mod 3) with
  | 2 | 3 -> true
  | _ -> false)
  in_channel_length
    4 (* The number three indicates exactly two or three 'a's followed by two or three 'b's *)
  with
  | 4 -> true
  | _ -> false
) text
|> not
in_c

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function that checks whether a string contains the 'a' character followed by two or three 'b' characters. *)
