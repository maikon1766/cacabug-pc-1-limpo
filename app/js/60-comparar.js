/* =========================================================================
   Caça-Bug — 60-comparar.js
   ⚖️ Comparar versões: escolha 2 ou mais projetos guardados e veja
     - a tabela de RECURSOS por versão (IA, voz, PDF, Word, DJEN…) ✓ / —
     - arquivos: só numa, só na outra, mudaram, iguais
     - funções, rotas e telas que existem numa versão e faltam na outra
   Serve para saber o que dá para APROVEITAR de cada versão.
   ========================================================================= */
(function (SK) {
  'use strict';
  const dec = new TextDecoder();
  const TEXTO = /\.(html?|js|mjs|cjs|jsx|ts|tsx|json|css|md|txt|yml|yaml|vue|svelte|py|java|kt)$/i;
  const IGNORAR = /(^|\/)(node_modules|\.git|dist|build|\.expo|\.cache|\.local|\.replit-artifact)\/|package-lock\.json$|pnpm-lock\.yaml$|yarn\.lock$|\.min\.(js|css)$|\.map$/;

  // Recursos que interessam para decidir o que aproveitar
  const RECURSOS = [
    ['🤖 IA (chat)', /openai|anthropic|generativelanguage|groq\.com|openrouter|ollama|\/chat\/completions|gemini/i],
    ['🗣️ Ler em voz (TTS)', /speechSynthesis|expo-speech|SpeechSynthesisUtterance/],
    ['🎤 Ditado por voz', /SpeechRecognition|webkitSpeechRecognition|expo-speech-recognition/],
    ['📄 Ler PDF', /pdfjs|pdf\.js|getDocument\(|pdf-parse/i],
    ['🧾 Gerar PDF', /jspdf|pdfmake|pdf-lib|html2pdf|window\.print\(/i],
    ['📝 Word (.docx)', /docx|mammoth|\.docx/i],
    ['📊 Planilha (Excel)', /xlsx|sheetjs|exceljs/i],
    ['🗜️ ZIP', /jszip|JSZip|fflate|adm-zip/],
    ['🔍 OCR (ler imagem)', /tesseract/i],
    ['🐙 GitHub', /api\.github\.com|octokit/i],
    ['⚖️ DJEN / comunicações', /djen|comunicaapi|comunica\.pje/i],
    ['🏦 BCB / índices', /api\.bcb\.gov\.br|bcdata|sgs\./i],
    ['🧮 Cálculo judicial', /juros|correção|correcao|honor[aá]rios|INPC|IPCA|SELIC/i],
    ['🗄️ Banco online', /supabase|firebase|neon\.tech|postgres|DATABASE_URL|mongodb/i],
    ['💾 Guarda no aparelho', /indexedDB|localStorage|AsyncStorage|expo-sqlite/],
    ['📷 Câmera', /getUserMedia|expo-camera|capture=/],
    ['📱 PWA / offline', /serviceWorker|manifest\.json|webmanifest/],
    ['🖥️ Servidor (Express)', /express\(|from ['"]express['"]|require\(['"]express['"]\)|app\.listen\(/],
    ['💻 Terminal', /xterm|WebContainer|@webcontainer|child_process/],
    ['🔁 Replit', /\.replit|REPL_ID|REPLIT_|replit\.dev|@replit/],
  ];

  function raizComum(nomes) {
    const p = nomes.map((n) => n.split('/'));
    if (!p.length || p.some((x) => x.length < 2)) return '';
    return p.every((x) => x[0] === p[0][0]) ? p[0][0] + '/' : '';
  }
  async function indice(id) {
    const reg = await SK.projeto.pegar(id);
    const entradas = await SK.projeto.entradasDe(id);
    const raiz = raizComum(entradas.map((e) => e.name));
    const arquivos = new Map(); // caminho -> { tam, hash, texto }
    const funcs = new Map(), rotas = new Map(), telas = new Map();
    const rec = new Set();
    for (const e of entradas) {
      const c = e.name.slice(raiz.length);
      if (!c || IGNORAR.test(c)) continue;
      const ehTexto = TEXTO.test(c) && e.data.length < 4e6;
      const t = ehTexto ? dec.decode(e.data) : '';
      arquivos.set(c, { tam: e.data.length, hash: SK.zip.crc32(e.data), texto: t });
      if (!ehTexto) continue;
      for (const [nome, re] of RECURSOS) if (!rec.has(nome) && re.test(t)) rec.add(nome);
      let m;
      const reF = /(?:function\s+([A-Za-z_$][\w$]{2,})\s*\(|(?:const|let|var)\s+([A-Za-z_$][\w$]{2,})\s*=\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>)/g;
      while ((m = reF.exec(t))) { const n = m[1] || m[2]; if (!funcs.has(n)) funcs.set(n, c); }
      const reR = /\b(?:app|router|r)\.(get|post|put|patch|delete)\(\s*["'`]([^"'`]+)["'`]/g;
      while ((m = reR.exec(t))) { const k = m[1].toUpperCase() + ' ' + m[2]; if (!rotas.has(k)) rotas.set(k, c); }
      const reT = /<title>([^<]{2,80})<\/title>|<Route\s[^>]*path=["']([^"']+)["']|Tabs\.Screen\s+name=["']([^"']+)["']|<h1[^>]*>([^<]{3,60})<\/h1>/g;
      while ((m = reT.exec(t))) { const k = (m[1] || m[2] || m[3] || m[4]).trim(); if (k && !telas.has(k)) telas.set(k, c); }
    }
    return { id, nome: reg.nome, data: reg.data, arquivos, funcs, rotas, telas, rec };
  }

  function difLinhas(a, b) {
    // conta linhas novas/removidas (aproximado, por "saco de linhas")
    const ca = new Map(); for (const l of a.split('\n')) { const k = l.trim(); if (k) ca.set(k, (ca.get(k) || 0) + 1); }
    let mais = 0, menos = 0;
    const cb = new Map(); for (const l of b.split('\n')) { const k = l.trim(); if (k) cb.set(k, (cb.get(k) || 0) + 1); }
    for (const [k, n] of cb) mais += Math.max(0, n - (ca.get(k) || 0));
    for (const [k, n] of ca) menos += Math.max(0, n - (cb.get(k) || 0));
    return { mais, menos };
  }
  const soEm = (A, B) => [...A.keys()].filter((k) => !B.has(k)).sort();

  async function comparar(ids) {
    const V = [];
    for (const id of ids) V.push(await indice(id));
    const R = { V, versoes: V.map((v) => ({ id: v.id, nome: v.nome, nArq: v.arquivos.size, nFunc: v.funcs.size })), recursos: [], pares: [] };
    const todos = RECURSOS.map(([n]) => n).filter((n) => V.some((v) => v.rec.has(n)));
    R.recursos = todos.map((n) => ({ nome: n, tem: V.map((v) => v.rec.has(n)) }));
    // comparação detalhada: a primeira contra cada uma das outras
    const A = V[0];
    for (const B of V.slice(1)) {
      const mudaram = [];
      let iguais = 0;
      for (const [c, a] of A.arquivos) {
        const b = B.arquivos.get(c);
        if (!b) continue;
        if (a.hash === b.hash) { iguais++; continue; }
        mudaram.push(Object.assign({ caminho: c }, a.texto || b.texto ? difLinhas(a.texto, b.texto) : { mais: 0, menos: 0 }));
      }
      mudaram.sort((x, y) => (y.mais + y.menos) - (x.mais + x.menos));
      R.pares.push({
        a: A.nome, b: B.nome, iB: V.indexOf(B),
        soA: soEm(A.arquivos, B.arquivos), soB: soEm(B.arquivos, A.arquivos), mudaram, iguais,
        funcSoA: soEm(A.funcs, B.funcs).map((n) => ({ n, c: A.funcs.get(n) })), funcSoB: soEm(B.funcs, A.funcs).map((n) => ({ n, c: B.funcs.get(n) })),
        rotaSoA: soEm(A.rotas, B.rotas), rotaSoB: soEm(B.rotas, A.rotas),
        telaSoA: soEm(A.telas, B.telas), telaSoB: soEm(B.telas, A.telas),
      });
    }
    return R;
  }

  function textoRelatorio(R) {
    const L = [];
    L.push('COMPARAÇÃO DE VERSÕES — Caça-Bug');
    L.push('Data: ' + new Date().toLocaleString('pt-BR'));
    L.push('Versões: ' + R.versoes.map((v, i) => (i + 1) + ') ' + v.nome + ' (' + v.nArq + ' arquivos, ' + v.nFunc + ' funções)').join('  '));
    L.push('', 'RECURSOS POR VERSÃO');
    for (const r of R.recursos) L.push('  ' + r.nome.padEnd(26) + r.tem.map((t) => (t ? '✓' : '—')).join('   '));
    for (const p of R.pares) {
      L.push('', '═'.repeat(60), p.a + '  ×  ' + p.b, '═'.repeat(60));
      L.push('Arquivos iguais: ' + p.iguais + ' · mudaram: ' + p.mudaram.length + ' · só na 1ª: ' + p.soA.length + ' · só na 2ª: ' + p.soB.length);
      const bloco = (titulo, lista, fmt) => { if (!lista.length) return; L.push('', titulo + ' (' + lista.length + ')'); for (const x of lista) L.push('  - ' + (fmt ? fmt(x) : x)); };
      bloco('Só em ' + p.a + ' — arquivos', p.soA);
      bloco('Só em ' + p.b + ' — arquivos', p.soB);
      bloco('Mudaram (linhas + / −)', p.mudaram, (m) => m.caminho + '  (+' + m.mais + ' / −' + m.menos + ')');
      bloco('Funções que só ' + p.a + ' tem', p.funcSoA, (f) => f.n + '  [' + f.c + ']');
      bloco('Funções que só ' + p.b + ' tem', p.funcSoB, (f) => f.n + '  [' + f.c + ']');
      bloco('Rotas de servidor só em ' + p.a, p.rotaSoA);
      bloco('Rotas de servidor só em ' + p.b, p.rotaSoB);
      bloco('Telas/títulos só em ' + p.a, p.telaSoA);
      bloco('Telas/títulos só em ' + p.b, p.telaSoB);
    }
    return L.join('\n');
  }

  // ── Tela ─────────────────────────────────────────────────────────────────────
  let ultimo = null;
  async function montar(box) {
    const lista = await SK.projeto.listar();
    if (lista.length < 2) {
      box.innerHTML = '<div class="vazio">Para comparar, guarde pelo menos <b>2 versões</b> na aba 📁 Projetos (importe os .zip de cada versão).</div>';
      return;
    }
    box.innerHTML =
      '<p class="muted">Marque as versões (a <b>primeira marcada</b> é a base; as outras são comparadas com ela).</p>' +
      '<div class="stack" id="cmp-lista">' + lista.map((p) => '<label class="chk-linha"><input type="checkbox" value="' + p.id + '"> <span><b>' + SK.esc(p.nome) + '</b><br><span class="muted small">' + SK.fmt(p.nArquivos) + ' arquivos · ' + new Date(p.data).toLocaleDateString('pt-BR') + '</span></span></label>').join('') + '</div>' +
      '<div class="row wrap"><button class="btn primary" id="cmp-ir">⚖️ Comparar</button><button class="btn" id="cmp-guia">🎬 Como usar</button><button class="btn" id="cmp-lab">🔬 Abrir as 2 no Projeto Lab</button></div>' +
      '<div id="cmp-res" class="stack"></div>';
    const ordem = [];
    box.querySelectorAll('#cmp-lista input').forEach((c) => c.addEventListener('change', () => {
      const i = ordem.indexOf(c.value); if (c.checked && i < 0) ordem.push(c.value); if (!c.checked && i >= 0) ordem.splice(i, 1);
    }));
    SK.$('#cmp-guia', box).onclick = guia;
    SK.$('#cmp-lab', box).onclick = () => {
      if (ordem.length !== 2) { SK.toast('Para o Projeto Lab, marque exatamente 2 versões.', 'error'); return; }
      SK.ferramentas.abrirComparacao(ordem[0], ordem[1]);
    };
    SK.$('#cmp-ir', box).onclick = async () => {
      if (ordem.length < 2) { SK.toast('Marque pelo menos 2 versões.', 'error'); return; }
      const res = SK.$('#cmp-res', box);
      res.innerHTML = '<p class="muted">⏳ Comparando…</p>';
      try { ultimo = await comparar(ordem.slice(0, 6)); res.innerHTML = html(ultimo); ligar(res); }
      catch (e) { res.innerHTML = '<p class="erro">❌ ' + SK.esc(e.message) + '</p>'; }
    };
  }

  function html(R) {
    const cab = '<tr><th>Recurso</th>' + R.versoes.map((v, i) => '<th title="' + SK.esc(v.nome) + '">' + (i + 1) + '</th>').join('') + '</tr>';
    const linhas = R.recursos.map((r) => {
      const dif = r.tem.some((t) => t) && !r.tem.every((t) => t);
      return '<tr' + (dif ? ' class="dif"' : '') + '><td>' + SK.esc(r.nome) + '</td>' + r.tem.map((t) => '<td class="c">' + (t ? '✓' : '—') + '</td>').join('') + '</tr>';
    }).join('');
    let s = '<div class="card"><h3>Recursos por versão</h3><p class="muted small">' + R.versoes.map((v, i) => (i + 1) + ' = ' + SK.esc(v.nome)).join(' · ') + '. Linhas em destaque: existe numa e falta noutra.</p><div class="tabela-rolar"><table class="tab">' + cab + linhas + '</table></div></div>';
    for (const p of R.pares) {
      const det = (titulo, lista, fmt, aberto) => lista.length ? '<details' + (aberto ? ' open' : '') + '><summary>' + titulo + ' <b>(' + lista.length + ')</b></summary><ul class="lista">' + lista.slice(0, 400).map((x) => '<li>' + (fmt ? fmt(x) : SK.esc(x)) + '</li>').join('') + (lista.length > 400 ? '<li class="muted">… e mais ' + (lista.length - 400) + ' (veja no relatório completo)</li>' : '') + '</ul></details>' : '';
      s += '<div class="card"><h3>' + SK.esc(p.a) + ' × ' + SK.esc(p.b) + '</h3>' +
        '<p class="muted small">Iguais: ' + p.iguais + ' · mudaram: ' + p.mudaram.length + ' · só na 1ª: ' + p.soA.length + ' · só na 2ª: ' + p.soB.length + '</p>' +
        det('🟢 Funções que só a 2ª tem (o que ela tem a mais)', p.funcSoB, (f) => '<code>' + SK.esc(f.n) + '</code> <span class="muted small">' + SK.esc(f.c) + '</span>', true) +
        det('🟠 Funções que só a 1ª tem (o que a 2ª perdeu)', p.funcSoA, (f) => '<code>' + SK.esc(f.n) + '</code> <span class="muted small">' + SK.esc(f.c) + '</span>', true) +
        det('Telas/títulos só na 2ª', p.telaSoB) + det('Telas/títulos só na 1ª', p.telaSoA) +
        det('Rotas de servidor só na 2ª', p.rotaSoB) + det('Rotas de servidor só na 1ª', p.rotaSoA) +
        det('Arquivos só na 2ª — ⬅ toque para levar para a 1ª', p.soB, (c) => '<button class="link-dif" data-levar="' + p.iB + ':0" data-c="' + SK.esc(c) + '">⬅ ' + SK.esc(c) + '</button>') +
        det('Arquivos só na 1ª — ➡ toque para levar para a 2ª', p.soA, (c) => '<button class="link-dif" data-levar="0:' + p.iB + '" data-c="' + SK.esc(c) + '">➡ ' + SK.esc(c) + '</button>') +
        det('Arquivos que mudaram — toque para ver linha por linha', p.mudaram, (m) => '<button class="link-dif" data-dif="' + p.iB + '" data-c="' + SK.esc(m.caminho) + '">' + SK.esc(m.caminho) + '</button> <span class="muted small"><span class="mais">+' + m.mais + '</span> / <span class="menos">−' + m.menos + '</span></span>', true) +
        '</div>';
    }
    s += '<div class="row wrap"><button class="btn primary" data-a="guardar">📌 Guardar relatório</button><button class="btn" data-a="copiar">Copiar</button><button class="btn" data-a="baixar">⤓ Baixar .txt</button></div>';
    return s;
  }
  function ligar(res) {
    res.querySelectorAll('[data-dif]').forEach((b) => b.onclick = () => verDiferenca(+b.dataset.dif, b.dataset.c));
    res.querySelectorAll('[data-levar]').forEach((b) => b.onclick = () => { const [de, para] = b.dataset.levar.split(':').map(Number); levar(de, para, [b.dataset.c]).catch((e) => SK.toast('❌ ' + e.message, 'error')); });
    res.querySelectorAll('[data-a]').forEach((b) => b.onclick = async () => {
      const t = textoRelatorio(ultimo);
      const nome = 'comparacao-' + ultimo.versoes.map((v) => v.nome).join('-x-').replace(/[^\w\-]+/g, '_').slice(0, 80) + '.txt';
      if (b.dataset.a === 'copiar') SK.copy(t);
      if (b.dataset.a === 'baixar') SK.download(nome, t);
      if (b.dataset.a === 'guardar') { await SK.relatorios.guardar({ ferramenta: '⚖️ Comparar versões', projeto: ultimo.versoes[0].id, projetoNome: ultimo.versoes.map((v) => v.nome).join(' × '), texto: t }); }
    });
  }

  // ── Diferença linha por linha (verde = linha nova na 2ª, vermelho = linha que saiu) ──
  function verDiferenca(iB, caminho) {
    const A = ultimo.V[0], B = ultimo.V[iB];
    const ta = (A.arquivos.get(caminho) || {}).texto || '', tb = (B.arquivos.get(caminho) || {}).texto || '';
    const wrap = document.createElement('div');
    wrap.className = 'dif-tela';
    let corpo = '';
    let mais = 0, menos = 0;
    if (!ta && !tb) corpo = '<p class="muted">Arquivo que não é texto (imagem, fonte…): só dá para saber que mudou.</p>';
    else if (!window.Diff) corpo = '<p class="erro">O comparador de linhas não carregou (falta lib/diff.min.js).</p>';
    else {
      const partes = window.Diff.diffLines(ta, tb);
      const out = [];
      let la = 1, lb = 1;
      partes.forEach((p, i) => {
        const linhas = p.value.replace(/\n$/, '').split('\n');
        if (p.added) { mais += linhas.length; linhas.forEach((l) => out.push('<div class="dl add"><span class="nl">' + (lb++) + '</span>+ ' + SK.esc(l) + '</div>')); }
        else if (p.removed) { menos += linhas.length; linhas.forEach((l) => out.push('<div class="dl del"><span class="nl">' + (la++) + '</span>− ' + SK.esc(l) + '</div>')); }
        else {
          const ctx = 3, n = linhas.length;
          const mostra = (j) => out.push('<div class="dl"><span class="nl">' + (lb + j) + '</span>  ' + SK.esc(linhas[j]) + '</div>');
          if (n <= ctx * 2 + 1 || (i === 0 && n <= ctx) ) { for (let j = 0; j < n; j++) mostra(j); }
          else {
            if (i > 0) for (let j = 0; j < ctx; j++) mostra(j);
            out.push('<div class="dl pulo">… ' + SK.fmt(n - (i > 0 ? ctx : 0) - (i < partes.length - 1 ? ctx : 0)) + ' linhas iguais …</div>');
            if (i < partes.length - 1) for (let j = n - ctx; j < n; j++) mostra(j);
          }
          la += n; lb += n;
        }
      });
      corpo = mais + menos ? '<div class="dif-cod">' + out.join('') + '</div>' : '<p class="muted">O texto é igual (só mudou espaço ou o fim das linhas).</p>';
    }
    wrap.innerHTML = '<div class="dif-barra"><button class="btn small" data-x="fechar">← Voltar</button><b class="grow">' + SK.esc(caminho) + '</b></div>' +
      '<p class="muted small" style="margin:6px 12px">1ª = ' + SK.esc(A.nome) + ' · 2ª = ' + SK.esc(B.nome) + ' · <span class="mais">+' + mais + ' linhas novas</span> · <span class="menos">−' + menos + ' linhas que saíram</span></p>' +
      corpo + '<div class="row wrap" style="margin:10px 12px"><button class="btn small primary" data-x="levarAB" title="Faz uma CÓPIA da 2ª com este arquivo da 1ª (o original fica intacto)">➡ Levar este arquivo da 1ª para a 2ª</button><button class="btn small" data-x="levarBA">⬅ Levar da 2ª para a 1ª</button><button class="btn small" data-x="iaJuntar" title="Manda as duas versões deste arquivo para o chat da aba 🤖 IA juntar">🤖 Juntar com a IA</button></div><div class="row wrap" style="margin:0 12px 10px"><button class="btn small" data-x="copiarA">Copiar da 1ª</button><button class="btn small" data-x="copiarB">Copiar da 2ª</button><button class="btn small" data-x="baixarB">⤓ Baixar o da 2ª</button></div>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => {
      const x = e.target.closest('[data-x]'); if (!x) return;
      if (x.dataset.x === 'fechar') wrap.remove();
      if (x.dataset.x === 'copiarA') SK.copy(ta);
      if (x.dataset.x === 'copiarB') SK.copy(tb);
      if (x.dataset.x === 'baixarB') SK.download(caminho.split('/').pop(), tb);
      if (x.dataset.x === 'levarAB') levar(0, iB, [caminho]).catch((e) => SK.toast('❌ ' + e.message, 'error'));
      if (x.dataset.x === 'levarBA') levar(iB, 0, [caminho]).catch((e) => SK.toast('❌ ' + e.message, 'error'));
      if (x.dataset.x === 'iaJuntar') juntarComIA(iB, caminho, ta, tb).catch((e) => SK.toast('❌ ' + e.message, 'error'));
    });
  }

  // ── 🧬 2.54: levar arquivo(s) de uma versão para a outra — sempre numa CÓPIA nova (o original nunca muda) ──
  async function levar(deI, paraI, caminhos) {
    const De = ultimo.V[deI], Para = ultimo.V[paraI];
    if (!De || !Para) throw new Error('versão não encontrada');
    const eDe = await SK.projeto.entradasDe(De.id), rDe = raizComum(eDe.map((e) => e.name));
    const ePara = await SK.projeto.entradasDe(Para.id), rPara = raizComum(ePara.map((e) => e.name));
    const novas = ePara.map((e) => ({ name: e.name, data: e.data }));
    let feitos = 0;
    for (const c of caminhos) {
      const origem = eDe.find((e) => e.name === rDe + c); if (!origem) continue;
      const alvo = rPara + c, i = novas.findIndex((e) => e.name === alvo);
      if (i >= 0) novas[i] = { name: alvo, data: origem.data }; else novas.push({ name: alvo, data: origem.data });
      feitos++;
    }
    if (!feitos) throw new Error('não achei o arquivo na versão de origem');
    const curto = caminhos.length === 1 ? caminhos[0].split('/').pop() : caminhos.length + ' arquivos';
    const zip = await SK.zip.write(novas);
    const reg = await SK.projeto.guardarCopia((Para.nome + ' + ' + curto + ' (de ' + De.nome + ')').slice(0, 120), zip, 'transplante');
    SK.toast('🧬 Pronto: nova versão "' + reg.nome + '" guardada em 📁 Projetos (a ' + Para.nome + ' original ficou intacta).', 'ok');
    return reg;
  }
  // ── 🤖 juntar com a IA: manda as 2 versões do arquivo + o pedido para o chat da aba IA ──
  async function juntarComIA(iB, caminho, ta, tb) {
    const A = ultimo.V[0], B = ultimo.V[iB], nome = caminho.split('/').pop();
    if (!ta && !tb) throw new Error('arquivo que não é texto — leve inteiro com ➡ / ⬅');
    const pedido = 'Tenho DUAS versões do arquivo ' + caminho + '.\n1ª = ' + A.nome + ' · 2ª = ' + B.nome + '.\n' +
      'Me diga, em português simples, o que uma tem que a outra não tem. Depois junte as duas num arquivo só, mantendo o que FUNCIONA em cada uma, e me devolva o arquivo INTEIRO (não pedaços). Não invente nada que não esteja nas duas.';
    const fs = [new File([pedido], 'PEDIDO-juntar-' + nome + '.txt', { type: 'text/plain' }), new File([ta], '1a-' + nome, { type: 'text/plain' }), new File([tb], '2a-' + nome, { type: 'text/plain' })];
    document.querySelectorAll('.dif-tela').forEach((w) => w.remove());
    SK.app.irPara('ia');
    await new Promise((r) => setTimeout(r, 600));
    await SK.ia.entregarAoChat(fs);
  }

  // ── 🎬 2.54: passo a passo visual (anda sozinho como um vídeo; ⏸ para, ◀ ▶ volta/avança) ──
  const PASSOS = [
    ['📁', 'Guarde cada versão', 'Na aba <b>📁 Projetos</b>, importe cada versão: <b>📦 .zip</b>, <b>📁 Pasta</b>, ou <b>📱 APK / 💻 executável</b> (o Caça-Bug tira o app de dentro sozinho).', ['📦 jurídico-R.zip', '📱 juridico.apk', '💻 app.asar']],
    ['⚖️', 'Compare', 'Na aba <b>⚖️ Comparar</b>, marque PRIMEIRO a versão que <b>FUNCIONA</b> e depois a que está com defeito. Toque <b>⚖️ Comparar</b>.', ['☑ 1ª: a que funciona', '☑ 2ª: a com defeito']],
    ['🔎', 'Veja o que muda', 'Na tabela <b>Recursos por versão</b>, a linha em destaque é o que uma tem e a outra não (ex.: 🗣 voz, 📄 PDF). Embaixo: funções, telas e arquivos de cada uma.', ['🗣 Ler em voz   ✓   —', '📄 Ler PDF     ✓   ✓']],
    ['🧬', 'Leve o que funciona', 'Toque no arquivo que mudou → <b>➡ Levar este arquivo da 1ª para a 2ª</b>. Sai uma <b>versão nova</b> em 📁 Projetos — a original nunca é mexida.', ['js/12-voz.js  →  ➡ Levar', '✅ nova: "2ª + 12-voz.js"']],
    ['🤖', 'Ou peça para a IA juntar', 'Se as duas têm coisas boas no mesmo arquivo: <b>🤖 Juntar com a IA</b>. As duas versões vão para o chat da aba 🤖 IA, que devolve o arquivo inteiro.', ['📎 1a-arquivo.js', '📎 2a-arquivo.js', '💬 "junte as duas"']],
    ['🚀', 'Use a versão consertada', 'Na nova versão: <b>🐙 Repositório</b> manda para o GitHub, <b>⤓</b> baixa o zip, ou <b>⌨ Terminal</b> (montar.py) monta no PC/Termux.', ['🐙 mandar ao GitHub', '⤓ baixar .zip', '⌨ montar.py']],
  ];
  function guia() {
    const w = document.createElement('div'); w.className = 'dif-tela'; let i = 0, rodando = true, t = null;
    const desenhar = () => {
      const [ic, tit, txt, cartas] = PASSOS[i];
      w.innerHTML = '<div class="dif-barra"><button class="btn small" data-g="x">← Voltar</button><b class="grow">🎬 Como usar — passo ' + (i + 1) + ' de ' + PASSOS.length + '</b></div>' +
        '<div style="height:4px;background:var(--linha,#ddd);margin:0 12px"><div style="height:4px;width:' + Math.round((i + 1) / PASSOS.length * 100) + '%;background:var(--bom,#16a34a);transition:width .4s"></div></div>' +
        '<div style="padding:18px 16px;text-align:center"><div style="font-size:64px;animation:cbPulo 1.2s ease-in-out infinite">' + ic + '</div><h2 style="margin:6px 0">' + tit + '</h2><p style="max-width:520px;margin:8px auto;line-height:1.5">' + txt + '</p>' +
        '<div style="display:flex;flex-direction:column;gap:8px;max-width:360px;margin:14px auto">' + cartas.map((c, k) => '<div style="border:1px solid var(--linha,#ccc);border-radius:10px;padding:10px;background:var(--card,#fff);opacity:0;animation:cbEntra .5s ease ' + (0.4 + k * 0.6) + 's forwards;font-family:ui-monospace,monospace;font-size:.9rem">' + SK.esc(c) + '</div>').join('') + '</div>' +
        '<div class="row wrap" style="justify-content:center;margin-top:12px"><button class="btn" data-g="ant">◀</button><button class="btn primary" data-g="pausa">' + (rodando ? '⏸ Parar' : '▶ Continuar') + '</button><button class="btn" data-g="prox">▶</button></div></div>';
    };
    const agendar = () => { clearTimeout(t); if (rodando) t = setTimeout(() => { if (i < PASSOS.length - 1) { i++; desenhar(); agendar(); } else { rodando = false; desenhar(); } }, 6500); };
    if (!document.getElementById('cb-guia-css')) { const st = document.createElement('style'); st.id = 'cb-guia-css'; st.textContent = '@keyframes cbPulo{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes cbEntra{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'; document.head.appendChild(st); }
    w.addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (!b) return; const g = b.dataset.g;
      if (g === 'x') { clearTimeout(t); w.remove(); return; }
      if (g === 'ant' && i > 0) i--; if (g === 'prox' && i < PASSOS.length - 1) i++; if (g === 'pausa') rodando = !rodando;
      desenhar(); agendar(); });
    document.body.appendChild(w); desenhar(); agendar();
  }

  SK.comparar = { montar, comparar, textoRelatorio, RECURSOS, levar, guia };
})(window.SK);
