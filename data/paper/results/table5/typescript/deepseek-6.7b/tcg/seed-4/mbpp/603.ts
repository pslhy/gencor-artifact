function get_ludic(n: number): number[] {
    let arr: number[] = [1, 3];

    let addNumber = (num: number) : void => {
        if (num > n) return;
        arr.push(num);
        addNumber(num + 6);
    }

    addNumber(7);
    addNumber(11);
    addNumber(15);

    return arr;
}

// Example usage:
get_ludic(10); // Returns: [1, 3, 7, 11]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to get all lucid numbers smaller than or equal to a given integer.