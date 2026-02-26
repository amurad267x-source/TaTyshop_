function requireAuth(){
 if(!localStorage.getItem("session")){
   location="/login.html"
 }
}

function logout(){
 localStorage.removeItem("session")
 location="/"
}

if(location.pathname.includes("catalog") || 
   location.pathname.includes("cart") ||
   location.pathname.includes("checkout") ||
   location.pathname.includes("profile") ||
   location.pathname.includes("admin")){
 requireAuth()
}

function getCart(){
 return JSON.parse(localStorage.getItem("cart")||"[]")
}

function saveCart(c){
 localStorage.setItem("cart",JSON.stringify(c))
}