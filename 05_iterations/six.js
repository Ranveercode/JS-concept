// const coding=["js","ruby","java","python","cpp"]

// const value=coding.forEach((item)=>{
//     console.log(item);
//     return item                             // foreach will not going to return any value
// })
// console.log(value);


const mynums=[1,2,3,4,5,6,7,8,9,10]

// const newnums= mynums.filter((nums)=>nums>4)
// console.log(newnums);


// const newnums= mynums.filter((nums)=>{
//     return nums>4                               // return should be there beacuse impicit function use . we have used curlly braces (scope)
// })
// console.log(newnums);

// const newnums=[]
// mynums.forEach((num)=>{
//     if (num>4){
//         newnums.push(num)
//     }
// })
// console.log(newnums);


const books=[
    {title:'book one ' , genre: 'fiction', publish:1981, edition:2004},
    {title:'book two ' , genre: 'non- fiction', publish:1992, edition:2008},
    {title:'book three ' , genre: 'history', publish:1999, edition:2007},
    {title:'book four ' , genre: 'non- fiction', publish:1989, edition:2010},
    {title:'book five ' , genre: 'science', publish:2009, edition:2014},
    {title:'book six ' , genre: 'fiction', publish:1987, edition:2010},
    {title:'book seven ' , genre: 'history', publish:1986, edition:1996},
    {title:'book eight ' , genre: 'science ', publish:2011, edition:2016},
    {title:'book nine ' , genre: 'non-fiction', publish:1981, edition:1989}
]

let userboooks=books.filter((bk)=>bk.genre==='history')
//console.log(userboooks);

userboooks=books.filter((bk)=>{ 
    return bk.publish>1995 && bk.genre==="history"                 // if you are using braces{} inside call back then must use return keyword
})            
console.log(userboooks);
