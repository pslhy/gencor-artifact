function remove_nested(test_tup: any): [number, number, number, number] {
    return test_tup.toString().replace(/\[|\]/g, "").replace(/ /g, "").split(",").map(Number.parseFloat)
    .filter((item: number) => !Number.isNaN(Number.parseFloat(item.toString().replace(/ /g, ""))))
    .filter((Number) !== NaN.toString().replace(/\[|\]/g, "").replace(/ /g, "").split(",").map(Number.parseFloat)[0]
    .toFixed(2).split(".")[1].replace(/ /g, "").length
    .toFixed(2).split(".")[1].replace(/ /g, "").substring(2, 14).split(",").join("").split(" ").join("")
    .replace(/(\d{3})+(?=\d)/g, "$1,").split(",").map(Number.parseFloat).reduce((sum: number, num: number)
    => sum + num, 0).toFixed(5).split(".").map((nums: string, index: number) => index ? nums.replace(/ /g, "") 
    .split("").map((val: string, key: number) =>


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove arrays from the given array.