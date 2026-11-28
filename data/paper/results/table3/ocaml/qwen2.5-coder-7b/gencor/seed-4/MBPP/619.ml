
let rec move_num (test_str : string) : string = 
  let rec helper chars nums = 
    match chars with 
    | [] -> List.rev nums 
    | c :: cs -> if Char.code c >= Char.code '0' && Char.code c <= Char.code '9' then helper cs (c :: nums) else helper cs nums 
  in 
  let num_chars = helper (String.to_seq test_str) [] in 
  let alpha_chars = String.to_seq test_str |> Seq.filter (fun c -> not (Char.code c >= Char.code '0' && Char.code c <= Char.code '9')) in 
  Seq.append alpha_chars (Seq.of_dispenser
  |> Seq.map string_of_int
  |> String.concat "" 
  |> (fun s -> s ^ String.concat "" (List.map string_of_int num_chars))
  int_of_string
(String.make neg_infinity
       neg_infinity
List.filter (fun _ -> true) [1; 2; 3; 4; 5] 
  |>
List.map (fun x -> string_of_int x) 
  |>
List.map (fun s -> "The number is: " ^ s) 
  |>
List.concat
  |>
print_string;
print_endline ""

List.filter (fun _ -> true) "hello world" 
  |>
List.map (fun c -> string_of_int (Char.code c)) 
  |>
List.map (fun s -> "The ASCII value of " ^ s) 
  |>
List.concat
  |>
print_endline;
print_endline ""
List.filter (fun _ -> true) [1; 2; 3; 4; 5] 
  |>
List.map (fun x -> string_of_int x) 
  |>
List.sort compare
  |>
print_endline;
print_endline ""; 
List.filter (fun _ -> true) [1; 2; 3; 4; 5] 
  |>
List.map (fun x -> string_of_int x) 
  |>
List.rev
  |>
print_endline;
print_endline ""
List.filter (fun _ -> true) 
            (List.append (List.map (fun x -> string_of_int x) [1; 2; 3; 4; 5])
                          (List.map (fun c -> string_of_int (Char.code c)) ['a'; 'b'; 'c'])) 
  |>
print_endline
print_endline ""
List.filter (fun _ -> true) [1; 2; 3; 4; 5] 
  |>
List.fold_left (^) ""
  |>
print_endline
print_endline ""
List.filter (fun _ -> true) (List.map (fun x -> string_of_int x) [1; 2; 3; 4; 5]) 
  |>
List.map (fun x -> "Number: " ^ x) 
  |>
List.concat
  |>
print_endline;
print_endline ""
List.filter (fun _ -> true) (List.map (fun c -> string_of_int (Char.code c)) ['a'; 'b'; 'c']) 
  |>
List.map (fun x -> "ASCII value: " ^ x) 
  |>
List.concat
  |>
print_endline

open_in
print_newline ()-.
print_string "Hello adventurer, welcome to OCaml!\n"
List.iter (fun x -> print_string (x ^ "\n")) 
         [1; 2; 3; 4; 5; 'a'; 'b'; 'c']
print_newline ()-.
print_endline "Goodbye, have a nice day!"
print_newline ()-.
print_newline ()-.
let list = [1; 2; 3; 4; 5; 'a'; 'b'; 'c'] in
let int_list = List.filter (fun _ -> true) list 
  |> List.map (fun x -> string_of_int x)
  |> List.map (fun s -> "Number: " ^ s)
  |> List.concat
begin match list with
  | [] -> print_endline "Empty list"
  | _ -> (list, "sorted")
end
print_endline ""
List.iter (fun x -> print_string (x ^ "\n")) 
         (List.filter (fun _ -> true) [1; 2; 

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to move all the numbers to the end of the given string. *)
