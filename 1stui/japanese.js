const image = document.createElement("img");
// image.src = "https://cdn1.matadornetwork.com/blogs/1/2011/05/japan-560x420.jpg";
const section = document.createElement("section");
document.body.append(section);
section.classList = "banner"
section.style.backgroundImage = "url(https://images.arla.com/recordid/5B69F418-AA85-46EC-AC056647D877014E/picture.jpg?width=1200&height=630&mode=crop&format=jpg)"
const navlinks = document.querySelector(".nav-links");

const header = document.createElement("div");
header.classList.add("header")
header.innerHTML = `
<h3 class = "h3" > Savor the Flavors </h3> 
<h2 class = "h2" > Experience Culinary Excellence <br> 
Food Experience </h2>
<p class = "p" >Contrary to popular belief, lorem lpsum is not simpy random text. 
            it has roots in a piece of classical latin <br> iterature from 45BC , 
            making it over 2000 years old. Richard McClintock  </p>`
section.append(navlinks,header);

const sushiItems = [
    { id: 101, name: "Salmon Nigiri", price: 400, img: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=500" },
    { id: 102, name: "Spicy Tuna Roll", price: 1200, img: "https://int.japanesetaste.com/cdn/shop/articles/how-to-make-makizushi-sushi-rolls-japanese-taste_09423a89-43c3-4c23-bcc9-857db5f85236.webp?v=1763449768&width=5760" },
    { id: 103, name: "Dragon Roll", price: 1500, img: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=500" },
    { id: 104, name: "Miso Soup", price: 250, img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" }
];
const cards = document.createElement("div");
cards.className = "sushiCards"
sushiItems.forEach(sushiItem =>{
const card =  document.createElement("div");
card.className = "sushiCard";
card.classList.add("sushiCard");
    card.innerHTML= `
    <img src = ${sushiItem.img} >
    <p> Contrary to popular belief, <br> lorem lpsum is not simpy random text   </p>
    <h4> ${sushiItem.name} : ${sushiItem.price} </h4>
     <button class = "shop-btn" > Buy </button>
    `
    cards.append(card);

    
});
document.body.append(cards);

// japanese foods 
 const nav_links = document.querySelectorAll(".nav-btn");
 const searchBar = document.querySelector(".searchBar");
