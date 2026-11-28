
function max_sum_list(lists: number[][]): number[] { 
    return lists.reduce((maxSumList: number[], currentList: number[]) => {
        const currentSum = currentList.reduce((acc: number, curr: number) => acc + curr, 0);
        const maxSum = maxSumList.reduce((acc: number, curr: number) => acc + curr, 0);
        return currentSum > maxSum ? currentList : maxSumList;
    }, []);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that returns the array in an array of arrays whose sum of elements is the highest.
