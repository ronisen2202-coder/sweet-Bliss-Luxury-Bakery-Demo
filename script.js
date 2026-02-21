let cart = [];
let total = 0;

function addToCart(name, sizeId) {

    let select = document.getElementById(sizeId);
    let price = parseInt(select.value);
    let sizeText = select.options[select.selectedIndex].text;

    cart.push({name, price, sizeText});
    total += price;

    updateCart();
}

function removeItem(index){
    total -= cart[index].price;
    cart.splice(index,1);
    updateCart();
}

function updateCart(){

    document.getElementById("cart-count").innerText = cart.length;

    let cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";

    cart.forEach((item,index) => {
        cartItems.innerHTML += `
        <p>
            ${item.name} (${item.sizeText}) - ₹${item.price}
            <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
        </p>`;
    });

    document.getElementById("total").innerText = total;
}

function payNow(){

    if(total === 0){
        alert("Cart is empty!");
        return;
    }

    var options = {
        "key": "YOUR_RAZORPAY_KEY",
        "amount": total * 100,
        "currency": "INR",
        "name": "Sweet Bliss Luxury Bakery",
        "description": "Cake Order Payment",
        "handler": function (response){
            alert("Payment Successful! ID: " + response.razorpay_payment_id);
        }
    };

    var rzp = new Razorpay(options);
    rzp.open();
}

function orderWhatsApp(){

    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("customerPhone").value;
    let address = document.getElementById("customerAddress").value;

    let message = "New Cake Order:%0A";
    message += "Name: " + name + "%0A";
    message += "Phone: " + phone + "%0A";
    message += "Address: " + address + "%0A%0A";

    cart.forEach(item => {
        message += item.name + " (" + item.sizeText + ") - ₹" + item.price + "%0A";
    });

    message += "%0ATotal: ₹" + total;

    window.open("https://wa.me/91YOURNUMBER?text=" + message);
}