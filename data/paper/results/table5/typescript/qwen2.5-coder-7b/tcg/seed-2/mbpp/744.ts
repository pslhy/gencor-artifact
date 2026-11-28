function check_none(test_tup: any): boolean { 
    for (let ele of test_tup as any[]) { 
        if (ele === null) { 
            return true;
        } 
    } 
    return false; 
} 

// Test the function 
let array1 = [3, 4, 'Gfg', null, 'None']; 
let array2 = [3, 4, 'Gfg', 'best']; 

let result1 = check_none(array1); 
let result2 = check_none(array2); 

if(result1 == true) 
    let a1 = "There exists None in array"; 
else
    let a1 = "No None in array"; 

if(result2 == true) 
    let a2 = "There exists None in array"; 
else
    let a2 = "No None in array"; 

// Output the results
result1 === true ? array1: array2;


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if the given array has any none value or not.