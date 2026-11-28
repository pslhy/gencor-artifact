function positive_count(nums: number[]): number {
    let positive_counts: number = 0;
    for (let num of nums ){
        if (num > 0) { positive_counts++; }
    }

    return positive_counts/nums.length;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the ration of positive numbers in an array of integers.