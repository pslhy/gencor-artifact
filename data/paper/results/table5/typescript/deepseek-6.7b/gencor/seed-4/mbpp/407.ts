
function rearrange_bigger(n: number): any {
    let nums = n.toString().split('').map(Number).sort((a, b) => b - a);
	let top = nums.shift();
    if(top === undefined) return -1;
	return parseInt(top.toString() + nums.join(''));
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to create the next bigger number by rearranging the digits of a given number.
