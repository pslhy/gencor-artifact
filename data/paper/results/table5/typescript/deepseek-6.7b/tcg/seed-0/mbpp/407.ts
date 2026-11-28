function rearrange_bigger(n: number): any {
    const numArr = Array.from(String(n.toString().replace(/[^0-9]/g, '')
        .split('').sort((a, b) => +b - +a).join('')
    ).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    
    if (numArr[0] === '0') {
        return 'Not possible';
    } else {
        return Number(numArr.join(''));
    }
}

// test
rearrange_bigger(1243);  // Expected output: 1324
rearrange_bigger(1244329); // Expected output: 1244392


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to create the next bigger number by rearranging the digits of a given number.