/* Conecta, tu - interações do front-end */
(() => {
  const STORAGE = {
    users: 'conectatu_users',
    current: 'conectatu_current_user',
    requests: 'conectatu_requests',
    profiles: 'conectatu_profiles'
  };

  const read = (key, fallback = []) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const value = (form, selector) => form.querySelector(selector)?.value?.trim() || '';
  const notify = (message) => {
    let box = document.querySelector('.app-feedback');
    if (!box) {
      box = document.createElement('div');
      box.className = 'app-feedback';
      box.setAttribute('role', 'status');
      document.body.append(box);
    }
    box.textContent = message;
    box.classList.add('visible');
    window.setTimeout(() => box.classList.remove('visible'), 4200);
  };
  const currentUser = () => read(STORAGE.current, null);
  const goToDashboard = (type) => {
    window.location.href = type === 'profissional' ? 'profissional.html' : 'cliente.html';
  };

  const pagina = location.pathname.split('/').pop();
  const areaCliente = ['cliente.html', 'cliente-perfil.html', 'cliente-solicitacoes.html'];
  const areaProfissional = ['profissional.html', 'profissional-clientes.html', 'profissional-perfil.html', 'profissional-solicitacoes.html', 'profissional-avaliacoes.html'];
  if (areaCliente.includes(pagina) || areaProfissional.includes(pagina)) {
    const logado = currentUser();
    if (!logado) {
      window.location.replace('login.html');
    } else if (areaCliente.includes(pagina) && logado.type !== 'cliente') {
      window.location.replace('profissional.html');
    } else if (areaProfissional.includes(pagina) && logado.type !== 'profissional') {
      window.location.replace('cliente.html');
    }
  }

  if (location.pathname.endsWith('/cadastro.html')) {
    const form = document.querySelector('form');
    form?.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = value(form, 'input[type="text"]');
      const email = value(form, 'input[type="email"]').toLowerCase();
      const password = value(form, 'input[type="password"]');
      const type = form.querySelector('input[name="tipo"]:checked')?.value || 'cliente';
      if (password.length < 6) return notify('A senha precisa ter pelo menos 6 caracteres.');
      const users = read(STORAGE.users);
      if (users.some(user => user.email === email)) return notify('Este e-mail já possui cadastro neste navegador.');
      const user = { name, email, password, type, phone: value(form, 'input[type="tel"]') };
      users.push(user);
      write(STORAGE.users, users);
      write(STORAGE.current, { name, email, type });
      const profile = {};
      new FormData(form).forEach((val, field) => {
        if (field !== 'senha' && field !== 'tipo') profile[field] = String(val).trim();
      });
      const profiles = read(STORAGE.profiles, {});
      profiles[email] = profile;
      write(STORAGE.profiles, profiles);
      notify('Cadastro realizado! Abrindo sua área...');
      window.setTimeout(() => goToDashboard(type), 650);
    });
  }

  if (location.pathname.endsWith('/login.html')) {
    document.querySelector('form')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const email = value(form, 'input[type="email"]').toLowerCase();
      const password = value(form, 'input[type="password"]');
      const user = read(STORAGE.users).find(item => item.email === email && item.password === password);
      if (!user) return notify('E-mail ou senha não encontrados. Faça seu cadastro primeiro.');
      write(STORAGE.current, { name: user.name, email: user.email, type: user.type });
      goToDashboard(user.type);
    });
  }

  const PROFISSIONAIS = {
    mariana: {
      nome: 'Mariana Costa', funcao: 'Designer gráfica', nota: '4,9', avaliacoes: 28, experiencia: '5 anos', preco: '250,00',
      servico: 'Identidade visual', descricao: 'Criação de identidade visual para sua marca.',
      sobre: 'Profissional de design com foco em identidade visual e comunicação digital.',
      habilidades: ['Identidade visual', 'Design digital', 'Redes sociais']
    },
    rafael: {
      nome: 'Rafael Alves', funcao: 'Suporte de tecnologia', nota: '4,8', avaliacoes: 21, experiencia: '6 anos', preco: '120,00',
      servico: 'Suporte técnico', descricao: 'Instalação, configuração e suporte para computadores e redes.',
      sobre: 'Profissional de tecnologia com foco em suporte para computadores e redes.',
      habilidades: ['Computadores', 'Redes', 'Instalação']
    },
    juliana: {
      nome: 'Juliana Santos', funcao: 'Professora particular', nota: '5,0', avaliacoes: 16, experiencia: '8 anos', preco: '90,00',
      servico: 'Aula particular', descricao: 'Aulas de reforço e acompanhamento escolar personalizado.',
      sobre: 'Professora com foco em reforço escolar e atendimento personalizado.',
      habilidades: ['Reforço escolar', 'Plano de estudos', 'Aulas online']
    },
    camila: {
      nome: 'Camila Rocha', funcao: 'Social media', nota: '4,7', avaliacoes: 19, experiencia: '4 anos', preco: '180,00',
      servico: 'Gestão de redes sociais', descricao: 'Planejamento de conteúdo e gestão de redes sociais.',
      sobre: 'Profissional de marketing com foco em pequenos negócios.',
      habilidades: ['Conteúdo', 'Calendário editorial', 'Redes sociais']
    },
    bruno: {
      nome: 'Bruno Lima', funcao: 'Personal trainer', nota: '4,9', avaliacoes: 24, experiencia: '7 anos', preco: '150,00',
      servico: 'Treino personalizado', descricao: 'Treinos personalizados e acompanhamento de atividades físicas.',
      sobre: 'Personal trainer com foco em acompanhamento individual.',
      habilidades: ['Musculação', 'Condicionamento', 'Acompanhamento']
    },
    fernanda: {
      nome: 'Fernanda Martins', funcao: 'Advogada', nota: '4,8', avaliacoes: 17, experiencia: '9 anos', preco: '300,00',
      servico: 'Consultoria jurídica', descricao: 'Orientação jurídica e análise de contratos.',
      sobre: 'Advogada com foco em orientação jurídica e contratos.',
      habilidades: ['Contratos', 'Consultoria', 'Orientação jurídica']
    },
    diego: {
      nome: 'Diego Oliveira', funcao: 'Consultor financeiro', nota: '4,6', avaliacoes: 12, experiencia: '10 anos', preco: '200,00',
      servico: 'Planejamento financeiro', descricao: 'Organização de orçamento e planejamento financeiro.',
      sobre: 'Consultor com foco em organização financeira.',
      habilidades: ['Orçamento', 'Planejamento', 'Organização']
    },
    pedro: {
      nome: 'Pedro Souza', funcao: 'Eletricista', nota: '4,9', avaliacoes: 31, experiencia: '12 anos', preco: '100,00',
      servico: 'Serviço elétrico', descricao: 'Instalações e pequenos reparos elétricos residenciais.',
      sobre: 'Eletricista com foco em instalações e reparos residenciais.',
      habilidades: ['Instalações', 'Reparos', 'Residencial']
    }
  };
  let escolhido = new URLSearchParams(location.search).get('p');
  if (!Object.keys(PROFISSIONAIS).includes(escolhido)) escolhido = 'mariana';
  const prof = PROFISSIONAIS[escolhido];
  const texto = (selector, content) => { document.querySelector(selector).textContent = content; };

  if (location.pathname.endsWith('/perfil.html')) {
    const foto = document.querySelector('.profilehead img');
    foto.src = `img/${escolhido}.jpg`;
    foto.alt = prof.nome;
    if (['rafael', 'juliana', 'camila', 'bruno', 'fernanda', 'diego', 'pedro'].includes(escolhido)) {
      document.querySelector('main').style.background = `url(img/fundo-${escolhido}.webp) center / cover no-repeat fixed`;
    }
    texto('.profilehead h1', prof.nome);
    texto('.profilehead p', prof.funcao);
    texto('.profilehead .stars', `★ ${prof.nota} (${prof.avaliacoes} avaliações)`);
    const numeros = document.querySelectorAll('.profile .grid3 b');
    [prof.nota, prof.avaliacoes, prof.experiencia].forEach((item, i) => { numeros[i].textContent = item; });
    texto('.profile section > p.muted', prof.sobre);
    document.querySelectorAll('.profile section > span').forEach((tag, i) => { tag.textContent = prof.habilidades[i]; });
    texto('.profile aside h3', prof.servico);
    texto('.profile aside p', prof.descricao);
    texto('.profile aside b', `A partir de R$ ${prof.preco}`);
    document.querySelector('.profile aside a').href = `solicitar.html?p=${escolhido}`;
  }

  // Busca e filtros dinâmicos da lista de profissionais.
  if (location.pathname.endsWith('/servicos.html')) {
    const form = document.querySelector('main form');
    const cards = [...document.querySelectorAll('.prof')];
    const params = new URLSearchParams(location.search);
    const searchInput = form?.querySelector('input[name="q"]');
    if (searchInput) searchInput.value = params.get('q') || '';
    const filter = () => {
      const term = (searchInput?.value || '').toLocaleLowerCase('pt-BR');
      const category = form?.querySelector('select[name="categoria"]')?.value || 'Todas';
      let visible = 0;
      cards.forEach(card => {
        const text = card.innerText.toLocaleLowerCase('pt-BR');
        const categoryMatch = category === 'Todas' || card.dataset.category === category;
        const match = text.includes(term) && categoryMatch;
        card.hidden = !match;
        if (match) visible++;
      });
      let empty = document.querySelector('.no-results');
      if (!empty) {
        empty = document.createElement('p');
        empty.className = 'no-results muted';
        empty.textContent = 'Nenhum profissional encontrado com esses filtros.';
        document.querySelector('.profs')?.after(empty);
      }
      empty.hidden = visible > 0;
      const orderValue = form?.querySelector('select[name="ordem"]')?.value;
      const container = document.querySelector('.profs');
      if (container && orderValue) {
        const sorted = [...cards].sort((a, b) => orderValue === 'Menor preço'
          ? Number(a.dataset.price) - Number(b.dataset.price)
          : orderValue === 'Melhor avaliação'
            ? Number(b.dataset.rating) - Number(a.dataset.rating)
            : cards.indexOf(a) - cards.indexOf(b));
        sorted.forEach(card => container.append(card));
      }
    };
    searchInput?.addEventListener('input', filter);
    form?.querySelector('select[name="categoria"]')?.addEventListener('change', filter);
    form?.addEventListener('submit', event => { event.preventDefault(); filter(); });
    const order = form?.querySelector('select[name="ordem"]');
    order?.addEventListener('change', filter);
    filter();
  }

  // Preenche endereço a partir do CEP usando a API pública ViaCEP (client-side).
  document.querySelectorAll('input[data-cep]').forEach(cepInput => {
    cepInput.addEventListener('blur', async () => {
      const cep = cepInput.value.replace(/\D/g, '');
      if (cep.length !== 8) return;
      const form = cepInput.closest('form');
      notify('Consultando CEP...');
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        if (!response.ok) throw new Error('Falha na consulta');
        const address = await response.json();
        if (address.erro) throw new Error('CEP não encontrado');
        const fields = {
          rua: address.logradouro,
          bairro: address.bairro,
          cidade: address.localidade,
          estado: address.uf
        };
        Object.entries(fields).forEach(([name, val]) => {
          const input = form?.querySelector(`[data-address="${name}"]`);
          if (input && val) input.value = val;
        });
        notify('Endereço preenchido pela API ViaCEP.');
      } catch (error) {
        notify(error.message === 'CEP não encontrado' ? error.message : 'Não foi possível consultar o CEP. Verifique sua conexão.');
      }
    });
  });

  // Persistência local de perfil do usuário atual.
  ['cliente-perfil.html', 'profissional-perfil.html'].forEach(page => {
    if (!location.pathname.endsWith(page)) return;
    const form = document.querySelector('main form');
    const user = currentUser();
    const profiles = read(STORAGE.profiles, {});
    const key = user?.email || page;
    const saved = profiles[key];
    if (saved && form) {
      Object.entries(saved).forEach(([name, val]) => {
        const input = form.querySelector(`[name="${name}"]`);
        if (input) input.value = val;
      });
    }
    form?.addEventListener('submit', event => {
      event.preventDefault();
      const data = {};
      new FormData(form).forEach((val, name) => { data[name] = val; });
      form.querySelectorAll('input, textarea, select').forEach((input, index) => {
        if (!input.name) data[`campo_${index}`] = input.value;
      });
      profiles[key] = data;
      write(STORAGE.profiles, profiles);
      notify('Perfil salvo neste navegador.');
    });
  });

  // Envio de solicitação e atualização dos painéis do cliente/profissional.
  if (location.pathname.endsWith('/solicitar.html')) {
    texto('main h1 + p', `Solicitação para ${prof.nome} · ${prof.funcao}`);
    document.querySelector('input[name="servico"]').value = prof.servico;
    document.querySelector('.btn-back').href = `perfil.html?p=${escolhido}`;
    const payment = document.querySelector('select[name="pagamento"]');
    const installments = document.querySelector('#campo-parcelas');
    const toggleInstallments = () => { installments.hidden = payment.value !== 'Parcelamento'; };
    payment?.addEventListener('change', toggleInstallments);
    if (payment) toggleInstallments();
    document.querySelector('main form')?.addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      const request = {
        id: Date.now(),
        professional: prof.nome,
        service: value(form, 'input[readonly]') || 'Serviço solicitado',
        description: value(form, 'textarea'),
        date: value(form, 'input[type="date"]'),
        time: value(form, 'input[type="time"]'),
        budget: value(form, 'input[type="number"]'),
        client: currentUser()?.name || 'Cliente visitante',
        payment: value(form, 'select[name="pagamento"]'),
        installments: value(form, 'select[name="pagamento"]') === 'Parcelamento' ? value(form, 'select[name="parcelas"]') : '',
        status: 'Pendente',
        createdAt: new Date().toISOString()
      };
      const requests = read(STORAGE.requests);
      requests.unshift(request);
      write(STORAGE.requests, requests);
      notify('Solicitação registrada neste navegador!');
      window.setTimeout(() => { window.location.href = 'cliente-solicitacoes.html'; }, 700);
    });
  }

  if (location.pathname.endsWith('/cliente-solicitacoes.html')) {
    const panel = document.querySelector('main .panel');
    const requests = read(STORAGE.requests);
    if (requests.length && panel) {
      panel.classList.remove('empty-state');
      panel.innerHTML = `<h2>Solicitações enviadas</h2>${requests.map(request => `
        <article class="request-item">
          <h3>${escapeHtml(request.service)}</h3>
          <p>${escapeHtml(request.description)}</p>
          <p class="muted">Profissional: ${escapeHtml(request.professional || 'Mariana Costa')}</p>
          <p class="muted">Data: ${escapeHtml(request.date)} às ${escapeHtml(request.time)} · Orçamento: R$ ${escapeHtml(request.budget)}</p>
          <p class="muted">Pagamento: ${escapeHtml(paymentText(request))}</p>
          <span class="status">${escapeHtml(request.status)}</span>
        </article>`).join('')}`;
    }
  }

  if (location.pathname.endsWith('/profissional-solicitacoes.html')) {
    const panel = document.querySelector('main .panel');
    const requests = read(STORAGE.requests);
    const render = () => {
      panel.classList.remove('empty-state');
      panel.innerHTML = `<h2>Solicitações recebidas</h2>${requests.map((request, index) => `
        <article class="request-item">
          <h3>${escapeHtml(request.service)}</h3>
          <p>${escapeHtml(request.description)}</p>
          <p class="muted">Cliente: ${escapeHtml(request.client)} · Data desejada: ${escapeHtml(String(request.date).split('-').reverse().join('/'))} às ${escapeHtml(request.time)}</p>
          <p><strong>Orçamento:</strong> R$ ${escapeHtml(request.budget)}</p>
          <p><strong>Pagamento:</strong> ${escapeHtml(paymentText(request))}</p>
          ${request.status === 'Pendente' ? `
          <div class="request-actions">
            <button class="btn" type="button" data-index="${index}" data-status="Aceita">Aceitar</button>
            <button class="btn light" type="button" data-index="${index}" data-status="Recusada">Recusar</button>
          </div>` : `<span class="status">${escapeHtml(request.status)}</span>`}
        </article>`).join('')}`;
    };
    if (requests.length && panel) {
      render();
      panel.addEventListener('click', event => {
        const button = event.target.closest('button[data-status]');
        if (!button) return;
        if (button.dataset.status === 'Recusada' && !window.confirm('Deseja mesmo recusar esta solicitação?')) return;
        requests[button.dataset.index].status = button.dataset.status;
        write(STORAGE.requests, requests);
        render();
        notify(`Solicitação ${button.dataset.status.toLowerCase()}.`);
      });
    }
  }

  if (location.pathname.endsWith('/profissional.html')) {
    const accepted = read(STORAGE.requests).filter(request => request.status === 'Aceita');
    const months = {};
    accepted.forEach(request => {
      const key = String(request.date || request.createdAt || '').slice(0, 7);
      if (!months[key]) months[key] = { total: 0, clients: new Set() };
      months[key].total += Number(request.budget) || 0;
      months[key].clients.add(request.client);
    });
    const keys = Object.keys(months).sort().slice(-6);
    const money = number => number.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const label = key => {
      const [year, month] = key.split('-');
      return `${month}/${year}`;
    };
    const drawChart = (selector, getValue, format) => {
      const chart = document.querySelector(selector);
      if (!chart || !keys.length) return;
      const max = Math.max(...keys.map(key => getValue(months[key])), 1);
      chart.innerHTML = keys.map(key => {
        const amount = getValue(months[key]);
        return `
        <div class="bar-col">
          <span class="bar-value">${escapeHtml(format(amount))}</span>
          <div class="bar-track"><div class="bar" style="height: ${(amount / max) * 100}%"></div></div>
          <span class="muted">${escapeHtml(label(key))}</span>
        </div>`;
      }).join('');
    };
    const total = accepted.reduce((sum, request) => sum + (Number(request.budget) || 0), 0);
    const totalPending = document.querySelector('#total-pendentes');
    if (totalPending) totalPending.textContent = read(STORAGE.requests).filter(request => request.status === 'Pendente').length;
    const totalEarned = document.querySelector('#total-ganhos');
    const totalClients = document.querySelector('#total-clientes');
    if (totalEarned) totalEarned.textContent = money(total);
    if (totalClients) totalClients.textContent = new Set(accepted.map(request => request.client)).size;
    drawChart('#grafico-ganhos', month => month.total, money);
    drawChart('#grafico-clientes', month => month.clients.size, String);
  }

  if (location.pathname.endsWith('/profissional-clientes.html')) {
    const panel = document.querySelector('main .panel');
    const clientes = {};
    read(STORAGE.requests).filter(request => request.status === 'Aceita').forEach(request => {
      if (!clientes[request.client]) clientes[request.client] = { servicos: 0, total: 0 };
      clientes[request.client].servicos += 1;
      clientes[request.client].total += Number(request.budget) || 0;
    });
    const nomes = Object.keys(clientes);
    if (nomes.length && panel) {
      panel.classList.remove('empty-state');
      panel.innerHTML = '<h2>Clientes atendidos</h2>' + nomes.map(nome => `
        <article class="request-item">
          <h3>${escapeHtml(nome)}</h3>
          <p class="muted">${clientes[nome].servicos} serviço(s) aceito(s) · Total: R$ ${clientes[nome].total}</p>
        </article>`).join('');
    }
  }

  function paymentText(request) {
    if (!request.payment) return 'Não informado';
    return request.installments ? `${request.payment} em ${request.installments} no crédito` : request.payment;
  }

  function escapeHtml(input) {
    return String(input ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  // Atualiza saudação quando há uma sessão local.
  const user = currentUser();

  const menuTopo = document.querySelector('.topnav');
  if (user && menuTopo) {
    menuTopo.querySelector('a[href="login.html"]')?.remove();
    const criarConta = menuTopo.querySelector('a[href="cadastro.html"]');
    const meuNome = document.createElement('a');
    meuNome.href = user.type === 'profissional' ? 'profissional.html' : 'cliente.html';
    meuNome.textContent = `Olá, ${user.name.split(' ')[0]}`;
    meuNome.title = 'Abrir minha área';
    const atalhos = user.type === 'profissional'
      ? [['profissional-solicitacoes.html', 'Solicitações'], ['profissional-clientes.html', 'Meus clientes']]
      : [['cliente-solicitacoes.html', 'Minhas solicitações']];
    const links = atalhos.map(([href, texto]) => {
      const atalho = document.createElement('a');
      atalho.href = href;
      atalho.textContent = texto;
      return atalho;
    });
    const sair = document.createElement('a');
    sair.href = 'index.html';
    sair.className = 'out';
    sair.textContent = 'Sair';
    sair.addEventListener('click', () => localStorage.removeItem(STORAGE.current));
    if (criarConta) criarConta.replaceWith(...links, meuNome, sair);
    else menuTopo.append(...links, meuNome, sair);
  }
  if (user && location.pathname.endsWith('/cliente.html')) {
    const heading = document.querySelector('main h1');
    if (heading) heading.textContent = `Olá, ${user.name}!`;
  }
  if (user && user.type === 'profissional' && location.pathname.endsWith('/profissional.html')) {
    const meuPerfil = read(STORAGE.profiles, {})[user.email] || {};
    document.querySelector('main h1').textContent = `Relatório de ${user.name}`;
    const cartaoPerfil = [...document.querySelectorAll('main .panel')].find(card => card.textContent.includes('Seu perfil'));
    const funcao = cartaoPerfil?.querySelector('p');
    if (funcao) funcao.textContent = meuPerfil.especialidade || 'Complete seu perfil';
  }
})();
