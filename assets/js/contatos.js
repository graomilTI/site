// Mapa de contatos: os supervisores regionais cadastrados no painel em Propostas › Ajustes › Gestores regionais
// (tabela propostas_gestores_regionais, só os ativos). A lista vem ao vivo da função pública
// site_contatos_regionais(); se ela não responder, vale a cópia abaixo, tirada do cadastro em 07/12/2026.

const SUPABASE_URL = 'https://jbzmcyycanrlnfhedcup.supabase.co';
const SUPABASE_KEY = 'sb_publishable_IyW6rkgdOfEfQh_kx-Z6QQ_cWpdAMte'; // chave pública (publishable)
const WHATSAPP_TEXTO = 'Olá! Vim pelo site da Grão 1000 e gostaria de falar sobre classificação de grãos.';

const COPIA = [
  ['BAHIA', 'DOUGLAS CANDIDO', '(77) 9 9999-3585'],
  ['GOIAS', 'DILSON REBAU', '(64) 9 9344-0641'],
  ['GOIAS', 'SIDNEI RIBEIRO', '(64) 9 9223-3113'],
  ['MARANHÃO', 'MANUEL DE JESUS', '(99) 9 8848-6088'],
  ['MATO GROSSO DO SUL', 'SAMUEL SANTA CRUZ', '(67) 9 9119-4786'],
  ['MATO GROSSO DO SUL', 'CECILIA KAROLAYNE', '(66) 9 8437-4326'],
  ['MINAS GERAIS', 'RICARDO ARAÚJO', '(34) 9 9729-7489'],
  ['MT1 - SINOP', 'MARCO AUGUSTO', '(66) 9 9714-3354'],
  ['MT2 - RONDONOPOLIS/PRIMAVERA DO LESTE', 'JEAN PABLO', '(66) 9 9607-6403'],
  ['MT3 - CONFRESA', 'PATRIK DA SILVA', '(66) 99229-5061'],
  ['MT3 - QUERENCIA', 'MARCOS MURILO', '(66) 99212-6138'],
  ['MT4 - CAMPO NOVO DO PARECIS', 'MARCO AUGUSTO', '(66) 9 9714-3354'],
  ['PARA', 'JADSON SARAVA', '(63) 9 9216-7795'],
  ['PARAGUAI', 'ANDERSON DO CARMO', '(44) 9 9829-3822'],
  ['PR - PONTA GROSSA E REGIÃO', 'MICHAEL RIBAS', '(42) 9 9834-4303'],
  ['PR - CASCAVEL', 'ANDERSON DO CARMO', '(44) 9 9829-3822'],
  ['PR - LONDRINA', 'MICHAEL GONÇALVES', '(43) 9 9182-6733'],
  ['PR - MARINGÁ E TERMINAIS FERROVIÁRIOS', 'JOSÉ BOA VENTURA', '(44) 9 9836-1000'],
  ['RIO GRANDE DO SUL', 'DILMAR THOMET', '(54) 9 9674-3775'],
  ['SÃO PAULO', 'MAYCKON INOUE', '(43) 9 9604-1000'],
  ['TOCANTINS', 'KAIRO LEITE', '(63) 9 9120-1087'],
].map(([regional, supervisor, contato], i) => ({ regional, supervisor, contato, ordem: (i + 1) * 10 }));

const ESTADOS = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal',
  ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul', MG: 'Minas Gerais',
  PA: 'Pará', PB: 'Paraíba', PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro',
  RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina',
  SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins', PY: 'Paraguai',
};

const semAcento = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().trim();
// nome do estado sem acento -> sigla; os mais longos primeiro ("MATO GROSSO DO SUL" antes de "MATO GROSSO")
const POR_NOME = Object.entries(ESTADOS).map(([uf, nome]) => [semAcento(nome), uf]).sort((a, b) => b[0].length - a[0].length);

/** A regional do cadastro ("MT2 - RONDONOPOLIS", "PR - LONDRINA", "GOIAS", "PARAGUAI") vira a sigla do estado. */
export function ufDaRegional(regional) {
  const r = semAcento(regional);
  const sigla = r.match(/^([A-Z]{2})\d*\s*(?:-|\/|$)/);
  if (sigla && ESTADOS[sigla[1]]) return sigla[1];
  for (const [nome, uf] of POR_NOME) if (r === nome || r.startsWith(`${nome} -`) || r.startsWith(`${nome} `)) return uf;
  return null;
}

const MINUSCULAS = new Set(['de', 'da', 'do', 'das', 'dos', 'e']);
const titulo = (t) => String(t || '').toLowerCase().replace(/(^|[\s/(-])(\p{L})(\p{L}*)/gu, (m, sep, a, resto, pos) => {
  const palavra = a + resto;
  return pos > 0 && MINUSCULAS.has(palavra) ? sep + palavra : sep + a.toUpperCase() + resto;
});

/** O que aparece abaixo do nome: o trecho depois de "MT2 -" ou "PR -", ou o nome do estado. */
function rotuloRegional(regional, uf) {
  const r = String(regional || '').trim();
  const m = r.match(/^([A-Za-z]{2}\d*)\s*-\s*(.+)$/);
  if (m) return /\d/.test(m[1]) ? `${m[1].toUpperCase()} · ${titulo(m[2])}` : titulo(m[2]);
  return ESTADOS[uf] || titulo(r);
}

const digitos = (t) => String(t || '').replace(/\D/g, '');
function telefone(contato) {
  const d = digitos(contato).replace(/^55(?=\d{10,11}$)/, '');
  if (d.length === 11) return { texto: `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`, numero: `55${d}` };
  if (d.length === 10) return { texto: `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`, numero: `55${d}` };
  return { texto: String(contato || '').trim(), numero: d ? `55${d}` : '' };
}

const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function agrupar(linhas) {
  const grupos = new Map();
  for (const l of linhas) {
    const uf = ufDaRegional(l.regional);
    if (!uf || !l.supervisor || !l.contato) continue;
    if (!grupos.has(uf)) grupos.set(uf, []);
    grupos.get(uf).push({ nome: titulo(l.supervisor), regiao: rotuloRegional(l.regional, uf), tel: telefone(l.contato), ordem: Number(l.ordem) || 0 });
  }
  for (const lista of grupos.values()) lista.sort((a, b) => a.ordem - b.ordem);
  return grupos;
}

async function buscarAoVivo() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/site_contatos_regionais`, {
      method: 'POST', signal: ctrl.signal,
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json' },
      body: '{}',
    });
    if (!r.ok) return null;
    const linhas = await r.json();
    return Array.isArray(linhas) && linhas.length ? linhas : null;
  } catch { return null; } finally { clearTimeout(timer); }
}

const ICONE_ZAP = 'assets/icons/whatsapp-icon.svg';

function montar(raiz, grupos) {
  const chips = raiz.querySelector('[data-ct-chips]');
  const painel = raiz.querySelector('[data-ct-painel]');
  const mapa = raiz.querySelector('[data-ct-mapa]');
  const ufs = [...grupos.keys()].sort((a, b) => (a === 'PY') - (b === 'PY') || ESTADOS[a].localeCompare(ESTADOS[b], 'pt-BR'));
  const preferida = raiz._uf || raiz.dataset.ctInicial;
  const atual = { uf: preferida && grupos.has(preferida) ? preferida : ufs[0] };

  chips.innerHTML = ufs.map((uf) => `<li><button type="button" class="ct-chip" data-ct-uf="${uf}" aria-pressed="false" aria-label="${esc(ESTADOS[uf])}: ${grupos.get(uf).length} ${grupos.get(uf).length === 1 ? 'supervisor' : 'supervisores'}">${uf}</button></li>`).join('');

  mapa.querySelectorAll('path[data-uf]').forEach((p) => {
    const tem = grupos.has(p.dataset.uf);
    p.classList.toggle('tem', tem);
    if (tem) { const t = document.createElementNS('http://www.w3.org/2000/svg', 'title'); t.textContent = ESTADOS[p.dataset.uf]; p.replaceChildren(t); }
  });
  const py = mapa.querySelector('[data-uf="PY"]');
  if (py) py.style.display = grupos.has('PY') ? '' : 'none';

  function escolher(uf, foco = false) {
    if (!grupos.has(uf)) return;
    atual.uf = uf; raiz._uf = uf;
    chips.querySelectorAll('[data-ct-uf]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ctUf === uf)));
    mapa.querySelectorAll('[data-uf]').forEach((p) => p.classList.toggle('ativo', p.dataset.uf === uf));
    const lista = grupos.get(uf);
    painel.innerHTML = `
      <h3 class="ct-estado" tabindex="-1">${esc(ESTADOS[uf])}</h3>
      <ul class="rows ct-lista">${lista.map((s) => {
        const zap = s.tel.numero ? `https://wa.me/${s.tel.numero}?text=${encodeURIComponent(WHATSAPP_TEXTO)}` : '';
        return `<li>
          <span class="rows__name">${esc(s.nome)}<small>${esc(s.regiao)}</small></span>
          <span class="rows__value ct-acoes">
            ${s.tel.numero ? `<a class="link ct-tel" href="tel:+${s.tel.numero}">${esc(s.tel.texto)}</a>` : esc(s.tel.texto)}
            ${zap ? `<a class="ct-zap" href="${zap}" target="_blank" rel="noopener" aria-label="Conversar com ${esc(s.nome)} no WhatsApp"><img src="${ICONE_ZAP}" alt="" width="24" height="24"></a>` : ''}
          </span>
        </li>`;
      }).join('')}</ul>`;
    if (foco) painel.querySelector('.ct-estado')?.focus({ preventScroll: true });
  }

  raiz._escolher = escolher;
  if (!raiz._ligado) {
    raiz._ligado = true;
    chips.addEventListener('click', (e) => { const b = e.target.closest('[data-ct-uf]'); if (b) raiz._escolher(b.dataset.ctUf, true); });
    mapa.addEventListener('click', (e) => { const p = e.target.closest('[data-uf]'); if (p) raiz._escolher(p.dataset.uf); });
  }
  escolher(atual.uf);

  // os números do topo da página seguem o cadastro
  const estados = ufs.filter((u) => u !== 'PY').length;
  const total = new Set([...grupos.values()].flat().map((s) => `${s.nome}|${s.tel.numero}`)).size;
  const extra = grupos.has('PY') ? ' e no Paraguai' : '';
  document.querySelectorAll('[data-ct-estados]').forEach((el) => { el.textContent = `${estados} estados${extra}`; });
  document.querySelectorAll('[data-ct-total]').forEach((el) => { el.textContent = `${total} supervisores regionais`; });
}

const raiz = document.querySelector('[data-contatos]');
if (raiz) {
  montar(raiz, agrupar(COPIA));
  buscarAoVivo().then((linhas) => { if (linhas) montar(raiz, agrupar(linhas)); });
}
