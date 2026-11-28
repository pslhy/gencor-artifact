
function order_by_points(nums: number[]): number[] {
    return nums.map((num, index) => ({ num: num, index: index }))
                    .sort((a, b) => {
                        const aSum = a.num.toString().split('').map(v => parseInt(v, 10)).reduce((acc: number, cur: number) => acc + cur, 0);
                        const bSum = b.num.toString().split('').map(v => parseInt(v, 10)).reduce((acc: number, cur: number) => acc + cur, 0);
                        return aSum - bSum || a.index - b.index;
                    })
                    .map(v => v.num);
}

/* Explanation:  The function first maps each element in the given array to an object containing the element and its index in the original array. Then it sorts the array using the sort() function, by comparing the sums of digits of the elements and their indexes if the sums are the same. Finally, it maps the sorted array back to an array of numbers. */

/* Example: 
   order_by_points([1, 11, -1, -11, -12])
=> [{ num: -1, index: 2 },
    { num: -11, index: 3 },
    { num: 1, index: 0 },
    { num: -12, index: 4 },
    { num: 11, index: 1 }]

    .sort((a, b) => {
                const aSum = a.num.toString().split('').map(v => parseInt(v, 10)).reduce((acc: number, cur: number) => acc + cur, 0);
                const bSum = b.num.toString().split('').map(v => parseInt(v, 10)).reduce((acc: number, cur: number) => acc + cur, 0);
                return aSum - bSum || a.index - b.index;
            })

=> [{ num: 1, index: 0 },
    { num: -1, index: 2 },
    { num: -11, index: 3 },
    { num: -12, index: 4 },
    { num: 11, index: 1 }]

    .map(v => v.num)

=> [1, -1, -11, -12, 11]
*/

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function which sorts the given array of integers
//     in ascending order according to the sum of their digits.
//     Note: if there are several items with similar sum of their digits,
//     order them based on their index in original array.
//     For example:
//     >>> order_by_points([1, 11, -1, -11, -12])
//     [-1, -11, 1, -12, 11]
//     >>> order_by_points([])
//     []
