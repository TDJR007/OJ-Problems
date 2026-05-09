/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {


    let found = false;
    let result = [];
    nums.forEach((num, index) => {
        if (found) return;


        nums
            .forEach((item, indexInner) => { 
                if (indexInner == index) return
                if (nums[index] + nums[indexInner] == target && !found) {
                    result = [index, indexInner];
                    found = true;
                }
            });

    });

    return result;

};