/* CAEV - Centro Acadêmico Evaristo de Veiga | Direito UFF Niterói */
/* Edite os dados de contato, regulamentos e ligas no bloco CONFIG / LIGAS abaixo. */

/* CAEV - Centro Acadêmico Evaristo de Veiga | Direito UFF Niterói */

(() => {
  /* ================= EDITE AQUI ================= */
  const CONFIG = {
    whatsapp: "5521900000000",   // 55 + DDD + número, só dígitos
    email: "CAEV.esd@id.uff.br", 
    instagram: "https://www.instagram.com/caevdireitouff/",
    regComplementares: "https://direito.uff.br/wp-content/uploads/sites/292/2023/11/BS_ano-LVII_n.-215_17.11.2023_Regulamento-Atividades-Complementares.pdf",
    regExtensao: "https://direito.uff.br/wp-content/uploads/sites/292/2023/11/BS_ano-LVII_n.-216_21.11.2023_Regulamento-Extensao.pdf"
  };

  const LIGAS = [
    // Exemplo: {nome: "Liga de Direito Penal", desc: "Estudos em penal", img: "imagens/penal.png"},
    { nome: "Liga Acadêmica 1", desc: "Imagem em breve" },
    { nome: "Liga Acadêmica 2", desc: "Imagem em breve" },
    { nome: "Liga Acadêmica 3", desc: "Imagem em breve" }
  ];
  /* ============================================== */

  const $ = id => document.getElementById(id);
  const ASSUNTO = "Contato pelo site do CAEV";

  const mensagem = () =>
    `Olá, CAEV! Me chamo ${$('n') ? $('n').value || '[nome]' : '[nome]'} ` +
    `(${$('t') ? $('t').value : ''}). Assunto: ${$('m') ? $('m').value : ''} Irei anexar a comprovação de inscrição do curso Direito UFF - Niterói.`;

  const linkGmail = (corpo) =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONFIG.email)}` +
    `&su=${encodeURIComponent(ASSUNTO)}` +
    (corpo ? `&body=${encodeURIComponent(corpo)}` : '');

  /*const linkWhats = (texto) =>
    `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
  */

  /* ---- Funções chamadas pelo HTML (definidas primeiro de propósito) ---- */
  window.sendMail = () => window.open(linkGmail(mensagem()), '_blank');
  window.sendWa   = () => window.open(linkWhats(mensagem()), '_blank');
  window.openLb   = () => { const lb = $('lb'); if (lb) lb.classList.add('on'); };
  window.closeLb  = () => { const lb = $('lb'); if (lb) lb.classList.remove('on'); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') window.closeLb(); });

  /* ---- Botões de contato ---- */
  const ctaWa = $('ctaWa');
  if (ctaWa) {
    ctaWa.href = linkWhats("Olá, CAEV! Quero entrar no grupo do Centro Acadêmico de Direito da UFF.");
  }

  const ctaMail = $('ctaMail');
  if (ctaMail) {
    ctaMail.href = linkGmail("");
    ctaMail.target = '_blank';
    ctaMail.rel = 'noopener';
  }

  const ctaIg = $('ctaIg');
  if (ctaIg) ctaIg.href = CONFIG.instagram;

  /* ---- Regulamentos ---- */
  const regs = [
    { el: $('lnkComp'), url: CONFIG.regComplementares },
    { el: $('lnkExt'),  url: CONFIG.regExtensao }
  ];
  regs.forEach(({ el, url }) => {
    if (!el) return;
    if (url && url !== '#') {
      el.href = url;
      el.target = '_blank';
      el.rel = 'noopener';
    } else {
      el.addEventListener('click', e => {
        e.preventDefault();
        alert('O link do regulamento será publicado em breve.');
      });
    }
  });

  /* ---- Ligas acadêmicas ---- */
  const grade = $('ligasGrid');
  if (grade) {
    LIGAS.forEach(l => {
      const card = document.createElement('div');
      card.className = 'liga';
      card.innerHTML =
        `<div class="circ">${l.img ? `<img src="${l.img}" alt="${l.nome}">` : 'Logo<br>em breve'}</div>` +
        `<h3>${l.nome}</h3><p>${l.desc || ''}</p>`;
      grade.appendChild(card);
    });

    const add = document.createElement('div');
    add.className = 'liga add';
    add.innerHTML = '<div class="circ">+</div><h3>Sua liga aqui</h3><p>Fale com o CAEV para ser incluída</p>';
    grade.appendChild(add);
  }
})();