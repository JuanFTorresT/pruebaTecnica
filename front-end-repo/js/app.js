const API = "http://localhost:8080/api/users";



async function cargarUsuarios() {
  const res = await fetch(API);
  const data = await res.json();
  const tbody = document.getElementById("tablaUsuarios");
  tbody.innerHTML = "";
  data.forEach(u => {
    tbody.innerHTML += `
      <tr>
        <td>${u.id}</td>
        <td>${u.username}</td>
        <td>${u.email}</td>
        <td>${u.voucher ?? ""}</td>
        <td>
          <button class="boton-voucher" onclick="asignarVoucher(${u.id})">Asignar Voucher</button>
          <button class="boton-eliminar" onclick="eliminarUsuario(${u.id})">Eliminar</button>
        </td>
      </tr>`;
  });
}

async function asignarVoucher(id) {
  await fetch(`${API}/${id}/assign-voucher`, { method: "POST" });
  cargarUsuarios();
}

async function eliminarUsuario(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  cargarUsuarios();
}

//En esta funcion debería recibir la contraseña encriptada y desencriptarla para comparala con la ingresada.
async function login() {
  const res = await fetch(API);
  const data = await res.json();
  const idIngresado = document.getElementById("username").value;
  const contrasenaingresada = document.getElementById("password").value;
  let permitido =false;
  data.forEach(u => {
    if (idIngresado === u.username &&  contrasenaingresada === u.password) {
      permitido = true;
    }
  });
  console.log(permitido);
  if (permitido==true) {
    localStorage.setItem("token", "demo-token");
    window.location.href = "index.html";
  }else{
    alert("El usuario o la contraseña son incorrectos");
  }
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}
