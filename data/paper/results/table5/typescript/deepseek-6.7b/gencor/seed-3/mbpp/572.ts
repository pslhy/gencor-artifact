
function two_unique_nums(nums: number[]): number[] {
    let uniqueNums: number[] = [];
    let counts: {[key: number]: number} = {};

    for (let num of nums) {
        counts[num] = counts[num] ? counts[num] + 1 : 1;
    }

    for (let num of Object.keys(counts)) {
        if (counts[num as unknown as number] === 1) {
            uniqueNums.push(parseInt(num));
        }
    }

    return uniqueNums;
}

// Test
console.log(two_unique_nums([1, 2, 2, 3, 3, 4, 5, 5]));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to remove duplicate numbers from a given number of arrays.
