// IF

// const isuserloggedin= true

// if(2!=3){
//     console.log("executed");
// }
// else{
//      console.log("no");
    
// }

// < , > , <= , >= , == , === , !=, !== 


// const temperature=41

// if(temperature<50){
//     console.log("less than 50");
// }
// else{
//     console.log("temperature is greater than 50");
// }

// const score=200
// if(score>100){
//     const power="fly"
//     console.log(`user power: ${power}`);
// }
// console.log(`user power: ${power}`);            // it will  take power as local scope but switch const with  var is not good idea


// const balance=1000
// // if(balance>500) console.log("test "),   console.log("test 2");      // dont do this   // impicit scope but should be in one 
 
// if (balance<500) {
//     console.log("less than");
// }
// else if(balance<750){
//     console.log("less than 750");
// }
// else if(balance<900){
//     console.log("less than 900");
// }
// else{
//     console.log("balance is 1000");
//}


const userloggedin=true
const debitcard=true
const loggedinfromgoogle=false
const loggedinfrommail=true

if(userloggedin && debitcard){
    console.log("allow purchase code ");    
}
if(loggedinfromgoogle  || loggedinfrommail){
    console.log("user logged in");
}


