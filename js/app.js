// Inicio de sesión
document.getElementById("login-form").addEventListener("submit", function(e){
  e.preventDefault();
  const usuario = document.getElementById("usuario").value;
  const password = document.getElementById("password").value;

  if(usuario === "raul" && password === "1234"){ 
    document.getElementById("login-section").style.display = "none";
    document.getElementById("navbar").style.display = "block";
    mostrarModulo("registro");
  } else {
    alert("Usuario o contraseña incorrectos");
  }
});

function cerrarSesion(){
  document.getElementById("navbar").style.display = "none";
  document.getElementById("login-section").style.display = "flex";
  document.querySelectorAll(".modulo").forEach(m => m.style.display = "none");
}

function mostrarModulo(id){
  document.querySelectorAll(".modulo").forEach(m => m.style.display = "none");
  document.getElementById(id).style.display = "block";
  if(id === "carrito") mostrarCatalogo(); // fuerza render del catálogo
}

// Carro de compras
const catalogo = [
  {nombre:"Baño Deluxe", precio:20, imagen:"imagenes/baño.jpg"},
  {nombre:"Cortador de Pelo", precio:15, imagen:"imagenes/cortador de pelo.jpg"},
  {nombre:"Comida Premium", precio:10, imagen:"imagenes/comida.jpg"},
  {nombre:"Juguete Pelota", precio:5, imagen:"imagenes/pelota.jpg"},
  {nombre:"Collar Elegante", precio:12, imagen:"imagenes/collar.jpg"}
];

let carrito = [];

function mostrarCatalogo(){
  const div = document.getElementById("catalogo");
  div.innerHTML = "";
  catalogo.forEach((item, index) => {
    const prod = document.createElement("div");
    prod.className = "producto";
    prod.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}">
      <h4>${item.nombre}</h4>
      <p>$${item.precio}</p>
      <button onclick="agregarCarrito(${index})">Comprar</button>
    `;
    div.appendChild(prod);
  });
}

function agregarCarrito(index){
  carrito.push(catalogo[index]);
  actualizarCarrito();
}

function actualizarCarrito(){
  const lista = document.getElementById("lista-carrito");
  lista.innerHTML = "";
  let total = 0;

  carrito.forEach((item, i) => {
    total += item.precio;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.nombre} - $${item.precio} 
      <button onclick="eliminarCarrito(${i})" style="margin-left:10px;">Eliminar</button>
    `;
    lista.appendChild(li);
  });

  document.getElementById("total").innerText = `Total: $${total}`;
}

function eliminarCarrito(index){
  carrito.splice(index, 1);
  actualizarCarrito();
}

// Agenda 
document.getElementById("form-agenda").addEventListener("submit", function(e){
  e.preventDefault();
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;
  const mascota = document.getElementById("mascota").value;
  const servicio = document.getElementById("servicio").value;

  const li = document.createElement("li");
  li.textContent = `${fecha} ${hora} - ${mascota} (${servicio})`;
  document.getElementById("lista-agenda").appendChild(li);

  this.reset();
});

// Registro
document.getElementById("form-dueno").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Dueño registrado correctamente");
  this.reset();
});

document.getElementById("form-mascota").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Mascota registrada correctamente");
  this.reset();
});
