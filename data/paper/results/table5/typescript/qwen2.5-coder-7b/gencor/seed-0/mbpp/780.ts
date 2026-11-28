
function find_combinations(test_list: [number, number][]): [number, number][] { 
  let size = test_list.length; 
  let res: [number, number][] = []; 
  let num = 0; 
  
  const dp: boolean[][] = Array.from({ length: size + 1 }, 
    (_v1: boolean, i1: number) => Array.from({ length: num + 1 }, 
      (_v2: boolean, i2: number) => false)); 
  
  dp[0][0] = true; 
  
  for (let i = 1; i <= size; i++) { 
    dp[i][0] = true; 
    dp[i][test_list[i - 1][1] as number] = true; 
    num += test_list[i - 1][1] as number; 
  } 
  
  for (let i = 1; i <= size; i++) { 
    for (let j = 1; j <= num; j++) { 
      if (dp[i - 1][j]) { 
        dp[i][j] = true; 
      } else if (j >= test_list[i - 1][1] as number 
        & dp[i - 1][j - test_list[i - 1][1] as number]) { 
        dp[i][j] = true; 
      } 
    } 
  } 
  
  for (let i = 0; i <= num; i++) { 
    if (dp[size][i]) { 
      res.push([i, num - i]); 
    } 
  } 
  
  return res; 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the combinations of sums with arrays in the given array array. https://www.geeksforgeeks.org/tsthon-combinations-of-sum-with-arrays-in-array-array/
