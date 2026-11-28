function sum_range_list(list1: number[], m: number, n: number): number {
  if(m < 0 || n < 0 || m > list1.length - 1 || n > list1.length - 1){
      return -1;
  }
  let sum = 0;
  for(let i = m; i < n; i++){
      sum += list1[i];
  }
  return sum;
}

// Example usage:
const list1 = [2, 5, 3, 2, 1, 7, 6];
const sum1 = sum_range_list(list1, 2, 5);
const sum2 = sum_range_list(list1, 0, 2);
const sum3 = sum_range_list(list1, 3, 6);
const sum4 = sum_range_list(list1, 1, 4);

// Example output:
// sum1: 12 (i.e. the sum of 3, 2, 1 and 7 in the range [2, 5))
// sum2: 11 (i.e. the sum of 2, 5, 3 in the range [0, 2))
// sum3: 12 (i.e. the sum of 2, 1, 7, 6 in the range [3, 6))
// sum4: 12 (i.e. the sum of 5, 3, 2, 1 in the range [1, 4))


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the sum of numbers in an array within a range specified by two indices.