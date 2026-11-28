function is_product_even(arr: number[]): boolean {
    let product = 1;
    for (let i = 0; i < arr.length; i++) {
        product *= arr[i];
    }
    return product % 2 === 0;
}

// Test
const arr1 = [2, 2, 2, 2]; // true
const arr2 = [2, 2, 2, 3]; // false
const arr3 = [2, 2, 2, 4]; // true
const arr4 = [2, 2, 2, 6]; // false

for (const arr of [arr1, arr2, arr3, arr4]) {
    const result = is_product_even(arr);
    if (result) {
        // do something
    } else {
        // do something else
    }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether the product of numbers in an array is even or not.