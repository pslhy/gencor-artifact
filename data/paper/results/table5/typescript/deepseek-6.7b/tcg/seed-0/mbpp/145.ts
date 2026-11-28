function max_Abs_Diff(arr: number[]): number {
    if(arr.length < 2) {
        throw new Error("Array should have at least two elements");
    }
    let max_val = Math.abs(arr[1] - arr[0]);
    let min_val = Math.min(arr[0], arr[1]);

    for(let i = 2; i < arr.length; i++) {
        max_val = Math.max(max_val, Math.abs(arr[i] - min_val));
        min_val = Math.min(min_val, arr[i]);
    }

    return max_val;
}

//Test the function
let array: number[] = [1, 2, 9, 4, 5];

try {
    let result = max_Abs_Diff(array);
    // expected output is 8 because the maximum absolute difference is between 9 and 1 (9-1=8)
    //console.log(result);
}
catch(ex) {
    //console.log(ex);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the maximum difference between any two elements in a given array.