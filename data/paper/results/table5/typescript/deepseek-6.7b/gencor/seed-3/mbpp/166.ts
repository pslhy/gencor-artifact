
function find_even_pair(A: number[]): number {
    let count = 0;
    const odd_counts: Record<number, number> = {};
  
    for (const num of A) {
      const isOdd = num % 2 === 1;
      if (isOdd) {
        count++;
      } else {
        for (let key of Object.keys(odd_counts)) {
          if (Number(key) ^ num) {
            count += odd_counts[key as any];
          }
        }
      }
  
      if (odd_counts[num]) {
        odd_counts[num]++;
      } else {
        odd_counts[num] = 1;
      }
    }
  
    return count;
  }

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that counts the number of pairs of integers in an array that xor to an even number.
