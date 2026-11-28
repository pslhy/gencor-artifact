
function find_kth(arr1: number[], arr2: number[], k: number): number { 
    let i = 0; 
    let j = 0; 
    let kthElement = 0; 
  
    while (i < arr1.length && j < arr2.length) { 
        if (arr1[i] <= arr2[j]) { 
            kthElement = arr1[i]; 
            i++; 
        } else { 
            kthElement = arr2[j]; 
            j++; 
        } 
  
        if ((i + j - 1) == k) { 
            return kthElement; 
        } 
    } 
  
    while (i < arr1.length) { 
        if ((i + j - 1) == k) { 
            return arr1[i]; 
        } 
        i++; 
    } 
  
    while (j < arr2.length) { 
        if ((i + j - 1) == k) { 
            return arr2[j]; 
        } 
        j++; 
    } 
  
    return -1; 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find kth element from the given two sorted arrays.
