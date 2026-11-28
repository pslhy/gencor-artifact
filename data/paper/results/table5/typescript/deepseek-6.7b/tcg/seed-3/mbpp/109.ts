function odd_Equivalent(s: string, n: number): number {
    let odd_count = 0;
    let length = s.length;
    let array = [...s.split(''), ...s.split('')];
    
    for(let i = 0; i < n; i++) {
        let binary = '';
        for(let j = 0; j < length; j++) {
            binary += array[j] !== array[j+1] ? '1' : '0';
        }
        array = [...binary.split(''), ...binary.split('')];
        binary = '';
        for(let k = 1; k < length; k++) {
            binary += array[k-1] !== array[k+1] ? '1' : '0';
        }
        let odd = parseInt(binary, 2);
        odd_count += (odd & 1) ? 1 : 0;
    }
    return odd_count;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the number of numbers with an odd value when rotating a binary string the given number of times.