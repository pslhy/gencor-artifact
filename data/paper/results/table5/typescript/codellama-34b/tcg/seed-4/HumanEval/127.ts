function intersection(interval1: [number, number], interval2: [number, number]): string {
  const start1 = interval1[0];
  const end1 = interval1[1];
  const start2 = interval2[0];
  const end2 = interval2[1];

  let intersectionLength = 0;
  if (start1 <= end2 && start2 <= end1) {
    const intersectionStart = Math.max(start1, start2);
    const intersectionEnd = Math.min(end1, end2);
    intersectionLength = intersectionEnd - intersectionStart + 1;
  }

  return isFinite(intersectionLength) ? "YES" : "NO";
}

function isPrime(n: number): boolean {
  if (n <= 1) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function isFinitePartialPrime(n: number): boolean {
  if (n <= 1) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return true;
  }
  return false;
}

function isFinitePrime(n: number): boolean {
  if (n <= 1) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return isFinitePartialPrime(n / i - 1);
  }
  return true;
}

function isFiniteFinite(n: number): boolean {
  if (n <= 1) return true;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return true;
  }
  return false;
}

function isFiniteAndNotPrime(n: number): boolean {
  return isFiniteFinite(n) && !isPrime(n);
}

function intersectionIsPrime(interval1: [number, number], interval2: [number, number]): string {
  const intersectionLength = intersection(interval1, interval2);
  if (isFiniteAndNotPrime(intersectionLength.length)) {
    return "NO";
  }
  return "YES";
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You are given two intervals,
//     where each interval is a pair of integers. For example, interval = (start, end) = (1, 2).
//     The given intervals are closed which means that the interval (start, end)
//     includes both start and end.
//     For each given interval, it is assumed that its start is less or equal its end.
//     Your task is to determine whether the length of intersection of these two
//     intervals is a prime number.
//     Example, the intersection of the intervals (1, 3), (2, 4) is (2, 3)
//     which its length is 1, which not a prime number.
//     If the length of the intersection is a prime number, return "YES",
//     otherwise, return "NO".
//     If the two intervals don't intersect, return "NO".
//     [input/output] samples:
//     >>> intersection([1, 2], [2, 3])
//     "NO"
//     >>> intersection([-1, 1], [0, 4])
//     "NO"
//     >>> intersection([-3, -1], [-5, 5])
//     "YES"