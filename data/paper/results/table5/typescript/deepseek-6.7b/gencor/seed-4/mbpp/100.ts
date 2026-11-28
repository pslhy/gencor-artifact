
function next_smallest_palindrome(num: number): number {
    num = num + 1;

    while (!isNaN(num) && !isFinite(num)){
        const strNum = num.toString();
        const revStrNum =  strNum.split('').reverse().join('');

        if(strNum === revStrNum){
            return num;
        }
        num++;
    }
    return -1;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the next smallest palindrome of a specified integer, returned as an integer.
