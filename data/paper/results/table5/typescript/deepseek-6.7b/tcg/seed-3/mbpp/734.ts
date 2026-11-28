function sum_Of_Subarray_Prod(arr: number[]): number {
    let n = arr.length;
    let left = new Array(n);
    let right = new Array(n);
  
    for (let i = 0; i < n; i++) {
        left[i] = i;
        right[i] = i;
    }
  
    let stack = [];
  
    for (let i = 0; i < n; i++) {
        while (stack.length > 0 && arr[stack.length - 1] >= arr[i]) {
            stack.length--;
        }
        if (stack.length > 0) {
            left[i] = stack.length - 1;
        }
        stack.push(i);
    }
  
    while (stack.length > 0) {
        stack.length--;
    }
  
    for (let i = n - 1; i >= 0; i--) {
        while (stack.length > 0 && arr[stack.length - 1] >= arr[i]) {
            stack.length--;
        }
        if (stack.length > 0) {
            right[i] = stack.length - 1;
        }
        stack.push(i);
    }
  
    let prod_diff = new Array(n);
    for (let i = 0; i < n; i++) {
        prod_diff[i] = (i - left[i]) * (right[i] - i);
    }
  
    let prod_arr = new Array(n);
    for (let i = 0; i < n; i++) {
        prod_arr[i] = arr[i] * prod_diff[i];
    }
  
    let sum = 0;
    for (let i = 0; i < n; i++) {
        sum += prod_arr[i];
    }
    return sum;
}

let arr = [1, 2, 3, 4];

let ans = sum_Of_Subarray_Prod(arr);

// calculate the sum of products for different number of subarrays
let sumOfProducts = arr.reduce((sum: number, item: number) => {
  return sum + item * item;
}, 0);

function sumFn(a:number, b:number) : number {
  return a + b;
}
// calculating the sum function
let sumFn_product = arr.reduce(sumFn);

// subtracting the sum of products for different number of subarrays
let result = sum_Of_Subarray_Prod(arr) - sumOfProducts - sumFn_product + arr.reduce((sum: number, item: number) => {
  return sum + item;
}, 0);

// print result


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find sum of products of all possible subarrays of a given array. https://www.geeksforgeeks.org/sum-of-products-of-all-possible-subarrays/