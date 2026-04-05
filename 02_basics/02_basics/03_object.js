// singleton
// object.create

//objects   


const mysym= Symbol("key1")
const  Jsuser={  
    name: "Ranveer", 
    age: 1,
    [mysym] : "mykey1",
    "fullname" : "ranveer srivastava "  ,               // u cant access this value with dot method
    location: "jaipur",
    email: "ranveersrivastava.in@gmail.com",
    isloggedin: false ,
    lastlogindays: [" monday", "saturday", ]
 }
// console.log(Jsuser);

// console.log(Jsuser.email);
// console.log(Jsuser["email"]);
// // console.log(Jsuser.fullname); // it will show error

// console.log(Jsuser[mysym])
// console.log(typeof mysym);



// Object.freeze(Jsuser)                                 // this used for freeze the content it cant be change 
Jsuser.email="ranveersrivastava.cs@gmail.com"
// console.log(Jsuser);



Jsuser.greeting= function(){
    // console.log("hello  js users ");
}

Jsuser.greeting2= function()
{
    // console.log(`hello this is js user , ${this.name}`);
    
}

// console.log(Jsuser.greeting()); 
// console.log(Jsuser.greeting); 

// console.log(Jsuser.greeting2());
// console.log(Jsuser.greeting2);





 
