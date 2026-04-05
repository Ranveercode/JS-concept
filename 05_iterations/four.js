// for in

const myobj={
    js: 'javascript',
    cpp: 'C++',
    rb: 'ruby',
    swift: 'swift by apple '
}

for (const key in myobj) {
    //console.log(key);
    //console.log(myobj[key]);
    //console.log(`${key} shortcut is for ${myobj[key]}`);
} 

const programming=["js","rb","py","java","cpp"]

for (const key in programming) {
   //console.log(key);
   //console.log(programming[key]);
}

const map=new Map()
map.set("IN", "India")
map.set("USA", "United states of america")
map.set("fr", "france")

for (const key in map) {
    console.log(key);
    
    
}