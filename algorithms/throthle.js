// leading edge case (run immediate and then after delay)
const throttle = (fn, delay) => {
  let lasCall = 0

  return function (...args) {
    const now = Date.now()
    if (now - lastCall >= delay){
      lastCall = now
      fn.apply(this, args)
    }
  }
}

// for catching last scroll or last action at page
// const trailingThrottle = (fn, delay) {
//   let timerId = null
//   let lastArgs = null
//   let lastThis = null
//   return function (...args) {
//     lastArgs = args
//     lastThis = this
//     if(timerId !== null) {
//       return
//     }
//     timerId = setTimeout(() => {
//       fn.apply(lastThis,lastArgs)
//       timerId = null
//       lastArgs = null
//       lastThis = null
//     }, delay)
//   }
// }

const throthleRemTrail = (fn, delay) => {
  let lastCall = 0
  let timerId = null
  let lastArgs = null
  let lastThis = null
  return function (...args) {
    let now = Date.now()
    lastArgs = args
    lastThis = this
    const remaining = delay - (now - lastCall)
    if(remaining <= 0) {
      if(timerId !== null) {
        clearTimeout(timerId)
        timerId = null
      }
      lastCall = now
      fn.apply(lastThis, lastArgs)
      lastArgs = null
      lastThis = null
    }else if (timerId == null) {
      timerId = setTimeout(() => {
        lastCall = Date.now()
        timerId = null
        fn.apply(lastThis,lastArgs)
        lastArgs = null
        lastThis = null
      }, remaining)
    }
  }
}
