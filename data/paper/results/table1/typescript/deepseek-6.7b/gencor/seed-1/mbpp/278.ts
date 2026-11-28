
function count_first_elements(test_tup: (number | [number, number])[]): number {
    let res: {[key: string]: number} = {};
    const flat_list = test_tup.flat(Infinity);
    flat_list.forEach((el, i) => {
        if (typeof el === "number" && i !== 0 && flat_list[i-1] === el) {
            res[el.toString()] = (res[el.toString()] || 0) + 1;
        }
    });

    return Object.values(res).reduce((a: number, b: number) => a + b, 0);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the number of elements that occurs before the array element in the given array.
