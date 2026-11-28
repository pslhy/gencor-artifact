function is_polite(n: number): number {
  const digits = Array.from(String(n).toString())
  const count = digits.filter(
    (digit) => digit === "1"
  ).length
  if (count === 5) {
    return 0
  }
  if (count % 2 === 0) {
    return count + 1
  }
  return count
}

function find_nth_polite(n: number): number {
  let count = 0
  let number = 0
  while (count < n) {
    number += 1
    count = is_polite(number)
  }
  return number
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find nth polite number. geeksforgeeks.org/n-th-polite-number/