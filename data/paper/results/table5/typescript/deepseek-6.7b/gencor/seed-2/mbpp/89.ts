
function closest_num(N: number): number {
    let arr = Array.from({length: N}, (v:any, i:number) => i + 1);
    arr.sort((a: number, b: number) => a - b);

    let closest = Infinity;
    let num = Math.floor(N);

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > num) {
            closest = arr[i];
            break;
        }
    }

    return closest === Infinity ? -1 : closest;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the closest smaller number than n.
