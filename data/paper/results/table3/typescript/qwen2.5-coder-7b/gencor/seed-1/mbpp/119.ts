
function search(arr: number[]): number { // Function that takes in a sorted array as parameter
    let start = 0; // Initialize the start pointer to 0
    let end = arr.length - 1; // Initialize the end pointer to the last index of the array

    while (start <= end) { // Continue the loop while start is less than or equal to end
        if (start == end) return arr[start]; // If start equals end, return the element at this index since it's the only one that doesn't have a pair

        let mid = Math.floor(start + (end - start) / 2); // Calculate the mid index.

        // Check if the mid is at the correct position
        if ((mid % 2 == 0 && arr[mid] == arr[mid + 1]) || (mid % 2 == 1 && arr[mid] == arr[mid - 1])) {
            start = mid + 1; // Move the start pointer to mid + 1
        } else {
            end = mid; // Move the end pointer to mid
        }
    }

    return -1; // Return -1 if no such element is found
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the element that appears only once in a sorted array.
