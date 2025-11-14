function entrar() {
  const nombre = document.getElementById("input-nombre").value.trim();
  const apellido = document.getElementById("input-apellido").value.trim();

  if (!nombre || !apellido) {
    alert("Por favor ingresa tu nombre y apellido");
    return;
  }

  localStorage.setItem("usuario", nombre + " " + apellido);

  // Ir a la app
  window.location.href = "../index.html";
}
