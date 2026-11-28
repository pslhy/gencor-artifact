function check_greater(arr: number[], number: number): boolean {
    for(let i=0; i<arr.length; i++) {
        if(arr[i] <= number) {
            return false;
        }
    }
    return true;
}

let arr: number[] = [1, 2, 3, 4, 5];
let num: number = 10;

let result: boolean = check_greater(arr, num);

if (result) {
    // The entered number is greater than all elements of the array
    // So, print a message to the console
    // ... insert solution here
    
    const log: string = 'The entered number is greater than all elements of the array.';
    const log2: string = 'The entered number is ' + num + ', and the array elements are ' + arr;
    const log3: string = '-------------------------\n' + log + '\n' + log2;
    const log4: string = '-------------------------';
    const logged: string = log3 + '\n' + log4;
    const ts: number = 'TypeScript '.length;
    const t: number


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether the entered number is greater than the elements of the given array.