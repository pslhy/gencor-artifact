
function bell_number(n: number): number { 
    let Bell = Array.from({ length: n + 1 }, 
                (v1: number, d1: number): number[] => 
                Array.from({ length: d1 + 1 }, (v2: number, d2: number): number => 0)); 
  
    Bell[0][0] = 1; 
  
    for (let i = 1; i <= n; i++) { 
        Bell[i][0] = Bell[i - 1][i - 1]; 
        for (let j = 1; j <= i; j++) { 
            Bell[i][j] = Bell[i - 1][j - 1] + Bell[i][j - 1]; 
        } 
    } 
    return Bell[n][0]; 
}

function countBellPartitions(num: number): number {
  let totalWays = 0;
  for (let i = 1; i <= num; i++) {
    totalWays += bell_number(i);
  }
  return totalWays;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the number of ways to partition a set of Bell numbers.
