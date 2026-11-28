function max_Product(arr: number[]): [number, number] {
    let maxPos1 = -Infinity;
    let maxPos2 = -Infinity;

    for(let val of arr) {
        if(val > maxPos1) maxPos1 = val;
    }

    arr = arr.filter(val => val !== maxPos1);

    for(let val of arr) {
        if (val > maxPos2) maxPos2 = val;
    }

    return [maxPos1, maxPos2];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find a pair with highest product from a given array of integers.