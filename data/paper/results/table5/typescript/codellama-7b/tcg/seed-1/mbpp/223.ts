function is_majority(arr: number[], n: number, x: number): boolean {
    let left = 0;
    let right = n - 1;
    
    while (left <= right) {
        let mid = (left + right) >> 1;
        
        if (arr[mid] == x) {
            let count = mid - left + 1;
            if (count > n >> 1) {
                return true;
            }
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    
    return false;
}

let arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
let n = arr.length;
let x = 5;
let result = is_majority(arr, n, x);

if (result) {
    // the element 5 is the majority element in the given sorted array
} else {
    // the element 5 is not the majority element in the given sorted array
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in a sorted array, its length (n), and an element and returns whether the element is the majority element in the given sorted array. (The majority element is the element that occurs more than n/2 times.)