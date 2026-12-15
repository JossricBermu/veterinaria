// Componentes compartidos: navegación, modal de acceso y pie de página.
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.innerHTML = `
  <nav class="navbar navbar-expand-lg sticky-top"><div class="container">
    <a class="navbar-brand" href="index.html"><span class="brand-paw"><i class="bi bi-paw-fill"></i></span>Huellitas</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Abrir menú"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
      <li class="nav-item"><a class="nav-link" href="index.html">Inicio</a></li>
      <li class="nav-item"><a class="nav-link" href="nosotros.html">Sobre nosotros</a></li>
      <li class="nav-item"><a class="nav-link" href="productos.html">Servicios</a></li>
      <li class="nav-item"><a class="nav-link" href="contacto.html">Contáctanos</a></li>
      <li class="nav-item"><a class="nav-link" href="https://www.worldanimalprotection.org/" target="_blank" rel="noopener">Sitios de interés</a></li>
      <li class="nav-item ms-lg-2"><button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#loginModal"><i class="bi bi-person-circle me-1"></i> Iniciar sesión</button></li>
    </ul></div></div></nav>
  <div class="modal fade" id="loginModal" tabindex="-1" aria-labelledby="loginTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered"><div class="modal-content">
    <div class="modal-header"><div><span class="eyebrow mb-1">Área de usuarios</span><h2 class="modal-title fs-4" id="loginTitle">Bienvenido de nuevo</h2></div><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>
    <div class="modal-body p-4"><form id="loginForm"><div class="mb-3"><label class="form-label" for="loginUser">Usuario</label><input class="form-control" id="loginUser" required></div><div class="mb-3"><label class="form-label" for="loginPass">Contraseña</label><input class="form-control" id="loginPass" type="password" required></div><button class="btn btn-primary w-100" type="submit">Ingresar</button><p id="loginFeedback" class="small mt-3 mb-0" aria-live="polite"></p></form><div class="text-center mt-3 small">¿No tienes cuenta? <a href="registro.html">Regístrate aquí</a></div><p class="text-secondary small mt-3 mb-0">Demo académica: crea una cuenta desde Registro para probar el acceso.</p></div>
  </div></div></div>`;
  const footer = document.getElementById('footer');
  if (footer) footer.innerHTML = `<footer class="site-footer"><div class="container"><div class="row g-4"><div class="col-md-6"><div class="footer-brand"><i class="bi bi-paw-fill me-2"></i>Huellitas</div><p class="mt-2 mb-0">Cuidamos con amor, protegemos con experiencia.</p></div><div class="col-md-3"><h3 class="h6 text-white">Explora</h3><p class="mb-1"><a href="nosotros.html">Sobre nosotros</a></p><p class="mb-1"><a href="productos.html">Servicios</a></p><p class="mb-1"><a href="contacto.html">Contáctanos</a></p></div><div class="col-md-3"><h3 class="h6 text-white">Síguenos</h3><a class="me-3" href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/" target="_blank" rel="noopener">Facebook</a></div></div><hr class="border-light opacity-25 mt-4"><p class="small mb-0 text-center">© ${new Date().getFullYear()} Huellitas Clínica Veterinaria. Proyecto académico.</p></div></footer>`;

  // Resalta el enlace de la página actual.
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar .nav-link[href]').forEach(link => {
    if (link.getAttribute('href') === current) link.classList.add('active');
  });

  // Registro demostrativo: datos guardados únicamente en el navegador.
  const registerForm = document.getElementById('registerForm');
  if (registerForm) registerForm.addEventListener('submit', event => {
    event.preventDefault();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    const feedback = document.getElementById('registerFeedback');
    document.getElementById('regConfirm').setCustomValidity(password === confirm ? '' : 'Las contraseñas no coinciden');
    if (!registerForm.checkValidity()) { registerForm.classList.add('was-validated'); feedback.textContent = 'Revisa los campos marcados.'; feedback.className = 'small mt-3 text-danger'; return; }
    const users = JSON.parse(localStorage.getItem('huellitasUsers') || '[]');
    const username = document.getElementById('regUsuario').value.trim();
    if (users.some(user => user.username === username)) { feedback.textContent = 'Ese usuario ya está registrado.'; feedback.className = 'small mt-3 text-danger'; return; }
    users.push({name:document.getElementById('regNombre').value.trim(), document:document.getElementById('regDocumento').value.trim(), email:document.getElementById('regCorreo').value.trim(), username, password});
    localStorage.setItem('huellitasUsers', JSON.stringify(users));
    feedback.textContent = '¡Registro exitoso! Ya puedes iniciar sesión.';
    feedback.className = 'small mt-3 text-success';
    registerForm.reset(); registerForm.classList.remove('was-validated');
  });

  // Inicio de sesión de demostración y tabla de usuarios registrados.
  const loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.addEventListener('submit', event => {
    event.preventDefault();
    const username = document.getElementById('loginUser').value.trim();
    const password = document.getElementById('loginPass').value;
    const users = JSON.parse(localStorage.getItem('huellitasUsers') || '[]');
    const found = users.find(user => user.username === username && user.password === password);
    const feedback = document.getElementById('loginFeedback');
    if (!found) { feedback.textContent = 'Usuario o contraseña incorrectos. Si aún no tienes cuenta, regístrate.'; feedback.className = 'small mt-3 text-danger'; return; }
    sessionStorage.setItem('huellitasSession', found.username);
    bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
    renderUserTable(users);
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.checkValidity()) { contactForm.classList.add('was-validated'); return; }
    document.getElementById('contactFeedback').textContent = '¡Gracias! Tu mensaje fue validado en esta demostración. Para recibir mensajes reales debes conectar un backend o servicio de formularios.';
    document.getElementById('contactFeedback').className = 'small mt-3 text-success';
    contactForm.reset(); contactForm.classList.remove('was-validated');
  });
});

function renderUserTable(users) {
  let area = document.getElementById('userTableArea');
  if (!area) {
    area = document.createElement('section');
    area.id = 'userTableArea'; area.className = 'section-padding';
    document.body.insertBefore(area, document.getElementById('footer'));
  }
  area.innerHTML = `<div class="container"><div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4"><div><span class="eyebrow">Acceso autorizado</span><h2 class="mb-0">Listado de usuarios</h2></div><a class="btn btn-primary" href="registro.html"><i class="bi bi-person-plus me-1"></i> Registrar usuario</a></div>
  <div class="table-responsive"><table class="table table-hover align-middle"><thead><tr><th>Nombre completo</th><th>Documento</th><th>Correo electrónico</th><th>Usuario</th></tr></thead><tbody>${users.map(u => `<tr><td>${escapeHTML(u.name)}</td><td>${escapeHTML(u.document)}</td><td>${escapeHTML(u.email)}</td><td>${escapeHTML(u.username)}</td></tr>`).join('')}</tbody></table></div><p class="small text-secondary">Este listado muestra las cuentas registradas en este navegador. Reemplaza las columnas y los registros por el listado asignado por tu instructor.</p><button class="btn btn-outline-secondary btn-sm" onclick="sessionStorage.removeItem('huellitasSession');document.getElementById('userTableArea').remove()">Cerrar sesión</button></div>`;
  area.scrollIntoView({behavior:'smooth'});
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}