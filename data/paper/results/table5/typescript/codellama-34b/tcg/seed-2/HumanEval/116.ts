function sort_array(arr: number[]): number[] {
    return arr.sort((a, b) => {
        const countOnes = (n: number) : number => {
            let count = 0;
            while(n > 0){
                count += n % 2;
                n = Math.floor(n / 2);
            }
            return count;
        };
        if( countOnes(a) < countOnes(b)){
            return  -1;
        }
        if( countOnes(a) > countOnes(b)){
            return 1;
        }
        if(a > b){
            return  1;
        }
        if(a < b){
            return -1;
        }
        return 0;
    });
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     In this Kata, you have to sort an array of non-negative integers according to
//     number of ones in their binary representation in ascending order.
//     For similar number of ones, sort based on decimal value.
//     It must be implemented like this:
//     >>> sort_array([1, 5, 2, 3, 4])
//     [1, 2, 3, 4, 5]
//     >>> sort_array([-2, -3, -4, -5, -6])
//     [-6, -5, -4, -3, -2]
//     >>> sort_array([1, 0, 2, 3, 4])
//     [0, 1, 2, 3, 4]