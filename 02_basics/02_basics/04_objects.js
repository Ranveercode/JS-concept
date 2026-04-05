// const tinderuser=new  Object()                           // this is singleton object
const tinderuser={}                                         // this is non singleton object 

tinderuser.id="ranveer.22"
tinderuser.name="ranveer"
tinderuser.isloggedin = false 

// console.log(tinderuser);

const regularuser = {                                        // example of nested objects
    email: "ranveersrivastava.in@Gmail.com",
    fullname: {
        username: {
            firstname: "ranveer",
            lastname: " srivastava",
            

        }

    }
}

// console.log(regularuser);
// console.log(regularuser.fullname);
// console.log(regularuser.fullname.username);
// console.log(regularuser.fullname.username.firstname);
 




// this is used to combine objects 


const obj1={1 :"a", 2:"b"}
const obj2={3 :"a", 4:"b"}


// const obj3={obj1,obj2}                                          // this is not the right way to add the objects
// const obj3=Object.assign( obj1,obj2)

//const obj3={...obj1,...obj2}                                      // best way to add objects
// console.log(obj3);

const user =[
    {
        id:"23",
        name: "ranveer"
    },
    {
        rollno:"23bcon0022"
    },
    {

    }
]
// console.log(user[1].name);
// console.log(user[1].rollno);


// console.log(tinderuser);
// console.log(Object.keys(tinderuser));                       //  it gives output in array form
// console.log(Object.values(tinderuser));                     // it gives output in array form
// console.log(Object.entries(tinderuser));                    // it converts all the inner values in array with key values pair

// console.log(tinderuser.hasOwnProperty('isloggedin'));       // it always comes in boolean form




const course={
    coursename: "js in hindi",
    price: "999",
    courseinstructor: "hitesh"
}

// console.log(course.courseinstructor);                          // basic way to call an output 

const {courseinstructor}= course                                  // this is called de-strucutre method
console.log(courseinstructor);

const {courseinstructor:instructor}=course                        // a new way to give a name to the keys
console.log(instructor);



// {
//     "name": "ranveer",                                          // example of API
//     "coursename": " js in hindi"
//     "price": "free"
// }

// [
//     {},
//     {},                          // APi can be an rray also
//     {}
// ]
  






