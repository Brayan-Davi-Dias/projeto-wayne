// Wayne Enterprises — demonstração visual (GitHub Pages).
// Sem backend: os dados abaixo são os mesmos dados fictícios de
// demonstração do app Flask (seed do banco). Nada aqui é real e
// nenhuma ação é salva — ao recarregar, tudo volta ao início.

const NIVEL = { operador: 1, funcionario: 2, gerente: 3, admin: 4 };

const PERFIS = [
  { id: "bruce", nome: "Bruce Wayne", nivel: "admin", depto: "Diretoria", desc: "Acesso total — vê tudo, incluindo Usuários." },
  { id: "gordon", nome: "James Gordon", nivel: "gerente", depto: "Segurança", desc: "Gerencia áreas, câmeras e alertas. Não vê Usuários." },
  { id: "robin", nome: "Dick Grayson", nivel: "funcionario", depto: "Operações", desc: "Usa áreas e recursos. Sem edição e sem Usuários." },
  { id: "seguranca1", nome: "Agente Silva", nivel: "operador", depto: "Segurança", desc: "Só visualiza o básico. Muitas áreas aparecem como negadas." },
];

const AREAS = [
  { codigo: "AREA-01", nome: "Saguão Principal", nivel: "operador", andar: "Térreo", status: "normal", desc: "Entrada geral das instalações" },
  { codigo: "AREA-02", nome: "Escritórios Gerais", nivel: "funcionario", andar: "1º Andar", status: "normal", desc: "Área de trabalho dos funcionários" },
  { codigo: "AREA-03", nome: "Laboratório P&D", nivel: "gerente", andar: "3º Andar", status: "normal", desc: "Pesquisa e desenvolvimento avançado" },
  { codigo: "AREA-04", nome: "Servidor Central", nivel: "admin", andar: "2º Andar", status: "alerta", desc: "Infraestrutura de TI crítica" },
  { codigo: "AREA-05", nome: "Cofre Corporativo", nivel: "admin", andar: "Subsolo", status: "normal", desc: "Ativos financeiros e documentos" },
  { codigo: "AREA-06", nome: "Hangar de Veículos", nivel: "gerente", andar: "Subsolo", status: "normal", desc: "Garagem e veículos especiais" },
  { codigo: "AREA-07", nome: "Centro de Segurança", nivel: "gerente", andar: "2º Andar", status: "normal", desc: "Monitoramento e controle" },
  { codigo: "AREA-08", nome: "Telhado / Heliponto", nivel: "admin", andar: "Cobertura", status: "normal", desc: "Acesso aeronáutico restrito" },
  { codigo: "AREA-09", nome: "Batcaverna", nivel: "admin", andar: "Subsolo B2", status: "critico", desc: "Instalação ultrassecreta" },
];

const CAMERAS = [
  { codigo: "CAM-01", nome: "Entrada Principal", area: "AREA-01", nivel: "operador", status: "online" },
  { codigo: "CAM-02", nome: "Recepção", area: "AREA-01", nivel: "operador", status: "online" },
  { codigo: "CAM-03", nome: "Corredor 1º Andar", area: "AREA-02", nivel: "funcionario", status: "online" },
  { codigo: "CAM-04", nome: "Escritório P&D", area: "AREA-03", nivel: "gerente", status: "online" },
  { codigo: "CAM-05", nome: "Sala de Servidores", area: "AREA-04", nivel: "admin", status: "online" },
  { codigo: "CAM-06", nome: "Cofre B1", area: "AREA-05", nivel: "admin", status: "online" },
  { codigo: "CAM-07", nome: "Hangar - Vista 1", area: "AREA-06", nivel: "gerente", status: "online" },
  { codigo: "CAM-08", nome: "Hangar - Vista 2", area: "AREA-06", nivel: "gerente", status: "online" },
  { codigo: "CAM-09", nome: "Centro Segurança", area: "AREA-07", nivel: "gerente", status: "online" },
  { codigo: "CAM-10", nome: "Telhado", area: "AREA-08", nivel: "admin", status: "offline" },
  { codigo: "CAM-11", nome: "Batcaverna E1", area: "AREA-09", nivel: "admin", status: "online" },
  { codigo: "CAM-12", nome: "Batcaverna Central", area: "AREA-09", nivel: "admin", status: "online" },
];

const RECURSOS = [
  { codigo: "REC-V01", nome: "Batmóvel Mk.VII", tipo: "veículo", status: "disponível", local: "Hangar", resp: "Bruce Wayne" },
  { codigo: "REC-V02", nome: "Batwing", tipo: "aeronave", status: "manutenção", local: "Hangar", resp: "Bruce Wayne" },
  { codigo: "REC-V03", nome: "Batpod", tipo: "moto", status: "disponível", local: "Hangar", resp: "Dick Grayson" },
  { codigo: "REC-V04", nome: "Helicóptero WE-01", tipo: "aeronave", status: "disponível", local: "Heliponto", resp: "Lucius Fox" },
  { codigo: "REC-E01", nome: "Batarangue (x48)", tipo: "equipamento", status: "disponível", local: "Arsenal", resp: "Bruce Wayne" },
  { codigo: "REC-E03", nome: "Bat-Traçador GPS (x12)", tipo: "equipamento", status: "disponível", local: "Lab P&D", resp: "Lucius Fox" },
  { codigo: "REC-E04", nome: "Antídoto Coringa (x3)", tipo: "equipamento", status: "crítico", local: "Lab P&D", resp: "Lucius Fox" },
  { codigo: "REC-E06", nome: "Traje Blindado Mk.X", tipo: "equipamento", status: "manutenção", local: "Arsenal", resp: "Bruce Wayne" },
  { codigo: "REC-D01", nome: "Servidor Batcomputador", tipo: "dispositivo", status: "operacional", local: "Sala Servers", resp: "Alfred Pennyworth" },
  { codigo: "REC-D02", nome: "Central de Câmeras", tipo: "dispositivo", status: "operacional", local: "Seg. Central", resp: "Agente Silva" },
  { codigo: "REC-D04", nome: "Drones de Patrulha (x4)", tipo: "dispositivo", status: "disponível", local: "Hangar", resp: "Barbara Gordon" },
  { codigo: "REC-D05", nome: "Gerador de Emergência", tipo: "dispositivo", status: "standby", local: "Subsolo", resp: "Alfred Pennyworth" },
];

const USUARIOS = [
  { id: "bruce", nome: "Bruce Wayne", nivel: "admin", depto: "Diretoria" },
  { id: "alfred", nome: "Alfred Pennyworth", nivel: "admin", depto: "Operações" },
  { id: "adm", nome: "Administrador", nivel: "admin", depto: "TI" },
  { id: "gordon", nome: "James Gordon", nivel: "gerente", depto: "Segurança" },
  { id: "lucius", nome: "Lucius Fox", nivel: "gerente", depto: "P&D" },
  { id: "robin", nome: "Dick Grayson", nivel: "funcionario", depto: "Operações" },
  { id: "barbara", nome: "Barbara Gordon", nivel: "funcionario", depto: "TI" },
  { id: "seguranca1", nome: "Agente Silva", nivel: "operador", depto: "Segurança" },
];

const ALERTAS = [
  { titulo: "Câmera CAM-10 offline", desc: "Telhado / Heliponto — sem sinal há 2 horas.", nivel: "alto" },
  { titulo: "Antídoto Coringa em nível crítico", desc: "Lab P&D — só 3 unidades restantes.", nivel: "alto" },
  { titulo: "Batwing em manutenção", desc: "Hangar — revisão programada até sexta-feira.", nivel: "baixo" },
];

const ACESSOS = [
  { texto: "Bruce Wayne entrou na Batcaverna", quando: "hoje, 08:12" },
  { texto: "James Gordon acessou o Laboratório P&D", quando: "hoje, 07:58" },
  { texto: "Acesso negado: Agente Silva tentou abrir o Cofre Corporativo", quando: "ontem, 22:41" },
  { texto: "Barbara Gordon entrou na Sala de Servidores", quando: "ontem, 18:03" },
];

const LOGS = [
  { texto: "Login OK — bruce (admin)", quando: "hoje, 08:12 — IP 10.0.0.14" },
  { texto: "Login OK — gordon (gerente)", quando: "hoje, 07:58 — IP 10.0.0.22" },
  { texto: "Login FALHOU — seguranca1 (senha errada)", quando: "ontem, 22:40 — IP 10.0.0.31" },
  { texto: "Login OK — barbara (funcionario)", quando: "ontem, 18:02 — IP 10.0.0.19" },
];

let perfilAtual = null;
const pode = (nivelMinimo) => NIVEL[perfilAtual.nivel] >= NIVEL[nivelMinimo];
const $ = (id) => document.getElementById(id);

// ---- Login simulado ----
$("perfis").innerHTML = PERFIS.map((p, i) => `
  <button class="perfil" data-i="${i}">
    <span><strong>${p.nome}</strong><small>${p.depto} — ${p.desc}</small></span>
    <span class="nivel">${p.nivel}</span>
  </button>`).join("");

document.querySelectorAll(".perfil").forEach((btn) => {
  btn.addEventListener("click", () => entrar(PERFIS[Number(btn.dataset.i)]));
});

function entrar(perfil) {
  perfilAtual = perfil;
  $("tela-login").hidden = true;
  $("painel").hidden = false;
  $("sb-nome").textContent = perfil.nome;
  $("sb-nivel").textContent = perfil.depto + " · " + perfil.nivel;
  $("badge-nivel").textContent = "Nível: " + perfil.nivel;
  renderizar();
  mostrarAba("overview");
}

$("btn-sair").addEventListener("click", () => {
  perfilAtual = null;
  $("painel").hidden = true;
  $("tela-login").hidden = false;
});

// ---- Abas ----
document.querySelectorAll("#menu button").forEach((btn) => {
  btn.addEventListener("click", () => mostrarAba(btn.dataset.aba));
});

const TITULOS = {
  overview: "Painel de Controle", cameras: "Câmeras", areas: "Áreas",
  recursos: "Recursos", usuarios: "Usuários", logs: "Logs de acesso",
};

function mostrarAba(nome) {
  document.querySelectorAll("#menu button").forEach((b) => b.classList.toggle("ativo", b.dataset.aba === nome));
  document.querySelectorAll(".aba").forEach((s) => (s.hidden = s.id !== "aba-" + nome));
  $("titulo-aba").textContent = TITULOS[nome];
}

// ---- Renderização ----
function tagStatus(status) {
  if (status === "online" || status === "disponível" || status === "operacional") return '<span class="tag ok">' + status + "</span>";
  if (status === "offline" || status === "crítico" || status === "critico") return '<span class="tag negado">' + status + "</span>";
  return '<span class="tag aviso">' + status + "</span>";
}

function renderizar() {
  const online = CAMERAS.filter((c) => c.status === "online").length;
  $("metricas").innerHTML = [
    [USUARIOS.length, "usuários ativos"],
    [RECURSOS.length, "recursos cadastrados"],
    [AREAS.length, "áreas controladas"],
    [online + "/" + CAMERAS.length, "câmeras online"],
    [ALERTAS.length, "alertas ativos"],
    [3, "recursos críticos / em manutenção"],
  ].map(([n, l]) => `<div class="metrica"><b>${n}</b><span>${l}</span></div>`).join("");

  $("lista-alertas").innerHTML = ALERTAS.map((a) => `
    <div class="item"><strong>${a.titulo}</strong><small>${a.desc}</small></div>`).join("");
  $("lista-acessos").innerHTML = ACESSOS.map((a) => `
    <div class="item">${a.texto}<small>${a.quando}</small></div>`).join("");

  $("contagem-cameras").textContent = `(${online} online de ${CAMERAS.length})`;
  $("grade-cameras").innerHTML = CAMERAS.map((c) => {
    const ok = pode(c.nivel);
    return `<div class="cartao"><h4>${c.codigo} — ${c.nome}</h4>
      <p>${c.area} · nível mínimo: ${c.nivel}</p>
      ${ok ? tagStatus(c.status) : '<span class="tag negado">acesso negado para o seu nível</span>'}</div>`;
  }).join("");

  $("grade-areas").innerHTML = AREAS.map((a) => {
    const ok = pode(a.nivel);
    return `<div class="cartao"><h4>${a.codigo} — ${a.nome}</h4>
      <p>${a.desc}<br />${a.andar} · nível mínimo: ${a.nivel}</p>
      ${ok ? tagStatus(a.status) : '<span class="tag negado">acesso negado para o seu nível</span>'}</div>`;
  }).join("");

  $("grade-recursos").innerHTML = RECURSOS.map((r) => `
    <div class="cartao"><h4>${r.codigo} — ${r.nome}</h4>
      <p>${r.tipo} · ${r.local} · responsável: ${r.resp}</p>${tagStatus(r.status)}</div>`).join("");

  $("grade-usuarios").innerHTML = pode("admin")
    ? USUARIOS.map((u) => `
      <div class="cartao"><h4>${u.nome}</h4>
        <p>ID: ${u.id} · ${u.depto}</p><span class="tag">${u.nivel}</span></div>`).join("")
    : `<div class="bloqueado">A lista de usuários só aparece para o nível <strong>admin</strong>.
       Entre como Bruce Wayne para ver. No sistema real, essa página devolve erro 403.</div>`;

  $("lista-logs").innerHTML = LOGS.map((l) => `
    <div class="item">${l.texto}<small>${l.quando}</small></div>`).join("");
}
