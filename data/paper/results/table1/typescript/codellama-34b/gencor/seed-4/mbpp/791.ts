
function remove_nested(test_tup: any): [number, number, number, number] { 
    test_tup.forEach((item:any)=>{
        if (typeof item === "number"){
            console.log(item)
            test_tup.putItem(item)
        }
        else{
            item.forEach((item:any)=>test_tup.putItem(item))
        } 
    })    
    return test_tup
}
// Example output: remove_nested([1, [2,3,4,5], [6], [7], [8], 9])
// [1,[2,3,4,5],6,7,8,9]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove arrays from the given array.
