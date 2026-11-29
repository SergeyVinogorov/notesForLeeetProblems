//what is single loop

const singleLoopSum = (nums) => {
  let sum = 0
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i]
    sum += num
  }
  return sum
}
console.log(singleLoopSum([1, 2, 3, 4, 5]));
