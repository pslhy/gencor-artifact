function check_greater(arr: number[], number: number): boolean {
    for(let i = 0; i < arr.length; i++){
        if (arr[i] < number) {
            return false;
        }
    }
    return true;
}

// You can then call the function like this: 

let array: number[] = [1, 2, 3, 4];
let num: number = 5;
let isGreater = check_greater(array, num);

// This will return true if the number is greater than all elements in the array.


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether the entered number is greater than the elements of the given array.