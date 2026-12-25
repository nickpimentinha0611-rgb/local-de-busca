(function (global) {
  'use strict';

  var Analyzer = global.VitrineScout.Analyzer;

  var THEMES = {
    emerald: {
      id: 'emerald',
      label: 'Verde Esmeralda',
      primary: '#059669',
      primaryDark: '#047857',
      accent: '#10b981',
      soft: '#ecfdf5',
      heroBg: 'linear-gradient(135deg, #064e3b 0%, #065f46 55%, #0f766e 100%)',
      heroText: '#ffffff',
      heroMuted: 'rgba(255,255,255,0.82)'
    },
    charcoal: {
      id: 'charcoal',
      label: 'Preto & Dourado',
      primary: '#b45309',
      primaryDark: '#92400e',
      accent: '#f59e0b',
      soft: '#fffbeb',
      heroBg: 'linear-gradient(135deg, #0f172a 0%, #1e293b 65%, #334155 100%)',
      heroText: '#ffffff',
      heroMuted: 'rgba(241,245,249,0.82)'
    },
    amber: {
      id: 'amber',
      label: 'Café & Terracota',
      primary: '#c2410c',
      primaryDark: '#9a3412',
      accent: '#ea580c',
      soft: '#fff7ed',
      heroBg: 'linear-gradient(135deg, #431407 0%, #7c2d12 58%, #9a3412 100%)',
      heroText: '#ffffff',
      heroMuted: 'rgba(255,237,213,0.86)'
    },
    rose: {
      id: 'rose',
      label: 'Rosé & Elegante',
      primary: '#be123c',
      primaryDark: '#9f1239',
      accent: '#f43f5e',
      soft: '#fff1f2',
      heroBg: 'linear-gradient(135deg, #4c0519 0%, #881337 58%, #be123c 100%)',
      heroText: '#ffffff',
      heroMuted: 'rgba(255,228,230,0.88)'
    },
    navy: {
      id: 'navy',
      label: 'Azul Profissional',
      primary: '#0369a1',
      primaryDark: '#075985',
      accent: '#0ea5e9',
      soft: '#f0f9ff',
      heroBg: 'linear-gradient(135deg, #0c192c 0%, #0c4a6e 60%, #0369a1 100%)',
      heroText: '#ffffff',
      heroMuted: 'rgba(224,242,254,0.86)'
    }
  };

  var NICHE_DEFAULTS = {
    barbearia: {
      theme: 'charcoal',
      cta: 'Agendar horário no WhatsApp',
      tagline: 'Estilo, precisão e atendimento sob medida para o seu visual.',
      servicesTitle: 'Serviços principais',
      services: [
        'Corte masculino (tradicional e degradê)',
        'Barba completa com toalha quente',
        'Corte + barba (combo)',
        'Acabamento e sobrancelha'
      ]
    },
    salao: {
      theme: 'rose',
      cta: 'Agendar atendimento',
      tagline: 'Cuidado completo com beleza, autoestima e atendimento personalizado.',
      servicesTitle: 'Procedimentos em destaque',
      services: [
        'Corte, escova e finalização',
        'Coloração, mechas e hidratação',
        'Manicure e pedicure',
        'Sobrancelhas e estética facial'
      ]
    },
    padaria: {
      theme: 'amber',
      cta: 'Fazer encomenda no WhatsApp',
      tagline: 'Pães frescos, cafés e encomendas preparadas com carinho todos os dias.',
      servicesTitle: 'O que você encontra aqui',
      services: [
        'Pães artesanais e fornadas diárias',
        'Bolos, tortas e doces para festas',
        'Salgados e lanches prontos',
        'Kits de café da manhã sob encomenda'
      ]
    },
    restaurante: {
      theme: 'amber',
      cta: 'Fazer pedido / Reservar',
      tagline: 'Comida bem feita, sabor marcante e atendimento ágil no bairro.',
      servicesTitle: 'Destaques do cardápio',
      services: [
        'Pratos executivos e refeições completas',
        'Opções especiais da casa',
        'Porções e bebidas geladas',
        'Retirada no balcão ou pedido direto'
      ]
    },
    oficina: {
      theme: 'navy',
      cta: 'Pedir orçamento rápido',
      tagline: 'Diagnóstico honesto, serviço garantido e agilidade para você rodar tranquilo.',
      servicesTitle: 'Serviços automotivos',
      services: [
        'Revisão preventiva e troca de óleo',
        'Freios, suspensão e direção',
        'Diagnóstico eletrônico completo',
        'Orçamento transparente pelo WhatsApp'
      ]
    },
    pet: {
      theme: 'emerald',
      cta: 'Agendar banho e tosa',
      tagline: 'Carinho, higiene e cuidado profissional para o bem-estar do seu pet.',
      servicesTitle: 'Serviços para o seu pet',
      services: [
        'Banho e tosa higiênica ou completa',
        'Hidratação e corte de unhas',
        'Rações, petiscos e acessórios',
        'Atendimento agendado sem espera'
      ]
    },
    clinica: {
      theme: 'navy',
      cta: 'Agendar consulta',
      tagline: 'Atendimento humanizado, estrutura preparada e cuidado focado na sua saúde.',
      servicesTitle: 'Atendimentos e especialidades',
      services: [
        'Avaliação e consulta inicial',
        'Acompanhamento preventivo',
        'Atendimento com hora marcada',
        'Tire dúvidas direto pelo WhatsApp'
      ]
    },
    academia: {
      theme: 'charcoal',
      cta: 'Agendar aula experimental',
      tagline: 'Treinos orientados, ambiente motivador e foco no seu resultado.',
      servicesTitle: 'Modalidades e benefícios',
      services: [
        'Acompanhamento para iniciantes e avançados',
        'Grade flexível de horários',
        'Ambiente equipado e climatizado',
        'Agende uma visita para conhecer'
      ]
    },
    moda: {
      theme: 'rose',
      cta: 'Consultar peças no WhatsApp',
      tagline: 'Peças selecionadas, estilo atual e atendimento próximo na loja física.',
      servicesTitle: 'Categorias em destaque',
      services: [
        'Novidades e coleção atual',
        'Atendimento para consultar tamanhos',
        'Troca fácil direto na loja',
        'Retirada rápida ou entrega local'
      ]
    },
    floricultura: {
      theme: 'emerald',
      cta: 'Encomendar arranjo',
      tagline: 'Flores frescas, buquês e presentes especiais para cada momento.',
      servicesTitle: 'Arranjos e presentes',
      services: [
        'Buquês personalizados',
        'Cestas de presente para ocasiões especiais',
        'Plantas e vasos decorativos',
        'Encomendas rápidas pelo WhatsApp'
      ]
    },
    moveis: {
      theme: 'amber',
      cta: 'Solicitar orçamento',
      tagline: 'Conforto, acabamento de qualidade e soluções para transformar seu ambiente.',
      servicesTitle: 'Linhas em destaque',
      services: [
        'Móveis para sala, quarto e escritório',
        'Peças e itens de decoração',
        'Consultoria para escolher medidas',
        'Solicite disponibilidade pelo WhatsApp'
      ]
    },
    servicos: {
      theme: 'navy',
      cta: 'Solicitar orçamento',
      tagline: 'Atendimento rápido, profissional e confiável para resolver o que você precisa.',
      servicesTitle: 'Como podemos ajudar',
      services: [
        'Avaliação rápida e orçamento sem compromisso',
        'Atendimento ágil na região',
        'Garantia e transparência no serviço',
        'Contato direto pelo WhatsApp'
      ]
    },
    mercado: {
      theme: 'emerald',
      cta: 'Chamar no WhatsApp',
      tagline: 'Praticidade, variedade e bom atendimento bem perto de você.',
      servicesTitle: 'Seções da loja',
      services: [
        'Produtos essenciais do dia a dia',
        'Ofertas e destaques da semana',
        'Atendimento rápido no bairro',
        'Consulte disponibilidade de entrega'
      ]
    },
    geral: {
      theme: 'emerald',
      cta: 'Falar no WhatsApp',
      tagline: 'Atendimento próximo, qualidade e praticidade para clientes da região.',
      servicesTitle: 'O que oferecemos',
      services: [
        'Atendimento personalizado para cada cliente',
        'Produtos e serviços selecionados',
        'Localização fácil e horários atualizados',
        'Orçamentos e dúvidas direto pelo WhatsApp'
      ]
    }
  };

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slugify(text) {
    return String(text || 'loja')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'loja';
  }

  function getDefaultConfig(store) {
    var profileKey = store.profileKey || 'geral';
    var niche = NICHE_DEFAULTS[profileKey] || NICHE_DEFAULTS.geral;
    var defaultMsg = 'Olá, ' + (store.name || '') + '! Encontrei vocês pelo site e gostaria de mais informações.';

    return {
      name: store.name || 'Sua Loja',
      category: store.categoryLabel || (store.analysis && store.analysis.profileLabel) || 'Comércio local',
      city: store.city || '',
      tagline: niche.tagline,
      about: 'A ' + (store.name || 'nossa loja') + ' atende' + (store.city ? ' em ' + store.city : ' a região') +
        ' oferecendo atendimento direto, agilidade e contato simples pelo WhatsApp. (Texto de exemplo — personalize antes de enviar ao cliente.)',
      servicesTitle: niche.servicesTitle,
      servicesText: niche.services.join('\n'),
      ctaText: niche.cta,
      phone: store.phone || '',
      address: store.address || '',
      openingHours: store.openingHours || '',
      socialUrl: store.socialUrl || '',
      whatsappMessage: defaultMsg,
      themeId: niche.theme || 'emerald',
      lat: store.lat || null,
      lon: store.lon || null,
      mapsUrl: Analyzer.buildGoogleMapsUrl(store)
    };
  }

  function buildOsmEmbedUrl(lat, lon) {
    if (!lat || !lon || isNaN(lat) || isNaN(lon)) return '';
    var d = 0.0055;
    var left = (Number(lon) - d).toFixed(5);
    var bottom = (Number(lat) - d).toFixed(5);
    var right = (Number(lon) + d).toFixed(5);
    var top = (Number(lat) + d).toFixed(5);
    return 'https://www.openstreetmap.org/export/embed.html?bbox=' +
      encodeURIComponent(left + ',' + bottom + ',' + right + ',' + top) +
      '&layer=mapnik&marker=' + encodeURIComponent(lat + ',' + lon);
  }

  function buildPreviewHtml(config) {
    var theme = THEMES[config.themeId] || THEMES.emerald;
    var services = String(config.servicesText || '')
      .split(/\r?\n/)
      .map(function (s) { return s.trim(); })
      .filter(Boolean);

    var waUrl = config.phone ? Analyzer.buildWhatsAppUrl(config.phone, config.whatsappMessage) : '';
    var primaryHref = waUrl || '#contato';
    var primaryTarget = waUrl ? ' target="_blank" rel="noopener"' : '';
    var primaryLabel = waUrl ? config.ctaText : 'Ver endereço e contato';
    var embedUrl = buildOsmEmbedUrl(config.lat, config.lon);
    var mapsUrl = config.mapsUrl || (config.address || config.city
      ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([config.name, config.address, config.city].filter(Boolean).join(', '))
      : '');

    var servicesCards = services.map(function (item, idx) {
      var num = String(idx + 1).padStart(2, '0');
      return (
        '<div class="sv-card">' +
          '<span class="sv-num">' + num + '</span>' +
          '<h3>' + escapeHtml(item) + '</h3>' +
          (waUrl
            ? '<a class="sv-link" href="' + escapeHtml(Analyzer.buildWhatsAppUrl(config.phone, 'Olá! Quero saber mais sobre: ' + item)) + '" target="_blank" rel="noopener">Consultar no WhatsApp →</a>'
            : '<span class="sv-muted">Consulte na loja</span>') +
        '</div>'
      );
    }).join('');

    var infoItems = [];
    if (config.address) {
      infoItems.push('<div class="ct-item"><small>Endereço</small><strong>' + escapeHtml(config.address) + (config.city ? ' — ' + escapeHtml(config.city) : '') + '</strong></div>');
    } else if (config.city) {
      infoItems.push('<div class="ct-item"><small>Cidade</small><strong>' + escapeHtml(config.city) + '</strong></div>');
    }
    if (config.openingHours) {
      infoItems.push('<div class="ct-item"><small>Horário de atendimento</small><strong>' + escapeHtml(config.openingHours) + '</strong></div>');
    }
    if (config.phone) {
      infoItems.push('<div class="ct-item"><small>Telefone / WhatsApp</small><strong>' + escapeHtml(config.phone) + '</strong></div>');
    }
    if (config.socialUrl) {
      infoItems.push('<div class="ct-item"><small>Rede social</small><a href="' + escapeHtml(config.socialUrl) + '" target="_blank" rel="noopener">' + escapeHtml(Analyzer.extractHostname(config.socialUrl) || 'Abrir perfil') + ' ↗</a></div>');
    }
    if (!infoItems.length) {
      infoItems.push('<div class="ct-item"><small>Contato</small><strong>Adicione endereço, horário ou telefone na prévia.</strong></div>');
    }

    var mapHtml = embedUrl
      ? '<div class="map-wrap"><iframe title="Mapa de localização" src="' + escapeHtml(embedUrl) + '" loading="lazy"></iframe></div>'
      : '';

    var waFloat = waUrl
      ? '<a class="wa-float" href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">WhatsApp</a>'
      : '';

    return '<!DOCTYPE html>\n' +
'<html lang="pt-BR">\n' +
'<head>\n' +
'  <meta charset="UTF-8" />\n' +
'  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
'  <title>' + escapeHtml(config.name) + (config.city ? ' — ' + escapeHtml(config.city) : '') + '</title>\n' +
'  <link rel="preconnect" href="https://fonts.googleapis.com" />\n' +
'  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n' +
'  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />\n' +
'  <style>\n' +
'    :root {\n' +
'      --primary: ' + theme.primary + ';\n' +
'      --primary-dark: ' + theme.primaryDark + ';\n' +
'      --accent: ' + theme.accent + ';\n' +
'      --soft: ' + theme.soft + ';\n' +
'      --ink: #0f172a;\n' +
'      --muted: #475569;\n' +
'      --line: #e2e8f0;\n' +
'      --bg: #f8fafc;\n' +
'    }\n' +
'    * { box-sizing: border-box; }\n' +
'    html { scroll-behavior: smooth; }\n' +
'    body { margin: 0; font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif; color: var(--ink); background: #fff; line-height: 1.55; }\n' +
'    a { color: inherit; text-decoration: none; }\n' +
'    .wrap { max-width: 1040px; margin: 0 auto; padding: 0 20px; }\n' +
'    .hdr { position: sticky; top: 0; z-index: 20; background: rgba(255,255,255,.94); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }\n' +
'    .hdr-in { min-height: 66px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }\n' +
'    .logo { font-weight: 800; font-size: 17px; letter-spacing: -.02em; color: var(--ink); }\n' +
'    .nav { display: flex; align-items: center; gap: 18px; font-size: 13.5px; font-weight: 600; color: var(--muted); }\n' +
'    .nav a:hover { color: var(--primary); }\n' +
'    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 22px; border-radius: 10px; font-weight: 700; font-size: 14px; transition: .16s ease; cursor: pointer; border: 0; }\n' +
'    .btn-sm { padding: 9px 15px; font-size: 13px; }\n' +
'    .btn-primary { background: var(--primary); color: #fff; box-shadow: 0 6px 18px rgba(15,23,42,.16); }\n' +
'    .btn-primary:hover { background: var(--primary-dark); transform: translateY(-1px); }\n' +
'    .btn-light { background: #fff; color: #0f172a; }\n' +
'    .btn-light:hover { background: #f1f5f9; transform: translateY(-1px); }\n' +
'    .btn-ghost { background: rgba(255,255,255,.12); color: #fff; border: 1px solid rgba(255,255,255,.28); }\n' +
'    .btn-ghost:hover { background: rgba(255,255,255,.2); }\n' +
'    .btn-outline { background: #fff; color: var(--ink); border: 1px solid #cbd5e1; }\n' +
'    .btn-outline:hover { border-color: var(--primary); color: var(--primary); }\n' +
'    .hero { background: ' + theme.heroBg + '; color: ' + theme.heroText + '; padding: 68px 0 74px; }\n' +
'    .pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.24); margin-bottom: 18px; }\n' +
'    .hero h1 { margin: 0; font-size: clamp(30px, 5vw, 48px); line-height: 1.12; letter-spacing: -.03em; max-width: 720px; }\n' +
'    .hero p { margin: 16px 0 28px; font-size: 16.5px; color: ' + theme.heroMuted + '; max-width: 600px; }\n' +
'    .hero-cta { display: flex; flex-wrap: wrap; gap: 12px; }\n' +
'    .sec { padding: 62px 0; }\n' +
'    .sec-alt { background: var(--bg); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }\n' +
'    .sec-eyebrow { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; color: var(--primary); margin-bottom: 6px; }\n' +
'    .sec h2 { margin: 0 0 10px; font-size: clamp(24px, 3.2vw, 32px); letter-spacing: -.02em; }\n' +
'    .sec-lead { margin: 0 0 28px; color: var(--muted); max-width: 620px; font-size: 15px; }\n' +
'    .sv-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }\n' +
'    .sv-card { background: #fff; border: 1px solid var(--line); border-radius: 14px; padding: 20px; display: flex; flex-direction: column; gap: 10px; transition: .15s ease; }\n' +
'    .sv-card:hover { border-color: var(--primary); box-shadow: 0 10px 26px rgba(15,23,42,.06); transform: translateY(-2px); }\n' +
'    .sv-num { font-size: 12px; font-weight: 800; color: var(--primary); background: var(--soft); width: 32px; height: 32px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; }\n' +
'    .sv-card h3 { margin: 0; font-size: 16px; line-height: 1.35; }\n' +
'    .sv-link { font-size: 13px; font-weight: 700; color: var(--primary); margin-top: auto; }\n' +
'    .sv-muted { font-size: 12.5px; color: var(--muted); margin-top: auto; }\n' +
'    .ct-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; align-items: stretch; }\n' +
'    .ct-card { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 24px; display: flex; flex-direction: column; gap: 16px; }\n' +
'    .ct-item small { display: block; font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--muted); margin-bottom: 2px; }\n' +
'    .ct-item strong, .ct-item a { font-size: 15px; color: var(--ink); }\n' +
'    .ct-item a { color: var(--primary); font-weight: 700; }\n' +
'    .ct-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 8px; }\n' +
'    .map-wrap { border-radius: 16px; overflow: hidden; border: 1px solid var(--line); min-height: 290px; background: #e2e8f0; }\n' +
'    .map-wrap iframe { width: 100%; height: 100%; min-height: 290px; border: 0; display: block; }\n' +
'    .banner { background: var(--soft); border: 1px solid var(--line); border-radius: 18px; padding: 32px; display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }\n' +
'    .banner h3 { margin: 0 0 6px; font-size: 22px; letter-spacing: -.02em; }\n' +
'    .banner p { margin: 0; color: var(--muted); font-size: 14.5px; max-width: 520px; }\n' +
'    .ftr { border-top: 1px solid var(--line); padding: 26px 0; color: var(--muted); font-size: 13px; text-align: center; }\n' +
'    .wa-float { position: fixed; right: 18px; bottom: 18px; z-index: 30; background: #16a34a; color: #fff; font-weight: 700; font-size: 13.5px; padding: 12px 18px; border-radius: 999px; box-shadow: 0 10px 24px rgba(22,163,74,.38); }\n' +
'    .wa-float:hover { background: #15803d; }\n' +
'    @media (max-width: 760px) { .nav a.hide-sm { display: none; } .ct-grid { grid-template-columns: 1fr; } .hero { padding: 48px 0 54px; } .sec { padding: 44px 0; } }\n' +
'  </style>\n' +
'</head>\n' +
'<body>\n' +
'  <header class="hdr">\n' +
'    <div class="wrap hdr-in">\n' +
'      <a href="#inicio" class="logo">' + escapeHtml(config.name) + '</a>\n' +
'      <nav class="nav">\n' +
'        <a href="#servicos" class="hide-sm">Serviços</a>\n' +
'        <a href="#sobre" class="hide-sm">Sobre</a>\n' +
'        <a href="#contato" class="hide-sm">Contato</a>\n' +
'        <a href="' + escapeHtml(primaryHref) + '"' + primaryTarget + ' class="btn btn-primary btn-sm">' + (waUrl ? 'WhatsApp' : 'Contato') + '</a>\n' +
'      </nav>\n' +
'    </div>\n' +
'  </header>\n' +
'\n' +
'  <main>\n' +
'    <section class="hero" id="inicio">\n' +
'      <div class="wrap">\n' +
'        <span class="pill">' + escapeHtml(config.category) + (config.city ? ' · ' + escapeHtml(config.city) : '') + '</span>\n' +
'        <h1>' + escapeHtml(config.name) + '</h1>\n' +
'        <p>' + escapeHtml(config.tagline) + '</p>\n' +
'        <div class="hero-cta">\n' +
'          <a href="' + escapeHtml(primaryHref) + '"' + primaryTarget + ' class="btn btn-light">' + escapeHtml(primaryLabel) + '</a>\n' +
'          <a href="#servicos" class="btn btn-ghost">Ver detalhes</a>\n' +
'        </div>\n' +
'      </div>\n' +
'    </section>\n' +
'\n' +
'    <section class="sec" id="servicos">\n' +
'      <div class="wrap">\n' +
'        <div class="sec-eyebrow">Destaque</div>\n' +
'        <h2>' + escapeHtml(config.servicesTitle) + '</h2>\n' +
'        <p class="sec-lead">Confira os principais serviços e fale diretamente com nossa equipe para tirar dúvidas ou combinar atendimento.</p>\n' +
'        <div class="sv-grid">' + servicesCards + '</div>\n' +
'      </div>\n' +
'    </section>\n' +
'\n' +
'    <section class="sec sec-alt" id="sobre">\n' +
'      <div class="wrap">\n' +
'        <div class="banner">\n' +
'          <div>\n' +
'            <div class="sec-eyebrow">Sobre nós</div>\n' +
'            <h3>Atendimento direto em ' + escapeHtml(config.city || 'sua região') + '</h3>\n' +
'            <p>' + escapeHtml(config.about) + '</p>\n' +
'          </div>\n' +
'          <a href="' + escapeHtml(primaryHref) + '"' + primaryTarget + ' class="btn btn-primary">' + escapeHtml(primaryLabel) + '</a>\n' +
'        </div>\n' +
'      </div>\n' +
'    </section>\n' +
'\n' +
'    <section class="sec" id="contato">\n' +
'      <div class="wrap">\n' +
'        <div class="sec-eyebrow">Localização & Contato</div>\n' +
'        <h2>Onde estamos</h2>\n' +
'        <p class="sec-lead">Venha fazer uma visita ou mande uma mensagem para ser atendido com rapidez.</p>\n' +
'        <div class="' + (embedUrl ? 'ct-grid' : '') + '">\n' +
'          <div class="ct-card">\n' +
'            ' + infoItems.join('\n            ') + '\n' +
'            <div class="ct-actions">\n' +
'              ' + (waUrl ? '<a class="btn btn-primary btn-sm" href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener">Chamar no WhatsApp</a>' : '') + '\n' +
'              ' + (mapsUrl ? '<a class="btn btn-outline btn-sm" href="' + escapeHtml(mapsUrl) + '" target="_blank" rel="noopener">Abrir no Google Maps</a>' : '') + '\n' +
'            </div>\n' +
'          </div>\n' +
'          ' + mapHtml + '\n' +
'        </div>\n' +
'      </div>\n' +
'    </section>\n' +
'  </main>\n' +
'\n' +
'  <footer class="ftr">\n' +
'    <div class="wrap">\n' +
'      <strong>' + escapeHtml(config.name) + '</strong>' + (config.city ? ' · ' + escapeHtml(config.city) : '') + ' — Site de apresentação\n' +
'    </div>\n' +
'  </footer>\n' +
'\n' +
'  ' + waFloat + '\n' +
'</body>\n' +
'</html>';
  }

  global.VitrineScout = global.VitrineScout || {};
  global.VitrineScout.Preview = {
    THEMES: THEMES,
    slugify: slugify,
    getDefaultConfig: getDefaultConfig,
    buildPreviewHtml: buildPreviewHtml
  };
})(window);
