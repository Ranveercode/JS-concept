const accountID=14446
var emailID="ranveersrivastava.in@gmail.com"
let accountPassward="123456"
accountcity="Jaipur"  // not prefered way to assign
let accountState      // if not assigned any value to the variable it will show undefned in the results

//accountID=2                                           //(const can't be change)

emailID="viratkohli.in@gmail.com"                     //(var and let can be change)
accountPassward="789456"
accountcity="banglore"


// console.log(accountID);

// console.log(emailID);

// console.log(accountPassward);

// console.log(accountcity);

console.table({accountID,accountPassward,accountcity,emailID, accountState})  // to showcase  a result in tabular form


/* prefer not to use var because of issue in block scope and functional scope
   */

// let block scoped hota hai but var jo hai voh functional scoped hota hai  agar koi bhi function nhi hai toh voh pure code mai kahi bhi use ho skta hai

/* if (true){
         var a=5;
         let b=8;
}
         console.log(a); // it will give answer because var is functional scoped
         console.log(b); // it will not give answer because let is blocked scoped and it will give reference error        
*/



//const will allowed you to change the values but we cant change it  using equals to. you have to change it like object.name