function sort_array(arr: number[]): number[] {
    return arr
        .map((num) => {
            const ones = num.toString(2).split("").reduce((sum: number, digit: string) => sum + parseInt(digit), 0);
            return [Math.log2(num), -ones, num];
        })
        .sort((a: number[], b: number[]) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2])
        .map((el) => el[2])
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     In this Kata, you have to sort an array of non-negative integers according to
//     number of ones in their binary representation in ascending order.
//     For similar number of ones, sort based on decimal value.
//     It must be implemented like this:
//     >>> sort_array([1, 5, 2, 3, 4])
//     [1, 2, 3, 4, 5]
//     >>> sort_array([-2, -3, -4, -5, -6])
//     [-6, -5, -4, -3, -2]
//     >>> sort_array([1, 0, 2, 3, 4])
//     [0, 1, 2, 3, 4]