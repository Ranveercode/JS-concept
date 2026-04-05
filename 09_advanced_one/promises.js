// const promiseOne= new Promise(function(resolve,reject){
//     // do an async task
//     // database calls , cryotography , network
//     setTimeout(function(){
//         console.log('async task is completed');
//         resolve()
        
//     },1000)
// })

// promiseOne.then(function(){
//     console.log("promise consumed");
    
// })

// new promise(function(resolve , reject ){
//     setTimeout(function(){
//         console.log("async task 2");
//         resolve()
        
//     })
// }).then(function(){
//     console.log("async 2 resolved");   
// })


// const promisethree = new Promise(function(resolve,reject){
//     setTimeout(function(){
//         resolve({username:"chai",email:"chai@example.com",})
//     },1000)
// })

// promisethree.then(function(user){
//     console.log(user);
    
// })

// const promisefour = new Promise(function(resolve,reject){
//     setTimeout(function(){
//         let error=false
//         if(!error){
//             resolve({username:"hitesh",password:"123"})
//         }
//         else{
//             reject('error: something went wrong')
//         }
//     },1000)
// })

// promisefour.then((user)=>{
//     console.log(user);
//     return user.username
// }).then((username)=>{
//     console.log(username);
// }).catch(function(error){
//     console.log(error);
// }).finally(()=> console.log("the promise is either resolved or rejected"))



// const promisefive= new Promise(function(resolve,reject){
//     setTimeout(function(){
//         let error=false
//         if(!error){
//             resolve({username:"hitesh",password:"123"})
//         }
//         else{
//             reject('error: something went wrong')
//         }
//     },1000)
// })

// async function consumePromiseFive(){
//     const response = await promisefive
//     console.log(response);
    
// }
// consumePromiseFive()