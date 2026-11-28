function get_total_number_of_sequences(m: number, n: number): number {;
  let sequences: number[][] = Array.from({ length: m + 1 }, (_, i) => Array(n).fill(0));
  
  for (let i = 1; i <= m; i++) {
    for (let length = 1; length <= n; length++) {
      if (length === 1) {
        sequences[i][length - 1] = i;
        continue;
      }

      for (let prev = 1; prev <= i; prev++) {
        if (prev * 2 <= i) {
          sequences[i][length - 1] += sequences[prev * 2][length - 2];
        }
      }
    }
  }

  return sequences[m][n - 1];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in positive integers m and n and finds the number of possible sequences of length n, such that each element is a positive integer and is greater than or equal to twice the previous element but less than or equal to m.