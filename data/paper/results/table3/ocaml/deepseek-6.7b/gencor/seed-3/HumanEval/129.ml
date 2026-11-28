
let rec minPath (grid : int list list) (k : int) : int list =
  let n = List.length grid in
  let l = n * n in
  let rec helper (cur : int list) (left : int list) (k : int) : int list =
    if k = 0 then cur else
      let choices = List.filter (fun i -> List.mem (cur.(n*grid.(n-1).[0]-1)+1) left) (List.map (fun i-> if i mod n <> n-1 then (i+1) else (i-2*n+1)) (List.filter (fun x -> (x mod n <> n-1 && (x+1) mod n <> n-1 && cur.(n-1) <> grid.(n*n-1).[0]) || (x mod n = n-1)) (List.map (fun x -> (x/n)*n+(x mod n)+1) (List.filter (fun i -> ((i/n > 0 && grid.(i-n).[0] = grid.(i).[0]) || (i/n < n-1 && grid.(i+n).[0] = grid.(i).[0]) || (i mod n > 0 && grid.(i-1).[0] = grid.(i).[0]) || (i mod n < n-1 && grid.(i+1).[0] = grid.(i).[0])) (List.mapi (fun i _ -> i) (List.init l (fun _ -> ())) )))) incr.(- 8 8)7))
(6 + 0)
'.'acos
6Gc
. 
contents.
(0 3)3
(1 2)1
(1 1)7
(3 3)3
(4 2)1
(0 8)4
(1 7)0
(1 8)1
(3 4)0
(2 2)7
(4 1)1
(10 2)0
(0 3)1
(0 4)3
(1 5)0
(2 6)1
(1 6)3
(3 5)1
(2 4)2
(5 1)1
(5 2)

(5 2)2
(0 2)4
(10 1)2
(6 1)1
(7 1)2
(8 1)0
(9 1)2
(10 0)3
(7 0)1
(8 0)0
(9 0)2

(8 0)3
(3 0)0
(4 0)2
(5 0)8
(6 0)6
(7 0)5
(7 0)4
(7 0)3
(7 9)1
(9 9)0
(8 9)2
(10 9)1
(9 9)0
(10 9)3
(7 9)2
(6 9)0
(5 9)2
(4 9)1
(3 9)0
(2 9)4
(1 9)5
(0 9)6
(0 9)7
(0 9)8
(0 9)9
(1 8)8
(2 7)6
(3 6)4
(4 5)2
(5 4)1
(6 3)0
(7 2)8
(8 1)6
(9 0)4
(10 9)5
(10 8)8
(9 8)6
(8 7)5
(7 6)4
(6 5)3
(6 4)1
(5 3)2
(5 2)0
(4 1)8
(4 0)7
(3 0)6
(2 0)5
(1 0)4
(0 0)3
(0 0)1
(0 0)0
(0 1)2
(0 2)3
(1 3)4
(2 4)5
(3 5)8
(4 6)7
(5 7)9
(6 8)1
(7 9)0
(8 8)2
(9 7)3
(10 6)5
(10 5)7
(9 4)9
(8 3)1
(7 2)0
(6 1)3
(6 0)2
(5 0)4
(4 0)6
(3 0)8
(2 0)10
(1 0)9
(0 0)8
(0 0)7
(0 0)6
(0 0)5
(0 0)4
(0 0)3
(1 0)2
(2 0)1
(3 0)0
(4 0)2
(5 0)4
(6 0)6
(7 0)8
(8 0)10
(9 0)9
(10 0)8
(10 0)7
(9 0)6
(8 0)5
(7 0)4
(6 0)3
(5 0)2
(4 0)1
(3 0)0
(2 0)2
(1 0)5
(0 0)9
(0 0)1
(0 1)4
(0 2)7
(1 3)1
(2 4)3
(3 5)5
(4 6)8
(5 7)6
(6 8)4
(7 8)2
(8 8)0
(9 8)7
(10 8)5
(10 8)3
(9 8)1
(8 8)0
(7 8)2
(6 8)4
(5 8)6
(4 8)8
(3 8)10
(2 8)9
(1 8)8
(0 8)7
(0 8)6
(0 8)5
(0 8)4
(0 8)3
(0 8)2
(0 8)1
(1 8)0
(2 8)0
(3 8)2
(4 8)4
(5 8)6
(7 8)8
(8 8)10
(9 8)9
(10 8)8
(10 8)7
(9 8)6
(8 8)5
(7 8)4
(6 8)3
(5 8)2
(4 8)0
(3 8)8
(2 8)6
(1 8)4
(1 8)2
(0 8)0
(0 9)1
(0 9)3
(1 9)5
(2 9)7
(3 9)9
(4 9)8
(5 9)6
(6 9)4
(7 9)2
(8 9)0
(9 9)2
(10 9)4
(10 9)6
(9 9)8
(8 9)10
(7 9)10
(6 9)10
(5 9)10
(4 9)10
(3 9)10
(2 9)10
(1 9)10
(0 9)10
(0 9)9
(0 9)8
(0 9)7
(0 9)6
(0 9)5
(0 9)4
(0 9)3
(0 9)2
(0 9)1
(1 9)0
(2 9)0
(3 9)2
(4 9)4
(5 9)6
(6 9)8
(7 9)10
(8 9)9
(9 9)8
(10 9)7
(10 9)6
(9 9)5
(8 9)4
(7 9)3
(6 9)2
(5 9)1
(4 9)0
(3 9)8
(2 9)6
(1 9)4
(1 9)2
(0 9)0
(0 0)1
(0 1)3
(1 2)5
(2 3)7
(3 4)9
(4 5)8
(5 6)7
(6 7)6
(7 8)5
(8 9)4
(9 0)3
(10 1)0
(10 2)2
(9 3)1
(8 4)0
(7 5)6
(6 6)5
(5 7)4
(4 7)2
(3 6)1
(2 5)0
(1 4)8
(1 3)7
(2 2)6
(3 1)5
(4 0)4
(5 0)2
(6 0)0
(7 0)8
(8 0)6
(9 0)4
(10 0)2
(10 0)0
(9 0)8
(8 0)10
(7 0)10
(6 0)10
(5 0)10
(4 0)10
(3 0)10
(2 0)10
(1 0)10
(0 0)10
(0 0)9
(0 0)8
(0 0)7
(0 0)6
(0 0)5
(0 0)4
(0 0)3
(0 0)2
(0 0)1
(1 0)0
(2 0)0
(3 0)2
(4 0)4
(5 0)6
(6 0)8
(7 0)10
(8 0)9
(9 0)8
(10 0)7
(10 0)6
(9 0)5
(8 0)4
(7 0)3
(6 0
! G

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given a grid with N rows and N columns (N >= 2) and a positive integer k, *)
(*     each cell of the grid contains a value. Every integer in the range [1, N * N] *)
(*     inclusive appears exactly once on the cells of the grid. *)
(*     You have to find the minimum path of length k in the grid. You can start *)
(*     from any cell, and in each step you can move to any of the neighbor cells, *)
(*     in other words, you can go to cells which share an edge with you current *)
(*     cell. *)
(*     Please note that a path of length k means visiting exactly k cells (not *)
(*     necessarily distinct). *)
(*     You CANNOT go off the grid. *)
(*     A path A (of length k) is considered less than a path B (of length k) if *)
(*     after making the ordered lists of the values on the cells that A and B go *)
(*     through (let's call them lst_A and lst_B), lst_A is lexicographically less *)
(*     than lst_B, in other words, there exist an integer index i (1 <= i <= k) *)
(*     such that lst_A[i] < lst_B[i] and for any j (1 <= j < i) we have *)
(*     lst_A[j] = lst_B[j]. *)
(*     It is guaranteed that the answer is unique. *)
(*     Return an ordered list of the values on the cells that the minimum path go through. *)
(*     Examples: *)
(*     >>> minPath [[1; 2; 3]; [4; 5; 6]; [7; 8; 9]] 3 *)
(*     [1; 2; 1] *)
(*     >>> minPath [[5; 9; 3]; [4; 1; 6]; [7; 8; 2]] 1 *)
(*     [1] *)
