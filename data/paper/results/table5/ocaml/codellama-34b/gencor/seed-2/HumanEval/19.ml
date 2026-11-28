
let rec sort_numbers (numbers : string) : string =
    let zero = "zero".[String.length "zero"] in
    let one = "one".[String.length "one"] in
    let two = "two".[String.length "two"] in
    let three = "three".[String.length "three"] in
    let four = "four".[String.length "four"] in
    let five = "five".[String.length "five"] in
    let six = "six".[String.length "six"] in
    let seven = "seven".[String.length "seven"] in
    let eight = "eight".[String.length "eight"] in
    let nine = "nine".[String.length "nine"] in
    let sorted_numbers = List.sort (fun x y -> x - y) (List.map (fun x -> if x = "zero" then zero else if x = "one" then one else if x = "two" then two else if x = "three" then three else if x = "four" then four else if x = "five" then five else if x = "six" then six else if x = "seven" then seven else if x = "eight" then eight else nine) (String.split_on_char ' ' numbers)) in
    String.concat " " sorted_numbers

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Input is a space-delimited string of numberals from 'zero' to 'nine'. *)
(*     Valid choices are 'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight' and 'nine'. *)
(*     Return the string with numbers sorted from smallest to largest *)
(*     >>> sort_numbers "three one five" *)
(*     "one three five" *)
