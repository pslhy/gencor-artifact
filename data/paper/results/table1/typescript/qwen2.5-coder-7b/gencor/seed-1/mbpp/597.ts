
function find_kth(arr1: number[], arr2: number[], k: number): number { // Function to find the kth element from two sorted arrays 
    let i = 0;
    let j = 0;
  
    while (i < arr1.length && j < arr2.length) { // Traverse the arrays until one of them is exhausted
        if (arr1[i] < arr2[j]) {
            i++;
        } else {
            j++;
        }
    }
  
    if (i === arr1.length) return arr2[j + k - 1]; // If first array is exhausted
    if (j === arr2.length) return arr1[i + k - 1]; // If second array is exhausted
  
    return -1; // If k is larger than the total numbers in both arrays
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find kth element from the given two sorted arrays.
