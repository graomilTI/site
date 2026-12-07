// Siglas dos estados no mapa, como num guia rodoviário, e a foto que acompanha o serviço escolhido.

const mapa = document.querySelector('[data-ct-mapa] svg');
if (mapa) {
  const NS = 'http://www.w3.org/2000/svg';
  // ajuste fino onde o centro do contorno cai fora do desenho do estado
  const AJUSTE = { MG: [8, 6], BA: [10, 0], PA: [0, 10], AM: [0, 10], MA: [-8, 10], SP: [6, 4], PR: [-4, 2], GO: [-2, 6], MT: [0, 6], TO: [0, 6], MS: [-4, 0] };
  const rotulos = new Map();
  mapa.querySelectorAll('path[data-uf]').forEach((p) => {
    const b = p.getBBox();
    if (b.width * b.height < 2200) return; // estados pequenos demais para a sigla
    const [dx, dy] = AJUSTE[p.dataset.uf] || [0, 0];
    const t = document.createElementNS(NS, 'text');
    t.setAttribute('x', String(b.x + b.width / 2 + dx));
    t.setAttribute('y', String(b.y + b.height / 2 + 5 + dy));
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('class', 'uf-rotulo');
    t.setAttribute('aria-hidden', 'true');
    t.textContent = p.dataset.uf;
    mapa.insertBefore(t, mapa.querySelector('.ct-py'));
    rotulos.set(p, t);
  });
  const acompanhar = () => rotulos.forEach((t, p) => {
    t.classList.toggle('tem', p.classList.contains('tem'));
    t.classList.toggle('ativo', p.classList.contains('ativo'));
  });
  acompanhar();
  new MutationObserver(acompanhar).observe(mapa, { subtree: true, attributes: true, attributeFilter: ['class'] });
}

const servicos = document.querySelector('[data-servicos]');
if (servicos) {
  const itens = servicos.querySelectorAll('[data-mostra]');
  const fotos = servicos.querySelectorAll('[data-foto]');
  const mostrar = (nome) => {
    itens.forEach((li) => li.classList.toggle('on', li.dataset.mostra === nome));
    fotos.forEach((img) => img.classList.toggle('on', img.dataset.foto === nome));
  };
  itens.forEach((li) => {
    const ir = () => mostrar(li.dataset.mostra);
    li.tabIndex = 0; // pelo teclado também troca a foto
    li.addEventListener('pointerenter', ir);
    li.addEventListener('click', ir);
    li.addEventListener('focus', ir);
    li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
  });
}
