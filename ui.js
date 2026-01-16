const menuItems = [
    { id: 1, name: "Classic Cheeseburger", price: 850, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
    { id: 2, name: "Crispy Chicken Wrap", price: 650, img: "https://sailorbailey.com/wp-content/uploads/2023/01/Crispy-Chicken-WrapsKey.jpg" },
    { id: 3, name: "Large Golden Fries", price: 350, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500" },
    { id: 4, name: "Teriyaki Burger", price: 900, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500" },
    { id: 5, name: "Spicy Buffalo Wings", price: 750, img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500" },
    { id: 6, name: "Pepperoni Pizza Slice", price: 450, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" },
    { id: 7, name: "Veggie Garden Burger", price: 800, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500" },
    { id: 8, name: "Chocolate Milkshake", price: 500, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500" },
    { id: 9, name: "Iced Green Tea", price: 300, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500" },
    { id: 10, name: "Onion Rings", price: 400, img: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=500" }
];

const cardSection = document.createElement("section");
document.body.append(cardSection);
cardSection.classList.add("card")
menuItems.forEach(menuItem => {
    const card = document.createElement("div");
    card.className="fastFoodCart";
    card.classList.add("fastFoodCart")
     card.style.margin = "5%"
     card.innerHTML = `
     <img src= "${menuItem.img}" style="width:200px; height:150px; object-fit:cover;" >
     <h3> ${menuItem.name} Price : ${menuItem.price}
     `
     const buyBtn = document.createElement("button");
     buyBtn.id= "shop-btn";
     card.append(buyBtn);
      buyBtn.innerText="buy"
   cardSection.append(card);

});














