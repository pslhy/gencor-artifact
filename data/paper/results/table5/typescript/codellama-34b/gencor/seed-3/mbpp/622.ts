
function get_median(arr1: number[], arr2: number[], n: number): number {
  if(n % 2 != 0){
    return (arr1[n / 2 - 1] + arr1[n / 2]) / 2;
  } else {
    return (arr1[n / 2 - 1] + arr2[n / 2]) / 2;
  }
}

/* Explanation:  First, define an array of numbers of same length to hold the result of the sorted arrays. Then, traverse both arrays from left to right and right to left respectively, and compare each pair of elements. The loop continues until either one array's rightmost element is less the other array's leftmost element or exactly one array's element remains. If so, the program returns immediately.  */

function find_median(arr1: number[], arr2: number[], n: number) {
  if (n % 2 != 0) {
    if (arr1[n / 2 - 1] > arr2[n / 2 - 1]) {
      return (arr1[n / 2 - 1] + arr1[n / 2]) / 2;
    } else {
      return (arr2[n / 2 - 1] + arr2[n / 2]) / 2;
    }
  } else {
    return (arr1[n / 2 - 1] + arr2[n / 2]) / 2;
  }
}
/* The first implementation simply finds the average of the two middle elements if the size of the arrays is even. Otherwise, it finds the average of the middle element and the element immediately to the right of the middle for an odd-sized array. */

function median(arr1: number[], arr2: number[], n: number) {
  let result: number[] = [];
  let i = 0;
  let j = 0;

  while i < n && j < n {
    if (arr1[i] <= arr2[j]) {
      result.push(arr1[i]);
      i++;
    } else {
      result.push(arr2[j]);
      j++;
    }
  }

  while i < n {
    result.push(arr1[i]);
    i++;
  }

  while j < n {
    result.push(arr2[j]);
    j++;
  }

  return (result[Math.floor(n / 2)] + result[Math.floor(n / 2) - 1]) / 2;
/*This implementation iteratively merges the two sorted arrays and then calculates the median by taking the average of the middle two elements if the resulting array is even or the average of the middle element and the element immediately to the right of it if the resulting array is odd.*/

function solution(arr1: number[], arr2: number[], n: number) {
  let i = 0;
  let j = 0;
  let k = 0;

  let result: number[] = [];

  while i < n && j < n {
    if (arr1[i] <= arr2[j]) {
      result[k] = arr1[i];
      i++;
      k++;
    } else {
      result[k] = arr2[j];
      j++;
      k++;
    }
  }

  while i < n {
    result[k] = arr1[i];
    i++;
    k++;
  }

 

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of two sorted arrays of same size.
