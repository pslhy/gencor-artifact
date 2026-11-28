
function iscube(a: number): boolean {
    if (a === 0) return true;
    let root = Math.round(Math.pow(Math.abs(a), 1/ 3));
    return Math.pow(root, 3) === Math.abs(a) && (a < 0 ? root === -Math.cbrt(a) : true);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes an integer a and returns true
//     if this ingeger is a cube of some integer number.
//     Note: you may assume the input is always valid.
//     Examples:
//     >>> iscube(1)
//     true
//     >>> iscube(2)
//     false
//     >>> iscube(-1)
//     true
//     >>> iscube(64)
//     true
//     >>> iscube(0)
//     true
//     >>> iscube(180)
//     false
