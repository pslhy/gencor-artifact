function merge_sorted_list(num1: number[], num2: number[], num3: number[]): number[] {
    let res: number[] = [];
    let i = 0;
    let j = 0;
    let k = 0;

    // Merge sorted arrays in order
    while (i < num1.length || j < num2.length || k < num3.length) {
        if (i < num1.length && j < num2.length && num1[i] < num2[j]) {
            res.push(num1[i]);
            i++;
        }
        else if (j < num2.length && k < num3.length && num2[j] < num3[k]) {
            res.push(num2[j]);
            j++;
        }
        else if (k < num3.length) {
            res.push(num3[k]);
            k++;
        }
        else if (i < num1.length) {
            res.push(num1[i]);
            i++;
        }
        else if (j < num2.length) {
            res.push(num2[j]);
            j++;
        }
        else {
            res.push(num3[k]);
            k++;
        }
    }
    return res;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three arrays into a single sorted array.