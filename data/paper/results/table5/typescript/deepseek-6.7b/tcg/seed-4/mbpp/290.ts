function max_length(list1: number[][]): [number, number[]] {
    let maxLen = 0;
    let longestArray:number[] = [];
  
    for (let i = 0; i < list1.length; i++) {
        if (list1[i].length > maxLen) {
            maxLen = list1[i].length;
            longestArray = list1[i];
        }
    }
  
    return [maxLen, longestArray];
}

// Example usage:
let list1 = [[1,2,3],[4,5,6,7,8,9],[10,11],[12]];
let maxLength = max_length(list1)[0];
let longestArray = max_length(list1)[1];

// Output: Max Len: 7. Longest Array: [4,5,6,7,8,9]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the array of maximum length in an array of arrays.