// ===============================
// Smooth Scroll
// ===============================
function scrollPage(id){
document.getElementById(id).scrollIntoView({
behavior:"smooth"
});
}
// ===============================
// Product Data
// ===============================
let products=[
{
name:"Laptop",
category:"Electronics",
price:55000,
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
},
{
name:"Smart Phone",
category:"Electronics",
price:28000,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
},
{
name:"Headphones",
category:"Accessories",
price:2500,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
},
{
name:"Keyboard",
category:"Accessories",
price:1800,
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400"
},
{
name:"Mouse",
category:"Accessories",
price:900,
image:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400"
},
{
name:"Tablet",
category:"Electronics",
price:18000,
image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400"
}
];
// ===============================
// Display Products
// ===============================
function displayProducts(){
let search=document.getElementById("search").value.toLowerCase();
let filter=document.getElementById("filter").value;
let sort=document.getElementById("sort").value;
let filtered=[...products];
filtered=filtered.filter(product=>product.name.toLowerCase().includes(search));
if(filter!="All"){
filtered=filtered.filter(product=>product.category===filter);
}
if(sort=="low"){
filtered.sort((a,b)=>a.price-b.price);
}
if(sort=="high"){
filtered.sort((a,b)=>b.price-a.price);
}
let html="";
filtered.forEach(product=>{
html+=`
<div class="product">
<img src="${product.image}">
<h3>${product.name}</h3>
<p><b>Category:</b> ${product.category}</p>
<p><b>Price:</b> ₹${product.price}</p>
<button onclick="addCart('${product.name}')">Add To Cart</button>
</div>
`;
});
document.getElementById("productList").innerHTML=html;
}
// ===============================
// Cart
// ===============================
let cart=[];
function addCart(product){
cart.push(product);
alert(product+" added to cart.");
}
// Load Products
displayProducts();
// ===============================
// Notes App using Local Storage
// ===============================
function addNote(){
let note=document.getElementById("noteInput").value.trim();
if(note==""){
alert("Please enter a note.");
return;
}
let notes=JSON.parse(localStorage.getItem("notes"))||[];
notes.push(note);
localStorage.setItem("notes",JSON.stringify(notes));
document.getElementById("noteInput").value="";
displayNotes();
}
function displayNotes(){
let notes=JSON.parse(localStorage.getItem("notes"))||[];
let html="";
notes.forEach((note,index)=>{
html+=`
<div class="note">
<span>${note}</span>
<div>
<button onclick="editNote(${index})">Edit</button>
<button onclick="deleteNote(${index})">Delete</button>
</div>
</div>
`;
});
document.getElementById("notesList").innerHTML=html;
}
function deleteNote(index){
let notes=JSON.parse(localStorage.getItem("notes"))||[];
notes.splice(index,1);
localStorage.setItem("notes",JSON.stringify(notes));
displayNotes();
}
function editNote(index){
let notes=JSON.parse(localStorage.getItem("notes"))||[];
let updated=prompt("Edit your note",notes[index]);
if(updated!=null&&updated.trim()!=""){
notes[index]=updated;
localStorage.setItem("notes",JSON.stringify(notes));
displayNotes();
}
}
// ===============================
// Contact Form Validation
// ===============================
function submitForm(){
let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let message=document.getElementById("message").value.trim();
let output=document.getElementById("output");
let pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if(name==""||email==""||message==""){
output.style.color="red";
output.innerHTML="⚠ Please fill all the fields.";
return;
}
if(!pattern.test(email)){
output.style.color="red";
output.innerHTML="⚠ Please enter a valid email address.";
return;
}
output.style.color="green";
output.innerHTML=`
<h3>🎉 Thank You, ${name}!</h3>
<p>Your message has been submitted successfully.<br><br>I appreciate your interest in my portfolio.<br><br>📧 I will contact you soon.</p>
`;
document.getElementById("name").value="";
document.getElementById("email").value="";
document.getElementById("message").value="";
}
// Load saved notes
displayNotes();
// ===============================
// Shopping Cart
// ===============================
let total=0;
function addCart(productName){
let product=products.find(p=>p.name===productName);
if(!product)return;
total+=product.price;
alert(product.name+" added to cart!");
updateCart();
}
function updateCart(){
let cartBox=document.getElementById("cart");
if(!cartBox){
cartBox=document.createElement("div");
cartBox.id="cart";
cartBox.style.background="#ffffff";
cartBox.style.margin="30px 10%";
cartBox.style.padding="20px";
cartBox.style.borderRadius="10px";
cartBox.style.boxShadow="0 5px 15px rgba(0,0,0,.15)";
document.body.insertBefore(cartBox,document.querySelector("footer"));
}
cartBox.innerHTML=`
<h2 style="color:#2563eb;">🛒 Shopping Cart</h2>
<p><b>Total Amount :</b> ₹${total}</p>
<button onclick="clearCart()">Clear Cart</button>
`;
}
function clearCart(){
total=0;
updateCart();
alert("Cart Cleared Successfully.");
}
// ===============================
// Page Initialization
// ===============================
window.onload=function(){
displayProducts();
displayNotes();
updateCart();
};
