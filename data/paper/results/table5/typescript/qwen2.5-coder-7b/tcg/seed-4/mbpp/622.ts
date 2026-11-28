function get_median(arr1: number[], arr2: number[], n: number): number { 
    let i = 0;  
    let j = 0;  
    let count = 0;  
    let median = -1;  
    let prev_median = -1;  
    
    for (count = 0; count <= n; count++) { 
        prev_median = median; 
        if (i == n) { 
            median = arr2[0]; 
            break; 
        } 
        else if (j == n) { 
            median = arr1[0]; 
            break; 
        } 
        else if (arr1[i] <= arr2[j]) { 
            median = arr1[i]; 
            i++; 
        } 
        else { 
            median = arr2[j]; 
            j++; 
        } 
    } 
    return (prev_median + median) / 2; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of two sorted arrays of same size.