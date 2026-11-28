function all_Bits_Set_In_The_Given_Range(n: number, l: number, r: number): boolean { 
    // Create a number with all bits set in the given range
    let num = 0;
    for (let i = l - 1; i < r; i++) {
        num |= (1 << i);
    }
    
    // Perform bitwise AND operation to check if all bits in range are unset
    return (n & num) === num;
}

// Example usage from main function
function main() : void {
    let n : number = 8; // Binary: 1000
    let l : number = 2; // 2nd position (0-indexed)
    let r : number = 3; // 3rd position (0-indexed)
    if (all_Bits_Set_In_The_Given_Range(n, l, r)) {
        (console_out_ptr: string) : void => {
            for(let i = 0; i < console_out_ptr.length; i++) {
                if(console_out_ptr[i] == '\n') {
                    console_out_ptr = console_out_ptr.substring(0, i);
                    break;
                }
            }
            console_out_ptr += "All bits in the given range are set.\n";
        }("Output");
    } else {
        (console_out_ptr: string) : void => {
            for(let i = 0; i < console_out_ptr.length; i++) {
                if(console_out_ptr[i] == '\n') {
                    console_out_ptr = console_out_ptr.substring(0, i);
                    break;
                }
            }
            console_out_ptr += "All bits in the given range are not set.\n";
        }("Output");
    }
}

// Calling the main function
main();


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to check whether all the bits are unset in the given range or not.