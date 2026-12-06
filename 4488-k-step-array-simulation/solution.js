/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var simulateArray = function (nums, k) {
    for (let i = 0; i < k; i++) {
    let updated = [...nums];

        for (let j = 0; j < nums.length; j++) {
            if (j > 0 && nums[j] > nums[j - 1]) {
                updated[j]++;
            }
            if (j < nums.length - 1 && nums[j] <= nums[j + 1]) {
                updated[j]--;
            }
        }
        nums = updated
    }
    return nums;
};

