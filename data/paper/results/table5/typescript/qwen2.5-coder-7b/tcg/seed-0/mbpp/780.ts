function find_combinations(test_list: [number, number][]): [number, number][] { 
  let size = test_list.length; 
  let res: [number, number][] = []; 
  let num = 0; 
  
  const dp: boolean[][] = Array.from({ length: size + 1 }, 
                  _ => Array(size + 1).fill(false)); 
  
  for (let i = 0; i <= size; i++) { 
    dp[i][0] = true; 
  } 
  
  for (let i = 1; i <= size; i++) { 
    for (let j = 0; j <= size; j++) { 
      dp[i][j] = false; 
    } 
    dp[i][i] = true; 
    for (let j = i + 1; j <= size; j++) { 
      if (dp[i][j - 1] == true || (j >= test_list[i - 1][1] && 
                       dp[i - 1][j - test_list[i - 1][1]] == true)) { 
        dp[i][j] = true; 
        res.push([i, j]); 
      } 
      else { 
        dp[i][j] = dp[i][j - 1]; 
      } 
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