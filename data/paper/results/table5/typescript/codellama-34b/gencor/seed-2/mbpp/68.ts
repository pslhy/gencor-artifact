
function is_Monotonic(A: number[]): boolean {
    let status = true;
    let i = 0;
    let j = 0;
    if (A.length <= 1) {
        return true;
    }
    if (A[0] < A[1]) {
        j++;
    }
    if (A[0] > A[1]) {
        i++;
    }
    for (let i = 0; i < A.length; i++) {
        if (i + 1 >= A.length) {
            break;
        }
        if (A[i] < A[i + 1]) {
            j++;
        }
        if (A[i] > A[i + 1]) {
            i++;
        }
    }
    if (i == 0 || j == 0) {
        status = true;
    } else {
        status = false;
    }
    return status;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to check whether the given array is monotonic or not.
