function sendOrder(){

let name=document.getElementById("name").value;
let product=document.getElementById("product").value;

let message=
"Hello KOBA Smart Furniture%0A"+
"Name: "+name+"%0A"+
"Product: "+product;

window.open(
"https://wa.me/255659881185?text="+message,
"_blank"
);

}