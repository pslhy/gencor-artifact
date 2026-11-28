
let rec snake_to_camel (word : string) : string = 
    let is_first_char = function 
    | true -> (String.sub word 0 1).[0] <>'_'
    | false -> true in 
    match String.index_opt word '_' with 
    | None -> word
    | Some i -> (if i = 0 then String.sub word 0 1 else String.sub word 0 i) ^ 
        (String.sub word i 1 ^ (String.sub word (i + 1) (String.length word - (i + 1)))) in 
    if (String.sub (snake_to_camel "hello_world") 0 1).[0] = 'h' then 
    (match String.index_opt "hello_world" '_' with 
    | None -> "hello_world^a" 
    | Some i -> (if i = 0 then "hello_world".[0] else String.sub "hello_world" (i - 1) 2 ^ (String.sub "hello_world" i 1))) 
    else "hello_world^a" in_channel_length char_of_int(int_of_char char_of_int(char_of_int(int_of_char char_of_int(5))))

let char_to_int x = 
  match x with 
  | 'a' -> 1 
  | 'b' -> 2 
  | _ -> failwith "invalid input"

char_of_int(char_of_int(char_of_int(5)))
char_of_int(char_of_int(char_of_int(int_of_char char_of_int('1')))

classify_float -0.1
classify_float 0.0
classify_float 0exit()
  |> ignore

char_of_int(char_of_int(Int.to_string(65))
int_of_char(Char.escaped(Char.chr(99)))


int_of_char('a')
char_of_int(int_of_char('1'))
char_of_int('1')



int_of_char('a')
char_of_int(int_of_char('a'))
char_of_int(int_of_char('a'))


9
9
9
9
9




9
9
9
9
9

true true false false true true


abs_float.
    
    [`SearchResult`  ignore]
    ()

valid_float_lexem.

                    [2] Format 

    .

    over_max_boxes "" .

    [1]
    [2] -

[3331] Atomic.get('s', 'a', 'a');
        Atomic.get('x', 'a', 'a');
        Atomic.get('h', 'a', 'a');
        Atomic.get('a', 'r', 'r');
        Atomic.get('c', 'a', 'a');
        Atomic.get('a', 'a', 'a');
   
    assert [4, 3, 1, 4, 1] == Atomic.get('a', 'a', 'a');
   
    [4, 3, 1, 4, 1] == Atomic.get('a', 'a', 'a');



    [4, 3, 1, 4, 1] == Atomic.get('a', 'a', 'a' );
        Atomic.get('a', 'a', 'a' );


    [4, 3, 1, 4, 1] == Atomic.get('c', 'a', 'a' );
    [4, 3, 1, 4, 1] == Atomic.get('c', 'a', 'a'); 
    [4, 3, 1, 4, 1] == Atomic.get('c', 'a', 'a'); 
    [4, 3, 1, 4, 1] == Atomic.get('c', 'a', 'a'); 

        Atomic.get('a', 'a', 'a' );



    [4, 3, 1, 4, 1] == Atomic.get('h', 'a', 'a');
        Atomic.get('h', 'a', 'a');
    [4, 3, 1, 4, 1] == Atomic.get('h', 'a', 'a');
    


    [4, 3, 1, 4, 1] == Atomic.get('s', 'a', 'a');
        Atomic.get('s', 'a', 'a');
    [4, 3, 1, 4, 1] == Atomic.get('s', 'a', 'a');
        Atomic.get('s', 'a', 'a');
    [4, 3, 1, 4, 1] == Atomic.get('s', 'a', 'a');  
    [4, 3, 1, 4, 1] == Atomic.get('s', 'a', 'a');
        Atomic.get('s', 'a', 'a');



    [4, 3, 1, 4, 1] == Atomic.get('c', 'h', 'a');
    
        Atomic.get('c', 'h', 'a');

    [4, 3, 1, 4, 1] == Atomic.get('h', 'a', 'a');



    [4, 3, 1, 4, 1] == Atomic.get('c', 'a', 'a');
        Atomic.get('c', 'a', 'a');
    [4, 3, 1, 4, 1] == Atomic.get('c', 'a', 'a');
        Atomic.get('c', 'a', 'a');
    [4, 3, 1, 4, 1] == Atomic.get('c', 'a', 'a');
    [4, 3, 1, 4, 1] == Atomic.get('c', 'a', 'a');
    [4, 3, 1, 4, 1] == Atomic

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to convert a snake case string to camel case string. *)
