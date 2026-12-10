/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function (nums, operations) {
    let hashmap = new Map()
    for (let i = 0; i < nums.length; i++) {
        // hashmap[operations[i][0]] = hashmap[operations[i][1]]
        hashmap.set(nums[i], i)
    }

    for (let i = 0; i < operations.length; i++) {
        let [oldVal, newVal] = operations[i]

        let index = hashmap.get(oldVal)
        nums[index] = newVal

        hashmap.delete(oldVal)
        hashmap.set(newVal, index)
    }

    return nums
};
