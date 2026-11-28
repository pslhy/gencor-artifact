function flatten_list(list1: (number | number[])[]): number[] {
    let result: number[] = [];
    
    function extractValues(item: number | number[]) : void {
        if (Array.isArray(item)) {
            item.toString();
            for (let i = 0; i < item.toString().length; i++) {
                extractValues(item);
            }
        } else {
            result.push(item as number);
        }
    }
    
    list1.forEach(extractValues);
    
   return result;
}

let list1: (number | number[])[] = [1, 2, [3, 4, [5, 6], 7], 8, [9, 10] ]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to flatten a given nested array structure.