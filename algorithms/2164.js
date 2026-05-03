/**
 * @param {number[]} nums
 * @return {number[]}
 */
const sortEvenOdd = (nums) => {
    // console.log(nums) --> Leetcode Debugger just like many things in life is not for the broke 😅️
    const evenIndicesNums = [];
    const oddIndicesNums = [];
    const soln = [];

    nums.forEach ((num, index) => {
        if (index % 2) oddIndicesNums.push(num) 
        else evenIndicesNums.push(num);
    });

    // console.log(evenIndicesNums)
    // console.log(oddIndicesNums)

    evenIndicesNums.sort((a, b) => a - b); // non-decreasing
    oddIndicesNums.sort((a, b) => b - a);  // non-increasing

    // console.log(evenIndicesNums)
    // console.log(oddIndicesNums)

    for (let i = 0; i < nums.length; i++) {
        if (i % 2) 
            soln.push(oddIndicesNums[Math.trunc(i / 2)]);
        else 
            soln.push(evenIndicesNums[Math.trunc(i / 2)]);
    }

    // console.log(soln)
    return soln
}