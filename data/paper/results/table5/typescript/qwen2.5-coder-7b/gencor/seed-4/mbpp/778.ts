
function pack_consecutive_duplicates(list1: any[]): any[][] { 
    return list1.reduce((acc: any[][], curr: any, idx: number) => {
        if (idx === 0 || curr !== acc[acc.length - 1][0]) {
            acc.push([curr]);
        } else {
            acc[acc.length - 1].push(curr);
        }
        return acc;
    }, []);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to pack consecutive duplicates of a given array elements into subarrays.
