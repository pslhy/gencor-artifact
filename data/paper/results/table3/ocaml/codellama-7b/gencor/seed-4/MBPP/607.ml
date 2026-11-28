
let rec find_literals (text : string) (pattern : string) :  string * int * int = 
    let open Buffer in
    let pattern_len = String.length pattern in 
    let text_len = String.length text in 
    let pattern_buf = Buffer.create pattern_len in
    let text_buf = Buffer.create text_len in
   
    let rec helper (text_index : int) (pattern_index : int) (backtrack : int -> int) :  string * int * int = begin
        if (text_index = text_len && pattern_index = pattern_len) then (Buffer.contents pattern_buf, text_index, pattern_index)
        else if (text_index = text_len) then (Buffer.contents pattern_buf, text_index, pattern_index - 1)
        else if (pattern_index = pattern_len) then (Buffer.contents pattern_buf, text_index + 1, pattern_len)
        else 
            let char = text.[text_index] in
            let pattern_char = pattern.[pattern_index] in
            let next_backtrack_index = backtrack text_index in
          begin match (char, pattern_char) with
                |(c, c') when (c = c') -> (Buffer.contents pattern_buf, text_index, pattern_index)
                | ('\\', '\\') -> (Buffer.contents pattern_buf, text_index, pattern_index) 
                |('\\', '(') -> Buffer.add_char pattern_buf '(' ;(Buffer.contents pattern_buf, text_index, pattern_index)
                |('\\', '|') -> Buffer.add_char pattern_buf '|' ; (Buffer.contents pattern_buf, text_index, pattern_index)
                |('\\', ')') -> Buffer.add_char pattern_buf ')' ; (Buffer.contents pattern_buf, text_index, pattern_index)
                |('\\', '[' ) -> Buffer.add_char pattern_buf '[' ; (Buffer.contents pattern_buf, text_index, pattern_index)
                |('\\', '.' ) -> Buffer.add_char pattern_buf '.' ; (Buffer.contents pattern_buf, text_index, pattern_index)
                |('\\', c'') ->  (Buffer.contents pattern_buf, text_index, pattern_index)
                |('(', _ ) -> 
                    if (next_backtrack_index > text_index) then helper (next_backtrack_index) (pattern_index + 1) next_backtrack_index else helper (pattern_index + 1) next_backtrack_index (fun x -> x)
                |('|', _ ) -> 
                    if (backtrack text_index) > text_index then helper (backtrack text_index) (pattern_index + 1) next_backtrack_index else helper (pattern_index + 1) backtrack (fun x -> x)
                |(_ , '|') ->
                            helper (text_index + 1) (pattern_index + 1) ((fun step step instr -> step) backtrack)
                |(_ , ')') ->
                            helper (text_index + 1) (pattern_index + 1) ((fun step step instr -> step) backtrack)
                |(_ , _) -> helper (text_index + 1) (pattern_index + 1) next_backtrack_index
            end

    end in 

    (find_literals text pattern)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to search a string for a regex pattern. The function should return the matching subtring, a start index and an end index. *)
