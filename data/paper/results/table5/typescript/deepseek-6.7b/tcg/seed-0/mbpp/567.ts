function issort_list(list1: number[]): boolean {  
   for(let i = 0; i < list1.length-1; i++ ){
       if (list1[i] > list1[i+1])
           return false;
   }
   return true;
}

// test function
let arr1: number[] = [1, 2, 3, 4, 5];
let arr2: number[] = [10, 6, 3, 2, 1];

issort_list(arr1);  // should return true
issort_list(arr2);  // should return false


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether a specified array is sorted or not.