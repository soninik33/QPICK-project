const productsData = [
 {id:1,name:"iPhone 17",price:8500000,cat:"phones",img:"https://iphoriya.ru/wp-content/uploads/iphone-17-pro-silver.webp"},
 {id:2,name:"iPhone 16",price:8500000,cat:"phones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ6Ok4XjJcyKMkQW3gemOofUHVu4FpT22ewA&s"},
 {id:3,name:"iPhone 15",price:8500000,cat:"phones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTU2aq20xWXTkZBzTAoKH7JmfGGAifa30uTQ&s"},
 {id:4,name:"iPhone 11",price:8500000,cat:"phones",img:"https://olcha.uz/image/700x700/products/2020-05-25/apple-iphone-11-256gb-purple-13599-0.jpeg"},
 {id:5,name:"iPhone 12",price:9800000,cat:"phones",img:"https://tezz.uz/uploads/images/product/594/215674.jpg"},
 {id:6,name:"iPhone 13",price:11000000,cat:"phones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROdAm5CXPKbiv8_4GgR6js5C2KXdRxlXaG6w&s"},
 {id:7,name:"iPhone 14",price:12500000,cat:"phones",img:"https://ipmobile.am/wp-content/uploads/2023/06/iphone_14_stright_1.jpg"},
 {id:8,name:"Samsung S22",price:9600000,cat:"phones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuEcKChwFH3XGfZJhI8yz2hj3E8bG4_NvAOg&s"},
 {id:9,name:"Samsung S23",price:11200000,cat:"phones",img:"https://olcha.uz/image/700x700/products/cdn_1/supplier/stores/1/2024-05-28/2CgX4Q2TN1L6vUk2pJ35NNlXAb3cmusxOkYljXDUhZiquRnn5iqKVHvCOVs5.JPG"},
 {id:10,name:"Xiaomi 13",price:7200000,cat:"phones",img:"https://minapi.beemarket.uz/prod-media/productImages/1718167955SO77kNVwG3a7.webp"},
 {id:11,name:"Redmi Note 12",price:4200000,cat:"phones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyzrGVnIr2JOjQjJ3apkN4ZrUg2GT8cz2ATQ&s"},


 {id:12,name:"Galaxy Buds+",price:1800000,cat:"headphones",img:"https://images.mobilefun.co.uk/graphics/450pixelp/80623.jpg"},
 {id:13,name:"Huawei FreeBuds Pro",price:1800000,cat:"headphones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVEgSmDAk2Od0F8Wl0Phwpc4yN-nqzumeLuw&s"},
 {id:14,name:"Galaxy Buds Live",price:1800000,cat:"headphones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTglLnMnQzRwy2W2Ib49bhyUY0TL9x2QBgNEQ&s"},
 {id:15,name:"Galaxy Buds 2 Pro",price:1800000,cat:"headphones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS3Mrz4zzPxsoMT0eR5otAXZcMc8_7mj5VeQ&s"},
 {id:16,name:"AirPods 3",price:1800000,cat:"headphones",img:"https://p.turbosquid.com/ts-thumb/sP/n3pO91/Hf/appleairpods3withcasec4dmodel001/jpg/1640629557/600x600/fit_q87/d0242253faa89ee3235075cedc429fdc9cf3364a/appleairpods3withcasec4dmodel001.jpg"},
 {id:17,name:"AirPods Pro 2",price:1800000,cat:"headphones",img:"https://ispace.am/blog/wp-content/uploads/2024/11/2.jpg"},
 {id:18,name:"AirPods 2",price:1800000,cat:"headphones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-0Tn46skL37e8Je7DTYSnbMX0iu5qFZD2cA&s"},
 {id:19,name:"AirPods Pro",price:2600000,cat:"headphones",img:"https://images.musicstore.de/images/0960/apple-airpods-pro-inkl-kabelloses-ladecase_1_PCM0016247-000.jpg"},
 {id:20,name:"Sony WH-1000XM4",price:4200000,cat:"headphones",img:"https://portativ.ua/media/cache/images/1/image/750x700/602f0fa2c1f0d1ba5e241f914e856ff9/catalog/product/w/baaf8c472fe4361e9ce0a12ef8b3bc61.jpg"},
 {id:21,name:"JBL Tune 510BT",price:1200000,cat:"headphones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF_Hj0ieV_tDPidSQqW3RksaleQ1Ei3UADhA&s"},
 {id:22,name:"Samsung Buds 2",price:2200000,cat:"headphones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgzi1YT1YQw8w_Ooz0IPluEjUvfVas6VUMSA&s"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let favs = JSON.parse(localStorage.getItem("favs")) || [];

const productsEl = document.getElementById("products");
const filter = document.getElementById("filter");

const format = p => p.toLocaleString("ru-RU") + " so'm";

function renderProducts(){
 productsEl.innerHTML="";
 productsData.forEach(p=>{
  if(filter.value==="all"||p.cat===filter.value){
   productsEl.innerHTML+=`
   <div class="card">
    <i class="fa-solid fa-heart heart ${favs.includes(p.id)?"active":""}" onclick="toggleFav(${p.id},this)"></i>
    <img src="${p.img}">
    <h4>${p.name}</h4>
    <div class="price">${format(p.price)}</div>
    <button onclick="addToCart(${p.id})">Korzinaga qo'shish</button>
   </div>`;
  }
 });
}

function toggleFav(id,el){
 if(favs.includes(id)){
  favs=favs.filter(f=>f!==id);
  el.classList.remove("active");
 }else{
  favs.push(id);
  el.classList.add("active");
 }
 localStorage.setItem("favs",JSON.stringify(favs));
}

function openFavs(){
 const box=document.getElementById("favList");
 box.innerHTML="";
 favs.forEach(id=>{
  const p=productsData.find(x=>x.id===id);
  if(p){
   box.innerHTML+=`
   <div class="card">
    <img src="${p.img}">
    <h4>${p.name}</h4>
    <div class="price">${format(p.price)}</div>
   </div>`;
  }
 });
 productsEl.style.display="none";
 document.getElementById("favoritesPage").style.display="block";
}

function openCart(){
 const list=document.getElementById("cartList");
 list.innerHTML="";
 cart.forEach((c,i)=>{
  list.innerHTML+=`
  <div class="cart-item">
   <div>${c.name} — ${format(c.price)}</div>
   <button onclick="removeFromCart(${i})">❌</button>
  </div>`;
 });
 productsEl.style.display="none";
 document.getElementById("cartPage").style.display="block";
}

function addToCart(id){
 cart.push(productsData.find(p=>p.id===id));
 localStorage.setItem("cart",JSON.stringify(cart));
 alert("Korzinaga qo'shildi");
}

function removeFromCart(index){
 cart.splice(index,1);
 localStorage.setItem("cart",JSON.stringify(cart));
 openCart();
}

function home(){
 document.getElementById("favoritesPage").style.display="none";
 document.getElementById("cartPage").style.display="none";
 productsEl.style.display="grid";
}

filter.onchange=renderProducts;
renderProducts();