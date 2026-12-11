/* ============================================================
   Portfólio · Beatriz Gomes
   Movimento do jardim: névoa líquida, orquídeas, pétalas,
   entradas ao rolar, menu do celular e filtro de projetos.
   ============================================================ */
(function () {
  "use strict";

  var calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SVGNS = "http://www.w3.org/2000/svg";

  /* ---------- Atmosfera (fixa, atrás de todo o conteúdo) ---------- */
  var MANCHAS = [
    // [x%, y%, tamanho, blur, cor rgba, dx, dy, duração]
    [10, 8, 640, 37, "246,170,200,.85", 340, 220, 9],
    [82, 6, 700, 40, "190,164,240,.8", -380, 260, 11],
    [52, 52, 540, 37, "250,226,140,.7", 300, -240, 8],
    [8, 78, 600, 40, "164,200,240,.7", 360, -200, 12],
    [86, 82, 560, 37, "176,208,172,.7", -340, -260, 10],
    [95, 38, 400, 30, "250,190,166,.65", -280, 300, 7]
  ];
  var PETALAS = [
    // [x%, y%, larg, alt, blur, opacidade, giro, dx, dy, dgiro, duração, atraso, cor, veio]
    [8, 12, 22, 33, 2, .7, 0, 320, 260, 200, 17, 0, "#F4A3C3", "#D9668F"],
    [22, 70, 16, 24, 1, .6, 37, 260, -300, -180, 14, .7, "#C7A6EC", "#9C7BC9"],
    [38, 30, 26, 39, 3, .55, 74, -280, 340, 220, 19, 1.4, "#F7B9A8", "#E28A80"],
    [55, 85, 18, 27, 1.5, .65, 111, 300, -260, 160, 15, 2.1, "#F5D98A", "#D4A64A"],
    [68, 20, 30, 45, 4, .5, 148, -340, 300, -240, 21, 2.8, "#F9C6DA", "#D9668F"],
    [82, 55, 20, 30, 2, .6, 185, -300, -280, 190, 16, 0, "#F4A3C3", "#D9668F"],
    [93, 8, 16, 24, 1, .65, 222, -260, 380, -160, 18, .7, "#C7A6EC", "#9C7BC9"],
    [14, 45, 14, 21, 1, .55, 259, 280, 200, 140, 13, 1.4, "#F7B9A8", "#E28A80"],
    [47, 55, 34, 51, 6, .35, 296, -220, -240, 120, 23, 2.1, "#F5D98A", "#D4A64A"],
    [75, 92, 24, 36, 3, .5, 333, -300, -360, -200, 20, 2.8, "#F9C6DA", "#D9668F"],
    [30, 5, 18, 27, 2, .55, 10, 240, 420, 180, 22, 0, "#F4A3C3", "#D9668F"],
    [60, 40, 12, 18, 1, .6, 47, 260, 220, -150, 12, .7, "#C7A6EC", "#9C7BC9"]
  ];

  function petalaSVG(cor, veio) {
    return '<svg viewBox="0 0 40 60" xmlns="' + SVGNS + '" aria-hidden="true">' +
      '<path d="M20 2 C34 10 38 34 28 50 C24 56 16 56 12 50 C2 34 6 10 20 2Z" fill="' + cor + '"/>' +
      '<path d="M20 8 Q18 30 20 50" stroke="' + veio + '" stroke-width="1.2" fill="none" opacity=".5"/>' +
      '<ellipse cx="16" cy="22" rx="5" ry="10" fill="#fff" opacity=".45"/></svg>';
  }

  function montarAtmosfera() {
    var at = document.querySelector(".atmosfera");
    if (!at) return;
    var html = '<canvas class="tinta-liquida" aria-hidden="true"></canvas>';
    MANCHAS.forEach(function (m) {
      html += '<div class="mancha" style="left:' + m[0] + '%;top:' + m[1] + '%;width:' + m[2] + 'px;height:' + m[2] +
        'px;filter:blur(' + m[3] + 'px);background:radial-gradient(50% 50% at 50% 50%, rgba(' + m[4] + ') 0%, rgba(' +
        m[4].replace(/,[^,]*$/, ",0") + ') 100%);--x:' + m[5] + 'px;--y:' + m[6] + 'px;--s:1.3;--r:40deg;--d:' + m[7] + 's"></div>';
    });
    html += '<div class="onda"><svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><defs>' +
      '<linearGradient id="ondaCor" x1="0" x2="1"><stop offset="0" stop-color="#F4B9CF"/><stop offset=".35" stop-color="#F8E7A6"/>' +
      '<stop offset=".65" stop-color="#BFD6F2"/><stop offset="1" stop-color="#CDB6EE"/></linearGradient></defs>' +
      '<path d="M0 220 C200 120 380 320 600 210 C820 100 1000 300 1200 190 L1200 260 C1000 370 820 170 600 280 C380 390 200 190 0 290Z" fill="url(#ondaCor)"/></svg></div>';
    html += '<div class="grao"></div>';
    PETALAS.forEach(function (p) {
      html += '<div class="petala" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + 'px;height:' + p[3] +
        'px;filter:blur(' + p[4] + 'px);opacity:' + p[5] + ';rotate:' + p[6] + 'deg;--x:' + p[7] + 'px;--y:' + p[8] +
        'px;--r:' + p[9] + 'deg;--d:' + p[10] + 's;--atraso:' + p[11] + 's">' + petalaSVG(p[12], p[13]) + '</div>';
    });
    at.innerHTML = html;
    tintaLiquida(at, at.querySelector("canvas"));
  }

  /* ---------- Tinta líquida (versão própria do shader do Framer) ---------- */
  function tintaLiquida(at, canvas) {
    var gl = canvas && (canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false }) ||
      canvas.getContext("experimental-webgl"));
    if (!gl) { at.classList.add("sem-webgl"); return; }

    var vert = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    var frag = [
      "precision mediump float;",
      "uniform vec2 res;uniform float t;uniform vec2 mouse;uniform float push;uniform vec3 c[7];",
      "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
      "float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);",
      " return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}",
      "float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<5;k++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}",
      "void main(){",
      " vec2 uv=gl_FragCoord.xy/res;float asp=res.x/res.y;vec2 p=vec2(uv.x*asp,uv.y);",
      " vec2 m=vec2(mouse.x*asp,mouse.y);vec2 d=p-m;float q0=exp(-dot(d,d)/.18);p-=d*q0*push*.55;",
      " p*=1.25;float tt=t*.045;",
      " vec2 q=vec2(fbm(p+vec2(0.,tt)),fbm(p+vec2(5.2,1.3)-tt));",
      " vec2 r=vec2(fbm(p+2.6*q+vec2(1.7,9.2)+tt*1.3),fbm(p+2.6*q+vec2(8.3,2.8)-tt));",
      " float f=fbm(p+2.2*r);",
      " float x=clamp((f-.22)*1.9,0.,1.)*6.;",
      " vec3 col=c[0];",
      " for(int k=0;k<6;k++){col=mix(col,c[k+1],smoothstep(float(k),float(k)+1.,x));}",
      " col=mix(col,c[0],.12);",
      " col=(col-.5)*1.1+.5;col*=1.04;",
      " gl_FragColor=vec4(col,1.);}"
    ].join("\n");

    function shader(tipo, src) {
      var s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var vs = shader(gl.VERTEX_SHADER, vert), fs = shader(gl.FRAGMENT_SHADER, frag);
    if (!vs || !fs) { at.classList.add("sem-webgl"); return; }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { at.classList.add("sem-webgl"); return; }
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var cores = ["#F7F1EE", "#F4B6CE", "#CDB6F2", "#F8E6A6", "#BFD8F2", "#C9DEC3", "#FBE3D6"];
    var arr = [];
    cores.forEach(function (hx) {
      arr.push(parseInt(hx.substr(1, 2), 16) / 255, parseInt(hx.substr(3, 2), 16) / 255, parseInt(hx.substr(5, 2), 16) / 255);
    });
    gl.uniform3fv(gl.getUniformLocation(prog, "c"), new Float32Array(arr));
    var uRes = gl.getUniformLocation(prog, "res"), uT = gl.getUniformLocation(prog, "t"),
      uMouse = gl.getUniformLocation(prog, "mouse"), uPush = gl.getUniformLocation(prog, "push");

    // Resolução baixa de propósito: a névoa é desfocada, e assim fica leve.
    function medir() {
      var w = Math.max(64, Math.round(canvas.clientWidth / 6)), hgt = Math.max(64, Math.round(canvas.clientHeight / 6));
      if (canvas.width !== w || canvas.height !== hgt) { canvas.width = w; canvas.height = hgt; gl.viewport(0, 0, w, hgt); }
    }
    medir(); window.addEventListener("resize", medir);

    var alvo = { x: .5, y: .5 }, mouse = { x: .5, y: .5 }, empurrao = 0, energia = 0;
    window.addEventListener("pointermove", function (e) {
      var nx = e.clientX / window.innerWidth, ny = 1 - e.clientY / window.innerHeight;
      energia = Math.min(1, energia + Math.hypot(nx - alvo.x, ny - alvo.y) * 6);
      alvo.x = nx; alvo.y = ny;
    }, { passive: true });

    var inicio = performance.now(), ultimo = 0, t0 = Math.random() * 100;
    function quadro(agora) {
      if (!document.hidden && agora - ultimo > 33) {
        ultimo = agora;
        mouse.x += (alvo.x - mouse.x) * .08; mouse.y += (alvo.y - mouse.y) * .08;
        empurrao += (energia - empurrao) * .08; energia *= .9; // persiste e some aos poucos
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uT, t0 + (agora - inicio) / 1000 * 0.45 * 2.2);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.uniform1f(uPush, empurrao);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      if (!calmo) requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
  }

  /* ---------- Orquídeas em aquarela (desenho próprio, gerado) ---------- */
  var PALETAS = {
    // [centro, pétala, veio, labelo]
    rosa: ["#FFE6EF", "#F4A3C3", "#D9668F", "#C2407E"],
    lilas: ["#F3EAFF", "#C7A6EC", "#9C7BC9", "#7E4BB5"],
    pessego: ["#FFEDE4", "#F7B9A8", "#E28A80", "#D4567A"],
    manteiga: ["#FFF6D8", "#F5D98A", "#D4A64A", "#C9617E"]
  };
  var PINCEL = ["#CFE0C8", "#C9DCF5", "#F6C1D6", "#FFF1C9", "#FBD3C6", "#FFFFFF", "#E9D5FA"];
  var contador = 0;

  function sorte(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function f1(v) { return v.toFixed(1); }

  function orquideaSVG(nome, seed, pintas) {
    var c = PALETAS[nome] || PALETAS.rosa, id = "orq" + (contador++), r = sorte(seed * 7919 + 13);
    var g = "url(#g" + id + ")";
    var s = '<svg viewBox="0 0 300 300" xmlns="' + SVGNS + '" aria-hidden="true"><defs>' +
      '<radialGradient id="g' + id + '" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="' + c[0] + '"/>' +
      '<stop offset=".55" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[1] + '" stop-opacity=".75"/></radialGradient>' +
      '<filter id="f' + id + '" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="' + seed + '"/>' +
      '<feDisplacementMap in="SourceGraphic" scale="16"/></filter></defs><g filter="url(#f' + id + ')">';
    // pétalas e sépalas
    s += '<ellipse cx="150" cy="72" rx="30" ry="64" fill="' + g + '" opacity=".9"/>' +
      '<ellipse cx="92" cy="208" rx="26" ry="60" transform="rotate(38 92 208)" fill="' + g + '" opacity=".9"/>' +
      '<ellipse cx="208" cy="208" rx="26" ry="60" transform="rotate(-38 208 208)" fill="' + g + '" opacity=".9"/>' +
      '<ellipse cx="82" cy="128" rx="64" ry="52" transform="rotate(-14 82 128)" fill="' + g + '"/>' +
      '<ellipse cx="218" cy="128" rx="64" ry="52" transform="rotate(14 218 128)" fill="' + g + '"/>';
    // veios
    for (var i = 0; i < 5; i++) {
      var v = ' stroke="' + c[2] + '" stroke-width="1.6" fill="none" opacity=".35" stroke-linecap="round"/>';
      s += '<path d="M150 150 Q' + (104 + 6 * i) + ' 139 ' + f1(28.6 + 8 * i) + ' ' + f1(107.9 + 4 * i) + '"' + v;
      s += '<path d="M150 150 Q' + (172 + 6 * i) + ' 139 ' + f1(239.4 + 8 * i) + ' ' + f1(107.9 + 4 * i) + '"' + v;
      s += '<path d="M150 150 Q' + (138 + 6 * i) + ' 111 ' + (134 + 8 * i) + ' ' + f1(21.1 + 4 * i) + '"' + v;
    }
    // pinceladas de aquarela
    for (var k = 0; k < 50; k++) {
      var x = 30 + r() * 230, y = 40 + r() * 205, L = 8 + r() * 16, cx = x + L / 2;
      s += '<path d="M' + f1(x) + ' ' + f1(y) + ' l' + f1(L) + ' ' + f1(r() * 4 - 2) + '" transform="rotate(' + Math.round(r() * 180) +
        ' ' + f1(cx) + ' ' + f1(y) + ')" stroke="' + PINCEL[Math.floor(r() * PINCEL.length)] + '" stroke-width="' + f1(5 + r() * 6) +
        '" stroke-linecap="round" opacity="' + (0.26 + r() * 0.34).toFixed(2) + '"/>';
    }
    // pintinhas
    if (pintas) {
      for (var j = 0; j < 40; j++) {
        s += '<circle cx="' + f1(55 + r() * 195) + '" cy="' + f1(85 + r() * 140) + '" r="' + f1(1.5 + r() * 3) + '" fill="' + c[3] + '" opacity=".45"/>';
      }
    }
    // labelo e coluna
    s += '<path d="M150 160 C122 166 114 204 132 226 C140 238 160 238 168 226 C186 204 178 166 150 160Z" fill="' + c[3] + '" opacity=".85"/>' +
      '<ellipse cx="128" cy="182" rx="13" ry="18" transform="rotate(-30 128 182)" fill="' + c[3] + '" opacity=".6"/>' +
      '<ellipse cx="172" cy="182" rx="13" ry="18" transform="rotate(30 172 182)" fill="' + c[3] + '" opacity=".6"/>' +
      '<path d="M140 200 Q150 214 160 200" stroke="#FFF3C4" stroke-width="3" fill="none" opacity=".7"/>' +
      '<ellipse cx="150" cy="154" rx="9" ry="12" fill="#FFF8E6"/><ellipse cx="150" cy="150" rx="5" ry="5" fill="#F4C95D" opacity=".9"/>';
    return s + "</g></svg>";
  }

  function pintarOrquideas() {
    document.querySelectorAll("[data-orquidea]").forEach(function (el) {
      var alvo = el.querySelector(".balanco");
      if (!alvo) return;
      alvo.innerHTML = orquideaSVG(el.getAttribute("data-orquidea"), +el.getAttribute("data-semente") || 11, el.hasAttribute("data-pintas"));
    });
  }

  /* ---------- Entradas ao rolar (repetem ao voltar, como no Framer) ---------- */
  function observarEntradas() {
    var alvos = document.querySelectorAll(".entra:not(.ao-abrir), .na-tela");
    if (!("IntersectionObserver" in window) || calmo) {
      alvos.forEach(function (el) { el.classList.add("visivel"); });
      return;
    }
    var io = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) { it.target.classList.toggle("visivel", it.isIntersecting); });
    }, { threshold: 0.2, rootMargin: "0px 0px -5% 0px" });
    alvos.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Navegação ---------- */
  function navegacao() {
    var nav = document.querySelector(".nav"), botao = document.querySelector(".menu-botao");
    if (botao && nav) {
      botao.addEventListener("click", function () {
        var aberta = nav.classList.toggle("aberta");
        botao.setAttribute("aria-expanded", aberta ? "true" : "false");
      });
      nav.querySelectorAll(".nav-links a").forEach(function (a) {
        a.addEventListener("click", function () { nav.classList.remove("aberta"); botao.setAttribute("aria-expanded", "false"); });
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { nav.classList.remove("aberta"); botao.setAttribute("aria-expanded", "false"); }
      });
    }
    // link da seção visível
    var links = document.querySelectorAll('.nav-links a[href^="#"]');
    if (!links.length || !("IntersectionObserver" in window)) return;
    var mapa = {};
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s) mapa[s.id] = a; });
    var io = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) {
        if (it.isIntersecting && mapa[it.target.id]) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          mapa[it.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(mapa).forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---------- Filtro de projetos ---------- */
  function filtros() {
    var chips = document.querySelectorAll("[data-filtro]");
    var cases = document.querySelectorAll("[data-tags]");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var f = chip.getAttribute("data-filtro");
        chips.forEach(function (c) { c.classList.toggle("ativo", c === chip); c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
        cases.forEach(function (el) {
          el.hidden = !(f === "todos" || el.getAttribute("data-tags").split(" ").indexOf(f) > -1);
        });
      });
    });
  }

  montarAtmosfera();
  pintarOrquideas();
  navegacao();

  /* ---------- Contato: copia o e-mail com um clique ---------- */
  function copiarEmail() {
    var botao = document.querySelector(".copiar-email"), dica = document.getElementById("email-dica");
    if (!botao) return;
    var email = botao.getAttribute("data-email"), espera;
    function copiarAntigo() {
      var t = document.createElement("textarea"); t.value = email; t.setAttribute("readonly", "");
      t.style.cssText = "position:fixed;opacity:0;top:0;left:0"; document.body.appendChild(t); t.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} t.remove(); return ok;
    }
    function feito() {
      botao.classList.add("copiado"); if (dica) { dica.textContent = "e-mail copiado ✿"; dica.classList.add("oculta"); }
      clearTimeout(espera); espera = setTimeout(function () { botao.classList.remove("copiado"); if (dica) { dica.textContent = "clique para copiar ✿"; dica.classList.remove("oculta"); } }, 2400);
    }
    botao.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(feito, function () { if (copiarAntigo()) feito(); else window.location.href = "mailto:" + email; });
      } else if (copiarAntigo()) feito(); else window.location.href = "mailto:" + email;
    });
  }
  copiarEmail();
  /* ---------- Rastro de pólen e brilhos no cursor (só mouse, sem toque) ---------- */
  function vagalume() {
    if (!window.matchMedia) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var tela = document.createElement("canvas"); tela.className = "polen"; tela.setAttribute("aria-hidden", "true");
    document.body.appendChild(tela);
    var ctx = tela.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2);
    function ajustar() { tela.width = innerWidth * dpr; tela.height = innerHeight * dpr; tela.style.width = innerWidth + "px"; tela.style.height = innerHeight + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    ajustar(); window.addEventListener("resize", ajustar);
    var ultimo = { x: -999, y: -999 }, graos = [], rodando = false, conta = 0;
    var cores = ["246,214,140", "200,176,240", "244,190,210"];
    document.addEventListener("mousemove", function (e) {
      var dx = e.clientX - ultimo.x, dy = e.clientY - ultimo.y;
      if (dx * dx + dy * dy < 260 || graos.length > 50) return;
      ultimo.x = e.clientX; ultimo.y = e.clientY; conta++;
      var brilho = conta % 11 === 0;
      graos.push({ x: e.clientX + (Math.random() - .5) * 10, y: e.clientY + (Math.random() - .5) * 10,
        vx: (Math.random() - .5) * .2, vy: -.08 - Math.random() * .22,
        r: brilho ? 3.5 + Math.random() * 2 : .45 + Math.random() * .7,
        gira: Math.random() * 6.283, vgira: (Math.random() - .5) * .02,
        vida: 0, dura: brilho ? 110 : 80 + Math.random() * 60, brilho: brilho,
        cor: brilho ? "196,160,240" : cores[(Math.random() * cores.length) | 0] });
      if (!rodando) { rodando = true; requestAnimationFrame(quadro); }
    }, { passive: true });
    function estrela(g, a) {
      var r = g.r * (0.6 + 0.4 * Math.sin(Math.PI * g.vida / g.dura)), f = r * 0.16;
      ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(g.gira);
      ctx.fillStyle = "rgba(" + g.cor + "," + a.toFixed(3) + ")";
      ctx.shadowColor = "rgba(200,176,240," + (a * .8).toFixed(3) + ")"; ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(f, -f, r, 0); ctx.quadraticCurveTo(f, f, 0, r);
      ctx.quadraticCurveTo(-f, f, -r, 0); ctx.quadraticCurveTo(-f, -f, 0, -r); ctx.fill(); ctx.restore();
    }
    function quadro() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (var i = graos.length - 1; i >= 0; i--) {
        var g = graos[i]; g.vida++; g.x += g.vx; g.y += g.vy; g.vx *= .99; g.gira += g.vgira;
        var t = g.vida / g.dura; if (t >= 1) { graos.splice(i, 1); continue; }
        var a = Math.sin(Math.PI * Math.min(1, t * 1.5)) * (1 - t) * (g.brilho ? .8 : .7);
        if (g.brilho) { estrela(g, a); continue; }
        var grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r * 3);
        grad.addColorStop(0, "rgba(" + g.cor + "," + a.toFixed(3) + ")"); grad.addColorStop(1, "rgba(" + g.cor + ",0)");
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(g.x, g.y, g.r * 3, 0, 6.283); ctx.fill();
      }
      if (graos.length) requestAnimationFrame(quadro); else rodando = false;
    }
  }
  vagalume();

  /* ---------- Nome em pigmento: degradê contínuo + apelidos que se revezam ---------- */
  function nomePigmento() {
    var nome = document.querySelector(".nome-pigmento");
    if (!nome) return;
    var titulo = nome.closest(".titulo-flor"), joaninha = titulo && titulo.querySelector(".joaninha-pouso");
    function alinhar() {
      nome.querySelectorAll(".l").forEach(function (l) { l.style.setProperty("--x", l.offsetLeft + "px"); });
    }
    function medirLargura(texto) {
      var m = document.createElement("span");
      m.className = "nome-pigmento"; m.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;width:auto;animation:none";
      m.textContent = texto; nome.parentNode.appendChild(m);
      var w = m.getBoundingClientRect().width; m.remove(); return w;
    }
    function preparar() {
      nome.style.width = "";
      nome.style.setProperty("--larg", Math.round(nome.offsetWidth * 2.2) + "px");
      nome.style.width = nome.getBoundingClientRect().width + "px";
      alinhar();
    }
    preparar();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(preparar);

    var nomes = (nome.getAttribute("data-apelidos") || "").split("|").filter(Boolean);
    var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (nomes.length < 2 || calmo) return;
    var atual = 0;

    function letras(texto) {
      var frag = document.createDocumentFragment(), i = 0;
      texto.split(" ").forEach(function (palavra, k) {
        if (k) frag.appendChild(document.createTextNode(" "));
        var p = document.createElement("span"); p.className = "p";
        palavra.split("").forEach(function (ch) {
          var l = document.createElement("span"); l.className = "l nova"; l.style.setProperty("--i", i++); l.textContent = ch; p.appendChild(l);
        });
        frag.appendChild(p);
      });
      return frag;
    }
    function trocar() {
      if (document.hidden) { setTimeout(trocar, 2000); return; }
      atual = (atual + 1) % nomes.length;
      var velhas = nome.querySelectorAll(".l");
      velhas.forEach(function (l, i) {
        l.style.setProperty("--dx", (0.4 + Math.random() * 0.9).toFixed(2) + "em");
        l.style.setProperty("--dy", (-0.5 - Math.random() * 0.8).toFixed(2) + "em");
        l.style.setProperty("--gira", Math.round(20 + Math.random() * 50) + "deg");
        l.style.setProperty("--j", i);
        l.classList.add("vai");
      });
      if (joaninha) joaninha.classList.add("voa");
      var novaLarg = medirLargura(nomes[atual]);
      setTimeout(function () { nome.style.width = novaLarg + "px"; }, 500);
      setTimeout(function () {
        nome.textContent = "";
        nome.appendChild(letras(nomes[atual]));
        alinhar();
      }, 1500);
      setTimeout(function () { if (joaninha) joaninha.classList.remove("voa"); }, 2300);
      setTimeout(trocar, 1500 + 5200);
    }
    setTimeout(trocar, 7000);
  }
  nomePigmento();
  filtros();
  observarEntradas();
  // dispara as entradas da abertura depois do primeiro quadro
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.add("carregado"); }); });
})();
