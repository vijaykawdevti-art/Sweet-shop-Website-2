let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = [];

// LOGIN
function login(){
let u=document.getElementById("user").value;
let p=document.getElementById("pass").value;

if(u==="admin" && p==="1234"){
document.getElementById("login").classList.add("hidden");
document.getElementById("admin").classList.remove("hidden");
showAdmin();
}else{
alert("Wrong login");
}
}

function logout(){
location.reload();
}

// ADMIN
function addProduct(){
let name=document.getElementById("pname").value;
let price=document.getElementById("pprice").value;

products.push({name,price});
localStorage.setItem("products",JSON.stringify(products));

showAdmin();
}

function showAdmin(){
let html="";
products.forEach((p,i)=>{
html+=`
<div class="card">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick="deleteProduct(${i})">Delete</button>
</div>`;
});
document.getElementById("adminProducts").innerHTML=html;
}

function deleteProduct(i){
products.splice(i,1);
localStorage.setItem("products",JSON.stringify(products));
showAdmin();
}

// CUSTOMER
function showCustomer(){
document.getElementById("login").classList.add("hidden");
document.getElementById("customer").classList.remove("hidden");
showProducts();
}

function backLogin(){
location.reload();
}

function showProducts(){
let html="";
products.forEach((p,i)=>{
html+=`
<div class="card">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick="addCart(${i})">Add</button>
</div>`;
});
document.getElementById("products").innerHTML=html;
}

function book(i){
cart.push(products[i]);
alert("Added");
}

// BOOKING + BILL + WHATSAPP
function book(){
let name=document.getElementById("cname").value;
let phone=document.getElementById("cphone").value;
let date=document.getElementById("date").value;
let time=document.getElementById("time").value;

let passcode=Math.floor(1000+Math.random()*9000);

let total=0;
cart.forEach(c=> total+=parseInt(c.price));

let items=cart.map(c=>c.name).join(", ");

document.getElementById("bill").innerHTML=
"Booking Success ✅<br>"+
"Items: "+items+"<br>"+
"Total: ₹"+total+"<br>"+
"Pickup: "+date+" "+time+"<br>"+
"Passcode: "+passcode;

// WHATSAPP
let number="919407882977"; // owner number

let msg=`New Order%0AName:${name}%0APhone:${phone}%0AItems:${items}%0ATotal:₹${total}%0APickup:${date} ${time}%0APasscode:${passcode}`;

window.open(`https://wa.me/${number}?text=${msg}`);
}
