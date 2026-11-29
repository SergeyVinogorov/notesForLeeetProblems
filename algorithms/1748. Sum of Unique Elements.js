/**
 * @param {number[]} nums
 * @return {number}
 */
const sumOfUnique = function(nums) {
  let result = 0
  let copy = []
  for(let i = 0; i < nums.length - 1; i++) {
    const element = nums[i]
    copy = nums.slice(i + 1)
    console.log(copy)
    if(!copy.includes(element)) {
      result += element
    }
  }
  return console.log(result)
};

sumOfUnique([1,1,1,1,1])
sumOfUnique([1,2,3,2])
sumOfUnique([1,2,3,4,5])
