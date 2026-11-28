
function pack_consecutive_duplicates(list1: any[]): any[][] { 
    return list1.reduce((accumulator: any[][], currentValue: any, currentIndex: number) => {
        if (currentIndex === 0 || currentValue !== accumulator[accumulator.length - 1][0]) {
            accumulator.push([currentValue]);
        } else {
            accumulator[accumulator.length - 1].push(currentValue);
        }
        return accumulator;
    }, []);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to pack consecutive duplicates of a given array elements into subarrays.
