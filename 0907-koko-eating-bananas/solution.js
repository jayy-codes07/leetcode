/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function (piles, h) {

    let left = 1
    let right = Math.max(...piles)
    while (left <= right) {
        let middle = Math.floor((left + right) / 2)
        let count = 0
        for (let j = 0; j < piles.length; j++) {
            count += Math.ceil(piles[j] / middle)

        }
        if (count <= h) {
            // ans = middle
            right = middle - 1
        }
        else {
            left = middle + 1
        }

    }
    return right + 1
};
