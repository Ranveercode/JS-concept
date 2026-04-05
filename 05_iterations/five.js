const coding=["js", "ruby","java", "python", "cpp"]

// coding.forEach(function (item){     // no fucntion name is required 
//     console.log(item);
    
// })

// coding.forEach((item)=>{
//     console.log(item);          //  using arrow fucntion
    
// })

coding.forEach((item,index,arr)=>{
    //console.log(item,index,arr); 
}) 

const mycoding=[
    {
        languagename:"javascript",
        languagefilename:"js"
    },
    {
        languagename:"java",
        languagefilename:"java"
    },
    {
        languagename:"python",
        languagefilename:"py "
    }
]

mycoding.forEach( (item )=> {
    console.log(item.languagename);
    
})