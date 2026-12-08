// Datos centralizados del proyecto municipal Conecta Parques
const PARKS_DATA = [
  {
    id: "p1",
    name: "Parque Zonal Huiracocha",
    district: "San Juan de Lurigancho",
    schedule: "06:00 - 20:00",
    youthLimit: "19:00",
    capacityCurrent: 320,
    capacityMax: 500,
    activities: ["Caminata guiada", "Ciclismo recreativo", "Tai Chi adulto mayor", "Fútbol juvenil"],
    youthFriendly: true,
    accessibility: "Rampas completas, señalética grande y bancas cada 50m"
  },
  {
    id: "p2",
    name: "Parque Ecológico Voces por el Clima",
    district: "Santiago de Surco",
    schedule: "07:00 - 18:30",
    youthLimit: "18:00",
    capacityCurrent: 145,
    capacityMax: 300,
    activities: ["Taller de biohuerto", "Observación de aves", "Ciclovía familiar"],
    youthFriendly: true,
    accessibility: "Senderos planos sin escalones y guías presenciales"
  },
  {
    id: "p3",
    name: "Complejo Deportivo y Ciclovía El Olivar",
    district: "San Isidro",
    schedule: "06:00 - 21:00",
    youthLimit: "19:30",
    capacityCurrent: 440,
    capacityMax: 480,
    activities: ["Ruta de ciclovía", "Yoga al aire libre", "Vóley juvenil", "Trote grupal"],
    youthFriendly: true,
    accessibility: "Iluminación reforzada y módulos de auxilio"
  },
  {
    id: "p4",
    name: "Parque Metropolitano Los Anillos",
    district: "Ate",
    schedule: "06:30 - 20:00",
    youthLimit: "18:30",
    capacityCurrent: 190,
    capacityMax: 450,
    activities: ["Gimnasia suave", "Caminata guiada", "Ajedrez comunitario"],
    youthFriendly: false,
    accessibility: "Acceso directo desde paradero principal y baños adaptados"
  }
];

const NEIGHBOR_GROUPS = [
  {
    id: "g1",
    name: "Caminantes Matutinos del Parque",
    park: "Parque Zonal Huiracocha",
    schedule: "Lunes, Miércoles y Viernes - 07:30 AM",
    level: "Paso tranquilo (ideal principiantes)",
    members: 24,
    joined: false
  },
  {
    id: "g2",
    name: "Ciclovía Segura en Grupo",
    park: "Complejo Deportivo El Olivar",
    schedule: "Sábados - 08:30 AM",
    level: "Recreativo familiar",
    members: 18,
    joined: false
  },
  {
    id: "g3",
    name: "Club de Biohuerto y Plantas",
    park: "Parque Ecológico Voces por el Clima",
    schedule: "Martes y Jueves - 09:30 AM",
    level: "Todas las edades",
    members: 15,
    joined: false
  }
];

const NEIGHBOR_PROFILES = [
  { name: "Rosa Mendoza", segment: "Segmento 1 (Vecino)", age: "64 años", favoritePark: "Parque Zonal Huiracocha", status: "Activo" },
  { name: "Carlos Quispe", segment: "Segmento 1 (Vecino)", age: "58 años", favoritePark: "Parque Metropolitano Los Anillos", status: "Activo" },
  { name: "Mateo Vargas", segment: "Segmento 2 (Menor 12-17)", age: "15 años", favoritePark: "Complejo Deportivo El Olivar", status: "Dentro de horario" },
  { name: "Valeria Torres", segment: "Segmento 2 (Menor 12-17)", age: "13 años", favoritePark: "Parque Ecológico Voces por el Clima", status: "Dentro de horario" }
];

// Diccionario de ejemplos básicos para cada botón con asterisco (*)
const HELP_EXAMPLES = {
  login: {
    title: "Ejemplo: Ingresar a la Plataforma",
    steps: [
      "1. Escribe tu nombre en el primer recuadro (por ejemplo: 'Elena').",
      "2. Haz clic en una de las tres tarjetas según tu perfil (Vecino, Menor de edad o Administrador).",
      "3. Si eres menor de edad, escribe tu edad entre 12 y 17. Si eres administrador, escribe MUNI2026.",
      "4. Presiona el botón verde 'Ingresar a la Plataforma'."
    ],
    sample: "Ejemplo práctico: Nombre 'Elena' + Segmento 1 -> Entras directo a ver parques con botones grandes."
  },
  // Segmento 1
  s1_parks: {
    title: "Ejemplo: Revisar Parques (Segmento 1)",
    steps: [
      "1. Presiona el botón 'Revisar Parques'.",
      "2. Aparecerán tarjetas con el nombre de cada parque, su horario y qué actividades tiene.",
      "3. Puedes presionar 'Confirmar asistencia' en el parque que planeas visitar."
    ],
    sample: "Ejemplo práctico: Ves que 'Parque Zonal Huiracocha' abre a las 06:00 y tiene 'Caminata guiada'."
  },
  s1_profile: {
    title: "Ejemplo: Revisar Perfil (Vecinos)",
    steps: [
      "1. Haz clic en 'Revisar Perfil' para consultar los datos públicos de otros vecinos de la comunidad.",
      "2. Podrás ver qué parque frecuentan y conectar en actividades grupales."
    ],
    sample: "Ejemplo práctico: Ves que la vecina 'Rosa Mendoza' asiste al Parque Huiracocha."
  },
  s1_groups: {
    title: "Ejemplo: Buscar Grupos de Vecinos",
    steps: [
      "1. Haz clic en 'Buscar Grupos de Vecinos'.",
      "2. Revisa los grupos disponibles (caminata, biohuerto, ciclovía).",
      "3. Presiona 'Unirme al grupo' para reservar tu lugar."
    ],
    sample: "Ejemplo práctico: Te unes a 'Caminantes Matutinos del Parque' los lunes a las 07:30 AM."
  },
  s1_own_profile: {
    title: "Ejemplo: Ver Propio Perfil",
    steps: [
      "1. Presiona 'Ver Propio Perfil'.",
      "2. Verás tu nombre registrado, tu tipo de segmento y tus preferencias de accesibilidad."
    ],
    sample: "Ejemplo práctico: Verificas que tu cuenta está activa en Segmento 1 con lectura fácil."
  },
  // Segmento 2
  s2_minor_profile: {
    title: "Ejemplo: Revisar Perfil de Menor",
    steps: [
      "1. Haz clic en 'Revisar Perfil de Menor'.",
      "2. Consulta tu ficha juvenil con tu edad validada (12 a 17 años), tutor de emergencia y estado de ingreso."
    ],
    sample: "Ejemplo práctico: Verificas tu credencial juvenil (15 años) habilitada para zonas deportivas."
  },
  s2_parks: {
    title: "Ejemplo: Revisar Parques (Modo Juvenil)",
    steps: [
      "1. Presiona 'Revisar Parques'.",
      "2. Visualiza los parques recomendados para jóvenes de 12 a 17 años, sus canchas y ciclovías."
    ],
    sample: "Ejemplo práctico: Encuentras 'Vóley juvenil' y 'Ruta de ciclovía' en El Olivar."
  },
  s2_time_limit: {
    title: "Ejemplo: Revisar la Hora Límite para Menores",
    steps: [
      "1. Haz clic en 'Revisar la Hora Límite para Menores'.",
      "2. El sistema muestra la hora máxima de permanencia sin acompañante adulto en cada parque y cuánto tiempo queda hoy."
    ],
    sample: "Ejemplo práctico: En Parque Huiracocha la hora límite para menores es 19:00 hrs."
  },
  s2_switch_normal: {
    title: "Ejemplo: Cambiar a Usuario Normal",
    steps: [
      "1. Presiona 'Cambiar a Usuario Normal'.",
      "2. Tu vista cambiará al perfil estándar de vecino (Segmento 1) conservando tu nombre."
    ],
    sample: "Ejemplo práctico: Pasas de la vista juvenil a la vista general de vecino sin volver a escribir tu nombre."
  },
  s2_own_profile: {
    title: "Ejemplo: Ver Perfil Propio",
    steps: [
      "1. Haz clic en 'Ver Perfil Propio'.",
      "2. Revisa el resumen de tu sesión actual, edad registrada y parques guardados."
    ],
    sample: "Ejemplo práctico: Confirmas tus datos personales y horario permitido."
  },
  // Segmento 3
  s3_capacity: {
    title: "Ejemplo: Revisar Capacidad de Parques",
    steps: [
      "1. Haz clic en 'Revisar Capacidad de Parques'.",
      "2. Observa el porcentaje de ocupación en tiempo real de cada parque.",
      "3. Usa los botones '+10 personas' o '-10 personas' para actualizar el aforo registrado."
    ],
    sample: "Ejemplo práctico: El Olivar está al 92% (440/480). Puedes actualizar su aforo al instante."
  },
  s3_filter_activities: {
    title: "Ejemplo: Filtrar Parques con Actividades",
    steps: [
      "1. Presiona 'Filtrar Parques con Actividades'.",
      "2. Selecciona una actividad del menú desplegable (ej. 'Ciclismo' o 'Caminata') o escribe una palabra.",
      "3. La lista mostrará únicamente los parques que ofrecen esa actividad."
    ],
    sample: "Ejemplo práctico: Seleccionas 'Biohuerto' y solo aparece 'Parque Ecológico Voces por el Clima'."
  },
  s3_neighbor_profiles: {
    title: "Ejemplo: Perfiles Vecinos (Administración)",
    steps: [
      "1. Haz clic en 'Perfiles Vecinos'.",
      "2. Revisa el padrón de usuarios activos (Segmento 1 y Segmento 2) y su estado de visita."
    ],
    sample: "Ejemplo práctico: Supervisas que los menores registrados estén dentro de su horario permitido."
  },
  s3_switch_user: {
    title: "Ejemplo: Cambiar a Usuario",
    steps: [
      "1. Haz clic en 'Cambiar a Usuario'.",
      "2. Cambiarás instantáneamente a la vista de Vecino (Segmento 1) para probar cómo ve la plataforma un ciudadano."
    ],
    sample: "Ejemplo práctico: Cambias de Administrador a Usuario Vecino con un solo clic."
  },
  s3_own_profile: {
    title: "Ejemplo: Ver Perfil Propio (Administrador)",
    steps: [
      "1. Presiona 'Ver Perfil Propio'.",
      "2. Consulta tus credenciales municipales, nivel de permisos y resumen de parques supervisados."
    ],
    sample: "Ejemplo práctico: Verificas tu rol de Administrador Municipal activo."
  },
  // Común a todos
  logout: {
    title: "Ejemplo: Salir de la Plataforma",
    steps: [
      "1. Presiona el botón rojo 'Salir'.",
      "2. Se cerrará tu sesión actual y regresarás a la pantalla inicial de selección de segmento."
    ],
    sample: "Ejemplo práctico: Al terminar tu consulta, pulsas 'Salir' para dejar la pantalla lista para otra persona."
  },
  park_action: {
    title: "Ejemplo: Confirmar Visita al Parque",
    steps: [
      "1. Haz clic en 'Confirmar asistencia' en el parque elegido.",
      "2. El sistema registrará tu visita y actualizará el aforo del parque."
    ],
    sample: "Ejemplo práctico: Confirmas visita al Parque Huiracocha y recibes un aviso de confirmación."
  },
  group_action: {
    title: "Ejemplo: Unirse a un Grupo Vecinal",
    steps: [
      "1. Presiona 'Unirme al grupo' en la actividad comunitaria que prefieras.",
      "2. El contador de integrantes aumentará y quedarás inscrito."
    ],
    sample: "Ejemplo práctico: Te inscribes en 'Ciclovía Segura en Grupo' y el botón cambia a 'Inscrito'."
  },
  capacity_adjust: {
    title: "Ejemplo: Actualizar Aforo en Tiempo Real",
    steps: [
      "1. Usa '+10' cuando ingrese un grupo al parque o '-10' cuando se retiren visitantes.",
      "2. La barra de color cambiará automáticamente (verde, ámbar o rojo según el porcentaje)."
    ],
    sample: "Ejemplo práctico: Sumas +10 visitantes y el sistema recalcula el porcentaje de ocupación."
  }
};

// Estado de la aplicación
const state = {
  userName: "",
  segment: "seg1", // seg1 | seg2 | seg3
  age: null,
  activeView: ""
};

// Referencias DOM
const authSection = document.getElementById("auth-section");
const dashboardSection = document.getElementById("dashboard-section");
const loginForm = document.getElementById("login-form");
const userNameInput = document.getElementById("user-name-input");
const userAgeInput = document.getElementById("user-age-input");
const adminCodeInput = document.getElementById("admin-code-input");
const ageValidationGroup = document.getElementById("age-validation-group");
const adminCodeGroup = document.getElementById("admin-code-group");

const nameError = document.getElementById("name-error");
const ageError = document.getElementById("age-error");
const adminError = document.getElementById("admin-error");

const sessionBadge = document.getElementById("user-session-badge");
const currentRoleLabel = document.getElementById("current-role-label");
const currentUserName = document.getElementById("current-user-name");

const dashboardWelcome = document.getElementById("dashboard-welcome");
const dashboardSubtitle = document.getElementById("dashboard-subtitle");
const buttonsContainer = document.getElementById("segment-buttons-container");
const workspaceArea = document.getElementById("workspace-area");

const helpModal = document.getElementById("help-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal-btn");
const modalOkBtn = document.getElementById("modal-ok-btn");

const btnFontNormal = document.getElementById("btn-font-normal");
const btnFontLarge = document.getElementById("btn-font-large");

// Configuración de botones por segmento (cumpliendo exactamente cada requisito)
const SEGMENT_MENUS = {
  seg1: {
    label: "Segmento 1: Vecino (Acceso Simplificado)",
    subtitle: "Opciones claras y directas para explorar parques y grupos comunitarios.",
    buttons: [
      { id: "s1_parks", text: "Revisar Parques", style: "btn-primary", helpKey: "s1_parks", action: () => renderParksView("seg1") },
      { id: "s1_profile", text: "Revisar Perfil", style: "btn-outline", helpKey: "s1_profile", action: () => renderCommunityProfilesView(false) },
      { id: "s1_groups", text: "Buscar Grupos de Vecinos", style: "btn-outline", helpKey: "s1_groups", action: () => renderNeighborGroupsView() },
      { id: "s1_own_profile", text: "Ver Propio Perfil", style: "btn-outline", helpKey: "s1_own_profile", action: () => renderOwnProfileView() },
      { id: "s1_logout", text: "Salir", style: "btn-danger", helpKey: "logout", action: () => logoutUser() }
    ]
  },
  seg2: {
    label: "Segmento 2: Menor de Edad (12-17 años)",
    subtitle: "Experiencia juvenil segura con control de horarios permitidos en parques.",
    buttons: [
      { id: "s2_minor_profile", text: "Revisar Perfil de Menor", style: "btn-secondary", helpKey: "s2_minor_profile", action: () => renderMinorProfileView() },
      { id: "s2_parks", text: "Revisar Parques", style: "btn-outline", helpKey: "s2_parks", action: () => renderParksView("seg2") },
      { id: "s2_time_limit", text: "Revisar la Hora Límite para Menores", style: "btn-warning", helpKey: "s2_time_limit", action: () => renderYouthTimeLimitView() },
      { id: "s2_switch_normal", text: "Cambiar a Usuario Normal", style: "btn-outline", helpKey: "s2_switch_normal", action: () => switchSegment("seg1") },
      { id: "s2_own_profile", text: "Ver Perfil Propio", style: "btn-outline", helpKey: "s2_own_profile", action: () => renderOwnProfileView() },
      { id: "s2_logout", text: "Salir", style: "btn-danger", helpKey: "logout", action: () => logoutUser() }
    ]
  },
  seg3: {
    label: "Segmento 3: Administrador Municipal",
    subtitle: "Gestión operativa de aforos, actividades y supervisión de perfiles vecinales.",
    buttons: [
      { id: "s3_capacity", text: "Revisar Capacidad de Parques", style: "btn-primary", helpKey: "s3_capacity", action: () => renderCapacityAdminView() },
      { id: "s3_filter", text: "Filtrar Parques con Actividades", style: "btn-outline", helpKey: "s3_filter_activities", action: () => renderFilterActivitiesView() },
      { id: "s3_neighbors", text: "Perfiles Vecinos", style: "btn-outline", helpKey: "s3_neighbor_profiles", action: () => renderCommunityProfilesView(true) },
      { id: "s3_switch_user", text: "Cambiar a Usuario", style: "btn-secondary", helpKey: "s3_switch_user", action: () => switchSegment("seg1") },
      { id: "s3_own_profile", text: "Ver Perfil Propio", style: "btn-outline", helpKey: "s3_own_profile", action: () => renderOwnProfileView() },
      { id: "s3_logout", text: "Salir", style: "btn-danger", helpKey: "logout", action: () => logoutUser() }
    ]
  }
};

// Inicialización de eventos
function init() {
  // Cambio de radio buttons en login para mostrar campos condicionales
  document.querySelectorAll('input[name="segment"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      const val = e.target.value;
      ageValidationGroup.classList.toggle("hidden", val !== "seg2");
      adminCodeGroup.classList.toggle("hidden", val !== "seg3");
      clearValidationErrors();
    });
  });

  // Envío y validación del formulario de ingreso
  loginForm.addEventListener("submit", handleLoginSubmit);

  // Delegación global de clics para botones asterisco (*)
  document.addEventListener("click", (e) => {
    const asteriskBtn = e.target.closest(".btn-asterisk");
    if (asteriskBtn) {
      e.preventDefault();
      e.stopPropagation();
      const helpKey = asteriskBtn.getAttribute("data-help");
      openHelpModal(helpKey);
    }
  });

  // Controles de cierre del modal
  closeModalBtn.addEventListener("click", closeHelpModal);
  modalOkBtn.addEventListener("click", closeHelpModal);
  helpModal.addEventListener("click", (e) => {
    if (e.target === helpModal) closeHelpModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !helpModal.classList.contains("hidden")) {
      closeHelpModal();
    }
  });

  // Controles de tamaño de fuente (UX accesible para Segmento 1)
  btnFontNormal.addEventListener("click", () => {
    document.body.classList.remove("large-text");
    btnFontNormal.classList.add("active");
    btnFontLarge.classList.remove("active");
    showToast("Tamaño de texto normal activado.");
  });

  btnFontLarge.addEventListener("click", () => {
    document.body.classList.add("large-text");
    btnFontLarge.classList.add("active");
    btnFontNormal.classList.remove("active");
    showToast("Modo lectura fácil (texto grande) activado.");
  });
}

function clearValidationErrors() {
  nameError.textContent = "";
  ageError.textContent = "";
  adminError.textContent = "";
}

function handleLoginSubmit(e) {
  e.preventDefault();
  clearValidationErrors();

  const rawName = userNameInput.value.trim();
  const selectedSegment = document.querySelector('input[name="segment"]:checked').value;
  let isValid = true;

  // Validación 1: Nombre obligatorio y mínimo 2 caracteres sin símbolos inválidos
  if (rawName.length < 2) {
    nameError.textContent = "Por favor, ingresa tu nombre (mínimo 2 caracteres).";
    isValid = false;
  } else if (!/^[a-zA-ZÀ-ÿñÑ\s'-]+$/.test(rawName)) {
    nameError.textContent = "El nombre solo debe contener letras y espacios.";
    isValid = false;
  }

  // Validación 2: Edad obligatoria entre 12 y 17 años para Segmento 2
  let parsedAge = null;
  if (selectedSegment === "seg2") {
    parsedAge = parseInt(userAgeInput.value, 10);
    if (isNaN(parsedAge) || parsedAge < 12 || parsedAge > 17) {
      ageError.textContent = "Para el Segmento 2 debes ingresar una edad válida entre 12 y 17 años.";
      isValid = false;
    }
  }

  // Validación 3: Código de administrador para Segmento 3
  if (selectedSegment === "seg3") {
    const code = adminCodeInput.value.trim();
    if (code !== "MUNI2026") {
      adminError.textContent = "Código incorrecto. Para esta demo utiliza: MUNI2026";
      isValid = false;
    }
  }

  if (!isValid) return;

  state.userName = rawName;
  state.segment = selectedSegment;
  state.age = parsedAge;

  // Para segmento 1 activamos lectura fácil automáticamente como buena práctica UX
  if (selectedSegment === "seg1") {
    document.body.classList.add("large-text");
    btnFontLarge.classList.add("active");
    btnFontNormal.classList.remove("active");
  }

  enterDashboard();
}

function enterDashboard() {
  authSection.classList.add("hidden");
  dashboardSection.classList.remove("hidden");
  sessionBadge.classList.remove("hidden");

  const config = SEGMENT_MENUS[state.segment];
  currentRoleLabel.textContent = config.label.split(":")[0];
  currentUserName.textContent = state.userName;
  dashboardWelcome.textContent = `Hola, ${state.userName} — ${config.label}`;
  dashboardSubtitle.textContent = config.subtitle;

  renderSegmentMenu();
  // Cargar primera vista por defecto
  config.buttons[0].action();
  showToast(`Sesión iniciada como ${config.label}`);
}

function renderSegmentMenu() {
  const config = SEGMENT_MENUS[state.segment];
  buttonsContainer.innerHTML = "";

  config.buttons.forEach((btnObj) => {
    const wrapper = document.createElement("div");
    wrapper.className = "nav-item-wrapper";

    const mainBtn = document.createElement("button");
    mainBtn.type = "button";
    mainBtn.className = `btn ${btnObj.style}`;
    mainBtn.textContent = btnObj.text;
    mainBtn.addEventListener("click", () => {
      document.querySelectorAll(".nav-item-wrapper .btn").forEach(b => b.classList.remove("active-tab"));
      mainBtn.classList.add("active-tab");
      btnObj.action();
    });

    const helpBtn = document.createElement("button");
    helpBtn.type = "button";
    helpBtn.className = "btn-asterisk";
    helpBtn.setAttribute("data-help", btnObj.helpKey);
    helpBtn.setAttribute("aria-label", `Ver ejemplo de ${btnObj.text}`);
    helpBtn.title = `Ver ejemplo básico de: ${btnObj.text}`;
    helpBtn.textContent = "*";

    wrapper.appendChild(mainBtn);
    wrapper.appendChild(helpBtn);
    buttonsContainer.appendChild(wrapper);
  });
}

function switchSegment(targetSegment) {
  state.segment = targetSegment;
  if (targetSegment === "seg1" && !state.age) {
    state.age = null;
  }
  enterDashboard();
}

function logoutUser() {
  state.userName = "";
  state.segment = "seg1";
  state.age = null;
  loginForm.reset();
  ageValidationGroup.classList.add("hidden");
  adminCodeGroup.classList.add("hidden");
  clearValidationErrors();

  dashboardSection.classList.add("hidden");
  sessionBadge.classList.add("hidden");
  authSection.classList.remove("hidden");
  showToast("Has salido de la plataforma correctamente.");
}

// ==========================================
// VISTAS DE FUNCIONALIDADES POR SEGMENTO
// ==========================================

// 1. Revisar Parques (Segmento 1 y Segmento 2)
function renderParksView(segmentType) {
  const parksToShow = segmentType === "seg2"
    ? PARKS_DATA.filter(p => p.youthFriendly)
    : PARKS_DATA;

  const title = segmentType === "seg2"
    ? "Parques Recomendados para Jóvenes (12-17 años)"
    : "Parques Zonales, Ciclovías y Áreas Verdes Disponibles";

  workspaceArea.innerHTML = `
    <div class="workspace-header">
      <h3>${title}</h3>
      <span class="tag">${parksToShow.length} espacios activos</span>
    </div>
    <div class="parks-grid">
      ${parksToShow.map(park => {
        const pct = Math.round((park.capacityCurrent / park.capacityMax) * 100);
        return `
          <article class="park-card">
            <div>
              <h4>${park.name}</h4>
              <p class="muted-text">📍 Distrito: <strong>${park.district}</strong></p>
              <p class="muted-text">🕒 Horario general: <strong>${park.schedule}</strong></p>
              ${segmentType === "seg2" ? `<p class="muted-text">⏳ Hora límite menores: <strong>${park.youthLimit} hrs</strong></p>` : ""}
              <p class="muted-text">♿ Accesibilidad: ${park.accessibility}</p>
              <div class="tag-list">
                ${park.activities.map(act => `<span class="tag ${segmentType === 'seg2' ? 'tag-youth' : ''}">${act}</span>`).join("")}
              </div>
            </div>
            <div>
              <p style="font-size:0.88rem; margin-bottom:0.5rem;">Aforo actual: <strong>${park.capacityCurrent}/${park.capacityMax}</strong> (${pct}%)</p>
              <div class="action-with-help">
                <button type="button" class="btn btn-primary" onclick="confirmParkVisit('${park.id}')">Confirmar asistencia</button>
                <button type="button" class="btn-asterisk" data-help="park_action" aria-label="Ejemplo confirmar asistencia">*</button>
              </div>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

window.confirmParkVisit = function(parkId) {
  const park = PARKS_DATA.find(p => p.id === parkId);
  if (!park) return;
  if (park.capacityCurrent < park.capacityMax) {
    park.capacityCurrent += 1;
    showToast(`Asistencia confirmada para ${park.name}. ¡Disfruta tu visita!`);
    renderParksView(state.segment);
  } else {
    showToast("Este parque ya alcanzó su capacidad máxima.");
  }
};

// 2. Buscar Grupos de Vecinos (Segmento 1)
function renderNeighborGroupsView() {
  workspaceArea.innerHTML = `
    <div class="workspace-header">
      <h3>Grupos de Vecinos y Actividades Comunitarias</h3>
      <span class="tag">Acompañamiento vecinal</span>
    </div>
    <p class="muted-text" style="margin-bottom:1rem;">Únete a grupos organizados por vecinos de tu distrito para caminar, manejar bicicleta o cuidar áreas verdes en compañía.</p>
    <div class="parks-grid">
      ${NEIGHBOR_GROUPS.map(group => `
        <article class="park-card">
          <div>
            <h4>${group.name}</h4>
            <p class="muted-text">🌳 Lugar: <strong>${group.park}</strong></p>
            <p class="muted-text">📅 Horario: <strong>${group.schedule}</strong></p>
            <p class="muted-text">⭐ Ritmo: ${group.level}</p>
            <p class="muted-text">👥 Participantes inscritos: <strong>${group.members} vecinos</strong></p>
          </div>
          <div class="action-with-help">
            <button type="button" class="btn ${group.joined ? 'btn-secondary' : 'btn-primary'}" onclick="toggleJoinGroup('${group.id}')">
              ${group.joined ? '✓ Inscrito en el grupo' : 'Unirme al grupo'}
            </button>
            <button type="button" class="btn-asterisk" data-help="group_action" aria-label="Ejemplo unirse a grupo">*</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

window.toggleJoinGroup = function(groupId) {
  const group = NEIGHBOR_GROUPS.find(g => g.id === groupId);
  if (!group) return;
  group.joined = !group.joined;
  group.members += group.joined ? 1 : -1;
  showToast(group.joined ? `Te uniste a "${group.name}".` : `Saliste de "${group.name}".`);
  renderNeighborGroupsView();
};

// 3. Revisar Perfil de Vecinos / Perfiles Vecinos (Segmento 1 y Segmento 3)
function renderCommunityProfilesView(isAdminView) {
  workspaceArea.innerHTML = `
    <div class="workspace-header">
      <h3>${isAdminView ? "Padrón de Perfiles Vecinos (Supervisión)" : "Perfiles de Vecinos de la Comunidad"}</h3>
      <span class="tag">${NEIGHBOR_PROFILES.length} vecinos activos</span>
    </div>
    <div class="parks-grid">
      ${NEIGHBOR_PROFILES.map(p => `
        <article class="park-card">
          <div>
            <h4>${p.name}</h4>
            <p class="muted-text">🏷️ Perfil: <strong>${p.segment}</strong></p>
            <p class="muted-text">🎂 Edad: ${p.age}</p>
            <p class="muted-text">🌳 Parque frecuente: ${p.favoritePark}</p>
          </div>
          <div>
            <span class="tag">${p.status}</span>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

// 4. Ver Propio Perfil / Perfil Propio (Todos los segmentos)
function renderOwnProfileView() {
  const segmentNames = {
    seg1: "Segmento 1 — Vecino / Acceso Simplificado",
    seg2: "Segmento 2 — Menor de Edad (12 a 17 años)",
    seg3: "Segmento 3 — Administrador Municipal"
  };

  workspaceArea.innerHTML = `
    <div class="workspace-header">
      <h3>Mi Perfil Propio</h3>
      <span class="tag">Sesión Activa</span>
    </div>
    <div class="profile-box">
      <div class="profile-row">
        <strong>Nombre registrado:</strong>
        <span>${state.userName}</span>
      </div>
      <div class="profile-row">
        <strong>Segmento asignado:</strong>
        <span>${segmentNames[state.segment]}</span>
      </div>
      ${state.age ? `
      <div class="profile-row">
        <strong>Edad verificada:</strong>
        <span>${state.age} años (Rango 12-17 permitido)</span>
      </div>` : ""}
      <div class="profile-row">
        <strong>Estado de cuenta:</strong>
        <span>Habilitado para uso de parques y ciclovías</span>
      </div>
      <div class="profile-row">
        <strong>Modo de lectura:</strong>
        <span>${document.body.classList.contains("large-text") ? "Texto Grande (Lectura Fácil)" : "Estándar"}</span>
      </div>
    </div>
  `;
}

// 5. Revisar Perfil de Menor (Segmento 2)
function renderMinorProfileView() {
  const displayAge = state.age || 15;
  workspaceArea.innerHTML = `
    <div class="workspace-header">
      <h3>Ficha y Perfil de Menor de Edad (12-17 años)</h3>
      <span class="tag tag-youth">Credencial Juvenil</span>
    </div>
    <div class="alert-banner alert-info">
      Esta credencial permite ingresar a canchas deportivas, ciclovías y talleres juveniles dentro del horario municipal seguro.
    </div>
    <div class="profile-box">
      <div class="profile-row">
        <strong>Nombre del menor:</strong>
        <span>${state.userName}</span>
      </div>
      <div class="profile-row">
        <strong>Edad validada:</strong>
        <span>${displayAge} años</span>
      </div>
      <div class="profile-row">
        <strong>Permiso de acceso:</strong>
        <span>Activo sin acompañante hasta la hora límite del parque</span>
      </div>
      <div class="profile-row">
        <strong>Contacto de emergencia municipal:</strong>
        <span>Central Serenazgo / Parques: 105 - Anexo Parques</span>
      </div>
    </div>
  `;
}

// 6. Revisar la Hora Límite para Menores (Segmento 2)
function renderYouthTimeLimitView() {
  const now = new Date();
  const currentHourStr = now.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });

  workspaceArea.innerHTML = `
    <div class="workspace-header">
      <h3>Hora Límite de Permanencia para Menores (12-17 años)</h3>
      <span class="tag tag-youth">Hora actual: ${currentHourStr}</span>
    </div>
    <div class="alert-banner alert-warning">
      Por seguridad ciudadana, los menores de 12 a 17 años deben retirarse o estar acompañados por un adulto responsable a partir de la hora límite indicada en cada parque.
    </div>
    <div class="parks-grid">
      ${PARKS_DATA.map(park => `
        <article class="park-card">
          <div>
            <h4>${park.name}</h4>
            <p class="muted-text">📍 ${park.district}</p>
            <p style="margin-top:0.5rem; font-size:1.05rem;">⏰ Hora límite menores: <strong>${park.youthLimit} hrs</strong></p>
            <p class="muted-text">Horario cierre general: ${park.schedule}</p>
          </div>
          <span class="tag ${park.youthFriendly ? 'tag-youth' : ''}">
            ${park.youthFriendly ? "Zona juvenil supervisada" : "Requiere acompañante"}
          </span>
        </article>
      `).join("")}
    </div>
  `;
}

// 7. Revisar Capacidad de Parques (Segmento 3 - Administrador)
function renderCapacityAdminView() {
  workspaceArea.innerHTML = `
    <div class="workspace-header">
      <h3>Control y Capacidad de Parques en Tiempo Real</h3>
      <span class="tag">Panel Operativo</span>
    </div>
    <div class="parks-grid">
      ${PARKS_DATA.map(park => {
        const pct = Math.round((park.capacityCurrent / park.capacityMax) * 100);
        const barClass = pct >= 85 ? "high" : pct >= 60 ? "medium" : "";
        return `
          <article class="park-card">
            <div>
              <h4>${park.name}</h4>
              <p class="muted-text">📍 ${park.district}</p>
              <p style="margin-top:0.5rem;">Ocupación: <strong>${park.capacityCurrent} / ${park.capacityMax} personas (${pct}%)</strong></p>
              <div class="capacity-bar-bg">
                <div class="capacity-bar-fill ${barClass}" style="width: ${Math.min(pct, 100)}%"></div>
              </div>
            </div>
            <div class="action-with-help" style="flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" onclick="adjustCapacity('${park.id}', 10)">+10 personas</button>
              <button type="button" class="btn btn-outline" onclick="adjustCapacity('${park.id}', -10)">-10 personas</button>
              <button type="button" class="btn-asterisk" data-help="capacity_adjust" aria-label="Ejemplo ajustar capacidad">*</button>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

window.adjustCapacity = function(parkId, delta) {
  const park = PARKS_DATA.find(p => p.id === parkId);
  if (!park) return;
  const nextVal = park.capacityCurrent + delta;
  if (nextVal < 0) {
    showToast("El aforo no puede ser menor a 0.");
    return;
  }
  if (nextVal > park.capacityMax) {
    showToast(`Aforo máximo alcanzado (${park.capacityMax} personas).`);
    park.capacityCurrent = park.capacityMax;
  } else {
    park.capacityCurrent = nextVal;
    showToast(`Aforo de ${park.name} actualizado a ${park.capacityCurrent} personas.`);
  }
  renderCapacityAdminView();
};

// 8. Filtrar Parques con Actividades (Segmento 3 - Administrador)
function renderFilterActivitiesView() {
  const allActivities = [...new Set(PARKS_DATA.flatMap(p => p.activities))];

  workspaceArea.innerHTML = `
    <div class="workspace-header">
      <h3>Filtrar Parques con Actividades</h3>
      <span class="tag">Buscador municipal</span>
    </div>
    <div class="filter-bar">
      <select id="activity-select" aria-label="Filtrar por actividad">
        <option value="">-- Todas las actividades --</option>
        ${allActivities.map(act => `<option value="${act}">${act}</option>`).join("")}
      </select>
      <input type="text" id="activity-search-input" placeholder="Buscar por nombre de actividad o distrito...">
    </div>
    <div id="filtered-parks-results" class="parks-grid"></div>
  `;

  const selectEl = document.getElementById("activity-select");
  const inputEl = document.getElementById("activity-search-input");

  const updateFilteredList = () => {
    const selectedAct = selectEl.value.toLowerCase();
    const keyword = inputEl.value.trim().toLowerCase();

    const matches = PARKS_DATA.filter(park => {
      const matchSelect = !selectedAct || park.activities.some(a => a.toLowerCase() === selectedAct);
      const matchText = !keyword ||
        park.name.toLowerCase().includes(keyword) ||
        park.district.toLowerCase().includes(keyword) ||
        park.activities.some(a => a.toLowerCase().includes(keyword));
      return matchSelect && matchText;
    });

    const container = document.getElementById("filtered-parks-results");
    if (matches.length === 0) {
      container.innerHTML = `<p class="muted-text">No se encontraron parques con ese filtro de actividad.</p>`;
      return;
    }

    container.innerHTML = matches.map(park => `
      <article class="park-card">
        <div>
          <h4>${park.name}</h4>
          <p class="muted-text">📍 ${park.district} &bull; 🕒 ${park.schedule}</p>
          <div class="tag-list">
            ${park.activities.map(a => `<span class="tag">${a}</span>`).join("")}
          </div>
        </div>
        <p class="muted-text">Aforo: ${park.capacityCurrent}/${park.capacityMax}</p>
      </article>
    `).join("");
  };

  selectEl.addEventListener("change", updateFilteredList);
  inputEl.addEventListener("input", updateFilteredList);
  updateFilteredList();
}

// ==========================================
// MODAL DE EJEMPLOS BÁSICOS (ASTERISCO *)
// ==========================================
function openHelpModal(helpKey) {
  const info = HELP_EXAMPLES[helpKey] || {
    title: "Ejemplo de funcionamiento",
    steps: ["1. Haz clic en el botón principal que está a la izquierda de este asterisco.", "2. Sigue las indicaciones en pantalla."],
    sample: "Ejemplo práctico: Pulsa el botón principal para ejecutar la acción."
  };

  modalTitle.textContent = info.title;
  modalBody.innerHTML = `
    <p><strong>¿Cómo usar este botón paso a paso?</strong></p>
    <ul style="margin: 0.65rem 0 0.65rem 1.25rem;">
      ${info.steps.map(step => `<li style="margin-bottom:0.35rem;">${step}</li>`).join("")}
    </ul>
    <div class="example-box">
      <strong>💡 ${info.sample}</strong>
    </div>
  `;

  helpModal.classList.remove("hidden");
  modalOkBtn.focus();
}

function closeHelpModal() {
  helpModal.classList.add("hidden");
}

// Notificaciones Toast
function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

document.addEventListener("DOMContentLoaded", init);
