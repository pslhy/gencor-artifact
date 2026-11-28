
let rec find_closest_elements (numbers : float list) :  float * float =
  match numbers with
  | first :: (second :: rest) ->
    (find_closest_elements (List.map (fun num -> abs_float (num -. first)) rest) first second)
  | _ -> failwith "Not enough elements"

and find_closest_elements (numbers : float list) :  float * float =
  let rec helper (numbers : float list) (min_diff : float) (num1 : float) (num2 : float) : float * float =
    match min_float, min_float with
    | (None, None), _ -> (None, None)
    | _, (None, None) -> (None, None)
    | (_, None), (None, _) -> (None, None)
    | (None, _), (_, None) -> (None, None)
    | (Some min1, Some min2), (n1, n2) when min_float -> (None, None)
    | (Some min1, Some min2), (first_num, second_num) -> (None, None)
  in
  let sorted_numbers = List.sort compare (min_float :: max_float :: (List.rev (List.sort compare (List.tl (List.rev (List.tl (List.rev))))))) in
  let rec find_min_diff (nums_list : float list) : (float * float) option =
    match 
      let _  = List.map
  in
  List.filter (fun num -> abs_float (min_float -. max_float) 
  = List.map ()
    in_channel_length
    
     = raise_notrace
 in_channel_length
 truncate
atan!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
atan!
!
!
!
!
!
!
tan!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
 atan!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
 atan!
!
!
!
!
!
!
!
!
 atan!
!
!

!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
 acos
!
!
!
!
!
atan!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
 acos
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
begin!
!
!
!
!
!
!
!
!
!
 acos
!
!
!
!
!
!
!
atan!
!
!
!
!
!
!
!
!
 asin!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
!
 acos
!
!
!
 land

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     From a supplied list of numbers (of length at least two) select and return two that are the closest to each *)
(*     other and return them in order (smaller number, larger number). *)
(*     >>> find_closest_elements [1.0; 2.0; 3.0; 4.0; 5.0; 2.2] *)
(*     (2.0, 2.2) *)
(*     >>> find_closest_elements [1.0; 2.0; 3.0; 4.0; 5.0; 2.0] *)
(*     (2.0, 2.0) *)
