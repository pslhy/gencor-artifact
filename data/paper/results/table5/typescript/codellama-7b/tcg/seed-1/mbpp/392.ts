function get_max_sum(n: number): number {
    function helper(n_rem: number): number {
        if (n_rem === 1) {
            return 1;
        }
        let max_sum = -Infinity;
        for (let div of [2, 3, 4, 5]) {
            if (n_rem % div === 0) {
                max_sum = Math.max(max_sum, helper(n_rem / div) + 1);
            }
        }
        return max_sum;
    }
    return helper(n);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum sum possible by using the given equation f(n) = max( (f(n/2) + f(n/3) + f(n/4) + f(n/5)), n).