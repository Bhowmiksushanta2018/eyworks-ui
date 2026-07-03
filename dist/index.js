import { jsx as O } from "react/jsx-runtime";
import * as _ from "react";
import { Slot as se } from "@radix-ui/react-slot";
function Me(e) {
  var t, o, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var l = e.length;
    for (t = 0; t < l; t++) e[t] && (o = Me(e[t])) && (r && (r += " "), r += o);
  } else for (o in e) e[o] && (r && (r += " "), r += o);
  return r;
}
function Re() {
  for (var e, t, o = 0, r = "", l = arguments.length; o < l; o++) (e = arguments[o]) && (t = Me(e)) && (r && (r += " "), r += t);
  return r;
}
const Le = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, ye = Re, de = (e, t) => (o) => {
  var r;
  if ((t == null ? void 0 : t.variants) == null) return ye(e, o == null ? void 0 : o.class, o == null ? void 0 : o.className);
  const { variants: l, defaultVariants: d } = t, s = Object.keys(l).map((i) => {
    const p = o == null ? void 0 : o[i], f = d == null ? void 0 : d[i];
    if (p === null) return null;
    const w = Le(p) || Le(f);
    return l[i][w];
  }), b = o && Object.entries(o).reduce((i, p) => {
    let [f, w] = p;
    return w === void 0 || (i[f] = w), i;
  }, {}), h = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((i, p) => {
    let { class: f, className: w, ...C } = p;
    return Object.entries(C).every((B) => {
      let [k, L] = B;
      return Array.isArray(L) ? L.includes({
        ...d,
        ...b
      }[k]) : {
        ...d,
        ...b
      }[k] === L;
    }) ? [
      ...i,
      f,
      w
    ] : i;
  }, []);
  return ye(e, s, h, o == null ? void 0 : o.class, o == null ? void 0 : o.className);
}, Ye = (e, t) => {
  const o = new Array(e.length + t.length);
  for (let r = 0; r < e.length; r++)
    o[r] = e[r];
  for (let r = 0; r < t.length; r++)
    o[e.length + r] = t[r];
  return o;
}, Xe = (e, t) => ({
  classGroupId: e,
  validator: t
}), Fe = (e = /* @__PURE__ */ new Map(), t = null, o) => ({
  nextPart: e,
  validators: t,
  classGroupId: o
}), ee = "-", xe = [], De = "arbitrary..", $e = (e) => {
  const t = qe(e), {
    conflictingClassGroups: o,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: (s) => {
      if (s.startsWith("[") && s.endsWith("]"))
        return Ue(s);
      const b = s.split(ee), h = b[0] === "" && b.length > 1 ? 1 : 0;
      return Ne(b, h, t);
    },
    getConflictingClassGroupIds: (s, b) => {
      if (b) {
        const h = r[s], i = o[s];
        return h ? i ? Ye(i, h) : h : i || xe;
      }
      return o[s] || xe;
    }
  };
}, Ne = (e, t, o) => {
  if (e.length - t === 0)
    return o.classGroupId;
  const l = e[t], d = o.nextPart.get(l);
  if (d) {
    const i = Ne(e, t + 1, d);
    if (i) return i;
  }
  const s = o.validators;
  if (s === null)
    return;
  const b = t === 0 ? e.join(ee) : e.slice(t).join(ee), h = s.length;
  for (let i = 0; i < h; i++) {
    const p = s[i];
    if (p.validator(b))
      return p.classGroupId;
  }
}, Ue = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), o = t.indexOf(":"), r = t.slice(0, o);
  return r ? De + r : void 0;
})(), qe = (e) => {
  const {
    theme: t,
    classGroups: o
  } = e;
  return Je(o, t);
}, Je = (e, t) => {
  const o = Fe();
  for (const r in e) {
    const l = e[r];
    ie(l, o, r, t);
  }
  return o;
}, ie = (e, t, o, r) => {
  const l = e.length;
  for (let d = 0; d < l; d++) {
    const s = e[d];
    Ke(s, t, o, r);
  }
}, Ke = (e, t, o, r) => {
  if (typeof e == "string") {
    Qe(e, t, o);
    return;
  }
  if (typeof e == "function") {
    Ze(e, t, o, r);
    return;
  }
  eo(e, t, o, r);
}, Qe = (e, t, o) => {
  const r = e === "" ? t : Ie(t, e);
  r.classGroupId = o;
}, Ze = (e, t, o, r) => {
  if (oo(e)) {
    ie(e(r), t, o, r);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(Xe(o, e));
}, eo = (e, t, o, r) => {
  const l = Object.entries(e), d = l.length;
  for (let s = 0; s < d; s++) {
    const [b, h] = l[s];
    ie(h, Ie(t, b), o, r);
  }
}, Ie = (e, t) => {
  let o = e;
  const r = t.split(ee), l = r.length;
  for (let d = 0; d < l; d++) {
    const s = r[d];
    let b = o.nextPart.get(s);
    b || (b = Fe(), o.nextPart.set(s, b)), o = b;
  }
  return o;
}, oo = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, ro = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, o = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null);
  const l = (d, s) => {
    o[d] = s, t++, t > e && (t = 0, r = o, o = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(d) {
      let s = o[d];
      if (s !== void 0)
        return s;
      if ((s = r[d]) !== void 0)
        return l(d, s), s;
    },
    set(d, s) {
      d in o ? o[d] = s : l(d, s);
    }
  };
}, ne = "!", we = ":", to = [], ze = (e, t, o, r, l) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: o,
  maybePostfixModifierPosition: r,
  isExternal: l
}), co = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: o
  } = e;
  let r = (l) => {
    const d = [];
    let s = 0, b = 0, h = 0, i;
    const p = l.length;
    for (let k = 0; k < p; k++) {
      const L = l[k];
      if (s === 0 && b === 0) {
        if (L === we) {
          d.push(l.slice(h, k)), h = k + 1;
          continue;
        }
        if (L === "/") {
          i = k;
          continue;
        }
      }
      L === "[" ? s++ : L === "]" ? s-- : L === "(" ? b++ : L === ")" && b--;
    }
    const f = d.length === 0 ? l : l.slice(h);
    let w = f, C = !1;
    f.endsWith(ne) ? (w = f.slice(0, -1), C = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      f.startsWith(ne) && (w = f.slice(1), C = !0)
    );
    const B = i && i > h ? i - h : void 0;
    return ze(d, C, w, B);
  };
  if (t) {
    const l = t + we, d = r;
    r = (s) => s.startsWith(l) ? d(s.slice(l.length)) : ze(to, !1, s, void 0, !0);
  }
  if (o) {
    const l = r;
    r = (d) => o({
      className: d,
      parseClassName: l
    });
  }
  return r;
}, ao = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((o, r) => {
    t.set(o, 1e6 + r);
  }), (o) => {
    const r = [];
    let l = [];
    for (let d = 0; d < o.length; d++) {
      const s = o[d], b = s[0] === "[", h = t.has(s);
      b || h ? (l.length > 0 && (l.sort(), r.push(...l), l = []), r.push(s)) : l.push(s);
    }
    return l.length > 0 && (l.sort(), r.push(...l)), r;
  };
}, lo = (e) => ({
  cache: ro(e.cacheSize),
  parseClassName: co(e),
  sortModifiers: ao(e),
  postfixLookupClassGroupIds: no(e),
  ...$e(e)
}), no = (e) => {
  const t = /* @__PURE__ */ Object.create(null), o = e.postfixLookupClassGroups;
  if (o)
    for (let r = 0; r < o.length; r++)
      t[o[r]] = !0;
  return t;
}, so = /\s+/, io = (e, t) => {
  const {
    parseClassName: o,
    getClassGroupId: r,
    getConflictingClassGroupIds: l,
    sortModifiers: d,
    postfixLookupClassGroupIds: s
  } = t, b = [], h = e.trim().split(so);
  let i = "";
  for (let p = h.length - 1; p >= 0; p -= 1) {
    const f = h[p], {
      isExternal: w,
      modifiers: C,
      hasImportantModifier: B,
      baseClassName: k,
      maybePostfixModifierPosition: L
    } = o(f);
    if (w) {
      i = f + (i.length > 0 ? " " + i : i);
      continue;
    }
    let G = !!L, z;
    if (G) {
      const R = k.substring(0, L);
      z = r(R);
      const n = z && s[z] ? r(k) : void 0;
      n && n !== z && (z = n, G = !1);
    } else
      z = r(k);
    if (!z) {
      if (!G) {
        i = f + (i.length > 0 ? " " + i : i);
        continue;
      }
      if (z = r(k), !z) {
        i = f + (i.length > 0 ? " " + i : i);
        continue;
      }
      G = !1;
    }
    const X = C.length === 0 ? "" : C.length === 1 ? C[0] : d(C).join(":"), E = B ? X + ne : X, T = E + z;
    if (b.indexOf(T) > -1)
      continue;
    b.push(T);
    const V = l(z, G);
    for (let R = 0; R < V.length; ++R) {
      const n = V[R];
      b.push(E + n);
    }
    i = f + (i.length > 0 ? " " + i : i);
  }
  return i;
}, uo = (...e) => {
  let t = 0, o, r, l = "";
  for (; t < e.length; )
    (o = e[t++]) && (r = Be(o)) && (l && (l += " "), l += r);
  return l;
}, Be = (e) => {
  if (typeof e == "string")
    return e;
  let t, o = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = Be(e[r])) && (o && (o += " "), o += t);
  return o;
}, go = (e, ...t) => {
  let o, r, l, d;
  const s = (h) => {
    const i = t.reduce((p, f) => f(p), e());
    return o = lo(i), r = o.cache.get, l = o.cache.set, d = b, b(h);
  }, b = (h) => {
    const i = r(h);
    if (i)
      return i;
    const p = io(h, o);
    return l(h, p), p;
  };
  return d = s, (...h) => d(uo(...h));
}, bo = [], m = (e) => {
  const t = (o) => o[e] || bo;
  return t.isThemeGetter = !0, t;
}, Ge = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Pe = /^\((?:(\w[\w-]*):)?(.+)\)$/i, ho = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, po = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, fo = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, mo = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, vo = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ko = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, N = (e) => ho.test(e), g = (e) => !!e && !Number.isNaN(Number(e)), M = (e) => !!e && Number.isInteger(Number(e)), le = (e) => e.endsWith("%") && g(e.slice(0, -1)), F = (e) => po.test(e), We = () => !0, Lo = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  fo.test(e) && !mo.test(e)
), ue = () => !1, yo = (e) => vo.test(e), xo = (e) => ko.test(e), wo = (e) => !c(e) && !a(e), zo = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), So = (e) => I(e, Te, ue), c = (e) => Ge.test(e), W = (e) => I(e, Ve, Lo), Se = (e) => I(e, Bo, g), Co = (e) => I(e, Oe, We), Ao = (e) => I(e, je, ue), Ce = (e) => I(e, He, ue), Mo = (e) => I(e, Ee, xo), Q = (e) => I(e, _e, yo), a = (e) => Pe.test(e), D = (e) => H(e, Ve), Ro = (e) => H(e, je), Ae = (e) => H(e, He), Fo = (e) => H(e, Te), No = (e) => H(e, Ee), Z = (e) => H(e, _e, !0), Io = (e) => H(e, Oe, !0), I = (e, t, o) => {
  const r = Ge.exec(e);
  return r ? r[1] ? t(r[1]) : o(r[2]) : !1;
}, H = (e, t, o = !1) => {
  const r = Pe.exec(e);
  return r ? r[1] ? t(r[1]) : o : !1;
}, He = (e) => e === "position" || e === "percentage", Ee = (e) => e === "image" || e === "url", Te = (e) => e === "length" || e === "size" || e === "bg-size", Ve = (e) => e === "length", Bo = (e) => e === "number", je = (e) => e === "family-name", Oe = (e) => e === "number" || e === "weight", _e = (e) => e === "shadow", Go = () => {
  const e = m("color"), t = m("font"), o = m("text"), r = m("font-weight"), l = m("tracking"), d = m("leading"), s = m("breakpoint"), b = m("container"), h = m("spacing"), i = m("radius"), p = m("shadow"), f = m("inset-shadow"), w = m("text-shadow"), C = m("drop-shadow"), B = m("blur"), k = m("perspective"), L = m("aspect"), G = m("ease"), z = m("animate"), X = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], E = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], T = () => [...E(), a, c], V = () => ["auto", "hidden", "clip", "visible", "scroll"], R = () => ["auto", "contain", "none"], n = () => [a, c, h], S = () => [N, "full", "auto", ...n()], ge = () => [M, "none", "subgrid", a, c], be = () => ["auto", {
    span: ["full", M, a, c]
  }, M, a, c], $ = () => [M, "auto", a, c], he = () => ["auto", "min", "max", "fr", a, c], oe = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], j = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], A = () => ["auto", ...n()], P = () => [N, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...n()], re = () => [N, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...n()], te = () => [N, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...n()], u = () => [e, a, c], pe = () => [...E(), Ae, Ce, {
    position: [a, c]
  }], fe = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], me = () => ["auto", "cover", "contain", Fo, So, {
    size: [a, c]
  }], ce = () => [le, D, W], y = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    i,
    a,
    c
  ], x = () => ["", g, D, W], U = () => ["solid", "dashed", "dotted", "double"], ve = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], v = () => [g, le, Ae, Ce], ke = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    B,
    a,
    c
  ], q = () => ["none", g, a, c], J = () => ["none", g, a, c], ae = () => [g, a, c], K = () => [N, "full", ...n()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [F],
      breakpoint: [F],
      color: [We],
      container: [F],
      "drop-shadow": [F],
      ease: ["in", "out", "in-out"],
      font: [wo],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [F],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [F],
      shadow: [F],
      spacing: ["px", g],
      text: [F],
      "text-shadow": [F],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", N, c, a, L]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", a, c]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [zo],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [g, c, a, b]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": X()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": X()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: T()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: V()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": V()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": V()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: R()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": R()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": R()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: S()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": S()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": S()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": S(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: S()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": S(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: S()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": S()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": S()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: S()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: S()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: S()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: S()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [M, "auto", a, c]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [N, "full", "auto", b, ...n()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [g, N, "auto", "initial", "none", c]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", g, a, c]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", g, a, c]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [M, "first", "last", "none", a, c]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": ge()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: be()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": $()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": $()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": ge()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: be()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": $()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": $()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": he()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": he()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: n()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": n()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": n()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...oe(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...j(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...j()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...oe()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...j(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...j(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": oe()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...j(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...j()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: n()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: n()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: n()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: n()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: n()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: n()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: n()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: n()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: n()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: n()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: n()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: A()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: A()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: A()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: A()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: A()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: A()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: A()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: A()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: A()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: A()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: A()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": n()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": n()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: P()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/width
       */
      "inline-size": [{
        inline: ["auto", ...re()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...re()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-inline-size": [{
        "max-inline": ["none", ...re()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/height
       */
      "block-size": [{
        block: ["auto", ...te()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-block-size": [{
        "min-block": ["auto", ...te()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-block-size": [{
        "max-block": ["none", ...te()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [b, "screen", ...P()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          b,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...P()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          b,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [s]
          },
          ...P()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...P()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...P()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...P()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", o, D, W]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [r, Io, Co]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", le, c]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Ro, Ao, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [c]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [l, a, c]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [g, "none", a, Se]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          d,
          ...n()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", a, c]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", a, c]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: u()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: u()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...U(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [g, "from-font", "auto", a, W]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: u()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [g, "auto", a, c]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: n()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [M, a, c]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", a, c]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", a, c]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: pe()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: fe()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: me()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, M, a, c],
          radial: ["", a, c],
          conic: [M, a, c]
        }, No, Mo]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: u()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: ce()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: ce()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: ce()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: u()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: u()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: u()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: y()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": y()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": y()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": y()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": y()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": y()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": y()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": y()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": y()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": y()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": y()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": y()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": y()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": y()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": y()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: x()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": x()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": x()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": x()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": x()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": x()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": x()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": x()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": x()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": x()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": x()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": x()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": x()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...U(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...U(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: u()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": u()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": u()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": u()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": u()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": u()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": u()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": u()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": u()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": u()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": u()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: u()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...U(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [g, a, c]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", g, D, W]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: u()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          p,
          Z,
          Q
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: u()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", f, Z, Q]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": u()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: x()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: u()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [g, W]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": u()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": x()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": u()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", w, Z, Q]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": u()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [g, a, c]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...ve(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ve()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [g]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": v()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": v()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": u()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": u()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": v()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": v()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": u()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": u()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": v()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": v()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": u()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": u()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": v()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": v()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": u()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": u()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": v()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": v()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": u()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": u()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": v()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": v()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": u()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": u()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": v()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": v()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": u()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": u()
      }],
      "mask-image-radial": [{
        "mask-radial": [a, c]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": v()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": v()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": u()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": u()
      }],
      "mask-image-radial-shape": [{
        "mask-radial": ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": E()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [g]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": v()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": v()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": u()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": u()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: pe()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: fe()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: me()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", a, c]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          a,
          c
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: ke()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [g, a, c]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [g, a, c]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          C,
          Z,
          Q
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": u()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", g, a, c]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [g, a, c]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", g, a, c]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [g, a, c]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", g, a, c]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          a,
          c
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": ke()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [g, a, c]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [g, a, c]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", g, a, c]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [g, a, c]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", g, a, c]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [g, a, c]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [g, a, c]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", g, a, c]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": n()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": n()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": n()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", a, c]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [g, "initial", a, c]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", G, a, c]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [g, a, c]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", z, a, c]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [k, a, c]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": T()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: q()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": q()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": q()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": q()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: J()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": J()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": J()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": J()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: ae()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": ae()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": ae()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [a, c, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: T()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: K()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": K()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": K()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": K()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [M, a, c]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: u()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: u()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", a, c]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": u()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": u()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": n()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": n()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": n()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": n()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": n()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": n()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": n()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": n()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": n()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": n()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": n()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": n()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": n()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": n()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": n()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": n()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": n()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": n()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": n()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": n()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": n()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": n()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", a, c]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...u()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [g, D, W, Se]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...u()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, Po = /* @__PURE__ */ go(Go);
function Y(...e) {
  return Po(Re(e));
}
const Wo = de(
  [
    "relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-lg border px-4 py-3 text-sm",
    "has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3",
    "[&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current"
  ],
  {
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground",
        destructive: "border-destructive/35 bg-card text-destructive [&>svg]:text-destructive"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
), Ho = _.forwardRef(
  ({ className: e, variant: t, role: o, ...r }, l) => /* @__PURE__ */ O(
    "div",
    {
      ref: l,
      role: o ?? "alert",
      "data-slot": "alert",
      className: Y(Wo({ variant: t, className: e })),
      ...r
    }
  )
);
Ho.displayName = "Alert";
const Eo = _.forwardRef(
  ({ className: e, ...t }, o) => /* @__PURE__ */ O(
    "h5",
    {
      ref: o,
      "data-slot": "alert-title",
      className: Y("col-start-2 line-clamp-1 min-h-4 font-medium tracking-normal", e),
      ...t
    }
  )
);
Eo.displayName = "AlertTitle";
const To = _.forwardRef(
  ({ className: e, ...t }, o) => /* @__PURE__ */ O(
    "div",
    {
      ref: o,
      "data-slot": "alert-description",
      className: Y("col-start-2 text-sm text-muted-foreground [&_p]:leading-relaxed", e),
      ...t
    }
  )
);
To.displayName = "AlertDescription";
const Vo = _.forwardRef(
  ({ className: e, asChild: t = !1, ...o }, r) => /* @__PURE__ */ O(
    t ? se : "div",
    {
      ref: r,
      "data-slot": "alert-action",
      className: Y(
        "col-start-2 mt-3 flex items-center gap-2 sm:absolute sm:right-4 sm:top-3 sm:mt-0",
        e
      ),
      ...o
    }
  )
);
Vo.displayName = "AlertAction";
const jo = de(
  [
    "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
    "transition-[color,box-shadow,background-color,border-color] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "[&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0"
  ],
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-[var(--color-background-brand-bold-hovered)]",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-[var(--color-background-neutral-hovered)]",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-[var(--color-background-danger-bold-hovered)] focus-visible:ring-destructive/25",
        outline: "border-border text-foreground",
        ghost: "border-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
        link: "border-transparent px-0 text-primary underline-offset-4 hover:underline"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
), Oo = _.forwardRef(
  ({ className: e, variant: t, asChild: o = !1, ...r }, l) => /* @__PURE__ */ O(o ? se : "span", { ref: l, "data-slot": "badge", className: Y(jo({ variant: t, className: e })), ...r })
);
Oo.displayName = "Badge";
const _o = de(
  [
    "inline-flex shrink-0 items-center justify-center gap-[var(--space-space-100)] whitespace-nowrap rounded-[var(--radius-m)] text-[length:var(--font-size-body-m)] leading-[var(--line-height-body-m)] font-[var(--font-weight-body-medium)]",
    "outline-none transition-[color,box-shadow,background-color,border-color] disabled:pointer-events-none disabled:opacity-50",
    "aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "focus-visible:border-ring focus-visible:ring-[2px] focus-visible:ring-[var(--color-border-focused)]",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[var(--space-space-200)]"
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-none hover:bg-[var(--color-background-brand-bold-hovered)] active:bg-[var(--color-background-brand-bold-pressed)]",
        outline: "text-primary border border-primary bg-background shadow-none hover:bg-accent hover:text-primary active:bg-[var(--color-background-accent-gray-subtler-default)] active:border-[var(--color-background-accent-gray-subtler-default)]",
        secondary: "bg-secondary text-secondary-foreground shadow-none hover:bg-[var(--color-background-neutral-hovered)] active:bg-[var(--color-background-neutral-pressed)]",
        destructive: "border border-destructive text-destructive shadow-none hover:bg-[var(--color-background-accent-red-subtlest-default)] active:bg-destructive active:text-destructive-foreground",
        success: "border border-success-foreground text-success-foreground shadow-none hover:bg-[var(--color-background-accent-lime-subtlest-default)] active:bg-success active:text-white",
        ghost: "text-primary hover:bg-[var(--color-background-accent-gray-subtlest-hovered)] hover:text-primary active:bg-[var(--color-background-accent-gray-subtlest-default)]",
        link: "text-info h-auto rounded-none p-0 underline underline-offset-3 shadow-none hover:text-[var(--color-link-pressed)]"
      },
      size: {
        default: "h-[calc(var(--space-space-400)+var(--space-space-050))] px-[var(--space-space-200)] py-[var(--space-space-075)] has-[>svg]:px-[var(--space-space-150)]",
        xs: "h-[calc(var(--space-space-300)+var(--space-space-050))] px-[var(--space-space-100)] text-[length:var(--font-size-body-s)] leading-[var(--line-height-body-s)] has-[>svg]:px-[var(--space-space-100)]",
        sm: "h-[var(--space-space-400)] px-[var(--space-space-150)] py-[var(--space-space-050)] has-[>svg]:px-[calc(var(--space-space-100)+var(--space-space-025))]",
        lg: "h-[var(--space-space-500)] px-[var(--space-space-250)] py-[var(--space-space-100)] has-[>svg]:px-[var(--space-space-200)]",
        icon: "size-[calc(var(--space-space-400)+var(--space-space-050))] p-[var(--space-space-100)]",
        "icon-xs": "size-[calc(var(--space-space-300)+var(--space-space-050))] p-[var(--space-space-100)]",
        "icon-sm": "size-[var(--space-space-400)] p-[var(--space-space-150)]",
        "icon-lg": "size-[var(--space-space-500)] p-[var(--space-space-150)]"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
), Yo = _.forwardRef(
  ({ className: e, variant: t, size: o, asChild: r = !1, disabled: l, type: d, ...s }, b) => /* @__PURE__ */ O(
    r ? se : "button",
    {
      ref: b,
      type: r ? void 0 : d ?? "button",
      "aria-disabled": r && l ? !0 : void 0,
      disabled: r ? void 0 : l,
      "data-slot": "button",
      className: Y(_o({ variant: t, size: o, className: e })),
      ...s
    }
  )
);
Yo.displayName = "Button";
const Xo = {
  "space-space-0": "space.Space 0",
  "space-space-025": "space.Space 025",
  "space-space-050": "space.Space 050",
  "space-space-075": "space.Space 075",
  "space-space-100": "space.Space 100",
  "space-space-150": "space.Space 150",
  "space-space-200": "space.Space 200",
  "space-space-250": "space.Space 250",
  "space-space-300": "space.Space 300",
  "space-space-400": "space.Space 400",
  "space-space-500": "space.Space 500",
  "space-space-600": "space.Space 600",
  "space-space-800": "space.Space 800",
  "space-space-1000": "space.Space 1000",
  "space-space-neg-025": "space.Space -025",
  "space-space-neg-050": "space.Space -050",
  "space-space-neg-075": "space.Space -075",
  "space-space-neg-100": "space.Space -100",
  "space-space-neg-150": "space.Space -150",
  "space-space-neg-200": "space.Space -200",
  "space-space-neg-250": "space.Space -250",
  "space-space-neg-300": "space.Space -300",
  "space-space-neg-400": "space.Space -400",
  "radius-xs": "Radius.XS",
  "radius-s": "Radius.S",
  "radius-m": "Radius.M",
  "radius-l": "Radius.L",
  "radius-xl": "Radius.XL",
  "radius-round": "Radius.Round",
  "border-width-default": "Border Width.Default",
  "border-width-selected": "Border Width.Selected",
  "border-width-focused": "Border Width.Focused",
  "font-family-heading": "Font Family.Heading",
  "font-family-body": "Font Family.Body",
  "font-family-code": "Font Family.Code",
  "font-family-metric": "Font Family.Metric",
  "font-weight-heading": "Font Weight.Heading",
  "font-weight-body-regular": "Font Weight.Body Regular",
  "font-weight-body-medium": "Font Weight.Body Medium",
  "font-weight-body-bold": "Font Weight.Body Bold",
  "font-weight-code": "Font Weight.Code",
  "font-weight-metric": "Font Weight.Metric",
  "font-weight-heading-sb": "Font Weight.Heading SB",
  "font-weight-heading-m": "Font Weight.Heading M",
  "font-weight-heading-r": "Font Weight.Heading R",
  "font-weight-body-sb": "Font Weight.Body SB",
  "font-weight-body-m": "Font Weight.Body M",
  "font-weight-body-r": "Font Weight.Body R",
  "font-size-heading-xxl": "Font Size.Heading XXL",
  "font-size-heading-xl": "Font Size.Heading XL",
  "font-size-heading-l": "Font Size.Heading L",
  "font-size-heading-m": "Font Size.Heading M",
  "font-size-heading-s": "Font Size.Heading S",
  "font-size-heading-xs": "Font Size.Heading XS",
  "font-size-heading-xxs": "Font Size.Heading XXS",
  "font-size-body-l": "Font Size.Body L",
  "font-size-body-m": "Font Size.Body M",
  "font-size-body-s": "Font Size.Body S",
  "font-size-code": "Font Size.Code",
  "font-size-metric-l": "Font Size.Metric L",
  "font-size-metric-m": "Font Size.Metric M",
  "font-size-metric-s": "Font Size.Metric S",
  "line-height-heading-xxl": "Line Height.Heading XXL",
  "line-height-heading-xl": "Line Height.Heading XL",
  "line-height-heading-l": "Line Height.Heading L",
  "line-height-heading-m": "Line Height.Heading M",
  "line-height-heading-s": "Line Height.Heading S",
  "line-height-heading-xs": "Line Height.Heading XS",
  "line-height-heading-xxs": "Line Height.Heading XXS",
  "line-height-body-l": "Line Height.Body L",
  "line-height-body-m": "Line Height.Body M",
  "line-height-body-s": "Line Height.Body S",
  "line-height-code": "Line Height.Code",
  "line-height-metric-l": "Line Height.Metric L",
  "line-height-metric-m": "Line Height.Metric M",
  "line-height-metric-s": "Line Height.Metric S",
  pressed: "Light.pressed",
  "color-text-accent-red-default": "Light.color.text.accent.red.default",
  "color-text-accent-red-bolder": "Light.color.text.accent.red.bolder",
  "color-text-accent-orange-default": "Light.color.text.accent.orange.default",
  "color-text-accent-orange-bolder": "Light.color.text.accent.orange.bolder",
  "color-text-accent-yellow-default": "Light.color.text.accent.yellow.default",
  "color-text-accent-yellow-bolder": "Light.color.text.accent.yellow.bolder",
  "color-text-accent-lime-default": "Light.color.text.accent.lime.default",
  "color-text-accent-lime-bolder": "Light.color.text.accent.lime.bolder",
  "color-text-accent-green-default": "Light.color.text.accent.green.default",
  "color-text-accent-green-bolder": "Light.color.text.accent.green.bolder",
  "color-text-accent-teal-default": "Light.color.text.accent.teal.default",
  "color-text-accent-teal-bolder": "Light.color.text.accent.teal.bolder",
  "color-text-accent-blue-default": "Light.color.text.accent.blue.default",
  "color-text-accent-blue-bolder": "Light.color.text.accent.blue.bolder",
  "color-text-accent-purple-default": "Light.color.text.accent.purple.default",
  "color-text-accent-purple-bolder": "Light.color.text.accent.purple.bolder",
  "color-text-accent-magenta-default": "Light.color.text.accent.magenta.default",
  "color-text-accent-magenta-bolder": "Light.color.text.accent.magenta.bolder",
  "color-text-accent-gray-default": "Light.color.text.accent.gray.default",
  "color-text-accent-gray-bolder": "Light.color.text.accent.gray.bolder",
  "color-text-default": "Light.color.text.default",
  "color-text-warning-inverse": "Light.color.text.warning.inverse",
  "color-text-warning": "Light.color.text.warning",
  "color-text-subtle": "Light.color.text.subtle",
  "color-text-subtlest": "Light.color.text.subtlest",
  "color-text-inverse": "Light.color.text.inverse",
  "color-text-selected": "Light.color.text.selected",
  "color-text-disabled": "Light.color.text.disabled",
  "color-text-ey-brand-coral": "Light.color.text.EY brand Coral",
  "color-text-brand": "Light.color.text.brand",
  "color-text-danger": "Light.color.text.danger",
  "color-text-success": "Light.color.text.success",
  "color-text-discovery": "Light.color.text.discovery",
  "color-text-information": "Light.color.text.information",
  "color-icon-accent-red": "Light.color.icon.accent.red",
  "color-icon-accent-orange": "Light.color.icon.accent.orange",
  "color-icon-accent-yellow": "Light.color.icon.accent.yellow",
  "color-icon-accent-lime": "Light.color.icon.accent.lime",
  "color-icon-accent-green": "Light.color.icon.accent.green",
  "color-icon-accent-teal": "Light.color.icon.accent.teal",
  "color-icon-accent-blue": "Light.color.icon.accent.blue",
  "color-icon-accent-purple": "Light.color.icon.accent.purple",
  "color-icon-accent-magenta": "Light.color.icon.accent.magenta",
  "color-icon-accent-gray": "Light.color.icon.accent.gray",
  "color-icon-default": "Light.color.icon.default",
  "color-icon-subtle": "Light.color.icon.subtle",
  "color-icon-subtlest": "Light.color.icon.subtlest",
  "color-icon-inverse": "Light.color.icon.inverse",
  "color-icon-selected": "Light.color.icon.selected",
  "color-icon-disabled": "Light.color.icon.disabled",
  "color-icon-brand": "Light.color.icon.brand",
  "color-icon-danger": "Light.color.icon.danger",
  "color-icon-warning": "Light.color.icon.warning",
  "color-icon-warning-inverse": "Light.color.icon.warning.inverse",
  "color-icon-success": "Light.color.icon.success",
  "color-icon-discovery": "Light.color.icon.discovery",
  "color-icon-information": "Light.color.icon.information",
  "color-icon-ey-brand": "Light.color.icon.Ey Brand ???",
  "color-link-default": "Light.color.link.default",
  "color-link-pressed": "Light.color.link.pressed",
  "color-link-visited-default": "Light.color.link.visited.default",
  "color-link-visited-pressed": "Light.color.link.visited.pressed",
  "color-border-accent-red": "Light.color.border.accent.red",
  "color-border-accent-orange": "Light.color.border.accent.orange",
  "color-border-accent-yellow": "Light.color.border.accent.yellow",
  "color-border-accent-lime": "Light.color.border.accent.lime",
  "color-border-accent-teal": "Light.color.border.accent.teal",
  "color-border-accent-blue": "Light.color.border.accent.blue",
  "color-border-accent-purple": "Light.color.border.accent.purple",
  "color-border-accent-magenta": "Light.color.border.accent.magenta",
  "color-border-accent-gray": "Light.color.border.accent.gray",
  "color-border-default": "Light.color.border.default",
  "color-border-bold": "Light.color.border.bold",
  "color-border-inverse": "Light.color.border.inverse",
  "color-border-selected": "Light.color.border.selected",
  "color-border-focused": "Light.color.border.focused",
  "color-border-disabled": "Light.color.border.disabled",
  "color-border-input": "Light.color.border.input",
  "color-border-brand": "Light.color.border.brand",
  "color-border-danger": "Light.color.border.danger",
  "color-border-warning": "Light.color.border.warning",
  "color-border-success": "Light.color.border.success",
  "color-border-discovery": "Light.color.border.discovery",
  "color-border-information": "Light.color.border.information",
  "color-border-nuvama-brand-coral": "Light.color.border.Nuvama Brand Coral",
  "color-border-subtle": "Light.color.border.Subtle",
  "color-chart-categorical-1-default": "Light.color.chart.categorical.1.default",
  "color-chart-categorical-1-hovered": "Light.color.chart.categorical.1.hovered",
  "color-chart-categorical-2-default": "Light.color.chart.categorical.2.default",
  "color-chart-categorical-2-hovered": "Light.color.chart.categorical.2.hovered",
  "color-chart-categorical-3-default": "Light.color.chart.categorical.3.default",
  "color-chart-categorical-3-hovered": "Light.color.chart.categorical.3.hovered",
  "color-chart-categorical-4-default": "Light.color.chart.categorical.4.default",
  "color-chart-categorical-4-hovered": "Light.color.chart.categorical.4.hovered",
  "color-chart-categorical-5-default": "Light.color.chart.categorical.5.default",
  "color-chart-categorical-5-hovered": "Light.color.chart.categorical.5.hovered",
  "color-chart-categorical-6-default": "Light.color.chart.categorical.6.default",
  "color-chart-categorical-6-hovered": "Light.color.chart.categorical.6.hovered",
  "color-chart-categorical-7-default": "Light.color.chart.categorical.7.default",
  "color-chart-categorical-7-hovered": "Light.color.chart.categorical.7.hovered",
  "color-chart-categorical-8-default": "Light.color.chart.categorical.8.default",
  "color-chart-categorical-8-hovered": "Light.color.chart.categorical.8.hovered",
  "color-chart-neutral-default": "Light.color.chart.neutral.default",
  "color-chart-neutral-hovered": "Light.color.chart.neutral.hovered",
  "color-chart-red-bold-default": "Light.color.chart.red.bold.default",
  "color-chart-red-bold-hovered": "Light.color.chart.red.bold.hovered",
  "color-chart-red-bolder-default": "Light.color.chart.red.bolder.default",
  "color-chart-red-bolder-hovered": "Light.color.chart.red.bolder.hovered",
  "color-chart-red-boldest-default": "Light.color.chart.red.boldest.default",
  "color-chart-red-boldest-hovered": "Light.color.chart.red.boldest.hovered",
  "color-chart-orange-bold-default": "Light.color.chart.orange.bold.default",
  "color-chart-orange-bold-hovered": "Light.color.chart.orange.bold.hovered",
  "color-chart-orange-bolder-default": "Light.color.chart.orange.bolder.default",
  "color-chart-orange-bolder-hovered": "Light.color.chart.orange.bolder.hovered",
  "color-chart-orange-boldest-default": "Light.color.chart.orange.boldest.default",
  "color-chart-orange-boldest-hovered": "Light.color.chart.orange.boldest.hovered",
  "color-chart-yellow-bold-default": "Light.color.chart.yellow.bold.default",
  "color-chart-yellow-bold-hovered": "Light.color.chart.yellow.bold.hovered",
  "color-chart-yellow-bolder-default": "Light.color.chart.yellow.bolder.default",
  "color-chart-yellow-bolder-hovered": "Light.color.chart.yellow.bolder.hovered",
  "color-chart-yellow-boldest-default": "Light.color.chart.yellow.boldest.default",
  "color-chart-yellow-boldest-hovered": "Light.color.chart.yellow.boldest.hovered",
  "color-chart-lime-bold-default": "Light.color.chart.lime.bold.default",
  "color-chart-lime-bold-hovered": "Light.color.chart.lime.bold.hovered",
  "color-chart-lime-bolder-default": "Light.color.chart.lime.bolder.default",
  "color-chart-lime-bolder-hovered": "Light.color.chart.lime.bolder.hovered",
  "color-chart-lime-boldest-default": "Light.color.chart.lime.boldest.default",
  "color-chart-lime-boldest-hovered": "Light.color.chart.lime.boldest.hovered",
  "color-chart-green-bold-default": "Light.color.chart.green.bold.default",
  "color-chart-green-bold-hovered": "Light.color.chart.green.bold.hovered",
  "color-chart-green-bolder-default": "Light.color.chart.green.bolder.default",
  "color-chart-green-bolder-hovered": "Light.color.chart.green.bolder.hovered",
  "color-chart-green-boldest-default": "Light.color.chart.green.boldest.default",
  "color-chart-green-boldest-hovered": "Light.color.chart.green.boldest.hovered",
  "color-chart-teal-bold-default": "Light.color.chart.teal.bold.default",
  "color-chart-teal-bold-hovered": "Light.color.chart.teal.bold.hovered",
  "color-chart-teal-bolder-default": "Light.color.chart.teal.bolder.default",
  "color-chart-teal-bolder-hovered": "Light.color.chart.teal.bolder.hovered",
  "color-chart-teal-boldest-default": "Light.color.chart.teal.boldest.default",
  "color-chart-teal-boldest-hovered": "Light.color.chart.teal.boldest.hovered",
  "color-chart-blue-bold-default": "Light.color.chart.blue.bold.default",
  "color-chart-blue-bold-hovered": "Light.color.chart.blue.bold.hovered",
  "color-chart-blue-bolder-default": "Light.color.chart.blue.bolder.default",
  "color-chart-blue-bolder-hovered": "Light.color.chart.blue.bolder.hovered",
  "color-chart-blue-boldest-default": "Light.color.chart.blue.boldest.default",
  "color-chart-blue-boldest-hovered": "Light.color.chart.blue.boldest.hovered",
  "color-chart-purple-bold-default": "Light.color.chart.purple.bold.default",
  "color-chart-purple-bold-hovered": "Light.color.chart.purple.bold.hovered",
  "color-chart-purple-bolder-default": "Light.color.chart.purple.bolder.default",
  "color-chart-purple-bolder-hovered": "Light.color.chart.purple.bolder.hovered",
  "color-chart-purple-boldest-default": "Light.color.chart.purple.boldest.default",
  "color-chart-purple-boldest-hovered": "Light.color.chart.purple.boldest.hovered",
  "color-chart-magenta-bold-default": "Light.color.chart.magenta.bold.default",
  "color-chart-magenta-bold-hovered": "Light.color.chart.magenta.bold.hovered",
  "color-chart-magenta-bolder-default": "Light.color.chart.magenta.bolder.default",
  "color-chart-magenta-bolder-hovered": "Light.color.chart.magenta.bolder.hovered",
  "color-chart-magenta-boldest-default": "Light.color.chart.magenta.boldest.default",
  "color-chart-magenta-boldest-hovered": "Light.color.chart.magenta.boldest.hovered",
  "color-chart-gray-bold-default": "Light.color.chart.gray.bold.default",
  "color-chart-gray-bold-hovered": "Light.color.chart.gray.bold.hovered",
  "color-chart-gray-bolder-default": "Light.color.chart.gray.bolder.default",
  "color-chart-gray-bolder-hovered": "Light.color.chart.gray.bolder.hovered",
  "color-chart-gray-boldest-default": "Light.color.chart.gray.boldest.default",
  "color-chart-gray-boldest-hovered": "Light.color.chart.gray.boldest.hovered",
  "color-chart-brand-default": "Light.color.chart.brand.default",
  "color-chart-brand-hovered": "Light.color.chart.brand.hovered",
  "color-chart-danger-default": "Light.color.chart.danger.default",
  "color-chart-danger-hovered": "Light.color.chart.danger.hovered",
  "color-chart-danger-bold-default": "Light.color.chart.danger.bold.default",
  "color-chart-danger-bold-hovered": "Light.color.chart.danger.bold.hovered",
  "color-chart-warning-default": "Light.color.chart.warning.default",
  "color-chart-warning-hovered": "Light.color.chart.warning.hovered",
  "color-chart-warning-bold-default": "Light.color.chart.warning.bold.default",
  "color-chart-warning-bold-hovered": "Light.color.chart.warning.bold.hovered",
  "color-chart-success-default": "Light.color.chart.success.default",
  "color-chart-success-hovered": "Light.color.chart.success.hovered",
  "color-chart-success-bold-default": "Light.color.chart.success.bold.default",
  "color-chart-success-bold-hovered": "Light.color.chart.success.bold.hovered",
  "color-chart-discovery-default": "Light.color.chart.discovery.default",
  "color-chart-discovery-hovered": "Light.color.chart.discovery.hovered",
  "color-chart-discovery-bold-default": "Light.color.chart.discovery.bold.default",
  "color-chart-discovery-bold-hovered": "Light.color.chart.discovery.bold.hovered",
  "color-chart-information-default": "Light.color.chart.information.default",
  "color-chart-information-hovered": "Light.color.chart.information.hovered",
  "color-chart-information-bold-default": "Light.color.chart.information.bold.default",
  "color-chart-information-bold-hovered": "Light.color.chart.information.bold.hovered",
  "color-background-accent-red-subtlest-default": "Light.color.background.accent.red.subtlest.default",
  "color-background-accent-red-subtlest-hovered": "Light.color.background.accent.red.subtlest.hovered",
  "color-background-accent-red-subtlest-pressed": "Light.color.background.accent.red.subtlest.pressed",
  "color-background-accent-red-subtler-default": "Light.color.background.accent.red.subtler.default",
  "color-background-accent-red-subtler-hovered": "Light.color.background.accent.red.subtler.hovered",
  "color-background-accent-red-subtler-pressed": "Light.color.background.accent.red.subtler.pressed",
  "color-background-accent-red-subtle-default": "Light.color.background.accent.red.subtle.default",
  "color-background-accent-red-subtle-hovered": "Light.color.background.accent.red.subtle.hovered",
  "color-background-accent-red-subtle-pressed": "Light.color.background.accent.red.subtle.pressed",
  "color-background-accent-red-bolder-default": "Light.color.background.accent.red.bolder.default",
  "color-background-accent-red-bolder-hovered": "Light.color.background.accent.red.bolder.hovered",
  "color-background-accent-red-bolder-pressed": "Light.color.background.accent.red.bolder.pressed",
  "color-background-accent-orange-subtlest-default": "Light.color.background.accent.orange.subtlest.default",
  "color-background-accent-orange-subtlest-hovered": "Light.color.background.accent.orange.subtlest.hovered",
  "color-background-accent-orange-subtlest-pressed": "Light.color.background.accent.orange.subtlest.pressed",
  "color-background-accent-orange-subtler-default": "Light.color.background.accent.orange.subtler.default",
  "color-background-accent-orange-subtler-hovered": "Light.color.background.accent.orange.subtler.hovered",
  "color-background-accent-orange-subtler-pressed": "Light.color.background.accent.orange.subtler.pressed",
  "color-background-accent-orange-subtle-default": "Light.color.background.accent.orange.subtle.default",
  "color-background-accent-orange-subtle-hovered": "Light.color.background.accent.orange.subtle.hovered",
  "color-background-accent-orange-subtle-pressed": "Light.color.background.accent.orange.subtle.pressed",
  "color-background-accent-orange-bolder-default": "Light.color.background.accent.orange.bolder.default",
  "color-background-accent-orange-bolder-hovered": "Light.color.background.accent.orange.bolder.hovered",
  "color-background-accent-orange-bolder-pressed": "Light.color.background.accent.orange.bolder.pressed",
  "color-background-accent-yellow-subtlest-default": "Light.color.background.accent.yellow.subtlest.default",
  "color-background-accent-yellow-subtlest-hovered": "Light.color.background.accent.yellow.subtlest.hovered",
  "color-background-accent-yellow-subtlest-pressed": "Light.color.background.accent.yellow.subtlest.pressed",
  "color-background-accent-yellow-subtler-default": "Light.color.background.accent.yellow.subtler.default",
  "color-background-accent-yellow-subtler-hovered": "Light.color.background.accent.yellow.subtler.hovered",
  "color-background-accent-yellow-subtler-pressed": "Light.color.background.accent.yellow.subtler.pressed",
  "color-background-accent-yellow-subtle-default": "Light.color.background.accent.yellow.subtle.default",
  "color-background-accent-yellow-subtle-hovered": "Light.color.background.accent.yellow.subtle.hovered",
  "color-background-accent-yellow-subtle-pressed": "Light.color.background.accent.yellow.subtle.pressed",
  "color-background-accent-yellow-bolder-default": "Light.color.background.accent.yellow.bolder.default",
  "color-background-accent-yellow-bolder-hovered": "Light.color.background.accent.yellow.bolder.hovered",
  "color-background-accent-yellow-bolder-pressed": "Light.color.background.accent.yellow.bolder.pressed",
  "color-background-accent-lime-subtlest-default": "Light.color.background.accent.lime.subtlest.default",
  "color-background-accent-lime-subtlest-hovered": "Light.color.background.accent.lime.subtlest.hovered",
  "color-background-accent-lime-subtlest-pressed": "Light.color.background.accent.lime.subtlest.pressed",
  "color-background-accent-lime-subtler-default": "Light.color.background.accent.lime.subtler.default",
  "color-background-accent-lime-subtler-hovered": "Light.color.background.accent.lime.subtler.hovered",
  "color-background-accent-lime-subtler-pressed": "Light.color.background.accent.lime.subtler.pressed",
  "color-background-accent-lime-subtle-default": "Light.color.background.accent.lime.subtle.default",
  "color-background-accent-lime-subtle-hovered": "Light.color.background.accent.lime.subtle.hovered",
  "color-background-accent-lime-subtle-pressed": "Light.color.background.accent.lime.subtle.pressed",
  "color-background-accent-lime-bolder-default": "Light.color.background.accent.lime.bolder.default",
  "color-background-accent-lime-bolder-hovered": "Light.color.background.accent.lime.bolder.hovered",
  "color-background-accent-lime-bolder-pressed": "Light.color.background.accent.lime.bolder.pressed",
  "color-background-accent-lime-lime-pressed": "Light.color.background.accent.lime.lime.pressed",
  "color-background-accent-green-subtlest-default": "Light.color.background.accent.green.subtlest.default",
  "color-background-accent-green-subtlest-hovered": "Light.color.background.accent.green.subtlest.hovered",
  "color-background-accent-green-subtlest-pressed": "Light.color.background.accent.green.subtlest.pressed",
  "color-background-accent-green-subtler-default": "Light.color.background.accent.green.subtler.default",
  "color-background-accent-green-subtler-hovered": "Light.color.background.accent.green.subtler.hovered",
  "color-background-accent-green-subtler-pressed": "Light.color.background.accent.green.subtler.pressed",
  "color-background-accent-green-subtle-default": "Light.color.background.accent.green.subtle.default",
  "color-background-accent-green-subtle-hovered": "Light.color.background.accent.green.subtle.hovered",
  "color-background-accent-green-subtle-pressed": "Light.color.background.accent.green.subtle.pressed",
  "color-background-accent-green-bolder-default": "Light.color.background.accent.green.bolder.default",
  "color-background-accent-green-bolder-hovered": "Light.color.background.accent.green.bolder.hovered",
  "color-background-accent-green-bolder-pressed": "Light.color.background.accent.green.bolder.pressed",
  "color-background-accent-teal-subtlest-default": "Light.color.background.accent.teal.subtlest.default",
  "color-background-accent-teal-subtlest-hovered": "Light.color.background.accent.teal.subtlest.hovered",
  "color-background-accent-teal-subtlest-pressed": "Light.color.background.accent.teal.subtlest.pressed",
  "color-background-accent-teal-subtler-default": "Light.color.background.accent.teal.subtler.default",
  "color-background-accent-teal-subtler-hovered": "Light.color.background.accent.teal.subtler.hovered",
  "color-background-accent-teal-subtler-pressed": "Light.color.background.accent.teal.subtler.pressed",
  "color-background-accent-teal-subtle-default": "Light.color.background.accent.teal.subtle.default",
  "color-background-accent-teal-subtle-hovered": "Light.color.background.accent.teal.subtle.hovered",
  "color-background-accent-teal-subtle-pressed": "Light.color.background.accent.teal.subtle.pressed",
  "color-background-accent-teal-bolder-default": "Light.color.background.accent.teal.bolder.default",
  "color-background-accent-teal-bolder-hovered": "Light.color.background.accent.teal.bolder.hovered",
  "color-background-accent-teal-bolder-pressed": "Light.color.background.accent.teal.bolder.pressed",
  "color-background-accent-blue-subtlest-default": "Light.color.background.accent.blue.subtlest.default",
  "color-background-accent-blue-subtlest-hovered": "Light.color.background.accent.blue.subtlest.hovered",
  "color-background-accent-blue-subtlest-pressed": "Light.color.background.accent.blue.subtlest.pressed",
  "color-background-accent-blue-subtler-default": "Light.color.background.accent.blue.subtler.default",
  "color-background-accent-blue-subtler-hovered": "Light.color.background.accent.blue.subtler.hovered",
  "color-background-accent-blue-subtler-pressed": "Light.color.background.accent.blue.subtler.pressed",
  "color-background-accent-blue-subtle-default": "Light.color.background.accent.blue.subtle.default",
  "color-background-accent-blue-subtle-hovered": "Light.color.background.accent.blue.subtle.hovered",
  "color-background-accent-blue-subtle-pressed": "Light.color.background.accent.blue.subtle.pressed",
  "color-background-accent-blue-bolder-default": "Light.color.background.accent.blue.bolder.default",
  "color-background-accent-blue-bolder-hovered": "Light.color.background.accent.blue.bolder.hovered",
  "color-background-accent-blue-bolder-pressed": "Light.color.background.accent.blue.bolder.pressed",
  "color-background-accent-purple-subtlest-default": "Light.color.background.accent.purple.subtlest.default",
  "color-background-accent-purple-subtlest-hovered": "Light.color.background.accent.purple.subtlest.hovered",
  "color-background-accent-purple-subtlest-pressed": "Light.color.background.accent.purple.subtlest.pressed",
  "color-background-accent-purple-subtler-default": "Light.color.background.accent.purple.subtler.default",
  "color-background-accent-purple-subtler-hovered": "Light.color.background.accent.purple.subtler.hovered",
  "color-background-accent-purple-subtler-pressed": "Light.color.background.accent.purple.subtler.pressed",
  "color-background-accent-purple-subtle-default": "Light.color.background.accent.purple.subtle.default",
  "color-background-accent-purple-subtle-hovered": "Light.color.background.accent.purple.subtle.hovered",
  "color-background-accent-purple-subtle-pressed": "Light.color.background.accent.purple.subtle.pressed",
  "color-background-accent-purple-bolder-default": "Light.color.background.accent.purple.bolder.default",
  "color-background-accent-purple-bolder-hovered": "Light.color.background.accent.purple.bolder.hovered",
  "color-background-accent-purple-bolder-pressed": "Light.color.background.accent.purple.bolder.pressed",
  "color-background-accent-magenta-subtlest-default": "Light.color.background.accent.magenta.subtlest.default",
  "color-background-accent-magenta-subtlest-hovered": "Light.color.background.accent.magenta.subtlest.hovered",
  "color-background-accent-magenta-subtlest-pressed": "Light.color.background.accent.magenta.subtlest.pressed",
  "color-background-accent-magenta-subtler-default": "Light.color.background.accent.magenta.subtler.default",
  "color-background-accent-magenta-subtler-hovered": "Light.color.background.accent.magenta.subtler.hovered",
  "color-background-accent-magenta-subtler-pressed": "Light.color.background.accent.magenta.subtler.pressed",
  "color-background-accent-magenta-subtle-default": "Light.color.background.accent.magenta.subtle.default",
  "color-background-accent-magenta-subtle-hovered": "Light.color.background.accent.magenta.subtle.hovered",
  "color-background-accent-magenta-subtle-pressed": "Light.color.background.accent.magenta.subtle.pressed",
  "color-background-accent-magenta-bolder-default": "Light.color.background.accent.magenta.bolder.default",
  "color-background-accent-magenta-bolder-hovered": "Light.color.background.accent.magenta.bolder.hovered",
  "color-background-accent-magenta-bolder-pressed": "Light.color.background.accent.magenta.bolder.pressed",
  "color-background-accent-gray-subtlest-default": "Light.color.background.accent.gray.subtlest.default",
  "color-background-accent-gray-subtlest-hovered": "Light.color.background.accent.gray.subtlest.hovered",
  "color-background-accent-gray-subtlest-pressed": "Light.color.background.accent.gray.subtlest.pressed",
  "color-background-accent-gray-subtler-default": "Light.color.background.accent.gray.subtler.default",
  "color-background-accent-gray-subtler-hovered": "Light.color.background.accent.gray.subtler.hovered",
  "color-background-accent-gray-subtler-pressed": "Light.color.background.accent.gray.subtler.pressed",
  "color-background-accent-gray-subtle-default": "Light.color.background.accent.gray.subtle.default",
  "color-background-accent-gray-subtle-hovered": "Light.color.background.accent.gray.subtle.hovered",
  "color-background-accent-gray-subtle-pressed": "Light.color.background.accent.gray.subtle.pressed",
  "color-background-accent-gray-bolder-default": "Light.color.background.accent.gray.bolder.default",
  "color-background-accent-gray-bolder-hovered": "Light.color.background.accent.gray.bolder.hovered",
  "color-background-accent-gray-bolder-pressed": "Light.color.background.accent.gray.bolder.pressed",
  "color-background-accent-ey-accent-subtlest-default": "Light.color.background.accent.EY accent.subtlest.default",
  "color-background-accent-ey-accent-subtlest-hovered": "Light.color.background.accent.EY accent.subtlest.hovered",
  "color-background-accent-ey-accent-subtlest-pressed": "Light.color.background.accent.EY accent.subtlest.pressed",
  "color-background-accent-ey-accent-subtler-default": "Light.color.background.accent.EY accent.subtler.default",
  "color-background-accent-ey-accent-subtler-hovered": "Light.color.background.accent.EY accent.subtler.hovered",
  "color-background-accent-ey-accent-subtler-pressed": "Light.color.background.accent.EY accent.subtler.pressed",
  "color-background-accent-ey-accent-subtle-default": "Light.color.background.accent.EY accent.subtle.default",
  "color-background-accent-ey-accent-subtle-hovered": "Light.color.background.accent.EY accent.subtle.hovered",
  "color-background-accent-ey-accent-subtle-pressed": "Light.color.background.accent.EY accent.subtle.pressed",
  "color-background-accent-ey-accent-bolder-default": "Light.color.background.accent.EY accent.bolder.default",
  "color-background-accent-ey-accent-bolder-hovered": "Light.color.background.accent.EY accent.bolder.hovered",
  "color-background-accent-ey-accent-bolder-pressed": "Light.color.background.accent.EY accent.bolder.pressed",
  "color-background-default": "Light.color.background.default",
  "color-background-disabled": "Light.color.background.disabled",
  "color-background-input-default": "Light.color.background.input.default",
  "color-background-input-hovered": "Light.color.background.input.hovered",
  "color-background-input-pressed": "Light.color.background.input.pressed",
  "color-background-inverse-subtle-default": "Light.color.background.inverse.subtle.default",
  "color-background-inverse-subtle-hovered": "Light.color.background.inverse.subtle.hovered",
  "color-background-inverse-subtle-pressed": "Light.color.background.inverse.subtle.pressed",
  "color-background-neutral-default": "Light.color.background.neutral.default",
  "color-background-neutral-hovered": "Light.color.background.neutral.hovered",
  "color-background-neutral-pressed": "Light.color.background.neutral.pressed",
  "color-background-neutral-subtle-default": "Light.color.background.neutral.subtle.default",
  "color-background-neutral-subtle-hovered": "Light.color.background.neutral.subtle.hovered",
  "color-background-neutral-subtle-pressed": "Light.color.background.neutral.subtle.pressed",
  "color-background-neutral-bold-default": "Light.color.background.neutral.bold.default",
  "color-background-neutral-bold-hovered": "Light.color.background.neutral.bold.hovered",
  "color-background-neutral-bold-pressed": "Light.color.background.neutral.bold.pressed",
  "color-background-selected-default": "Light.color.background.selected.default",
  "color-background-selected-hovered": "Light.color.background.selected.hovered",
  "color-background-selected-pressed": "Light.color.background.selected.pressed",
  "color-background-selected-bold-default": "Light.color.background.selected.bold.default",
  "color-background-selected-bold-hovered": "Light.color.background.selected.bold.hovered",
  "color-background-selected-bold-pressed": "Light.color.background.selected.bold.pressed",
  "color-background-danger-default": "Light.color.background.danger.default",
  "color-background-danger-hovered": "Light.color.background.danger.hovered",
  "color-background-danger-pressed": "Light.color.background.danger.pressed",
  "color-background-danger-bold-default": "Light.color.background.danger.bold.default",
  "color-background-danger-bold-hovered": "Light.color.background.danger.bold.hovered",
  "color-background-danger-bold-pressed": "Light.color.background.danger.bold.pressed",
  "color-background-warning-default": "Light.color.background.warning.default",
  "color-background-warning-hovered": "Light.color.background.warning.hovered",
  "color-background-warning-pressed": "Light.color.background.warning.pressed",
  "color-background-warning-bold-default": "Light.color.background.warning.bold.default",
  "color-background-warning-bold-hovered": "Light.color.background.warning.bold.hovered",
  "color-background-warning-bold-pressed": "Light.color.background.warning.bold.pressed",
  "color-background-success-default": "Light.color.background.success.default",
  "color-background-success-hovered": "Light.color.background.success.hovered",
  "color-background-success-pressed": "Light.color.background.success.pressed",
  "color-background-success-bold-default": "Light.color.background.success.bold.default",
  "color-background-success-bold-hovered": "Light.color.background.success.bold.hovered",
  "color-background-success-bold-pressed": "Light.color.background.success.bold.pressed",
  "color-background-discovery-default": "Light.color.background.discovery.default",
  "color-background-discovery-hovered": "Light.color.background.discovery.hovered",
  "color-background-discovery-pressed": "Light.color.background.discovery.pressed",
  "color-background-discovery-bold-default": "Light.color.background.discovery.bold.default",
  "color-background-discovery-bold-hovered": "Light.color.background.discovery.bold.hovered",
  "color-background-discovery-bold-pressed": "Light.color.background.discovery.bold.pressed",
  "color-background-information-default": "Light.color.background.information.default",
  "color-background-information-hovered": "Light.color.background.information.hovered",
  "color-background-information-pressed": "Light.color.background.information.pressed",
  "color-background-information-bold-default": "Light.color.background.information.bold.default",
  "color-background-information-bold-hovered": "Light.color.background.information.bold.hovered",
  "color-background-information-bold-pressed": "Light.color.background.information.bold.pressed",
  "color-background-brand-subtlest-default": "Light.color.background.brand.subtlest.default",
  "color-background-brand-subtlest-hovered": "Light.color.background.brand.subtlest.hovered",
  "color-background-brand-subtlest-pressed": "Light.color.background.brand.subtlest.pressed",
  "color-background-brand-subtle-default": "Light.color.background.brand.subtle.default",
  "color-background-brand-subtle-hovered": "Light.color.background.brand.subtle.hovered",
  "color-background-brand-subtle-pressed": "Light.color.background.brand.subtle.pressed",
  "color-background-brand-bold-default": "Light.color.background.brand.bold.default",
  "color-background-brand-bold-hovered": "Light.color.background.brand.bold.hovered",
  "color-background-brand-bold-pressed": "Light.color.background.brand.bold.pressed",
  "color-background-brand-boldest-default": "Light.color.background.brand.boldest.default",
  "color-background-brand-boldest-hovered": "Light.color.background.brand.boldest.hovered",
  "color-background-brand-boldest-pressed": "Light.color.background.brand.boldest.pressed",
  "color-blanket-default": "Light.color.blanket.default",
  "color-blanket-selected": "Light.color.blanket.selected",
  "color-blanket-danger": "Light.color.blanket.danger",
  "color-interaction-hovered": "Light.color.interaction.hovered",
  "color-interaction-pressed": "Light.color.interaction.pressed",
  "color-skeleton-default": "Light.color.skeleton.default",
  "color-skeleton-subtle": "Light.color.skeleton.subtle",
  "elevation-shadow-overflow-default": "Light.elevation.shadow.overflow.default",
  "elevation-shadow-overflow-spread": "Light.elevation.shadow.overflow.spread",
  "elevation-shadow-overflow-perimeter": "Light.elevation.shadow.overflow.perimeter",
  "elevation-shadow-overflow-color": "Light.elevation.shadow.overflow.color",
  "elevation-shadow-raised-default": "Light.elevation.shadow.raised.default",
  "elevation-shadow-raised-spread": "Light.elevation.shadow.raised.spread",
  "elevation-shadow-raised-perimeter": "Light.elevation.shadow.raised.perimeter",
  "elevation-shadow-raised-inner": "Light.elevation.shadow.raised.inner",
  "elevation-shadow-overlay-default": "Light.elevation.shadow.overlay.default",
  "elevation-shadow-overlay-inner": "Light.elevation.shadow.overlay.inner",
  "elevation-surface-default": "Light.elevation.surface.default",
  "elevation-surface-hovered": "Light.elevation.surface.hovered",
  "elevation-surface-pressed": "Light.elevation.surface.pressed",
  "elevation-surface-overlay-default": "Light.elevation.surface.overlay.default",
  "elevation-surface-overlay-hovered": "Light.elevation.surface.overlay.hovered",
  "elevation-surface-overlay-pressed": "Light.elevation.surface.overlay.pressed",
  "elevation-surface-raised-default": "Light.elevation.surface.raised.default",
  "elevation-surface-raised-hovered": "Light.elevation.surface.raised.hovered",
  "elevation-surface-raised-pressed": "Light.elevation.surface.raised.pressed",
  "elevation-surface-sunken-default": "Light.elevation.surface.sunken.default"
}, Uo = {}, qo = Xo;
export {
  Ho as Alert,
  Vo as AlertAction,
  To as AlertDescription,
  Eo as AlertTitle,
  Oo as Badge,
  Yo as Button,
  Wo as alertVariants,
  jo as badgeVariants,
  _o as buttonVariants,
  Uo as semanticTokenMap,
  qo as staticTokenMap,
  Xo as tokenMap
};
