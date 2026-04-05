const mynumbers =[1,2,3,4,5,6,7,8,9,10]

// const newnums=mynumbers.map((num)=> num+10)
//console.log(newnums);                           // map function autmatically return functions or u can use scope but use return also


// chaining :- this is the method where you can use mutliple functions together like .mpa().map().filter()

const newnums=mynumbers
                .map( (num) => num*10 )
                .map( (num) => num+1 )
                .filter( (num) => num >= 40 ) 
console.log(newnums);

