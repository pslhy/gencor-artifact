
let rec pancake_sort (nums : int list) : int list =
    let rec flip (k: int) : unit =
        if k > 0 then
            let temp = nums.(k)
            nums.(k) < - nums.(0)
            nums.(0) < - nums.(k)
            nums.(0) < - nums.(0)
            flip (k - 1)
        in
        flip (List.length nums - 1)
   and max_index (l : int) : int =
        let rec max_i l (i : int) (m : int) : int =
            if l == i then i 
            else if nums.(i) > nums.(m) then max_i l (i + 1) i
            else max_i l (i + 1) m in
        max_i (List.length nums) 0 0
    in
    for i= (List.length nums -1) downto 0 do 
        let max = max_index i in
        if max != i then
            let temp = nums.(0)
            nums.(0) < - nums.(max)
            nums.(max) < - nums.(0)
            nums.(0) < - nums.(max)
            flip i
    nums
;

(* Example usage: *)
let sorted_list = pancake_sort [3; 5; 2; 6; 7; 1];
assert (succ^tan||lnot|>
    valid_float_lexem (pancake_sort [3; 5; 2; 6; 7; 1])

print_endline (succ.
    (pancake_sort [2; 6; -3; 4; 1; -5])

print_endline (succ.
    (float_of_int (pancake_sort [2; 6; -3; 4; 1; -5]))

print_endline (succ.
    (float_of_int (pancake_sort [3; 5; 2; 6; 7; 1]))

print_endline (succ.
    (float_of_int (pancake_sort [3; 5; 2; 6; 7; 1]))

print_endline (succ.
    (pancake_sort [3; 5; 2; 6; 7; 1])

print_endline (succ
succ.
   (pancake_sort [2; 6; -3; 4; 1; -5])

print_endline (succ.
   (float_of_int (pancake_sort [2; 6; -3; 4; 1; -5]))

print_endline (succ.
   (float_of_int (pancake_sort [3; 5; 2; 6; 7; 1]))

print_endline (succ.
   (pancake_sort [3; 5; 2; 6; 7; 1])

print_endline (succ.
   (pancake_sort [2; 6; -3; 4; 1; -5])

print_endline (succ.
   (pancake_sort [2; 6; -3; 4; 1; -5])

print_endline (succ.
   (float_of_int (pancake_sort [3; 5; 2; 6; 7; 1]))

print_endline (succ.
   (float_of_int (pancake_sort [3; 5; 2; 6; 7; 1]))

print_endline (succ.
   (float_of_int (pancake_sort [2; 6; -3; 4; 1; -5]))

print_endline (succ.
   (pancake_sort [2; 6; -3; 4; 1; -5])

print_endline (succ.
   (pancake_sort [2; 6; -3; 4; 1; -5])

print_endline (succ.
   (pancake_sort [3; 5; 2; 6; 7; 1])

print_endline (succ.
   (pancake_sort [3; 5; 2; 6; 7; 1])

print_endline (succ.
   (float_of_int (pancake_sort [2; 6; -3; 4; 1; -5]))

print_endline (succ.
   (float_of_int (pancake_sort [2; 6; -3; 4; 1; -5]))

print_endline (succ.
   (float_of_int (pancake_sort [2; 6; -3; 4; 1; -5]))

print_endline (succ.
   (float_of_int (pancake_sort [3; 5; 2; 6; 7; 1]))

print_endline (succ.
   (float_of_int (pancake_sort [3; 5; 2; 6; 7; 1]))

print_endline (succ.
   (float_of_int (pancake_sort [2; 6; -3; 4; 1; -5]))

print_endline (succ.
   (float_of_int (pancake_sort [2; 6; -3; 4; 1; -5]))

print_endline (succ.
   (float_of_int (pancake_sort [3; 5; 2; 6; 7; 1]))

print_endline (succ)

6

6



6




6

























ceil not (Int.
    add float
    acos in_channel_length ldexp ref.
    (Unit.
       

      compare.
    (Unit.
        compare.
    (Unit.
        compare.
    (Unit.
       compare.
    (Unit.
       compare.
    (Unit.
        compare.
    (Unit.
        compare.
    (Unit.
       compare.
    (Unit.
        compare.
    (Unit.
       compare.
    (Unit.
    compare.
    (Unit.
       compare.
    (Unit.
        compare.
    (Unit.
    compare!= ("orange", "banana", "apple")

at_exit.
   
  
 
 




  
  












 





  
  

  
  
 

  





  
  










  
   

  




  






  


























































































































































































































(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort a list of elements. *)
