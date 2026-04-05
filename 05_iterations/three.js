// for of

// ["" , "" , ""]
// [{} , {} , {}]

const arr=[1,2,3,4,5]

for (const num of arr) {
  //  console.log(num);
}


const greeting="Hello World!"
for (const greet of greeting) {
   // console.log(`Each char is ${greet}`);
}


const map=new Map()
map.set("IN", "India")
map.set("USA", "United states of america")
map.set("fr", "france")

//console.log(map);

for (const key of map) {
    // console.log(key);               // this method will print all the pairs with square brackets 
}

for (const [key, value] of map) {
    // console.log(key , ':-', value);    // this method  will print the seperate key value pairs without square brackets
}

const myobj={
    game1: 'NFS',
    game2: 'Spiderman'
}

for (const [key,value] of object) {
    //console.log(key , ':-', value);       // this loop will not iterate over objects, different rule will apply
}

