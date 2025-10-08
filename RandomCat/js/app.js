const button = document.querySelector(".btn");
const image = document.querySelector(".img");
const url = "https://random.cat/meow";

async function fetchHandler() {
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        image.src = data.file
    } catch(error) {
        console.log(error);
    }
}

button.addEventListener("click", () => {
    let isLoaded = image.complete

    if (isLoaded) {
        fetchHandler();
    }
});

fetch('url')
.then(response => response.json())
.then(user => fetch(`url2/${user.id}`))
.then(response => response.json())
.then(userInfo => {
    let img = document.createElement('img');
    img.src = userInfo.avatar_url;
    img.className = "promise-avat-exaple";
    document.body.append(img);
})