function max_product(arr: number[]): number {
    let max_product_val: number = 1;
    let counter: number = 1;

    for (let i = 0; i < arr.length; i++) {
        if (counter === 0) {
            max_product_val = arr[i];
            counter = 1;
        } else {
            if (arr[i] * max_product_val > max_product_val) {
                max_product_val = arr[i] * max_product_val;
                counter++;
            } else {
                counter = 0;
            }
        }
    }

    return max_product_val;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum product formed by multiplying numbers of an increasing subsequence of that array.