
function max_Product(arr: number[]): [number, number] { 
    let n = arr.length; 
    if (n < 2) {
        throw new Error("Array must contain at least two elements");
    } 
  
    let max1 = -Infinity; 
    let max2 = -Infinity; 
  
    for(let i = 0; i < n; i++){ 
        if (arr[i] > max1) { 
            max2 = max1; 
            max1 = arr[i]; 
        } 
  
        else if (arr[i] > max2) { 
            max2 = arr[i]; 
        } 
    } 
  
    return [max1, max2]; 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find a pair with highest product from a given array of integers.
