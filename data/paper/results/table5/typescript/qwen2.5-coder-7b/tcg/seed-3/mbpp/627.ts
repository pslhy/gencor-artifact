function find_First_Missing(array: number[]): number {
    let start = 0;
    let end = array.length - 1;

    while (start <= end) {
        let mid = Math.floor((start + end) / 2);

        if (array[mid] > mid) {
            end = mid - 1;
        } else {
            start = mid + 1;
        }
    }

    return start;
}

// Example usage:
const sortedArray = [0, 1, 2, 3, 5];
const missingNumber = find_First_Missing(sortedArray);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the smallest missing number from a sorted array of natural numbers.