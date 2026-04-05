let mydate= new Date()
// console.log(mydate);
// console.log(mydate.toString());
// console.log(mydate.toDateString());
// console.log(mydate.toLocaleString());
// console.log(typeof mydate);


// let mycreateddate= new Date(2023,0,23)
// let mycreateddate= new Date(2023,0,23,5,3,45)           // we can give a manual time also (year , month, date,hour, minutes, seconds)
let mycreateddate= new Date("01-14-2023")           
// console.log(mycreateddate);
// console.log(mycreateddate.toDateString());
// console.log(mycreateddate.toLocaleString());
// console.log(mycreateddate.toLocaleTimeString());


let mytimestamp = Date.now()

// console.log(mytimestamp);
// console.log(mycreateddate.getTime());
// console.log(Date.now()/1000);                            // it will give value in decimal
// console.log(Math.floor(Date.now()/1000));




let newdate =new Date()
// console.log(newdate);   
// console.log(newdate.toString());
// console.log(newdate.getHours());
// console.log(newdate.getDay());
// console.log(newdate.getMonth());   

newdate.toLocaleString('default',{                      // this is the way to  coustmize
    weekday: "long",
    
})
// console.log(newdate.toString());










