function check_distinct(test_tup: number[]): boolean {
    let num_set = new Set(test_tup);
    return (num_set.size === test_tup.length);
}

let test_tup = [1, 2, 3, 4, 5];

// check for duplicates
if (check_distinct(test_tup)) {
    // if set size equals the length of the array, there are no duplicates
    // (since a set cannot contain duplicates)
    // hence return true
    // else return false
    // print function response
    let response = "Array Contains No Duplicates: True";
} else {
    let response = "Array Contains No Duplicates: False";
}

// print response


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if given array contains no duplicates.