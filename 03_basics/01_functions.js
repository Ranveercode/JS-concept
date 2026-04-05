function saymyname(){
    console.log("H");
    console.log("I");
    console.log("T");
    console.log("E");
    console.log("S");
    console.log("H");   
}
// console.log(saymyname());     // it will show the return value which is by default undefined but u  can define it also using return
// saymyname()



// function addtwonumber(number1,number2){
//     console.log(number1+number2);
// }



function addtwonumber(number1,number2){
    let result=number1+number2
    return result
    console.log("hitesh");                      //  it will not get executed beacuse after return statment nothing will be printed but if u want to print , shift the line before return statement
   //  return number1+number2                   // another way to return , no need to create another variable
    
}


// console.log(addtwonumber(3,4));
// console.log(addtwonumber(3,"4"));
// console.log(addtwonumber(3,null));

const result=addtwonumber(3,5)
// console.log("result : ",result);       // same comment on line 9 in this log will contain the return vlaue so thats why result is not printed so to print the value in result in log u should pass return value in function


function loginusermessage(username){
    return`${username} just logged in`
}
// console.log(loginusermessage("hitesh")) 


function loginusermessage(username){
    if(username===undefined){                               // better to use if(!username) would be prefect
        console.log("please enter any value");
        return;
    }
    return`${username} just logged in`
}
// console.log(loginusermessage()) 



function calculatecartprice(...num1){               // ... (three dot) it is used as rest operator and it containes lots of arguments and executes in array form
    return num1
}
//console.log(calculatecartprice(100,200,300,400));

function calculatecartprice(val1,val2,...num1){               // val1 and val2 contains starting two values
    return num1
}
//  console.log(calculatecartprice(100,200,300,400,500));   // first two value is in val 1 and val2 and remaining will be display in num1


const user={
    username:"hitesh",
    price: 199
}
 function handleobject(anyobject){
    //console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
}
// handleobject(user)
handleobject({                              // another way to add object in functions
    username:"sam",
    price: 399
})


const mynewarray=[200,400,600,800]
function returnsecondvalue( getarray){
    return getarray
}
//  console.log(returnsecondvalue(mynewarray));
//console.log(returnsecondvalue([200,400,600,800]));

