const marvel_heroes=["thor", "ironman","spiderman"]
const DC_heores=["superman", "flash","batman"]

// marvel_heroes.push(DC_heores)

// console.log(marvel_heroes);
// console.log(marvel_heroes[3][1]);

// const all_heroes= marvel_heroes.concat(DC_heores)                               //    concatination method
// console.log(all_heroes);

const all_heroes=[...marvel_heroes, ...DC_heores]                                  //spread operator:- new way to combine two array
// console.log(all_heroes);


const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]]

const real_another_array=another_array.flat(Infinity)    // returns a new array with all sub array elements concatenated into it recursiveley up to the specific depth
// console.log(real_another_array);


// console.log(Array.isArray("hitesh"));
// console.log(Array.from("hitesh"));                      // new way to create a array from stirng or obejct or anything else
// console.log(Array.from({name:"Hitesh"}));               // intersting beacuse it will give empty  array



let score1= 100
let score2= 200
let score3= 300

//  console.log(Array.of(score1,score2,score3));               // it is used to create a array of defined variables