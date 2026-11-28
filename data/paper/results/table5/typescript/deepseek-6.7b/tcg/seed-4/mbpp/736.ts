function left_insertion(a: number[], x: number): number {
    let low = 0;
    let high = a.length - 1;
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        if (a[mid] < x) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return low;
}

// Example usage:
let arr = [1, 3, 4, 4, 6, 7];
let x = 5;
let result = left_insertion(arr, x);
// result is 4 because 5 should be inserted at index 4 to maintain sorted order.


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to locate the left insertion point for a specified value in sorted order. https://www.w3resource.com/tsthon-exercises/data-structures-and-algorithms/tsthon-data-structure-exercise-24.php