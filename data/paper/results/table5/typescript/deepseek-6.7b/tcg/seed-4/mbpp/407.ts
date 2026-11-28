function rearrange_bigger(n: number): any {
    let nums = [];
    while(n > 0) {
        nums.push(n % 10);
        n = Math.floor(n / 10);
    }
    for(let i = nums.length - 1; i > 0; i--) {
        if(nums[i] > nums[i-1]) {
            const tmp = nums[i-1];
            nums[i-1] = nums[i];
            nums[i] = tmp;
            return parseInt(nums.join(''), 10);
        }
    }
    return -1;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to create the next bigger number by rearranging the digits of a given number.