const myarr=[0,1,2,3,4,5]
const myheroes=["shaktiman", "captain america", "thor"]
const myarr2=new Array(1,2,3,4) 

// console.log(myarr[8]);
// console.log(myarr2);
// console.log(myarr2[6]);


myarr.push(6)                                  // push value in last of the array
// console.log(myarr);

 myarr.push(7)
// console.log(myarr);
 
myarr.pop()
console.log(myarr);                             // it pops the element from the last of the array
 

myarr.unshift(2)                               // push this element in the starting of the array
//console.log(myarr);


myarr.shift()                                  // takes out the element from the starting of the array
//console.log(myarr);
 

// console.log(myarr.includes(9));             // it checkss wheather the passed value is inside the array or not
// console.log(myarr.indexOf(3));              // it checks the place of the passed value inside the array




const newarr= myarr.join()
// console.log(myarr);
// console.log(newarr);                          // it shows the result in string format

// console.log(myarr);


// slice and splice

// console.log("A",myarr);

const myr1= myarr.slice(1,3)             // slice does not exclude the value from array

// console.log(myr1);
// console.log("B", myarr);


const myr2= myarr.splice(1,3)
// console.log("C", myarr);            // splice exclude the values from the origninal array 

// /console.log(myr2);




