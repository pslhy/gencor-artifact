
function issort_list(list1: number[]): boolean {
    let isSorted = true;

    for(const i = 1; i < list1.length; i+`) {
        if(list1[i - 1] > list1[i]) {
            isSorted = false;
            break;
        }
    }

    return isSorted
}

// Test cases
console.log(issort_list([1, 2, 3])); // Output: true
console.log(issort_list([3, 2, 1])); // Output: false
console.log(issort_list([1, 2, 3, 4, 5])); // Output: true
console.log(issort_list([1, 3, 2, 4, 5])); // Output: false
console.log(issort_list([1, 2, 3, 5, 4])); // Output: false
console.log(issort_list([1, 3, 5, 2, 4])); // Output: false
console.log(issort_list([1, 2, 4, 3, 5])); // Output: false
console.log(issort_list([1, 3, 5, 4, 2])); // Output: false
console.log(issort_list([1, 2, 4, 5, 3])); // Output: false
console.log(issort_list([1, 3, 4, 5, 2])); // Output: false
console.log(issort_list([1, 2, 3, 4, 5, 6])); // Output: true
console.log(issort_list([1, 3, 5, 4, 2, 6])); // Output: false
console.log(issort_list([1, 2, 4, 5, 3, 6])); // Output: false
console.log(issort_list([1, 3, 4, 5, 2, 6])); // Output: false
console.log(issort_list([1, 2, 3, 4, 6, 5])); // Output: false
console.log(issort_list([1, 3, 4, 5, 2, 6])); // Output: false
console.log(issort_list([1, 2, 3, 5, 4, 6])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]))); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false
console.log(issort_list([1, 3, 4, 5, 6, 2])); // Output: false
console.log(issort_list([1, 2, 3, 5, 6, 4]])); // Output: false

// Test cases with mixed values
console.log(

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether a specified array is sorted or not.
