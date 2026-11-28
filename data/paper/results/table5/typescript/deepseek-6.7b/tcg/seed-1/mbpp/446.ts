function count_Occurrence(tup: any, lst: any[]): number {
    let count: {[key: string]: number} = {};
    lst.forEach(element => {
        if(tup.hasOwnProperty(element.toString())){
            count[element.toString()] = (count[element.toString()] || 0) + 1;
        }
        else {
            count[element.toString()] = 1;
        }
    });
    return count[tup.toString()];
}

let arr = [1, 2, 3, 4, 1, 2, 3, 1, 1, 1];
let search_item = 1;
let count = count_Occurrence(search_item, arr);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the occurence of all elements of array in an array.