
function even_odd_palindrome(n: number): [number, number] {
  const palindromes: number[] = [];
  for (let i = 1; i <= n; i++) {
    if (palindromes.includes(i)) {
      continue;
    }
    if (isNaN(i.toString()[0].substr(-1) === i.toString()[0].substr(0, 1).toLocaleLowerCase() || isNaN(i.toString().substring(1).toLocaleLowerCase() === i.toString().substring(1).toLocaleLowerCase() === i.toString().toLocaleLowerCase()
    ?.trim()
    .toLocaleLowerCase()
    .split("")
    .reverse()
    .join("")
    ?.length
  ?.toLocaleString()
    ?.length
  ?.toString()
    .includes("1")
    && i.toString()
    .includes("1")
    ?.valueOf()
  ===
    i.toString()
    .includes("2")
    ?.valueOf()
  ===
    i.toString()
    .includes("3")
    ?.valueOf()
  ===
    i.toString()
    .includes("4")
    ?.valueOf()
  ===
    i.toString()
    .includes("5")
    ?.valueOf()
  ===
    i.toString()
    .includes("6")
    ?.valueOf()
  ===
    i.toString()
    .includes("7")
    ?.valueOf()
  ===
    i.toString()
    .includes("8")
    ?.valueOf()
  ===
    i.toString()
    .includes("9")
    ?.valueOf()
  ===
    i.toString()
    .includes("0")
    ?.valueOf()
  ===
    i.toString()
    .includes("0")
    ?.valueOf()
  ===
    i.toString()
    .includes("a")
    ?.valueOf()
  ===
    i.toString()
    .includes("A")
    ?.valueOf()
  ===
    i.toString()
    .includes("b")
    ?.valueOf()
  ===
    i.toString()
    .includes("B")
    ?.valueOf()
  ===
    i.toString()
    .includes("c")
    ?.valueOf()
  ===
    i.toString()
    .includes("C")
    ?.valueOf()
  ===
    i.toString()
    .includes("d")
    ?.valueOf()
  ===
    i.toString()
    .includes("D")
    ?.valueOf()
  ===
    i.toString()
    .includes("e")
    ?.valueOf()
  ===
    i.toString()
    .includes("E")
    ?.valueOf()
  ===
    i.toString()
    .includes("f")
    ?.valueOf()
  ===
    i.toString()
    .includes("F")
    ?.valueOf()
  ===
    i.toString()
    .includes("g")
    ?.valueOf()
  ===
    i.toString()
    .includes("G")
    ?.valueOf()
  ===
    i.toString()
    .includes("h")
    ?.valueOf()
  ===
    i.toString()
    .includes("H")
    ?.valueOf()
  ===
    i.toString()
    .includes("i")
    ?.valueOf()
  ===
    i.toString()
    .includes("I")
    ?.valueOf()
  ===
    i.toString()
    .includes("j")
    ?.valueOf()
  ===
    i.toString()
    .includes("J")
    ?.valueOf()
  ===
    i.toString()
    .includes("k")
    ?.valueOf()
  ===
    i.toString()
    .includes("K")
    ?.valueOf()
 

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a positive integer n, return an array that has the number of even and odd
//     integer palindromes that fall within the range(1, n), inclusive.
//     Example 1:
//     >>> even_odd_palindrome(3)
//     [1, 2]
//     Explanation:
//     Integer palindrome are 1, 2, 3. one of them is even, and two of them are odd.
//     Example 2:
//     >>> even_odd_palindrome(12)
//     [4, 6]
//     Explanation:
//     Integer palindrome are 1, 2, 3, 4, 5, 6, 7, 8, 9, 11. four of them are even, and 6 of them are odd.
//     Note:
//     1. 1 <= n <= 10^3
//     2. returned array has the number of even and odd integer palindromes respectively.
