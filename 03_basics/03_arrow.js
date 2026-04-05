const user={
    username:"hitesh",
    price:199,

    welcomemessage: function(){
        console.log(`${this.username}, welcome to  website`);
        console.log(this);                      // this will print current context
           
    }
}
// user.welcomemessage
// user.welcomemessage()
// user.username="sam"
// user.welcomemessage()

// console.log(this);              // it will show empty braces{} beacuse there is no context in global 


// function chai(){
//     let  username="hitesh"
//     console.log(this.username);     // we cant use this in function 
    
// }
// chai()




// const chai=function(){
//     let username="hitesh"
//     console.log(this.username);
// }
// chai()



// const chai=()=>{                         //   => this is arrow function
//     let username="hitesh"
//     console.log(this);
// }
// chai()


// const addtwo=(num1, num2)=>{
//     return num1+num2
// }
// console.log(addtwo(3,4));



// const addtwo=(num1, num2)=>  num1+num2          // this is implicit return

//console.log(addtwo(3,4));


// const addtwo=(num1, num2)=> (num1+num2)
// console.log(addtwo(3,4));


const addtwo=(num1, num2)=> ({username:"hitesh"})   // to return object u should wrap the objects inside () paranthesis
