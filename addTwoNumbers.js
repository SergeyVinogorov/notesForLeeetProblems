 function ListNode(val, next) {
  this.val = (val===undefined ? 0 : val)
  this.next = (next===undefined ? null : next)
}

 /**
  * @param {ListNode} l1
  * @param {ListNode} l2
  * @return {ListNode}
  */

 const addTwoNumbers1 = function(l1, l2) {
   let l1Child = [l1] // Unnecessary array wrappers
   let l2Child = [l2]
   let truncated = null // carry
   let resultList = new ListNode();
   const result = resultList
   while (l1Child.length || l2Child.length || truncated) {
     const l1FirstChild = l1Child[0]
     const l2FirstChild = l2Child[0]
     let summarized = 0
     if (!l1FirstChild?.val || !l2FirstChild?.val) { // Falsy val bug
       summarized = l1FirstChild?.val || l2FirstChild?.val || 0
     } else {
       summarized = l1FirstChild.val + l2FirstChild.val
     }
     if (truncated) {
       summarized = summarized + truncated
       truncated = null
     }
     if (summarized >= 10) {
       truncated = Math.trunc(summarized / 10)
       summarized = summarized % 10
     }
     resultList.next = new ListNode(summarized)
     resultList = resultList.next
     if (l1FirstChild?.next) {
       l1Child = [l1FirstChild.next]
     } else {
       l1Child = []
     }

     if (l2FirstChild?.next) {
       l2Child = [l2FirstChild.next]
     } else {
       l2Child = []
     }
   }
   return result.next
 }
 /**
  * Time: O(n + m) — single pass over both lists.
  * Space: O(n + m) for the output list, O(1) extra.
  */

 const addTwoNumbers2 = function(l1, l2) {
     let l1Child = [l1]
     let l2Child = [l2]
   const l1Values = []
   const l2Values = []
     let resultList = new ListNode();
     const result = resultList
     while (l1Child.length || l2Child.length) {
       const l1FirstChild = l1Child[0]
       const l2FirstChild = l2Child[0]
       if(l1FirstChild) {
         l1Values.push(l1FirstChild.val)
       }
       if(l2FirstChild) {
         l2Values.push(l2FirstChild.val)
       }
       if (l1FirstChild?.next) {
         l1Child = [l1FirstChild.next]
       } else {
         l1Child = []
       }

       if (l2FirstChild?.next) {
         l2Child = [l2FirstChild.next]
       } else {
         l2Child = []
       }
     }
     const resultValue = Number(l1Values.reverse().map(String).join('')) +  Number(l2Values.reverse().map(String).join(''))
     const resultValueArr = String(resultValue).split('').reverse()
    for (let i = 0; i < resultValueArr.length; i++) {
      resultList.next = new ListNode(Number(resultValueArr[i])) // JS Number is a 64-bit float with safe integer limit of 2^53 − 1.
      resultList = resultList.next
    }
     return result.next
   }
 /**
  *
  * Time: O(n + m) (linear passes + string/array ops).
  * Space: O(n + m) extra (digit arrays + string conversions) besides the output list.
  * Reversing, joining, and parsing to a single Number defeats the point of using linked lists and is far more memory-heavy.
  */
 const L1 = new ListNode(9)
 L1.next = new ListNode(9)
   L1.next.next = new ListNode(9)
     L1.next.next.next = new ListNode(9)
       L1.next.next.next.next = new ListNode(9)
         L1.next.next.next.next.next = new ListNode(9)
           L1.next.next.next.next.next.next = new ListNode(9)
             L1.next.next.next.next.next.next.next = new ListNode(9)
               L1.next.next.next.next.next.next.next.next = new ListNode(9)

// faster / better solution

 const addTwoNumbers = function(l1, l2) {
   let dummy = new ListNode();
   let res = dummy;
   let total = 0, carry = 0;

   while (l1 || l2 || carry) {
     total = carry;

     if (l1) {
       total += l1.val;
       l1 = l1.next;
     }
     if (l2) {
       total += l2.val;
       l2 = l2.next;
     }

     let num = total % 10;
     carry = Math.floor(total / 10);
     dummy.next = new ListNode(num);
     dummy = dummy.next;
   }

   return res.next;
 };

 //
 const L2 = new ListNode(9)
 L2.next = new ListNode(9)
 L2.next.next = new ListNode(9)
 L2.next.next.next = new ListNode(9)
 console.log(addTwoNumbers(L1, L2))
