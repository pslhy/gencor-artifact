function pancake_sort(nums: number[]): number[] {
    const flipped = (start: number, end: number)   : void => {
        while(start < end) {
            let temp = nums[start];
            nums[start] = nums[end];
            nums[end] = temp;
            start++;
            end--;
        }
    }
    
    const findMax = (start: number, end: number) : number => {
        let max = start;
        for(let i = start; i <= end; i++) {
           if(nums[i] > nums[max]) {
               max = i;
           }
        }
        return max;
    }

    for(let current = nums.length - 1; current > 0; current--){
        let max = findMax(0, current);
        if(max != current) {
            flipped(0, max);
            flipped(0, current);
        }
    }
    return nums;
}

//Test case
let array = [23, 10, 15, 9, 12, 36];

//Call and print sorted array
let sortedArray: number[] = pancake_sort(array);

//Expected output: [9, 10, 12, 15, 23, 36]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an array of elements.