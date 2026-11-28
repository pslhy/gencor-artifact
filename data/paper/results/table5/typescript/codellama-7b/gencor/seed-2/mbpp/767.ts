
function get_pairs_count(arr: number[], sum: number): number {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        const num = arr[i];
        if (sum === num) {
            count++;
        } else if (sum - num >= 0) {
            count += get_pairs_count(arr.slice(i + 1), sum - num);
        } else {
            break;
        }
    }
    return count;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the number of pairs whose sum is equal to ‘sum’. The funtion gets as input an array of numbers and the sum,
