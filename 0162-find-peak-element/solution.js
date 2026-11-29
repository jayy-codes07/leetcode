/**
 * @param {number[]} nums
 * @return {number}
 */
var findPeakElement = function (nums) {
    let first = 0
    let last = nums.length - 1
    let ans = 0

    while (first < last) {
        let middle = Math.floor((first + last) / 2)
        if (nums[middle] < nums[middle + 1]) {
            first = middle + 1
        } else last = middle
        ans = first
    }
    return ans
};
