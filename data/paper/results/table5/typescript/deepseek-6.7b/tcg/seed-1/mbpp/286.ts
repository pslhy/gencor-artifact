function max_sub_array_sum_repeated(a: number[], n: number, k: number): number {
    let all_sum = a.reduce((total: number, num: number) => total + num, 0);
    let cur_sum = a.reduce((total: number, num: number) => total + num, 0);
    let max_sum = cur_sum;

    for (let i = 1; i < n * k; i++) {
        cur_sum = Math.max(a[i % n], cur_sum + a[i % n]);
        max_sum = Math.max(cur_sum, max_sum);
    }

    // if max_sum is strictly greater than 0 and k is larger than 1,
    // we can repeat the array till we make the sum larger
    if (max_sum > 0 && k > 1) {
        let total = (Math.floor((all_sum - max_sum) / max_sum) + 1) * max_sum;
        return Math.max(total, max_sum) * k;
    }

    return max_sum * k;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the largest sum of a contiguous array in the modified array which is formed by repeating the given array k times.