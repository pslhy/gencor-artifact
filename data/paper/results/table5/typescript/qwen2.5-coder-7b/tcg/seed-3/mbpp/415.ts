function max_Product(arr: number[]): [number, number] { 
    let n = arr.length; 
  
    if (n < 2) {
        throw new Error("No pairs exists"); 
    }
  
    let x = arr[0]; 
    let y = arr[1]; 
  
    if (x < y) {
        let temp = x; 
        x = y; 
        y = temp; 
    }
  
    for (let i = 2; i < n; i++) { 
        if (arr[i] > x) { 
            y = x; 
            x = arr[i]; 
        } else if (arr[i] > y) {
            y = arr[i]; 
        } 
    } 
  
    return [x, y]; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find a pair with highest product from a given array of integers.