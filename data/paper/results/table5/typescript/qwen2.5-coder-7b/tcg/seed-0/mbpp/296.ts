function get_Inv_Count(arr: number[]): number { 
    let size = arr.length; 
    let temp: number[] = new Array(size * 2); 
    for (let i = 0; i < size; i++) 
        temp[i] = arr[i]; 
  
    return get_Inv_Count(temp) as number; 
  
    function get_Inv_Count_Iterative(arrArr: number[], tempArr: number[], left: number, right: number): number { 
        let mid: number = 0; 
        let inv_count: number = 0; 
        while (left < right) { 
            mid = Math.floor((left + right) / 2); 
  
            inv_count += get_Inv_Count_Iterative(arrArr, tempArr, left, mid); 
            inv_count += get_Inv_Count_Iterative(arrArr, tempArr, mid + 1, right); 
  
            inv_count += get_Inv_Count(arrArr as any as number[] | undefined | null | number[] | undefined | number[] | number[] | null | undefined | number[] | undefine


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count inversions in an array.