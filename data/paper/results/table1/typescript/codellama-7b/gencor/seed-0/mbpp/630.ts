
function get_coordinates(test_tup: [number, number]): number[][] {
  const coords: number[][] = [];
  let num = test_tup[0];

  for (let i = 1; i < test_tup.length; i++) {
    const num_diff = Math.abs(num - test_tup[i]);
    if (num_diff === 1) {
      coords.push([num, test_tup[i]]);
    }
    num = test_tup[i];
  }

  return coords;
}

console.log(get_coordinates([1, 3, 7, 9, 11, 13, 15, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457, 461, 463, 467, 479, 487, 491, 499, 503, 509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607, 613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677, 683, 691, 701, 709, 719, 727, 733, 739, 743, 751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827, 829, 839, 853, 857, 859, 863, 877, 881, 883, 887, 907, 911, 919, 929, 937, 941, 943, 947, 953, 967, 971, 977, 983, 991, 997] as string[][][
  ]
  [ 
   
    
      
      
    ]
  [
  
    
  
  ]
  [
    
  
  ]
  [
    
  ]
  [
    
  
  ]
  [
   
  ]
  [
  
  
  ]
  [
    
]
  [
]
  [
  
]
  [
  
  ]
  [
    
]
  [
    
  ]
  [
    
  
  ]
  [
    
]
  [
  
  ]
  [
    
]
  [
  
  ]
  [
    
  
  ]
  [
    
    ]
  
  [
    
  
  ]
  [
  
]
  [
]
  [
  
]
  [
  
  ]
  [
    
  
  ]
  [
    
  
  ]
  [
  
  
  ]
  [
    
  ]
  [
]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract all the adjacent coordinates of the given coordinate array.
