const twoSum1 = (array, target) => {
  if (!array.length || array.length === 1) {
    return []
  }
  const mapOfExistingItems = {}
  for (let index = 0; index < array.length; index++) {
    const element = array[index];
    const diff = target - element;
    if (mapOfExistingItems[diff]) { // Bug with 0 element
      return [Number(mapOfExistingItems[diff]), index]
    }
    mapOfExistingItems[element] = String(index)
  }
  return []
}
//O(n) - time
//O(n) - space

const twoSum2 = (array, target) => {
  if (!array.length || array.length === 1) {
    return []
  }
  const result = []
  for (let i = 0; i < array.length; i++) {
    const elementI = array[i];
    for (let j = i + 1; j < array.length; j++) {
      const elementJ = array[j];
      if (elementI + elementJ === target) {
        result.push(i, j)
        return result
      }
    }
  }
  return result
}
// O(n2) - time
// O(1) - space

const twoSum3 = (array, target) => {
  if (!array.length || array.length === 1) {
    return []
  }
  const result = []
  for (let i = 0; i < array.length; i++) {
    const copy = [...array]
    const elementI = array[i];
    copy.splice(i, 1)
    const diff = target - elementI
    const indexDiff = copy.indexOf(diff)
    if (indexDiff !== -1) {
      result.push(i, indexDiff + 1)
      return result
    }
  }
  return result
}
//O(n2) - time
//O(n) - space

/*
 *  twoSum1 Worked but with bug
 * if 0 will be as element that are inserted in object
 * one of solution using map instead of object
 * 'if (!array.length || array.length == 1) return []'
 * don't need this checks
 * loop returns [] when no match
 */
