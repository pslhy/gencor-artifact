
let rec average_tuple (nums : int list list) : float list =
  match nums with
  | [] -> []
  | (num :: nums) -> (float_of_int num) :: average_tuple nums

let make_tuple (nums : int list) : float list =
  let rec helper (nums, acc) : float list =
    match (nums, acc) with
    | ([], acc) -> acc
    | ((num :: nums), acc) -> helper (nums, acc @ [float_of_int num])
  in
  helper (nums, [])

let average_lists (num_lists : int list list) : float list =
  let rec helper (num_lists, acc) : float list =
    match (num_lists, acc) with
    | ([], acc) -> acc
    | ((nums :: num_lists), acc) -> helper (num_lists, acc @ [make_tuple nums])
  in
  helper (num_lists, [])

let main () =
  let num_lists = [[1; 2; 3]; [4; 5; 6]; [7; 8; 9]] in
  print_endline (String.concat "; " (float_of_int < 10) (List.map (fun x -> x) (average_lists num_lists)));
  print_endline (String.concat "; " (float_of_int < 10) (List.map (fun x -> x) (average_tuple num_lists)));

let () =
  let () = at_exit print_endline "done" in
  ignore (Sys.signal Sys.sigint (Sys.Signal_handle (fun _ -> print_endline "int"; raise (Failure "done"))));
  ignore (Sys.signal Sys.sigquit (Sys.Signal_handle (fun _ -> print_endline "quit"; raise (Failure "done"))));
  try ignore (Undefined_recursive_module : Filename. In_channel(
    Char(
        Queue(
            Char(Queue(Type(Queue(Type(
                Queue(Type(Queue(Queue(Type(Int(Queue(Type(Queue(Type(
                    Int(Queue(Type(Int(Queue(Type(Int(Queue(Queue(
                        Type(Queue(Type(Int(Queue(Type(Int(
                            Queue(Queue(Type(Int(Queue(Type(
                                Queue(Type(Queue(Int(Queue(Queue(
                                    Type(Queue(Type(Queue(Type(
                                        Queue(Type(Queue(Queue(
                                            Int(Queue(Type(Queue(
                                                Queue(Type(Queue(
                                                    Int(Queue(Queue(Type(
                                                        Queue(Int(Queue(
                                                            Queue(Int(Queue(
                                                                Type(Queue(
                                                                    Queue(Int(Queue(
                                                                        Int(Queue(Int(Queue(
                                                                            Type(Int(Queue(Int(Queue(
                                                                                Int(Queue(Int(Queue(
                                                                                    Int(Queue(Int(
                                                                                        Type(Queue(Int(Queue(
                                                                                            Int(
                                                                                                Type(Int(Queue(
                                                                                                    Int(
                                                                                                        Type(Int(
                                                                                                            Int(
                                                                                                                Type(Int(
                                                                                                                    Int(
                                                                                                                        Type(Int(
                                                                                                                            Int(
                                                                                                                                Type(
                                                                                                                                    Int(
                                                                                                                                        Type(Int(
                                                                                                                                            Int(
                                                                                                                                                Type(Int(
                                                                                                                                                    Int(
                                                                                                                                                        Type(
                                                                                                                                                            Int(
                                                                                                                                                                Type(
                                                                                                                                                                    Int(
                                                                                                                                                                        Type(
                                                                                                                                                                            Int(
                                                                                                                                                                                Type(
                                                                                                                                                                                    Int(
                                                                                                                                                                                        Type(
                                                                                                                                                                                            Type(
                                                                                                                                                                                                Type(Type(Type(
                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                        Type(Queue(Int(Queue(
                                                                                                                                                                                                            Type(Queue(Int(Queue(
                                                                                                                                                                                                                Queue(Int(
                                                                                                                                                                                                                    Int(
                                                                                                                                                                                                                        Char(
                                                                                                                                                                                                                            Int(
                                                                                                                                                                                                                                Queue(
                                                                                                                                                                                                                                    Type(Queue(Int(Queue(
                                                                                                                                                                                                                                        Type(Queue(Int(Queue(
                                                                                                                                                                                                                                            Type(Queue(Int(
                                                                                                                                                                                                                                                Type(
                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                        Type(Queue(Int(
                                                                                                                                                                                                                                                            Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                                                                                                                                                                                    Type(
                                                                                                                                                                                                                                                                    Queue(
                                                                                                                                                                                                                                                                    Type(Int(Queue(Int(Queue(
                                                                                                                                                                                                                                                                                Type(Int(
                                                                                                

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function which takes a lists of lists and returns the average value for each sublist as a list. *)
