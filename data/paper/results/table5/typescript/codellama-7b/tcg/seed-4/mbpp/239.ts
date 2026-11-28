function get_total_number_of_sequences(m: number, n: number): number {
  if (m < 1 || n < 1) {
    throw new Error("Invalid input");
  }
  let count = 0;
  for (let i = 1; i < n; i++) {
    count += get_total_number_of_sequences(m, i) + get_total_number_of_sequences(m - i, i);
  }
  return count;
}

function get_total_number_of_sequences_slow(m: number, n: number): number {
  if (m < 1 || n < 1) {
    throw new Error("Invalid input");
  }
  let count = 0;
  for (let i = 1; i <= m; i++) {
    count++;
    for (let j = i + 1; j <= m; j++) {
      count++;
      for (let k = j + 1; k <= m; k++) {
        count++;
        if (k >= n) {
          break;
        }
        count++;
      }
      if (j >= n) {
        break;
      }
      count++;
    }
    if (i >= n) {
      break;
    }
    count++;
  }
  return count;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in positive integers m and n and finds the number of possible sequences of length n, such that each element is a positive integer and is greater than or equal to twice the previous element but less than or equal to m.