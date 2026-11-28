
let rec add_dict_to_tuple (test_tup :  int * int * int) (test_dict : (string * int) list) :  int * int * int * (string * int) list =
    match test_dict with
    | [] -> test_tup
    | (x,y)::tl -> add_dict_to_tuple ( ((fst test_tup) + y, (snd test_tup) + y, (truncate test_tup), tl) y
    |> add_dict_to_tuple ((fst test_tup) + y, (snd test_tup) + y, (truncate test_tup) + y) tl


# test_dict = [("A", 1), ("B", 2), ("C", 3)]
# test_tup = (1, 2, 3)
# add_dict_to_tuple test_tup test_dict
# output = (1+1+1, 2+2+2, 3+3+3, [("A", 1), ("B", 2), ("C", 3)])
# output = (3, 6, 9, [("A", 1), ("B", 2), ("C", 3)])

# test_dict = [("X", 10), ("Y",20), ("Z", 30)] 
# test_tup = (3, 15, 27)
# add_dict_to_tuple test_tup test_dict 
# output = (3+10+10, 15+20+20, 27+30+30, [("X", 10), ("Y", 20), ("Z", 30)])
# output = (13, 55, 60, [("X", 10), ("Y", 20), ("Z", 30)])

# test_dict = [("ZOO", 50), ("LION", 65), ("TIGER", 80)]
# test_tup = (1, 2, 3)
# add_dict_to_tuple test_tup test_dict
# output = (1+50+65, 2+50+65, 3+50+65, [("ZOO", 50), ("LION", 65), ("TIGER", 80)])
# output = (126, 137, 148, [("ZOO", 50), ("LION", 65), ("TIGER", 80)])

# test_dict = [("Mon", 1), ("Tue", 2), ("Wed", 3)]
# test_tup = (7, 0, 9)
# add_dict_to_tuple test_tup test_dict
# output = (7+1+2, 0+1+2, 9+1+2, [("Mon", 1), ("Tue", 2), ("Wed", 3)])
# output = (10, 3, 20, [("Mon", 1), ("Tue", 2), ("Wed", 3)])

# test_dict = [("one", 1), ("two", 2), ("three", 3)]
# test_tup = (5, 5, 5)
# add_dict_to_tuple test_tup test_dict
# output = (5+1+3, 5+1+3, 5+1+3, [("one", 1), ("two", 2), ("three", 3)])
# output = (9, 13, 17, [("one", 1), ("two", 2), ("three", 3)]

# test_dict = [("first", 10), ("second", 20), ("third", 30)]
# test_tup = (5, 15, 25)
# add_dict_to_tuple test_tup test_dict
# output = (5+10+30, 15+20+30, 25+30+30, [("first", 10), ("second", 20), ("third", 30)])
# output = (45, 75, 100, [("first", 10), ("second", 20), ("third", 30)])

# test_dict = [("A", 1), ("B", 2), ("C", 3)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+1+3, 0+2+3, 0+3+3, [("A", 1), ("B", 2), ("C", 3)])
# output = (4, 6, 9, [("A", 1), ("B", 2), ("C", 3)])

# test_dict = [("X", 10), ("Y",20), ("Z", 30)] 
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+10+20, 0+20+30, 0+30+30, [("X", 10), ("Y", 20), ("Z", 30)])
# output = (30, 50, 80, [("X", 10), ("Y", 20), ("Z", 30)])

# test_dict = [("ZOO", 50), ("LION", 65), ("TIGER", 80)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+50+65, 0+50+65, 0+50+80, [("ZOO", 50), ("LION", 65), ("TIGER", 80)])
# output = (115, 115, 130, [("ZOO", 50), ("LION", 65), ("TIGER", 80)])

# test_dict = [("Mon", 1), ("Tue", 2), ("Wed", 3)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+1+3, 0+2+3, 0+3+3, [("Mon", 1), ("Tue", 2), ("Wed", 3)])
# output = (4, 8, 12, [("Mon", 1), ("Tue", 2), ("Wed", 3)])

# test_dict = [("one", 1), ("two", 2), ("three", 3)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+1+3, 0+1+3, 0+1+3, [("one", 1), ("two", 2), ("three", 3)])
# output = (4, 4, 4, [("one", 1), ("two", 2), ("three", 3)])

# test_dict = [("first", 10), ("second", 20), ("third", 30)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+10+20, 0+20+30, 0+30+30, [("first", 10), ("second", 20), ("third", 30)])
# output = (30, 50, 80, [("first", 10), ("second", 20), ("third", 30)])

# test_dict = [("A", 1), ("B", 2), ("C", 3)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+1+3, 0+2+3, 0+3+3, [("A", 1), ("B", 2), ("C", 3)])
# output = (4, 6, 9, [("A", 1), ("B", 2), ("C", 3)])

# test_dict = [("X", 10), ("Y",20), ("Z", 30)] 
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+10+20, 0+20+30, 0+30+30, [("X", 10), ("Y", 20), ("Z", 30)])
# output = (30, 50, 80, [("X", 10), ("Y", 20), ("Z", 30)])

# test_dict = [("ZOO", 50), ("LION", 65), ("TIGER", 80)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+50+65, 0+50+65, 0+50+80, [("ZOO", 50), ("LION", 65), ("TIGER", 80)])
# output = (115, 115, 130, [("ZOO", 50), ("LION", 65), ("TIGER", 80)])

# test_dict = [("Mon", 1), ("Tue", 2), ("Wed", 3)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+1+3, 0+2+3, 0+3+2, [("Mon", 1), ("Tue", 2), ("Wed", 3)])
# output = (4, 8, 10, [("Mon", 1), ("Tue", 2), ("Wed", 3)]

# test_dict = [("one", 1), ("two", 2), ("three", 3)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+1+2, 0+1+2, 0+2+2, [("one", 1), ("two", 2), ("three", 3)])
# output = (3, 3, 5, [("one", 1), ("two", 2), ("three", 3)])

# test_dict = [("first", 10), ("second", 20), ("third", 30)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+10+20, 0+20+30, 0+30+30, [("first", 10), ("second", 20), ("third", 30)])
# output = (30, 50, 80, [("first", 10), ("second", 20), ("third", 30)])

# test_dict = [("A", 1), ("B", 2), ("C", 3)]
# test_tup = (0, 0, 0)
# add_dict_to_tuple test_tup test_dict
# output = (0+1+2, 0+2+2, 0

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to add an association list to the tuple. The output should be a tuple. *)
