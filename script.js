
'use strict';

const grupos = {
    Cordas: [
        'Violino',
        'Viola',
        'Violoncelo'
    ],
    Madeiras: [
        'Flauta transversal',
        'Oboé',
        'Oboé d’amore',
        'Corne inglês',
        'Clarinete',
        'Clarinete alto',
        'Clarinete baixo',
        'Fagote',
        'Saxofone soprano',
        'Saxofone alto',
        'Saxofone tenor',
        'Saxofone barítono',
        'Saxofone baixo'
    ],
    Metais: [
        'Trompete',
        'Cornet',
        'Flugelhorn',
        'Trompa',
        'Trombone',
        'Trombonito',
        'Barítono',
        'Eufônio',
        'Tuba'
    ],
    Outros: [
        'Acordeon'
    ]
};

// ========================================
// TONALIDADES DOS INSTRUMENTOS
// ========================================

const tons = {
    'Violino': 'Dó',
    'Viola': 'Dó',
    'Violoncelo': 'Dó',
    'Flauta transversal': 'Dó',
    'Oboé': 'Dó',
    'Oboé d’amore': 'Lá',
    'Corne inglês': 'Fá',
    'Clarinete': 'Si♭',
    'Clarinete alto': 'Mi♭',
    'Clarinete baixo': 'Si♭',
    'Fagote': 'Dó',
    'Saxofone soprano': 'Si♭',
    'Saxofone alto': 'Mi♭',
    'Saxofone tenor': 'Si♭',
    'Saxofone barítono': 'Mi♭',
    'Saxofone baixo': 'Si♭',
    'Trompete': 'Si♭',
    'Cornet': 'Si♭',
    'Flugelhorn': 'Si♭',
    'Trompa': 'Fá',
    'Trombone': 'Dó',
    'Trombonito': 'Si♭',
    'Barítono': 'Si♭',
    'Eufônio': 'Si♭',
    'Tuba': 'Dó / Si♭ / Mi♭ / Fá',
    'Acordeon': 'Dó (cromático)'
};

// ========================================
// IMAGENS DOS INSTRUMENTOS
// ========================================

const imagensLocais = {
    'Violino': 'imagens/violino.png',
    'Viola': 'imagens/viola.png',
    'Violoncelo': 'imagens/violoncelo.png',
    'Flauta transversal': 'imagens/flauta-transversal.png',
    'Oboé': 'imagens/oboe.png',
    'Oboé d’amore': 'imagens/oboe-damore.png',
    'Corne inglês': 'imagens/corne-ingles.png',
    'Clarinete': 'imagens/clarinete.png',
    'Clarinete alto': 'imagens/clarinete-alto.png',
    'Clarinete baixo': 'imagens/clarinete-baixo.png',
    'Fagote': 'imagens/fagote.png',
    'Saxofone soprano': 'imagens/saxofone-soprano.png',
    'Saxofone alto': 'imagens/saxofone-alto.png',
    'Saxofone tenor': 'imagens/saxofone-tenor.png',
    'Saxofone barítono': 'imagens/saxofone-baritono.png',
    'Saxofone baixo': 'imagens/saxofone-baixo.png',
    'Trompete': 'imagens/trompete.png',
    'Cornet': 'imagens/cornet.png',
    'Flugelhorn': 'imagens/flugelhorn.png',
    'Trompa': 'imagens/trompa.png',
    'Trombone': 'imagens/trombone.png',
    'Trombonito': 'imagens/trombonito.png',
    'Barítono': 'imagens/baritono.png',
    'Eufônio': 'imagens/eufonio.png',
    'Tuba': 'imagens/tuba.png',
    'Acordeon': 'imagens/acordeon.png',
    'Organistas': 'imagens/organistas.png',
    'Irmandade': 'imagens/irmandade.png'
};

// ========================================
// CONFIGURAÇÕES INICIAIS
// ========================================

const $ = id => document.getElementById(id);

const nomes = Object.values(grupos).flat();

const campos = [
    'data',
    'atendeu',
    'hinos',
    'vis',
    'enc'
];

const chave = 'ensaio-local-v1';

const rotulo = k =>
    tons[k] ? k + ' (' + tons[k] + ')' : k;

function hoje() {
    const d = new Date();

    return `${d.getFullYear()}-${String(
        d.getMonth() + 1
    ).padStart(2, '0')}-${String(
        d.getDate()
    ).padStart(2, '0')}`;
}

let estado = {
    cont: {},
    data: hoje(),
    atendeu: '',
    hinos: '',
    vis: '',
    enc: ''
};

// ========================================
// RECUPERAR DADOS SALVOS
// ========================================

try {
    const salvo = JSON.parse(
        localStorage.getItem(chave)
    );

    if (salvo && salvo.cont) {
        estado = {
            ...estado,
            ...salvo
        };
    }
} catch {
    console.log('Nenhum ensaio salvo.');
}

// Compatibilidade com a versão anterior.

if (estado.cont.Clarone !== undefined) {
    estado.cont['Clarinete baixo'] =
        (Number(estado.cont['Clarinete baixo']) || 0) +
        (Number(estado.cont.Clarone) || 0);

    delete estado.cont.Clarone;
}

let aba = 'Cordas';

// ========================================
// CÁLCULOS AUTOMÁTICOS
// ========================================

function n(k) {
    return Math.max(
        0,
        Math.floor(Number(estado.cont[k]) || 0)
    );
}

function sub(g) {
    return grupos[g].reduce(
        (soma, k) => soma + n(k),
        0
    );
}

function mus() {
    return nomes.reduce(
        (soma, k) => soma + n(k),
        0
    );
}

function total() {
    return mus() +
        n('Organistas') +
        n('Irmandade');
}

// ========================================
// SALVAMENTO AUTOMÁTICO
// ========================================

function salvar() {
    try {
        localStorage.setItem(
            chave,
            JSON.stringify(estado)
        );

        $('status').textContent =
            'Dados salvos neste aparelho.';

    } catch {
        $('status').textContent =
            'Não foi possível salvar neste aparelho.';
    }
}

campos.forEach(k => {
    $(k).value = estado[k] || '';

    $(k).addEventListener('input', () => {
        estado[k] = $(k).value;
        salvar();
    });
});

// ========================================
// CARREGAR IMAGENS LOCAIS
// ========================================

function foto(k, el) {

    if (!imagensLocais[k]) {
        el.textContent = 'Sem foto';
        el.classList.add('photo-placeholder');
        return;
    }

    const img = new Image();

    img.alt = k;
    img.src = imagensLocais[k];

    img.onerror = () => {
        el.textContent = 'Sem foto';
        el.classList.add('photo-placeholder');
    };

    el.replaceChildren(img);
}

// ========================================
// CRIAR CONTADOR DE CADA INSTRUMENTO
// ========================================

function linha(k) {

    const el = document.createElement('div');
    el.className = 'line';

    const pic = document.createElement('span');
    pic.className = 'pic';

    foto(k, pic);

    const name = document.createElement('span');
    name.className = 'name';
    name.textContent = rotulo(k);

    const minus = document.createElement('button');
    const plus = document.createElement('button');
    const qty = document.createElement('span');

    minus.className = 'step minus';
    plus.className = 'step';

    minus.textContent = '−';
    plus.textContent = '+';

    minus.setAttribute(
        'aria-label',
        'Diminuir ' + k
    );

    plus.setAttribute(
        'aria-label',
        'Adicionar ' + k
    );

    qty.className = 'qty';
    qty.textContent = n(k);

    minus.disabled = !n(k);

    function change(d) {

        estado.cont[k] = Math.max(
            0,
            n(k) + d
        );

        qty.textContent = n(k);
        minus.disabled = !n(k);

        atualizar();
        salvar();
    }

    minus.onclick = () => change(-1);
    plus.onclick = () => change(1);

    el.append(
        pic,
        name,
        minus,
        qty,
        plus
    );

    return el;
}

// ========================================
// EXIBIR INSTRUMENTOS E PRESENÇA
// ========================================

function render() {

    $('instrumentos').replaceChildren(
        ...grupos[aba].map(linha)
    );

    $('presenca').replaceChildren(
        ...['Organistas', 'Irmandade'].map(linha)
    );

    atualizar();
}

// ========================================
// ATUALIZAR TOTAIS E ABAS
// ========================================

function atualizar() {

    $('musicos').textContent = mus();
    $('total').textContent = total();

    $('tabs').replaceChildren(

        ...Object.keys(grupos).map(g => {

            const b = document.createElement('button');

            b.className = g === aba
                ? 'active'
                : '';

            b.innerHTML =
                g + '<b>' + sub(g) + '</b>';

            b.onclick = () => {
                aba = g;
                render();
            };

            return b;
        })
    );

    const resumo = [

        ...Object.keys(grupos).map(
            g => [g, sub(g)]
        ),

        ['Total de músicos', mus()],

        ['Organistas', n('Organistas')],

        [
            'Total da orquestra',
            mus() + n('Organistas')
        ],

        ['Irmandade', n('Irmandade')]
    ];

    $('resumo').replaceChildren(

        ...resumo.map(([k, v]) => {

            const d = document.createElement('div');
            const a = document.createElement('span');
            const b = document.createElement('b');

            a.textContent = k;
            b.textContent = v;

            d.append(a, b);

            return d;
        })
    );
}

render();

// ========================================
// FORMATAR DATA BRASILEIRA
// ========================================

function dataBR() {

    return estado.data
        ? estado.data.split('-').reverse().join('/')
        : '—';
}

// ========================================
// RELATÓRIO EM TEXTO
// ========================================

function texto() {

    return [

        'ENSAIO LOCAL',

        'CCB Jardim Santo Antônio - Osasco SP',

        'Data: ' + dataBR(),

        'Encarregado que atendeu: ' +
            (estado.atendeu || '—'),

        'Hinos tocados: ' +
            (estado.hinos || '—'),

        ...Object.keys(grupos).flatMap(g => [

            '',

            g.toUpperCase(),

            ...grupos[g].map(
                k => rotulo(k) + ': ' + n(k)
            ),

            'Subtotal: ' + sub(g)

        ]),

        '',

        'Músicos: ' + mus(),

        'Organistas: ' + n('Organistas'),

        'Total da orquestra: ' +
            (mus() + n('Organistas')),

        'Irmandade: ' + n('Irmandade'),

        'Visitas: ' + (estado.vis || '—'),

        'Encarregados visitantes: ' +
            (estado.enc || '—'),

        'TOTAL GERAL: ' + total()

    ].join('\n');
}

// ========================================
// COPIAR RELATÓRIO
// ========================================

$('copiar').onclick = async () => {

    try {

        await navigator.clipboard.writeText(
            texto()
        );

        $('status').textContent =
            'Relatório copiado.';

    } catch {

        const t = document.createElement('textarea');

        t.value = texto();

        document.body.append(t);

        t.select();

        const ok = document.execCommand('copy');

        t.remove();

        $('status').textContent = ok
            ? 'Relatório copiado.'
            : 'Não foi possível copiar.';
    }
};

// ========================================
// ZERAR ENSAIO
// ========================================

$('zerar').onclick = () => {

    if (
        confirm(
            'Apagar toda a contagem e os textos?'
        )
    ) {

        estado = {
            cont: {},
            data: hoje(),
            atendeu: '',
            hinos: '',
            vis: '',
            enc: ''
        };

        campos.forEach(k => {
            $(k).value = estado[k];
        });

        render();
        salvar();
    }
};

// ========================================
// GERAR MODELO VISUAL DO RELATÓRIO
// ========================================

function relatorio() {

    const c = document.createElement('canvas');

    c.width = 1416;
    c.height = 2000;

    const x = c.getContext('2d');

    x.scale(2, 2);

    const navy = '#203548';
    const pale = '#ebf0f3';
    const stripe = '#f4f6f7';

    function rect(a, b, w, h, color) {

        x.fillStyle = color;
        x.fillRect(a, b, w, h);
    }

    function text(
        t,
        a,
        b,
        size = 11,
        bold = false,
        color = navy,
        align = 'left',
        italic = false
    ) {

        x.fillStyle = color;

        x.font =
            (italic ? 'italic ' : '') +
            (bold ? 'bold ' : '') +
            size + 'px Arial';

        x.textAlign = align;

        x.fillText(String(t), a, b);
    }

    function wrap(t, w, size) {

        x.font = size + 'px Arial';

        const out = [];

        for (const para of String(t).split('\n')) {

            let line = '';

            for (const ch of para) {

                if (
                    x.measureText(line + ch).width > w
                    && line
                ) {
                    out.push(line.trim());
                    line = '';
                }

                line += ch;
            }

            out.push(line.trim());
        }

        return out;
    }

    // Fundo branco

    rect(0, 0, 708, 1000, '#fff');

    // Cabeçalho

    text(
        'ENSAIO LOCAL',
        354, 64, 36,
        true, navy, 'center'
    );

    text(
        'CCB Jardim Santo Antônio - Osasco SP',
        354, 89, 16,
        false, '#64758a', 'center', true
    );

    text(
        'Data do ensaio: ' + dataBR(),
        57, 119, 12
    );

    const fields = [
        ['Encarregado que atendeu', estado.atendeu],
        ['Hinos tocados', estado.hinos],
        ['Visitas', estado.vis],
        ['Encarregados visitantes', estado.enc]
    ];

    const blocks = fields.map(
        ([k, v]) => wrap(
            k + ': ' + (v || '—'),
            594,
            12
        )
    );

    const extra = blocks.reduce(
        (a, b) => a + b.length,
        0
    );

    const scale = Math.min(
        1,
        850 / (740 + extra * 15)
    );

    x.save();

    x.translate(50, 132);
    x.scale(1, scale);

    let y = 0;

    for (const lines of blocks.slice(0, 2)) {

        for (const line of lines) {

            text(line, 7, y + 12, 12);

            y += 15;
        }
    }

    y += 10;

    // Totais em destaque

    const metrics = [
        ['TOTAL DE MÚSICOS', mus()],
        ['ORGANISTAS', n('Organistas')],
        ['TOTAL GERAL', total()]
    ];

    metrics.forEach(([k, v], i) => {

        const l = i * 202;

        rect(
            l, y,
            201, 76,
            pale
        );

        text(
            k,
            l + 100,
            y + 23,
            12,
            true,
            navy,
            'center'
        );

        text(
            v,
            l + 100,
            y + 58,
            32,
            true,
            navy,
            'center'
        );
    });

    y += 94;

    // Tabelas dos instrumentos

    function table(
        title,
        items,
        left,
        top,
        subtotal
    ) {

        const w = 290;

        rect(
            left, top,
            w, 24,
            navy
        );

        text(
            title.toUpperCase(),
            left + 7,
            top + 16,
            11,
            true,
            '#fff'
        );

        text(
            'QTD.',
            left + w - 26,
            top + 16,
            11,
            true,
            '#fff',
            'center'
        );

        let yy = top + 24;

        items.forEach(([k, v], i) => {

            if (i % 2) {

                rect(
                    left, yy,
                    w, 19,
                    stripe
                );
            }

            text(
                k,
                left + 7,
                yy + 13,
                k.length > 34 ? 9 : 11
            );

            text(
                v,
                left + w - 26,
                yy + 13,
                11,
                false,
                navy,
                'center'
            );

            yy += 19;
        });

        if (subtotal !== null) {

            rect(
                left, yy,
                w, 23,
                pale
            );

            text(
                'Subtotal',
                left + 7,
                yy + 15,
                11,
                true
            );

            text(
                subtotal,
                left + w - 26,
                yy + 15,
                11,
                true,
                navy,
                'center'
            );

            yy += 23;
        }

        return yy + 12;
    }

    const group = (g, l, t) => table(

        g,

        grupos[g].map(
            k => [rotulo(k), n(k)]
        ),

        l,
        t,
        sub(g)
    );

    // Coluna esquerda

    let left = group('Cordas', 0, y);

    left = group('Metais', 0, left);

    left = group('Outros', 0, left);

    left = table(
        'Organistas',
        [['Organistas', n('Organistas')]],
        0,
        left,
        n('Organistas')
    );

    // Coluna direita

    let right = group('Madeiras', 304, y);

    right = table(

        'Presença',

        [
            [
                'Total da orquestra',
                mus() + n('Organistas')
            ],

            ['Irmandade', n('Irmandade')]
        ],

        304,
        right,
        null
    );

    y = Math.max(left, right) + 4;

    // Visitas e encarregados visitantes

    for (const lines of blocks.slice(2)) {

        for (const line of lines) {

            text(line, 7, y + 12, 12);

            y += 15;
        }

        y += 4;
    }

    // Total geral de presentes

    rect(
        0,
        y + 5,
        594,
        32,
        navy
    );

    text(
        'TOTAL GERAL DE PRESENTES',
        10,
        y + 26,
        13,
        true,
        '#fff'
    );

    text(
        total(),
        580,
        y + 26,
        16,
        true,
        '#fff',
        'right'
    );

    x.restore();

    return c;
}

// ========================================
// FUNÇÃO PARA BAIXAR ARQUIVOS
// ========================================

function baixar(blob, nome) {

    const u = URL.createObjectURL(blob);

    const a = document.createElement('a');

    a.href = u;
    a.download = nome;

    document.body.append(a);

    a.click();

    a.remove();

    setTimeout(
        () => URL.revokeObjectURL(u),
        60000
    );
}

// ========================================
// GERAR IMAGEM PNG INDIVIDUAL
// ========================================

$('png').onclick = () => {

    relatorio().toBlob(b => {

        if (b) {

            baixar(
                b,
                'Ensaio_Local_' +
                (estado.data || 'relatorio') +
                '.png'
            );
        }

    }, 'image/png');
};

// ========================================
// GERAR PDF - 4 RELATÓRIOS EM UMA FOLHA A4
// ========================================

function pdf() {

    const c = document.createElement('canvas');

    c.width = 2100;
    c.height = 2970;

    const x = c.getContext('2d');

    x.fillStyle = 'white';

    x.fillRect(
        0, 0,
        c.width,
        c.height
    );

    const r = relatorio();

    // Quatro relatórios na mesma página

    for (let i = 0; i < 4; i++) {

        x.drawImage(

            r,

            (i % 2) * 1050 + 30,

            Math.floor(i / 2) * 1485 + 35,

            990,

            1400
        );
    }

    // Linhas pontilhadas para recortar

    x.strokeStyle = '#aab0b8';
    x.lineWidth = 2;

    x.setLineDash([12, 12]);

    x.beginPath();

    x.moveTo(1050, 0);
    x.lineTo(1050, 2970);

    x.moveTo(0, 1485);
    x.lineTo(2100, 1485);

    x.stroke();

    // Converter para PDF sem bibliotecas externas

    const jpg = Uint8Array.from(

        atob(
            c.toDataURL(
                'image/jpeg',
                .96
            ).split(',')[1]
        ),

        s => s.charCodeAt(0)
    );

    const enc = new TextEncoder();

    const parts = [];

    const offsets = [0];

    let len = 0;

    function add(v) {

        const b = typeof v === 'string'
            ? enc.encode(v)
            : v;

        parts.push(b);

        len += b.length;
    }

    function obj(i, s) {

        offsets[i] = len;

        add(i + ' 0 obj\n');

        add(s);

        add('\nendobj\n');
    }

    add('%PDF-1.4\n');

    obj(
        1,
        '<< /Type /Catalog /Pages 2 0 R >>'
    );

    obj(
        2,
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>'
    );

    obj(
        3,
        '<< /Type /Page /Parent 2 0 R ' +
        '/MediaBox [0 0 595.28 841.89] ' +
        '/Resources << /XObject << /Im0 4 0 R >> >> ' +
        '/Contents 5 0 R >>'
    );

    offsets[4] = len;

    add(
        '4 0 obj\n' +
        '<< /Type /XObject /Subtype /Image ' +
        '/Width 2100 /Height 2970 ' +
        '/ColorSpace /DeviceRGB ' +
        '/BitsPerComponent 8 ' +
        '/Filter /DCTDecode /Length ' +
        jpg.length +
        ' >>\nstream\n'
    );

    add(jpg);

    add('\nendstream\nendobj\n');

    const stream =
        'q\n' +
        '595.28 0 0 841.89 0 0 cm\n' +
        '/Im0 Do\n' +
        'Q\n';

    obj(
        5,
        '<< /Length ' +
        enc.encode(stream).length +
        ' >>\nstream\n' +
        stream +
        'endstream'
    );

    const start = len;

    add(
        'xref\n' +
        '0 6\n' +
        '0000000000 65535 f \n'
    );

    for (let i = 1; i <= 5; i++) {

        add(
            String(offsets[i]).padStart(10, '0') +
            ' 00000 n \n'
        );
    }

    add(
        'trailer\n' +
        '<< /Size 6 /Root 1 0 R >>\n' +
        'startxref\n' +
        start +
        '\n%%EOF\n'
    );

    baixar(

        new Blob(
            parts,
            { type: 'application/pdf' }
        ),

        'Ensaio_Local_' +
        (estado.data || 'relatorio') +
        '.pdf'
    );
}

$('pdf').onclick = pdf;
