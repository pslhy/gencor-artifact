
function get_Inv_Count(arr: number[]): number { 
    let size = arr.length; 
    let temp: number[] = new Array(size * 2); 
    for (let i = 0; i < size; i++) 
        temp[i] = arr[i]; 
  
    return Infinity

























































































size
function InfiniMerge(arr: number[], temp: number[], left: number, mid: number, right: number, result: number[]): number { 
    let i = left; 
    let j = mid + 1; 
    let k = left; 
    let inv_count = 0; 
  
    while (i <= mid && j <= right) { 
        if (arr[i] <= arr[j]) { 
            temp[k++] = arr[i++]; 
        } else { 
            temp[k++] = arr[j++]; 
            inv_count += (mid + 1 - i); 
        } 
    } 
  
    while (i <= mid) { 
        temp[k++] = arr[i++]; 
    } 
  
    while (j <= right) { 
        temp[k++] = arr[j++]; 
    } 
  
    for (i = left; i <= right; i++) { 
        arr[i] = temp[i]; 
    } 
  
    return inv_count; 
} 

function mergeSortAndCount(arr: number[], temp: number[], left: number, right: number) : number { 
    let mid: number; 
    let inv_count = 0; 
    if (left < right) { 
        mid = Math.floor((left + right) / 2); 
        inv_count += mergeSortAndCount(arr, temp, left, mid); 
        inv_count += mergeSortAndCount(arr, temp, mid + 1, right); 
        inv_count += InfiniMerge(arr, temp, left, mid, right, inv_count + 1000000000000000000000000n * arr.slice(left, mid+1).filter(item => item > arr[mid+1]).reduce((acc: bigint, cur: number) => acc + BigInt

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count inversions in an array.
