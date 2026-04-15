const users = [
    { name: "rohit Sharma", pic: "https://media.gettyimages.com/id/2155145085/photo/india-portraits-icc-mens-t20-cricket-world-cup-west-indies-usa-2024.jpg?s=1024x1024&w=gi&k=20&c=YmoGfJqUu3ePs4r-UzIF7qowo_AZ8tJkFpzBzUcQvHE=", bio: "opener of the team and he is being called as hitman" },
    { name: "rahul", pic: "https://media.gettyimages.com/id/2241622895/photo/india-odi-international-headshot-session.jpg?s=2048x2048&w=gi&k=20&c=DNSxIlpQDHNUsec4aOLgAhuW7c9_sYemZ5wU4n4IruA=", bio: "nonstriker player and skillful batsman in indian team" },
    { name: "virat Kohli", pic: "https://media.gettyimages.com/id/2241622275/photo/india-odi-international-headshot-session.jpg?s=612x612&w=gi&k=20&c=hGkxfUBEx3zigdmk9-NESnH73em0SpxHmhyXv6DF_RY=", bio: "best batsman in the world known as king kohli" },
    { name: "suryakumar yadav", pic: "https://media.gettyimages.com/id/2155145075/photo/india-portraits-icc-mens-t20-cricket-world-cup-west-indies-usa-2024.jpg?s=2048x2048&w=gi&k=20&c=XGU2rJAhPiOo_ZDfqHw2ljFG9m5etakwqh0DBnVYLLU=", bio: "mr 360 and finisher of the team" },
    { name: "hardik pandya", pic: "https://media.gettyimages.com/id/2155144794/photo/india-portraits-icc-mens-t20-cricket-world-cup-west-indies-usa-2024.jpg?s=612x612&w=gi&k=20&c=LQcDDEVsRTATyuf0inDPxXQC_k0fG6SJgKggQOvtano=", bio: "no1 allrounder known as kung fu hardik" },
    { name: "jasprit bumrah", pic: "https://media.gettyimages.com/id/2155145075/photo/india-portraits-icc-mens-t20-cricket-world-cup-west-indies-usa-2024.jpg?s=2048x2048&w=gi&k=20&c=XGU2rJAhPiOo_ZDfqHw2ljFG9m5etakwqh0DBnVYLLU=", bio: "no1 bowler and spearhead of the team" },
    { name: "arsheedp singh", pic: "https://media.gettyimages.com/id/2155145712/photo/india-portraits-icc-mens-t20-cricket-world-cup-west-indies-usa-2024.jpg?s=612x612&w=gi&k=20&c=eDcae9bg1YLcgnWcQsBgO-Gs2Dq2zEIJDEiItu638vY=", bio: "left arm pacer and future star" }
];

const cardsContainer = document.querySelector(".cards");
const inp = document.querySelector(".inp");
const nouser = document.createElement("p");
    nouser.className = "nouser";
    nouser.textContent = "No user found";

cardsContainer.parentNode.appendChild(nouser);

function createCard(user) {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = user.pic;
    img.className = "bg-img";

    const blurLayer = document.createElement("div");
    blurLayer.className = "blurred-layer";
    blurLayer.style.backgroundImage = `url(${user.pic})`;

    const content = document.createElement("div");
    content.className = "content";

    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const para = document.createElement("p");
    para.textContent = user.bio;

    

    content.append(heading, para);
    card.append(img, blurLayer, content);

    return card;
}

function showUsers(arr) {
    cardsContainer.innerHTML = ""; // clear once

    const fragment = document.createDocumentFragment(); // 🔥 performance boost

    arr.forEach(user => {
        fragment.appendChild(createCard(user));
    });

    cardsContainer.appendChild(fragment);
}

// Initial render
showUsers(users);

// 🔍 Search (optimized + case insensitive)
inp.addEventListener("input", () => {
    const value = inp.value.toLowerCase().trim();

    const filtered = users.filter(user =>
        user.name.toLowerCase().startsWith(value)
    );
    if(filtered.length === 0) {
        cardsContainer.innerHTML = "";
        nouser.style.display = "block";
    }
    else{
        nouser.style.display = "none";
        showUsers(filtered);
    }

   
});