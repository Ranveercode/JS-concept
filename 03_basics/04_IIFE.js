// IMMEDIATRLY INVOKED FUNCTION EXPRESSION

// function chai(){
//     console.log(`DB CONNECTED`);
// }
// chai()

(function chai()
{
    console.log(`DB CONNECTED`);
    
})();                           // definately use semi-colon after to end the invoke

(function chai()
{
    console.log(`DB CONNECTED TWO`);
    
})();

( ()=>{
    console.log(`DB CONNECTED THREE`);
    
})();


( (name)=>{
    console.log(`DB CONNECTED THREE ${name}`);
    
})('hitesh')