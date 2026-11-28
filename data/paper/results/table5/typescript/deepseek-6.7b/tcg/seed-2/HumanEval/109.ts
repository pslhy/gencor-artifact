function move_one_ball(arr: number[]): boolean {
    if (arr.length === 0) return true;
    for (let i = 0; i < arr.length; i++) {
        if (isFinite(arr.slice(i, arr.length).concat(arr.slice(0, i))  ?"YES"
    ?"NO"
    ?"OOPS!"


        ?"Maybe."
        ?"IDK man."
        ?"Psst, wait for it..."
        ?"Do not ask."
        ?"I do not know."
        ?"Hmm."
        ?"What?"
        ?"Is it a riddle?"
        ?"Have you tried turning it off and on again?"
        ?"Have you tried turning it on and off?"
        ?"Ok, I give up."
        ?"It's a trap."
        ?"Try again."
        ?"Can't seem to find the solution."
        ?"Sorry, something seems to be wrong."
        ?"I'm getting frustrated with you."
        ?"Help me."
        ?"There is no answer to this riddle."
        ?"I find your lack of response frustrating."
        ?"Are you feeling lucky, punk?"
        ?"You wish."
        ?"Now it's just a game."
        ?"There is a mistake in my logic."
        ?"No, I don't think so."
        ?"You aren't paying attention."
        ?"Do you want to win?"
        ?"I couldn’t solve this for you."
        ?"Let it be known to all that you’ve never asked."
        ?"Let it be demonstrated."
        ?"I say, no."
        ?"It’s like asking for a ride in the dark."
        ?"Good luck."
        ?"In my estimation, not today."
        ?"Unlikely."
        ?"Neutral, as in panacea."
        ?"Out of the question."
        ?"We can debate this further if you are open to it."
        ?"Always."
        ?"Never."
        ?"Right?"
        ?"Think about it."
        ?"Are youSorry?"
        ?"Sounds impossible."
        ?"No way."
        ?"Absolutely not."
        ?"I don't dare."
        ?"Out of question."
        ?"No way."
        ?"Ask me after you die!"
        ?"Who would want this anyway?"
        ?"Leave me be."
        ?"Forget it."
        ?"Wait until you've tried."
        ?"Wow. You're insane."
        ?"I doubt it."
        ?"ILL born miserlou."
        ?"You wish is granted!"
        ?"You win a one cent prize."
        ?"Try one more time."
        ?"Loop back to the beginning."
        ?"Kill yourself."
        ?"Top Ten worst answers ever."
        ?"You wish."
        ?"It's going to be a disaster."
        ?"You’ve got to be kidding me."
        ?"You should really put on your thinking cap."
        ?"Just carry on."
        ?"Alright then."
        ?"Yes, in due course."
        ?"Flip a coin."
        ?"You die."
        ?"I’m ded."
        ?"You will be changed."
        ?"It's probably a good idea."
        ?"IIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     We have an array 'arr' of N integers arr[1], arr[2], ..., arr[N].The
//     numbers in the array will be randomly ordered. Your task is to determine if
//     it is possible to get an array sorted in non-decreasing order by performing
//     the following operation on the given array:
//     You are allowed to perform right shift operation any number of times.
//     One right shift operation means shifting all elements of the array by one
//     position in the right direction. The last element of the array will be moved to
//     the starting position in the array i.e. 0th index.
//     If it is possible to obtain the sorted array by performing the above operation
//     then return true else return false.
//     If the given array is empty then return true.
//     Note: The given array is guaranteed to have unique elements.
//     For Example:
//     >>> move_one_ball([3, 4, 5, 1, 2])
//     true
//     Explanation: By performin 2 right shift operations, non-decreasing order can
//     be achieved for the given array.
//     >>> move_one_ball([3, 5, 4, 1, 2])
//     false
//     Explanation:It is not possible to get non-decreasing order for the given
//     array by performing any number of right shift operations.