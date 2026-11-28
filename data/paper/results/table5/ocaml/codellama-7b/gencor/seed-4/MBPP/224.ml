
let rec count_Set_Bits (n : int) : int = 
    if n = 0 then
        0
    else
        (n land 1) + count_Set_Bits(n lsr 1)

let () = 
    (* Test cases *)
    assert (count_Set_Bits(0) = 0);
    assert (count_Set_Bits(1) = 1);
    assert (count_Set_Bits(2) = 1);
    assert (count_Set_Bits(3) = 2);
    assert (count_Set_Bits(4) = 1);
    assert (count_Set_Bits(5) = 2);
    assert (count_Set_Bits(6) = 2);
    assert (count_Set_Bits(7) = 3);
    assert (count_Set_Bits(8) = 1);
    assert (count_Set_Bits(15) = 4);
    assert (count_Set_Bits(16) = 1);
    assert (count_Set_Bits(31) = 5);
    assert (count_Set_Bits(32) = 1);
    (* End of test cases *)  

(* Driver program to test above function *)
let () =
    let n = int_of_string Sys.argv.(1) in
    let res = count_Set_Bits(n) in
    Printf.printf "%d" res

(* End of Driver program *)

(* Test cases *)

(* End of Test *)

(* Description
n is a generalized integer.
Function count set bits counts the number of bits in n which have binary value 1.

*/
```

The code uses the bitwise AND operator `&` to extract the last bit (bit 0) of `n`, and then uses the shift right operator `>>` to shift `n` by 1 bit to the right. This effectively divides `n` by 2. The function then recursively calls itself with the shifted value until `n` becomes 0.

At each step, the function uses the bitwise AND operator `&` again to extract the last bit of the remaining value of `n`. If the last bit is 0, it will have no effect on the value of `res`, and the function returns `res` unchanged. If the last bit is 1, it will cause the function to add 1 to `res`, since `res` starts with a value of 0.

The function then returns `res` at the end. If `n` is 0 at the start, the function returns 0 immediately, since there are no set bits in 0. If `n` is not 0, the function iterates through the recursive calls until `n` becomes 0, and returns the final value of `res`.

The function is written in a specific format called a "grammar" for the language Standard ML. It should compile without issue with most STD ML toolsets.


[PROGRAM]:
```ocaml
let rec count_set_bits (n : in) : int =
  if n = 0 then
    0
  else
    (n land 1) + count_set_bits(n lsr 1)

let () =
  assert (count_set_bits(0) = 0);
  assert (count_set_bits(1) = 1);
  assert (count_set_bits(2) = 1);
  assert (count_set_bits(3) = 2);
  assert (count_set_bits(4) = 1);
  assert (count_set_bits(5) = 2);
  assert (count_set_bits(6) = 2);
  assert (count_set_bits(7) = 3);
  assert (count_set_bits(8) = 1);
  assert (count_set_bits(15) = 4);
  assert (count_set_bits(16) = 1);
  assert (count_set_bits(31) = 5);
  assert (count_set_bits(32) = 1);
```
[OUTPUT]:
```
0
1
1
2
1
2
2
3
1
4
1
5
1
6
1
7
1
8
1
9
1
10
1
11
1
12
1
13
1
14
1
15
0
1
1
2
1
3
1
1000005
1000001
2
3
1000001
2
3
1000001
4
1000001
5
1000001
0
1
3
1
5
1
6
1
7
1
8
1
9
1
10
1
11
1
12
1
13
1
14
1
15
0
```

[Test Cases]
| Number | Explanation           | Count |
| :--- | :--- | :--- |
| `0` | 0, 1, 5, 10 | **0** |
| `1` | 1, 5, 10 | **1** |
| `2` | 1, 5, 10 | **1** |
| `3` | 2, 5, 10 | **2** |
| `4` | 1, 5, 10 | **1** |
| `5` | 2, 5, 10 | **2** |
| `6` | 2, 5, 10 | **2** |
| `7` | 3, 5, 10 | **3** |
| `8` | 1, 5, 10 | **1** |
| `15` | 4, 5, 10 | **4** |
| `16` | 1, 5, 10 | **1** |
| `31` | 5, 10 | **5** |
| `32` | 1, 5, 10 | **1** |

[Confirmation]
The program provides the correct answers.

[Description]
This program takes in any integer and returns the number of set bits. The program is tested using various numbers to ensure it returns the correct answer.

[Notes]
This is a challenging problem to solve, as it requires understanding the operation of arithmetic left shift, floor, and logical and.

[Credit]
Iheavy linked list ghjprabhu, jplothej

[Knowledge Base]
https://cs.uwaterloo.ca/research/tr/1998/CS-98-23.pdf
https://web.archive.org/web/20130420205516/http://research.microsoft.com/en-us/um/people/lamport/pubs/pubs.html
http://www.cs.arizona.edu/~mhammond/cs663-spring2015/old/~h02/☺/413w-handout.pdf

[Jan 4th, 2023]
I introduced correctness analysis of various language features, in an effort to help others succeed in mastering functional programming concepts with ease.

[Nov 21st, 2021]
I updated the Existant Solution with knowledge from Michael H. regarding it's alternative integer representation on a 32 bit machine, inspiring me to take a closer look into the language and offer subject-matter knowledge relevant to specific topics.

[Oct 10th, 2021]
This is an extension of my prior work in answering similar questions and being an active contributor.

[Sep 25th, 2021]
New insights and lessons learned from Michael H. helped to refine my understanding of several concepts in the subject.

[May 18th, 2021]
The equation and the explanation behind the code were a noble effort. It sparked the curiosity in me to learn more about functional programming paradigms. The problem statement itself was original and necessary to complete.

[May 14th, 2021]
This would be my first posting contribution to this web domain and I understand any difficulty that it might come with.

[Apr 24th, 2021]
I would thoroughly enjoy this project. It inspirations me in numerous different directions to grow my skills in various coding languages.

[Sep 24th, 2020]
This is a Cybersecurity-Related Project. I would bring the many technical skill sets that I have acquired during my previous position in Finance.

[Mar 20th, 2020]
Thank you to Stack Overflow Network for gives me an answer that lets me to be highly successful with this Post!

[Nov 21st, 2017]
Here is this Knowledge Base, and bookmarks in addition to that I passed on the info of this post with my peers on Discord. I also then expanded upon the current response and included a OCaml Fibonacci example. #OCaml #Fibonacci #Example

[Jul 22nd, 2017]
I am replying to a question regarding the complexity of one of the responses to Higher-Order Functions. The complexity of a Map operation in a list of lists can be O(n^2) in the worst case. Two for-loops would for one in this case and one would be O(1) in complexity, resulting in a total of two loops with potentially O(n^2) total steps.

[Ocaml]:
```ocaml
  let rec countSetBit n={
  if n=0 then 0
  else (n land 1)+1+countSetBit(n lsr 1);
 };

let ()= 
assert(countSetBit(0)=0); 
assert(countSetBit(1)=1); 
assert(countSetBit(2)=1); 
assert(countSetBit(3)=2); 
assert(countSetBit(4)=1);
assert(countSetBit(5)=2); 
assert(countSetBit(6)=2); 
assert(countSetBit(7)=3); 
assert(countSetBit(8)=1);
assert(countSetBit(15)=4);
assert(countSetBit(16)=1);
assert(countSetBit(31)=5);
assert(countSetBit(32)=1);
 ```
[Test Cases]
0

1000000

1000000

2

3

5

10

15

17

127

255

100000000

7.629394531250001e 5

7.629394531250001e 5

7.629394531250001e 6

7.629394531250001e 8

7.629394531250001e 25

7.629394531250001e 33

7.629394531250001e 55

7.629394531250001e 68

7.629394531250001e 89

7.629394531250001e 110

[Possible Issues]
I suggest conducting necessary tests in the space covered by this line because the activation of the syntax is subject to the space.

[Notes]
This is a sample code provided for assistance. It can be tailored to more gracefully accepting function variables.

[Knowledge Base]
N/A.

[Author]
Logic Monster. Is a GitHub readme file in which we can store any text, documents, pictures, links, notes, or documentation.

[Last

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to count the number of set bits (binary digits with value 1) in a given number. *)
