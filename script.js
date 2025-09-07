// DATA
let products = [
  {id:1,name:"สินค้า A",price:100,img:"https://via.placeholder.com/200x120/ff4d4d/fff"},
  {id:2,name:"สินค้า B",price:200,img:"https://via.placeholder.com/200x120/4d79ff/fff"},
];
let cart = [];
let wallet = 0;

// RENDER PRODUCTS
function renderProducts(){
  const grid = document.getElementById('product-grid');
  grid.innerHTML="";
  products.forEach(p=>{
    const card = document.createElement('div');
    card.className="product-card";
    card.innerHTML=`<img src="${p.img}" alt="${p.name}"><h3>${p.name}</h3><p>${p.price} บาท</p><button onclick="addToCart(${p.id})">เพิ่มลงตะกร้า</button>`;
    grid.appendChild(card);
  });
}

// CART
function addToCart(id){
  const product = products.find(p=>p.id===id);
  cart.push(product);
  updateCart();
}
function updateCart(){
  const list = document.getElementById('cart-list');
  list.innerHTML="";
  let total=0;
  cart.forEach(p=>{
    const li=document.createElement('li');
    li.textContent=`${p.name} - ${p.price} บาท`;
    list.appendChild(li);
    total+=p.price;
  });
  document.getElementById('cart-total').textContent=total;
}
function checkout(){
  const total = cart.reduce((a,b)=>a+b.price,0);
  if(wallet<total){alert("ยอดเงินไม่พอ"); return;}
  wallet-=total; cart=[];
  updateCart();
  document.getElementById('wallet-balance').textContent=wallet;
  alert("ชำระเงินสำเร็จ (Simulation)");
}

// WALLET TOPUP
function topUp(){
  const amt = parseInt(document.getElementById('topup-amount').value);
  const method = document.getElementById('topup-method').value;
  if(!amt||amt<=0){alert("กรุณาใส่จำนวนเงิน");return;}
  console.log(`เติมเงิน ${amt} ผ่าน ${method} (API placeholder)`);
  wallet+=amt;
  document.getElementById('wallet-balance').textContent=wallet;
  document.getElementById('topup-amount').value="";
  alert(`เติมเงิน ${amt} บาท ผ่าน ${method}`);
}

// NAVIGATION
function showPage(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(page).classList.add('active');
}

// LOGIN/SIGNUP MODAL
function showLogin(){document.getElementById('login-modal').style.display='flex';}
function closeLogin(){document.getElementById('login-modal').style.display='none';}
function showSignup(){closeLogin();document.getElementById('signup-modal').style.display='flex';}
function closeSignup(){document.getElementById('signup-modal').style.display='none';}

// FORM SUBMIT SIMULATION
document.getElementById('login-form').addEventListener('submit', e=>{
  e.preventDefault();
  alert("เข้าสู่ระบบสำเร็จ (Simulation)");
  closeLogin();
});
document.getElementById('signup-form').addEventListener('submit', e=>{
  e.preventDefault();
  alert("สมัครสมาชิกสำเร็จ (Simulation)");
  closeSignup();
});

// INIT
renderProducts();
