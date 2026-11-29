// const bubbleSort = (nums) => {
//   let length = nums.length;
//   for (let i = 0; i < nums.length; i++) {
//     let l = 0
//     let r = 1
//     for (let j = 0; j < length ; j++) {
//       const left = nums[l]
//       const right = nums[r]
//       if (left > right) {
//         nums[r] = left;
//         nums[l] = right;
//       }
//       l += 1
//       r += 1
//     }
//     length -= 1
//   }
//   return nums
// }
//best solution !
// const bubbleSort = (arr) => {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr.length - 1 - i; j++) {
//       if (arr[j] > arr[j+1]) {
//         let temp = arr[j]
//         arr[j] = arr[j +1]
//         arr[j+1] = temp
//       }
//     }
//   }
//   return arr
// }

const bubbleSort = (array) => {
  for (let i = 0; i < array.length;  i++) {
    for (let j = 0; j < array.length - 1 - i; j++) {
      if (array[j] > array[j + 1]) {
        const temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;
      }
    }
  }
  return array;
}

console.log(bubbleSort([3,1,2,3,3,4,0,2]))

