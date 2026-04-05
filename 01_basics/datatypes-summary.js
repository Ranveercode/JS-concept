// #primitive 

// 7types :-  string , number ,boolean , null , undefined , symbol , bigint 


const score= 100
const scorevalue= 100.3

const isloggedin=false
const outsidetemp =  null
let useremail;

const id=Symbol('123')
const anotherid= Symbol('123')

// console.log(id==anotherid);

const bigNumber = 5551561535656654n 




// reference type (non primitive)// inko copy krne pe real copy nhi milegi but aapko reference milega parent ka agar aap a=[1,2,30] and b =a; krte ho toh b mai kiya hue changes jese ki b.pop(); toh iska effect a mai bhi padega jisse a aur b dono mai 3 pop ho jaaega


// arrays , objects , functions 

const heroes =[" shaktiman", "naagraj" , "doga" , ]
let myobj = {
    name: "Ranveer",
    age: 22 ,
}

const myfunction = function () {
    console.log("hello world")                                  ;
}

console.log(typeof bigNumber);
console.log(typeof outsidetemp);
console.log(typeof scorevalue);
console.log(typeof myfunction);
console.log(typeof heroes);




// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// stack (primitive), heap(non-primitive)


let myyoutubename="hiteshchaudhry"

let anothername= myyoutubename
anothername="chaiaurcode"


// console.log(anothername);
// console.log(myyoutubename);


let userone={
    email: "ranveer.in", 
    upi: "user@ybl"
}


let usertwo=userone


usertwo.email="ranveer.@mail"

console.log(userone.email);
console.log(usertwo.email);
