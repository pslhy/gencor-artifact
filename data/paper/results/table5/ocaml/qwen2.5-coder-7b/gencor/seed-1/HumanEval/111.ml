
let rec histogram (test : string) : (string * int) list = 
  let rec count_chars acc str =
    match str with 
      "" -> acc
    | x::xs ->
        let new_acc =
          if List.mem_assoc x acc then
            let count = List.assoc x acc in
           List.remove_assoc x acc @ [x, count + 1]
          else
            acc @ [(x, 1)]
        in
        count_chars new_acc xs
  and max_in_list lst =
    match lst with
      [] -> None
    | x::xs -> 
        let rec max_acc = function
          [] -> Some(x)
        | y::ys ->
            if snd y > snd x then max_acc ys else max_acc (x::ys)
        in
        max_acc xs
  in
  match count_chars [] (String.split_on_char ' ' test) with
    [] -> []
  | x ->
      let max_val = 
        max_in_list x 
        |> Option.get 
        |> snd 
      in
      List.filter (fun(_,v) -> v = max_val) x

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given a string representing a space separated lowercase letters, return an association list *)
(*     of the letter with the most repetition and containing the corresponding count. *)
(*     If several letters have the same occurrence, return all of them. *)
(*     Example: *)
(*     >>> histogram "a b c" *)
(*     [("a", 1); ("b", 1); ("c", 1)] *)
(*     >>> histogram "a b b a" *)
(*     [("a", 2); ("b", 2)] *)
(*     >>> histogram "a b c a b" *)
(*     [("a", 2); ("b", 2)] *)
(*     >>> histogram "b b b b a" *)
(*     [("b", 4)] *)
(*     >>> histogram "" *)
(*     [] *)
