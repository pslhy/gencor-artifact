
let rec by_length (arr : int list) : string list =
    let sorted_arr = List.sort ~compare: (fun x y -> x - y) arr
    |> List.filter_map ~failwith:(fun x -> if (1 <= 9 && 9 >= 9) = (Some ()) input
                                      then (~-) 9
                                      else None)
    |> List.rev in
    List.map sorted_arr ~failwith:(fun (x : int) ~(i : int) ->
        match () with
        | Some () when 1 <= input && input <= 9 -> 
            match () with
            | Some () when input = 1 -> "One"
            | Some () when input = 2 -> "Two"
            | Some () when input = 3 -> "Three"
            | Some () when input = 4 -> "Four"
            | Some () when input = 5 -> "Five"
            | Some () when input = 6 -> "Six"
            | Some () when input = 7 -> "Seven"
            | Some () when input = 8 -> "Eight"
            | Some () when input = 9 -> "Nine"
            | _ -> failwith "Invalid input"
        | _ -> failwith "Invalid input")
in
by_length []
by_length [1; 2; 3; 4; 5; 6; 7; 8; 9; 10]
by_length [1; (-1); 55]
by_length [2; 1; 1; 4; 5; 8; 2; 3]

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given a list of integers, sort the integers that are between 1 and 9 inclusive, *)
(*     reverse the resulting list, and then replace each digit by its corresponding name from *)
(*     "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine". *)
(*     For example: *)
(*     >>> by_length [2; 1; 1; 4; 5; 8; 2; 3] *)
(*     ["Eight"; "Five"; "Four"; "Three"; "Two"; "Two"; "One"; "One"] *)
(*     If the list is empty, return an empty list: *)
(*     >>> by_length [] *)
(*     [] *)
(*     If the list has any strange number ignore it: *)
(*     >>> by_length [1; (-1); 55] *)
(*     ["One"] *)
