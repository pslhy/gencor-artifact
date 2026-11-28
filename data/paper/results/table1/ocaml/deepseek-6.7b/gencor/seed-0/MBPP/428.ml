
let rec shell_sort (my_list : int list) : int list =
    let rec sort_next_interval (my_list: int list) (interval : int ) : int list =
    match my_list with
    | [] -> []
    | _ when interval > List.length my_list -> my_list
    | _ ->
    let (first_interval, second_interval) = List.fold_right (fun x (a,b) -> ((x :: a),(match b with | [] -> [] | _::_ -> (List.nth_opt b (List.length b - interval) |> Option.value ~decr a

# set_binary_mode_in

#incr a

# set_binary_mode_in a

#incr 
# set_binary_mode_in a

# set_binary_mode_in
a

# set_binary_mode_in a

#  incr 

# set_binary_mode_in a

# set_binary_mode_in
b

# set_binary_mode_in
 a
 # set_binary_mode_in a

# set_binary_mode_in a

# incr

# set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in
classify_float!
set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in a

#  set_binary_mode_in
a

# set_binary_mode_in
b

# set_binary_mode_in
a

# set_binary_mode_in
a

# set_binary_mode_in
ceil a

# set_binary_mode_in
 a

# set_binary_mode_in a

#  set_binary_mode_in
b

# set_binary_mode_in
decr a

# set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in a

# set_binary_mode_in
ceil a

# set_binary_mode_in a

# set_binary_mode_in
ceil a

# set_binary_mode_in
a

# set_binary_mode_in
b

# set_binary_mode_in
epsilon_float!
a really_input!
set_binary_mode_in
 a

# set_binary_mode_in
 a

# set_binary_mode_in
ceil a

# set_binary_mode_in
 a

# set_binary_mode_in
 a
 # set_binary_mode_in
 a

# set_binary_mode_in a

# set_binary_mode_in
a

# set_binary_mode_in
a

# set_binary_mode_in
ceil a

# set_binary_mode_in
b

# set_binary_mode_in
ceil a

# set_binary_mode_in
b

# set_binary_mode_in
a

# set_binary_mode_in
ceil a

# set_binary_mode_in
 ceil a

# set_binary_mode_in
 b

# set_binary_mode_in
b

# set_binary_mode_in
ceil a

# set_binary_mode_in
a

# set_binary_mode_in
 a

# set_binary_mode_in
 a

# set_binary_mode_in
exp!
exp!


a!x!
!Parsing

  





















































  













































































































































































































































































































































































































































































































































(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort the given list by using shell sort. *)
