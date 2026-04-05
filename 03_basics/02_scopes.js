
let a=300
if (true){
    let a=10
    const b=5
    // console.log("INNER : ",a);
    
}
//console.log(a);
// console.log(b);
// console.log(c);


// global scope is used in whole code . those variable can be access in whole code 
// local scope is used in small block of code like loops and brackets{}. those variable will not be used outside the block of code.



function one(){
    const username="hitesh"

    function two(){
        const website ="youtube"
        console.log(username);          //  username will acts global scope for two
    }
    // console.log(website);               // website is used as local scope beacuse it is inside block
    
    two()
}
// one()

if (true){
    const username="hitesh"
    if(username=== "hitesh")
    {
        const website=" youtube"
        // console.log(username+website);
        
    }
   // console.log(website);                 // will not execute beacuse of the local scope issue
    
}
// console.log(username);                   // will not execute beacuse of the local scope issue









// +++++++++++++++++++++++++++++++++     INTERESTING  ++++++++++++++++++++++++++++++++++++++++++++


console.log(addone(5))          // this can be accessible in line 61 beacuse addone is considered as functions 
function addone(num) {
    return num+1
    
}


const addtwo=  function (num){
    return num+2
}
addtwo(5)                   // we cant access this is line 62 beacuse addtwo is  stored in variable which cant be accessible

 


