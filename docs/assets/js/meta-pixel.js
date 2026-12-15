// node_modules/vanilla-cookieconsent/dist/cookieconsent.mjs
/*!
* CookieConsent 3.3.1
* https://github.com/orestbida/cookieconsent
* Author Orest Bida
* Released under the MIT License
*/
var e = "opt-in";
var t = "opt-out";
var o = "show--consent";
var n = "show--preferences";
var a = "disable--interaction";
var s = "data-category";
var c = "div";
var r = "button";
var i = "aria-hidden";
var l = "btn-group";
var d = "click";
var _ = "data-role";
var f = "consentModal";
var u = "preferencesModal";

class p {
  constructor() {
    this.t = { mode: e, revision: 0, autoShow: true, lazyHtmlGeneration: true, autoClearCookies: true, manageScriptTags: true, hideFromBots: true, respectGpc: false, cookie: { name: "cc_cookie", expiresAfterDays: 182, domain: "", path: "/", secure: true, sameSite: "Lax" } }, this.o = { i: {}, l: "", _: {}, u: {}, p: {}, m: [], v: false, h: null, C: null, S: null, M: "", k: true, D: false, T: false, N: false, A: false, H: [], j: false, I: true, P: [], L: false, V: "", F: false, O: [], R: [], B: [], $: [], G: false, U: false, J: false, q: [], K: [], W: [], X: {}, Y: {}, Z: {}, ee: {}, te: {}, oe: [] }, this.ne = { ae: {}, se: {} }, this.ce = {}, this.re = { ie: "cc:onFirstConsent", le: "cc:onConsent", de: "cc:onChange", _e: "cc:onModalShow", fe: "cc:onModalHide", ue: "cc:onModalReady" };
  }
}
var m = new p;
var g = (e2, t2) => e2.indexOf(t2);
var b = (e2, t2) => g(e2, t2) !== -1;
var v = (e2) => Object.keys(e2);
var h = (e2) => Array.from(new Set(e2));
var y = (e2) => {
  if (typeof e2 != "object" || e2 === null)
    return e2;
  if (e2 instanceof Date)
    return new Date(e2.getTime());
  let t2 = Array.isArray(e2) ? [] : {};
  for (let o2 in e2) {
    let n2 = e2[o2];
    t2[o2] = y(n2);
  }
  return t2;
};
var C = (e2, t2) => {
  const o2 = e2 || [], n2 = t2 || [];
  return o2.filter((e3) => !b(n2, e3)).concat(n2.filter((e3) => !b(o2, e3)));
};
var w = () => document.activeElement;
var S = (e2) => e2.preventDefault();
var x = (e2, t2) => e2.querySelectorAll(t2);
var M = (e2) => e2.dispatchEvent(new Event("change"));
var k = (e2, t2) => {
  const o2 = document.createElement(e2);
  return e2 === r && (o2.type = e2), t2 && A(o2, t2), o2;
};
var D = (e2, t2, o2) => e2.setAttribute(t2, o2);
var T = (e2, t2, o2) => {
  e2.removeAttribute(o2 ? "data-" + t2 : t2);
};
var E = (e2, t2, o2) => e2.getAttribute(o2 ? "data-" + t2 : t2);
var N = (e2, t2) => e2.appendChild(t2);
var A = (e2, t2) => e2.classList.add(t2);
var H = (e2, t2) => A(e2, "cm__" + t2);
var j = (e2, t2) => A(e2, "pm__" + t2);
var I = (e2, t2) => e2.classList.remove(t2);
var P = (e2, t2, o2, n2) => {
  e2.addEventListener(t2, o2), n2 && m.o.m.push({ pe: e2, me: t2, ge: o2 });
};
var L = (e2, t2, o2) => {
  e2 && (t2 && (e2.tabIndex = -1), e2.focus({ preventScroll: o2 }), t2 && e2.removeAttribute("tabindex"));
};
var V = () => {
  const { be: e2, ve: t2 } = m.ne;
  return [...new Set([e2, t2])].filter((e3) => e3);
};
var F = (e2, t2, o2 = V()) => {
  for (const n2 of o2)
    n2.classList.toggle(e2, !!t2);
};
var O;
var R = (e2) => {
  clearTimeout(O);
  const t2 = V();
  e2 ? F(a, true, t2) : O = setTimeout(() => {
    F(a, false, t2);
  }, 500);
};
var B = (e2) => Array.isArray(e2);
var $ = (e2) => typeof e2 == "string";
var G = (e2) => !!e2 && typeof e2 == "object" && !B(e2);
var U = (e2) => typeof e2 == "function";
var J = () => {
  const e2 = m.ne.ae;
  if (!e2)
    return [];
  let t2 = [];
  for (let o2 in e2)
    e2[o2].checked && t2.push(o2);
  return t2;
};
var z = () => m.t.respectGpc && m.o.k && navigator.globalPrivacyControl === true;
var q = (e2, t2, o2) => {
  const n2 = m.o;
  return !!n2.F[e2].readOnly || (o2 ? t2 ? b(n2.Y[e2], t2) : b(n2.R, e2) : b(n2.$, e2));
};
var K = (e2) => {
  const { ae: t2, se: o2 } = m.ne;
  for (const n2 in t2) {
    const a2 = [];
    t2[n2].checked = q(n2, "", e2);
    for (const t3 in o2[n2]) {
      const s2 = o2[n2][t3];
      s2.checked = q(n2, t3, e2), s2.checked && a2.push(t3);
    }
    m.o.Z[n2] = a2;
  }
};
var Q = (e2) => {
  m.o.R = h(e2), m.o.V = (() => {
    let e3 = "custom";
    const { R: t2, O: o2, B: n2 } = m.o, a2 = t2.length;
    return a2 === o2.length ? e3 = "all" : a2 === n2.length && (e3 = "necessary"), e3;
  })();
};
var W = (e2, t2) => dispatchEvent(new CustomEvent(e2, { detail: t2 }));
var X = (e2, t2, o2) => {
  const { de: n2, le: a2, ie: s2, fe: c2, ue: r2, _e: i2 } = m.ce, l2 = m.re;
  if (t2) {
    const n3 = { modalName: t2 };
    return e2 === l2._e ? U(i2) && i2(n3) : e2 === l2.fe ? U(c2) && c2(n3) : (n3.modal = o2, U(r2) && r2(n3)), W(e2, n3);
  }
  const d2 = { cookie: m.o.p };
  e2 === l2.ie ? U(s2) && s2(y(d2)) : e2 === l2.le ? U(a2) && a2(y(d2)) : (d2.changedCategories = m.o.P, d2.changedServices = m.o.ee, U(n2) && n2(y(d2))), W(e2, y(d2));
};
var Y = () => {
  const { R: e2, Y: t2, ee: o2, O: n2, X: a2, oe: c2, P: r2 } = m.o;
  for (const e3 of n2) {
    const n3 = o2[e3], s2 = n3 && n3.length > 0 ? n3 : t2[e3] || [];
    for (const o3 of s2) {
      const n4 = a2[e3][o3];
      if (!n4)
        continue;
      const { onAccept: s3, onReject: c3 } = n4;
      !n4.he && b(t2[e3], o3) ? (n4.he = true, U(s3) && s3()) : n4.he && !b(t2[e3], o3) && (n4.he = false, U(c3) && c3());
    }
  }
  if (!m.t.manageScriptTags)
    return;
  const i2 = (n3, a3) => {
    if (a3 >= n3.length)
      return;
    const l2 = c2[a3];
    if (l2.ye)
      return i2(n3, a3 + 1);
    const { Ce: d2, we: _2, Se: f2 } = l2, u2 = b(e2, _2), p2 = !!f2 && b(t2[_2], f2);
    if (!f2 && !l2.xe && u2 || !f2 && l2.xe && !u2 && b(r2, _2) || f2 && !l2.xe && p2 || f2 && l2.xe && !p2 && b(o2[_2] || [], f2)) {
      l2.ye = true;
      const e3 = E(d2, "type", true);
      T(d2, "type", !!e3), T(d2, s);
      let t3 = E(d2, "src", true);
      t3 && T(d2, "src", true);
      const o3 = k("script");
      o3.textContent = d2.innerHTML;
      for (const { nodeName: e4 } of d2.attributes)
        D(o3, e4, d2[e4] || E(d2, e4));
      e3 && (o3.type = e3), t3 ? o3.src = t3 : t3 = d2.src;
      const c3 = !!t3 && (!e3 || ["text/javascript", "module"].includes(e3));
      if (c3 && (o3.onload = o3.onerror = () => {
        i2(n3, ++a3);
      }), d2.replaceWith(o3), c3)
        return;
    }
    i2(n3, ++a3);
  };
  i2(c2, 0);
};
var Z = (e2, t2, o2, n2) => {
  const a2 = "accept-", { show: s2, showPreferences: c2, hide: r2, hidePreferences: i2, acceptCategory: l2 } = t2, _2 = e2 || document, f2 = (e3) => x(_2, `[data-cc="${e3}"]`), u2 = (e3, t3) => {
    S(e3), l2(t3), i2(), r2();
  }, p2 = f2("show-preferencesModal"), g2 = f2("show-consentModal"), b2 = f2(a2 + "all"), v2 = f2(a2 + "necessary"), h2 = f2(a2 + "custom"), y2 = m.t.lazyHtmlGeneration;
  for (const e3 of p2)
    D(e3, "aria-haspopup", "dialog"), P(e3, d, (e4) => {
      S(e4), c2();
    }, true), y2 && (P(e3, "mouseenter", (e4) => {
      S(e4), m.o.A || o2(t2, n2);
    }, true), P(e3, "focus", () => {
      m.o.A || o2(t2, n2);
    }, true));
  for (let e3 of g2)
    D(e3, "aria-haspopup", "dialog"), P(e3, d, (e4) => {
      S(e4), s2(true);
    }, true);
  for (let e3 of b2)
    P(e3, d, (e4) => {
      u2(e4, "all");
    }, true);
  for (let e3 of h2)
    P(e3, d, (e4) => {
      u2(e4);
    }, true);
  for (let e3 of v2)
    P(e3, d, (e4) => {
      u2(e4, []);
    }, true);
};
var ee = (e2) => {
  const { ne: t2, o: o2 } = m;
  ((e3) => {
    const n2 = e3 === t2.Me, a2 = o2.i.disablePageInteraction ? t2.be : n2 ? t2.ke : t2.be;
    P(a2, "keydown", (a3) => {
      if (a3.key !== "Tab" || !(n2 ? o2.T && !o2.N : o2.N))
        return;
      const s2 = w(), c2 = n2 ? o2.q : o2.K;
      if (c2.length !== 0)
        if (a3.shiftKey) {
          const o3 = n2 ? t2.De : t2.Te;
          s2 !== c2[0] && s2 !== o3 && e3.contains(s2) || (S(a3), L(c2[1]));
        } else
          s2 !== c2[1] && e3.contains(s2) || (S(a3), L(c2[0]));
    }, true);
  })(e2);
};
var te = ["[href]", r, "input", "details", "[tabindex]"].map((e2) => e2 + ':not([tabindex="-1"])').join(",");
var oe = (e2) => {
  const { o: t2, ne: o2 } = m, n2 = (e3, t3) => {
    const o3 = x(e3, te);
    t3[0] = o3[0], t3[1] = o3[o3.length - 1];
  };
  e2 === 1 && t2.D && n2(o2.Me, t2.q), e2 === 2 && t2.A && n2(o2.Ee, t2.K);
};
var ne = ["M 19.5 4.5 L 4.5 19.5 M 4.5 4.501 L 19.5 19.5", "M 3.572 13.406 L 8.281 18.115 L 20.428 5.885", "M 21.999 6.94 L 11.639 17.18 L 2.001 6.82 "];
var ae = (e2 = 0, t2 = 1.5) => `<svg aria-hidden="true" viewBox="0 0 24 24" stroke-width="${t2}"><path d="${ne[e2]}"/></svg>`;
var se = "bottom";
var ce = "left";
var re = "center";
var ie = "right";
var le = "inline";
var de = "wide";
var _e = "pm--";
var fe = ["middle", "top", se];
var ue = [ce, re, ie];
var pe = { box: { Ne: [de, le], Ae: fe, He: ue, je: se, Ie: ie }, cloud: { Ne: [le], Ae: fe, He: ue, je: se, Ie: re }, bar: { Ne: [le], Ae: fe.slice(1), He: [], je: se, Ie: "" } };
var me = { box: { Ne: [], Ae: [], He: [], je: "", Ie: "" }, bar: { Ne: [de], Ae: [], He: [ce, ie], je: "", Ie: ce } };
var ge = (e2) => {
  const t2 = m.o.i.guiOptions, o2 = t2 && t2.consentModal, n2 = t2 && t2.preferencesModal;
  e2 === 0 && be(m.ne.Me, pe, o2, "cm--", "box", "cm"), e2 === 1 && be(m.ne.Ee, me, n2, _e, "box", "pm");
};
var be = (e2, t2, o2, n2, a2, s2) => {
  e2.className = s2;
  const c2 = o2 && o2.layout, r2 = o2 && o2.position, i2 = o2 && o2.flipButtons, l2 = !o2 || o2.equalWeightButtons !== false, d2 = c2 && c2.split(" ") || [], _2 = d2[0], f2 = d2[1], u2 = _2 in t2 ? _2 : a2, p2 = t2[u2], g2 = b(p2.Ne, f2) && f2, v2 = r2 && r2.split(" ") || [], h2 = v2[0], y2 = n2 === _e ? v2[0] : v2[1], C2 = b(p2.Ae, h2) ? h2 : p2.je, w2 = b(p2.He, y2) ? y2 : p2.Ie, S2 = (t3) => {
    t3 && A(e2, n2 + t3);
  };
  S2(u2), S2(g2), S2(C2), S2(w2), i2 && S2("flip");
  const x2 = s2 + "__btn--secondary";
  if (s2 === "cm") {
    const { Pe: e3, Le: t3 } = m.ne;
    e3 && (l2 ? I(e3, x2) : A(e3, x2)), t3 && (l2 ? I(t3, x2) : A(t3, x2));
  } else {
    const { Ve: e3 } = m.ne;
    e3 && (l2 ? I(e3, x2) : A(e3, x2));
  }
};
var ve = (e2, t2) => {
  const { o: o2, ne: n2 } = m, { hide: a2, hidePreferences: s2, acceptCategory: f2 } = e2, p2 = (e3) => {
    f2(e3), s2(), a2();
  }, g2 = o2.u && o2.u.preferencesModal;
  if (!g2)
    return;
  const { title: b2, closeIconLabel: h2, acceptAllBtn: y2, acceptNecessaryBtn: C2, savePreferencesBtn: w2 } = g2, S2 = g2.sections || [], x2 = y2 || C2 || w2;
  if (n2.Fe)
    n2.Oe = k(c, "pm__body");
  else {
    n2.Fe = k(c, "pm-wrapper");
    const e3 = k("div", "pm-overlay");
    N(n2.Fe, e3), P(e3, d, s2), n2.Ee = k(c, "pm"), D(n2.Ee, "role", "dialog"), D(n2.Ee, i, true), D(n2.Ee, "aria-modal", true), D(n2.Ee, "aria-labelledby", "pm__title"), P(n2.be, "keydown", (e4) => {
      e4.key === "Escape" && s2();
    }, true), n2.Re = k(c, "pm__header"), n2.Be = k("h2", "pm__title"), n2.Be.id = "pm__title", n2.$e = k(r, "pm__close-btn"), D(n2.$e, "aria-label", g2.closeIconLabel || ""), P(n2.$e, d, s2), n2.Ge = k("span"), n2.Ge.innerHTML = ae(), N(n2.$e, n2.Ge), n2.Ue = k(c, "pm__body"), n2.Je = k(c, "pm__footer"), n2.ze = k(c), n2.qe = k(c), j(n2.ze, l), j(n2.qe, l), N(n2.Je, n2.ze), N(n2.Je, n2.qe), N(n2.Re, n2.Be), N(n2.Re, n2.$e), n2.Te = n2.Be, D(n2.Te, "tabIndex", -1), N(n2.Ee, n2.Re), N(n2.Ee, n2.Ue), N(n2.Fe, n2.Ee);
  }
  let M2;
  b2 && (n2.Be.innerHTML = b2, h2 && D(n2.$e, "aria-label", h2)), S2.forEach((e3, t3) => {
    const { title: a3, description: s3, linkedCategory: l2 } = e3, d2 = l2 && o2.F[l2], _2 = e3.cookieTable, f3 = _2 && _2.body, u2 = f3 && f3.length > 0, p3 = !!d2, m2 = p3 && o2.X[l2], b3 = G(m2) && v(m2) || [], h3 = p3 && !!a3 && (!!s3 || !!u2 || v(m2).length > 0), y3 = b3.length, C3 = l2 + "-desc", w3 = k(c, "pm__section");
    let S3, x3;
    if ((h3 || s3) && (S3 = k(c, "pm__section-desc-wrapper")), h3 && y3 > 0 && N(S3, he(m2, b3, d2, l2)), a3) {
      const e4 = k(c);
      if (x3 = k(p3 ? r : c), j(e4, "section-title-wrapper"), j(x3, "section-title"), x3.innerHTML = a3, N(e4, x3), p3) {
        w3.className += "--toggle";
        const t4 = xe(a3, l2, d2), o3 = g2.serviceCounterLabel;
        if (y3 > 0 && $(o3) && N(x3, ye(y3, o3)), h3) {
          const t5 = k("span");
          t5.innerHTML = ae(2, 3.5), j(t5, "section-arrow"), N(e4, t5), j(w3, "section--expandable"), D(x3, "aria-expanded", false), D(x3, "aria-controls", C3);
        }
        N(e4, t4);
      } else
        D(x3, "role", "heading"), D(x3, "aria-level", "3");
      N(w3, e4);
    }
    if (s3) {
      const e4 = k("p", "pm__section-desc");
      e4.innerHTML = s3, N(S3, e4);
    }
    h3 && (D(S3, i, "true"), S3.id = C3, Ce(x3, w3, S3), u2 && N(S3, we(_2, t3))), (h3 || s3) && N(w3, S3);
    const T2 = n2.Oe || n2.Ue;
    p3 ? (M2 || (M2 = k(c, "pm__section-toggles")), M2.appendChild(w3)) : M2 = null, N(T2, M2 || w3);
  }), y2 && (n2.Ke || (n2.Ke = k(r, "pm__btn"), D(n2.Ke, _, "all"), N(n2.ze, n2.Ke), P(n2.Ke, d, () => p2("all"))), n2.Ke.innerHTML = y2), C2 && (n2.Ve || (n2.Ve = k(r, "pm__btn"), D(n2.Ve, _, "necessary"), N(n2.ze, n2.Ve), P(n2.Ve, d, () => p2([]))), n2.Ve.innerHTML = C2), w2 && (n2.Qe || (n2.Qe = k(r, "pm__btn"), j(n2.Qe, "btn--secondary"), D(n2.Qe, _, "save"), N(n2.qe, n2.Qe), P(n2.Qe, d, () => p2())), n2.Qe.innerHTML = w2), n2.Oe && (n2.Ee.replaceChild(n2.Oe, n2.Ue), n2.Ue = n2.Oe), x2 && N(n2.Ee, n2.Je), ge(1), o2.A || (o2.A = true, X(m.re.ue, u, n2.Ee), t2(), N(n2.ke, n2.Fe), ee(n2.Ee), setTimeout(() => A(n2.Fe, "cc--anim"), 100)), oe(2);
};
var he = (e2, t2, o2, n2) => {
  const a2 = k(c, "pm__section-services");
  for (const s2 of t2) {
    const t3 = e2[s2], r2 = t3 && t3.label || s2, i2 = k(c), l2 = k(c), d2 = k(c), _2 = k(c);
    j(i2, "service"), j(_2, "service-title"), j(l2, "service-header"), j(d2, "service-icon");
    const f2 = xe(r2, s2, o2, true, n2);
    _2.innerHTML = r2, N(l2, d2), N(l2, _2), N(i2, l2), N(i2, f2), N(a2, i2);
  }
  return a2;
};
var ye = (e2, t2) => {
  const o2 = k("span", "pm__badge");
  if (j(o2, "service-counter"), D(o2, i, true), D(o2, "data-servicecounter", e2), t2) {
    const n2 = t2.split("|");
    t2 = n2.length > 1 && e2 > 1 ? n2[1] : n2[0], D(o2, "data-counterlabel", t2);
  }
  return o2.innerHTML = e2 + (t2 ? " " + t2 : ""), o2;
};
var Ce = (e2, t2, o2) => {
  P(e2, d, () => {
    t2.classList.contains("is-expanded") ? (I(t2, "is-expanded"), D(e2, "aria-expanded", "false"), D(o2, i, "true")) : (A(t2, "is-expanded"), D(e2, "aria-expanded", "true"), T(o2, i));
  });
};
var we = (e2, t2) => {
  const o2 = k("table"), n2 = k("thead"), a2 = k("tbody"), s2 = e2.caption;
  if (s2) {
    const e3 = k("caption", "pm__table-caption");
    e3.innerHTML = s2, o2.appendChild(e3);
  }
  j(o2, "section-table"), j(n2, "table-head"), j(a2, "table-body");
  const r2 = e2.headers, i2 = v(r2), l2 = m.ne.We.createDocumentFragment(), d2 = k("tr");
  for (const e3 of i2) {
    const o3 = r2[e3], n3 = k("th");
    n3.id = "cc__row-" + e3 + t2, D(n3, "scope", "col"), j(n3, "table-th"), n3.innerHTML = o3, N(l2, n3);
  }
  N(d2, l2), N(n2, d2);
  const _2 = m.ne.We.createDocumentFragment();
  for (const o3 of e2.body) {
    const e3 = k("tr", "pm__table-tr");
    for (const n3 of i2) {
      const a3 = r2[n3], s3 = o3[n3], i3 = k("td"), l3 = k(c);
      j(i3, "table-td"), D(i3, "data-column", a3), D(i3, "headers", "cc__row-" + n3 + t2), l3.insertAdjacentHTML("beforeend", s3), N(i3, l3), N(e3, i3);
    }
    N(_2, e3);
  }
  return N(a2, _2), N(o2, n2), N(o2, a2), o2;
};
var Se = (e2) => {
  const t2 = k("template");
  t2.innerHTML = e2;
  let o2 = "";
  for (const e3 of t2.content.childNodes)
    e3.nodeType === Node.TEXT_NODE && (o2 += e3.textContent);
  return o2;
};
function xe(e2, t2, o2, n2, a2) {
  const { o: c2, ne: r2 } = m, l2 = k("label"), _2 = k("input"), f2 = k("span"), u2 = k("span"), p2 = k("span"), g2 = k("span"), b2 = k("span");
  return g2.innerHTML = ae(1, 3), b2.innerHTML = ae(0, 3), _2.type = "checkbox", A(l2, "section__toggle-wrapper"), A(_2, "section__toggle"), A(g2, "toggle__icon-on"), A(b2, "toggle__icon-off"), A(f2, "toggle__icon"), A(u2, "toggle__icon-circle"), A(p2, "toggle__label"), D(f2, i, "true"), n2 ? (A(l2, "toggle-service"), D(_2, s, a2), _2.name = "cc-" + a2 + "-" + t2, r2.se[a2][t2] = _2) : (_2.name = "cc-" + t2, r2.ae[t2] = _2), n2 ? ((e3) => {
    P(_2, "change", () => {
      const t3 = r2.se[e3], o3 = r2.ae[e3];
      c2.Z[e3] = [];
      for (let o4 in t3) {
        const n3 = t3[o4];
        n3.checked && c2.Z[e3].push(n3.value);
      }
      o3.checked = c2.Z[e3].length > 0;
    });
  })(a2) : ((e3) => {
    P(_2, d, () => {
      const t3 = r2.se[e3], o3 = _2.checked;
      c2.Z[e3] = [];
      for (let n3 in t3)
        t3[n3].checked = o3, o3 && c2.Z[e3].push(n3);
    });
  })(t2), _2.value = t2, p2.textContent = Se(e2), N(u2, b2), N(u2, g2), N(f2, u2), _2.checked = n2 ? q(a2, t2, !c2.k) : q(t2, "", !c2.k), o2.readOnly && (_2.disabled = true), N(l2, _2), N(l2, f2), N(l2, p2), l2;
}
var Me = () => {
  const e2 = k("span");
  return m.ne.Xe || (m.ne.Xe = e2), e2;
};
var ke = (e2, t2) => {
  const { o: o2, ne: n2 } = m, { hide: a2, showPreferences: s2, acceptCategory: u2 } = e2, p2 = o2.u && o2.u.consentModal;
  if (!p2)
    return;
  const { acceptAllBtn: g2, acceptNecessaryBtn: b2, showPreferencesBtn: v2, closeIconLabel: h2, footer: y2, label: C2, title: w2 } = p2, S2 = (e3) => {
    a2(), u2(e3);
  };
  if (!n2.Ye) {
    n2.Ye = k(c), n2.Me = k(c), n2.Ze = k(c), n2.et = k(c), n2.tt = k(c), A(n2.Ye, "cm-wrapper"), A(n2.Me, "cm"), H(n2.Ze, "body"), H(n2.et, "texts"), H(n2.tt, "btns"), D(n2.Me, i, "true"), o2.v ? (D(n2.Me, "role", "dialog"), D(n2.Me, "aria-modal", "true")) : D(n2.Me, "role", "region"), !C2 && w2 && (D(n2.Me, "aria-labelledby", "cm__title"), D(n2.Me, "aria-describedby", "cm__desc"));
    const e3 = "box", t3 = o2.i.guiOptions, a3 = t3 && t3.consentModal, s3 = (a3 && a3.layout || e3).split(" ")[0] === e3;
    w2 && h2 && s3 && (n2.Le || (n2.Le = k(r), n2.Le.innerHTML = ae(), H(n2.Le, "btn"), H(n2.Le, "btn--close"), P(n2.Le, d, () => {
      S2([]);
    }), N(n2.Ze, n2.Le))), N(n2.Ze, n2.et), N(n2.Me, n2.Ze), N(n2.Ye, n2.Me), n2.De = n2.Me, D(n2.De, "tabIndex", -1);
  }
  C2 && D(n2.Me, "aria-label", C2), n2.Le && h2 && D(n2.Le, "aria-label", h2), w2 && (n2.ot || (n2.ot = k("h2"), n2.ot.className = n2.ot.id = "cm__title", N(n2.et, n2.ot)), n2.ot.innerHTML = w2);
  let x2 = p2.description;
  if (x2 && (o2.j && (x2 = x2.replace("{{revisionMessage}}", o2.I ? "" : p2.revisionMessage || "")), n2.nt || (n2.nt = k("p"), n2.nt.className = n2.nt.id = "cm__desc", N(n2.et, n2.nt)), n2.nt.innerHTML = x2), g2 && (n2.st || (n2.st = k(r), N(n2.st, Me()), H(n2.st, "btn"), D(n2.st, _, "all"), P(n2.st, d, () => {
    S2("all");
  })), n2.st.firstElementChild.innerHTML = g2), b2 && (n2.Pe || (n2.Pe = k(r), N(n2.Pe, Me()), H(n2.Pe, "btn"), D(n2.Pe, _, "necessary"), P(n2.Pe, d, () => {
    S2([]);
  })), n2.Pe.firstElementChild.innerHTML = b2), v2 && (n2.ct || (n2.ct = k(r), N(n2.ct, Me()), H(n2.ct, "btn"), H(n2.ct, "btn--secondary"), D(n2.ct, _, "show"), D(n2.ct, "aria-haspopup", "dialog"), P(n2.ct, "mouseenter", () => {
    o2.A || ve(e2, t2);
  }), P(n2.ct, d, s2)), n2.ct.firstElementChild.innerHTML = v2), n2.rt || (n2.rt = k(c, "cm__" + l), N(n2.tt, n2.rt)), n2.st && N(n2.rt, n2.st), n2.Pe && N(n2.rt, n2.Pe), n2.ct && (n2.Pe && n2.st ? (n2.it || (n2.it = k(c, "cm__" + l), N(n2.tt, n2.it)), I(n2.rt, "cm__" + l + "--uneven"), N(n2.it, n2.ct)) : (N(n2.rt, n2.ct), H(n2.rt, l + "--uneven"))), (n2.st || n2.Pe || n2.ct) && N(n2.Ze, n2.tt), y2) {
    if (!n2.lt) {
      let e3 = k(c), t3 = k(c);
      n2.lt = k(c), H(e3, "footer"), H(t3, "links"), H(n2.lt, "link-group"), N(t3, n2.lt), N(e3, t3), N(n2.Me, e3);
    }
    n2.lt.innerHTML = y2;
  }
  ge(0), o2.D || (o2.D = true, X(m.re.ue, f, n2.Me), t2(), N(n2.ke, n2.Ye), ee(n2.Me)), oe(1), Z(n2.Ze, e2, ve, t2);
};
var De = (e2) => {
  if (!$(e2))
    return null;
  const t2 = m.o._, o2 = (e3) => Object.prototype.hasOwnProperty.call(t2, e3);
  if (o2(e2))
    return e2;
  let n2 = e2.slice(0, 2);
  return o2(n2) ? n2 : null;
};
var Te = () => m.o.l || m.o.i.language.default;
var Ee = (e2) => {
  e2 && (m.o.l = e2);
};
var Ne = async (e2) => {
  const t2 = m.o;
  let o2 = De(e2) ?? Te(), n2 = t2._[o2];
  if ($(n2) ? n2 = await He(n2) : U(n2) && (n2 = await n2()), !n2)
    throw `Could not load translation for the '${o2}' language`;
  return t2.u = n2, Ee(o2), true;
};
var Ae = () => {
  let e2 = m.o.i.language.rtl, t2 = m.ne.ke;
  e2 && t2 && (B(e2) || (e2 = [e2]), b(e2, m.o.l) ? A(t2, "cc--rtl") : I(t2, "cc--rtl"));
};
var He = async (e2) => {
  try {
    const t2 = await fetch(e2);
    return t2.ok && await t2.json();
  } catch (e3) {
    return console.error(e3), false;
  }
};
var je = () => {
  const e2 = m.ne;
  e2.ke || (e2.ke = k(c), e2.ke.id = "cc-main", e2.ke.setAttribute("data-nosnippet", ""), Ae(), (e2.ve || e2.We.body || e2.be).appendChild(e2.ke));
};
var Ie = (e2, t2) => {
  try {
    return e2();
  } catch (e3) {
    return !t2 && console.warn("CookieConsent:", e3), false;
  }
};
var Pe = (e2) => Ie(() => localStorage.removeItem(e2));
var Le = (e2, t2) => {
  if (t2 instanceof RegExp)
    return e2.filter((e3) => t2.test(e3));
  {
    const o2 = g(e2, t2);
    return o2 > -1 ? [e2[o2]] : [];
  }
};
var Ve = (t2, o2) => {
  const n2 = m.o;
  (t2 || o2) && Y(), t2 && (X(m.re.ie), X(m.re.le), m.t.mode === e) ? n2.L = false : (o2 && X(m.re.de), n2.L && (n2.L = false, location.reload()));
};
var Fe = (e2) => {
  const { hostname: t2, protocol: o2 } = location, { name: n2, path: a2, domain: s2, sameSite: c2, useLocalStorage: r2, secure: i2 } = m.t.cookie, l2 = e2 ? Ue() : 86400000 * Je(), d2 = new Date;
  d2.setTime(d2.getTime() + l2), m.o.p.expirationTime = d2.getTime();
  const _2 = JSON.stringify(m.o.p);
  let f2 = n2 + "=" + encodeURIComponent(_2) + (l2 !== 0 ? "; expires=" + d2.toUTCString() : "") + "; Path=" + a2 + "; SameSite=" + c2;
  s2 && b(t2, ".") && (f2 += "; Domain=" + s2), i2 && o2 === "https:" && (f2 += "; Secure"), r2 ? ((e3, t3) => {
    Ie(() => localStorage.setItem(e3, t3));
  })(n2, _2) : document.cookie = f2, m.o.p;
};
var Oe = (e2, t2, o2) => {
  if (e2.length === 0)
    return;
  const n2 = o2 || m.t.cookie.domain || location.hostname, a2 = t2 || m.t.cookie.path, s2 = n2.slice(0, 4) === "www.", c2 = s2 && n2.substring(4), r2 = (e3, t3) => {
    t3 && t3.slice(0, 1) !== "." && (t3 = "." + t3), document.cookie = e3 + "=; path=" + a2 + (t3 ? "; domain=" + t3 : "") + "; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
  };
  for (const t3 of e2)
    r2(t3, o2), o2 || r2(t3, n2), s2 && r2(t3, c2);
};
var Re = (e2) => {
  const t2 = e2 || m.t.cookie.name, o2 = m.t.cookie.useLocalStorage;
  return ((e3, t3) => {
    let o3;
    return o3 = Ie(() => JSON.parse(t3 ? e3 : decodeURIComponent(e3)), true), G(o3) ? o3 : {};
  })(o2 ? (n2 = t2, Ie(() => localStorage.getItem(n2)) || "") : Be(t2, true), o2);
  var n2;
};
var Be = (e2, t2) => {
  const o2 = e2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), n2 = document.cookie.match("(^|;)\\s*" + o2 + "\\s*=\\s*([^;]+)");
  return n2 ? t2 ? n2.pop() : e2 : "";
};
var $e = (e2) => {
  const t2 = document.cookie.split(/;\s*/), o2 = [];
  for (const n2 of t2) {
    let t3 = n2.split("=")[0];
    e2 ? Ie(() => {
      e2.test(t3) && o2.push(t3);
    }) : o2.push(t3);
  }
  return o2;
};
var Ge = () => ([1e7] + -1000 + -4000 + -8000 + -100000000000).replace(/[018]/g, (e2) => (e2 ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> e2 / 4).toString(16));
var Ue = () => {
  const e2 = m.o.S, t2 = e2 ? new Date - e2 : 0;
  return 86400000 * Je() - t2;
};
var Je = () => {
  const e2 = m.t.cookie.expiresAfterDays;
  return U(e2) ? e2(m.o.V) : e2;
};
var ze = (e2, o2, n2) => {
  ((e3, t2) => {
    const { O: o3, R: n3, B: a2, A: s2, Z: c2, $: r2, X: i2, k: l2 } = m.o;
    let d2 = [];
    if (e3)
      B(e3) ? d2.push(...e3) : $(e3) && (d2 = e3 === "all" ? o3 : [e3]);
    else if (d2 = l2 ? [...n3, ...r2] : [...n3], s2) {
      const e4 = m.ne.ae;
      d2 = [...J(), ...d2.filter((t3) => !e4[t3])];
    }
    if (d2 = d2.filter((e4) => b(o3, e4) && !b(t2, e4)), e3)
      for (const e4 of o3)
        c2[e4] = b(d2, e4) ? v(i2[e4]) : [];
    d2.push(...a2), Q(d2);
  })(e2, o2), (() => {
    const e3 = m.o, { Z: t2, B: o3, Y: n3, X: a2, O: s2 } = e3, c2 = s2;
    e3.te = y(n3);
    for (const e4 of c2) {
      const s3 = a2[e4], c3 = v(s3);
      c3.length !== 0 && (n3[e4] = h(b(o3, e4) ? c3 : t2[e4] || []));
    }
  })(), ((e3) => {
    const o3 = m.o;
    o3.P = m.t.mode === t && o3.k ? C(o3.$, o3.R) : C(o3.R, o3.p.categories);
    let n3 = o3.P.length > 0, a2 = false;
    for (const e4 of o3.O)
      o3.ee[e4] = C(o3.Y[e4], o3.te[e4]), o3.ee[e4].length > 0 && (a2 = true);
    K(true), o3.C || (o3.C = new Date), o3.M || (o3.M = Ge()), o3.p = { categories: y(o3.R), revision: m.t.revision, data: o3.h, consentTimestamp: o3.C.toISOString(), consentId: o3.M, services: y(o3.Y), languageCode: m.o.l }, o3.S && (o3.p.lastConsentTimestamp = o3.S.toISOString());
    let s2 = false;
    const c2 = n3 || a2;
    var r2;
    (o3.k || c2) && (o3.k && (o3.k = false, s2 = true), o3.S = o3.S ? new Date : o3.C, o3.p.lastConsentTimestamp = o3.S.toISOString(), Fe(), m.t.autoClearCookies && (s2 || c2) && ((e4) => {
      const t2 = m.o, o4 = $e(), n4 = ((e5) => {
        const t3 = m.o;
        return (e5 ? t3.O : t3.P).filter((e6) => {
          const o5 = t3.F[e6];
          return !!o5 && !o5.readOnly && !!o5.autoClear;
        });
      })(e4);
      for (const e5 in t2.ee)
        for (const n5 of t2.ee[e5]) {
          const a3 = t2.X[e5][n5], s3 = a3 && a3.cookies;
          if (!b(t2.Y[e5], n5) && s3)
            for (const e6 of s3) {
              const t3 = Le(o4, e6.name);
              Oe(t3, e6.path, e6.domain);
            }
        }
      for (const a3 of n4) {
        const n5 = t2.F[a3].autoClear, s3 = n5 && n5.cookies || [], c3 = b(t2.P, a3), r3 = !b(t2.R, a3), i2 = c3 && r3;
        if (e4 ? r3 : i2) {
          n5.reloadPage && i2 && (t2.L = true);
          for (const e5 of s3) {
            const t3 = Le(o4, e5.name);
            Oe(t3, e5.path, e5.domain);
          }
        }
      }
    })(s2)), e3 ? (r2 = () => o3 === m.o && Ve(s2, c2), requestAnimationFrame(() => setTimeout(r2))) : Ve(s2, c2);
  })(n2);
};
var qe = (e2, t2 = []) => ze(e2, t2);
var Ke = () => !m.o.k || m.t.mode === t;
var Qe = (e2) => {
  const t2 = Ke() ? m.o.R : [];
  return b(t2, e2);
};
var We = (e2, t2) => {
  const { O: o2, X: n2 } = m.o;
  if (!(e2 && t2 && $(t2) && b(o2, t2) && v(n2[t2]).length !== 0))
    return false;
  ((e3, t3) => {
    const o3 = m.o, { X: n3, Z: a3, A: s2 } = o3, c2 = m.ne.se[t3] || {}, r2 = m.ne.ae[t3], i2 = v(n3[t3]);
    if (a3[t3] = [], $(e3)) {
      if (e3 === "all") {
        if (a3[t3].push(...i2), s2)
          for (let e4 in c2)
            c2[e4].checked = true, M(c2[e4]);
      } else if (b(i2, e3) && a3[t3].push(e3), s2)
        for (let t4 in c2)
          c2[t4].checked = e3 === t4, M(c2[t4]);
    } else if (B(e3))
      for (let o4 of i2) {
        const n4 = b(e3, o4), s3 = c2[o4];
        n4 && a3[t3].push(o4), s3 && (s3.checked = n4, M(s3));
      }
    const l2 = a3[t3].length === 0;
    o3.R = l2 ? o3.R.filter((e4) => e4 !== t3) : h([...o3.R, t3]), r2 && (r2.checked = !l2, M(r2));
  })(e2, t2);
  const a2 = b(m.o.R, t2) ? [] : [t2];
  qe(undefined, a2);
};
var Xe = (e2, t2) => {
  const o2 = Ke() && m.o.Y[t2] || [];
  return b(o2, e2);
};
var Ye = (e2) => Be(e2, true) !== "";
var Ze = (e2, t2, o2) => {
  let n2 = [];
  const a2 = (e3) => {
    if ($(e3)) {
      let t3 = Be(e3);
      t3 !== "" && n2.push(t3);
    } else
      n2.push(...$e(e3));
  };
  if (B(e2))
    for (let t3 of e2)
      a2(t3);
  else
    a2(e2);
  Oe(n2, t2, o2);
};
var et = (e2) => {
  const { ne: t2, o: n2 } = m;
  n2.T || (n2.D || !e2 && !n2.k || ke(st, je), n2.D && (n2.T = true, n2.U = w(), n2.v && R(true), F(o, true), T(t2.Me, i), setTimeout(() => {
    A(t2.Ye, "cc--anim");
  }, 100), setTimeout(() => {
    L(t2.De, false, true);
  }, 200), X(m.re._e, f)));
};
var tt = () => {
  const { ne: e2, o: t2, re: n2 } = m;
  t2.T && (t2.T = false, t2.v && R(), L(e2.Xe, true, true), F(o), D(e2.Me, i, "true"), L(t2.U), t2.U = null, setTimeout(() => I(e2.Ye, "cc--anim"), 100), X(n2.fe, f));
};
var ot = () => {
  const { ne: e2, o: t2 } = m;
  t2.N || (t2.A || ve(st, je), t2.A && (t2.N = true, t2.T ? t2.J = w() : t2.U = w(), F(n, true), T(e2.Ee, i), setTimeout(() => {
    L(e2.Te, false, true);
  }, 200), X(m.re._e, u)));
};
var nt = () => K(ft());
var at = () => {
  const e2 = m.o;
  e2.N && (e2.N = false, nt(), L(m.ne.Ge, true, true), F(n), D(m.ne.Ee, i, "true"), e2.T ? (L(e2.J, false, true), e2.J = null) : (L(e2.U), e2.U = null), X(m.re.fe, u));
};
var st = { show: et, hide: tt, showPreferences: ot, hidePreferences: at, acceptCategory: (e2) => ze(e2, [], true) };
var ct = async (e2, t2) => {
  if (!De(e2))
    return false;
  const o2 = m.o;
  return !(e2 === Te() && t2 !== true || !await Ne(e2) || (o2.D && ke(st, je), o2.A && (nt(), ve(st, je)), Ae(), 0));
};
var rt = () => {
  const { accepted: e2, rejected: t2 } = (() => {
    const { k: e3, R: t3, O: o3 } = m.o;
    return { accepted: t3, rejected: e3 ? [] : o3.filter((e4) => !b(t3, e4)) };
  })(), o2 = (() => {
    const e3 = {}, t3 = {}, { k: o3, O: n2, X: a2, R: s2, Y: c2 } = m.o;
    for (const r2 of n2)
      e3[r2] = b(s2, r2) ? c2[r2] : [], t3[r2] = o3 ? [] : C(e3[r2], v(a2[r2]));
    return { accepted: e3, rejected: t3 };
  })();
  return y({ acceptType: m.o.V, acceptedCategories: e2, rejectedCategories: t2, acceptedServices: o2.accepted, rejectedServices: o2.rejected });
};
var it = (e2, t2) => {
  let o2 = [...document.scripts].find((t3) => E(t3, "src") === e2);
  return new Promise((n2) => {
    if (o2)
      return n2(true);
    if (o2 = k("script"), G(t2))
      for (const e3 in t2)
        D(o2, e3, t2[e3]);
    o2.onload = () => n2(true), o2.onerror = () => {
      o2.remove(), n2(false);
    }, o2.src = e2, N(document.head, o2);
  });
};
var lt = (e2) => {
  let t2, o2 = e2.value, n2 = e2.mode, a2 = false;
  const s2 = m.o;
  if (n2 === "update") {
    s2.h = t2 = dt("data");
    const e3 = typeof t2 == typeof o2;
    if (e3 && typeof t2 == "object") {
      !t2 && (t2 = {});
      for (let e4 in o2)
        t2[e4] !== o2[e4] && (t2[e4] = o2[e4], a2 = true);
    } else
      !e3 && t2 || t2 === o2 || (t2 = o2, a2 = true);
  } else
    t2 = o2, a2 = true;
  return a2 && (s2.h = t2, s2.p.data = t2, Fe(true)), a2;
};
var dt = (e2, t2) => {
  const o2 = Re(t2);
  return e2 ? o2[e2] : o2;
};
var _t = (e2) => {
  const t2 = m.t, o2 = m.o.i;
  return e2 ? t2[e2] || o2[e2] : { ...t2, ...o2, cookie: { ...t2.cookie } };
};
var ft = () => !m.o.k;
var ut = (e2) => {
  const t2 = e2 && new Date(e2);
  return t2 && !isNaN(t2) ? t2 : undefined;
};
var pt = async (e2) => {
  const { o: o2, t: n2, re: a2 } = m, c2 = window;
  if (!c2._ccRun) {
    if (c2._ccRun = true, ((e3) => {
      const { ne: o3, t: n3, o: a3 } = m, c3 = n3, r3 = a3, { cookie: i3 } = c3, l3 = m.ce, d2 = e3.cookie, _2 = e3.categories || {}, f2 = v(_2), u2 = navigator, p2 = document;
      o3.We = p2, o3.be = p2.documentElement;
      const g2 = e3.root;
      o3.ve = g2 && $(g2) ? p2.querySelector(g2) : g2, i3.domain = location.hostname, r3.i = e3, r3.F = _2, r3.O = f2, r3._ = e3.language.translations, r3.v = !!e3.disablePageInteraction, l3.ie = e3.onFirstConsent, l3.le = e3.onConsent, l3.de = e3.onChange, l3.fe = e3.onModalHide, l3._e = e3.onModalShow, l3.ue = e3.onModalReady;
      const { mode: h2, autoShow: y2, lazyHtmlGeneration: C2, autoClearCookies: w2, revision: S2, manageScriptTags: M2, hideFromBots: k2, respectGpc: D2 } = e3;
      h2 === t && (c3.mode = h2), typeof w2 == "boolean" && (c3.autoClearCookies = w2), typeof M2 == "boolean" && (c3.manageScriptTags = M2), typeof S2 == "number" && S2 >= 0 && (c3.revision = S2, r3.j = true), typeof y2 == "boolean" && (c3.autoShow = y2), typeof C2 == "boolean" && (c3.lazyHtmlGeneration = C2), k2 === false && (c3.hideFromBots = false), c3.hideFromBots === true && u2 && (r3.G = u2.userAgent && /bot|crawl|spider|slurp|teoma/i.test(u2.userAgent) || u2.webdriver), typeof D2 == "boolean" && (c3.respectGpc = D2), G(d2) && (c3.cookie = { ...i3, ...d2 }), c3.autoClearCookies, r3.j, c3.manageScriptTags, ((e4) => {
        const { F: t2, X: o4, Y: n4, Z: a4, B: s2 } = m.o;
        for (let c4 of e4) {
          const e5 = t2[c4], r4 = e5.services || {}, i4 = G(r4) && v(r4) || [];
          o4[c4] = {}, n4[c4] = [], a4[c4] = [], e5.readOnly && (s2.push(c4), n4[c4] = i4), m.ne.se[c4] = {};
          for (let e6 of i4) {
            const t3 = r4[e6];
            t3.he = false, o4[c4][e6] = t3;
          }
        }
      })(f2), (() => {
        if (!m.t.manageScriptTags)
          return;
        const e4 = m.o, t2 = x(document, "script[" + s + "]");
        for (const o4 of t2) {
          let t3 = E(o4, s), n4 = o4.dataset.service || "", a4 = false;
          if (t3 && t3.charAt(0) === "!" && (t3 = t3.slice(1), a4 = true), n4.charAt(0) === "!" && (n4 = n4.slice(1), a4 = true), b(e4.O, t3) && (e4.oe.push({ Ce: o4, ye: false, xe: a4, we: t3, Se: n4 }), n4)) {
            const o5 = e4.X[t3];
            o5[n4] || (o5[n4] = { he: false });
          }
        }
      })(), Ee((() => {
        const e4 = m.o.i.language.autoDetect;
        if (e4) {
          const t2 = { browser: navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language], document: [document.documentElement.lang] }[e4];
          if (B(t2))
            for (const e5 of t2) {
              const t3 = De(e5);
              if (t3)
                return t3;
            }
        }
        return Te();
      })());
    })(e2), o2.G)
      return;
    (() => {
      const { o: e3, t: o3 } = m;
      let n3 = Re();
      o3.cookie.useLocalStorage && new Date().getTime() > (n3.expirationTime || 0) && (Pe(o3.cookie.name), n3 = {});
      const { categories: a3, services: s2, consentId: c3, consentTimestamp: r3, lastConsentTimestamp: i3, data: l3, revision: d2 } = n3, _2 = B(a3);
      e3.p = n3, e3.M = c3;
      const f2 = !!c3 && $(c3);
      if (e3.C = ut(r3), e3.S = ut(i3), e3.h = l3 !== undefined ? l3 : null, e3.j && f2 && d2 !== o3.revision && (e3.I = false), e3.k = !(f2 && e3.I && e3.C && e3.S && _2), e3.k, (() => {
        const e4 = m.o;
        for (const o4 of e4.O) {
          const n4 = e4.F[o4];
          if (n4.readOnly || n4.enabled && !z()) {
            e4.$.push(o4);
            const n5 = e4.X[o4] || {};
            for (let a4 in n5)
              e4.Z[o4].push(a4), e4.i.mode !== t || b(e4.Y[o4], a4) || e4.Y[o4].push(a4);
          }
        }
      })(), e3.k)
        o3.mode === t && (e3.R = [...e3.$]);
      else {
        for (const t2 of e3.O) {
          const o4 = s2 && s2[t2], n4 = v(e3.X[t2]);
          b(e3.B, t2) ? e3.Y[t2] = n4 : B(o4) ? e3.Y[t2] = o4.filter((e4) => b(n4, e4)) : b(a3, t2) || (e3.Y[t2] = []);
        }
        e3.Z = { ...e3.Y }, Q([...e3.B, ...a3.filter((t2) => b(e3.O, t2))]);
      }
    })();
    const i2 = ft();
    let l2;
    if (await Ne().catch((e3) => {
      l2 = e3;
    }) && (Z(null, r2 = st, ve, je), m.o.k && !m.t.lazyHtmlGeneration && ke(r2, je), m.t.lazyHtmlGeneration || ve(r2, je), !n2.autoShow || ft() || z() || et(true)), i2 ? (Y(), X(a2.le)) : n2.mode === t && Y(), l2)
      throw l2;
  }
  var r2;
};
var mt = (e2) => {
  const { ke: t2 } = m.ne, { name: s2, path: c2, domain: r2, useLocalStorage: i2 } = m.t.cookie;
  e2 && (i2 ? Pe(s2) : Ze(s2, c2, r2));
  for (const { pe: e3, me: t3, ge: o2 } of m.o.m)
    e3.removeEventListener(t3, o2);
  t2 && t2.remove();
  for (const e3 of V())
    e3.classList.remove(a, n, o);
  const l2 = new p;
  for (const e3 in m)
    m[e3] = l2[e3];
  window._ccRun = false;
};
var gt = Object.freeze({ __proto__: null, acceptCategory: qe, acceptService: We, acceptedCategory: Qe, acceptedService: Xe, eraseCookies: Ze, getConfig: _t, getCookie: dt, getUserPreferences: rt, hide: tt, hidePreferences: at, loadScript: it, reset: mt, run: pt, setCookieData: lt, setLanguage: ct, show: et, showPreferences: ot, validConsent: ft, validCookie: Ye });

// src/site/lib/consent.ts
var LIVE_HOSTS = ["smoothieware.org", "www.smoothieware.org"];
function may_track(host, opted_out_by_browser) {
  return LIVE_HOSTS.includes(host) && !opted_out_by_browser;
}

// src/site/meta-pixel.ts
var PIXEL_ID = "1925306608453839";
function load_pixel() {
  if (window.fbq) {
    window.fbq("consent", "grant");
    return;
  }
  const fbq = (...args) => {
    if (fbq.callMethod)
      fbq.callMethod(...args);
    else
      fbq.queue.push(args);
  };
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.push = fbq;
  window.fbq = fbq;
  window._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.append(script);
  fbq("set", "autoConfig", false, PIXEL_ID);
  fbq("init", PIXEL_ID);
  fbq("track", "PageView");
}
function apply_choice() {
  if (Qe("marketing") && may_track(location.hostname, opted_out))
    load_pixel();
  else
    window.fbq?.("consent", "revoke");
}
var opted_out = navigator.globalPrivacyControl === true;
document.documentElement.classList.add("cc--darkmode");
if (may_track(location.hostname, opted_out)) {
  pt({
    guiOptions: { consentModal: { layout: "box", position: "bottom left", equalWeightButtons: true } },
    categories: {
      necessary: { enabled: true, readOnly: true },
      marketing: { autoClear: { cookies: [{ name: "_fbp" }, { name: "_fbc" }] } }
    },
    onConsent: apply_choice,
    onChange: apply_choice,
    language: {
      default: "en",
      translations: {
        en: {
          consentModal: {
            title: "Advertising cookie",
            description: 'May we use a Meta (Facebook) cookie to show Smoothieboard ads to people who visited this site? <a href="/privacy">Details</a>',
            acceptAllBtn: "Accept",
            acceptNecessaryBtn: "Decline"
          },
          preferencesModal: {
            title: "Cookie choices",
            acceptAllBtn: "Accept all",
            acceptNecessaryBtn: "Decline all",
            savePreferencesBtn: "Save choice",
            closeIconLabel: "Close",
            sections: [
              { title: "Needed by the site", description: "Remembers your choice here.", linkedCategory: "necessary" },
              { title: "Advertising", description: "The Meta Pixel tells Meta which pages of this site you visited.", linkedCategory: "marketing" }
            ]
          }
        }
      }
    }
  });
}
