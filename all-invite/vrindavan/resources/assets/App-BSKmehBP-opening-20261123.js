import {
    useIntroAssets as __lsUseIntroAssets
} from "/all-invite/shared/use-intro-assets-20261123.js";
import {
    r as A,
    j as w,
    w as et,
    a as gy,
    R as _r,
    b as Dp,
    g as vy
} from "./index-D8fID2iq-opening-20261123.js";
const yy = Object.freeze({
        intro: !0,
        hero: !0,
        countdown: !0,
        story: !0,
        celebration: !0,
        schedule: !0,
        wardrobe: !0,
        families: !0,
        venues: !0,
        rsvp: !0,
        footer: !0
    }),
    xy = Object.freeze({
        autoScroll: !0,
        music: !0,
        languageSwitch: !0
    });

function wy(n) {
    return {
        sections: { ...yy,
            ...n.sections
        },
        features: { ...xy,
            ...n.features
        }
    }
}
const Dc = A.createContext({});

function ml(n) {
    const t = A.useRef(null);
    return t.current === null && (t.current = n()), t.current
}
const by = typeof window < "u",
    Op = by ? A.useLayoutEffect : A.useEffect,
    _l = A.createContext(null);

function Oc(n, t) {
    n.indexOf(t) === -1 && n.push(t)
}

function Ga(n, t) {
    const i = n.indexOf(t);
    i > -1 && n.splice(i, 1)
}
const pi = (n, t, i) => i > t ? t : i < n ? n : i;
let gl = () => {};
const tr = {},
    Ip = n => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),
    Np = n => typeof n == "object" && n !== null,
    zp = n => /^0[^.\s]+$/u.test(n);

function jp(n) {
    let t;
    return () => (t === void 0 && (t = n()), t)
}
const Zn = n => n,
    jo = (...n) => n.reduce((t, i) => r => i(t(r))),
    To = (n, t, i) => {
        const r = t - n;
        return r ?(i - n) / r : 1
    };
class Ic {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return Oc(this.subscriptions, t), () => Ga(this.subscriptions, t)
    }
    notify(t, i, r) {
        const s = this.subscriptions.length;
        if (s)
            if (s === 1) this.subscriptions[0](t, i, r);
            else
                for (let a = 0; a < s; a++) {
                    const l = this.subscriptions[a];
                    l && l(t, i, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const Tn = n => n * 1e3,
    Bn = n => n / 1e3,
    Bp = (n, t) => t ? n * (1e3 / t) : 0,
    Vp = (n, t, i) => (((1 - 3 * i + 3 * t) * n + (3 * i - 6 * t)) * n + 3 * t) * n,
    Ty = 1e-7,
    Py = 12;

function Sy(n, t, i, r, s) {
    let a, l, u = 0;
    do l = t + (i - t) / 2, a = Vp(l, r, s) - n, a > 0 ? i = l : t = l; while (Math.abs(a) > Ty && ++u < Py);
    return l
}

function Bo(n, t, i, r) {
    if (n === t && i === r) return Zn;
    const s = a => Sy(a, 0, 1, n, i);
    return a => a === 0 || a === 1 ? a : Vp(s(a), t, r)
}
const Fp = n => t => t <= .5 ? n(2 * t) / 2 : (2 - n(2 * (1 - t))) / 2,
    Zp = n => t => 1 - n(1 - t),
    Wp = Bo(.33, 1.53, .69, .99),
    Nc = Zp(Wp),
    Up = Fp(Nc),
    Hp = n => n >= 1 ? 1 : (n *= 2) < 1 ?.5 * Nc(n) : .5 * (2 - Math.pow(2, -10 * (n - 1))),
    zc = n => 1 - Math.sin(Math.acos(n)),
    Gp = Zp(zc),
    $p = Fp(zc),
    Cy = Bo(.42, 0, 1, 1),
    My = Bo(0, 0, .58, 1),
    Yp = Bo(.42, 0, .58, 1),
    ky = n => Array.isArray(n) && typeof n[0] != "number",
    qp = n => Array.isArray(n) && typeof n[0] == "number",
    Ly = {
        linear: Zn,
        easeIn: Cy,
        easeInOut: Yp,
        easeOut: My,
        circIn: zc,
        circInOut: $p,
        circOut: Gp,
        backIn: Nc,
        backInOut: Up,
        backOut: Wp,
        anticipate: Hp
    },
    Ey = n => typeof n == "string",
    bf = n => {
        if (qp(n)) {
            gl(n.length === 4);
            const [t, i, r, s] = n;
            return Bo(t, i, r, s)
        } else if (Ey(n)) return Ly[n];
        return n
    },
    la = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];

function Ay(n) {
    let t = new Set,
        i = new Set,
        r = !1,
        s = !1;
    const a = new WeakSet;
    let l = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    };

    function u(f) {
        a.has(f) && (h.schedule(f), n()), f(l)
    }
    const h = {
        schedule: (f, p = !1, m = !1) => {
            const v = m && r ? t : i;
            return p && a.add(f), v.add(f), f
        },
        cancel: f => {
            i.delete(f), a.delete(f)
        },
        process: f => {
            if (l = f, r) {
                s = !0;
                return
            }
            r = !0;
            const p = t;
            t = i, i = p, t.forEach(u), t.clear(), r = !1, s && (s = !1, h.process(f))
        }
    };
    return h
}
const Ry = 40;

function Xp(n, t) {
    let i = !1,
        r = !0;
    const s = {
            delta: 0,
            timestamp: 0,
            isProcessing: !1
        },
        a = () => i = !0,
        l = la.reduce((C, P) => (C[P] = Ay(a), C), {}),
        {
            setup: u,
            read: h,
            resolveKeyframes: f,
            preUpdate: p,
            update: m,
            preRender: g,
            render: v,
            postRender: x
        } = l,
        y = () => {
            const C = tr.useManualTiming,
                P = C ? s.timestamp : performance.now();
            i = !1, C || (s.delta = r ? 1e3 / 60 : Math.max(Math.min(P - s.timestamp, Ry), 1)), s.timestamp = P, s.isProcessing = !0, u.process(s), h.process(s), f.process(s), p.process(s), m.process(s), g.process(s), v.process(s), x.process(s), s.isProcessing = !1, i && t && (r = !1, n(y))
        },
        T = () => {
            i = !0, r = !0, s.isProcessing || n(y)
        };
    return {
        schedule: la.reduce((C, P) => {
            const R = l[P];
            return C[P] = (N, D = !1, O = !1) => (i || T(), R.schedule(N, D, O)), C
        }, {}),
        cancel: C => {
            for (let P = 0; P < la.length; P++) l[la[P]].cancel(C)
        },
        state: s,
        steps: l
    }
}
const {
    schedule: Nt,
    cancel: er,
    state: Ae,
    steps: Jl
} = Xp(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Zn, !0);
let La;

function Dy() {
    La = void 0
}
const Ke = {
        now: () => (La === void 0 && Ke.set(Ae.isProcessing || tr.useManualTiming ? Ae.timestamp : performance.now()), La),
        set: n => {
            La = n, queueMicrotask(Dy)
        }
    },
    Kp = n => t => typeof t == "string" && t.startsWith(n),
    Jp = Kp("--"),
    Oy = Kp("var(--"),
    jc = n => Oy(n) ? Iy.test(n.split("/*")[0].trim()) : !1,
    Iy = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;

function Tf(n) {
    return typeof n != "string" ? !1 : n.split("/*")[0].includes("var(--")
}
const ks = {
        test: n => typeof n == "number",
        parse: parseFloat,
        transform: n => n
    },
    Po = { ...ks,
        transform: n => pi(0, 1, n)
    },
    ua = { ...ks,
        default: 1
    },
    so = n => Math.round(n * 1e5) / 1e5,
    Bc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;

function Ny(n) {
    return n == null
}
const zy = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
    Vc = (n, t) => i => !!(typeof i == "string" && zy.test(i) && i.startsWith(n) || t && !Ny(i) && Object.prototype.hasOwnProperty.call(i, t)),
    Qp = (n, t, i) => r => {
        if (typeof r != "string") return r;
        const [s, a, l, u] = r.match(Bc);
        return {
            [n]: parseFloat(s),
            [t]: parseFloat(a),
            [i]: parseFloat(l),
            alpha: u !== void 0 ? parseFloat(u) : 1
        }
    },
    jy = n => pi(0, 255, n),
    Ql = { ...ks,
        transform: n => Math.round(jy(n))
    },
    Cr = {
        test: Vc("rgb", "red"),
        parse: Qp("red", "green", "blue"),
        transform: ({
            red: n,
            green: t,
            blue: i,
            alpha: r = 1
        }) => "rgba(" + Ql.transform(n) + ", " + Ql.transform(t) + ", " + Ql.transform(i) + ", " + so(Po.transform(r)) + ")"
    };

function By(n) {
    let t = "",
        i = "",
        r = "",
        s = "";
    return n.length > 5 ?(t = n.substring(1, 3), i = n.substring(3, 5), r = n.substring(5, 7), s = n.substring(7, 9)) : (t = n.substring(1, 2), i = n.substring(2, 3), r = n.substring(3, 4), s = n.substring(4, 5), t += t, i += i, r += r, s += s), {
        red: parseInt(t, 16),
        green: parseInt(i, 16),
        blue: parseInt(r, 16),
        alpha: s ? parseInt(s, 16) / 255 : 1
    }
}
const Iu = {
        test: Vc("#"),
        parse: By,
        transform: Cr.transform
    },
    Vo = n => ({
        test: t => typeof t == "string" && t.endsWith(n) && t.split(" ").length === 1,
        parse: parseFloat,
        transform: t => `${t}${n}`
    }),
    Mi = Vo("deg"),
    fi = Vo("%"),
    J = Vo("px"),
    Vy = Vo("vh"),
    Fy = Vo("vw"),
    Pf = { ...fi,
        parse: n => fi.parse(n) / 100,
        transform: n => fi.transform(n * 100)
    },
    os = {
        test: Vc("hsl", "hue"),
        parse: Qp("hue", "saturation", "lightness"),
        transform: ({
            hue: n,
            saturation: t,
            lightness: i,
            alpha: r = 1
        }) => "hsla(" + Math.round(n) + ", " + fi.transform(so(t)) + ", " + fi.transform(so(i)) + ", " + so(Po.transform(r)) + ")"
    },
    he = {
        test: n => Cr.test(n) || Iu.test(n) || os.test(n),
        parse: n => Cr.test(n) ? Cr.parse(n) : os.test(n) ? os.parse(n) : Iu.parse(n),
        transform: n => typeof n == "string" ? n : n.hasOwnProperty("red") ? Cr.transform(n) : os.transform(n),
        getAnimatableNone: n => {
            const t = he.parse(n);
            return t.alpha = 0, he.transform(t)
        }
    },
    Zy = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;

function Wy(n) {
    var t, i;
    return isNaN(n) && typeof n == "string" && (((t = n.match(Bc)) == null ? void 0 : t.length) || 0) + (((i = n.match(Zy)) == null ? void 0 : i.length) || 0) > 0
}
const tm = "number",
    em = "color",
    Uy = "var",
    Hy = "var(",
    Sf = "${}",
    Gy = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

function vs(n) {
    const t = n.toString(),
        i = [],
        r = {
            color: [],
            number: [],
            var: []
        },
        s = [];
    let a = 0;
    const u = t.replace(Gy, h => (he.test(h) ?(r.color.push(a), s.push(em), i.push(he.parse(h))) : h.startsWith(Hy) ?(r.var.push(a), s.push(Uy), i.push(h)) : (r.number.push(a), s.push(tm), i.push(parseFloat(h))), ++a, Sf)).split(Sf);
    return {
        values: i,
        split: u,
        indexes: r,
        types: s
    }
}

function $y(n) {
    return vs(n).values
}

function nm({
    split: n,
    types: t
}) {
    const i = n.length;
    return r => {
        let s = "";
        for (let a = 0; a < i; a++)
            if (s += n[a], r[a] !== void 0) {
                const l = t[a];
                l === tm ? s += so(r[a]) : l === em ? s += he.transform(r[a]) : s += r[a]
            }
        return s
    }
}

function Yy(n) {
    return nm(vs(n))
}
const qy = n => typeof n == "number" ? 0 : he.test(n) ? he.getAnimatableNone(n) : n,
    Xy = (n, t) => typeof n == "number" ? t != null && t.trim().endsWith("/") ? n : 0 : qy(n);

function Ky(n) {
    const t = vs(n);
    return nm(t)(t.values.map((r, s) => Xy(r, t.split[s])))
}
const Qn = {
    test: Wy,
    parse: $y,
    createTransformer: Yy,
    getAnimatableNone: Ky
};

function tu(n, t, i) {
    return i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6 ? n + (t - n) * 6 * i : i < 1 / 2 ? t : i < 2 / 3 ? n + (t - n) * (2 / 3 - i) * 6 : n
}

function Jy({
    hue: n,
    saturation: t,
    lightness: i,
    alpha: r
}) {
    n /= 360, t /= 100, i /= 100;
    let s = 0,
        a = 0,
        l = 0;
    if (!t) s = a = l = i;
    else {
        const u = i < .5 ? i * (1 + t) : i + t - i * t,
            h = 2 * i - u;
        s = tu(h, u, n + 1 / 3), a = tu(h, u, n), l = tu(h, u, n - 1 / 3)
    }
    return {
        red: Math.round(s * 255),
        green: Math.round(a * 255),
        blue: Math.round(l * 255),
        alpha: r
    }
}

function $a(n, t) {
    return i => i > 0 ? t : n
}
const It = (n, t, i) => n + (t - n) * i,
    eu = (n, t, i) => {
        const r = n * n,
            s = i * (t * t - r) + r;
        return s < 0 ? 0 : Math.sqrt(s)
    },
    Qy = [Iu, Cr, os],
    t0 = n => Qy.find(t => t.test(n));

function Cf(n) {
    const t = t0(n);
    if (!t) return !1;
    let i = t.parse(n);
    return t === os && (i = Jy(i)), i
}
const Mf = (n, t) => {
        const i = Cf(n),
            r = Cf(t);
        if (!i || !r) return $a(n, t);
        const s = { ...i
        };
        return a => (s.red = eu(i.red, r.red, a), s.green = eu(i.green, r.green, a), s.blue = eu(i.blue, r.blue, a), s.alpha = It(i.alpha, r.alpha, a), Cr.transform(s))
    },
    Nu = new Set(["none", "hidden"]);

function e0(n, t) {
    return Nu.has(n) ? i => i <= 0 ? n : t : i => i >= 1 ? t : n
}

function n0(n, t) {
    return i => It(n, t, i)
}

function Fc(n) {
    return typeof n == "number" ? n0 : typeof n == "string" ? jc(n) ? $a : he.test(n) ? Mf : s0 : Array.isArray(n) ? im : typeof n == "object" ? he.test(n) ? Mf : i0 : $a
}

function im(n, t) {
    const i = [...n],
        r = i.length,
        s = n.map((a, l) => Fc(a)(a, t[l]));
    return a => {
        for (let l = 0; l < r; l++) i[l] = s[l](a);
        return i
    }
}

function i0(n, t) {
    const i = { ...n,
            ...t
        },
        r = {};
    for (const s in i) n[s] !== void 0 && t[s] !== void 0 && (r[s] = Fc(n[s])(n[s], t[s]));
    return s => {
        for (const a in r) i[a] = r[a](s);
        return i
    }
}

function r0(n, t) {
    const i = [],
        r = {
            color: 0,
            var: 0,
            number: 0
        };
    for (let s = 0; s < t.values.length; s++) {
        const a = t.types[s],
            l = n.indexes[a][r[a]],
            u = n.values[l] ?? 0;
        i[s] = u, r[a]++
    }
    return i
}
const s0 = (n, t) => {
    const i = Qn.createTransformer(t),
        r = vs(n),
        s = vs(t);
    return r.indexes.var.length === s.indexes.var.length && r.indexes.color.length === s.indexes.color.length && r.indexes.number.length >= s.indexes.number.length ? Nu.has(n) && !s.values.length || Nu.has(t) && !r.values.length ? e0(n, t) : jo(im(r0(r, s), s.values), i) : $a(n, t)
};

function rm(n, t, i) {
    return typeof n == "number" && typeof t == "number" && typeof i == "number" ? It(n, t, i) : Fc(n)(n, t)
}
const o0 = n => {
        const t = ({
            timestamp: i
        }) => n(i);
        return {
            start: (i = !0) => Nt.update(t, i),
            stop: () => er(t),
            now: () => Ae.isProcessing ? Ae.timestamp : Ke.now()
        }
    },
    sm = (n, t, i = 10) => {
        let r = "";
        const s = Math.max(Math.round(t / i), 2);
        for (let a = 0; a < s; a++) r += Math.round(n(a / (s - 1)) * 1e4) / 1e4 + ", ";
        return `linear(${r.substring(0,r.length-2)})`
    },
    Ya = 2e4;

function Zc(n) {
    let t = 0;
    const i = 50;
    let r = n.next(t);
    for (; !r.done && t < Ya;) t += i, r = n.next(t);
    return t >= Ya ? 1 / 0 : t
}

function a0(n, t = 100, i) {
    const r = i({ ...n,
            keyframes: [0, t]
        }),
        s = Math.min(Zc(r), Ya);
    return {
        type: "keyframes",
        ease: a => r.next(s * a).value / t,
        duration: Bn(s)
    }
}
const Qt = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
};

function zu(n, t) {
    return n * Math.sqrt(1 - t * t)
}
const l0 = 12;

function u0(n, t, i) {
    let r = i;
    for (let s = 1; s < l0; s++) r = r - n(r) / t(r);
    return r
}
const nu = .001;

function c0({
    duration: n = Qt.duration,
    bounce: t = Qt.bounce,
    velocity: i = Qt.velocity,
    mass: r = Qt.mass
}) {
    let s, a, l = 1 - t;
    l = pi(Qt.minDamping, Qt.maxDamping, l), n = pi(Qt.minDuration, Qt.maxDuration, Bn(n)), l < 1 ?(s = f => {
        const p = f * l,
            m = p * n,
            g = p - i,
            v = zu(f, l),
            x = Math.exp(-m);
        return nu - g / v * x
    }, a = f => {
        const m = f * l * n,
            g = m * i + i,
            v = Math.pow(l, 2) * Math.pow(f, 2) * n,
            x = Math.exp(-m),
            y = zu(Math.pow(f, 2), l);
        return (-s(f) + nu > 0 ? -1 : 1) * ((g - v) * x) / y
    }) : (s = f => {
        const p = Math.exp(-f * n),
            m = (f - i) * n + 1;
        return -nu + p * m
    }, a = f => {
        const p = Math.exp(-f * n),
            m = (i - f) * (n * n);
        return p * m
    });
    const u = 5 / n,
        h = u0(s, a, u);
    if (n = Tn(n), isNaN(h)) return {
        stiffness: Qt.stiffness,
        damping: Qt.damping,
        duration: n
    }; {
        const f = Math.pow(h, 2) * r;
        return {
            stiffness: f,
            damping: l * 2 * Math.sqrt(r * f),
            duration: n
        }
    }
}
const h0 = ["duration", "bounce"],
    f0 = ["stiffness", "damping", "mass"];

function kf(n, t) {
    return t.some(i => n[i] !== void 0)
}

function d0(n) {
    let t = {
        velocity: Qt.velocity,
        stiffness: Qt.stiffness,
        damping: Qt.damping,
        mass: Qt.mass,
        isResolvedFromDuration: !1,
        ...n
    };
    if (!kf(n, f0) && kf(n, h0))
        if (t.velocity = 0, n.visualDuration) {
            const i = n.visualDuration,
                r = 2 * Math.PI / (i * 1.2),
                s = r * r,
                a = 2 * pi(.05, 1, 1 - (n.bounce || 0)) * Math.sqrt(s);
            t = { ...t,
                mass: Qt.mass,
                stiffness: s,
                damping: a
            }
        } else {
            const i = c0({ ...n,
                velocity: 0
            });
            t = { ...t,
                ...i,
                mass: Qt.mass
            }, t.isResolvedFromDuration = !0
        }
    return t
}

function qa(n = Qt.visualDuration, t = Qt.bounce) {
    const i = typeof n != "object" ? {
        visualDuration: n,
        keyframes: [0, 1],
        bounce: t
    } : n;
    let {
        restSpeed: r,
        restDelta: s
    } = i;
    const a = i.keyframes[0],
        l = i.keyframes[i.keyframes.length - 1],
        u = {
            done: !1,
            value: a
        },
        {
            stiffness: h,
            damping: f,
            mass: p,
            duration: m,
            velocity: g,
            isResolvedFromDuration: v
        } = d0({ ...i,
            velocity: -Bn(i.velocity || 0)
        }),
        x = g || 0,
        y = f / (2 * Math.sqrt(h * p)),
        T = l - a,
        S = Bn(Math.sqrt(h / p)),
        M = Math.abs(T) < 5;
    r || (r = M ? Qt.restSpeed.granular : Qt.restSpeed.default), s || (s = M ? Qt.restDelta.granular : Qt.restDelta.default);
    let C, P, R, N, D, O;
    if (y < 1) R = zu(S, y), N = (x + y * S * T) / R, C = j => {
        const Z = Math.exp(-y * S * j);
        return l - Z * (N * Math.sin(R * j) + T * Math.cos(R * j))
    }, D = y * S * N + T * R, O = y * S * T - N * R, P = j => Math.exp(-y * S * j) * (D * Math.sin(R * j) + O * Math.cos(R * j));
    else if (y === 1) {
        C = Z => l - Math.exp(-S * Z) * (T + (x + S * T) * Z);
        const j = x + S * T;
        P = Z => Math.exp(-S * Z) * (S * j * Z - x)
    } else {
        const j = S * Math.sqrt(y * y - 1);
        C = Y => {
            const nt = Math.exp(-y * S * Y),
                H = Math.min(j * Y, 300);
            return l - nt * ((x + y * S * T) * Math.sinh(H) + j * T * Math.cosh(H)) / j
        };
        const Z = (x + y * S * T) / j,
            F = y * S * Z - T * j,
            K = y * S * T - Z * j;
        P = Y => {
            const nt = Math.exp(-y * S * Y),
                H = Math.min(j * Y, 300);
            return nt * (F * Math.sinh(H) + K * Math.cosh(H))
        }
    }
    const z = {
        calculatedDuration: v && m || null,
        velocity: j => Tn(P(j)),
        next: j => {
            if (!v && y < 1) {
                const F = Math.exp(-y * S * j),
                    K = Math.sin(R * j),
                    Y = Math.cos(R * j),
                    nt = l - F * (N * K + T * Y),
                    H = Tn(F * (D * K + O * Y));
                return u.done = Math.abs(H) <= r && Math.abs(l - nt) <= s, u.value = u.done ? l : nt, u
            }
            const Z = C(j);
            if (v) u.done = j >= m;
            else {
                const F = Tn(P(j));
                u.done = Math.abs(F) <= r && Math.abs(l - Z) <= s
            }
            return u.value = u.done ? l : Z, u
        },
        toString: () => {
            const j = Math.min(Zc(z), Ya),
                Z = sm(F => z.next(j * F).value, j, 30);
            return j + "ms " + Z
        },
        toTransition: () => {}
    };
    return z
}
qa.applyToOptions = n => {
    const t = a0(n, 100, qa);
    return n.ease = t.ease, n.duration = Tn(t.duration), n.type = "keyframes", n
};
const p0 = 5;

function om(n, t, i) {
    const r = Math.max(t - p0, 0);
    return Bp(i - n(r), t - r)
}

function ju({
    keyframes: n,
    velocity: t = 0,
    power: i = .8,
    timeConstant: r = 325,
    bounceDamping: s = 10,
    bounceStiffness: a = 500,
    modifyTarget: l,
    min: u,
    max: h,
    restDelta: f = .5,
    restSpeed: p
}) {
    const m = n[0],
        g = {
            done: !1,
            value: m
        },
        v = O => u !== void 0 && O < u || h !== void 0 && O > h,
        x = O => u === void 0 ? h : h === void 0 || Math.abs(u - O) < Math.abs(h - O) ? u : h;
    let y = i * t;
    const T = m + y,
        S = l === void 0 ? T : l(T);
    S !== T && (y = S - m);
    const M = O => -y * Math.exp(-O / r),
        C = O => S + M(O),
        P = O => {
            const z = M(O),
                j = C(O);
            g.done = Math.abs(z) <= f, g.value = g.done ? S : j
        };
    let R, N;
    const D = O => {
        v(g.value) && (R = O, N = qa({
            keyframes: [g.value, x(g.value)],
            velocity: om(C, O, g.value),
            damping: s,
            stiffness: a,
            restDelta: f,
            restSpeed: p
        }))
    };
    return D(0), {
        calculatedDuration: null,
        next: O => {
            let z = !1;
            return !N && R === void 0 && (z = !0, P(O), D(O)), R !== void 0 && O >= R ? N.next(O - R) : (!z && P(O), g)
        }
    }
}

function m0(n, t, i) {
    const r = [],
        s = i || tr.mix || rm,
        a = n.length - 1;
    for (let l = 0; l < a; l++) {
        let u = s(n[l], n[l + 1]);
        if (t) {
            const h = Array.isArray(t) ? t[l] || Zn : t;
            u = jo(h, u)
        }
        r.push(u)
    }
    return r
}

function _0(n, t, {
    clamp: i = !0,
    ease: r,
    mixer: s
} = {}) {
    const a = n.length;
    if (gl(a === t.length), a === 1) return () => t[0];
    if (a === 2 && t[0] === t[1]) return () => t[1];
    const l = n[0] === n[1];
    n[0] > n[a - 1] && (n = [...n].reverse(), t = [...t].reverse());
    const u = m0(t, r, s),
        h = u.length,
        f = p => {
            if (l && p < n[0]) return t[0];
            let m = 0;
            if (h > 1)
                for (; m < n.length - 2 && !(p < n[m + 1]); m++);
            const g = To(n[m], n[m + 1], p);
            return u[m](g)
        };
    return i ? p => f(pi(n[0], n[a - 1], p)) : f
}

function g0(n, t) {
    const i = n[n.length - 1];
    for (let r = 1; r <= t; r++) {
        const s = To(0, t, r);
        n.push(It(i, 1, s))
    }
}

function v0(n) {
    const t = [0];
    return g0(t, n.length - 1), t
}

function y0(n, t) {
    return n.map(i => i * t)
}

function x0(n, t) {
    return n.map(() => t || Yp).splice(0, n.length - 1)
}

function oo({
    duration: n = 300,
    keyframes: t,
    times: i,
    ease: r = "easeInOut"
}) {
    const s = ky(r) ? r.map(bf) : bf(r),
        a = {
            done: !1,
            value: t[0]
        },
        l = y0(i && i.length === t.length ? i : v0(t), n),
        u = _0(l, t, {
            ease: Array.isArray(s) ? s : x0(t, s)
        });
    return {
        calculatedDuration: n,
        next: h => (a.value = u(h), a.done = h >= n, a)
    }
}
const w0 = n => n !== null;

function vl(n, {
    repeat: t,
    repeatType: i = "loop"
}, r, s = 1) {
    const a = n.filter(w0),
        u = s < 0 || t && i !== "loop" && t % 2 === 1 ? 0 : a.length - 1;
    return !u || r === void 0 ? a[u] : r
}
const b0 = {
    decay: ju,
    inertia: ju,
    tween: oo,
    keyframes: oo,
    spring: qa
};

function am(n) {
    typeof n.type == "string" && (n.type = b0[n.type])
}
class Wc {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(t => {
            this.resolve = t
        })
    }
    notifyFinished() {
        this.resolve()
    }
    then(t, i) {
        return this.finished.then(t, i)
    }
}
const T0 = n => n / 100;
class Xa extends Wc {
    constructor(t) {
        super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
            done: !1,
            value: void 0
        }, this.stop = () => {
            var r, s;
            const {
                motionValue: i
            } = this.options;
            i && i.updatedAt !== Ke.now() && this.tick(Ke.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (s = (r = this.options).onStop) == null || s.call(r))
        }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {
            options: t
        } = this;
        am(t);
        const {
            type: i = oo,
            repeat: r = 0,
            repeatDelay: s = 0,
            repeatType: a,
            velocity: l = 0
        } = t;
        let {
            keyframes: u
        } = t;
        const h = i || oo;
        h !== oo && typeof u[0] != "number" && (this.mixKeyframes = jo(T0, rm(u[0], u[1])), u = [0, 100]);
        const f = h({ ...t,
            keyframes: u
        });
        a === "mirror" && (this.mirroredGenerator = h({ ...t,
            keyframes: [...u].reverse(),
            velocity: -l
        })), f.calculatedDuration === null && (f.calculatedDuration = Zc(f));
        const {
            calculatedDuration: p
        } = f;
        this.calculatedDuration = p, this.resolvedDuration = p + s, this.totalDuration = this.resolvedDuration * (r + 1) - s, this.generator = f
    }
    updateTime(t) {
        const i = Math.round(t - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = i
    }
    tick(t, i = !1) {
        const {
            generator: r,
            totalDuration: s,
            mixKeyframes: a,
            mirroredGenerator: l,
            resolvedDuration: u,
            calculatedDuration: h
        } = this;
        if (this.startTime === null) return r.next(0);
        const {
            delay: f = 0,
            keyframes: p,
            repeat: m,
            repeatType: g,
            repeatDelay: v,
            type: x,
            onUpdate: y,
            finalKeyframe: T
        } = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - s / this.speed, this.startTime)), i ? this.currentTime = t : this.updateTime(t);
        const S = this.currentTime - f * (this.playbackSpeed >= 0 ? 1 : -1),
            M = this.playbackSpeed >= 0 ? S < 0 : S > s;
        this.currentTime = Math.max(S, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = s);
        let C = this.currentTime,
            P = r;
        if (m) {
            const O = Math.min(this.currentTime, s) / u;
            let z = Math.floor(O),
                j = O % 1;
            !j && O >= 1 && (j = 1), j === 1 && z--, z = Math.min(z, m + 1), !!(z % 2) && (g === "reverse" ?(j = 1 - j, v && (j -= v / u)) : g === "mirror" && (P = l)), C = pi(0, 1, j) * u
        }
        let R;
        M ?(this.delayState.value = p[0], R = this.delayState) : R = P.next(C), a && !M && (R.value = a(R.value));
        let {
            done: N
        } = R;
        !M && h !== null && (N = this.playbackSpeed >= 0 ? this.currentTime >= s : this.currentTime <= 0);
        const D = this.holdTime === null && (this.state === "finished" || this.state === "running" && N);
        return D && x !== ju && (R.value = vl(p, this.options, T, this.speed)), y && y(R.value), D && this.finish(), R
    }
    then(t, i) {
        return this.finished.then(t, i)
    }
    get duration() {
        return Bn(this.calculatedDuration)
    }
    get iterationDuration() {
        const {
            delay: t = 0
        } = this.options || {};
        return this.duration + Bn(t)
    }
    get time() {
        return Bn(this.currentTime)
    }
    set time(t) {
        t = Tn(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = t, this.tick(t))
    }
    getGeneratorVelocity() {
        const t = this.currentTime;
        if (t <= 0) return this.options.velocity || 0;
        if (this.generator.velocity) return this.generator.velocity(t);
        const i = this.generator.next(t).value;
        return om(r => this.generator.next(r).value, t, i)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        const i = this.playbackSpeed !== t;
        i && this.driver && this.updateTime(Ke.now()), this.playbackSpeed = t, i && this.driver && (this.time = Bn(this.currentTime))
    }
    play() {
        var s, a;
        if (this.isStopped) return;
        const {
            driver: t = o0,
            startTime: i
        } = this.options;
        this.driver || (this.driver = t(l => this.tick(l))), (a = (s = this.options).onPlay) == null || a.call(s);
        const r = this.driver.now();
        this.state === "finished" ?(this.updateFinished(), this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = i ?? r), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
    }
    pause() {
        this.state = "paused", this.updateTime(Ke.now()), this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null
    }
    finish() {
        var t, i;
        this.notifyFinished(), this.teardown(), this.state = "finished", (i = (t = this.options).onComplete) == null || i.call(t)
    }
    cancel() {
        var t, i;
        this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (i = (t = this.options).onCancel) == null || i.call(t)
    }
    teardown() {
        this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(), this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0, this.tick(t, !0)
    }
    attachTimeline(t) {
        var i;
        return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (i = this.driver) == null || i.stop(), t.observe(this)
    }
}

function P0(n) {
    for (let t = 1; t < n.length; t++) n[t] ??(n[t] = n[t - 1])
}
const Mr = n => n * 180 / Math.PI,
    Bu = n => {
        const t = Mr(Math.atan2(n[1], n[0]));
        return Vu(t)
    },
    S0 = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scale: n => (Math.abs(n[0]) + Math.abs(n[3])) / 2,
        rotate: Bu,
        rotateZ: Bu,
        skewX: n => Mr(Math.atan(n[1])),
        skewY: n => Mr(Math.atan(n[2])),
        skew: n => (Math.abs(n[1]) + Math.abs(n[2])) / 2
    },
    Vu = n => (n = n % 360, n < 0 && (n += 360), n),
    Lf = Bu,
    Ef = n => Math.sqrt(n[0] * n[0] + n[1] * n[1]),
    Af = n => Math.sqrt(n[4] * n[4] + n[5] * n[5]),
    C0 = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: Ef,
        scaleY: Af,
        scale: n => (Ef(n) + Af(n)) / 2,
        rotateX: n => Vu(Mr(Math.atan2(n[6], n[5]))),
        rotateY: n => Vu(Mr(Math.atan2(-n[2], n[0]))),
        rotateZ: Lf,
        rotate: Lf,
        skewX: n => Mr(Math.atan(n[4])),
        skewY: n => Mr(Math.atan(n[1])),
        skew: n => (Math.abs(n[1]) + Math.abs(n[4])) / 2
    };

function Fu(n) {
    return n.includes("scale") ? 1 : 0
}

function Zu(n, t) {
    if (!n || n === "none") return Fu(t);
    const i = n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, s;
    if (i) r = C0, s = i;
    else {
        const u = n.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = S0, s = u
    }
    if (!s) return Fu(t);
    const a = r[t],
        l = s[1].split(",").map(k0);
    return typeof a == "function" ? a(l) : l[a]
}
const M0 = (n, t) => {
    const {
        transform: i = "none"
    } = getComputedStyle(n);
    return Zu(i, t)
};

function k0(n) {
    return parseFloat(n.trim())
}
const Ls = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
    Es = new Set([...Ls, "pathRotation"]),
    Rf = n => n === ks || n === J,
    L0 = new Set(["x", "y", "z"]),
    E0 = Ls.filter(n => !L0.has(n));

function A0(n) {
    const t = [];
    return E0.forEach(i => {
        const r = n.getValue(i);
        r !== void 0 && (t.push([i, r.get()]), r.set(i.startsWith("scale") ? 1 : 0))
    }), t
}
const Ui = {
    width: ({
        x: n
    }, {
        paddingLeft: t = "0",
        paddingRight: i = "0",
        boxSizing: r
    }) => {
        const s = n.max - n.min;
        return r === "border-box" ? s : s - parseFloat(t) - parseFloat(i)
    },
    height: ({
        y: n
    }, {
        paddingTop: t = "0",
        paddingBottom: i = "0",
        boxSizing: r
    }) => {
        const s = n.max - n.min;
        return r === "border-box" ? s : s - parseFloat(t) - parseFloat(i)
    },
    top: (n, {
        top: t
    }) => parseFloat(t),
    left: (n, {
        left: t
    }) => parseFloat(t),
    bottom: ({
        y: n
    }, {
        top: t
    }) => parseFloat(t) + (n.max - n.min),
    right: ({
        x: n
    }, {
        left: t
    }) => parseFloat(t) + (n.max - n.min),
    x: (n, {
        transform: t
    }) => Zu(t, "x"),
    y: (n, {
        transform: t
    }) => Zu(t, "y")
};
Ui.translateX = Ui.x;
Ui.translateY = Ui.y;
const Er = new Set;
let Wu = !1,
    Uu = !1,
    Hu = !1;

function lm() {
    if (Uu) {
        const n = Array.from(Er).filter(r => r.needsMeasurement),
            t = new Set(n.map(r => r.element)),
            i = new Map;
        t.forEach(r => {
            const s = A0(r);
            s.length && (i.set(r, s), r.render())
        }), n.forEach(r => r.measureInitialState()), t.forEach(r => {
            r.render();
            const s = i.get(r);
            s && s.forEach(([a, l]) => {
                var u;
                (u = r.getValue(a)) == null || u.set(l)
            })
        }), n.forEach(r => r.measureEndState()), n.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        })
    }
    Uu = !1, Wu = !1, Er.forEach(n => n.complete(Hu)), Er.clear()
}

function um() {
    Er.forEach(n => {
        n.readKeyframes(), n.needsMeasurement && (Uu = !0)
    })
}

function R0() {
    Hu = !0, um(), lm(), Hu = !1
}
class Uc {
    constructor(t, i, r, s, a, l = !1) {
        this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = i, this.name = r, this.motionValue = s, this.element = a, this.isAsync = l
    }
    scheduleResolve() {
        this.state = "scheduled", this.isAsync ?(Er.add(this), Wu || (Wu = !0, Nt.read(um), Nt.resolveKeyframes(lm))) : (this.readKeyframes(), this.complete())
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: t,
            name: i,
            element: r,
            motionValue: s
        } = this;
        if (t[0] === null) {
            const a = s == null ? void 0 : s.get(),
                l = t[t.length - 1];
            if (a !== void 0) t[0] = a;
            else if (r && i) {
                const u = r.readValue(i, l);
                u != null && (t[0] = u)
            }
            t[0] === void 0 && (t[0] = l), s && a === void 0 && s.set(t[0])
        }
        P0(t)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t = !1) {
        this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), Er.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (Er.delete(this), this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const D0 = n => n.startsWith("--");

function cm(n, t, i) {
    D0(t) ? n.style.setProperty(t, i) : n.style[t] = i
}
const O0 = {};

function hm(n, t) {
    const i = jp(n);
    return () => O0[t] ?? i()
}
const I0 = hm(() => window.ScrollTimeline !== void 0, "scrollTimeline"),
    fm = hm(() => {
        try {
            document.createElement("div").animate({
                opacity: 0
            }, {
                easing: "linear(0, 1)"
            })
        } catch {
            return !1
        }
        return !0
    }, "linearEasing"),
    Xs = ([n, t, i, r]) => `cubic-bezier(${n}, ${t}, ${i}, ${r})`,
    Df = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: Xs([0, .65, .55, 1]),
        circOut: Xs([.55, 0, 1, .45]),
        backIn: Xs([.31, .01, .66, -.59]),
        backOut: Xs([.33, 1.53, .69, .99])
    };

function dm(n, t) {
    if (n) return typeof n == "function" ? fm() ? sm(n, t) : "ease-out" : qp(n) ? Xs(n) : Array.isArray(n) ? n.map(i => dm(i, t) || Df.easeOut) : Df[n]
}

function N0(n, t, i, {
    delay: r = 0,
    duration: s = 300,
    repeat: a = 0,
    repeatType: l = "loop",
    ease: u = "easeOut",
    times: h
} = {}, f = void 0) {
    const p = {
        [t]: i
    };
    h && (p.offset = h);
    const m = dm(u, s);
    Array.isArray(m) && (p.easing = m);
    const g = {
        delay: r,
        duration: s,
        easing: Array.isArray(m) ? "linear" : m,
        fill: "both",
        iterations: a + 1,
        direction: l === "reverse" ? "alternate" : "normal"
    };
    return f && (g.pseudoElement = f), n.animate(p, g)
}

function pm(n) {
    return typeof n == "function" && "applyToOptions" in n
}

function z0({
    type: n,
    ...t
}) {
    return pm(n) && fm() ? n.applyToOptions(t) : (t.duration ??(t.duration = 300), t.ease ??(t.ease = "easeOut"), t)
}
class mm extends Wc {
    constructor(t) {
        if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t) return;
        const {
            element: i,
            name: r,
            keyframes: s,
            pseudoElement: a,
            allowFlatten: l = !1,
            finalKeyframe: u,
            onComplete: h
        } = t;
        this.isPseudoElement = !!a, this.allowFlatten = l, this.options = t, gl(typeof t.type != "string");
        const f = z0(t);
        this.animation = N0(i, r, s, f, a), f.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
            if (this.finishedTime = this.time, !a) {
                const p = vl(s, this.options, u, this.speed);
                this.updateMotionValue && this.updateMotionValue(p), cm(i, r, p), this.animation.cancel()
            }
            h == null || h(), this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        var t, i;
        (i = (t = this.animation).finish) == null || i.call(t)
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped) return;
        this.isStopped = !0;
        const {
            state: t
        } = this;
        t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        var i, r, s;
        const t = (i = this.options) == null ? void 0 : i.element;
        !this.isPseudoElement && (t != null && t.isConnected) && ((s = (r = this.animation).commitStyles) == null || s.call(r))
    }
    get duration() {
        var i, r;
        const t = ((r = (i = this.animation.effect) == null ? void 0 : i.getComputedTiming) == null ? void 0 : r.call(i).duration) || 0;
        return Bn(Number(t))
    }
    get iterationDuration() {
        const {
            delay: t = 0
        } = this.options || {};
        return this.duration + Bn(t)
    }
    get time() {
        return Bn(Number(this.animation.currentTime) || 0)
    }
    set time(t) {
        const i = this.finishedTime !== null;
        this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = Tn(t), i && this.animation.pause()
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(t) {
        t < 0 && (this.finishedTime = null), this.animation.playbackRate = t
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime)
    }
    set startTime(t) {
        this.manualStartTime = this.animation.startTime = t
    }
    attachTimeline({
        timeline: t,
        rangeStart: i,
        rangeEnd: r,
        observe: s
    }) {
        var a;
        return this.allowFlatten && ((a = this.animation.effect) == null || a.updateTiming({
            easing: "linear"
        })), this.animation.onfinish = null, t && I0() ?(this.animation.timeline = t, i && (this.animation.rangeStart = i), r && (this.animation.rangeEnd = r), Zn) : s(this)
    }
}
const _m = {
    anticipate: Hp,
    backInOut: Up,
    circInOut: $p
};

function j0(n) {
    return n in _m
}

function B0(n) {
    typeof n.ease == "string" && j0(n.ease) && (n.ease = _m[n.ease])
}
const iu = 10;
class V0 extends mm {
    constructor(t) {
        B0(t), am(t), super(t), t.startTime !== void 0 && t.autoplay !== !1 && (this.startTime = t.startTime), this.options = t
    }
    updateMotionValue(t) {
        const {
            motionValue: i,
            onUpdate: r,
            onComplete: s,
            element: a,
            ...l
        } = this.options;
        if (!i) return;
        if (t !== void 0) {
            i.set(t);
            return
        }
        const u = new Xa({ ...l,
                autoplay: !1
            }),
            h = Math.max(iu, Ke.now() - this.startTime),
            f = pi(0, iu, h - iu),
            p = u.sample(h).value,
            {
                name: m
            } = this.options;
        a && m && cm(a, m, p), i.setWithVelocity(u.sample(Math.max(0, h - f)).value, p, f), u.stop()
    }
}
const Of = (n, t) => t === "zIndex" ? !1 : !!(typeof n == "number" || Array.isArray(n) || typeof n == "string" && (Qn.test(n) || n === "0") && !n.startsWith("url("));

function F0(n) {
    const t = n[0];
    if (n.length === 1) return !0;
    for (let i = 0; i < n.length; i++)
        if (n[i] !== t) return !0
}

function Z0(n, t, i, r) {
    const s = n[0];
    if (s === null) return !1;
    if (t === "display" || t === "visibility") return !0;
    const a = n[n.length - 1],
        l = Of(s, t),
        u = Of(a, t);
    return !l || !u ? !1 : F0(n) || (i === "spring" || pm(i)) && r
}

function Gu(n) {
    n.duration = 0, n.type = "keyframes"
}
const gm = new Set(["opacity", "clipPath", "filter", "transform", "backgroundColor"]),
    W0 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;

function U0(n) {
    for (let t = 0; t < n.length; t++)
        if (typeof n[t] == "string" && W0.test(n[t])) return !0;
    return !1
}
const H0 = new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]),
    G0 = jp(() => Object.hasOwnProperty.call(Element.prototype, "animate"));

function $0(n) {
    var m;
    const {
        motionValue: t,
        name: i,
        repeatDelay: r,
        repeatType: s,
        damping: a,
        type: l,
        keyframes: u
    } = n, h = (m = t == null ? void 0 : t.owner) == null ? void 0 : m.current;
    if (!(h instanceof HTMLElement) && !(h instanceof SVGElement)) return !1;
    const {
        onUpdate: f,
        transformTemplate: p
    } = t.owner.getProps();
    return G0() && i && (gm.has(i) || H0.has(i) && U0(u)) && (i !== "transform" || !p) && !f && !r && s !== "mirror" && a !== 0 && l !== "inertia"
}
const Y0 = 40;
class q0 extends Wc {
    constructor({
        autoplay: t = !0,
        delay: i = 0,
        type: r = "keyframes",
        repeat: s = 0,
        repeatDelay: a = 0,
        repeatType: l = "loop",
        keyframes: u,
        name: h,
        motionValue: f,
        element: p,
        ...m
    }) {
        var x;
        super(), this.stop = () => {
            var y, T;
            this._animation && (this._animation.stop(), (y = this.stopTimeline) == null || y.call(this)), (T = this.keyframeResolver) == null || T.cancel()
        }, this.createdAt = Ke.now();
        const g = {
                autoplay: t,
                delay: i,
                type: r,
                repeat: s,
                repeatDelay: a,
                repeatType: l,
                name: h,
                motionValue: f,
                element: p,
                ...m
            },
            v = (p == null ? void 0 : p.KeyframeResolver) || Uc;
        this.keyframeResolver = new v(u, (y, T, S) => this.onKeyframesResolved(y, T, g, !S), h, f, p), (x = this.keyframeResolver) == null || x.scheduleResolve()
    }
    onKeyframesResolved(t, i, r, s) {
        var S, M;
        this.keyframeResolver = void 0;
        const {
            name: a,
            type: l,
            velocity: u,
            delay: h,
            isHandoff: f,
            onUpdate: p
        } = r;
        this.resolvedAt = Ke.now();
        let m = !0;
        Z0(t, a, l, u) || (m = !1, (tr.instantAnimations || !h) && (p == null || p(vl(t, r, i))), t[0] = t[t.length - 1], Gu(r), r.repeat = 0);
        const v = {
                startTime: s ? this.resolvedAt ? this.resolvedAt - this.createdAt > Y0 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
                finalKeyframe: i,
                ...r,
                keyframes: t
            },
            x = m && !f && $0(v),
            y = (M = (S = v.motionValue) == null ? void 0 : S.owner) == null ? void 0 : M.current;
        let T;
        if (x) try {
            T = new V0({ ...v,
                element: y
            })
        } catch {
            T = new Xa(v)
        } else T = new Xa(v);
        T.finished.then(() => {
            this.notifyFinished()
        }).catch(Zn), this.pendingTimeline && (this.stopTimeline = T.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = T
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(t, i) {
        return this.finished.finally(t).then(() => {})
    }
    get animation() {
        var t;
        return this._animation || ((t = this.keyframeResolver) == null || t.resume(), R0()), this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(t) {
        this.animation.time = t
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(t) {
        this.animation.speed = t
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(t) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        var t;
        this._animation && this.animation.cancel(), (t = this.keyframeResolver) == null || t.cancel()
    }
}

function vm(n, t, i, r = 0, s = 1) {
    const a = Array.from(n).sort((f, p) => f.sortNodePosition(p)).indexOf(t),
        l = n.size,
        u = (l - 1) * r;
    return typeof i == "function" ? i(a, l) : s === 1 ? a * r : u - a * r
}
const If = 30,
    X0 = n => !isNaN(parseFloat(n));
class K0 {
    constructor(t, i = {}) {
        this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = r => {
            var a;
            const s = Ke.now();
            if (this.updatedAt !== s && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && ((a = this.events.change) == null || a.notify(this.current), this.dependents))
                for (const l of this.dependents) l.dirty()
        }, this.hasAnimated = !1, this.setCurrent(t), this.owner = i.owner
    }
    setCurrent(t) {
        this.current = t, this.updatedAt = Ke.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = X0(this.current))
    }
    setPrevFrameValue(t = this.current) {
        this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, i) {
        this.events[t] || (this.events[t] = new Ic);
        const r = this.events[t].add(i);
        return t === "change" ?() => {
            r(), Nt.read(() => {
                this.events.change.getSize() || this.stop()
            })
        } : r
    }
    clearListeners() {
        for (const t in this.events) this.events[t].clear()
    }
    attach(t, i) {
        this.passiveEffect = t, this.stopPassiveEffect = i
    }
    set(t) {
        this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
    }
    setWithVelocity(t, i, r) {
        this.set(i), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, i = !0) {
        this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, i && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        var t;
        (t = this.events.change) == null || t.notify(this.current)
    }
    addDependent(t) {
        this.dependents || (this.dependents = new Set), this.dependents.add(t)
    }
    removeDependent(t) {
        this.dependents && this.dependents.delete(t)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = Ke.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > If) return 0;
        const i = Math.min(this.updatedAt - this.prevUpdatedAt, If);
        return Bp(parseFloat(this.current) - parseFloat(this.prevFrameValue), i)
    }
    start(t) {
        return this.stop(), new Promise(i => {
            this.hasAnimated = !0, this.animation = t(i), this.events.animationStart && this.events.animationStart.notify()
        }).then(() => {
            this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
        })
    }
    stop() {
        this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        var t, i;
        (t = this.dependents) == null || t.clear(), (i = this.events.destroy) == null || i.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
}

function ys(n, t) {
    return new K0(n, t)
}

function Hc(n, t) {
    if (n != null && n.inherit && t) {
        const {
            inherit: i,
            ...r
        } = n;
        return { ...t,
            ...r
        }
    }
    return n
}

function Gc(n, t) {
    const i = (n == null ? void 0 : n[t]) ??(n == null ? void 0 : n.default) ?? n;
    return i !== n ? Hc(i, n) : i
}
const J0 = {
        type: "spring",
        stiffness: 500,
        damping: 25,
        restSpeed: 10
    },
    Q0 = n => ({
        type: "spring",
        stiffness: 550,
        damping: n === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10
    }),
    tx = {
        type: "keyframes",
        duration: .8
    },
    ex = {
        type: "keyframes",
        ease: [.25, .1, .35, 1],
        duration: .3
    },
    nx = (n, {
        keyframes: t
    }) => t.length > 2 ? tx : Es.has(n) ? n.startsWith("scale") ? Q0(t[1]) : J0 : ex,
    ix = new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]);

function rx(n) {
    for (const t in n)
        if (!ix.has(t)) return !0;
    return !1
}
const $c = (n, t, i, r = {}, s, a) => l => {
        const u = Gc(r, n) || {},
            h = u.delay || r.delay || 0;
        let {
            elapsed: f = 0
        } = r;
        f = f - Tn(h);
        const p = {
            keyframes: Array.isArray(i) ? i : [null, i],
            ease: "easeOut",
            velocity: t.getVelocity(),
            ...u,
            delay: -f,
            onUpdate: g => {
                t.set(g), u.onUpdate && u.onUpdate(g)
            },
            onComplete: () => {
                l(), u.onComplete && u.onComplete()
            },
            name: n,
            motionValue: t,
            element: a ? void 0 : s
        };
        rx(u) || Object.assign(p, nx(n, p)), p.duration && (p.duration = Tn(p.duration)), p.repeatDelay && (p.repeatDelay = Tn(p.repeatDelay)), p.from !== void 0 && (p.keyframes[0] = p.from);
        let m = !1;
        if ((p.type === !1 || p.duration === 0 && !p.repeatDelay) && (Gu(p), p.delay === 0 && (m = !0)), (tr.instantAnimations || tr.skipAnimations || s != null && s.shouldSkipAnimations || u.skipAnimations) && (m = !0, Gu(p), p.delay = 0), p.allowFlatten = !u.type && !u.ease, m && !a && t.get() !== void 0) {
            const g = vl(p.keyframes, u);
            if (g !== void 0) {
                Nt.update(() => {
                    p.onUpdate(g), p.onComplete()
                });
                return
            }
        }
        return u.isSync ? new Xa(p) : new q0(p)
    },
    sx = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;

function ox(n) {
    const t = sx.exec(n);
    if (!t) return [, ];
    const [, i, r, s] = t;
    return [`--${i??r}`, s]
}

function ym(n, t, i = 1) {
    const [r, s] = ox(n);
    if (!r) return;
    const a = window.getComputedStyle(t).getPropertyValue(r);
    if (a) {
        const l = a.trim();
        return Ip(l) ? parseFloat(l) : l
    }
    return jc(s) ? ym(s, t, i + 1) : s
}

function Nf(n) {
    const t = [{}, {}];
    return n == null || n.values.forEach((i, r) => {
        t[0][r] = i.get(), t[1][r] = i.getVelocity()
    }), t
}

function Yc(n, t, i, r) {
    if (typeof t == "function") {
        const [s, a] = Nf(r);
        t = t(i !== void 0 ? i : n.custom, s, a)
    }
    if (typeof t == "string" && (t = n.variants && n.variants[t]), typeof t == "function") {
        const [s, a] = Nf(r);
        t = t(i !== void 0 ? i : n.custom, s, a)
    }
    return t
}

function Ar(n, t, i) {
    const r = n.getProps();
    return Yc(r, t, i !== void 0 ? i : r.custom, n)
}
const xm = new Set(["width", "height", "top", "left", "right", "bottom", ...Ls]),
    $u = n => Array.isArray(n);

function ax(n, t, i) {
    n.hasValue(t) ? n.getValue(t).set(i) : n.addValue(t, ys(i))
}

function lx(n) {
    return $u(n) ? n[n.length - 1] || 0 : n
}

function ux(n, t) {
    const i = Ar(n, t);
    let {
        transitionEnd: r = {},
        transition: s = {},
        ...a
    } = i || {};
    a = { ...a,
        ...r
    };
    for (const l in a) {
        const u = lx(a[l]);
        ax(n, l, u)
    }
}
const Re = n => !!(n && n.getVelocity);

function cx(n) {
    return !!(Re(n) && n.add)
}

function Yu(n, t) {
    const i = n.getValue("willChange");
    if (cx(i)) return i.add(t);
    if (!i && tr.WillChange) {
        const r = new tr.WillChange("auto");
        n.addValue("willChange", r), r.add(t)
    }
}

function qc(n) {
    return n.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`)
}
const hx = "framerAppearId",
    wm = "data-" + qc(hx);

function bm(n) {
    return n.props[wm]
}

function fx({
    protectedKeys: n,
    needsAnimating: t
}, i) {
    const r = n.hasOwnProperty(i) && t[i] !== !0;
    return t[i] = !1, r
}

function Tm(n, t, {
    delay: i = 0,
    transitionOverride: r,
    type: s
} = {}) {
    let {
        transition: a,
        transitionEnd: l,
        ...u
    } = t;
    const h = n.getDefaultTransition();
    a = a ? Hc(a, h) : h;
    const f = a == null ? void 0 : a.reduceMotion,
        p = a == null ? void 0 : a.skipAnimations;
    r && (a = r);
    const m = [],
        g = s && n.animationState && n.animationState.getState()[s],
        v = a == null ? void 0 : a.path;
    v && v.animateVisualElement(n, u, a, i, m);
    for (const x in u) {
        const y = n.getValue(x, n.latestValues[x] ?? null),
            T = u[x];
        if (T === void 0 || g && fx(g, x)) continue;
        const S = {
            delay: i,
            ...Gc(a || {}, x)
        };
        p && (S.skipAnimations = !0);
        const M = y.get();
        if (M !== void 0 && !y.isAnimating() && !Array.isArray(T) && T === M && !S.velocity) {
            Nt.update(() => y.set(T));
            continue
        }
        let C = !1;
        if (window.MotionHandoffAnimation) {
            const N = bm(n);
            if (N) {
                const D = window.MotionHandoffAnimation(N, x, Nt);
                D !== null && (S.startTime = D, C = !0)
            }
        }
        Yu(n, x);
        const P = f ?? n.shouldReduceMotion;
        y.start($c(x, y, T, P && xm.has(x) ? {
            type: !1
        } : S, n, C));
        const R = y.animation;
        R && m.push(R)
    }
    if (l) {
        const x = () => Nt.update(() => {
            l && ux(n, l)
        });
        m.length ? Promise.all(m).then(x) : x()
    }
    return m
}

function qu(n, t, i = {}) {
    var h;
    const r = Ar(n, t, i.type === "exit" ?(h = n.presenceContext) == null ? void 0 : h.custom : void 0);
    let {
        transition: s = n.getDefaultTransition() || {}
    } = r || {};
    i.transitionOverride && (s = i.transitionOverride);
    const a = r ?() => Promise.all(Tm(n, r, i)) : () => Promise.resolve(),
        l = n.variantChildren && n.variantChildren.size ?(f = 0) => {
            const {
                delayChildren: p = 0,
                staggerChildren: m,
                staggerDirection: g
            } = s;
            return dx(n, t, f, p, m, g, i)
        } : () => Promise.resolve(),
        {
            when: u
        } = s;
    if (u) {
        const [f, p] = u === "beforeChildren" ?[a, l] : [l, a];
        return f().then(() => p())
    } else return Promise.all([a(), l(i.delay)])
}

function dx(n, t, i = 0, r = 0, s = 0, a = 1, l) {
    const u = [];
    for (const h of n.variantChildren) h.notify("AnimationStart", t), u.push(qu(h, t, { ...l,
        delay: i + (typeof r == "function" ? 0 : r) + vm(n.variantChildren, h, r, s, a)
    }).then(() => h.notify("AnimationComplete", t)));
    return Promise.all(u)
}

function px(n, t, i = {}) {
    n.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const s = t.map(a => qu(n, a, i));
        r = Promise.all(s)
    } else if (typeof t == "string") r = qu(n, t, i);
    else {
        const s = typeof t == "function" ? Ar(n, t, i.custom) : t;
        r = Promise.all(Tm(n, s, i))
    }
    return r.then(() => {
        n.notify("AnimationComplete", t)
    })
}
const mx = {
        test: n => n === "auto",
        parse: n => n
    },
    Pm = n => t => t.test(n),
    Sm = [ks, J, fi, Mi, Fy, Vy, mx],
    zf = n => Sm.find(Pm(n));

function _x(n) {
    return typeof n == "number" ? n === 0 : n !== null ? n === "none" || n === "0" || zp(n) : !0
}
const gx = new Set(["brightness", "contrast", "saturate", "opacity"]);

function vx(n) {
    const [t, i] = n.slice(0, -1).split("(");
    if (t === "drop-shadow") return n;
    const [r] = i.match(Bc) || [];
    if (!r) return n;
    const s = i.replace(r, "");
    let a = gx.has(t) ? 1 : 0;
    return r !== i && (a *= 100), t + "(" + a + s + ")"
}
const yx = /\b([a-z-]*)\(.*?\)/gu,
    Xu = { ...Qn,
        getAnimatableNone: n => {
            const t = n.match(yx);
            return t ? t.map(vx).join(" ") : n
        }
    },
    Ku = { ...Qn,
        getAnimatableNone: n => {
            const t = Qn.parse(n);
            return Qn.createTransformer(n)(t.map(r => typeof r == "number" ? 0 : typeof r == "object" ? { ...r,
                alpha: 1
            } : r))
        }
    },
    jf = { ...ks,
        transform: Math.round
    },
    xx = {
        rotate: Mi,
        pathRotation: Mi,
        rotateX: Mi,
        rotateY: Mi,
        rotateZ: Mi,
        scale: ua,
        scaleX: ua,
        scaleY: ua,
        scaleZ: ua,
        skew: Mi,
        skewX: Mi,
        skewY: Mi,
        distance: J,
        translateX: J,
        translateY: J,
        translateZ: J,
        x: J,
        y: J,
        z: J,
        perspective: J,
        transformPerspective: J,
        opacity: Po,
        originX: Pf,
        originY: Pf,
        originZ: J
    },
    Ka = {
        borderWidth: J,
        borderTopWidth: J,
        borderRightWidth: J,
        borderBottomWidth: J,
        borderLeftWidth: J,
        borderRadius: J,
        borderTopLeftRadius: J,
        borderTopRightRadius: J,
        borderBottomRightRadius: J,
        borderBottomLeftRadius: J,
        width: J,
        maxWidth: J,
        height: J,
        maxHeight: J,
        top: J,
        right: J,
        bottom: J,
        left: J,
        inset: J,
        insetBlock: J,
        insetBlockStart: J,
        insetBlockEnd: J,
        insetInline: J,
        insetInlineStart: J,
        insetInlineEnd: J,
        padding: J,
        paddingTop: J,
        paddingRight: J,
        paddingBottom: J,
        paddingLeft: J,
        paddingBlock: J,
        paddingBlockStart: J,
        paddingBlockEnd: J,
        paddingInline: J,
        paddingInlineStart: J,
        paddingInlineEnd: J,
        margin: J,
        marginTop: J,
        marginRight: J,
        marginBottom: J,
        marginLeft: J,
        marginBlock: J,
        marginBlockStart: J,
        marginBlockEnd: J,
        marginInline: J,
        marginInlineStart: J,
        marginInlineEnd: J,
        fontSize: J,
        backgroundPositionX: J,
        backgroundPositionY: J,
        ...xx,
        zIndex: jf,
        fillOpacity: Po,
        strokeOpacity: Po,
        numOctaves: jf
    },
    wx = { ...Ka,
        color: he,
        backgroundColor: he,
        outlineColor: he,
        fill: he,
        stroke: he,
        borderColor: he,
        borderTopColor: he,
        borderRightColor: he,
        borderBottomColor: he,
        borderLeftColor: he,
        filter: Xu,
        WebkitFilter: Xu,
        mask: Ku,
        WebkitMask: Ku
    },
    Cm = n => wx[n],
    bx = new Set([Xu, Ku]);

function Mm(n, t) {
    let i = Cm(n);
    return bx.has(i) || (i = Qn), i.getAnimatableNone ? i.getAnimatableNone(t) : void 0
}
const Tx = new Set(["auto", "none", "0"]);

function Px(n, t, i) {
    let r = 0,
        s;
    for (; r < n.length && !s;) {
        const a = n[r];
        typeof a == "string" && !Tx.has(a) && vs(a).values.length && (s = n[r]), r++
    }
    if (s && i)
        for (const a of t) n[a] = Mm(i, s)
}
class Sx extends Uc {
    constructor(t, i, r, s, a) {
        super(t, i, r, s, a, !0)
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: t,
            element: i,
            name: r
        } = this;
        if (!i || !i.current) return;
        super.readKeyframes();
        for (let p = 0; p < t.length; p++) {
            let m = t[p];
            if (typeof m == "string" && (m = m.trim(), jc(m))) {
                const g = ym(m, i.current);
                g !== void 0 && (t[p] = g), p === t.length - 1 && (this.finalKeyframe = m)
            }
        }
        if (this.resolveNoneKeyframes(), !xm.has(r) || t.length !== 2) return;
        const [s, a] = t, l = zf(s), u = zf(a), h = Tf(s), f = Tf(a);
        if (h !== f && Ui[r]) {
            this.needsMeasurement = !0;
            return
        }
        if (l !== u)
            if (Rf(l) && Rf(u))
                for (let p = 0; p < t.length; p++) {
                    const m = t[p];
                    typeof m == "string" && (t[p] = parseFloat(m))
                } else Ui[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {
            unresolvedKeyframes: t,
            name: i
        } = this, r = [];
        for (let s = 0; s < t.length; s++)(t[s] === null || _x(t[s])) && r.push(s);
        r.length && Px(t, r, i)
    }
    measureInitialState() {
        const {
            element: t,
            unresolvedKeyframes: i,
            name: r
        } = this;
        if (!t || !t.current) return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = Ui[r](t.measureViewportBox(), window.getComputedStyle(t.current)), i[0] = this.measuredOrigin;
        const s = i[i.length - 1];
        s !== void 0 && t.getValue(r, s).jump(s, !1)
    }
    measureEndState() {
        var u;
        const {
            element: t,
            name: i,
            unresolvedKeyframes: r
        } = this;
        if (!t || !t.current) return;
        const s = t.getValue(i);
        s && s.jump(this.measuredOrigin, !1);
        const a = r.length - 1,
            l = r[a];
        r[a] = Ui[i](t.measureViewportBox(), window.getComputedStyle(t.current)), l !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = l), (u = this.removedTransforms) != null && u.length && this.removedTransforms.forEach(([h, f]) => {
            t.getValue(h).set(f)
        }), this.resolveNoneKeyframes()
    }
}
const Xc = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"];

function km(n, t, i) {
    if (n == null) return [];
    if (n instanceof EventTarget) return [n];
    if (typeof n == "string") {
        let r = document;
        const s = (i == null ? void 0 : i[n]) ?? r.querySelectorAll(n);
        return s ? Array.from(s) : []
    }
    return Array.from(n).filter(r => r != null)
}
const Ju = (n, t) => t && typeof n == "number" ? t.transform(n) : n;

function Ea(n) {
    return Np(n) && "offsetHeight" in n && !("ownerSVGElement" in n)
}
const {
    schedule: Kc
} = Xp(queueMicrotask, !1), Jn = {
    x: !1,
    y: !1
};

function Lm() {
    return Jn.x || Jn.y
}

function Cx(n) {
    return n === "x" || n === "y" ? Jn[n] ? null : (Jn[n] = !0, () => {
        Jn[n] = !1
    }) : Jn.x || Jn.y ? null : (Jn.x = Jn.y = !0, () => {
        Jn.x = Jn.y = !1
    })
}

function Em(n, t) {
    const i = km(n),
        r = new AbortController,
        s = {
            passive: !0,
            ...t,
            signal: r.signal
        };
    return [i, s, () => r.abort()]
}

function Mx(n) {
    return !(n.pointerType === "touch" || Lm())
}

function kx(n, t, i = {}) {
    const [r, s, a] = Em(n, i);
    return r.forEach(l => {
        let u = !1,
            h = !1,
            f;
        const p = () => {
                l.removeEventListener("pointerleave", x)
            },
            m = T => {
                f && (f(T), f = void 0), p()
            },
            g = T => {
                u = !1, window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", g), h && (h = !1, m(T))
            },
            v = () => {
                u = !0, window.addEventListener("pointerup", g, s), window.addEventListener("pointercancel", g, s)
            },
            x = T => {
                if (T.pointerType !== "touch") {
                    if (u) {
                        h = !0;
                        return
                    }
                    m(T)
                }
            },
            y = T => {
                if (!Mx(T)) return;
                h = !1;
                const S = t(l, T);
                typeof S == "function" && (f = S, l.addEventListener("pointerleave", x, s))
            };
        l.addEventListener("pointerenter", y, s), l.addEventListener("pointerdown", v, s)
    }), a
}
const Am = (n, t) => t ? n === t ? !0 : Am(n, t.parentElement) : !1,
    Jc = n => n.pointerType === "mouse" ? typeof n.button != "number" || n.button <= 0 : n.isPrimary !== !1,
    Lx = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);

function Ex(n) {
    return Lx.has(n.tagName) || n.isContentEditable === !0
}
const Ax = new Set(["INPUT", "SELECT", "TEXTAREA"]);

function Rx(n) {
    return Ax.has(n.tagName) || n.isContentEditable === !0
}
const Aa = new WeakSet;

function Bf(n) {
    return t => {
        t.key === "Enter" && n(t)
    }
}

function ru(n, t) {
    n.dispatchEvent(new PointerEvent("pointer" + t, {
        isPrimary: !0,
        bubbles: !0
    }))
}
const Dx = (n, t) => {
    const i = n.currentTarget;
    if (!i) return;
    const r = Bf(() => {
        if (Aa.has(i)) return;
        ru(i, "down");
        const s = Bf(() => {
                ru(i, "up")
            }),
            a = () => ru(i, "cancel");
        i.addEventListener("keyup", s, t), i.addEventListener("blur", a, t)
    });
    i.addEventListener("keydown", r, t), i.addEventListener("blur", () => i.removeEventListener("keydown", r), t)
};

function Vf(n) {
    return Jc(n) && !Lm()
}
const Ff = new WeakSet;

function Ox(n, t, i = {}) {
    const [r, s, a] = Em(n, i), l = u => {
        const h = u.currentTarget;
        if (!Vf(u) || Ff.has(u)) return;
        Aa.add(h), i.stopPropagation && Ff.add(u);
        const f = t(h, u),
            p = { ...s,
                capture: !0
            },
            m = (x, y) => {
                window.removeEventListener("pointerup", g, p), window.removeEventListener("pointercancel", v, p), Aa.has(h) && Aa.delete(h), Vf(x) && typeof f == "function" && f(x, {
                    success: y
                })
            },
            g = x => {
                m(x, h === window || h === document || i.useGlobalTarget || Am(h, x.target))
            },
            v = x => {
                m(x, !1)
            };
        window.addEventListener("pointerup", g, p), window.addEventListener("pointercancel", v, p)
    };
    return r.forEach(u => {
        (i.useGlobalTarget ? window : u).addEventListener("pointerdown", l, s), Ea(u) && (u.addEventListener("focus", f => Dx(f, s)), !Ex(u) && !u.hasAttribute("tabindex") && (u.tabIndex = 0))
    }), a
}

function Qc(n) {
    return Np(n) && "ownerSVGElement" in n
}
const Ra = new WeakMap;
let Zi;
const Rm = (n, t, i) => (r, s) => s && s[0] ? s[0][n + "Size"] : Qc(r) && "getBBox" in r ? r.getBBox()[t] : r[i],
    Ix = Rm("inline", "width", "offsetWidth"),
    Nx = Rm("block", "height", "offsetHeight");

function zx({
    target: n,
    borderBoxSize: t
}) {
    var i;
    (i = Ra.get(n)) == null || i.forEach(r => {
        r(n, {
            get width() {
                return Ix(n, t)
            },
            get height() {
                return Nx(n, t)
            }
        })
    })
}

function jx(n) {
    n.forEach(zx)
}

function Bx() {
    typeof ResizeObserver > "u" || (Zi = new ResizeObserver(jx))
}

function Vx(n, t) {
    Zi || Bx();
    const i = km(n);
    return i.forEach(r => {
        let s = Ra.get(r);
        s || (s = new Set, Ra.set(r, s)), s.add(t), Zi == null || Zi.observe(r)
    }), () => {
        i.forEach(r => {
            const s = Ra.get(r);
            s == null || s.delete(t), s != null && s.size || Zi == null || Zi.unobserve(r)
        })
    }
}
const Da = new Set;
let as;

function Fx() {
    as = () => {
        const n = {
            get width() {
                return window.innerWidth
            },
            get height() {
                return window.innerHeight
            }
        };
        Da.forEach(t => t(n))
    }, window.addEventListener("resize", as)
}

function Zx(n) {
    return Da.add(n), as || Fx(), () => {
        Da.delete(n), !Da.size && typeof as == "function" && (window.removeEventListener("resize", as), as = void 0)
    }
}

function Zf(n, t) {
    return typeof n == "function" ? Zx(n) : Vx(n, t)
}

function Wx(n) {
    return Qc(n) && n.tagName === "svg"
}
const Ux = [...Sm, he, Qn],
    Hx = n => Ux.find(Pm(n)),
    Wf = () => ({
        translate: 0,
        scale: 1,
        origin: 0,
        originPoint: 0
    }),
    ls = () => ({
        x: Wf(),
        y: Wf()
    }),
    Uf = () => ({
        min: 0,
        max: 0
    }),
    xe = () => ({
        x: Uf(),
        y: Uf()
    }),
    Gx = new WeakMap;

function yl(n) {
    return n !== null && typeof n == "object" && typeof n.start == "function"
}

function So(n) {
    return typeof n == "string" || Array.isArray(n)
}
const th = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
    eh = ["initial", ...th];

function xl(n) {
    return yl(n.animate) || eh.some(t => So(n[t]))
}

function Dm(n) {
    return !!(xl(n) || n.variants)
}

function $x(n, t, i) {
    for (const r in t) {
        const s = t[r],
            a = i[r];
        if (Re(s)) n.addValue(r, s);
        else if (Re(a)) n.addValue(r, ys(s, {
            owner: n
        }));
        else if (a !== s)
            if (n.hasValue(r)) {
                const l = n.getValue(r);
                l.liveStyle === !0 ? l.jump(s) : l.hasAnimated || l.set(s)
            } else {
                const l = n.getStaticValue(r);
                n.addValue(r, ys(l !== void 0 ? l : s, {
                    owner: n
                }))
            }
    }
    for (const r in i) t[r] === void 0 && n.removeValue(r);
    return t
}
const Ja = {
        current: null
    },
    nh = {
        current: !1
    },
    Yx = typeof window < "u";

function Om() {
    if (nh.current = !0, !!Yx)
        if (window.matchMedia) {
            const n = window.matchMedia("(prefers-reduced-motion)"),
                t = () => Ja.current = n.matches;
            n.addEventListener("change", t), t()
        } else Ja.current = !1
}
const Hf = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let Qa = {};

function Im(n) {
    Qa = n
}

function qx() {
    return Qa
}
class Xx {
    scrapeMotionValuesFromProps(t, i, r) {
        return {}
    }
    constructor({
        parent: t,
        props: i,
        presenceContext: r,
        reducedMotionConfig: s,
        skipAnimations: a,
        blockInitialAnimation: l,
        visualState: u
    }, h = {}) {
        this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = new Map, this.KeyframeResolver = Uc, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
            this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }, this.renderScheduledAt = 0, this.scheduleRender = () => {
            const v = Ke.now();
            this.renderScheduledAt < v && (this.renderScheduledAt = v, Nt.render(this.render, !1, !0))
        };
        const {
            latestValues: f,
            renderState: p
        } = u;
        this.latestValues = f, this.baseTarget = { ...f
        }, this.initialValues = i.initial ? { ...f
        } : {}, this.renderState = p, this.parent = t, this.props = i, this.presenceContext = r, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = s, this.skipAnimationsConfig = a, this.options = h, this.blockInitialAnimation = !!l, this.isControllingVariants = xl(i), this.isVariantNode = Dm(i), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
        const {
            willChange: m,
            ...g
        } = this.scrapeMotionValuesFromProps(i, {}, this);
        for (const v in g) {
            const x = g[v];
            f[v] !== void 0 && Re(x) && x.set(f[v])
        }
    }
    mount(t) {
        var i, r;
        if (this.hasBeenMounted)
            for (const s in this.initialValues)(i = this.values.get(s)) == null || i.jump(this.initialValues[s]), this.latestValues[s] = this.initialValues[s];
        this.current = t, Gx.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((s, a) => this.bindToMotionValue(a, s)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (nh.current || Om(), this.shouldReduceMotion = Ja.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, (r = this.parent) == null || r.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0
    }
    unmount() {
        var t;
        this.projection && this.projection.unmount(), er(this.notifyUpdate), er(this.render), this.valueSubscriptions.forEach(i => i()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), (t = this.parent) == null || t.removeChild(this);
        for (const i in this.events) this.events[i].clear();
        for (const i in this.features) {
            const r = this.features[i];
            r && (r.unmount(), r.isMounted = !1)
        }
        this.current = null
    }
    addChild(t) {
        this.children.add(t), this.enteringChildren ??(this.enteringChildren = new Set), this.enteringChildren.add(t)
    }
    removeChild(t) {
        this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t)
    }
    bindToMotionValue(t, i) {
        if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(), i.accelerate && gm.has(t) && this.current instanceof HTMLElement) {
            const {
                factory: l,
                keyframes: u,
                times: h,
                ease: f,
                duration: p
            } = i.accelerate, m = new mm({
                element: this.current,
                name: t,
                keyframes: u,
                times: h,
                ease: f,
                duration: Tn(p)
            }), g = l(m);
            this.valueSubscriptions.set(t, () => {
                g(), m.cancel()
            });
            return
        }
        const r = Es.has(t);
        r && this.onBindTransform && this.onBindTransform();
        const s = i.on("change", l => {
            this.latestValues[t] = l, this.props.onUpdate && Nt.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender()
        });
        let a;
        typeof window < "u" && window.MotionCheckAppearSync && (a = window.MotionCheckAppearSync(this, t, i)), this.valueSubscriptions.set(t, () => {
            s(), a && a()
        })
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in Qa) {
            const i = Qa[t];
            if (!i) continue;
            const {
                isEnabled: r,
                Feature: s
            } = i;
            if (!this.features[t] && s && r(this.props) && (this.features[t] = new s(this)), this.features[t]) {
                const a = this.features[t];
                a.isMounted ? a.update() : (a.mount(), a.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : xe()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, i) {
        this.latestValues[t] = i
    }
    update(t, i) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = i;
        for (let r = 0; r < Hf.length; r++) {
            const s = Hf[r];
            this.propEventSubscriptions[s] && (this.propEventSubscriptions[s](), delete this.propEventSubscriptions[s]);
            const a = "on" + s,
                l = t[a];
            l && (this.propEventSubscriptions[s] = this.on(s, l))
        }
        this.prevMotionValues = $x(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const i = this.getClosestVariantNode();
        if (i) return i.variantChildren && i.variantChildren.add(t), () => i.variantChildren.delete(t)
    }
    addValue(t, i) {
        const r = this.values.get(t);
        i !== r && (r && this.removeValue(t), this.bindToMotionValue(t, i), this.values.set(t, i), this.latestValues[t] = i.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const i = this.valueSubscriptions.get(t);
        i && (i(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, i) {
        if (this.props.values && this.props.values[t]) return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && i !== void 0 && (r = ys(i === null ? void 0 : i, {
            owner: this
        }), this.addValue(t, r)), r
    }
    readValue(t, i) {
        let r = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
        return r != null && (typeof r == "string" && (Ip(r) || zp(r)) ? r = parseFloat(r) : !Hx(r) && Qn.test(i) && (r = Mm(t, i)), this.setBaseTarget(t, Re(r) ? r.get() : r)), Re(r) ? r.get() : r
    }
    setBaseTarget(t, i) {
        this.baseTarget[t] = i
    }
    getBaseTarget(t) {
        var a;
        const {
            initial: i
        } = this.props;
        let r;
        if (typeof i == "string" || typeof i == "object") {
            const l = Yc(this.props, i, (a = this.presenceContext) == null ? void 0 : a.custom);
            l && (r = l[t])
        }
        if (i && r !== void 0) return r;
        const s = this.getBaseTargetFromProps(this.props, t);
        return s !== void 0 && !Re(s) ? s : this.initialValues[t] !== void 0 && r === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, i) {
        return this.events[t] || (this.events[t] = new Ic), this.events[t].add(i)
    }
    notify(t, ...i) {
        this.events[t] && this.events[t].notify(...i)
    }
    scheduleRenderMicrotask() {
        Kc.render(this.render)
    }
}
class Nm extends Xx {
    constructor() {
        super(...arguments), this.KeyframeResolver = Sx
    }
    sortInstanceNodePosition(t, i) {
        return t.compareDocumentPosition(i) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, i) {
        const r = t.style;
        return r ? r[i] : void 0
    }
    removeValueFromRenderState(t, {
        vars: i,
        style: r
    }) {
        delete i[t], delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(), delete this.childSubscription);
        const {
            children: t
        } = this.props;
        Re(t) && (this.childSubscription = t.on("change", i => {
            this.current && (this.current.textContent = `${i}`)
        }))
    }
}
class or {
    constructor(t) {
        this.isMounted = !1, this.node = t
    }
    update() {}
}

function zm({
    top: n,
    left: t,
    right: i,
    bottom: r
}) {
    return {
        x: {
            min: t,
            max: i
        },
        y: {
            min: n,
            max: r
        }
    }
}

function Kx({
    x: n,
    y: t
}) {
    return {
        top: t.min,
        right: n.max,
        bottom: t.max,
        left: n.min
    }
}

function Jx(n, t) {
    if (!t) return n;
    const i = t({
            x: n.left,
            y: n.top
        }),
        r = t({
            x: n.right,
            y: n.bottom
        });
    return {
        top: i.y,
        left: i.x,
        bottom: r.y,
        right: r.x
    }
}

function su(n) {
    return n === void 0 || n === 1
}

function Qu({
    scale: n,
    scaleX: t,
    scaleY: i
}) {
    return !su(n) || !su(t) || !su(i)
}

function wr(n) {
    return Qu(n) || jm(n) || n.z || n.rotate || n.rotateX || n.rotateY || n.skewX || n.skewY
}

function jm(n) {
    return Gf(n.x) || Gf(n.y)
}

function Gf(n) {
    return n && n !== "0%"
}

function tl(n, t, i) {
    const r = n - i,
        s = t * r;
    return i + s
}

function $f(n, t, i, r, s) {
    return s !== void 0 && (n = tl(n, s, r)), tl(n, i, r) + t
}

function tc(n, t = 0, i = 1, r, s) {
    n.min = $f(n.min, t, i, r, s), n.max = $f(n.max, t, i, r, s)
}

function Bm(n, {
    x: t,
    y: i
}) {
    tc(n.x, t.translate, t.scale, t.originPoint), tc(n.y, i.translate, i.scale, i.originPoint)
}
const Yf = .999999999999,
    qf = 1.0000000000001;

function Qx(n, t, i, r = !1) {
    var u;
    const s = i.length;
    if (!s) return;
    t.x = t.y = 1;
    let a, l;
    for (let h = 0; h < s; h++) {
        a = i[h], l = a.projectionDelta;
        const {
            visualElement: f
        } = a.options;
        f && f.props.style && f.props.style.display === "contents" || (r && a.options.layoutScroll && a.scroll && a !== a.root && (li(n.x, -a.scroll.offset.x), li(n.y, -a.scroll.offset.y)), l && (t.x *= l.x.scale, t.y *= l.y.scale, Bm(n, l)), r && wr(a.latestValues) && Oa(n, a.latestValues, (u = a.layout) == null ? void 0 : u.layoutBox))
    }
    t.x < qf && t.x > Yf && (t.x = 1), t.y < qf && t.y > Yf && (t.y = 1)
}

function li(n, t) {
    n.min += t, n.max += t
}

function Xf(n, t, i, r, s = .5) {
    const a = It(n.min, n.max, s);
    tc(n, t, i, a, r)
}

function Kf(n, t) {
    return typeof n == "string" ? parseFloat(n) / 100 * (t.max - t.min) : n
}

function Oa(n, t, i) {
    const r = i ?? n;
    Xf(n.x, Kf(t.x, r.x), t.scaleX, t.scale, t.originX), Xf(n.y, Kf(t.y, r.y), t.scaleY, t.scale, t.originY)
}

function Vm(n, t) {
    return zm(Jx(n.getBoundingClientRect(), t))
}

function tw(n, t, i) {
    const r = Vm(n, i),
        {
            scroll: s
        } = t;
    return s && (li(r.x, s.offset.x), li(r.y, s.offset.y)), r
}
const ew = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective"
    },
    nw = Ls.length;

function iw(n, t, i) {
    let r = "",
        s = !0;
    for (let l = 0; l < nw; l++) {
        const u = Ls[l],
            h = n[u];
        if (h === void 0) continue;
        let f = !0;
        if (typeof h == "number") f = h === (u.startsWith("scale") ? 1 : 0);
        else {
            const p = parseFloat(h);
            f = u.startsWith("scale") ? p === 1 : p === 0
        }
        if (!f || i) {
            const p = Ju(h, Ka[u]);
            if (!f) {
                s = !1;
                const m = ew[u] || u;
                r += `${m}(${p}) `
            }
            i && (t[u] = p)
        }
    }
    const a = n.pathRotation;
    return a && (s = !1, r += `rotate(${Ju(a,Ka.pathRotation)}) `), r = r.trim(), i ? r = i(t, s ? "" : r) : s && (r = "none"), r
}

function ih(n, t, i) {
    const {
        style: r,
        vars: s,
        transformOrigin: a
    } = n;
    let l = !1,
        u = !1;
    for (const h in t) {
        const f = t[h];
        if (Es.has(h)) {
            l = !0;
            continue
        } else if (Jp(h)) {
            s[h] = f;
            continue
        } else {
            const p = Ju(f, Ka[h]);
            h.startsWith("origin") ?(u = !0, a[h] = p) : r[h] = p
        }
    }
    if (t.transform || (l || i ? r.transform = iw(t, n.transform, i) : r.transform && (r.transform = "none")), u) {
        const {
            originX: h = "50%",
            originY: f = "50%",
            originZ: p = 0
        } = a;
        r.transformOrigin = `${h} ${f} ${p}`
    }
}

function Fm(n, {
    style: t,
    vars: i
}, r, s) {
    const a = n.style;
    let l;
    for (l in t) a[l] = t[l];
    s == null || s.applyProjectionStyles(a, r);
    for (l in i) a.setProperty(l, i[l])
}

function Jf(n, t) {
    return t.max === t.min ? 0 : n / (t.max - t.min) * 100
}
const Hs = {
        correct: (n, t) => {
            if (!t.target) return n;
            if (typeof n == "string")
                if (J.test(n)) n = parseFloat(n);
                else return n;
            const i = Jf(n, t.target.x),
                r = Jf(n, t.target.y);
            return `${i}% ${r}%`
        }
    },
    rw = {
        correct: (n, {
            treeScale: t,
            projectionDelta: i
        }) => {
            const r = n,
                s = Qn.parse(n);
            if (s.length > 5) return r;
            const a = Qn.createTransformer(n),
                l = typeof s[0] != "number" ? 1 : 0,
                u = i.x.scale * t.x,
                h = i.y.scale * t.y;
            s[0 + l] /= u, s[1 + l] /= h;
            const f = It(u, h, .5);
            return typeof s[2 + l] == "number" && (s[2 + l] /= f), typeof s[3 + l] == "number" && (s[3 + l] /= f), a(s)
        }
    },
    ec = {
        borderRadius: { ...Hs,
            applyTo: [...Xc]
        },
        borderTopLeftRadius: Hs,
        borderTopRightRadius: Hs,
        borderBottomLeftRadius: Hs,
        borderBottomRightRadius: Hs,
        boxShadow: rw
    };

function Zm(n, {
    layout: t,
    layoutId: i
}) {
    return Es.has(n) || n.startsWith("origin") || (t || i !== void 0) && (!!ec[n] || n === "opacity")
}

function rh(n, t, i) {
    var l;
    const r = n.style,
        s = t == null ? void 0 : t.style,
        a = {};
    if (!r) return a;
    for (const u in r)(Re(r[u]) || s && Re(s[u]) || Zm(u, n) || ((l = i == null ? void 0 : i.getValue(u)) == null ? void 0 : l.liveStyle) !== void 0) && (a[u] = r[u]);
    return a
}

function sw(n) {
    return window.getComputedStyle(n)
}
class ow extends Nm {
    constructor() {
        super(...arguments), this.type = "html", this.renderInstance = Fm
    }
    mount(t) {
        gl(!!t.style), super.mount(t)
    }
    readValueFromInstance(t, i) {
        var r;
        if (Es.has(i)) return (r = this.projection) != null && r.isProjecting ? Fu(i) : M0(t, i); {
            const s = sw(t),
                a = (Jp(i) ? s.getPropertyValue(i) : s[i]) || 0;
            return typeof a == "string" ? a.trim() : a
        }
    }
    measureInstanceViewportBox(t, {
        transformPagePoint: i
    }) {
        return Vm(t, i)
    }
    build(t, i, r) {
        ih(t, i, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, i, r) {
        return rh(t, i, r)
    }
}
const aw = {
        offset: "stroke-dashoffset",
        array: "stroke-dasharray"
    },
    lw = {
        offset: "strokeDashoffset",
        array: "strokeDasharray"
    };

function uw(n, t, i = 1, r = 0, s = !0) {
    n.pathLength = 1;
    const a = s ? aw : lw;
    n[a.offset] = `${-r}`, n[a.array] = `${t} ${i}`
}
const cw = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];

function Wm(n, {
    attrX: t,
    attrY: i,
    attrScale: r,
    pathLength: s,
    pathSpacing: a = 1,
    pathOffset: l = 0,
    ...u
}, h, f, p) {
    if (ih(n, u, f), h) {
        n.style.viewBox && (n.attrs.viewBox = n.style.viewBox);
        return
    }
    n.attrs = n.style, n.style = {};
    const {
        attrs: m,
        style: g
    } = n;
    m.transform && (g.transform = m.transform, delete m.transform), (g.transform || m.transformOrigin) && (g.transformOrigin = m.transformOrigin ?? "50% 50%", delete m.transformOrigin), g.transform && (g.transformBox = (p == null ? void 0 : p.transformBox) ?? "fill-box", delete m.transformBox);
    for (const v of cw) m[v] !== void 0 && (g[v] = m[v], delete m[v]);
    t !== void 0 && (m.x = t), i !== void 0 && (m.y = i), r !== void 0 && (m.scale = r), s !== void 0 && uw(m, s, a, l, !1)
}
const Um = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]),
    Hm = n => typeof n == "string" && n.toLowerCase() === "svg";

function hw(n, t, i, r) {
    Fm(n, t, void 0, r);
    for (const s in t.attrs) n.setAttribute(Um.has(s) ? s : qc(s), t.attrs[s])
}

function Gm(n, t, i) {
    const r = rh(n, t, i);
    for (const s in n)
        if (Re(n[s]) || Re(t[s])) {
            const a = Ls.indexOf(s) !== -1 ? "attr" + s.charAt(0).toUpperCase() + s.substring(1) : s;
            r[a] = n[s]
        }
    return r
}
class fw extends Nm {
    constructor() {
        super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = xe
    }
    getBaseTargetFromProps(t, i) {
        return t[i]
    }
    readValueFromInstance(t, i) {
        if (Es.has(i)) {
            const r = Cm(i);
            return r && r.default || 0
        }
        return i = Um.has(i) ? i : qc(i), t.getAttribute(i)
    }
    scrapeMotionValuesFromProps(t, i, r) {
        return Gm(t, i, r)
    }
    build(t, i, r) {
        Wm(t, i, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(t, i, r, s) {
        hw(t, i, r, s)
    }
    mount(t) {
        this.isSVGTag = Hm(t.tagName), super.mount(t)
    }
}
const dw = eh.length;

function $m(n) {
    if (!n) return;
    if (!n.isControllingVariants) {
        const i = n.parent ? $m(n.parent) || {} : {};
        return n.props.initial !== void 0 && (i.initial = n.props.initial), i
    }
    const t = {};
    for (let i = 0; i < dw; i++) {
        const r = eh[i],
            s = n.props[r];
        (So(s) || s === !1) && (t[r] = s)
    }
    return t
}

function Ym(n, t) {
    if (!Array.isArray(t)) return !1;
    const i = t.length;
    if (i !== n.length) return !1;
    for (let r = 0; r < i; r++)
        if (t[r] !== n[r]) return !1;
    return !0
}
const pw = [...th].reverse(),
    mw = th.length;

function _w(n) {
    return t => Promise.all(t.map(({
        animation: i,
        options: r
    }) => px(n, i, r)))
}

function gw(n) {
    let t = _w(n),
        i = Qf(),
        r = !0,
        s = !1;
    const a = f => (p, m) => {
        var v;
        const g = Ar(n, m, f === "exit" ?(v = n.presenceContext) == null ? void 0 : v.custom : void 0);
        if (g) {
            const {
                transition: x,
                transitionEnd: y,
                ...T
            } = g;
            p = { ...p,
                ...T,
                ...y
            }
        }
        return p
    };

    function l(f) {
        t = f(n)
    }

    function u(f) {
        const {
            props: p
        } = n, m = $m(n.parent) || {}, g = [], v = new Set;
        let x = {},
            y = 1 / 0;
        for (let S = 0; S < mw; S++) {
            const M = pw[S],
                C = i[M],
                P = p[M] !== void 0 ? p[M] : m[M],
                R = So(P),
                N = M === f ? C.isActive : null;
            N === !1 && (y = S);
            let D = P === m[M] && P !== p[M] && R;
            if (D && (r || s) && n.manuallyAnimateOnMount && (D = !1), C.protectedKeys = { ...x
                }, !C.isActive && N === null || !P && !C.prevProp || yl(P) || typeof P == "boolean") continue;
            if (M === "exit" && C.isActive && N !== !0) {
                C.prevResolvedValues && (x = { ...x,
                    ...C.prevResolvedValues
                });
                continue
            }
            const O = vw(C.prevProp, P);
            let z = O || M === f && C.isActive && !D && R || S > y && R,
                j = !1;
            const Z = Array.isArray(P) ? P : [P];
            let F = Z.reduce(a(M), {});
            N === !1 && (F = {});
            const {
                prevResolvedValues: K = {}
            } = C, Y = { ...K,
                ...F
            }, nt = U => {
                z = !0, v.has(U) && (j = !0, v.delete(U)), C.needsAnimating[U] = !0;
                const dt = n.getValue(U);
                dt && (dt.liveStyle = !1)
            };
            for (const U in Y) {
                const dt = F[U],
                    E = K[U];
                if (x.hasOwnProperty(U)) continue;
                let tt = !1;
                $u(dt) && $u(E) ? tt = !Ym(dt, E) || O : tt = dt !== E, tt ? dt != null ? nt(U) : v.add(U) : dt !== void 0 && v.has(U) ? nt(U) : C.protectedKeys[U] = !0
            }
            C.prevProp = P, C.prevResolvedValues = F, C.isActive && (x = { ...x,
                ...F
            }), (r || s) && n.blockInitialAnimation && (z = !1);
            const H = D && O;
            z && (!H || j) && g.push(...Z.map(U => {
                const dt = {
                    type: M
                };
                if (typeof U == "string" && (r || s) && !H && n.manuallyAnimateOnMount && n.parent) {
                    const {
                        parent: E
                    } = n, tt = Ar(E, U);
                    if (E.enteringChildren && tt) {
                        const {
                            delayChildren: Ct
                        } = tt.transition || {};
                        dt.delay = vm(E.enteringChildren, n, Ct)
                    }
                }
                return {
                    animation: U,
                    options: dt
                }
            }))
        }
        if (v.size) {
            const S = {};
            if (typeof p.initial != "boolean") {
                const M = Ar(n, Array.isArray(p.initial) ? p.initial[0] : p.initial);
                M && M.transition && (S.transition = M.transition)
            }
            v.forEach(M => {
                const C = n.getBaseTarget(M),
                    P = n.getValue(M);
                P && (P.liveStyle = !0), S[M] = C ?? null
            }), g.push({
                animation: S
            })
        }
        let T = !!g.length;
        return r && (p.initial === !1 || p.initial === p.animate) && !n.manuallyAnimateOnMount && (T = !1), r = !1, s = !1, T ? t(g) : Promise.resolve()
    }

    function h(f, p) {
        var g;
        if (i[f].isActive === p) return Promise.resolve();
        (g = n.variantChildren) == null || g.forEach(v => {
            var x;
            return (x = v.animationState) == null ? void 0 : x.setActive(f, p)
        }), i[f].isActive = p;
        const m = u(f);
        for (const v in i) i[v].protectedKeys = {};
        return m
    }
    return {
        animateChanges: u,
        setActive: h,
        setAnimateFunction: l,
        getState: () => i,
        reset: () => {
            i = Qf(), s = !0
        }
    }
}

function vw(n, t) {
    return typeof t == "string" ? t !== n : Array.isArray(t) ? !Ym(t, n) : !1
}

function gr(n = !1) {
    return {
        isActive: n,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}

function Qf() {
    return {
        animate: gr(!0),
        whileInView: gr(),
        whileHover: gr(),
        whileTap: gr(),
        whileDrag: gr(),
        whileFocus: gr(),
        exit: gr()
    }
}

function nc(n, t) {
    n.min = t.min, n.max = t.max
}

function Xn(n, t) {
    nc(n.x, t.x), nc(n.y, t.y)
}

function td(n, t) {
    n.translate = t.translate, n.scale = t.scale, n.originPoint = t.originPoint, n.origin = t.origin
}
const qm = 1e-4,
    yw = 1 - qm,
    xw = 1 + qm,
    Xm = .01,
    ww = 0 - Xm,
    bw = 0 + Xm;

function Je(n) {
    return n.max - n.min
}

function Tw(n, t, i) {
    return Math.abs(n - t) <= i
}

function ed(n, t, i, r = .5) {
    n.origin = r, n.originPoint = It(t.min, t.max, n.origin), n.scale = Je(i) / Je(t), n.translate = It(i.min, i.max, n.origin) - n.originPoint, (n.scale >= yw && n.scale <= xw || isNaN(n.scale)) && (n.scale = 1), (n.translate >= ww && n.translate <= bw || isNaN(n.translate)) && (n.translate = 0)
}

function ao(n, t, i, r) {
    ed(n.x, t.x, i.x, r ? r.originX : void 0), ed(n.y, t.y, i.y, r ? r.originY : void 0)
}

function nd(n, t, i, r = 0) {
    const s = r ? It(i.min, i.max, r) : i.min;
    n.min = s + t.min, n.max = n.min + Je(t)
}

function Pw(n, t, i, r) {
    nd(n.x, t.x, i.x, r == null ? void 0 : r.x), nd(n.y, t.y, i.y, r == null ? void 0 : r.y)
}

function id(n, t, i, r = 0) {
    const s = r ? It(i.min, i.max, r) : i.min;
    n.min = t.min - s, n.max = n.min + Je(t)
}

function el(n, t, i, r) {
    id(n.x, t.x, i.x, r == null ? void 0 : r.x), id(n.y, t.y, i.y, r == null ? void 0 : r.y)
}

function rd(n, t, i, r, s) {
    return n -= t, n = tl(n, 1 / i, r), s !== void 0 && (n = tl(n, 1 / s, r)), n
}

function Sw(n, t = 0, i = 1, r = .5, s, a = n, l = n) {
    if (fi.test(t) && (t = parseFloat(t), t = It(l.min, l.max, t / 100) - l.min), typeof t != "number") return;
    let u = It(a.min, a.max, r);
    n === a && (u -= t), n.min = rd(n.min, t, i, u, s), n.max = rd(n.max, t, i, u, s)
}

function sd(n, t, [i, r, s], a, l) {
    Sw(n, t[i], t[r], t[s], t.scale, a, l)
}
const Cw = ["x", "scaleX", "originX"],
    Mw = ["y", "scaleY", "originY"];

function od(n, t, i, r) {
    sd(n.x, t, Cw, i ? i.x : void 0, r ? r.x : void 0), sd(n.y, t, Mw, i ? i.y : void 0, r ? r.y : void 0)
}

function ad(n) {
    return n.translate === 0 && n.scale === 1
}

function Km(n) {
    return ad(n.x) && ad(n.y)
}

function ld(n, t) {
    return n.min === t.min && n.max === t.max
}

function kw(n, t) {
    return ld(n.x, t.x) && ld(n.y, t.y)
}

function ud(n, t) {
    return Math.round(n.min) === Math.round(t.min) && Math.round(n.max) === Math.round(t.max)
}

function Jm(n, t) {
    return ud(n.x, t.x) && ud(n.y, t.y)
}

function cd(n) {
    return Je(n.x) / Je(n.y)
}

function hd(n, t) {
    return n.translate === t.translate && n.scale === t.scale && n.originPoint === t.originPoint
}

function si(n) {
    return [n("x"), n("y")]
}

function Lw(n, t, i) {
    let r = "";
    const s = n.x.translate / t.x,
        a = n.y.translate / t.y,
        l = (i == null ? void 0 : i.z) || 0;
    if ((s || a || l) && (r = `translate3d(${s}px, ${a}px, ${l}px) `), (t.x !== 1 || t.y !== 1) && (r += `scale(${1/t.x}, ${1/t.y}) `), i) {
        const {
            transformPerspective: f,
            rotate: p,
            pathRotation: m,
            rotateX: g,
            rotateY: v,
            skewX: x,
            skewY: y
        } = i;
        f && (r = `perspective(${f}px) ${r}`), p && (r += `rotate(${p}deg) `), m && (r += `rotate(${m}deg) `), g && (r += `rotateX(${g}deg) `), v && (r += `rotateY(${v}deg) `), x && (r += `skewX(${x}deg) `), y && (r += `skewY(${y}deg) `)
    }
    const u = n.x.scale * t.x,
        h = n.y.scale * t.y;
    return (u !== 1 || h !== 1) && (r += `scale(${u}, ${h})`), r || "none"
}
const Ew = Xc.length,
    fd = n => typeof n == "string" ? parseFloat(n) : n,
    dd = n => typeof n == "number" || J.test(n);

function Aw(n, t, i, r, s, a) {
    s ?(n.opacity = It(0, i.opacity ?? 1, Rw(r)), n.opacityExit = It(t.opacity ?? 1, 0, Dw(r))) : a && (n.opacity = It(t.opacity ?? 1, i.opacity ?? 1, r));
    for (let l = 0; l < Ew; l++) {
        const u = Xc[l];
        let h = pd(t, u),
            f = pd(i, u);
        if (h === void 0 && f === void 0) continue;
        h || (h = 0), f || (f = 0), h === 0 || f === 0 || dd(h) === dd(f) ?(n[u] = Math.max(It(fd(h), fd(f), r), 0), (fi.test(f) || fi.test(h)) && (n[u] += "%")) : n[u] = f
    }(t.rotate || i.rotate) && (n.rotate = It(t.rotate || 0, i.rotate || 0, r))
}

function pd(n, t) {
    return n[t] !== void 0 ? n[t] : n.borderRadius
}
const Rw = Qm(0, .5, Gp),
    Dw = Qm(.5, .95, Zn);

function Qm(n, t, i) {
    return r => r < n ? 0 : r > t ? 1 : i(To(n, t, r))
}

function Ow(n, t, i) {
    const r = Re(n) ? n : ys(n);
    return r.start($c("", r, t, i)), r.animation
}

function Co(n, t, i, r = {
    passive: !0
}) {
    return n.addEventListener(t, i, r), () => n.removeEventListener(t, i, r)
}
const Iw = (n, t) => n.depth - t.depth;
class Nw {
    constructor() {
        this.children = [], this.isDirty = !1
    }
    add(t) {
        Oc(this.children, t), this.isDirty = !0
    }
    remove(t) {
        Ga(this.children, t), this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(Iw), this.isDirty = !1, this.children.forEach(t)
    }
}

function zw(n, t) {
    const i = Ke.now(),
        r = ({
            timestamp: s
        }) => {
            const a = s - i;
            a >= t && (er(r), n(a - t))
        };
    return Nt.setup(r, !0), () => er(r)
}

function Ia(n) {
    return Re(n) ? n.get() : n
}
class jw {
    constructor() {
        this.members = []
    }
    add(t) {
        Oc(this.members, t);
        for (let i = this.members.length - 1; i >= 0; i--) {
            const r = this.members[i];
            if (r === t || r === this.lead || r === this.prevLead) continue;
            const s = r.instance;
            (!s || s.isConnected === !1) && !r.snapshot && (Ga(this.members, r), r.unmount())
        }
        t.scheduleRender()
    }
    remove(t) {
        if (Ga(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
            const i = this.members[this.members.length - 1];
            i && this.promote(i)
        }
    }
    relegate(t) {
        var i;
        for (let r = this.members.indexOf(t) - 1; r >= 0; r--) {
            const s = this.members[r];
            if (s.isPresent !== !1 && ((i = s.instance) == null ? void 0 : i.isConnected) !== !1) return this.promote(s), !0
        }
        return !1
    }
    promote(t, i) {
        var s;
        const r = this.lead;
        if (t !== r && (this.prevLead = r, this.lead = t, t.show(), r)) {
            r.updateSnapshot(), t.scheduleRender();
            const {
                layoutDependency: a
            } = r.options, {
                layoutDependency: l
            } = t.options;
            (a === void 0 || a !== l) && (t.resumeFrom = r, i && (r.preserveOpacity = !0), r.snapshot && (t.snapshot = r.snapshot, t.snapshot.latestValues = r.animationValues || r.latestValues), (s = t.root) != null && s.isUpdating && (t.isLayoutDirty = !0)), t.options.crossfade === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            var i, r, s, a, l;
            (r = (i = t.options).onExitComplete) == null || r.call(i), (l = (s = t.resumingFrom) == null ? void 0 : (a = s.options).onExitComplete) == null || l.call(a)
        })
    }
    scheduleRender() {
        this.members.forEach(t => t.instance && t.scheduleRender(!1))
    }
    removeLeadSnapshot() {
        var t;
        (t = this.lead) != null && t.snapshot && (this.lead.snapshot = void 0)
    }
}
const Na = {
        hasAnimatedSinceResize: !0,
        hasEverUpdated: !1
    },
    ou = ["", "X", "Y", "Z"],
    Bw = 1e3;
let Vw = 0;

function au(n, t, i, r) {
    const {
        latestValues: s
    } = t;
    s[n] && (i[n] = s[n], t.setStaticValue(n, 0), r && (r[n] = 0))
}

function t_(n) {
    if (n.hasCheckedOptimisedAppear = !0, n.root === n) return;
    const {
        visualElement: t
    } = n.options;
    if (!t) return;
    const i = bm(t);
    if (window.MotionHasOptimisedAnimation(i, "transform")) {
        const {
            layout: s,
            layoutId: a
        } = n.options;
        window.MotionCancelOptimisedAnimation(i, "transform", Nt, !(s || a))
    }
    const {
        parent: r
    } = n;
    r && !r.hasCheckedOptimisedAppear && t_(r)
}

function e_({
    attachResizeListener: n,
    defaultParent: t,
    measureScroll: i,
    checkIsScrollRoot: r,
    resetTransform: s
}) {
    return class {
        constructor(l = {}, u = t == null ? void 0 : t()) {
            this.id = Vw++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
                x: 1,
                y: 1
            }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
            }, this.updateProjection = () => {
                this.projectionUpdateScheduled = !1, this.nodes.forEach(Ww), this.nodes.forEach(qw), this.nodes.forEach(Xw), this.nodes.forEach(Uw)
            }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = l, this.root = u ? u.root || u : this, this.path = u ?[...u.path, u] : [], this.parent = u, this.depth = u ? u.depth + 1 : 0;
            for (let h = 0; h < this.path.length; h++) this.path[h].shouldResetTransform = !0;
            this.root === this && (this.nodes = new Nw)
        }
        addEventListener(l, u) {
            return this.eventHandlers.has(l) || this.eventHandlers.set(l, new Ic), this.eventHandlers.get(l).add(u)
        }
        notifyListeners(l, ...u) {
            const h = this.eventHandlers.get(l);
            h && h.notify(...u)
        }
        hasListeners(l) {
            return this.eventHandlers.has(l)
        }
        mount(l) {
            if (this.instance) return;
            this.isSVG = Qc(l) && !Wx(l), this.instance = l;
            const {
                layoutId: u,
                layout: h,
                visualElement: f
            } = this.options;
            if (f && !f.current && f.mount(l), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (h || u) && (this.isLayoutDirty = !0), n) {
                let p, m = 0;
                const g = () => this.root.updateBlockedByResize = !1;
                Nt.read(() => {
                    m = window.innerWidth
                }), n(l, () => {
                    const v = window.innerWidth;
                    v !== m && (m = v, this.root.updateBlockedByResize = !0, p && p(), p = zw(g, 250), Na.hasAnimatedSinceResize && (Na.hasAnimatedSinceResize = !1, this.nodes.forEach(gd)))
                })
            }
            u && this.root.registerSharedNode(u, this), this.options.animate !== !1 && f && (u || h) && this.addEventListener("didUpdate", ({
                delta: p,
                hasLayoutChanged: m,
                hasRelativeLayoutChanged: g,
                layout: v
            }) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0, this.relativeTarget = void 0;
                    return
                }
                const x = this.options.transition || f.getDefaultTransition() || eb,
                    {
                        onLayoutAnimationStart: y,
                        onLayoutAnimationComplete: T
                    } = f.getProps(),
                    S = !this.targetLayout || !Jm(this.targetLayout, v),
                    M = !m && g;
                if (this.options.layoutRoot || this.resumeFrom || M || m && (S || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
                    const C = { ...Gc(x, "layout"),
                        onPlay: y,
                        onComplete: T
                    };
                    (f.shouldReduceMotion || this.options.layoutRoot) && (C.delay = 0, C.type = !1), this.startAnimation(C), this.setAnimationOrigin(p, M, C.path)
                } else m || gd(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = v
            })
        }
        unmount() {
            this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
            const l = this.getStack();
            l && l.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), er(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(Kw), this.animationId++)
        }
        getTransformTemplate() {
            const {
                visualElement: l
            } = this.options;
            return l && l.getProps().transformTemplate
        }
        willUpdate(l = !0) {
            if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && t_(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
            this.isLayoutDirty = !0;
            for (let p = 0; p < this.path.length; p++) {
                const m = this.path[p];
                m.shouldResetTransform = !0, (typeof m.latestValues.x == "string" || typeof m.latestValues.y == "string") && (m.isLayoutDirty = !0), m.updateScroll("snapshot"), m.options.layoutRoot && m.willUpdate(!1)
            }
            const {
                layoutId: u,
                layout: h
            } = this.options;
            if (u === void 0 && !h) return;
            const f = this.getTransformTemplate();
            this.prevTransformTemplateValue = f ? f(this.latestValues, "") : void 0, this.updateSnapshot(), l && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                const h = this.updateBlockedByResize;
                this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), h && this.nodes.forEach(Gw), this.nodes.forEach(md);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(_d);
                return
            }
            this.animationCommitId = this.animationId, this.isUpdating ?(this.isUpdating = !1, this.nodes.forEach($w), this.nodes.forEach(Yw), this.nodes.forEach(Fw), this.nodes.forEach(Zw)) : this.nodes.forEach(_d), this.clearAllSnapshots();
            const u = Ke.now();
            Ae.delta = pi(0, 1e3 / 60, u - Ae.timestamp), Ae.timestamp = u, Ae.isProcessing = !0, Jl.update.process(Ae), Jl.preRender.process(Ae), Jl.render.process(Ae), Ae.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0, Kc.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(Hw), this.sharedNodes.forEach(Jw)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Nt.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            Nt.postRender(() => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            })
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !Je(this.snapshot.measuredBox.x) && !Je(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let h = 0; h < this.path.length; h++) this.path[h].updateScroll();
            const l = this.layout;
            this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = xe()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
            const {
                visualElement: u
            } = this.options;
            u && u.notify("LayoutMeasure", this.layout.layoutBox, l ? l.layoutBox : void 0)
        }
        updateScroll(l = "measure") {
            let u = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === l && (u = !1), u && this.instance) {
                const h = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: l,
                    isRoot: h,
                    offset: i(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : h
                }
            }
        }
        resetTransform() {
            if (!s) return;
            const l = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
                u = this.projectionDelta && !Km(this.projectionDelta),
                h = this.getTransformTemplate(),
                f = h ? h(this.latestValues, "") : void 0,
                p = f !== this.prevTransformTemplateValue;
            l && this.instance && (u || wr(this.latestValues) || p) && (s(this.instance, f), this.shouldResetTransform = !1, this.scheduleRender())
        }
        measure(l = !0) {
            const u = this.measurePageBox();
            let h = this.removeElementScroll(u);
            return l && (h = this.removeTransform(h)), nb(h), {
                animationId: this.root.animationId,
                measuredBox: u,
                layoutBox: h,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var f;
            const {
                visualElement: l
            } = this.options;
            if (!l) return xe();
            const u = l.measureViewportBox();
            if (!(((f = this.scroll) == null ? void 0 : f.wasRoot) || this.path.some(ib))) {
                const {
                    scroll: p
                } = this.root;
                p && (li(u.x, p.offset.x), li(u.y, p.offset.y))
            }
            return u
        }
        removeElementScroll(l) {
            var h;
            const u = xe();
            if (Xn(u, l), (h = this.scroll) != null && h.wasRoot) return u;
            for (let f = 0; f < this.path.length; f++) {
                const p = this.path[f],
                    {
                        scroll: m,
                        options: g
                    } = p;
                p !== this.root && m && g.layoutScroll && (m.wasRoot && Xn(u, l), li(u.x, m.offset.x), li(u.y, m.offset.y))
            }
            return u
        }
        applyTransform(l, u = !1, h) {
            var p, m;
            const f = h || xe();
            Xn(f, l);
            for (let g = 0; g < this.path.length; g++) {
                const v = this.path[g];
                !u && v.options.layoutScroll && v.scroll && v !== v.root && (li(f.x, -v.scroll.offset.x), li(f.y, -v.scroll.offset.y)), wr(v.latestValues) && Oa(f, v.latestValues, (p = v.layout) == null ? void 0 : p.layoutBox)
            }
            return wr(this.latestValues) && Oa(f, this.latestValues, (m = this.layout) == null ? void 0 : m.layoutBox), f
        }
        removeTransform(l) {
            var h;
            const u = xe();
            Xn(u, l);
            for (let f = 0; f < this.path.length; f++) {
                const p = this.path[f];
                if (!wr(p.latestValues)) continue;
                let m;
                p.instance && (Qu(p.latestValues) && p.updateSnapshot(), m = xe(), Xn(m, p.measurePageBox())), od(u, p.latestValues, (h = p.snapshot) == null ? void 0 : h.layoutBox, m)
            }
            return wr(this.latestValues) && od(u, this.latestValues), u
        }
        setTargetDelta(l) {
            this.targetDelta = l, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
        }
        setOptions(l) {
            this.options = { ...this.options,
                ...l,
                crossfade: l.crossfade !== void 0 ? l.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Ae.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(l = !1) {
            var v;
            const u = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = u.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = u.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = u.isSharedProjectionDirty);
            const h = !!this.resumingFrom || this !== u;
            if (!(l || h && this.isSharedProjectionDirty || this.isProjectionDirty || (v = this.parent) != null && v.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
            const {
                layout: p,
                layoutId: m
            } = this.options;
            if (!this.layout || !(p || m)) return;
            this.resolvedRelativeTargetAt = Ae.timestamp;
            const g = this.getClosestProjectingParent();
            g && this.linkedParentVersion !== g.layoutVersion && !g.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && g && g.layout ? this.createRelativeTarget(g, this.layout.layoutBox, g.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = xe(), this.targetWithTransforms = xe()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ?(this.forceRelativeParentToResolveTarget(), Pw(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ?(this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Xn(this.target, this.layout.layoutBox), Bm(this.target, this.targetDelta)) : Xn(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && g && !!g.resumingFrom == !!this.resumingFrom && !g.options.layoutScroll && g.target && this.animationProgress !== 1 ? this.createRelativeTarget(g, this.target, g.target) : this.relativeParent = this.relativeTarget = void 0))
        }
        getClosestProjectingParent() {
            if (!(!this.parent || Qu(this.parent.latestValues) || jm(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        createRelativeTarget(l, u, h) {
            this.relativeParent = l, this.linkedParentVersion = l.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = xe(), this.relativeTargetOrigin = xe(), el(this.relativeTargetOrigin, u, h, this.options.layoutAnchor || void 0), Xn(this.relativeTarget, this.relativeTargetOrigin)
        }
        removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0
        }
        calcProjection() {
            var x;
            const l = this.getLead(),
                u = !!this.resumingFrom || this !== l;
            let h = !0;
            if ((this.isProjectionDirty || (x = this.parent) != null && x.isProjectionDirty) && (h = !1), u && (this.isSharedProjectionDirty || this.isTransformDirty) && (h = !1), this.resolvedRelativeTargetAt === Ae.timestamp && (h = !1), h) return;
            const {
                layout: f,
                layoutId: p
            } = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(f || p)) return;
            Xn(this.layoutCorrected, this.layout.layoutBox);
            const m = this.treeScale.x,
                g = this.treeScale.y;
            Qx(this.layoutCorrected, this.treeScale, this.path, u), l.layout && !l.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (l.target = l.layout.layoutBox, l.targetWithTransforms = xe());
            const {
                target: v
            } = l;
            if (!v) {
                this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                return
            }!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (td(this.prevProjectionDelta.x, this.projectionDelta.x), td(this.prevProjectionDelta.y, this.projectionDelta.y)), ao(this.projectionDelta, this.layoutCorrected, v, this.latestValues), (this.treeScale.x !== m || this.treeScale.y !== g || !hd(this.projectionDelta.x, this.prevProjectionDelta.x) || !hd(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", v))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(l = !0) {
            var u;
            if ((u = this.options.visualElement) == null || u.scheduleRender(), l) {
                const h = this.getStack();
                h && h.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = ls(), this.projectionDelta = ls(), this.projectionDeltaWithTransform = ls()
        }
        setAnimationOrigin(l, u = !1, h) {
            const f = this.snapshot,
                p = f ? f.latestValues : {},
                m = { ...this.latestValues
                },
                g = ls();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !u;
            const v = xe(),
                x = f ? f.source : void 0,
                y = this.layout ? this.layout.source : void 0,
                T = x !== y,
                S = this.getStack(),
                M = !S || S.members.length <= 1,
                C = !!(T && !M && this.options.crossfade === !0 && !this.path.some(tb));
            this.animationProgress = 0;
            let P;
            const R = h == null ? void 0 : h.interpolateProjection(l);
            this.mixTargetDelta = N => {
                const D = N / 1e3,
                    O = R == null ? void 0 : R(D);
                O ?(g.x.translate = O.x, g.x.scale = It(l.x.scale, 1, D), g.x.origin = l.x.origin, g.x.originPoint = l.x.originPoint, g.y.translate = O.y, g.y.scale = It(l.y.scale, 1, D), g.y.origin = l.y.origin, g.y.originPoint = l.y.originPoint) : (vd(g.x, l.x, D), vd(g.y, l.y, D)), this.setTargetDelta(g), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (el(v, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), Qw(this.relativeTarget, this.relativeTargetOrigin, v, D), P && kw(this.relativeTarget, P) && (this.isProjectionDirty = !1), P || (P = xe()), Xn(P, this.relativeTarget)), T && (this.animationValues = m, Aw(m, p, this.latestValues, D, C, M)), O && O.rotate !== void 0 && (this.animationValues || (this.animationValues = m), this.animationValues.pathRotation = O.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = D
            }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(l) {
            var u, h, f;
            this.notifyListeners("animationStart"), (u = this.currentAnimation) == null || u.stop(), (f = (h = this.resumingFrom) == null ? void 0 : h.currentAnimation) == null || f.stop(), this.pendingAnimation && (er(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Nt.update(() => {
                Na.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = ys(0)), this.motionValue.jump(0, !1), this.currentAnimation = Ow(this.motionValue, [0, 1e3], { ...l,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: p => {
                        this.mixTargetDelta(p), l.onUpdate && l.onUpdate(p)
                    },
                    onComplete: () => {
                        l.onComplete && l.onComplete(), this.completeAnimation()
                    }
                }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
            })
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
            const l = this.getStack();
            l && l.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Bw), this.currentAnimation.stop()), this.completeAnimation()
        }
        applyTransformsToTarget() {
            const l = this.getLead();
            let {
                targetWithTransforms: u,
                target: h,
                layout: f,
                latestValues: p
            } = l;
            if (!(!u || !h || !f)) {
                if (this !== l && this.layout && f && n_(this.options.animationType, this.layout.layoutBox, f.layoutBox)) {
                    h = this.target || xe();
                    const m = Je(this.layout.layoutBox.x);
                    h.x.min = l.target.x.min, h.x.max = h.x.min + m;
                    const g = Je(this.layout.layoutBox.y);
                    h.y.min = l.target.y.min, h.y.max = h.y.min + g
                }
                Xn(u, h), Oa(u, p), ao(this.projectionDeltaWithTransform, this.layoutCorrected, u, p)
            }
        }
        registerSharedNode(l, u) {
            this.sharedNodes.has(l) || this.sharedNodes.set(l, new jw), this.sharedNodes.get(l).add(u);
            const f = u.options.initialPromotionConfig;
            u.promote({
                transition: f ? f.transition : void 0,
                preserveFollowOpacity: f && f.shouldPreserveFollowOpacity ? f.shouldPreserveFollowOpacity(u) : void 0
            })
        }
        isLead() {
            const l = this.getStack();
            return l ? l.lead === this : !0
        }
        getLead() {
            var u;
            const {
                layoutId: l
            } = this.options;
            return l ?((u = this.getStack()) == null ? void 0 : u.lead) || this : this
        }
        getPrevLead() {
            var u;
            const {
                layoutId: l
            } = this.options;
            return l ?(u = this.getStack()) == null ? void 0 : u.prevLead : void 0
        }
        getStack() {
            const {
                layoutId: l
            } = this.options;
            if (l) return this.root.sharedNodes.get(l)
        }
        promote({
            needsReset: l,
            transition: u,
            preserveFollowOpacity: h
        } = {}) {
            const f = this.getStack();
            f && f.promote(this, h), l && (this.projectionDelta = void 0, this.needsReset = !0), u && this.setOptions({
                transition: u
            })
        }
        relegate() {
            const l = this.getStack();
            return l ? l.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {
                visualElement: l
            } = this.options;
            if (!l) return;
            let u = !1;
            const {
                latestValues: h
            } = l;
            if ((h.z || h.rotate || h.rotateX || h.rotateY || h.rotateZ || h.skewX || h.skewY) && (u = !0), !u) return;
            const f = {};
            h.z && au("z", l, f, this.animationValues);
            for (let p = 0; p < ou.length; p++) au(`rotate${ou[p]}`, l, f, this.animationValues), au(`skew${ou[p]}`, l, f, this.animationValues);
            l.render();
            for (const p in f) l.setStaticValue(p, f[p]), this.animationValues && (this.animationValues[p] = f[p]);
            l.scheduleRender()
        }
        applyProjectionStyles(l, u) {
            if (!this.instance || this.isSVG) return;
            if (!this.isVisible) {
                l.visibility = "hidden";
                return
            }
            const h = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1, l.visibility = "", l.opacity = "", l.pointerEvents = Ia(u == null ? void 0 : u.pointerEvents) || "", l.transform = h ? h(this.latestValues, "") : "none";
                return
            }
            const f = this.getLead();
            if (!this.projectionDelta || !this.layout || !f.target) {
                this.options.layoutId && (l.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, l.pointerEvents = Ia(u == null ? void 0 : u.pointerEvents) || ""), this.hasProjected && !wr(this.latestValues) && (l.transform = h ? h({}, "") : "none", this.hasProjected = !1);
                return
            }
            l.visibility = "";
            const p = f.animationValues || f.latestValues;
            this.applyTransformsToTarget();
            let m = Lw(this.projectionDeltaWithTransform, this.treeScale, p);
            h && (m = h(p, m)), l.transform = m;
            const {
                x: g,
                y: v
            } = this.projectionDelta;
            l.transformOrigin = `${g.origin*100}% ${v.origin*100}% 0`, f.animationValues ? l.opacity = f === this ? p.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : p.opacityExit : l.opacity = f === this ? p.opacity !== void 0 ? p.opacity : "" : p.opacityExit !== void 0 ? p.opacityExit : 0;
            for (const x in ec) {
                if (p[x] === void 0) continue;
                const {
                    correct: y,
                    applyTo: T,
                    isCSSVariable: S
                } = ec[x], M = m === "none" ? p[x] : y(p[x], f);
                if (T) {
                    const C = T.length;
                    for (let P = 0; P < C; P++) l[T[P]] = M
                } else S ? this.options.visualElement.renderState.vars[x] = M : l[x] = M
            }
            this.options.layoutId && (l.pointerEvents = f === this ? Ia(u == null ? void 0 : u.pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(l => {
                var u;
                return (u = l.currentAnimation) == null ? void 0 : u.stop()
            }), this.root.nodes.forEach(md), this.root.sharedNodes.clear()
        }
    }
}

function Fw(n) {
    n.updateLayout()
}

function Zw(n) {
    var i;
    const t = ((i = n.resumeFrom) == null ? void 0 : i.snapshot) || n.snapshot;
    if (n.isLead() && n.layout && t && n.hasListeners("didUpdate")) {
        const {
            layoutBox: r,
            measuredBox: s
        } = n.layout, {
            animationType: a
        } = n.options, l = t.source !== n.layout.source;
        if (a === "size") si(m => {
            const g = l ? t.measuredBox[m] : t.layoutBox[m],
                v = Je(g);
            g.min = r[m].min, g.max = g.min + v
        });
        else if (a === "x" || a === "y") {
            const m = a === "x" ? "y" : "x";
            nc(l ? t.measuredBox[m] : t.layoutBox[m], r[m])
        } else n_(a, t.layoutBox, r) && si(m => {
            const g = l ? t.measuredBox[m] : t.layoutBox[m],
                v = Je(r[m]);
            g.max = g.min + v, n.relativeTarget && !n.currentAnimation && (n.isProjectionDirty = !0, n.relativeTarget[m].max = n.relativeTarget[m].min + v)
        });
        const u = ls();
        ao(u, r, t.layoutBox);
        const h = ls();
        l ? ao(h, n.applyTransform(s, !0), t.measuredBox) : ao(h, r, t.layoutBox);
        const f = !Km(u);
        let p = !1;
        if (!n.resumeFrom) {
            const m = n.getClosestProjectingParent();
            if (m && !m.resumeFrom) {
                const {
                    snapshot: g,
                    layout: v
                } = m;
                if (g && v) {
                    const x = n.options.layoutAnchor || void 0,
                        y = xe();
                    el(y, t.layoutBox, g.layoutBox, x);
                    const T = xe();
                    el(T, r, v.layoutBox, x), Jm(y, T) || (p = !0), m.options.layoutRoot && (n.relativeTarget = T, n.relativeTargetOrigin = y, n.relativeParent = m)
                }
            }
        }
        n.notifyListeners("didUpdate", {
            layout: r,
            snapshot: t,
            delta: h,
            layoutDelta: u,
            hasLayoutChanged: f,
            hasRelativeLayoutChanged: p
        })
    } else if (n.isLead()) {
        const {
            onExitComplete: r
        } = n.options;
        r && r()
    }
    n.options.transition = void 0
}

function Ww(n) {
    n.parent && (n.isProjecting() || (n.isProjectionDirty = n.parent.isProjectionDirty), n.isSharedProjectionDirty || (n.isSharedProjectionDirty = !!(n.isProjectionDirty || n.parent.isProjectionDirty || n.parent.isSharedProjectionDirty)), n.isTransformDirty || (n.isTransformDirty = n.parent.isTransformDirty))
}

function Uw(n) {
    n.isProjectionDirty = n.isSharedProjectionDirty = n.isTransformDirty = !1
}

function Hw(n) {
    n.clearSnapshot()
}

function md(n) {
    n.clearMeasurements()
}

function Gw(n) {
    n.isLayoutDirty = !0, n.updateLayout()
}

function _d(n) {
    n.isLayoutDirty = !1
}

function $w(n) {
    n.isAnimationBlocked && n.layout && !n.isLayoutDirty && (n.snapshot = n.layout, n.isLayoutDirty = !0)
}

function Yw(n) {
    const {
        visualElement: t
    } = n.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), n.resetTransform()
}

function gd(n) {
    n.finishAnimation(), n.targetDelta = n.relativeTarget = n.target = void 0, n.isProjectionDirty = !0
}

function qw(n) {
    n.resolveTargetDelta()
}

function Xw(n) {
    n.calcProjection()
}

function Kw(n) {
    n.resetSkewAndRotation()
}

function Jw(n) {
    n.removeLeadSnapshot()
}

function vd(n, t, i) {
    n.translate = It(t.translate, 0, i), n.scale = It(t.scale, 1, i), n.origin = t.origin, n.originPoint = t.originPoint
}

function yd(n, t, i, r) {
    n.min = It(t.min, i.min, r), n.max = It(t.max, i.max, r)
}

function Qw(n, t, i, r) {
    yd(n.x, t.x, i.x, r), yd(n.y, t.y, i.y, r)
}

function tb(n) {
    return n.animationValues && n.animationValues.opacityExit !== void 0
}
const eb = {
        duration: .45,
        ease: [.4, 0, .1, 1]
    },
    xd = n => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(n),
    wd = xd("applewebkit/") && !xd("chrome/") ? Math.round : Zn;

function bd(n) {
    n.min = wd(n.min), n.max = wd(n.max)
}

function nb(n) {
    bd(n.x), bd(n.y)
}

function n_(n, t, i) {
    return n === "position" || n === "preserve-aspect" && !Tw(cd(t), cd(i), .2)
}

function ib(n) {
    var t;
    return n !== n.root && ((t = n.scroll) == null ? void 0 : t.wasRoot)
}
const rb = e_({
        attachResizeListener: (n, t) => Co(n, "resize", t),
        measureScroll: () => {
            var n, t;
            return {
                x: document.documentElement.scrollLeft || ((n = document.body) == null ? void 0 : n.scrollLeft) || 0,
                y: document.documentElement.scrollTop || ((t = document.body) == null ? void 0 : t.scrollTop) || 0
            }
        },
        checkIsScrollRoot: () => !0
    }),
    lu = {
        current: void 0
    },
    i_ = e_({
        measureScroll: n => ({
            x: n.scrollLeft,
            y: n.scrollTop
        }),
        defaultParent: () => {
            if (!lu.current) {
                const n = new rb({});
                n.mount(window), n.setOptions({
                    layoutScroll: !0
                }), lu.current = n
            }
            return lu.current
        },
        resetTransform: (n, t) => {
            n.style.transform = t !== void 0 ? t : "none"
        },
        checkIsScrollRoot: n => window.getComputedStyle(n).position === "fixed"
    }),
    Mo = A.createContext({
        transformPagePoint: n => n,
        isStatic: !1,
        reducedMotion: "never"
    });

function Td(n, t) {
    if (typeof n == "function") return n(t);
    n != null && (n.current = t)
}

function sb(...n) {
    return t => {
        let i = !1;
        const r = n.map(s => {
            const a = Td(s, t);
            return !i && typeof a == "function" && (i = !0), a
        });
        if (i) return () => {
            for (let s = 0; s < r.length; s++) {
                const a = r[s];
                typeof a == "function" ? a() : Td(n[s], null)
            }
        }
    }
}

function ob(...n) {
    return A.useCallback(sb(...n), n)
}
class ab extends A.Component {
    getSnapshotBeforeUpdate(t) {
        const i = this.props.childRef.current;
        if (Ea(i) && t.isPresent && !this.props.isPresent && this.props.pop !== !1) {
            const r = i.offsetParent,
                s = Ea(r) && r.offsetWidth || 0,
                a = Ea(r) && r.offsetHeight || 0,
                l = getComputedStyle(i),
                u = this.props.sizeRef.current;
            u.height = parseFloat(l.height), u.width = parseFloat(l.width), u.top = i.offsetTop, u.left = i.offsetLeft, u.right = s - u.width - u.left, u.bottom = a - u.height - u.top
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}

function lb({
    children: n,
    isPresent: t,
    anchorX: i,
    anchorY: r,
    root: s,
    pop: a
}) {
    var g;
    const l = A.useId(),
        u = A.useRef(null),
        h = A.useRef({
            width: 0,
            height: 0,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0
        }),
        {
            nonce: f
        } = A.useContext(Mo),
        p = ((g = n.props) == null ? void 0 : g.ref) ??(n == null ? void 0 : n.ref),
        m = ob(u, p);
    return A.useInsertionEffect(() => {
        const {
            width: v,
            height: x,
            top: y,
            left: T,
            right: S,
            bottom: M
        } = h.current;
        if (t || a === !1 || !u.current || !v || !x) return;
        const C = i === "left" ? `left: ${T}` : `right: ${S}`,
            P = r === "bottom" ? `bottom: ${M}` : `top: ${y}`;
        u.current.dataset.motionPopId = l;
        const R = document.createElement("style");
        f && (R.nonce = f);
        const N = s ?? document.head;
        return N.appendChild(R), R.sheet && R.sheet.insertRule(`
          [data-motion-pop-id="${l}"] {
            position: absolute !important;
            width: ${v}px !important;
            height: ${x}px !important;
            ${C}px !important;
            ${P}px !important;
          }
        `), () => {
            var D;
            (D = u.current) == null || D.removeAttribute("data-motion-pop-id"), N.contains(R) && N.removeChild(R)
        }
    }, [t]), w.jsx(ab, {
        isPresent: t,
        childRef: u,
        sizeRef: h,
        pop: a,
        children: a === !1 ? n : A.cloneElement(n, {
            ref: m
        })
    })
}
const ub = ({
    children: n,
    initial: t,
    isPresent: i,
    onExitComplete: r,
    custom: s,
    presenceAffectsLayout: a,
    mode: l,
    anchorX: u,
    anchorY: h,
    root: f
}) => {
    const p = ml(cb),
        m = A.useId();
    let g = !0,
        v = A.useMemo(() => (g = !1, {
            id: m,
            initial: t,
            isPresent: i,
            custom: s,
            onExitComplete: x => {
                p.set(x, !0);
                for (const y of p.values())
                    if (!y) return;
                r && r()
            },
            register: x => (p.set(x, !1), () => p.delete(x))
        }), [i, p, r]);
    return a && g && (v = { ...v
    }), A.useMemo(() => {
        p.forEach((x, y) => p.set(y, !1))
    }, [i]), A.useEffect(() => {
        !i && !p.size && r && r()
    }, [i]), n = w.jsx(lb, {
        pop: l === "popLayout",
        isPresent: i,
        anchorX: u,
        anchorY: h,
        root: f,
        children: n
    }), w.jsx(_l.Provider, {
        value: v,
        children: n
    })
};

function cb() {
    return new Map
}

function r_(n = !0) {
    const t = A.useContext(_l);
    if (t === null) return [!0, null];
    const {
        isPresent: i,
        onExitComplete: r,
        register: s
    } = t, a = A.useId();
    A.useEffect(() => {
        if (n) return s(a)
    }, [n]);
    const l = A.useCallback(() => n && r && r(a), [a, r, n]);
    return !i && r ?[!1, l] : [!0]
}
const ca = n => n.key || "";

function Pd(n) {
    const t = [];
    return A.Children.forEach(n, i => {
        A.isValidElement(i) && t.push(i)
    }), t
}
const s_ = ({
        children: n,
        custom: t,
        initial: i = !0,
        onExitComplete: r,
        presenceAffectsLayout: s = !0,
        mode: a = "sync",
        propagate: l = !1,
        anchorX: u = "left",
        anchorY: h = "top",
        root: f
    }) => {
        const [p, m] = r_(l), g = A.useMemo(() => Pd(n), [n]), v = l && !p ?[] : g.map(ca), x = A.useRef(!0), y = A.useRef(g), T = ml(() => new Map), S = A.useRef(new Set), [M, C] = A.useState(g), [P, R] = A.useState(g);
        Op(() => {
            x.current = !1, y.current = g;
            for (let O = 0; O < P.length; O++) {
                const z = ca(P[O]);
                v.includes(z) ?(T.delete(z), S.current.delete(z)) : T.get(z) !== !0 && T.set(z, !1)
            }
        }, [P, v.length, v.join("-")]);
        const N = [];
        if (g !== M) {
            let O = [...g];
            for (let z = 0; z < P.length; z++) {
                const j = P[z],
                    Z = ca(j);
                v.includes(Z) || (O.splice(z, 0, j), N.push(j))
            }
            return a === "wait" && N.length && (O = N), R(Pd(O)), C(g), null
        }
        const {
            forceRender: D
        } = A.useContext(Dc);
        return w.jsx(w.Fragment, {
            children: P.map(O => {
                const z = ca(O),
                    j = l && !p ? !1 : g === P || v.includes(z),
                    Z = () => {
                        if (S.current.has(z)) return;
                        if (T.has(z)) S.current.add(z), T.set(z, !0);
                        else return;
                        let F = !0;
                        T.forEach(K => {
                            K || (F = !1)
                        }), F && (D == null || D(), R(y.current), l && (m == null || m()), r && r())
                    };
                return w.jsx(ub, {
                    isPresent: j,
                    initial: !x.current || i ? void 0 : !1,
                    custom: t,
                    presenceAffectsLayout: s,
                    mode: a,
                    root: f,
                    onExitComplete: j ? void 0 : Z,
                    anchorX: u,
                    anchorY: h,
                    children: O
                }, z)
            })
        })
    },
    o_ = A.createContext({
        strict: !1
    }),
    Sd = {
        animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"]
    };
let Cd = !1;

function hb() {
    if (Cd) return;
    const n = {};
    for (const t in Sd) n[t] = {
        isEnabled: i => Sd[t].some(r => !!i[r])
    };
    Im(n), Cd = !0
}

function a_() {
    return hb(), qx()
}

function fb(n) {
    const t = a_();
    for (const i in n) t[i] = { ...t[i],
        ...n[i]
    };
    Im(t)
}
const db = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);

function nl(n) {
    return n.startsWith("while") || n.startsWith("drag") && n !== "draggable" || n.startsWith("layout") || n.startsWith("onTap") || n.startsWith("onPan") || n.startsWith("onLayout") || db.has(n)
}
let l_ = n => !nl(n);

function u_(n) {
    typeof n == "function" && (l_ = t => t.startsWith("on") ? !nl(t) : n(t))
}
try {
    u_(require("@emotion/is-prop-valid").default)
} catch {}

function pb(n, t, i) {
    const r = {};
    for (const s in n) s === "values" && typeof n.values == "object" || Re(n[s]) || (l_(s) || i === !0 && nl(s) || !t && !nl(s) || n.draggable && s.startsWith("onDrag")) && (r[s] = n[s]);
    return r
}

function mb({
    children: n,
    isValidProp: t,
    ...i
}) {
    t && u_(t);
    const r = A.useContext(Mo);
    i = { ...r,
        ...i
    }, i.transition = Hc(i.transition, r.transition), i.isStatic = ml(() => i.isStatic);
    const s = A.useMemo(() => i, [JSON.stringify(i.transition), i.transformPagePoint, i.reducedMotion, i.skipAnimations]);
    return w.jsx(Mo.Provider, {
        value: s,
        children: n
    })
}
const wl = A.createContext({});

function _b(n, t) {
    if (xl(n)) {
        const {
            initial: i,
            animate: r
        } = n;
        return {
            initial: i === !1 || So(i) ? i : void 0,
            animate: So(r) ? r : void 0
        }
    }
    return n.inherit !== !1 ? t : {}
}

function gb(n) {
    const {
        initial: t,
        animate: i
    } = _b(n, A.useContext(wl));
    return A.useMemo(() => ({
        initial: t,
        animate: i
    }), [Md(t), Md(i)])
}

function Md(n) {
    return Array.isArray(n) ? n.join(" ") : n
}
const sh = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});

function c_(n, t, i) {
    for (const r in t) !Re(t[r]) && !Zm(r, i) && (n[r] = t[r])
}

function vb({
    transformTemplate: n
}, t) {
    return A.useMemo(() => {
        const i = sh();
        return ih(i, t, n), Object.assign({}, i.vars, i.style)
    }, [t])
}

function yb(n, t) {
    const i = n.style || {},
        r = {};
    return c_(r, i, n), Object.assign(r, vb(n, t)), r
}

function xb(n, t) {
    const i = {},
        r = yb(n, t);
    return n.drag && n.dragListener !== !1 && (i.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = n.drag === !0 ? "none" : `pan-${n.drag==="x"?"y":"x"}`), n.tabIndex === void 0 && (n.onTap || n.onTapStart || n.whileTap) && (i.tabIndex = 0), i.style = r, i
}
const h_ = () => ({ ...sh(),
    attrs: {}
});

function wb(n, t, i, r) {
    const s = A.useMemo(() => {
        const a = h_();
        return Wm(a, t, Hm(r), n.transformTemplate, n.style), { ...a.attrs,
            style: { ...a.style
            }
        }
    }, [t]);
    if (n.style) {
        const a = {};
        c_(a, n.style, n), s.style = { ...a,
            ...s.style
        }
    }
    return s
}
const bb = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

function oh(n) {
    return typeof n != "string" || n.includes("-") ? !1 : !!(bb.indexOf(n) > -1 || /[A-Z]/u.test(n))
}

function Tb(n, t, i, {
    latestValues: r
}, s, a = !1, l) {
    const h = (l ?? oh(n) ? wb : xb)(t, r, s, n),
        f = pb(t, typeof n == "string", a),
        p = n !== A.Fragment ? { ...f,
            ...h,
            ref: i
        } : {},
        {
            children: m
        } = t,
        g = A.useMemo(() => Re(m) ? m.get() : m, [m]);
    return A.createElement(n, { ...p,
        children: g
    })
}

function Pb({
    scrapeMotionValuesFromProps: n,
    createRenderState: t
}, i, r, s) {
    return {
        latestValues: Sb(i, r, s, n),
        renderState: t()
    }
}

function Sb(n, t, i, r) {
    const s = {},
        a = r(n, {});
    for (const g in a) s[g] = Ia(a[g]);
    let {
        initial: l,
        animate: u
    } = n;
    const h = xl(n),
        f = Dm(n);
    t && f && !h && n.inherit !== !1 && (l === void 0 && (l = t.initial), u === void 0 && (u = t.animate));
    let p = i ? i.initial === !1 : !1;
    p = p || l === !1;
    const m = p ? u : l;
    if (m && typeof m != "boolean" && !yl(m)) {
        const g = Array.isArray(m) ? m : [m];
        for (let v = 0; v < g.length; v++) {
            const x = Yc(n, g[v]);
            if (x) {
                const {
                    transitionEnd: y,
                    transition: T,
                    ...S
                } = x;
                for (const M in S) {
                    let C = S[M];
                    if (Array.isArray(C)) {
                        const P = p ? C.length - 1 : 0;
                        C = C[P]
                    }
                    C !== null && (s[M] = C)
                }
                for (const M in y) s[M] = y[M]
            }
        }
    }
    return s
}
const f_ = n => (t, i) => {
        const r = A.useContext(wl),
            s = A.useContext(_l),
            a = () => Pb(n, t, r, s);
        return i ? a() : ml(a)
    },
    Cb = f_({
        scrapeMotionValuesFromProps: rh,
        createRenderState: sh
    }),
    Mb = f_({
        scrapeMotionValuesFromProps: Gm,
        createRenderState: h_
    }),
    kb = Symbol.for("motionComponentSymbol");

function Lb(n, t, i) {
    const r = A.useRef(i);
    A.useInsertionEffect(() => {
        r.current = i
    });
    const s = A.useRef(null);
    return A.useCallback(a => {
        var u;
        a && ((u = n.onMount) == null || u.call(n, a));
        const l = r.current;
        if (typeof l == "function")
            if (a) {
                const h = l(a);
                typeof h == "function" && (s.current = h)
            } else s.current ?(s.current(), s.current = null) : l(a);
        else l && (l.current = a);
        t && (a ? t.mount(a) : t.unmount())
    }, [t])
}
const d_ = A.createContext({});

function is(n) {
    return n && typeof n == "object" && Object.prototype.hasOwnProperty.call(n, "current")
}

function Eb(n, t, i, r, s, a) {
    var C, P;
    const {
        visualElement: l
    } = A.useContext(wl), u = A.useContext(o_), h = A.useContext(_l), f = A.useContext(Mo), p = f.reducedMotion, m = f.skipAnimations, g = A.useRef(null), v = A.useRef(!1);
    r = r || u.renderer, !g.current && r && (g.current = r(n, {
        visualState: t,
        parent: l,
        props: i,
        presenceContext: h,
        blockInitialAnimation: h ? h.initial === !1 : !1,
        reducedMotionConfig: p,
        skipAnimations: m,
        isSVG: a
    }), v.current && g.current && (g.current.manuallyAnimateOnMount = !0));
    const x = g.current,
        y = A.useContext(d_);
    x && !x.projection && s && (x.type === "html" || x.type === "svg") && Ab(g.current, i, s, y);
    const T = A.useRef(!1);
    A.useInsertionEffect(() => {
        x && T.current && x.update(i, h)
    });
    const S = i[wm],
        M = A.useRef(!!S && typeof window < "u" && !((C = window.MotionHandoffIsComplete) != null && C.call(window, S)) && ((P = window.MotionHasOptimisedAnimation) == null ? void 0 : P.call(window, S)));
    return Op(() => {
        v.current = !0, x && (T.current = !0, window.MotionIsMounted = !0, x.updateFeatures(), x.scheduleRenderMicrotask(), M.current && x.animationState && x.animationState.animateChanges())
    }), A.useEffect(() => {
        x && (!M.current && x.animationState && x.animationState.animateChanges(), M.current && (queueMicrotask(() => {
            var R;
            (R = window.MotionHandoffMarkAsComplete) == null || R.call(window, S)
        }), M.current = !1), x.enteringChildren = void 0)
    }), x
}

function Ab(n, t, i, r) {
    const {
        layoutId: s,
        layout: a,
        drag: l,
        dragConstraints: u,
        layoutScroll: h,
        layoutRoot: f,
        layoutAnchor: p,
        layoutCrossfade: m
    } = t;
    n.projection = new i(n.latestValues, t["data-framer-portal-id"] ? void 0 : p_(n.parent)), n.projection.setOptions({
        layoutId: s,
        layout: a,
        alwaysMeasureLayout: !!l || u && is(u),
        visualElement: n,
        animationType: typeof a == "string" ? a : "both",
        initialPromotionConfig: r,
        crossfade: m,
        layoutScroll: h,
        layoutRoot: f,
        layoutAnchor: p
    })
}

function p_(n) {
    if (n) return n.options.allowProjection !== !1 ? n.projection : p_(n.parent)
}

function uu(n, {
    forwardMotionProps: t = !1,
    type: i
} = {}, r, s) {
    r && fb(r);
    const a = i ? i === "svg" : oh(n),
        l = a ? Mb : Cb;

    function u(f, p) {
        let m;
        const g = { ...A.useContext(Mo),
                ...f,
                layoutId: Rb(f)
            },
            {
                isStatic: v
            } = g,
            x = gb(f),
            y = l(f, v);
        if (!v && typeof window < "u") {
            Db();
            const T = Ob(g);
            m = T.MeasureLayout, x.visualElement = Eb(n, y, g, s, T.ProjectionNode, a)
        }
        return w.jsxs(wl.Provider, {
            value: x,
            children: [m && x.visualElement ? w.jsx(m, {
                visualElement: x.visualElement,
                ...g
            }) : null, Tb(n, f, Lb(y, x.visualElement, p), y, v, t, a)]
        })
    }
    u.displayName = `motion.${typeof n=="string"?n:`create(${n.displayName??n.name??""})`}`;
    const h = A.forwardRef(u);
    return h[kb] = n, h
}

function Rb({
    layoutId: n
}) {
    const t = A.useContext(Dc).id;
    return t && n !== void 0 ? t + "-" + n : n
}

function Db(n, t) {
    A.useContext(o_).strict
}

function Ob(n) {
    const t = a_(),
        {
            drag: i,
            layout: r
        } = t;
    if (!i && !r) return {};
    const s = { ...i,
        ...r
    };
    return {
        MeasureLayout: i != null && i.isEnabled(n) || r != null && r.isEnabled(n) ? s.MeasureLayout : void 0,
        ProjectionNode: s.ProjectionNode
    }
}

function Ib(n, t) {
    if (typeof Proxy > "u") return uu;
    const i = new Map,
        r = (a, l) => uu(a, l, n, t),
        s = (a, l) => r(a, l);
    return new Proxy(s, {
        get: (a, l) => l === "create" ? r : (i.has(l) || i.set(l, uu(l, void 0, n, t)), i.get(l))
    })
}
const Nb = (n, t) => t.isSVG ?? oh(n) ? new fw(t) : new ow(t, {
    allowProjection: n !== A.Fragment
});
class zb extends or {
    constructor(t) {
        super(t), t.animationState || (t.animationState = gw(t))
    }
    updateAnimationControlsSubscription() {
        const {
            animate: t
        } = this.node.getProps();
        yl(t) && (this.unmountControls = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {
            animate: t
        } = this.node.getProps(), {
            animate: i
        } = this.node.prevProps || {};
        t !== i && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var t;
        this.node.animationState.reset(), (t = this.unmountControls) == null || t.call(this)
    }
}
let jb = 0;
class Bb extends or {
    constructor() {
        super(...arguments), this.id = jb++, this.isExitComplete = !1
    }
    update() {
        var a;
        if (!this.node.presenceContext) return;
        const {
            isPresent: t,
            onExitComplete: i
        } = this.node.presenceContext, {
            isPresent: r
        } = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r) return;
        if (t && r === !1) {
            if (this.isExitComplete) {
                const {
                    initial: l,
                    custom: u
                } = this.node.getProps();
                if (typeof l == "string") {
                    const h = Ar(this.node, l, u);
                    if (h) {
                        const {
                            transition: f,
                            transitionEnd: p,
                            ...m
                        } = h;
                        for (const g in m)(a = this.node.getValue(g)) == null || a.jump(m[g])
                    }
                }
                this.node.animationState.reset(), this.node.animationState.animateChanges()
            } else this.node.animationState.setActive("exit", !1);
            this.isExitComplete = !1;
            return
        }
        const s = this.node.animationState.setActive("exit", !t);
        i && !t && s.then(() => {
            this.isExitComplete = !0, i(this.id)
        })
    }
    mount() {
        const {
            register: t,
            onExitComplete: i
        } = this.node.presenceContext || {};
        i && i(this.id), t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const Vb = {
    animation: {
        Feature: zb
    },
    exit: {
        Feature: Bb
    }
};

function Fo(n) {
    return {
        point: {
            x: n.pageX,
            y: n.pageY
        }
    }
}
const Fb = n => t => Jc(t) && n(t, Fo(t));

function lo(n, t, i, r) {
    return Co(n, t, Fb(i), r)
}
const m_ = ({
        current: n
    }) => n ? n.ownerDocument.defaultView : null,
    kd = (n, t) => Math.abs(n - t);

function Zb(n, t) {
    const i = kd(n.x, t.x),
        r = kd(n.y, t.y);
    return Math.sqrt(i ** 2 + r ** 2)
}
const Ld = new Set(["auto", "scroll"]);
class __ {
    constructor(t, i, {
        transformPagePoint: r,
        contextWindow: s = window,
        dragSnapToOrigin: a = !1,
        distanceThreshold: l = 3,
        element: u
    } = {}) {
        if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = new Map, this.removeScrollListeners = null, this.onElementScroll = v => {
                this.handleScroll(v.target)
            }, this.onWindowScroll = () => {
                this.handleScroll(window)
            }, this.updatePoint = () => {
                if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                this.lastRawMoveEventInfo && (this.lastMoveEventInfo = ha(this.lastRawMoveEventInfo, this.transformPagePoint));
                const v = cu(this.lastMoveEventInfo, this.history),
                    x = this.startEvent !== null,
                    y = Zb(v.offset, {
                        x: 0,
                        y: 0
                    }) >= this.distanceThreshold;
                if (!x && !y) return;
                const {
                    point: T
                } = v, {
                    timestamp: S
                } = Ae;
                this.history.push({ ...T,
                    timestamp: S
                });
                const {
                    onStart: M,
                    onMove: C
                } = this.handlers;
                x || (M && M(this.lastMoveEvent, v), this.startEvent = this.lastMoveEvent), C && C(this.lastMoveEvent, v)
            }, this.handlePointerMove = (v, x) => {
                this.lastMoveEvent = v, this.lastRawMoveEventInfo = x, this.lastMoveEventInfo = ha(x, this.transformPagePoint), Nt.update(this.updatePoint, !0)
            }, this.handlePointerUp = (v, x) => {
                this.end();
                const {
                    onEnd: y,
                    onSessionEnd: T,
                    resumeAnimation: S
                } = this.handlers;
                if ((this.dragSnapToOrigin || !this.startEvent) && S && S(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                const M = cu(v.type === "pointercancel" ? this.lastMoveEventInfo : ha(x, this.transformPagePoint), this.history);
                this.startEvent && y && y(v, M), T && T(v, M)
            }, !Jc(t)) return;
        this.dragSnapToOrigin = a, this.handlers = i, this.transformPagePoint = r, this.distanceThreshold = l, this.contextWindow = s || window;
        const h = Fo(t),
            f = ha(h, this.transformPagePoint),
            {
                point: p
            } = f,
            {
                timestamp: m
            } = Ae;
        this.history = [{ ...p,
            timestamp: m
        }];
        const {
            onSessionStart: g
        } = i;
        g && g(t, cu(f, this.history)), this.removeListeners = jo(lo(this.contextWindow, "pointermove", this.handlePointerMove), lo(this.contextWindow, "pointerup", this.handlePointerUp), lo(this.contextWindow, "pointercancel", this.handlePointerUp)), u && this.startScrollTracking(u)
    }
    startScrollTracking(t) {
        let i = t.parentElement;
        for (; i;) {
            const r = getComputedStyle(i);
            (Ld.has(r.overflowX) || Ld.has(r.overflowY)) && this.scrollPositions.set(i, {
                x: i.scrollLeft,
                y: i.scrollTop
            }), i = i.parentElement
        }
        this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY
        }), window.addEventListener("scroll", this.onElementScroll, {
            capture: !0
        }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0
            }), window.removeEventListener("scroll", this.onWindowScroll)
        }
    }
    handleScroll(t) {
        const i = this.scrollPositions.get(t);
        if (!i) return;
        const r = t === window,
            s = r ? {
                x: window.scrollX,
                y: window.scrollY
            } : {
                x: t.scrollLeft,
                y: t.scrollTop
            },
            a = {
                x: s.x - i.x,
                y: s.y - i.y
            };
        a.x === 0 && a.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += a.x, this.lastMoveEventInfo.point.y += a.y) : this.history.length > 0 && (this.history[0].x -= a.x, this.history[0].y -= a.y), this.scrollPositions.set(t, s), Nt.update(this.updatePoint, !0))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), er(this.updatePoint)
    }
}

function ha(n, t) {
    return t ? {
        point: t(n.point)
    } : n
}

function Ed(n, t) {
    return {
        x: n.x - t.x,
        y: n.y - t.y
    }
}

function cu({
    point: n
}, t) {
    return {
        point: n,
        delta: Ed(n, g_(t)),
        offset: Ed(n, Wb(t)),
        velocity: Ub(t, .1)
    }
}

function Wb(n) {
    return n[0]
}

function g_(n) {
    return n[n.length - 1]
}

function Ub(n, t) {
    if (n.length < 2) return {
        x: 0,
        y: 0
    };
    let i = n.length - 1,
        r = null;
    const s = g_(n);
    for (; i >= 0 && (r = n[i], !(s.timestamp - r.timestamp > Tn(t)));) i--;
    if (!r) return {
        x: 0,
        y: 0
    };
    r === n[0] && n.length > 2 && s.timestamp - r.timestamp > Tn(t) * 2 && (r = n[1]);
    const a = Bn(s.timestamp - r.timestamp);
    if (a === 0) return {
        x: 0,
        y: 0
    };
    const l = {
        x: (s.x - r.x) / a,
        y: (s.y - r.y) / a
    };
    return l.x === 1 / 0 && (l.x = 0), l.y === 1 / 0 && (l.y = 0), l
}

function Hb(n, {
    min: t,
    max: i
}, r) {
    return t !== void 0 && n < t ? n = r ? It(t, n, r.min) : Math.max(n, t) : i !== void 0 && n > i && (n = r ? It(i, n, r.max) : Math.min(n, i)), n
}

function Ad(n, t, i) {
    return {
        min: t !== void 0 ? n.min + t : void 0,
        max: i !== void 0 ? n.max + i - (n.max - n.min) : void 0
    }
}

function Gb(n, {
    top: t,
    left: i,
    bottom: r,
    right: s
}) {
    return {
        x: Ad(n.x, i, s),
        y: Ad(n.y, t, r)
    }
}

function Rd(n, t) {
    let i = t.min - n.min,
        r = t.max - n.max;
    return t.max - t.min < n.max - n.min && ([i, r] = [r, i]), {
        min: i,
        max: r
    }
}

function $b(n, t) {
    return {
        x: Rd(n.x, t.x),
        y: Rd(n.y, t.y)
    }
}

function Yb(n, t) {
    let i = .5;
    const r = Je(n),
        s = Je(t);
    return s > r ? i = To(t.min, t.max - r, n.min) : r > s && (i = To(n.min, n.max - s, t.min)), pi(0, 1, i)
}

function qb(n, t) {
    const i = {};
    return t.min !== void 0 && (i.min = t.min - n.min), t.max !== void 0 && (i.max = t.max - n.min), i
}
const ic = .35;

function Xb(n = ic) {
    return n === !1 ? n = 0 : n === !0 && (n = ic), {
        x: Dd(n, "left", "right"),
        y: Dd(n, "top", "bottom")
    }
}

function Dd(n, t, i) {
    return {
        min: Od(n, t),
        max: Od(n, i)
    }
}

function Od(n, t) {
    return typeof n == "number" ? n : n[t] || 0
}
const Kb = new WeakMap;
class Jb {
    constructor(t) {
        this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
            x: 0,
            y: 0
        }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = xe(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t
    }
    start(t, {
        snapToCursor: i = !1,
        distanceThreshold: r
    } = {}) {
        const {
            presenceContext: s
        } = this.visualElement;
        if (s && s.isPresent === !1) return;
        const a = m => {
                i && this.snapToCursor(Fo(m).point), this.stopAnimation()
            },
            l = (m, g) => {
                const {
                    drag: v,
                    dragPropagation: x,
                    onDragStart: y
                } = this.getProps();
                if (v && !x && (this.openDragLock && this.openDragLock(), this.openDragLock = Cx(v), !this.openDragLock)) return;
                this.latestPointerEvent = m, this.latestPanInfo = g, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), si(S => {
                    let M = this.getAxisMotionValue(S).get() || 0;
                    if (fi.test(M)) {
                        const {
                            projection: C
                        } = this.visualElement;
                        if (C && C.layout) {
                            const P = C.layout.layoutBox[S];
                            P && (M = Je(P) * (parseFloat(M) / 100))
                        }
                    }
                    this.originPoint[S] = M
                }), y && Nt.update(() => y(m, g), !1, !0), Yu(this.visualElement, "transform");
                const {
                    animationState: T
                } = this.visualElement;
                T && T.setActive("whileDrag", !0)
            },
            u = (m, g) => {
                this.latestPointerEvent = m, this.latestPanInfo = g;
                const {
                    dragPropagation: v,
                    dragDirectionLock: x,
                    onDirectionLock: y,
                    onDrag: T
                } = this.getProps();
                if (!v && !this.openDragLock) return;
                const {
                    offset: S
                } = g;
                if (x && this.currentDirection === null) {
                    this.currentDirection = t1(S), this.currentDirection !== null && y && y(this.currentDirection);
                    return
                }
                this.updateAxis("x", g.point, S), this.updateAxis("y", g.point, S), this.visualElement.render(), T && Nt.update(() => T(m, g), !1, !0)
            },
            h = (m, g) => {
                this.latestPointerEvent = m, this.latestPanInfo = g, this.stop(m, g), this.latestPointerEvent = null, this.latestPanInfo = null
            },
            f = () => {
                const {
                    dragSnapToOrigin: m
                } = this.getProps();
                (m || this.constraints) && this.startAnimation({
                    x: 0,
                    y: 0
                })
            },
            {
                dragSnapToOrigin: p
            } = this.getProps();
        this.panSession = new __(t, {
            onSessionStart: a,
            onStart: l,
            onMove: u,
            onSessionEnd: h,
            resumeAnimation: f
        }, {
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: p,
            distanceThreshold: r,
            contextWindow: m_(this.visualElement),
            element: this.visualElement.current
        })
    }
    stop(t, i) {
        const r = t || this.latestPointerEvent,
            s = i || this.latestPanInfo,
            a = this.isDragging;
        if (this.cancel(), !a || !s || !r) return;
        const {
            velocity: l
        } = s;
        this.startAnimation(l);
        const {
            onDragEnd: u
        } = this.getProps();
        u && Nt.postRender(() => u(r, s))
    }
    cancel() {
        this.isDragging = !1;
        const {
            projection: t,
            animationState: i
        } = this.visualElement;
        t && (t.isAnimationBlocked = !1), this.endPanSession();
        const {
            dragPropagation: r
        } = this.getProps();
        !r && this.openDragLock && (this.openDragLock(), this.openDragLock = null), i && i.setActive("whileDrag", !1)
    }
    endPanSession() {
        this.panSession && this.panSession.end(), this.panSession = void 0
    }
    updateAxis(t, i, r) {
        const {
            drag: s
        } = this.getProps();
        if (!r || !fa(t, s, this.currentDirection)) return;
        const a = this.getAxisMotionValue(t);
        let l = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (l = Hb(l, this.constraints[t], this.elastic[t])), a.set(l)
    }
    resolveConstraints() {
        var a;
        const {
            dragConstraints: t,
            dragElastic: i
        } = this.getProps(), r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (a = this.visualElement.projection) == null ? void 0 : a.layout, s = this.constraints;
        t && is(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && r ? this.constraints = Gb(r.layoutBox, t) : this.constraints = !1, this.elastic = Xb(i), s !== this.constraints && !is(t) && r && this.constraints && !this.hasMutatedConstraints && si(l => {
            this.constraints !== !1 && this.getAxisMotionValue(l) && (this.constraints[l] = qb(r.layoutBox[l], this.constraints[l]))
        })
    }
    resolveRefConstraints() {
        const {
            dragConstraints: t,
            onMeasureDragConstraints: i
        } = this.getProps();
        if (!t || !is(t)) return !1;
        const r = t.current,
            {
                projection: s
            } = this.visualElement;
        if (!s || !s.layout) return !1;
        const a = tw(r, s.root, this.visualElement.getTransformPagePoint());
        let l = $b(s.layout.layoutBox, a);
        if (i) {
            const u = i(Kx(l));
            this.hasMutatedConstraints = !!u, u && (l = zm(u))
        }
        return l
    }
    startAnimation(t) {
        const {
            drag: i,
            dragMomentum: r,
            dragElastic: s,
            dragTransition: a,
            dragSnapToOrigin: l,
            onDragTransitionEnd: u
        } = this.getProps(), h = this.constraints || {}, f = si(p => {
            if (!fa(p, i, this.currentDirection)) return;
            let m = h && h[p] || {};
            (l === !0 || l === p) && (m = {
                min: 0,
                max: 0
            });
            const g = s ? 200 : 1e6,
                v = s ? 40 : 1e7,
                x = {
                    type: "inertia",
                    velocity: r ? t[p] : 0,
                    bounceStiffness: g,
                    bounceDamping: v,
                    timeConstant: 750,
                    restDelta: 1,
                    restSpeed: 10,
                    ...a,
                    ...m
                };
            return this.startAxisValueAnimation(p, x)
        });
        return Promise.all(f).then(u)
    }
    startAxisValueAnimation(t, i) {
        const r = this.getAxisMotionValue(t);
        return Yu(this.visualElement, t), r.start($c(t, r, 0, i, this.visualElement, !1))
    }
    stopAnimation() {
        si(t => this.getAxisMotionValue(t).stop())
    }
    getAxisMotionValue(t) {
        const i = `_drag${t.toUpperCase()}`,
            r = this.visualElement.getProps(),
            s = r[i];
        return s || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        si(i => {
            const {
                drag: r
            } = this.getProps();
            if (!fa(i, r, this.currentDirection)) return;
            const {
                projection: s
            } = this.visualElement, a = this.getAxisMotionValue(i);
            if (s && s.layout) {
                const {
                    min: l,
                    max: u
                } = s.layout.layoutBox[i], h = a.get() || 0;
                a.set(t[i] - It(l, u, .5) + h)
            }
        })
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        const {
            drag: t,
            dragConstraints: i
        } = this.getProps(), {
            projection: r
        } = this.visualElement;
        if (!is(i) || !r || !this.constraints) return;
        this.stopAnimation();
        const s = {
            x: 0,
            y: 0
        };
        si(l => {
            const u = this.getAxisMotionValue(l);
            if (u && this.constraints !== !1) {
                const h = u.get();
                s[l] = Yb({
                    min: h,
                    max: h
                }, this.constraints[l])
            }
        });
        const {
            transformTemplate: a
        } = this.visualElement.getProps();
        this.visualElement.current.style.transform = a ? a({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.constraints = !1, this.resolveConstraints(), si(l => {
            if (!fa(l, t, null)) return;
            const u = this.getAxisMotionValue(l),
                {
                    min: h,
                    max: f
                } = this.constraints[l];
            u.set(It(h, f, s[l]))
        }), this.visualElement.render()
    }
    addListeners() {
        if (!this.visualElement.current) return;
        Kb.set(this.visualElement, this);
        const t = this.visualElement.current,
            i = lo(t, "pointerdown", f => {
                const {
                    drag: p,
                    dragListener: m = !0
                } = this.getProps(), g = f.target, v = g !== t && Rx(g);
                p && m && !v && this.start(f)
            });
        let r;
        const s = () => {
                const {
                    dragConstraints: f
                } = this.getProps();
                is(f) && f.current && (this.constraints = this.resolveRefConstraints(), r || (r = Qb(t, f.current, () => this.scalePositionWithinConstraints())))
            },
            {
                projection: a
            } = this.visualElement,
            l = a.addEventListener("measure", s);
        a && !a.layout && (a.root && a.root.updateScroll(), a.updateLayout()), Nt.read(s);
        const u = Co(window, "resize", () => this.scalePositionWithinConstraints()),
            h = a.addEventListener("didUpdate", (({
                delta: f,
                hasLayoutChanged: p
            }) => {
                this.isDragging && p && (si(m => {
                    const g = this.getAxisMotionValue(m);
                    g && (this.originPoint[m] += f[m].translate, g.set(g.get() + f[m].translate))
                }), this.visualElement.render())
            }));
        return () => {
            u(), i(), l(), h && h(), r && r()
        }
    }
    getProps() {
        const t = this.visualElement.getProps(),
            {
                drag: i = !1,
                dragDirectionLock: r = !1,
                dragPropagation: s = !1,
                dragConstraints: a = !1,
                dragElastic: l = ic,
                dragMomentum: u = !0
            } = t;
        return { ...t,
            drag: i,
            dragDirectionLock: r,
            dragPropagation: s,
            dragConstraints: a,
            dragElastic: l,
            dragMomentum: u
        }
    }
}

function Id(n) {
    let t = !0;
    return () => {
        if (t) {
            t = !1;
            return
        }
        n()
    }
}

function Qb(n, t, i) {
    const r = Zf(n, Id(i)),
        s = Zf(t, Id(i));
    return () => {
        r(), s()
    }
}

function fa(n, t, i) {
    return (t === !0 || t === n) && (i === null || i === n)
}

function t1(n, t = 10) {
    let i = null;
    return Math.abs(n.y) > t ? i = "y" : Math.abs(n.x) > t && (i = "x"), i
}
class e1 extends or {
    constructor(t) {
        super(t), this.removeGroupControls = Zn, this.removeListeners = Zn, this.controls = new Jb(t)
    }
    mount() {
        const {
            dragControls: t
        } = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Zn
    }
    update() {
        const {
            dragControls: t
        } = this.node.getProps(), {
            dragControls: i
        } = this.node.prevProps || {};
        t !== i && (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls)))
    }
    unmount() {
        this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession()
    }
}
const hu = n => (t, i) => {
    n && Nt.update(() => n(t, i), !1, !0)
};
class n1 extends or {
    constructor() {
        super(...arguments), this.removePointerDownListener = Zn
    }
    onPointerDown(t) {
        this.session = new __(t, this.createPanHandlers(), {
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: m_(this.node)
        })
    }
    createPanHandlers() {
        const {
            onPanSessionStart: t,
            onPanStart: i,
            onPan: r,
            onPanEnd: s
        } = this.node.getProps();
        return {
            onSessionStart: hu(t),
            onStart: hu(i),
            onMove: hu(r),
            onEnd: (a, l) => {
                delete this.session, s && Nt.postRender(() => s(a, l))
            }
        }
    }
    mount() {
        this.removePointerDownListener = lo(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(), this.session && this.session.end()
    }
}
let fu = !1;
class i1 extends A.Component {
    componentDidMount() {
        const {
            visualElement: t,
            layoutGroup: i,
            switchLayoutGroup: r,
            layoutId: s
        } = this.props, {
            projection: a
        } = t;
        a && (i.group && i.group.add(a), r && r.register && s && r.register(a), fu && a.root.didUpdate(), a.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }), a.setOptions({ ...a.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove()
        })), Na.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {
            layoutDependency: i,
            visualElement: r,
            drag: s,
            isPresent: a
        } = this.props, {
            projection: l
        } = r;
        return l && (l.isPresent = a, t.layoutDependency !== i && l.setOptions({ ...l.options,
            layoutDependency: i
        }), fu = !0, s || t.layoutDependency !== i || i === void 0 || t.isPresent !== a ? l.willUpdate() : this.safeToRemove(), t.isPresent !== a && (a ? l.promote() : l.relegate() || Nt.postRender(() => {
            const u = l.getStack();
            (!u || !u.members.length) && this.safeToRemove()
        }))), null
    }
    componentDidUpdate() {
        const {
            visualElement: t,
            layoutAnchor: i
        } = this.props, {
            projection: r
        } = t;
        r && (r.options.layoutAnchor = i, r.root.didUpdate(), Kc.postRender(() => {
            !r.currentAnimation && r.isLead() && this.safeToRemove()
        }))
    }
    componentWillUnmount() {
        const {
            visualElement: t,
            layoutGroup: i,
            switchLayoutGroup: r
        } = this.props, {
            projection: s
        } = t;
        fu = !0, s && (s.scheduleCheckAfterUnmount(), i && i.group && i.group.remove(s), r && r.deregister && r.deregister(s))
    }
    safeToRemove() {
        const {
            safeToRemove: t
        } = this.props;
        t && t()
    }
    render() {
        return null
    }
}

function v_(n) {
    const [t, i] = r_(), r = A.useContext(Dc);
    return w.jsx(i1, { ...n,
        layoutGroup: r,
        switchLayoutGroup: A.useContext(d_),
        isPresent: t,
        safeToRemove: i
    })
}
const r1 = {
    pan: {
        Feature: n1
    },
    drag: {
        Feature: e1,
        ProjectionNode: i_,
        MeasureLayout: v_
    }
};

function Nd(n, t, i) {
    const {
        props: r
    } = n;
    n.animationState && r.whileHover && n.animationState.setActive("whileHover", i === "Start");
    const s = "onHover" + i,
        a = r[s];
    a && Nt.postRender(() => a(t, Fo(t)))
}
class s1 extends or {
    mount() {
        const {
            current: t
        } = this.node;
        t && (this.unmount = kx(t, (i, r) => (Nd(this.node, r, "Start"), s => Nd(this.node, s, "End"))))
    }
    unmount() {}
}
class o1 extends or {
    constructor() {
        super(...arguments), this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }!t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
    }
    mount() {
        this.unmount = jo(Co(this.node.current, "focus", () => this.onFocus()), Co(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}

function zd(n, t, i) {
    const {
        props: r
    } = n;
    if (n.current instanceof HTMLButtonElement && n.current.disabled) return;
    n.animationState && r.whileTap && n.animationState.setActive("whileTap", i === "Start");
    const s = "onTap" + (i === "End" ? "" : i),
        a = r[s];
    a && Nt.postRender(() => a(t, Fo(t)))
}
class a1 extends or {
    mount() {
        const {
            current: t
        } = this.node;
        if (!t) return;
        const {
            globalTapTarget: i,
            propagate: r
        } = this.node.props;
        this.unmount = Ox(t, (s, a) => (zd(this.node, a, "Start"), (l, {
            success: u
        }) => zd(this.node, l, u ? "End" : "Cancel")), {
            useGlobalTarget: i,
            stopPropagation: (r == null ? void 0 : r.tap) === !1
        })
    }
    unmount() {}
}
const rc = new WeakMap,
    du = new WeakMap,
    l1 = n => {
        const t = rc.get(n.target);
        t && t(n)
    },
    u1 = n => {
        n.forEach(l1)
    };

function c1({
    root: n,
    ...t
}) {
    const i = n || document;
    du.has(i) || du.set(i, {});
    const r = du.get(i),
        s = JSON.stringify(t);
    return r[s] || (r[s] = new IntersectionObserver(u1, {
        root: n,
        ...t
    })), r[s]
}

function h1(n, t, i) {
    const r = c1(t);
    return rc.set(n, i), r.observe(n), () => {
        rc.delete(n), r.unobserve(n)
    }
}
const f1 = {
    some: 0,
    all: 1
};
class d1 extends or {
    constructor() {
        super(...arguments), this.hasEnteredView = !1, this.isInView = !1
    }
    startObserver() {
        var h;
        (h = this.stopObserver) == null || h.call(this);
        const {
            viewport: t = {}
        } = this.node.getProps(), {
            root: i,
            margin: r,
            amount: s = "some",
            once: a
        } = t, l = {
            root: i ? i.current : void 0,
            rootMargin: r,
            threshold: typeof s == "number" ? s : f1[s]
        }, u = f => {
            const {
                isIntersecting: p
            } = f;
            if (this.isInView === p || (this.isInView = p, a && !p && this.hasEnteredView)) return;
            p && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", p);
            const {
                onViewportEnter: m,
                onViewportLeave: g
            } = this.node.getProps(), v = p ? m : g;
            v && v(f)
        };
        this.stopObserver = h1(this.node.current, l, u)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u") return;
        const {
            props: t,
            prevProps: i
        } = this.node;
        ["amount", "margin", "root"].some(p1(t, i)) && this.startObserver()
    }
    unmount() {
        var t;
        (t = this.stopObserver) == null || t.call(this), this.hasEnteredView = !1, this.isInView = !1
    }
}

function p1({
    viewport: n = {}
}, {
    viewport: t = {}
} = {}) {
    return i => n[i] !== t[i]
}
const m1 = {
        inView: {
            Feature: d1
        },
        tap: {
            Feature: a1
        },
        focus: {
            Feature: o1
        },
        hover: {
            Feature: s1
        }
    },
    _1 = {
        layout: {
            ProjectionNode: i_,
            MeasureLayout: v_
        }
    },
    g1 = { ...Vb,
        ...m1,
        ...r1,
        ..._1
    },
    At = Ib(g1, Nb);

function v1() {
    !nh.current && Om();
    const [n] = A.useState(Ja.current);
    return n
}
const As = n => n === "hi" ? "mr-IN" : "en-IN";

function Xi(n, t = 0) {
    const i = new Date(n + "T12:00:00Z");
    return i.setUTCDate(i.getUTCDate() + t), i
}

function Sr(n, t, i) {
    return new Intl.DateTimeFormat(t, {
        day: "numeric",
        month: "long",
        timeZone: "UTC",
        ...i
    }).format(n)
}

function sc({
    date: n,
    timezone: t,
    schedule: i
}) {
    const r = Date.parse(n + "T" + i.times.weddingCeremony + ":00Z"),
        s = new Intl.DateTimeFormat("en-GB", {
            timeZone: t,
            year: "numeric",
            month: "numeric",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
            hourCycle: "h23"
        }),
        a = u => {
            const h = Object.fromEntries(s.formatToParts(u).map(({
                type: f,
                value: p
            }) => [f, Number(p)]));
            return Date.UTC(h.year, h.month - 1, h.day, h.hour, h.minute) - u
        },
        l = r - a(r);
    return r - a(l)
}

function jd(n, t = Date.now()) {
    const i = Math.max(0, Math.ceil((n - t) / 1e3));
    return {
        days: Math.floor(i / 86400),
        hours: Math.floor(i / 3600) % 24,
        minutes: Math.floor(i / 60) % 60,
        seconds: i % 60
    }
}

function y_(n, t) {
    var i;
    return {
        names: n.names,
        parents: n.parents,
        joiner: n.joiner,
        venueName: n.venue.name,
        venueCity: n.venue.city,
        venueRegion: n.venue.region,
        ...(i = n.localized) == null ? void 0 : i[t]
    }
}

function y1(n, t, i, r = {}) {
    const s = y_(n, t),
        a = As(t),
        l = Xi(n.date),
        u = {
            couple: s.names.join(s.joiner),
            venueName: s.venueName,
            venueCity: s.venueCity,
            venueRegion: s.venueRegion,
            weddingFull: Sr(l, a, {
                weekday: "long",
                year: "numeric"
            }),
            weddingWeekday: Sr(l, a, {
                weekday: "long"
            }),
            weddingDay: Sr(l, a),
            welcomeDay: Sr(Xi(n.date, -1), a),
            replyByDate: Sr(Xi(n.rsvp.replyBy), a, {
                year: "numeric"
            }),
            ...r
        };
    return i == null ? void 0 : i.replace(/\{(\w+)\}/g, (h, f) => u[f] ?? h)
}

function x1(n, t, i) {
    var s, a;
    const r = ((s = n.copy[t]) == null ? void 0 : s[i]) ??((a = n.copy[n.languages[0].code]) == null ? void 0 : a[i]);
    return y1(n, t, r)
}
const x_ = A.createContext(null);

function w1({
    children: n
}) {
    const [t, i] = A.useState(et.languages[0].code);
    A.useEffect(() => {
        document.documentElement.lang = t === "hi" ? "mr" : t
    }, [t]);
    const r = y_(et, t),
        s = a => x1(et, t, a);
    return w.jsx(x_.Provider, {
        value: {
            language: t,
            setLanguage: i,
            t: s,
            details: r
        },
        children: n
    })
}

function oe() {
    return A.useContext(x_)
}

function w_(n) {
    return Sr(Xi(et.date), As(n), {
        year: "numeric"
    })
}
async function b1(n) {
    var r, s, a, l, u;
    if (et.rsvp.endpoint) {
        if (!(await fetch(et.rsvp.endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify({
                    fields: {
                        guestName: ((s = (r = n.adults) == null ? void 0 : r[0]) == null ? void 0 : s.name) || "",
                        mobileNumber: ((l = (a = n.adults) == null ? void 0 : a[0]) == null ? void 0 : l.phone) || "",
                        attendance: n.attendance,
                        familyGuestCount: String(((u = n.adults) == null ? void 0 : u.length) || 1),
                        message: n.message || "",
                        adultNames: (n.adults || []).map(f => f.name).join(", ")
                    }
                })
            })).ok) throw new Error("RSVP request failed");
        return
    }
    const t = "fresco-rsvps:" + et.names.join("-") + ":" + et.date,
        i = JSON.parse(localStorage.getItem(t) ?? "[]");
    localStorage.setItem(t, JSON.stringify([...i, n]))
}
async function T1(n) {
    await n.resume();
    const t = n.currentTime,
        i = n.createGain();
    i.gain.setValueAtTime(.23, t);
    const r = n.createDynamicsCompressor();
    r.threshold.value = -14, i.connect(r), r.connect(n.destination), [
        [1, 1, 3.8],
        [2.01, .55, 2.9],
        [2.76, .28, 2.2],
        [4.07, .18, 1.5],
        [5.43, .09, 1.1],
        [7.9, .035, .65]
    ].forEach(([p, m, g]) => {
        const v = n.createOscillator(),
            x = n.createGain();
        v.type = "sine", v.frequency.setValueAtTime(520 * p, t), v.frequency.exponentialRampToValueAtTime(518 * p, t + g), x.gain.setValueAtTime(1e-4, t), x.gain.exponentialRampToValueAtTime(m, t + .004), x.gain.exponentialRampToValueAtTime(1e-4, t + g), v.connect(x), x.connect(i), v.start(t), v.stop(t + g + .08), v.onended = () => {
            v.disconnect(), x.disconnect()
        }
    });
    const a = n.createBuffer(1, Math.floor(n.sampleRate * .035), n.sampleRate),
        l = a.getChannelData(0);
    for (let p = 0; p < l.length; p++) l[p] = (Math.random() * 2 - 1) * Math.exp(-p / (n.sampleRate * .006));
    const u = n.createBufferSource();
    u.buffer = a;
    const h = n.createBiquadFilter();
    h.type = "highpass", h.frequency.value = 1800;
    const f = n.createGain();
    f.gain.value = .065, u.connect(h), h.connect(f), f.connect(i), u.start(t), u.onended = () => {
        u.disconnect(), h.disconnect(), f.disconnect()
    }, setTimeout(() => {
        i.disconnect(), r.disconnect()
    }, 4300)
}

function P1() {
    const {
        t: n
    } = oe(), t = A.useRef(null), i = A.useRef(null), r = A.useRef(null), s = A.useRef(0), [a, l] = A.useState(0), [u, h] = A.useState("idle");
    A.useEffect(() => () => {
        var p, m;
        (p = i.current) == null || p.cancel(), (m = r.current) == null || m.close().catch(() => {})
    }, []);
    const f = () => {
        var x;
        if (performance.now() - s.current < 180) return;
        s.current = performance.now(), l(y => y + 1);
        const p = t.current,
            m = getComputedStyle(p).transform;
        (x = i.current) == null || x.cancel();
        const g = matchMedia("(prefers-reduced-motion: reduce)").matches;
        i.current = p.animate(g ?[{
            transform: "scale(1)"
        }, {
            transform: "scale(1.04)"
        }, {
            transform: "scale(1)"
        }] : [{
            transform: m
        }, {
            transform: "rotate(25deg)"
        }, {
            transform: "rotate(-21deg)"
        }, {
            transform: "rotate(16deg)"
        }, {
            transform: "rotate(-11deg)"
        }, {
            transform: "rotate(7deg)"
        }, {
            transform: "rotate(-4deg)"
        }, {
            transform: "rotate(1deg)"
        }, {
            transform: "rotate(0deg)"
        }], {
            duration: g ? 250 : 3e3,
            easing: "ease-in-out"
        });
        const v = window.AudioContext || window.webkitAudioContext;
        if (!v) {
            h("unavailable");
            return
        }
        try {
            r.current || (r.current = new v), T1(r.current).then(() => h("running")).catch(() => h("unavailable"))
        } catch {
            h("unavailable")
        }
    };
    return w.jsxs("button", {
        ref: t,
        type: "button",
        className: "temple-bell",
        "aria-label": n("bell.ring"),
        title: n("bell.hint"),
        "data-rings": a,
        "data-sound-state": u,
        onClick: p => {
            p.stopPropagation(), f()
        },
        children: [w.jsx("img", {
            src: "/all-invite/vrindavan/resources/art/temple-bell-v3.webp",
            alt: "",
            draggable: !1
        }), w.jsx("span", {
            className: "bell-hint",
            "aria-hidden": "true",
            children: n("bell.hint")
        }), u === "unavailable" && w.jsx("span", {
            className: "sr-only",
            role: "status",
            children: n("bell.unavailable")
        })]
    })
}
const Jr = et.media.introVideo,
    Bd = et.media.heroVideo,
    Vd = et.media.confirmationVideo;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S1 = n => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    b_ = (...n) => n.filter((t, i, r) => !!t && t.trim() !== "" && r.indexOf(t) === i).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var C1 = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M1 = A.forwardRef(({
    color: n = "currentColor",
    size: t = 24,
    strokeWidth: i = 2,
    absoluteStrokeWidth: r,
    className: s = "",
    children: a,
    iconNode: l,
    ...u
}, h) => A.createElement("svg", {
    ref: h,
    ...C1,
    width: t,
    height: t,
    stroke: n,
    strokeWidth: r ? Number(i) * 24 / Number(t) : i,
    className: b_("lucide", s),
    ...u
}, [...l.map(([f, p]) => A.createElement(f, p)), ...Array.isArray(a) ? a : [a]]));
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ti = (n, t) => {
    const i = A.forwardRef(({
        className: r,
        ...s
    }, a) => A.createElement(M1, {
        ref: a,
        iconNode: t,
        className: b_(`lucide-${S1(n)}`, r),
        ...s
    }));
    return i.displayName = `${n}`, i
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k1 = ti("ArrowDown", [
    ["path", {
        d: "M12 5v14",
        key: "s699le"
    }],
    ["path", {
        d: "m19 12-7 7-7-7",
        key: "1idqje"
    }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L1 = ti("ArrowLeft", [
    ["path", {
        d: "m12 19-7-7 7-7",
        key: "1l729n"
    }],
    ["path", {
        d: "M19 12H5",
        key: "x3x0zl"
    }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const E1 = ti("ArrowRight", [
    ["path", {
        d: "M5 12h14",
        key: "1ays0h"
    }],
    ["path", {
        d: "m12 5 7 7-7 7",
        key: "xquz4c"
    }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A1 = ti("CalendarPlus", [
    ["path", {
        d: "M8 2v4",
        key: "1cmpym"
    }],
    ["path", {
        d: "M16 2v4",
        key: "4m81vk"
    }],
    ["path", {
        d: "M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8",
        key: "3spt84"
    }],
    ["path", {
        d: "M3 10h18",
        key: "8toen8"
    }],
    ["path", {
        d: "M16 19h6",
        key: "xwg31i"
    }],
    ["path", {
        d: "M19 16v6",
        key: "tddt3s"
    }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T_ = ti("ChevronDown", [
    ["path", {
        d: "m6 9 6 6 6-6",
        key: "qrunsl"
    }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R1 = ti("Circle", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D1 = ti("Minus", [
    ["path", {
        d: "M5 12h14",
        key: "1ays0h"
    }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O1 = ti("Plus", [
    ["path", {
        d: "M5 12h14",
        key: "1ays0h"
    }],
    ["path", {
        d: "M12 5v14",
        key: "s699le"
    }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const I1 = ti("Send", [
    ["path", {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
    }],
    ["path", {
        d: "m21.854 2.147-10.94 10.939",
        key: "12cjpa"
    }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N1 = ti("Volume2", [
    ["path", {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
    }],
    ["path", {
        d: "M16 9a5 5 0 0 1 0 6",
        key: "1q6k2b"
    }],
    ["path", {
        d: "M19.364 18.364a9 9 0 0 0 0-12.728",
        key: "ijwkga"
    }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z1 = ti("VolumeX", [
    ["path", {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
    }],
    ["line", {
        x1: "22",
        x2: "16",
        y1: "9",
        y2: "15",
        key: "1ewh16"
    }],
    ["line", {
        x1: "16",
        x2: "22",
        y1: "9",
        y2: "15",
        key: "5ykzw1"
    }]
]);

function Ri(n, t, {
    checkForDefaultPrevented: i = !0
} = {}) {
    return function(s) {
        if (n == null || n(s), i === !1 || !s.defaultPrevented) return t == null ? void 0 : t(s)
    }
}

function Fd(n, t) {
    if (typeof n == "function") return n(t);
    n != null && (n.current = t)
}

function P_(...n) {
    return t => {
        let i = !1;
        const r = n.map(s => {
            const a = Fd(s, t);
            return !i && typeof a == "function" && (i = !0), a
        });
        if (i) return () => {
            for (let s = 0; s < r.length; s++) {
                const a = r[s];
                typeof a == "function" ? a() : Fd(n[s], null)
            }
        }
    }
}

function Br(...n) {
    return A.useCallback(P_(...n), n)
}

function bl(n, t = []) {
    let i = [];

    function r(a, l) {
        const u = A.createContext(l),
            h = i.length;
        i = [...i, l];
        const f = m => {
            var S;
            const {
                scope: g,
                children: v,
                ...x
            } = m, y = ((S = g == null ? void 0 : g[n]) == null ? void 0 : S[h]) || u, T = A.useMemo(() => x, Object.values(x));
            return w.jsx(y.Provider, {
                value: T,
                children: v
            })
        };
        f.displayName = a + "Provider";

        function p(m, g) {
            var y;
            const v = ((y = g == null ? void 0 : g[n]) == null ? void 0 : y[h]) || u,
                x = A.useContext(v);
            if (x) return x;
            if (l !== void 0) return l;
            throw new Error(`\`${m}\` must be used within \`${a}\``)
        }
        return [f, p]
    }
    const s = () => {
        const a = i.map(l => A.createContext(l));
        return function(u) {
            const h = (u == null ? void 0 : u[n]) || a;
            return A.useMemo(() => ({
                [`__scope${n}`]: { ...u,
                    [n]: h
                }
            }), [u, h])
        }
    };
    return s.scopeName = n, [r, j1(s, ...t)]
}

function j1(...n) {
    const t = n[0];
    if (n.length === 1) return t;
    const i = () => {
        const r = n.map(s => ({
            useScope: s(),
            scopeName: s.scopeName
        }));
        return function(a) {
            const l = r.reduce((u, {
                useScope: h,
                scopeName: f
            }) => {
                const m = h(a)[`__scope${f}`];
                return { ...u,
                    ...m
                }
            }, {});
            return A.useMemo(() => ({
                [`__scope${t.scopeName}`]: l
            }), [l])
        }
    };
    return i.scopeName = t.scopeName, i
}
var B1 = gy();

function oc(n) {
    const t = V1(n),
        i = A.forwardRef((r, s) => {
            const {
                children: a,
                ...l
            } = r, u = A.Children.toArray(a), h = u.find(Z1);
            if (h) {
                const f = h.props.children,
                    p = u.map(m => m === h ? A.Children.count(f) > 1 ? A.Children.only(null) : A.isValidElement(f) ? f.props.children : null : m);
                return w.jsx(t, { ...l,
                    ref: s,
                    children: A.isValidElement(f) ? A.cloneElement(f, void 0, p) : null
                })
            }
            return w.jsx(t, { ...l,
                ref: s,
                children: a
            })
        });
    return i.displayName = `${n}.Slot`, i
}

function V1(n) {
    const t = A.forwardRef((i, r) => {
        const {
            children: s,
            ...a
        } = i;
        if (A.isValidElement(s)) {
            const l = U1(s),
                u = W1(a, s.props);
            return s.type !== A.Fragment && (u.ref = r ? P_(r, l) : l), A.cloneElement(s, u)
        }
        return A.Children.count(s) > 1 ? A.Children.only(null) : null
    });
    return t.displayName = `${n}.SlotClone`, t
}
var F1 = Symbol("radix.slottable");

function Z1(n) {
    return A.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === F1
}

function W1(n, t) {
    const i = { ...t
    };
    for (const r in t) {
        const s = n[r],
            a = t[r];
        /^on[A-Z]/.test(r) ? s && a ? i[r] = (...u) => {
            const h = a(...u);
            return s(...u), h
        } : s && (i[r] = s) : r === "style" ? i[r] = { ...s,
            ...a
        } : r === "className" && (i[r] = [s, a].filter(Boolean).join(" "))
    }
    return { ...n,
        ...i
    }
}

function U1(n) {
    var r, s;
    let t = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get,
        i = t && "isReactWarning" in t && t.isReactWarning;
    return i ? n.ref : (t = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, i = t && "isReactWarning" in t && t.isReactWarning, i ? n.props.ref : n.props.ref || n.ref)
}
var H1 = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"],
    Rs = H1.reduce((n, t) => {
        const i = oc(`Primitive.${t}`),
            r = A.forwardRef((s, a) => {
                const {
                    asChild: l,
                    ...u
                } = s, h = l ? i : t;
                return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), w.jsx(h, { ...u,
                    ref: a
                })
            });
        return r.displayName = `Primitive.${t}`, { ...n,
            [t]: r
        }
    }, {});

function G1(n) {
    const t = n + "CollectionProvider",
        [i, r] = bl(t),
        [s, a] = i(t, {
            collectionRef: {
                current: null
            },
            itemMap: new Map
        }),
        l = y => {
            const {
                scope: T,
                children: S
            } = y, M = _r.useRef(null), C = _r.useRef(new Map).current;
            return w.jsx(s, {
                scope: T,
                itemMap: C,
                collectionRef: M,
                children: S
            })
        };
    l.displayName = t;
    const u = n + "CollectionSlot",
        h = oc(u),
        f = _r.forwardRef((y, T) => {
            const {
                scope: S,
                children: M
            } = y, C = a(u, S), P = Br(T, C.collectionRef);
            return w.jsx(h, {
                ref: P,
                children: M
            })
        });
    f.displayName = u;
    const p = n + "CollectionItemSlot",
        m = "data-radix-collection-item",
        g = oc(p),
        v = _r.forwardRef((y, T) => {
            const {
                scope: S,
                children: M,
                ...C
            } = y, P = _r.useRef(null), R = Br(T, P), N = a(p, S);
            return _r.useEffect(() => (N.itemMap.set(P, {
                ref: P,
                ...C
            }), () => void N.itemMap.delete(P))), w.jsx(g, {
                [m]: "",
                ref: R,
                children: M
            })
        });
    v.displayName = p;

    function x(y) {
        const T = a(n + "CollectionConsumer", y);
        return _r.useCallback(() => {
            const M = T.collectionRef.current;
            if (!M) return [];
            const C = Array.from(M.querySelectorAll(`[${m}]`));
            return Array.from(T.itemMap.values()).sort((N, D) => C.indexOf(N.ref.current) - C.indexOf(D.ref.current))
        }, [T.collectionRef, T.itemMap])
    }
    return [{
        Provider: l,
        Slot: f,
        ItemSlot: v
    }, x, r]
}
var ko = globalThis != null && globalThis.document ? A.useLayoutEffect : () => {},
    $1 = Dp[" useId ".trim().toString()] || (() => {}),
    Y1 = 0;

function q1(n) {
    const [t, i] = A.useState($1());
    return ko(() => {
        i(r => r ?? String(Y1++))
    }, [n]), t ? `radix-${t}` : ""
}

function X1(n) {
    const t = A.useRef(n);
    return A.useEffect(() => {
        t.current = n
    }), A.useMemo(() => (...i) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...i)
    }, [])
}
var K1 = Dp[" useInsertionEffect ".trim().toString()] || ko;

function S_({
    prop: n,
    defaultProp: t,
    onChange: i = () => {},
    caller: r
}) {
    const [s, a, l] = J1({
        defaultProp: t,
        onChange: i
    }), u = n !== void 0, h = u ? n : s; {
        const p = A.useRef(n !== void 0);
        A.useEffect(() => {
            const m = p.current;
            m !== u && console.warn(`${r} is changing from ${m?"controlled":"uncontrolled"} to ${u?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), p.current = u
        }, [u, r])
    }
    const f = A.useCallback(p => {
        var m;
        if (u) {
            const g = Q1(p) ? p(n) : p;
            g !== n && ((m = l.current) == null || m.call(l, g))
        } else a(p)
    }, [u, n, a, l]);
    return [h, f]
}

function J1({
    defaultProp: n,
    onChange: t
}) {
    const [i, r] = A.useState(n), s = A.useRef(i), a = A.useRef(t);
    return K1(() => {
        a.current = t
    }, [t]), A.useEffect(() => {
        var l;
        s.current !== i && ((l = a.current) == null || l.call(a, i), s.current = i)
    }, [i, s]), [i, r, a]
}

function Q1(n) {
    return typeof n == "function"
}
var tT = A.createContext(void 0);

function C_(n) {
    const t = A.useContext(tT);
    return n || t || "ltr"
}
var pu = "rovingFocusGroup.onEntryFocus",
    eT = {
        bubbles: !1,
        cancelable: !0
    },
    Zo = "RovingFocusGroup",
    [ac, M_, nT] = G1(Zo),
    [iT, k_] = bl(Zo, [nT]),
    [rT, sT] = iT(Zo),
    L_ = A.forwardRef((n, t) => w.jsx(ac.Provider, {
        scope: n.__scopeRovingFocusGroup,
        children: w.jsx(ac.Slot, {
            scope: n.__scopeRovingFocusGroup,
            children: w.jsx(oT, { ...n,
                ref: t
            })
        })
    }));
L_.displayName = Zo;
var oT = A.forwardRef((n, t) => {
        const {
            __scopeRovingFocusGroup: i,
            orientation: r,
            loop: s = !1,
            dir: a,
            currentTabStopId: l,
            defaultCurrentTabStopId: u,
            onCurrentTabStopIdChange: h,
            onEntryFocus: f,
            preventScrollOnEntryFocus: p = !1,
            ...m
        } = n, g = A.useRef(null), v = Br(t, g), x = C_(a), [y, T] = S_({
            prop: l,
            defaultProp: u ?? null,
            onChange: h,
            caller: Zo
        }), [S, M] = A.useState(!1), C = X1(f), P = M_(i), R = A.useRef(!1), [N, D] = A.useState(0);
        return A.useEffect(() => {
            const O = g.current;
            if (O) return O.addEventListener(pu, C), () => O.removeEventListener(pu, C)
        }, [C]), w.jsx(rT, {
            scope: i,
            orientation: r,
            dir: x,
            loop: s,
            currentTabStopId: y,
            onItemFocus: A.useCallback(O => T(O), [T]),
            onItemShiftTab: A.useCallback(() => M(!0), []),
            onFocusableItemAdd: A.useCallback(() => D(O => O + 1), []),
            onFocusableItemRemove: A.useCallback(() => D(O => O - 1), []),
            children: w.jsx(Rs.div, {
                tabIndex: S || N === 0 ? -1 : 0,
                "data-orientation": r,
                ...m,
                ref: v,
                style: {
                    outline: "none",
                    ...n.style
                },
                onMouseDown: Ri(n.onMouseDown, () => {
                    R.current = !0
                }),
                onFocus: Ri(n.onFocus, O => {
                    const z = !R.current;
                    if (O.target === O.currentTarget && z && !S) {
                        const j = new CustomEvent(pu, eT);
                        if (O.currentTarget.dispatchEvent(j), !j.defaultPrevented) {
                            const Z = P().filter(H => H.focusable),
                                F = Z.find(H => H.active),
                                K = Z.find(H => H.id === y),
                                nt = [F, K, ...Z].filter(Boolean).map(H => H.ref.current);
                            R_(nt, p)
                        }
                    }
                    R.current = !1
                }),
                onBlur: Ri(n.onBlur, () => M(!1))
            })
        })
    }),
    E_ = "RovingFocusGroupItem",
    A_ = A.forwardRef((n, t) => {
        const {
            __scopeRovingFocusGroup: i,
            focusable: r = !0,
            active: s = !1,
            tabStopId: a,
            children: l,
            ...u
        } = n, h = q1(), f = a || h, p = sT(E_, i), m = p.currentTabStopId === f, g = M_(i), {
            onFocusableItemAdd: v,
            onFocusableItemRemove: x,
            currentTabStopId: y
        } = p;
        return A.useEffect(() => {
            if (r) return v(), () => x()
        }, [r, v, x]), w.jsx(ac.ItemSlot, {
            scope: i,
            id: f,
            focusable: r,
            active: s,
            children: w.jsx(Rs.span, {
                tabIndex: m ? 0 : -1,
                "data-orientation": p.orientation,
                ...u,
                ref: t,
                onMouseDown: Ri(n.onMouseDown, T => {
                    r ? p.onItemFocus(f) : T.preventDefault()
                }),
                onFocus: Ri(n.onFocus, () => p.onItemFocus(f)),
                onKeyDown: Ri(n.onKeyDown, T => {
                    if (T.key === "Tab" && T.shiftKey) {
                        p.onItemShiftTab();
                        return
                    }
                    if (T.target !== T.currentTarget) return;
                    const S = uT(T, p.orientation, p.dir);
                    if (S !== void 0) {
                        if (T.metaKey || T.ctrlKey || T.altKey || T.shiftKey) return;
                        T.preventDefault();
                        let C = g().filter(P => P.focusable).map(P => P.ref.current);
                        if (S === "last") C.reverse();
                        else if (S === "prev" || S === "next") {
                            S === "prev" && C.reverse();
                            const P = C.indexOf(T.currentTarget);
                            C = p.loop ? cT(C, P + 1) : C.slice(P + 1)
                        }
                        setTimeout(() => R_(C))
                    }
                }),
                children: typeof l == "function" ? l({
                    isCurrentTabStop: m,
                    hasTabStop: y != null
                }) : l
            })
        })
    });
A_.displayName = E_;
var aT = {
    ArrowLeft: "prev",
    ArrowUp: "prev",
    ArrowRight: "next",
    ArrowDown: "next",
    PageUp: "first",
    Home: "first",
    PageDown: "last",
    End: "last"
};

function lT(n, t) {
    return t !== "rtl" ? n : n === "ArrowLeft" ? "ArrowRight" : n === "ArrowRight" ? "ArrowLeft" : n
}

function uT(n, t, i) {
    const r = lT(n.key, i);
    if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return aT[r]
}

function R_(n, t = !1) {
    const i = document.activeElement;
    for (const r of n)
        if (r === i || (r.focus({
                preventScroll: t
            }), document.activeElement !== i)) return
}

function cT(n, t) {
    return n.map((i, r) => n[(t + r) % n.length])
}
var hT = L_,
    fT = A_;

function dT(n) {
    const [t, i] = A.useState(void 0);
    return ko(() => {
        if (n) {
            i({
                width: n.offsetWidth,
                height: n.offsetHeight
            });
            const r = new ResizeObserver(s => {
                if (!Array.isArray(s) || !s.length) return;
                const a = s[0];
                let l, u;
                if ("borderBoxSize" in a) {
                    const h = a.borderBoxSize,
                        f = Array.isArray(h) ? h[0] : h;
                    l = f.inlineSize, u = f.blockSize
                } else l = n.offsetWidth, u = n.offsetHeight;
                i({
                    width: l,
                    height: u
                })
            });
            return r.observe(n, {
                box: "border-box"
            }), () => r.unobserve(n)
        } else i(void 0)
    }, [n]), t
}

function pT(n) {
    const t = A.useRef({
        value: n,
        previous: n
    });
    return A.useMemo(() => (t.current.value !== n && (t.current.previous = t.current.value, t.current.value = n), t.current.previous), [n])
}

function mT(n, t) {
    return A.useReducer((i, r) => t[i][r] ?? i, n)
}
var D_ = n => {
    const {
        present: t,
        children: i
    } = n, r = _T(t), s = typeof i == "function" ? i({
        present: r.isPresent
    }) : A.Children.only(i), a = Br(r.ref, gT(s));
    return typeof i == "function" || r.isPresent ? A.cloneElement(s, {
        ref: a
    }) : null
};
D_.displayName = "Presence";

function _T(n) {
    const [t, i] = A.useState(), r = A.useRef(null), s = A.useRef(n), a = A.useRef("none"), l = n ? "mounted" : "unmounted", [u, h] = mT(l, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return A.useEffect(() => {
        const f = da(r.current);
        a.current = u === "mounted" ? f : "none"
    }, [u]), ko(() => {
        const f = r.current,
            p = s.current;
        if (p !== n) {
            const g = a.current,
                v = da(f);
            n ? h("MOUNT") : v === "none" || (f == null ? void 0 : f.display) === "none" ? h("UNMOUNT") : h(p && g !== v ? "ANIMATION_OUT" : "UNMOUNT"), s.current = n
        }
    }, [n, h]), ko(() => {
        if (t) {
            let f;
            const p = t.ownerDocument.defaultView ?? window,
                m = v => {
                    const y = da(r.current).includes(CSS.escape(v.animationName));
                    if (v.target === t && y && (h("ANIMATION_END"), !s.current)) {
                        const T = t.style.animationFillMode;
                        t.style.animationFillMode = "forwards", f = p.setTimeout(() => {
                            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = T)
                        })
                    }
                },
                g = v => {
                    v.target === t && (a.current = da(r.current))
                };
            return t.addEventListener("animationstart", g), t.addEventListener("animationcancel", m), t.addEventListener("animationend", m), () => {
                p.clearTimeout(f), t.removeEventListener("animationstart", g), t.removeEventListener("animationcancel", m), t.removeEventListener("animationend", m)
            }
        } else h("ANIMATION_END")
    }, [t, h]), {
        isPresent: ["mounted", "unmountSuspended"].includes(u),
        ref: A.useCallback(f => {
            r.current = f ? getComputedStyle(f) : null, i(f)
        }, [])
    }
}

function da(n) {
    return (n == null ? void 0 : n.animationName) || "none"
}

function gT(n) {
    var r, s;
    let t = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get,
        i = t && "isReactWarning" in t && t.isReactWarning;
    return i ? n.ref : (t = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, i = t && "isReactWarning" in t && t.isReactWarning, i ? n.props.ref : n.props.ref || n.ref)
}
var ah = "Radio",
    [vT, O_] = bl(ah),
    [yT, xT] = vT(ah),
    I_ = A.forwardRef((n, t) => {
        const {
            __scopeRadio: i,
            name: r,
            checked: s = !1,
            required: a,
            disabled: l,
            value: u = "on",
            onCheck: h,
            form: f,
            ...p
        } = n, [m, g] = A.useState(null), v = Br(t, T => g(T)), x = A.useRef(!1), y = m ? f || !!m.closest("form") : !0;
        return w.jsxs(yT, {
            scope: i,
            checked: s,
            disabled: l,
            children: [w.jsx(Rs.button, {
                type: "button",
                role: "radio",
                "aria-checked": s,
                "data-state": B_(s),
                "data-disabled": l ? "" : void 0,
                disabled: l,
                value: u,
                ...p,
                ref: v,
                onClick: Ri(n.onClick, T => {
                    s || h == null || h(), y && (x.current = T.isPropagationStopped(), x.current || T.stopPropagation())
                })
            }), y && w.jsx(j_, {
                control: m,
                bubbles: !x.current,
                name: r,
                value: u,
                checked: s,
                required: a,
                disabled: l,
                form: f,
                style: {
                    transform: "translateX(-100%)"
                }
            })]
        })
    });
I_.displayName = ah;
var N_ = "RadioIndicator",
    z_ = A.forwardRef((n, t) => {
        const {
            __scopeRadio: i,
            forceMount: r,
            ...s
        } = n, a = xT(N_, i);
        return w.jsx(D_, {
            present: r || a.checked,
            children: w.jsx(Rs.span, {
                "data-state": B_(a.checked),
                "data-disabled": a.disabled ? "" : void 0,
                ...s,
                ref: t
            })
        })
    });
z_.displayName = N_;
var wT = "RadioBubbleInput",
    j_ = A.forwardRef(({
        __scopeRadio: n,
        control: t,
        checked: i,
        bubbles: r = !0,
        ...s
    }, a) => {
        const l = A.useRef(null),
            u = Br(l, a),
            h = pT(i),
            f = dT(t);
        return A.useEffect(() => {
            const p = l.current;
            if (!p) return;
            const m = window.HTMLInputElement.prototype,
                v = Object.getOwnPropertyDescriptor(m, "checked").set;
            if (h !== i && v) {
                const x = new Event("click", {
                    bubbles: r
                });
                v.call(p, i), p.dispatchEvent(x)
            }
        }, [h, i, r]), w.jsx(Rs.input, {
            type: "radio",
            "aria-hidden": !0,
            defaultChecked: i,
            ...s,
            tabIndex: -1,
            ref: u,
            style: { ...s.style,
                ...f,
                position: "absolute",
                pointerEvents: "none",
                opacity: 0,
                margin: 0
            }
        })
    });
j_.displayName = wT;

function B_(n) {
    return n ? "checked" : "unchecked"
}
var bT = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
    Tl = "RadioGroup",
    [TT] = bl(Tl, [k_, O_]),
    V_ = k_(),
    F_ = O_(),
    [PT, ST] = TT(Tl),
    Z_ = A.forwardRef((n, t) => {
        const {
            __scopeRadioGroup: i,
            name: r,
            defaultValue: s,
            value: a,
            required: l = !1,
            disabled: u = !1,
            orientation: h,
            dir: f,
            loop: p = !0,
            onValueChange: m,
            ...g
        } = n, v = V_(i), x = C_(f), [y, T] = S_({
            prop: a,
            defaultProp: s ?? null,
            onChange: m,
            caller: Tl
        });
        return w.jsx(PT, {
            scope: i,
            name: r,
            required: l,
            disabled: u,
            value: y,
            onValueChange: T,
            children: w.jsx(hT, {
                asChild: !0,
                ...v,
                orientation: h,
                dir: x,
                loop: p,
                children: w.jsx(Rs.div, {
                    role: "radiogroup",
                    "aria-required": l,
                    "aria-orientation": h,
                    "data-disabled": u ? "" : void 0,
                    dir: x,
                    ...g,
                    ref: t
                })
            })
        })
    });
Z_.displayName = Tl;
var W_ = "RadioGroupItem",
    U_ = A.forwardRef((n, t) => {
        const {
            __scopeRadioGroup: i,
            disabled: r,
            ...s
        } = n, a = ST(W_, i), l = a.disabled || r, u = V_(i), h = F_(i), f = A.useRef(null), p = Br(t, f), m = a.value === s.value, g = A.useRef(!1);
        return A.useEffect(() => {
            const v = y => {
                    bT.includes(y.key) && (g.current = !0)
                },
                x = () => g.current = !1;
            return document.addEventListener("keydown", v), document.addEventListener("keyup", x), () => {
                document.removeEventListener("keydown", v), document.removeEventListener("keyup", x)
            }
        }, []), w.jsx(fT, {
            asChild: !0,
            ...u,
            focusable: !l,
            active: m,
            children: w.jsx(I_, {
                disabled: l,
                required: a.required,
                checked: m,
                ...h,
                ...s,
                name: a.name,
                ref: p,
                onCheck: () => a.onValueChange(s.value),
                onKeyDown: Ri(v => {
                    v.key === "Enter" && v.preventDefault()
                }),
                onFocus: Ri(s.onFocus, () => {
                    var v;
                    g.current && ((v = f.current) == null || v.click())
                })
            })
        })
    });
U_.displayName = W_;
var CT = "RadioGroupIndicator",
    H_ = A.forwardRef((n, t) => {
        const {
            __scopeRadioGroup: i,
            ...r
        } = n, s = F_(i);
        return w.jsx(z_, { ...s,
            ...r,
            ref: t
        })
    });
H_.displayName = CT;
var MT = Z_,
    kT = U_,
    LT = H_;
const Ds = (...n) => n.filter(Boolean).join(" ");

function ET(n) {
    return w.jsx(MT, { ...n
    })
}

function Zd({
    className: n,
    ...t
}) {
    return w.jsx(kT, { ...t,
        className: Ds("aspect-square h-4 w-4 rounded-full border ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", n),
        children: w.jsx(LT, {
            className: "flex items-center justify-center",
            children: w.jsx(R1, {
                className: "h-1.5 w-1.5 fill-current text-current"
            })
        })
    })
}

function mu({
    className: n,
    ...t
}) {
    return w.jsx("input", { ...t,
        "aria-label": t.placeholder,
        className: Ds("flex w-full border ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50", n)
    })
}

function AT({
    className: n,
    ...t
}) {
    return w.jsx("textarea", { ...t,
        "aria-label": t.placeholder,
        className: Ds("flex w-full border ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50", n)
    })
}

function G_({
    className: n,
    variant: t,
    ...i
}) {
    return w.jsx("button", { ...i,
        className: Ds("inline-flex items-center justify-center gap-2 font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", t === "outline" && "h-10 rounded-md border bg-background px-4 py-2 text-sm", n)
    })
}

function $_(n, t, i, r) {
    return Sr(Xi(t, n.dayOffset), As(i), r)
}

function il(n, t) {
    return t === "hi" ? n.labelHi ?? n.label : n.label
}

function lh(n, t) {
    if (!n) return "";
    const [i, r] = n.split(":").map(Number);
    return new Intl.DateTimeFormat(As(t), {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "UTC"
    }).format(new Date(Date.UTC(2e3, 0, 1, i, r)))
}
const Y_ = n => n.mapQuery || [n.venue, n.address].filter(Boolean).join(", "),
    lc = "https://www.google.com/maps";

function q_(n) {
    return lc + "/search/?" + new URLSearchParams({
        api: "1",
        query: Y_(n)
    })
}

function RT(n, t) {
    const i = Y_(n);
    return t ? lc + "/embed/v1/place?" + new URLSearchParams({
        key: t,
        q: i
    }) : lc + "?" + new URLSearchParams({
        q: i,
        output: "embed",
        z: "15"
    })
}

function DT(n) {
    const t = n.trim().replace(/[०-९]/g, r => String(r.charCodeAt(0) - 2406));
    if (!/^\+?[\d().\s-]+$/.test(t)) return null;
    const i = t.replace(/\D/g, "");
    return i.length < 7 || i.length > 15 ? null : t.startsWith("+") ? "+" + i : i
}
const Wd = et.media.heroPoster,
    Ud = "/all-invite/vrindavan/resources/art/lotus-divider-v2.webp";

function X_({
    name1: n,
    name2: t,
    immediate: i = !1
}) {
    const {
        t: r,
        language: s,
        details: a
    } = oe(), l = Xi(et.date), u = Object.fromEntries(new Intl.DateTimeFormat(As(s), {
        day: "numeric",
        month: "long",
        year: "numeric",
        weekday: "long",
        timeZone: "UTC"
    }).formatToParts(l).map(({
        type: h,
        value: f
    }) => [h, f]));
    return w.jsxs(At.div, {
        className: "fresco-hero-copy relative z-20 flex flex-col items-center text-center px-6 pointer-events-none",
        initial: {
            opacity: i ? 1 : 0
        },
        animate: {
            opacity: 1
        },
        transition: {
            duration: 1.8,
            ease: [0, 0, .2, 1]
        },
        children: [w.jsxs("div", {
            className: "hindu-invocation",
            children: [w.jsx("img", {
                src: et.hero.ganeshImage,
                width: 160,
                height: 160,
                alt: "",
                "aria-hidden": "true"
            }), w.jsx("p", {
                lang: "sa-Deva",
                children: et.hero.invocation
            })]
        }), w.jsxs("h1", {
            className: "hindu-hero-names font-display text-foreground",
            "aria-label": [n, t].join(et.joiner),
            children: [w.jsxs("span", {
                className: "hindu-hero-person",
                children: [w.jsx("span", {
                    children: n
                }), w.jsx("small", {
                    className: "hindu-parent-name font-body",
                    children: a.parents.groom
                })]
            }), w.jsx("span", {
                className: "hindu-hero-ampersand",
                children: et.ampersand
            }), w.jsxs("span", {
                className: "hindu-hero-person",
                children: [w.jsx("span", {
                    children: t
                }), w.jsx("small", {
                    className: "hindu-parent-name font-body",
                    children: a.parents.bride
                })]
            })]
        }), w.jsxs("p", {
            className: "relative font-body md:text-xs tracking-[0.2em] uppercase text-foreground max-w-[260px] md:max-w-xs leading-relaxed text-[10px]",
            children: [r("hero.inviteLine1"), w.jsx("br", {}), r("hero.inviteLine2")]
        }), w.jsxs("div", {
            className: "fresco-hero-date relative mt-6 mb-3 text-foreground flex flex-col items-center",
            children: [w.jsx("img", {
                src: Ud,
                alt: "",
                "aria-hidden": !0,
                className: "pointer-events-none select-none absolute top-1/2 -translate-y-1/2 -rotate-[105deg] -left-[66px] w-[38px] max-w-none md:-left-[86px] md:w-[51px]"
            }), w.jsx("img", {
                src: Ud,
                alt: "",
                "aria-hidden": !0,
                className: "pointer-events-none select-none absolute top-1/2 -translate-y-1/2 -scale-x-100 rotate-[105deg] -right-[66px] w-[38px] max-w-none md:-right-[86px] md:w-[51px]"
            }), w.jsx("span", {
                className: "font-body text-[10px] md:text-xs tracking-[0.34em] uppercase opacity-85 pl-[0.34em]",
                children: u.month
            }), w.jsx("span", {
                className: "fresco-hero-day font-display leading-none md:text-6xl text-5xl mt-0.5",
                children: u.day
            }), w.jsx("span", {
                className: "font-body text-[9px] md:text-[10px] tracking-[0.32em] uppercase mt-0.5 opacity-80 pl-[0.32em]",
                children: u.weekday
            }), w.jsx("span", {
                className: "font-body text-[10px] md:text-xs tracking-[0.3em] uppercase mt-0 opacity-85 pl-[0.3em]",
                children: u.year
            })]
        })]
    })
}

function OT({
    name1: n,
    name2: t,
    onStarted: i
}) {
    const {
        t: r
    } = oe(), s = A.useRef(null);
    A.useEffect(() => {
        const u = s.current;
        if (!u) return;
        const h = () => {
                u.paused && u.play().catch(() => {})
            },
            f = () => {
                window.removeEventListener("pointerdown", h), window.removeEventListener("keydown", h)
            };
        return window.addEventListener("pointerdown", h, {
            passive: !0
        }), window.addEventListener("keydown", h), u.addEventListener("playing", f, {
            once: !0
        }), h(), () => {
            f(), u.removeEventListener("playing", f)
        }
    }, []);
    const a = () => {
            s.current && (s.current.playbackRate = .5)
        },
        l = () => {
            var h;
            const u = document.getElementById("countdown") || ((h = document.querySelector(".fresco-hero")) == null ? void 0 : h.nextElementSibling);
            u == null || u.scrollIntoView({
                behavior: "smooth"
            })
        };
    return w.jsxs("section", {
        className: "fresco-hero fresco-hindu-hero relative min-h-screen flex flex-col overflow-hidden bg-white",
        children: [w.jsx("div", {
            className: "absolute inset-0 overflow-hidden bg-background",
            children: Bd ? w.jsx("video", {
                ref: s,
                onLoadedMetadata: a,
                onPlay: a,
                onPlaying: i,
                src: Bd,
                poster: Wd,
                autoPlay: !0,
                muted: !0,
                loop: !0,
                playsInline: !0,
                className: "absolute inset-0 w-full h-full object-cover"
            }) : w.jsx("img", {
                src: Wd,
                alt: "",
                className: "absolute inset-0 w-full h-full object-cover vrindavan-hero-art"
            })
        }), w.jsx(X_, {
            name1: n,
            name2: t,
            immediate: !0
        }), w.jsxs("div", {
            className: "relative z-10 flex-1 flex flex-col",
            children: [w.jsx("div", {
                className: "flex-1"
            }), w.jsx(At.button, {
                onClick: l,
                "aria-label": r("hero.scroll"),
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                transition: {
                    duration: 1.5,
                    delay: 1,
                    ease: "easeOut"
                },
                className: "flex items-center justify-center cursor-pointer pb-10",
                children: w.jsx("span", {
                    className: "flex items-center justify-center w-11 h-11 rounded-full bg-background/85 border border-foreground/10 text-foreground/80 hover:text-foreground transition-colors",
                    children: w.jsx(At.div, {
                        animate: {
                            y: [0, 6, 0]
                        },
                        transition: {
                            duration: 1.5,
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        children: w.jsx(T_, {
                            className: "w-5 h-5"
                        })
                    })
                })
            })]
        })]
    })
}

function IT({
    isMuted: n,
    onToggle: t
}) {
    const {
        t: i
    } = oe();
    return w.jsx(At.button, {
        initial: {
            opacity: 0,
            scale: .8
        },
        animate: {
            opacity: 1,
            scale: 1
        },
        transition: {
            duration: .5,
            delay: 1.5
        },
        onClick: t,
        className: "hindu-music-button fixed z-40 w-12 h-12 rounded-full bg-secondary/90 backdrop-blur-sm border border-muted/30 shadow-lg flex items-center justify-center text-primary hover:bg-secondary hover:scale-110 transition-all duration-300",
        "aria-label": i(n ? "music.play" : "music.pause"),
        children: n ? w.jsx(z1, {
            className: "w-5 h-5"
        }) : w.jsx(N1, {
            className: "w-5 h-5"
        })
    })
}
const NT = "/all-invite/vrindavan/resources/art/countdown-frame-restored.webp",
    Hd = sc(et);

function zT() {
    const {
        t: n,
        language: t
    } = oe(), i = v1(), [r, s] = A.useState(() => jd(Hd));
    A.useEffect(() => {
        const l = () => s(jd(Hd)),
            u = window.setInterval(l, 1e3);
        return document.addEventListener("visibilitychange", l), () => {
            window.clearInterval(u), document.removeEventListener("visibilitychange", l)
        }
    }, []);
    const a = [{
        value: r.days,
        label: n("countdown.days"),
        unit: "days"
    }, {
        unit: "hours",
        value: r.hours,
        label: n("countdown.hours")
    }, {
        unit: "minutes",
        value: r.minutes,
        label: n("countdown.minutes")
    }, {
        unit: "seconds",
        value: r.seconds,
        label: n("countdown.seconds")
    }];
    return w.jsxs("section", {
        id: "countdown",
        className: "relative overflow-hidden pb-6 pt-[100px] md:pb-10 md:pt-[116px]",
        children: [w.jsxs(At.div, {
            initial: {
                opacity: 0,
                y: i ? 0 : 16
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .6
            },
            className: "mx-auto max-w-2xl px-6 text-center",
            children: [w.jsx("h2", {
                className: "font-display text-[34px] leading-[1.05] text-foreground md:text-[46px]",
                children: n("countdown.title")
            }), w.jsx("p", {
                className: "mt-[6px] font-body text-[15px] text-foreground md:text-[17px]",
                children: n("countdown.until").replace("{date}", w_(t))
            })]
        }), w.jsxs("div", {
            className: "fresco-countdown-frame",
            children: [w.jsx("img", {
                src: NT,
                alt: "",
                "aria-hidden": "true",
                className: "absolute inset-0 h-full w-full object-contain"
            }), w.jsx("div", {
                className: "fresco-countdown-units",
                role: "timer",
                "aria-label": n("countdown.title"),
                children: a.map(({
                    unit: l,
                    value: u,
                    label: h
                }, f) => w.jsxs(At.div, {
                    className: "fresco-countdown-unit",
                    initial: {
                        opacity: 0,
                        y: i ? 0 : 16
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .65,
                        delay: .08 + f * .04
                    },
                    children: [w.jsx("span", {
                        className: "fresco-countdown-number font-script",
                        "data-countdown-unit": l,
                        children: l === "days" ? u : String(u).padStart(2, "0")
                    }), w.jsx("span", {
                        className: "font-body",
                        children: h
                    })]
                }, l))
            })]
        })]
    })
}
const jT = "/all-invite/vrindavan/resources/assets/nubes-impasto.webp";

function BT({
    name1: n,
    name2: t
}) {
    const {
        t: i
    } = oe(), r = [i("story.p1"), i("story.p2"), i("story.p3"), i("story.p4")];
    return w.jsxs("section", {
        id: "our-story",
        className: "fresco-story relative isolate px-6 overflow-hidden",
        children: [w.jsx("div", {
            "aria-hidden": !0,
            className: "fresco-story-clouds pointer-events-none flex justify-center",
            children: w.jsx(At.div, {
                initial: {
                    opacity: 0
                },
                whileInView: {
                    opacity: 1
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: 1.2
                },
                children: w.jsx(At.img, {
                    src: jT,
                    width: 1920,
                    height: 640,
                    alt: "",
                    animate: {
                        x: [0, 18, -12, 0],
                        y: [0, -6, 4, 0],
                        scale: [1, 1.015, 1.005, 1]
                    },
                    transition: {
                        duration: 24,
                        repeat: 1 / 0,
                        ease: "easeInOut"
                    },
                    className: "fresco-story-cloud-art select-none",
                    draggable: !1
                })
            })
        }), w.jsxs("div", {
            className: "max-w-xl md:max-w-2xl mx-auto text-center",
            children: [w.jsx(At.div, {
                initial: {
                    opacity: 0,
                    y: 16
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .6
                },
                className: "fresco-story-heading",
                children: w.jsx("h2", {
                    className: "font-display text-5xl md:text-7xl text-foreground",
                    children: i("story.title")
                })
            }), w.jsx("div", {
                className: "fresco-story-paragraphs",
                children: r.map((s, a) => w.jsx(At.p, {
                    initial: {
                        opacity: 0,
                        y: 14
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .6,
                        delay: .1 + a * .08
                    },
                    className: `font-body text-[15px] md:text-[25px] leading-snug text-olive mx-auto max-w-[300px] md:max-w-[420px] ${a===1?"max-w-[316px] md:max-w-[436px]":""}`,
                    children: s
                }, a))
            }), w.jsx(At.div, {
                initial: {
                    opacity: 0,
                    y: 12
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .8,
                    delay: .3
                },
                className: "fresco-story-signature flex justify-center",
                children: w.jsxs("span", {
                    className: "font-hand inline-flex items-baseline justify-center text-[23px] md:text-[27px] leading-none text-olive",
                    children: [n, w.jsx("span", {
                        className: "mx-4 md:mx-6",
                        children: i("story.and")
                    }), t]
                })
            })]
        })]
    })
}

function VT({
    children: n
}) {
    return w.jsx("section", {
        className: "fresco-celebration-backdrop relative isolate overflow-x-clip",
        style: {
            "--celebration-texture": `url("${new URL("/all-invite/vrindavan/resources/art/wedding-navy-v3.webp",document.baseURI).href}")`
        },
        children: n
    })
}
const FT = "/all-invite/vrindavan/resources/art/kund-bright-v3.webp";

function ZT() {
    return w.jsx("div", {
        className: "relative px-6 overflow-x-clip",
        children: w.jsx("img", {
            src: FT,
            width: 1536,
            height: 1024,
            alt: "",
            "aria-hidden": "true",
            loading: "lazy",
            className: "fresco-garden-art pointer-events-none relative left-1/2 -translate-x-1/2 block w-[122vw] max-w-none md:w-[104vw]"
        })
    })
}
const WT = "/all-invite/vrindavan/resources/art/keshi-ghat-bright-v3.webp";

function UT() {
    return w.jsx("div", {
        className: "relative -mt-[125px] overflow-x-clip md:-mt-[175px]",
        children: w.jsx("img", {
            src: WT,
            width: 1774,
            height: 887,
            alt: "",
            "aria-hidden": "true",
            loading: "lazy",
            className: "pointer-events-none relative left-1/2 -translate-x-1/2 block w-[112vw] max-w-none md:w-[100vw]"
        })
    })
}

function HT() {
    const {
        t: n,
        language: t
    } = oe();
    return w.jsx("section", {
        id: "celebration",
        className: "fresco-celebration text-center text-background",
        children: w.jsxs("div", {
            className: "fresco-celebration-copy",
            children: [w.jsxs(At.header, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .6
                },
                children: [w.jsx("h2", {
                    className: "font-display text-5xl md:text-7xl text-background",
                    children: n("events.title")
                }), w.jsx("p", {
                    className: "fresco-celebration-subtitle font-body uppercase text-background/70",
                    children: n("events.celebrationSubtitle")
                })]
            }), w.jsxs(At.div, {
                className: "fresco-celebration-details",
                initial: {
                    opacity: 0,
                    y: 24
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .6,
                    delay: .1
                },
                children: [w.jsx("h3", {
                    className: "font-display text-[24px] md:text-[48px] text-background leading-tight",
                    children: n("events.weddingName1")
                }), w.jsx("p", {
                    className: "fresco-celebration-venue font-body uppercase text-background/80",
                    children: n("events.weddingName2")
                }), w.jsx("p", {
                    className: "fresco-celebration-description font-body text-background/70",
                    children: n("events.weddingDetail")
                }), w.jsxs("div", {
                    className: "fresco-celebration-date",
                    children: [w.jsx("p", {
                        className: "font-body text-xs md:text-base text-background/70 italic tracking-wide",
                        children: n("events.weddingDate")
                    }), w.jsx("p", {
                        className: "font-display text-[17px] md:text-[26px] text-background",
                        children: lh(et.schedule.times.weddingCeremony, t)
                    })]
                }), w.jsx("a", {
                    href: q_({
                        venue: et.venue.name,
                        address: et.venue.address
                    }),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "fresco-celebration-map inline-block border border-background/70 px-6 py-3 font-body text-[11px] uppercase tracking-[0.24em] text-background transition-colors duration-300 hover:bg-background hover:text-olive md:px-8",
                    children: n("events.openMaps")
                })]
            })]
        })
    })
}

function GT() {
    const n = A.useRef(null);
    return A.useEffect(() => {
        const t = n.current;
        if (!t || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const i = getComputedStyle(document.documentElement),
            r = `hsl(${i.getPropertyValue("--primary").trim()})`,
            s = `hsl(${i.getPropertyValue("--rose-beat").trim()})`;
        let a = !0,
            l = null,
            u = 0;
        const h = () => {
                t.getAnimations().forEach(m => m.cancel()), t.animate([{
                    transform: "scale(1)",
                    color: r
                }, {
                    transform: "scale(1.35)",
                    color: s,
                    offset: .4
                }, {
                    transform: "scale(1)",
                    color: r
                }], {
                    duration: 750,
                    easing: "ease-out"
                })
            },
            f = () => {
                u = 0;
                const m = t.getBoundingClientRect(),
                    g = m.top + m.height / 2 - window.innerHeight / 2,
                    v = l !== null && (l > 0 && g <= 0 || l < 0 && g >= 0);
                l = g, Math.abs(g) < 20 || v ? a && (a = !1, h()) : Math.abs(g) > 80 && (a = !0)
            },
            p = () => {
                u || (u = requestAnimationFrame(f))
            };
        return document.addEventListener("scroll", p, {
            passive: !0,
            capture: !0
        }), window.addEventListener("touchmove", p, {
            passive: !0
        }), () => {
            document.removeEventListener("scroll", p, {
                capture: !0
            }), window.removeEventListener("touchmove", p), u && cancelAnimationFrame(u)
        }
    }, []), n
}

function K_({
    className: n
}) {
    return w.jsx("svg", {
        viewBox: "0 0 24 24",
        fill: "currentColor",
        className: n,
        "aria-hidden": "true",
        children: w.jsx("path", {
            d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        })
    })
}

function $T({
    className: n,
    heartClassName: t
}) {
    const i = GT();
    return w.jsx("div", {
        ref: i,
        className: `heart-beat ${n??""}`,
        children: w.jsx(K_, {
            className: t
        })
    })
}

function YT({
    days: n,
    highlight: t
}) {
    return w.jsx("div", {
        className: "flex items-center justify-center gap-4 md:gap-6 mb-6",
        children: n.map(i => i === t ? w.jsxs("div", {
            className: "relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 -mx-1",
            children: [w.jsx($T, {
                className: "absolute inset-0",
                heartClassName: "absolute inset-0 translate-y-[2px] w-full h-full"
            }), w.jsx("span", {
                className: "relative font-display text-xl md:text-2xl text-primary-foreground pt-1",
                children: i
            })]
        }, i) : w.jsx("span", {
            className: "font-display text-xl md:text-2xl text-foreground/70",
            children: i
        }, i))
    })
}

function qT() {
    const {
        language: n
    } = oe(), t = A.useRef(null), i = A.useRef(null);
    return A.useEffect(() => {
        let r = 0;
        const s = () => {
                var m;
                r = 0;
                const u = (m = t.current) == null ? void 0 : m.querySelector(".hindu-timeline-line");
                if (!u || !i.current) return;
                const h = u.getBoundingClientRect(),
                    p = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Math.max(0, Math.min(h.height, window.innerHeight * .5 - h.top));
                i.current.style.top = `${u.offsetTop+p}px`
            },
            a = () => {
                r || (r = requestAnimationFrame(s))
            };
        window.addEventListener("scroll", a, {
            passive: !0
        }), window.addEventListener("resize", a);
        const l = new ResizeObserver(a);
        return l.observe(t.current), s(), () => {
            cancelAnimationFrame(r), l.disconnect(), window.removeEventListener("scroll", a), window.removeEventListener("resize", a)
        }
    }, []), w.jsxs("div", {
        className: "hindu-timeline",
        ref: t,
        children: [w.jsx("div", {
            className: "hindu-timeline-line",
            "aria-hidden": "true"
        }), w.jsx("div", {
            ref: i,
            className: "timeline-scroll-heart",
            "aria-hidden": "true",
            children: w.jsx(K_, {
                className: "w-full h-full"
            })
        }), et.events.map((r, s) => w.jsxs(At.div, {
            className: s % 2 === 0 ? "hindu-timeline-row" : "hindu-timeline-row hindu-timeline-reverse",
            initial: {
                opacity: 0,
                y: 12
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .4,
                delay: .1 + s * .06
            },
            children: [w.jsxs("div", {
                className: "hindu-timeline-copy font-body",
                children: [w.jsx("h3", {
                    className: "hindu-timeline-name font-display",
                    children: il(r, n)
                }), w.jsxs("div", {
                    className: "hindu-timeline-date",
                    children: [w.jsx("span", {
                        children: $_(r, et.date, n)
                    }), w.jsx("span", {
                        children: lh(r.time, n)
                    })]
                })]
            }), w.jsx("img", {
                src: r.image,
                alt: "",
                "aria-hidden": "true",
                width: 112,
                height: 112,
                loading: "lazy",
                className: "hindu-timeline-art"
            })]
        }, r.id))]
    })
}

function XT() {
    const {
        t: n
    } = oe(), t = [-2, -1, 0, 1, 2].map(i => Xi(et.date, i).getUTCDate());
    return w.jsxs("section", {
        id: "celebrations",
        className: "relative pt-[72px] pb-12 md:pt-[96px] md:pb-16 px-6 overflow-hidden",
        children: [w.jsxs(At.div, {
            className: "text-center mb-10",
            initial: {
                opacity: 0,
                y: 20
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .6
            },
            children: [w.jsx("h2", {
                className: "font-display text-5xl md:text-7xl text-foreground mb-2",
                children: n("program.sectionTitle")
            }), w.jsx("p", {
                className: "font-body text-sm tracking-[0.25em] uppercase text-foreground/50 mb-1",
                children: n("program.sectionSubtitle")
            }), w.jsx("p", {
                className: "font-body text-[15px] md:text-base leading-relaxed tracking-wide text-foreground/60 italic max-w-[300px] mx-auto mt-4",
                children: n("program.sectionIntro")
            })]
        }), w.jsx(YT, {
            days: t,
            highlight: Xi(et.date).getUTCDate()
        }), w.jsx(qT, {})]
    })
}

function KT() {
    return w.jsx("div", {
        className: "vrindavan-divider",
        children: w.jsx("img", {
            src: "/all-invite/vrindavan/resources/art/lotus-divider-v2.webp",
            alt: "",
            loading: "lazy"
        })
    })
}

function JT({
    attendance: n,
    name1: t,
    name2: i,
    weddingDate: r,
    venueLocation: s
}) {
    const {
        t: a,
        language: l
    } = oe(), [u, h] = A.useState(!Vd), [f, p] = A.useState(!1), m = A.useRef(null), [g, v, x] = r.split("-").map(Number), y = new Date(Date.UTC(g, v - 1, x)), T = r.replace(/-/g, ""), S = As(l), M = y.toLocaleDateString(S, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    });
    A.useEffect(() => {
        if (n === "no") {
            h(!0), setTimeout(() => {
                const D = document.getElementById("rsvp-confirmation");
                D && D.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                })
            }, 100);
            return
        }
        const P = m.current;
        if (!P) return;
        const R = () => {
                P.duration - P.currentTime <= 1.5 && !f && p(!0)
            },
            N = () => {
                h(!0), setTimeout(() => {
                    const D = document.getElementById("rsvp-confirmation");
                    D && D.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    })
                }, 500)
            };
        return P.addEventListener("timeupdate", R), P.addEventListener("ended", N), P.addEventListener("error", N), () => {
            P.removeEventListener("timeupdate", R), P.removeEventListener("ended", N), P.removeEventListener("error", N)
        }
    }, [n, f]), A.useEffect(() => {
        if (!u || n === "no") return;
        const P = window.setTimeout(() => {
            var R;
            (R = document.getElementById("rsvp-confirmation")) == null || R.scrollIntoView({
                behavior: "smooth",
                block: "start"
            })
        }, 350);
        return () => window.clearTimeout(P)
    }, [u, n]), A.useEffect(() => {
        var P;
        (P = document.getElementById("rsvp-confirmation")) == null || P.scrollIntoView({
            block: "start"
        })
    }, []);
    const C = () => {
        const P = a("confirm.calendarTitle").replace("{couple}", [t, i].join(et.joiner)),
            R = a("confirm.calendarDescription").replace("{couple}", [t, i].join(et.joiner)),
            N = Z => new Date(Z).toISOString().replace(/[-:]/g, "").replace(".000", ""),
            D = N(sc(et)),
            O = N(sc({ ...et,
                schedule: {
                    times: {
                        weddingCeremony: et.schedule.times.weddingAfterParty
                    }
                }
            })),
            z = navigator.userAgent;
        if (/iPhone|iPad|iPod|Macintosh/i.test(z) && !/Android/i.test(z)) {
            const Z = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Lovesolutions.in//Wedding//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT", `UID:wedding-${T}@lovesolutions.in`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").split(".")[0]}Z`, `DTSTART:${D}`, `DTEND:${O}`, `SUMMARY:${P}`, `DESCRIPTION:${R}`, `LOCATION:${s.replace(/,/g,"\\,")}`, "END:VEVENT", "END:VCALENDAR"].join(`\r
`),
                F = URL.createObjectURL(new Blob([Z], {
                    type: "text/calendar;charset=utf-8"
                })),
                K = document.createElement("a");
            K.href = F, K.download = "wedding.ics", document.body.appendChild(K), K.click(), K.remove(), setTimeout(() => URL.revokeObjectURL(F), 1e3);
            return
        }
        const j = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(P)}&dates=${D}/${O}&ctz=${encodeURIComponent(et.timezone)}&location=${encodeURIComponent(s)}&details=${encodeURIComponent(R)}`;
        window.open(j, "_blank", "noopener")
    };
    return n === "no" ? w.jsx("section", {
        id: "rsvp-confirmation",
        className: "section-padding bg-ivory",
        children: w.jsxs(At.div, {
            initial: {
                opacity: 0,
                scale: .95
            },
            animate: {
                opacity: 1,
                scale: 1
            },
            className: "max-w-lg mx-auto text-center",
            children: [w.jsx("h2", {
                className: "font-display text-4xl md:text-6xl text-sage-dark mb-6",
                children: a("confirm.thankYou")
            }), w.jsx("p", {
                className: "text-sage-dark/80 font-body text-lg leading-relaxed",
                children: a("confirm.cantMake")
            }), w.jsxs("p", {
                className: "text-sage-dark/60 font-display text-2xl mt-8",
                children: ["— ", t, et.joiner, i]
            })]
        })
    }) : w.jsx("section", {
        id: "rsvp-confirmation",
        className: "min-h-screen bg-ivory flex items-center justify-center relative overflow-hidden",
        children: w.jsx(s_, {
            mode: "wait",
            children: u ? w.jsxs(At.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                transition: {
                    duration: 1,
                    delay: .3
                },
                className: "w-full min-h-screen flex flex-col items-center justify-center px-6 py-20",
                children: [w.jsx(At.h2, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .8,
                        delay: .5
                    },
                    className: "font-display text-3xl md:text-5xl lg:text-6xl text-sage-dark mb-8 text-center leading-tight",
                    children: a("confirm.thankResponse")
                }), w.jsxs(At.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .8,
                        delay: .8
                    },
                    className: "space-y-6 max-w-2xl text-center",
                    children: [w.jsx("p", {
                        className: "text-sage-dark font-body text-lg md:text-xl leading-relaxed",
                        children: a("confirm.excited")
                    }), w.jsx("p", {
                        className: "text-sage-dark font-body text-lg md:text-xl leading-relaxed",
                        children: a("confirm.thankPart")
                    }), w.jsx("p", {
                        className: "text-sage-dark/90 font-body text-base md:text-lg font-medium mt-4",
                        children: a("confirm.lookForward")
                    }), w.jsx("p", {
                        className: "text-sage-dark/80 font-body text-base md:text-lg capitalize",
                        children: M
                    })]
                }), w.jsxs(At.p, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    transition: {
                        duration: .8,
                        delay: 1.2
                    },
                    className: "text-sage-dark/80 font-display text-3xl md:text-4xl mt-10",
                    children: ["— ", t, et.joiner, i]
                }), w.jsxs(At.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .8,
                        delay: 1.5
                    },
                    className: "mt-12 flex flex-col items-center gap-4",
                    children: [w.jsxs(G_, {
                        onClick: C,
                        variant: "outline",
                        className: "gap-2 border-sage-dark/30 text-sage-dark hover:bg-sage-dark hover:text-primary-foreground transition-colors",
                        children: [w.jsx(A1, {
                            className: "w-5 h-5"
                        }), a("confirm.addCalendar")]
                    }), w.jsx("p", {
                        className: "text-sage-dark/70 font-body text-sm max-w-md text-center leading-relaxed mt-4",
                        children: a("confirm.plansChange")
                    })]
                })]
            }, "message") : w.jsxs(At.div, {
                initial: {
                    opacity: 1
                },
                animate: {
                    opacity: 1
                },
                exit: {
                    opacity: 0
                },
                className: "relative w-full min-h-screen flex items-center justify-center bg-ivory",
                children: [w.jsx("video", {
                    ref: m,
                    src: Vd,
                    autoPlay: !0,
                    muted: !0,
                    playsInline: !0,
                    className: "absolute inset-0 w-full h-full object-cover"
                }), w.jsx(At.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: f ? 1 : 0
                    },
                    transition: {
                        duration: 1.5,
                        ease: "easeInOut"
                    },
                    className: "absolute inset-0 bg-ivory pointer-events-none",
                    onAnimationComplete: () => {
                        f && setTimeout(() => h(!0), 300)
                    }
                })]
            }, "video")
        })
    })
}

function pa({
    n,
    label: t
}) {
    return w.jsxs("div", {
        className: "mb-4 flex items-baseline gap-3",
        children: [w.jsx("span", {
            className: "font-body text-xs tabular-nums tracking-[0.28em] text-foreground/70 md:text-sm",
            children: n
        }), w.jsx("span", {
            className: "font-body text-sm tracking-wide text-foreground md:text-base",
            children: t
        })]
    })
}

function Gd({
    htmlFor: n,
    selected: t,
    label: i,
    children: r
}) {
    return w.jsxs("label", {
        htmlFor: n,
        "data-selected": t,
        className: Ds("flex cursor-pointer items-center gap-3 rounded-none border px-4 py-3.5 transition-colors duration-300 md:px-5 md:py-4", t ? "border-olive bg-olive/10" : "border-olive/70 bg-transparent hover:border-olive hover:bg-olive/5"),
        children: [r, w.jsx("span", {
            className: "font-body text-sm leading-snug text-olive md:text-base",
            children: i
        })]
    })
}

function QT({
    value: n,
    min: t,
    max: i,
    onChange: r,
    decreaseLabel: s,
    increaseLabel: a
}) {
    return w.jsxs("div", {
        className: "rsvp-stepper inline-flex items-stretch overflow-hidden rounded-none border border-olive/70 bg-background/70",
        children: [w.jsx("button", {
            type: "button",
            "aria-label": s,
            disabled: n <= t,
            onClick: () => r(Math.max(t, n - 1)),
            className: "flex h-11 w-11 items-center justify-center text-olive transition-colors hover:bg-olive/10 disabled:opacity-30 disabled:hover:bg-transparent",
            children: w.jsx(D1, {
                className: "h-4 w-4"
            })
        }), w.jsx("span", {
            className: "flex w-12 items-center justify-center border-x border-olive/45 text-lg tabular-nums text-olive",
            children: n
        }), w.jsx("button", {
            type: "button",
            "aria-label": a,
            disabled: n >= i,
            onClick: () => r(Math.min(i, n + 1)),
            className: "flex h-11 w-11 items-center justify-center text-olive transition-colors hover:bg-olive/10 disabled:opacity-30 disabled:hover:bg-transparent",
            children: w.jsx(O1, {
                className: "h-4 w-4"
            })
        })]
    })
}
const _u = "h-12 rounded-none border border-olive/70 bg-background px-4 font-body text-sm placeholder:text-olive/50 focus-visible:border-olive focus-visible:ring-2 focus-visible:ring-olive/15 focus-visible:ring-offset-0 focus-visible:ring-offset-background md:text-base",
    gu = "rsvp-guest-card space-y-3 rounded-none border border-olive/35 bg-background/70 p-4 md:p-5",
    tP = "font-body text-[11px] tracking-[0.22em] uppercase text-foreground/75 md:text-xs",
    eP = "space-y-12 md:space-y-16";

function nP() {
    const {
        t: n,
        language: t,
        details: i
    } = oe(), [r, s] = A.useState(!1), [a, l] = A.useState([{
        name: "",
        phone: ""
    }]), [u, h] = A.useState({
        attendance: "yes",
        message: ""
    }), [f, p] = A.useState(!1), [m, g] = A.useState(""), v = a.length, x = C => l(P => Array.from({
        length: C
    }, (R, N) => P[N] ?? {
        name: "",
        phone: ""
    })), y = (C, P, R) => {
        m === "rsvp.phoneInvalid" && P === "phone" && g(""), l(N => N.map((D, O) => O === C ? { ...D,
            [P]: R
        } : D))
    }, T = async C => {
        if (C.preventDefault(), f) return;
        const P = u.attendance === "yes",
            R = P ? a : a.slice(0, 1);
        if (R.some(D => !D.name.trim())) {
            g("rsvp.namesRequired");
            return
        }
        const N = P ? DT(a[0].phone) : null;
        if (P && !N) {
            g("rsvp.phoneInvalid");
            return
        }
        g(""), p(!0);
        try {
            await b1({
                attendance: u.attendance,
                adults: R.map(({
                    name: D
                }, O) => ({
                    name: D.trim(),
                    ...O === 0 && N ? {
                        phone: N
                    } : {}
                })),
                message: u.message.trim()
            }), s(!0)
        } catch {
            g("rsvp.error")
        } finally {
            p(!1)
        }
    };
    if (r) return w.jsx(JT, {
        attendance: u.attendance,
        name1: i.names[0],
        name2: i.names[1],
        weddingDate: et.date,
        venueLocation: et.venue.address
    });
    let S = 0;
    const M = () => String(++S).padStart(2, "0");
    return w.jsxs("section", {
        id: "rsvp",
        className: "px-4 pb-4 pt-[67px] md:px-6 md:pb-8 md:pt-[63px]",
        children: [w.jsx("img", {
            className: "rsvp-top-art",
            src: "/all-invite/vrindavan/resources/art/rsvp-jasmine-toran-v6.webp",
            alt: "",
            "aria-hidden": "true",
            loading: "lazy"
        }), w.jsx("img", {
            className: "rsvp-bottom-art",
            src: "/all-invite/vrindavan/resources/art/rsvp-lotus-water-v6.webp",
            alt: "",
            "aria-hidden": "true",
            loading: "lazy"
        }), w.jsx(At.div, {
            initial: {
                opacity: 0,
                y: 24
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .7
            },
            className: "relative mx-auto w-full max-w-3xl",
            children: w.jsxs("div", {
                className: "relative px-10 pb-12 pt-5 sm:px-12 md:px-16 md:pb-16 md:pt-3",
                children: [w.jsxs("div", {
                    className: "mb-10 text-center md:mb-12",
                    children: [w.jsx("h2", {
                        className: "font-display mb-3 text-5xl md:text-7xl",
                        children: n("rsvp.title")
                    }), w.jsxs("div", {
                        "aria-hidden": "true",
                        className: "mb-4 flex items-center justify-center gap-3",
                        children: [w.jsx("span", {
                            className: "h-px w-10 bg-border"
                        }), w.jsx("span", {
                            className: "h-1.5 w-1.5 rotate-45 border border-foreground/40"
                        }), w.jsx("span", {
                            className: "h-px w-10 bg-border"
                        })]
                    }), w.jsx("p", {
                        className: "mx-auto max-w-md font-body text-xs uppercase tracking-[0.25em] text-foreground/75 md:text-sm",
                        children: n("rsvp.subtitle")
                    })]
                }), w.jsxs("form", {
                    onSubmit: T,
                    className: Ds("fresco-rsvp-form", eP),
                    children: [w.jsxs("div", {
                        children: [w.jsx(pa, {
                            n: M(),
                            label: n("rsvp.attend")
                        }), w.jsxs(ET, {
                            "aria-label": n("rsvp.attend"),
                            value: u.attendance,
                            onValueChange: C => {
                                h({ ...u,
                                    attendance: C
                                }), g("")
                            },
                            className: "flex flex-col gap-3",
                            children: [w.jsx(Gd, {
                                htmlFor: "yes",
                                selected: u.attendance === "yes",
                                label: n("rsvp.yes"),
                                children: w.jsx(Zd, {
                                    value: "yes",
                                    id: "yes",
                                    className: "shrink-0 border-olive/75 text-olive data-[state=checked]:border-olive data-[state=checked]:bg-olive data-[state=checked]:text-background"
                                })
                            }), w.jsx(Gd, {
                                htmlFor: "no",
                                selected: u.attendance === "no",
                                label: n("rsvp.no"),
                                children: w.jsx(Zd, {
                                    value: "no",
                                    id: "no",
                                    className: "shrink-0 border-olive/75 text-olive data-[state=checked]:border-olive data-[state=checked]:bg-olive data-[state=checked]:text-background"
                                })
                            })]
                        })]
                    }), u.attendance === "no" ? w.jsxs("div", {
                        children: [w.jsx(pa, {
                            n: M(),
                            label: n("rsvp.fullName")
                        }), w.jsx("div", {
                            className: gu,
                            children: w.jsx(mu, {
                                id: "name-decline",
                                required: !0,
                                value: a[0].name,
                                onChange: C => y(0, "name", C.target.value),
                                className: _u,
                                placeholder: n("rsvp.enterName")
                            })
                        })]
                    }) : w.jsxs(w.Fragment, {
                        children: [w.jsxs("div", {
                            children: [w.jsx(pa, {
                                n: M(),
                                label: n("rsvp.howMany")
                            }), w.jsx("div", {
                                className: "flex items-center gap-4",
                                children: w.jsx(QT, {
                                    value: v,
                                    min: 1,
                                    max: 10,
                                    onChange: x,
                                    decreaseLabel: n("rsvp.decrease"),
                                    increaseLabel: n("rsvp.increase")
                                })
                            })]
                        }), w.jsx("div", {
                            className: "space-y-4",
                            children: a.map((C, P) => w.jsxs("div", {
                                className: gu,
                                children: [w.jsx("div", {
                                    className: "flex items-center gap-2",
                                    children: w.jsx("span", {
                                        className: tP,
                                        children: P === 0 ? n("rsvp.person1") : `${n("rsvp.personN")} ${P+1}`
                                    })
                                }), w.jsx(mu, {
                                    required: !0,
                                    value: C.name,
                                    onChange: R => y(P, "name", R.target.value),
                                    className: _u,
                                    placeholder: n("rsvp.name")
                                }), P === 0 && w.jsx(mu, {
                                    type: "tel",
                                    autoComplete: "tel",
                                    "aria-invalid": m === "rsvp.phoneInvalid" || void 0,
                                    required: !0,
                                    value: C.phone,
                                    onChange: R => y(P, "phone", R.target.value),
                                    className: _u,
                                    placeholder: n("rsvp.phone")
                                })]
                            }, P))
                        })]
                    }), w.jsxs("div", {
                        children: [w.jsx(pa, {
                            n: M(),
                            label: n("rsvp.message")
                        }), w.jsx("div", {
                            className: gu,
                            children: w.jsx(AT, {
                                id: "message",
                                value: u.message,
                                onChange: C => h({ ...u,
                                    message: C.target.value
                                }),
                                className: "min-h-[110px] rounded-none border border-olive/70 bg-background px-4 py-3 font-body text-sm placeholder:text-olive/50 focus-visible:border-olive focus-visible:ring-2 focus-visible:ring-olive/15 focus-visible:ring-offset-0 focus-visible:ring-offset-background md:text-base",
                                placeholder: n("rsvp.messagePlaceholder")
                            })
                        })]
                    }), m && w.jsx("p", {
                        role: "alert",
                        className: "font-body text-olive",
                        children: n(m)
                    }), w.jsx(G_, {
                        type: "submit",
                        disabled: f,
                        className: "h-auto w-full rounded-none border border-gold/30 bg-olive px-6 py-5 font-body text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-olive/90 md:py-6 md:text-sm",
                        children: f ? n("rsvp.sending") : w.jsxs("span", {
                            className: "flex items-center gap-2",
                            children: [w.jsx(I1, {
                                className: "h-4 w-4"
                            }), n("rsvp.send")]
                        })
                    })]
                })]
            })
        })]
    })
}
const iP = "/all-invite/vrindavan/resources/art/closing-without-bell-v3.webp";

function rP({
    name1: n,
    name2: t
}) {
    const {
        t: i,
        language: r
    } = oe(), s = w_(r);
    return w.jsx("footer", {
        className: "invitation-footer pb-20 pt-6 text-center md:pt-10",
        children: w.jsxs(At.div, {
            initial: {
                opacity: 0
            },
            whileInView: {
                opacity: 1
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .8
            },
            children: [w.jsx("div", {
                className: "w-[115%] -ml-[7.5%] md:w-full md:ml-0",
                children: w.jsxs("div", {
                    className: "relative mx-auto md:max-w-[860px]",
                    children: [w.jsx("img", {
                        src: iP,
                        width: 1024,
                        height: 1536,
                        alt: "",
                        "aria-hidden": "true",
                        className: "w-full h-auto pointer-events-none select-none"
                    }), w.jsx(P1, {}), w.jsxs("div", {
                        className: "absolute left-[28%] right-[28%] top-[46%] -translate-y-1/2 flex flex-col items-center text-center",
                        children: [w.jsx("p", {
                            className: "font-display text-[31px] md:text-[43px] text-foreground leading-none whitespace-nowrap",
                            children: n
                        }), w.jsx("p", {
                            className: "font-display text-[17px] md:text-[21px] text-foreground/50 italic leading-none my-[4px] md:my-[6px]",
                            children: et.ampersand
                        }), w.jsx("p", {
                            className: "font-display text-[31px] md:text-[43px] text-foreground leading-none whitespace-nowrap",
                            children: t
                        }), w.jsx("p", {
                            className: "text-[13px] md:text-[16px] text-foreground/70 font-body tracking-wide mt-4 md:mt-5 whitespace-nowrap",
                            children: s
                        })]
                    })]
                })
            }), !1 && w.jsxs("p", {
                className: "text-sm text-foreground/40 mt-12 font-body px-6",
                children: [i("footer.madeBy"), " ", w.jsx("a", {
                    href: et.brand.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "hover:text-foreground transition-colors underline underline-offset-2",
                    children: et.brand.name
                })]
            })]
        })
    })
}

function sP() {
    const {
        language: n,
        setLanguage: t
    } = oe();
    return w.jsx("div", {
        className: "fixed top-4 right-4 z-50 flex gap-1 rounded-full border border-foreground/20 bg-background px-1 py-1 shadow-soft",
        children: et.languages.map(i => w.jsx("button", {
            onClick: () => t(i.code),
            lang: i.code,
            "aria-pressed": n === i.code,
            className: `px-3 py-1 rounded-full text-xs font-body tracking-widest uppercase transition-colors ${n===i.code?"bg-olive text-background":"text-foreground/60 hover:text-foreground"}`,
            children: i.label
        }, i.code))
    })
}
const ma = [{
        label: "1x",
        rate: 1
    }, {
        label: "2x",
        rate: 2
    }, {
        label: null,
        rate: 0
    }, {
        label: "-0.5x",
        rate: -.5
    }],
    $d = 2,
    oP = 54;

function aP({
    autoStartWhen: n = !1
}) {
    const {
        t
    } = oe(), [i, r] = A.useState(-1), s = A.useRef(!1), a = A.useRef(null);
    A.useEffect(() => {
        const p = g => {
                g.target instanceof Element && g.target.closest(".hindu-auto-scroll") || (s.current = !0, clearTimeout(a.current), r(-1))
            },
            m = ["pointerdown", "touchstart", "wheel", "keydown"];
        return m.forEach(g => window.addEventListener(g, p, {
            passive: !0
        })), () => m.forEach(g => window.removeEventListener(g, p))
    }, []), A.useEffect(() => {
        if (!(!n || s.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return a.current = setTimeout(() => {
            s.current || r(0)
        }, 3e3), () => clearTimeout(a.current)
    }, [n]);
    const l = ma[i] ?? ma[$d],
        u = (i + 1) % ma.length,
        h = ma[u];
    A.useEffect(() => {
        if (!l.rate) return;
        let p, m = 0,
            g;

        function v(x) {
            const y = p === void 0 ? 0 : Math.min(x - p, 64);
            p = x, m += y * l.rate * oP / 1e3;
            const T = Math.trunc(m);
            if (m -= T, T) {
                const S = document.scrollingElement,
                    M = Math.max(0, S.scrollHeight - S.clientHeight),
                    C = Math.max(0, Math.min(M, S.scrollTop + T));
                if (window.scrollTo({
                        top: C,
                        behavior: "instant"
                    }), l.rate > 0 ? C >= M : C <= 0) {
                    r($d);
                    return
                }
            }
            g = requestAnimationFrame(v)
        }
        return g = requestAnimationFrame(v), () => cancelAnimationFrame(g)
    }, [l.rate]);
    const f = [t("scroll.mode"), l.label ?? t("scroll.paused"), t("scroll.next"), h.label ?? t("scroll.paused")].join(" · ");
    return w.jsx("button", {
        type: "button",
        className: "hindu-auto-scroll",
        "aria-label": f,
        title: f,
        onClick: () => {
            s.current = !0, clearTimeout(a.current), r(u)
        },
        children: l.label ?? w.jsx(k1, {
            size: 19,
            "aria-hidden": "true"
        })
    })
}
const J_ = n => Math.max(0, Math.min(1, n)),
    lP = (n, t = 100, i = 900) => Math.round(Math.max(1, Math.min(1e3, t)) + (Math.max(1, Math.min(1e3, i)) - Math.max(1, Math.min(1e3, t))) * J_(n / 100)),
    uP = n => -.02 - .06 * J_((n - 100) / 800),
    cP = n => String(Math.floor(Math.max(0, Math.min(100, n)))).padStart(3, "0");

function hP({
    progress: n,
    error: t,
    onRetry: i,
    palette: r
}) {
    const {
        t: s
    } = oe(), [a, l] = A.useState(0), u = A.useRef(0);
    if (A.useEffect(() => {
            let f = 0;
            const p = matchMedia("(prefers-reduced-motion: reduce)").matches,
                m = () => {
                    u.current = p ? n : u.current + (n - u.current) * .18, l(u.current), Math.abs(n - u.current) > .1 && (f = requestAnimationFrame(m))
                };
            return f = requestAnimationFrame(m), () => cancelAnimationFrame(f)
        }, [n]), n >= 100) return null;
    const h = lP(a);
    return B1.createPortal(w.jsxs("aside", {
        className: "wsp-corner",
        style: {
            "--wsp-paper": (r == null ? void 0 : r.paper) || "#f1eee8",
            "--wsp-ink": (r == null ? void 0 : r.ink) || "#2b2620"
        },
        children: [w.jsx("style", {
            children: `
        .wsp-corner { position:fixed; z-index:1000; right:max(20px,env(safe-area-inset-right)); bottom:max(20px,env(safe-area-inset-bottom)); color:var(--wsp-ink); background:none; border:0; padding:0; pointer-events:none; box-shadow:none; -webkit-font-smoothing:antialiased; }
        .wsp-count { display:block; margin:0; font-family:"Inter Variable","Inter","Helvetica Neue",system-ui,sans-serif; font-size:clamp(42px,8vw,64px); line-height:.9; font-variant-numeric:tabular-nums; font-feature-settings:"tnum" 1; }
        .wsp-caption { display:block; margin-top:9px; font:9px/1.4 ui-monospace,monospace; letter-spacing:.14em; text-transform:uppercase; }
        .wsp-retry { pointer-events:auto; display:block; margin-top:9px; padding:6px 0; color:inherit; background:none; border:0; text-decoration:underline; font:12px/1.4 system-ui,sans-serif; cursor:pointer; }
        .wsp-retry:focus-visible { outline:2px solid currentColor; outline-offset:4px; }
      `
        }), w.jsx("div", {
            role: "progressbar",
            "aria-label": s("loading.label"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.floor(n),
            "aria-valuetext": t ? s("loading.error") : void 0,
            children: w.jsx("span", {
                className: "wsp-count",
                "aria-hidden": "true",
                style: {
                    fontWeight: h,
                    fontVariationSettings: `'wght' ${h}`,
                    letterSpacing: uP(h) + "em"
                },
                children: cP(a)
            })
        }), t && w.jsx("button", {
            type: "button",
            className: "wsp-retry",
            onClick: i,
            children: s("loading.retry")
        })]
    }), document.body)
}

function fP(n, t) {
    return __lsUseIntroAssets(A, n, t)
}
const vu = et.media.introPoster;

function dP({
    onEnter: n,
    onStartMusic: t,
    showHeroCopy: i = !0
}) {
    const r = A.useRef(null),
        s = fP(Jr ?[r] : [], [vu, et.media.heroPoster]),
        [a, l] = A.useState(!1),
        [u, h] = A.useState(!1),
        {
            t: f,
            details: p
        } = oe(),
        [m, g] = A.useState(!1);
    A.useEffect(() => {
        if (!a || Jr) return;
        const x = setTimeout(n, 1e3);
        return () => clearTimeout(x)
    }, [a, n]);

    function v() {
        !s.ready || a || (l(!0), t(), Jr && r.current.play().catch(n))
    }
    return w.jsxs(w.Fragment, {
        children: [!a && w.jsx(hP, {
            progress: s.progress,
            error: s.error,
            onRetry: s.retry
        }), w.jsxs(At.button, {
            type: "button",
            disabled: !s.ready || a,
            "aria-busy": !s.ready,
            "aria-label": f("envelope.open"),
            className: "hindu-envelope",
            initial: {
                opacity: 1
            },
            exit: {
                opacity: 0,
                pointerEvents: "none"
            },
            transition: {
                duration: .9,
                ease: "easeInOut"
            },
            onClick: v,
            children: [w.jsx("img", {
                src: a && !Jr ? "/all-invite/vrindavan/resources/art/envelope-open.jpg" : vu,
                alt: "",
                draggable: !1
            }), Jr && w.jsx("video", {
                ref: r,
                src: Jr,
                poster: vu,
                style: {
                    opacity: u ? 1 : 0
                },
                muted: !0,
                playsInline: !0,
                preload: "none",
                onTimeUpdate: ({
                    currentTarget: x
                }) => {
                    x.currentTime > .05 && h(!0), Number.isFinite(x.duration) && x.currentTime >= Math.max(0, x.duration - 3) && g(!0)
                },
                onEnded: n,
                onError: () => {
                    a && n()
                }
            }), !a && s.ready && w.jsx("span", {
                className: "hindu-envelope-label",
                children: f("envelope.open")
            })]
        }), m && i && w.jsx(At.div, {
            className: "intro-hero-copy fresco-hindu-hero",
            "aria-hidden": "true",
            exit: {
                opacity: 0
            },
            transition: {
                duration: .9,
                ease: "easeInOut"
            },
            children: w.jsx(X_, {
                name1: p.names[0],
                name2: p.names[1]
            })
        })]
    })
}

function ki(n) {
    if (n === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return n
}

function Q_(n, t) {
    n.prototype = Object.create(t.prototype), n.prototype.constructor = n, n.__proto__ = t
}
/*!
 * GSAP 3.14.2
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */
var Pn = {
        autoSleep: 120,
        force3D: "auto",
        nullTargetWarn: 1,
        units: {
            lineHeight: ""
        }
    },
    xs = {
        duration: .5,
        overwrite: !1,
        delay: 0
    },
    uh, Oe, Gt, Vn = 1e8,
    Ot = 1 / Vn,
    uc = Math.PI * 2,
    pP = uc / 4,
    mP = 0,
    tg = Math.sqrt,
    _P = Math.cos,
    gP = Math.sin,
    ke = function(t) {
        return typeof t == "string"
    },
    te = function(t) {
        return typeof t == "function"
    },
    Oi = function(t) {
        return typeof t == "number"
    },
    ch = function(t) {
        return typeof t > "u"
    },
    mi = function(t) {
        return typeof t == "object"
    },
    ln = function(t) {
        return t !== !1
    },
    hh = function() {
        return typeof window < "u"
    },
    _a = function(t) {
        return te(t) || ke(t)
    },
    eg = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {},
    Fe = Array.isArray,
    vP = /random\([^)]+\)/g,
    yP = /,\s*/g,
    Yd = /(?:-?\.?\d|\.)+/gi,
    ng = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
    us = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
    yu = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
    ig = /[+-]=-?[.\d]+/,
    xP = /[^,'"\[\]\s]+/gi,
    wP = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
    Xt, oi, cc, fh, Sn = {},
    rl = {},
    rg, sg = function(t) {
        return (rl = ws(t, Sn)) && fn
    },
    dh = function(t, i) {
        return console.warn("Invalid property", t, "set to", i, "Missing plugin? gsap.registerPlugin()")
    },
    Lo = function(t, i) {
        return !i && console.warn(t)
    },
    og = function(t, i) {
        return t && (Sn[t] = i) && rl && (rl[t] = i) || Sn
    },
    Eo = function() {
        return 0
    },
    bP = {
        suppressEvents: !0,
        isStart: !0,
        kill: !1
    },
    za = {
        suppressEvents: !0,
        kill: !1
    },
    TP = {
        suppressEvents: !0
    },
    ph = {},
    Ki = [],
    hc = {},
    ag, gn = {},
    xu = {},
    qd = 30,
    ja = [],
    mh = "",
    _h = function(t) {
        var i = t[0],
            r, s;
        if (mi(i) || te(i) || (t = [t]), !(r = (i._gsap || {}).harness)) {
            for (s = ja.length; s-- && !ja[s].targetTest(i););
            r = ja[s]
        }
        for (s = t.length; s--;) t[s] && (t[s]._gsap || (t[s]._gsap = new Ag(t[s], r))) || t.splice(s, 1);
        return t
    },
    Rr = function(t) {
        return t._gsap || _h(Fn(t))[0]._gsap
    },
    lg = function(t, i, r) {
        return (r = t[i]) && te(r) ? t[i]() : ch(r) && t.getAttribute && t.getAttribute(i) || r
    },
    un = function(t, i) {
        return (t = t.split(",")).forEach(i) || t
    },
    re = function(t) {
        return Math.round(t * 1e5) / 1e5 || 0
    },
    qt = function(t) {
        return Math.round(t * 1e7) / 1e7 || 0
    },
    fs = function(t, i) {
        var r = i.charAt(0),
            s = parseFloat(i.substr(2));
        return t = parseFloat(t), r === "+" ? t + s : r === "-" ? t - s : r === "*" ? t * s : t / s
    },
    PP = function(t, i) {
        for (var r = i.length, s = 0; t.indexOf(i[s]) < 0 && ++s < r;);
        return s < r
    },
    sl = function() {
        var t = Ki.length,
            i = Ki.slice(0),
            r, s;
        for (hc = {}, Ki.length = 0, r = 0; r < t; r++) s = i[r], s && s._lazy && (s.render(s._lazy[0], s._lazy[1], !0)._lazy = 0)
    },
    gh = function(t) {
        return !!(t._initted || t._startAt || t.add)
    },
    ug = function(t, i, r, s) {
        Ki.length && !Oe && sl(), t.render(i, r, !!(Oe && i < 0 && gh(t))), Ki.length && !Oe && sl()
    },
    cg = function(t) {
        var i = parseFloat(t);
        return (i || i === 0) && (t + "").match(xP).length < 2 ? i : ke(t) ? t.trim() : t
    },
    hg = function(t) {
        return t
    },
    Cn = function(t, i) {
        for (var r in i) r in t || (t[r] = i[r]);
        return t
    },
    SP = function(t) {
        return function(i, r) {
            for (var s in r) s in i || s === "duration" && t || s === "ease" || (i[s] = r[s])
        }
    },
    ws = function(t, i) {
        for (var r in i) t[r] = i[r];
        return t
    },
    Xd = function n(t, i) {
        for (var r in i) r !== "__proto__" && r !== "constructor" && r !== "prototype" && (t[r] = mi(i[r]) ? n(t[r] || (t[r] = {}), i[r]) : i[r]);
        return t
    },
    ol = function(t, i) {
        var r = {},
            s;
        for (s in t) s in i || (r[s] = t[s]);
        return r
    },
    uo = function(t) {
        var i = t.parent || Xt,
            r = t.keyframes ? SP(Fe(t.keyframes)) : Cn;
        if (ln(t.inherit))
            for (; i;) r(t, i.vars.defaults), i = i.parent || i._dp;
        return t
    },
    CP = function(t, i) {
        for (var r = t.length, s = r === i.length; s && r-- && t[r] === i[r];);
        return r < 0
    },
    fg = function(t, i, r, s, a) {
        var l = t[s],
            u;
        if (a)
            for (u = i[a]; l && l[a] > u;) l = l._prev;
        return l ?(i._next = l._next, l._next = i) : (i._next = t[r], t[r] = i), i._next ? i._next._prev = i : t[s] = i, i._prev = l, i.parent = i._dp = t, i
    },
    Pl = function(t, i, r, s) {
        r === void 0 && (r = "_first"), s === void 0 && (s = "_last");
        var a = i._prev,
            l = i._next;
        a ? a._next = l : t[r] === i && (t[r] = l), l ? l._prev = a : t[s] === i && (t[s] = a), i._next = i._prev = i.parent = null
    },
    nr = function(t, i) {
        t.parent && (!i || t.parent.autoRemoveChildren) && t.parent.remove && t.parent.remove(t), t._act = 0
    },
    Dr = function(t, i) {
        if (t && (!i || i._end > t._dur || i._start < 0))
            for (var r = t; r;) r._dirty = 1, r = r.parent;
        return t
    },
    MP = function(t) {
        for (var i = t.parent; i && i.parent;) i._dirty = 1, i.totalDuration(), i = i.parent;
        return t
    },
    fc = function(t, i, r, s) {
        return t._startAt && (Oe ? t._startAt.revert(za) : t.vars.immediateRender && !t.vars.autoRevert || t._startAt.render(i, !0, s))
    },
    kP = function n(t) {
        return !t || t._ts && n(t.parent)
    },
    Kd = function(t) {
        return t._repeat ? bs(t._tTime, t = t.duration() + t._rDelay) * t : 0
    },
    bs = function(t, i) {
        var r = Math.floor(t = qt(t / i));
        return t && r === t ? r - 1 : r
    },
    al = function(t, i) {
        return (t - i._start) * i._ts + (i._ts >= 0 ? 0 : i._dirty ? i.totalDuration() : i._tDur)
    },
    Sl = function(t) {
        return t._end = qt(t._start + (t._tDur / Math.abs(t._ts || t._rts || Ot) || 0))
    },
    Cl = function(t, i) {
        var r = t._dp;
        return r && r.smoothChildTiming && t._ts && (t._start = qt(r._time - (t._ts > 0 ? i / t._ts : ((t._dirty ? t.totalDuration() : t._tDur) - i) / -t._ts)), Sl(t), r._dirty || Dr(r, t)), t
    },
    dg = function(t, i) {
        var r;
        if ((i._time || !i._dur && i._initted || i._start < t._time && (i._dur || !i.add)) && (r = al(t.rawTime(), i), (!i._dur || Wo(0, i.totalDuration(), r) - i._tTime > Ot) && i.render(r, !0)), Dr(t, i)._dp && t._initted && t._time >= t._dur && t._ts) {
            if (t._dur < t.duration())
                for (r = t; r._dp;) r.rawTime() >= 0 && r.totalTime(r._tTime), r = r._dp;
            t._zTime = -Ot
        }
    },
    ui = function(t, i, r, s) {
        return i.parent && nr(i), i._start = qt((Oi(r) ? r : r || t !== Xt ? Nn(t, r, i) : t._time) + i._delay), i._end = qt(i._start + (i.totalDuration() / Math.abs(i.timeScale()) || 0)), fg(t, i, "_first", "_last", t._sort ? "_start" : 0), dc(i) || (t._recent = i), s || dg(t, i), t._ts < 0 && Cl(t, t._tTime), t
    },
    pg = function(t, i) {
        return (Sn.ScrollTrigger || dh("scrollTrigger", i)) && Sn.ScrollTrigger.create(i, t)
    },
    mg = function(t, i, r, s, a) {
        if (yh(t, i, a), !t._initted) return 1;
        if (!r && t._pt && !Oe && (t._dur && t.vars.lazy !== !1 || !t._dur && t.vars.lazy) && ag !== yn.frame) return Ki.push(t), t._lazy = [a, s], 1
    },
    LP = function n(t) {
        var i = t.parent;
        return i && i._ts && i._initted && !i._lock && (i.rawTime() < 0 || n(i))
    },
    dc = function(t) {
        var i = t.data;
        return i === "isFromStart" || i === "isStart"
    },
    EP = function(t, i, r, s) {
        var a = t.ratio,
            l = i < 0 || !i && (!t._start && LP(t) && !(!t._initted && dc(t)) || (t._ts < 0 || t._dp._ts < 0) && !dc(t)) ? 0 : 1,
            u = t._rDelay,
            h = 0,
            f, p, m;
        if (u && t._repeat && (h = Wo(0, t._tDur, i), p = bs(h, u), t._yoyo && p & 1 && (l = 1 - l), p !== bs(t._tTime, u) && (a = 1 - l, t.vars.repeatRefresh && t._initted && t.invalidate())), l !== a || Oe || s || t._zTime === Ot || !i && t._zTime) {
            if (!t._initted && mg(t, i, s, r, h)) return;
            for (m = t._zTime, t._zTime = i || (r ? Ot : 0), r || (r = i && !m), t.ratio = l, t._from && (l = 1 - l), t._time = 0, t._tTime = h, f = t._pt; f;) f.r(l, f.d), f = f._next;
            i < 0 && fc(t, i, r, !0), t._onUpdate && !r && wn(t, "onUpdate"), h && t._repeat && !r && t.parent && wn(t, "onRepeat"), (i >= t._tDur || i < 0) && t.ratio === l && (l && nr(t, 1), !r && !Oe && (wn(t, l ? "onComplete" : "onReverseComplete", !0), t._prom && t._prom()))
        } else t._zTime || (t._zTime = i)
    },
    AP = function(t, i, r) {
        var s;
        if (r > i)
            for (s = t._first; s && s._start <= r;) {
                if (s.data === "isPause" && s._start > i) return s;
                s = s._next
            } else
                for (s = t._last; s && s._start >= r;) {
                    if (s.data === "isPause" && s._start < i) return s;
                    s = s._prev
                }
    },
    Ts = function(t, i, r, s) {
        var a = t._repeat,
            l = qt(i) || 0,
            u = t._tTime / t._tDur;
        return u && !s && (t._time *= l / t._dur), t._dur = l, t._tDur = a ? a < 0 ? 1e10 : qt(l * (a + 1) + t._rDelay * a) : l, u > 0 && !s && Cl(t, t._tTime = t._tDur * u), t.parent && Sl(t), r || Dr(t.parent, t), t
    },
    Jd = function(t) {
        return t instanceof qe ? Dr(t) : Ts(t, t._dur)
    },
    RP = {
        _start: 0,
        endTime: Eo,
        totalDuration: Eo
    },
    Nn = function n(t, i, r) {
        var s = t.labels,
            a = t._recent || RP,
            l = t.duration() >= Vn ? a.endTime(!1) : t._dur,
            u, h, f;
        return ke(i) && (isNaN(i) || i in s) ?(h = i.charAt(0), f = i.substr(-1) === "%", u = i.indexOf("="), h === "<" || h === ">" ?(u >= 0 && (i = i.replace(/=/, "")), (h === "<" ? a._start : a.endTime(a._repeat >= 0)) + (parseFloat(i.substr(1)) || 0) * (f ?(u < 0 ? a : r).totalDuration() / 100 : 1)) : u < 0 ?(i in s || (s[i] = l), s[i]) : (h = parseFloat(i.charAt(u - 1) + i.substr(u + 1)), f && r && (h = h / 100 * (Fe(r) ? r[0] : r).totalDuration()), u > 1 ? n(t, i.substr(0, u - 1), r) + h : l + h)) : i == null ? l : +i
    },
    co = function(t, i, r) {
        var s = Oi(i[1]),
            a = (s ? 2 : 1) + (t < 2 ? 0 : 1),
            l = i[a],
            u, h;
        if (s && (l.duration = i[1]), l.parent = r, t) {
            for (u = l, h = r; h && !("immediateRender" in u);) u = h.vars.defaults || {}, h = ln(h.vars.inherit) && h.parent;
            l.immediateRender = ln(u.immediateRender), t < 2 ? l.runBackwards = 1 : l.startAt = i[a - 1]
        }
        return new fe(i[0], l, i[a + 1])
    },
    ar = function(t, i) {
        return t || t === 0 ? i(t) : i
    },
    Wo = function(t, i, r) {
        return r < t ? t : r > i ? i : r
    },
    Be = function(t, i) {
        return !ke(t) || !(i = wP.exec(t)) ? "" : i[1]
    },
    DP = function(t, i, r) {
        return ar(r, function(s) {
            return Wo(t, i, s)
        })
    },
    pc = [].slice,
    _g = function(t, i) {
        return t && mi(t) && "length" in t && (!i && !t.length || t.length - 1 in t && mi(t[0])) && !t.nodeType && t !== oi
    },
    OP = function(t, i, r) {
        return r === void 0 && (r = []), t.forEach(function(s) {
            var a;
            return ke(s) && !i || _g(s, 1) ?(a = r).push.apply(a, Fn(s)) : r.push(s)
        }) || r
    },
    Fn = function(t, i, r) {
        return Gt && !i && Gt.selector ? Gt.selector(t) : ke(t) && !r && (cc || !Ps()) ? pc.call((i || fh).querySelectorAll(t), 0) : Fe(t) ? OP(t, r) : _g(t) ? pc.call(t, 0) : t ?[t] : []
    },
    mc = function(t) {
        return t = Fn(t)[0] || Lo("Invalid scope") || {},
            function(i) {
                var r = t.current || t.nativeElement || t;
                return Fn(i, r.querySelectorAll ? r : r === t ? Lo("Invalid scope") || fh.createElement("div") : t)
            }
    },
    gg = function(t) {
        return t.sort(function() {
            return .5 - Math.random()
        })
    },
    vg = function(t) {
        if (te(t)) return t;
        var i = mi(t) ? t : {
                each: t
            },
            r = Or(i.ease),
            s = i.from || 0,
            a = parseFloat(i.base) || 0,
            l = {},
            u = s > 0 && s < 1,
            h = isNaN(s) || u,
            f = i.axis,
            p = s,
            m = s;
        return ke(s) ? p = m = {
                center: .5,
                edges: .5,
                end: 1
            }[s] || 0 : !u && h && (p = s[0], m = s[1]),
            function(g, v, x) {
                var y = (x || i).length,
                    T = l[y],
                    S, M, C, P, R, N, D, O, z;
                if (!T) {
                    if (z = i.grid === "auto" ? 0 : (i.grid || [1, Vn])[1], !z) {
                        for (D = -Vn; D < (D = x[z++].getBoundingClientRect().left) && z < y;);
                        z < y && z--
                    }
                    for (T = l[y] = [], S = h ? Math.min(z, y) * p - .5 : s % z, M = z === Vn ? 0 : h ? y * m / z - .5 : s / z | 0, D = 0, O = Vn, N = 0; N < y; N++) C = N % z - S, P = M - (N / z | 0), T[N] = R = f ? Math.abs(f === "y" ? P : C) : tg(C * C + P * P), R > D && (D = R), R < O && (O = R);
                    s === "random" && gg(T), T.max = D - O, T.min = O, T.v = y = (parseFloat(i.amount) || parseFloat(i.each) * (z > y ? y - 1 : f ? f === "y" ? y / z : z : Math.max(z, y / z)) || 0) * (s === "edges" ? -1 : 1), T.b = y < 0 ? a - y : a, T.u = Be(i.amount || i.each) || 0, r = r && y < 0 ? kg(r) : r
                }
                return y = (T[g] - T.min) / T.max || 0, qt(T.b + (r ? r(y) : y) * T.v) + T.u
            }
    },
    _c = function(t) {
        var i = Math.pow(10, ((t + "").split(".")[1] || "").length);
        return function(r) {
            var s = qt(Math.round(parseFloat(r) / t) * t * i);
            return (s - s % 1) / i + (Oi(r) ? 0 : Be(r))
        }
    },
    yg = function(t, i) {
        var r = Fe(t),
            s, a;
        return !r && mi(t) && (s = r = t.radius || Vn, t.values ?(t = Fn(t.values), (a = !Oi(t[0])) && (s *= s)) : t = _c(t.increment)), ar(i, r ? te(t) ? function(l) {
            return a = t(l), Math.abs(a - l) <= s ? a : l
        } : function(l) {
            for (var u = parseFloat(a ? l.x : l), h = parseFloat(a ? l.y : 0), f = Vn, p = 0, m = t.length, g, v; m--;) a ?(g = t[m].x - u, v = t[m].y - h, g = g * g + v * v) : g = Math.abs(t[m] - u), g < f && (f = g, p = m);
            return p = !s || f <= s ? t[p] : l, a || p === l || Oi(l) ? p : p + Be(l)
        } : _c(t))
    },
    xg = function(t, i, r, s) {
        return ar(Fe(t) ? !i : r === !0 ? !!(r = 0) : !s, function() {
            return Fe(t) ? t[~~(Math.random() * t.length)] : (r = r || 1e-5) && (s = r < 1 ? Math.pow(10, (r + "").length - 2) : 1) && Math.floor(Math.round((t - r / 2 + Math.random() * (i - t + r * .99)) / r) * r * s) / s
        })
    },
    IP = function() {
        for (var t = arguments.length, i = new Array(t), r = 0; r < t; r++) i[r] = arguments[r];
        return function(s) {
            return i.reduce(function(a, l) {
                return l(a)
            }, s)
        }
    },
    NP = function(t, i) {
        return function(r) {
            return t(parseFloat(r)) + (i || Be(r))
        }
    },
    zP = function(t, i, r) {
        return bg(t, i, 0, 1, r)
    },
    wg = function(t, i, r) {
        return ar(r, function(s) {
            return t[~~i(s)]
        })
    },
    jP = function n(t, i, r) {
        var s = i - t;
        return Fe(t) ? wg(t, n(0, t.length), i) : ar(r, function(a) {
            return (s + (a - t) % s) % s + t
        })
    },
    BP = function n(t, i, r) {
        var s = i - t,
            a = s * 2;
        return Fe(t) ? wg(t, n(0, t.length - 1), i) : ar(r, function(l) {
            return l = (a + (l - t) % a) % a || 0, t + (l > s ? a - l : l)
        })
    },
    Ao = function(t) {
        return t.replace(vP, function(i) {
            var r = i.indexOf("[") + 1,
                s = i.substring(r || 7, r ? i.indexOf("]") : i.length - 1).split(yP);
            return xg(r ? s : +s[0], r ? 0 : +s[1], +s[2] || 1e-5)
        })
    },
    bg = function(t, i, r, s, a) {
        var l = i - t,
            u = s - r;
        return ar(a, function(h) {
            return r + ((h - t) / l * u || 0)
        })
    },
    VP = function n(t, i, r, s) {
        var a = isNaN(t + i) ? 0 : function(v) {
            return (1 - v) * t + v * i
        };
        if (!a) {
            var l = ke(t),
                u = {},
                h, f, p, m, g;
            if (r === !0 && (s = 1) && (r = null), l) t = {
                p: t
            }, i = {
                p: i
            };
            else if (Fe(t) && !Fe(i)) {
                for (p = [], m = t.length, g = m - 2, f = 1; f < m; f++) p.push(n(t[f - 1], t[f]));
                m--, a = function(x) {
                    x *= m;
                    var y = Math.min(g, ~~x);
                    return p[y](x - y)
                }, r = i
            } else s || (t = ws(Fe(t) ?[] : {}, t));
            if (!p) {
                for (h in i) vh.call(u, t, h, "get", i[h]);
                a = function(x) {
                    return bh(x, u) || (l ? t.p : t)
                }
            }
        }
        return ar(r, a)
    },
    Qd = function(t, i, r) {
        var s = t.labels,
            a = Vn,
            l, u, h;
        for (l in s) u = s[l] - i, u < 0 == !!r && u && a > (u = Math.abs(u)) && (h = l, a = u);
        return h
    },
    wn = function(t, i, r) {
        var s = t.vars,
            a = s[i],
            l = Gt,
            u = t._ctx,
            h, f, p;
        if (a) return h = s[i + "Params"], f = s.callbackScope || t, r && Ki.length && sl(), u && (Gt = u), p = h ? a.apply(f, h) : a.call(f), Gt = l, p
    },
    Ks = function(t) {
        return nr(t), t.scrollTrigger && t.scrollTrigger.kill(!!Oe), t.progress() < 1 && wn(t, "onInterrupt"), t
    },
    cs, Tg = [],
    Pg = function(t) {
        if (t)
            if (t = !t.name && t.default || t, hh() || t.headless) {
                var i = t.name,
                    r = te(t),
                    s = i && !r && t.init ? function() {
                        this._props = []
                    } : t,
                    a = {
                        init: Eo,
                        render: bh,
                        add: vh,
                        kill: nS,
                        modifier: eS,
                        rawVars: 0
                    },
                    l = {
                        targetTest: 0,
                        get: 0,
                        getSetter: wh,
                        aliases: {},
                        register: 0
                    };
                if (Ps(), t !== s) {
                    if (gn[i]) return;
                    Cn(s, Cn(ol(t, a), l)), ws(s.prototype, ws(a, ol(t, l))), gn[s.prop = i] = s, t.targetTest && (ja.push(s), ph[i] = 1), i = (i === "css" ? "CSS" : i.charAt(0).toUpperCase() + i.substr(1)) + "Plugin"
                }
                og(i, s), t.register && t.register(fn, s, cn)
            } else Tg.push(t)
    },
    Dt = 255,
    Js = {
        aqua: [0, Dt, Dt],
        lime: [0, Dt, 0],
        silver: [192, 192, 192],
        black: [0, 0, 0],
        maroon: [128, 0, 0],
        teal: [0, 128, 128],
        blue: [0, 0, Dt],
        navy: [0, 0, 128],
        white: [Dt, Dt, Dt],
        olive: [128, 128, 0],
        yellow: [Dt, Dt, 0],
        orange: [Dt, 165, 0],
        gray: [128, 128, 128],
        purple: [128, 0, 128],
        green: [0, 128, 0],
        red: [Dt, 0, 0],
        pink: [Dt, 192, 203],
        cyan: [0, Dt, Dt],
        transparent: [Dt, Dt, Dt, 0]
    },
    wu = function(t, i, r) {
        return t += t < 0 ? 1 : t > 1 ? -1 : 0, (t * 6 < 1 ? i + (r - i) * t * 6 : t < .5 ? r : t * 3 < 2 ? i + (r - i) * (2 / 3 - t) * 6 : i) * Dt + .5 | 0
    },
    Sg = function(t, i, r) {
        var s = t ? Oi(t) ?[t >> 16, t >> 8 & Dt, t & Dt] : 0 : Js.black,
            a, l, u, h, f, p, m, g, v, x;
        if (!s) {
            if (t.substr(-1) === "," && (t = t.substr(0, t.length - 1)), Js[t]) s = Js[t];
            else if (t.charAt(0) === "#") {
                if (t.length < 6 && (a = t.charAt(1), l = t.charAt(2), u = t.charAt(3), t = "#" + a + a + l + l + u + u + (t.length === 5 ? t.charAt(4) + t.charAt(4) : "")), t.length === 9) return s = parseInt(t.substr(1, 6), 16), [s >> 16, s >> 8 & Dt, s & Dt, parseInt(t.substr(7), 16) / 255];
                t = parseInt(t.substr(1), 16), s = [t >> 16, t >> 8 & Dt, t & Dt]
            } else if (t.substr(0, 3) === "hsl") {
                if (s = x = t.match(Yd), !i) h = +s[0] % 360 / 360, f = +s[1] / 100, p = +s[2] / 100, l = p <= .5 ? p * (f + 1) : p + f - p * f, a = p * 2 - l, s.length > 3 && (s[3] *= 1), s[0] = wu(h + 1 / 3, a, l), s[1] = wu(h, a, l), s[2] = wu(h - 1 / 3, a, l);
                else if (~t.indexOf("=")) return s = t.match(ng), r && s.length < 4 && (s[3] = 1), s
            } else s = t.match(Yd) || Js.transparent;
            s = s.map(Number)
        }
        return i && !x && (a = s[0] / Dt, l = s[1] / Dt, u = s[2] / Dt, m = Math.max(a, l, u), g = Math.min(a, l, u), p = (m + g) / 2, m === g ? h = f = 0 : (v = m - g, f = p > .5 ? v / (2 - m - g) : v / (m + g), h = m === a ?(l - u) / v + (l < u ? 6 : 0) : m === l ?(u - a) / v + 2 : (a - l) / v + 4, h *= 60), s[0] = ~~(h + .5), s[1] = ~~(f * 100 + .5), s[2] = ~~(p * 100 + .5)), r && s.length < 4 && (s[3] = 1), s
    },
    Cg = function(t) {
        var i = [],
            r = [],
            s = -1;
        return t.split(Ji).forEach(function(a) {
            var l = a.match(us) || [];
            i.push.apply(i, l), r.push(s += l.length + 1)
        }), i.c = r, i
    },
    tp = function(t, i, r) {
        var s = "",
            a = (t + s).match(Ji),
            l = i ? "hsla(" : "rgba(",
            u = 0,
            h, f, p, m;
        if (!a) return t;
        if (a = a.map(function(g) {
                return (g = Sg(g, i, 1)) && l + (i ? g[0] + "," + g[1] + "%," + g[2] + "%," + g[3] : g.join(",")) + ")"
            }), r && (p = Cg(t), h = r.c, h.join(s) !== p.c.join(s)))
            for (f = t.replace(Ji, "1").split(us), m = f.length - 1; u < m; u++) s += f[u] + (~h.indexOf(u) ? a.shift() || l + "0,0,0,0)" : (p.length ? p : a.length ? a : r).shift());
        if (!f)
            for (f = t.split(Ji), m = f.length - 1; u < m; u++) s += f[u] + a[u];
        return s + f[m]
    },
    Ji = (function() {
        var n = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",
            t;
        for (t in Js) n += "|" + t + "\\b";
        return new RegExp(n + ")", "gi")
    })(),
    FP = /hsl[a]?\(/,
    Mg = function(t) {
        var i = t.join(" "),
            r;
        if (Ji.lastIndex = 0, Ji.test(i)) return r = FP.test(i), t[1] = tp(t[1], r), t[0] = tp(t[0], r, Cg(t[1])), !0
    },
    Ro, yn = (function() {
        var n = Date.now,
            t = 500,
            i = 33,
            r = n(),
            s = r,
            a = 1e3 / 240,
            l = a,
            u = [],
            h, f, p, m, g, v, x = function y(T) {
                var S = n() - s,
                    M = T === !0,
                    C, P, R, N;
                if ((S > t || S < 0) && (r += S - i), s += S, R = s - r, C = R - l, (C > 0 || M) && (N = ++m.frame, g = R - m.time * 1e3, m.time = R = R / 1e3, l += C + (C >= a ? 4 : a - C), P = 1), M || (h = f(y)), P)
                    for (v = 0; v < u.length; v++) u[v](R, g, N, T)
            };
        return m = {
            time: 0,
            frame: 0,
            tick: function() {
                x(!0)
            },
            deltaRatio: function(T) {
                return g / (1e3 / (T || 60))
            },
            wake: function() {
                rg && (!cc && hh() && (oi = cc = window, fh = oi.document || {}, Sn.gsap = fn, (oi.gsapVersions || (oi.gsapVersions = [])).push(fn.version), sg(rl || oi.GreenSockGlobals || !oi.gsap && oi || {}), Tg.forEach(Pg)), p = typeof requestAnimationFrame < "u" && requestAnimationFrame, h && m.sleep(), f = p || function(T) {
                    return setTimeout(T, l - m.time * 1e3 + 1 | 0)
                }, Ro = 1, x(2))
            },
            sleep: function() {
                (p ? cancelAnimationFrame : clearTimeout)(h), Ro = 0, f = Eo
            },
            lagSmoothing: function(T, S) {
                t = T || 1 / 0, i = Math.min(S || 33, t)
            },
            fps: function(T) {
                a = 1e3 / (T || 240), l = m.time * 1e3 + a
            },
            add: function(T, S, M) {
                var C = S ? function(P, R, N, D) {
                    T(P, R, N, D), m.remove(C)
                } : T;
                return m.remove(T), u[M ? "unshift" : "push"](C), Ps(), C
            },
            remove: function(T, S) {
                ~(S = u.indexOf(T)) && u.splice(S, 1) && v >= S && v--
            },
            _listeners: u
        }, m
    })(),
    Ps = function() {
        return !Ro && yn.wake()
    },
    Tt = {},
    ZP = /^[\d.\-M][\d.\-,\s]/,
    WP = /["']/g,
    UP = function(t) {
        for (var i = {}, r = t.substr(1, t.length - 3).split(":"), s = r[0], a = 1, l = r.length, u, h, f; a < l; a++) h = r[a], u = a !== l - 1 ? h.lastIndexOf(",") : h.length, f = h.substr(0, u), i[s] = isNaN(f) ? f.replace(WP, "").trim() : +f, s = h.substr(u + 1).trim();
        return i
    },
    HP = function(t) {
        var i = t.indexOf("(") + 1,
            r = t.indexOf(")"),
            s = t.indexOf("(", i);
        return t.substring(i, ~s && s < r ? t.indexOf(")", r + 1) : r)
    },
    GP = function(t) {
        var i = (t + "").split("("),
            r = Tt[i[0]];
        return r && i.length > 1 && r.config ? r.config.apply(null, ~t.indexOf("{") ?[UP(i[1])] : HP(t).split(",").map(cg)) : Tt._CE && ZP.test(t) ? Tt._CE("", t) : r
    },
    kg = function(t) {
        return function(i) {
            return 1 - t(1 - i)
        }
    },
    Lg = function n(t, i) {
        for (var r = t._first, s; r;) r instanceof qe ? n(r, i) : r.vars.yoyoEase && (!r._yoyo || !r._repeat) && r._yoyo !== i && (r.timeline ? n(r.timeline, i) : (s = r._ease, r._ease = r._yEase, r._yEase = s, r._yoyo = i)), r = r._next
    },
    Or = function(t, i) {
        return t && (te(t) ? t : Tt[t] || GP(t)) || i
    },
    Wr = function(t, i, r, s) {
        r === void 0 && (r = function(h) {
            return 1 - i(1 - h)
        }), s === void 0 && (s = function(h) {
            return h < .5 ? i(h * 2) / 2 : 1 - i((1 - h) * 2) / 2
        });
        var a = {
                easeIn: i,
                easeOut: r,
                easeInOut: s
            },
            l;
        return un(t, function(u) {
            Tt[u] = Sn[u] = a, Tt[l = u.toLowerCase()] = r;
            for (var h in a) Tt[l + (h === "easeIn" ? ".in" : h === "easeOut" ? ".out" : ".inOut")] = Tt[u + "." + h] = a[h]
        }), a
    },
    Eg = function(t) {
        return function(i) {
            return i < .5 ?(1 - t(1 - i * 2)) / 2 : .5 + t((i - .5) * 2) / 2
        }
    },
    bu = function n(t, i, r) {
        var s = i >= 1 ? i : 1,
            a = (r || (t ?.3 : .45)) / (i < 1 ? i : 1),
            l = a / uc * (Math.asin(1 / s) || 0),
            u = function(p) {
                return p === 1 ? 1 : s * Math.pow(2, -10 * p) * gP((p - l) * a) + 1
            },
            h = t === "out" ? u : t === "in" ? function(f) {
                return 1 - u(1 - f)
            } : Eg(u);
        return a = uc / a, h.config = function(f, p) {
            return n(t, f, p)
        }, h
    },
    Tu = function n(t, i) {
        i === void 0 && (i = 1.70158);
        var r = function(l) {
                return l ? --l * l * ((i + 1) * l + i) + 1 : 0
            },
            s = t === "out" ? r : t === "in" ? function(a) {
                return 1 - r(1 - a)
            } : Eg(r);
        return s.config = function(a) {
            return n(t, a)
        }, s
    };
un("Linear,Quad,Cubic,Quart,Quint,Strong", function(n, t) {
    var i = t < 5 ? t + 1 : t;
    Wr(n + ",Power" + (i - 1), t ? function(r) {
        return Math.pow(r, i)
    } : function(r) {
        return r
    }, function(r) {
        return 1 - Math.pow(1 - r, i)
    }, function(r) {
        return r < .5 ? Math.pow(r * 2, i) / 2 : 1 - Math.pow((1 - r) * 2, i) / 2
    })
});
Tt.Linear.easeNone = Tt.none = Tt.Linear.easeIn;
Wr("Elastic", bu("in"), bu("out"), bu());
(function(n, t) {
    var i = 1 / t,
        r = 2 * i,
        s = 2.5 * i,
        a = function(u) {
            return u < i ? n * u * u : u < r ? n * Math.pow(u - 1.5 / t, 2) + .75 : u < s ? n * (u -= 2.25 / t) * u + .9375 : n * Math.pow(u - 2.625 / t, 2) + .984375
        };
    Wr("Bounce", function(l) {
        return 1 - a(1 - l)
    }, a)
})(7.5625, 2.75);
Wr("Expo", function(n) {
    return Math.pow(2, 10 * (n - 1)) * n + n * n * n * n * n * n * (1 - n)
});
Wr("Circ", function(n) {
    return -(tg(1 - n * n) - 1)
});
Wr("Sine", function(n) {
    return n === 1 ? 1 : -_P(n * pP) + 1
});
Wr("Back", Tu("in"), Tu("out"), Tu());
Tt.SteppedEase = Tt.steps = Sn.SteppedEase = {
    config: function(t, i) {
        t === void 0 && (t = 1);
        var r = 1 / t,
            s = t + (i ? 0 : 1),
            a = i ? 1 : 0,
            l = 1 - Ot;
        return function(u) {
            return ((s * Wo(0, l, u) | 0) + a) * r
        }
    }
};
xs.ease = Tt["quad.out"];
un("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(n) {
    return mh += n + "," + n + "Params,"
});
var Ag = function(t, i) {
        this.id = mP++, t._gsap = this, this.target = t, this.harness = i, this.get = i ? i.get : lg, this.set = i ? i.getSetter : wh
    },
    Do = (function() {
        function n(i) {
            this.vars = i, this._delay = +i.delay || 0, (this._repeat = i.repeat === 1 / 0 ? -2 : i.repeat || 0) && (this._rDelay = i.repeatDelay || 0, this._yoyo = !!i.yoyo || !!i.yoyoEase), this._ts = 1, Ts(this, +i.duration, 1, 1), this.data = i.data, Gt && (this._ctx = Gt, Gt.data.push(this)), Ro || yn.wake()
        }
        var t = n.prototype;
        return t.delay = function(r) {
            return r || r === 0 ?(this.parent && this.parent.smoothChildTiming && this.startTime(this._start + r - this._delay), this._delay = r, this) : this._delay
        }, t.duration = function(r) {
            return arguments.length ? this.totalDuration(this._repeat > 0 ? r + (r + this._rDelay) * this._repeat : r) : this.totalDuration() && this._dur
        }, t.totalDuration = function(r) {
            return arguments.length ?(this._dirty = 0, Ts(this, this._repeat < 0 ? r : (r - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur
        }, t.totalTime = function(r, s) {
            if (Ps(), !arguments.length) return this._tTime;
            var a = this._dp;
            if (a && a.smoothChildTiming && this._ts) {
                for (Cl(this, r), !a._dp || a.parent || dg(a, this); a && a.parent;) a.parent._time !== a._start + (a._ts >= 0 ? a._tTime / a._ts : (a.totalDuration() - a._tTime) / -a._ts) && a.totalTime(a._tTime, !0), a = a.parent;
                !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && r < this._tDur || this._ts < 0 && r > 0 || !this._tDur && !r) && ui(this._dp, this, this._start - this._delay)
            }
            return (this._tTime !== r || !this._dur && !s || this._initted && Math.abs(this._zTime) === Ot || !this._initted && this._dur && r || !r && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = r), ug(this, r, s)), this
        }, t.time = function(r, s) {
            return arguments.length ? this.totalTime(Math.min(this.totalDuration(), r + Kd(this)) % (this._dur + this._rDelay) || (r ? this._dur : 0), s) : this._time
        }, t.totalProgress = function(r, s) {
            return arguments.length ? this.totalTime(this.totalDuration() * r, s) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0
        }, t.progress = function(r, s) {
            return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - r : r) + Kd(this), s) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0
        }, t.iteration = function(r, s) {
            var a = this.duration() + this._rDelay;
            return arguments.length ? this.totalTime(this._time + (r - 1) * a, s) : this._repeat ? bs(this._tTime, a) + 1 : 1
        }, t.timeScale = function(r, s) {
            if (!arguments.length) return this._rts === -Ot ? 0 : this._rts;
            if (this._rts === r) return this;
            var a = this.parent && this._ts ? al(this.parent._time, this) : this._tTime;
            return this._rts = +r || 0, this._ts = this._ps || r === -Ot ? 0 : this._rts, this.totalTime(Wo(-Math.abs(this._delay), this.totalDuration(), a), s !== !1), Sl(this), MP(this)
        }, t.paused = function(r) {
            return arguments.length ?(this._ps !== r && (this._ps = r, r ?(this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0) : (Ps(), this._ts = this._rts, this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== Ot && (this._tTime -= Ot)))), this) : this._ps
        }, t.startTime = function(r) {
            if (arguments.length) {
                this._start = qt(r);
                var s = this.parent || this._dp;
                return s && (s._sort || !this.parent) && ui(s, this, this._start - this._delay), this
            }
            return this._start
        }, t.endTime = function(r) {
            return this._start + (ln(r) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
        }, t.rawTime = function(r) {
            var s = this.parent || this._dp;
            return s ? r && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? al(s.rawTime(r), this) : this._tTime : this._tTime
        }, t.revert = function(r) {
            r === void 0 && (r = TP);
            var s = Oe;
            return Oe = r, gh(this) && (this.timeline && this.timeline.revert(r), this.totalTime(-.01, r.suppressEvents)), this.data !== "nested" && r.kill !== !1 && this.kill(), Oe = s, this
        }, t.globalTime = function(r) {
            for (var s = this, a = arguments.length ? r : s.rawTime(); s;) a = s._start + a / (Math.abs(s._ts) || 1), s = s._dp;
            return !this.parent && this._sat ? this._sat.globalTime(r) : a
        }, t.repeat = function(r) {
            return arguments.length ?(this._repeat = r === 1 / 0 ? -2 : r, Jd(this)) : this._repeat === -2 ? 1 / 0 : this._repeat
        }, t.repeatDelay = function(r) {
            if (arguments.length) {
                var s = this._time;
                return this._rDelay = r, Jd(this), s ? this.time(s) : this
            }
            return this._rDelay
        }, t.yoyo = function(r) {
            return arguments.length ?(this._yoyo = r, this) : this._yoyo
        }, t.seek = function(r, s) {
            return this.totalTime(Nn(this, r), ln(s))
        }, t.restart = function(r, s) {
            return this.play().totalTime(r ? -this._delay : 0, ln(s)), this._dur || (this._zTime = -Ot), this
        }, t.play = function(r, s) {
            return r != null && this.seek(r, s), this.reversed(!1).paused(!1)
        }, t.reverse = function(r, s) {
            return r != null && this.seek(r || this.totalDuration(), s), this.reversed(!0).paused(!1)
        }, t.pause = function(r, s) {
            return r != null && this.seek(r, s), this.paused(!0)
        }, t.resume = function() {
            return this.paused(!1)
        }, t.reversed = function(r) {
            return arguments.length ?(!!r !== this.reversed() && this.timeScale(-this._rts || (r ? -Ot : 0)), this) : this._rts < 0
        }, t.invalidate = function() {
            return this._initted = this._act = 0, this._zTime = -Ot, this
        }, t.isActive = function() {
            var r = this.parent || this._dp,
                s = this._start,
                a;
            return !!(!r || this._ts && this._initted && r.isActive() && (a = r.rawTime(!0)) >= s && a < this.endTime(!0) - Ot)
        }, t.eventCallback = function(r, s, a) {
            var l = this.vars;
            return arguments.length > 1 ?(s ?(l[r] = s, a && (l[r + "Params"] = a), r === "onUpdate" && (this._onUpdate = s)) : delete l[r], this) : l[r]
        }, t.then = function(r) {
            var s = this,
                a = s._prom;
            return new Promise(function(l) {
                var u = te(r) ? r : hg,
                    h = function() {
                        var p = s.then;
                        s.then = null, a && a(), te(u) && (u = u(s)) && (u.then || u === s) && (s.then = p), l(u), s.then = p
                    };
                s._initted && s.totalProgress() === 1 && s._ts >= 0 || !s._tTime && s._ts < 0 ? h() : s._prom = h
            })
        }, t.kill = function() {
            Ks(this)
        }, n
    })();
Cn(Do.prototype, {
    _time: 0,
    _start: 0,
    _end: 0,
    _tTime: 0,
    _tDur: 0,
    _dirty: 0,
    _repeat: 0,
    _yoyo: !1,
    parent: null,
    _initted: !1,
    _rDelay: 0,
    _ts: 1,
    _dp: 0,
    ratio: 0,
    _zTime: -Ot,
    _prom: 0,
    _ps: !1,
    _rts: 1
});
var qe = (function(n) {
    Q_(t, n);

    function t(r, s) {
        var a;
        return r === void 0 && (r = {}), a = n.call(this, r) || this, a.labels = {}, a.smoothChildTiming = !!r.smoothChildTiming, a.autoRemoveChildren = !!r.autoRemoveChildren, a._sort = ln(r.sortChildren), Xt && ui(r.parent || Xt, ki(a), s), r.reversed && a.reverse(), r.paused && a.paused(!0), r.scrollTrigger && pg(ki(a), r.scrollTrigger), a
    }
    var i = t.prototype;
    return i.to = function(s, a, l) {
        return co(0, arguments, this), this
    }, i.from = function(s, a, l) {
        return co(1, arguments, this), this
    }, i.fromTo = function(s, a, l, u) {
        return co(2, arguments, this), this
    }, i.set = function(s, a, l) {
        return a.duration = 0, a.parent = this, uo(a).repeatDelay || (a.repeat = 0), a.immediateRender = !!a.immediateRender, new fe(s, a, Nn(this, l), 1), this
    }, i.call = function(s, a, l) {
        return ui(this, fe.delayedCall(0, s, a), l)
    }, i.staggerTo = function(s, a, l, u, h, f, p) {
        return l.duration = a, l.stagger = l.stagger || u, l.onComplete = f, l.onCompleteParams = p, l.parent = this, new fe(s, l, Nn(this, h)), this
    }, i.staggerFrom = function(s, a, l, u, h, f, p) {
        return l.runBackwards = 1, uo(l).immediateRender = ln(l.immediateRender), this.staggerTo(s, a, l, u, h, f, p)
    }, i.staggerFromTo = function(s, a, l, u, h, f, p, m) {
        return u.startAt = l, uo(u).immediateRender = ln(u.immediateRender), this.staggerTo(s, a, u, h, f, p, m)
    }, i.render = function(s, a, l) {
        var u = this._time,
            h = this._dirty ? this.totalDuration() : this._tDur,
            f = this._dur,
            p = s <= 0 ? 0 : qt(s),
            m = this._zTime < 0 != s < 0 && (this._initted || !f),
            g, v, x, y, T, S, M, C, P, R, N, D;
        if (this !== Xt && p > h && s >= 0 && (p = h), p !== this._tTime || l || m) {
            if (u !== this._time && f && (p += this._time - u, s += this._time - u), g = p, P = this._start, C = this._ts, S = !C, m && (f || (u = this._zTime), (s || !a) && (this._zTime = s)), this._repeat) {
                if (N = this._yoyo, T = f + this._rDelay, this._repeat < -1 && s < 0) return this.totalTime(T * 100 + s, a, l);
                if (g = qt(p % T), p === h ?(y = this._repeat, g = f) : (R = qt(p / T), y = ~~R, y && y === R && (g = f, y--), g > f && (g = f)), R = bs(this._tTime, T), !u && this._tTime && R !== y && this._tTime - R * T - this._dur <= 0 && (R = y), N && y & 1 && (g = f - g, D = 1), y !== R && !this._lock) {
                    var O = N && R & 1,
                        z = O === (N && y & 1);
                    if (y < R && (O = !O), u = O ? 0 : p % f ? f : p, this._lock = 1, this.render(u || (D ? 0 : qt(y * T)), a, !f)._lock = 0, this._tTime = p, !a && this.parent && wn(this, "onRepeat"), this.vars.repeatRefresh && !D && (this.invalidate()._lock = 1, R = y), u && u !== this._time || S !== !this._ts || this.vars.onRepeat && !this.parent && !this._act) return this;
                    if (f = this._dur, h = this._tDur, z && (this._lock = 2, u = O ? f : -1e-4, this.render(u, !0), this.vars.repeatRefresh && !D && this.invalidate()), this._lock = 0, !this._ts && !S) return this;
                    Lg(this, D)
                }
            }
            if (this._hasPause && !this._forcing && this._lock < 2 && (M = AP(this, qt(u), qt(g)), M && (p -= g - (g = M._start))), this._tTime = p, this._time = g, this._act = !C, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = s, u = 0), !u && p && f && !a && !R && (wn(this, "onStart"), this._tTime !== p)) return this;
            if (g >= u && s >= 0)
                for (v = this._first; v;) {
                    if (x = v._next, (v._act || g >= v._start) && v._ts && M !== v) {
                        if (v.parent !== this) return this.render(s, a, l);
                        if (v.render(v._ts > 0 ?(g - v._start) * v._ts : (v._dirty ? v.totalDuration() : v._tDur) + (g - v._start) * v._ts, a, l), g !== this._time || !this._ts && !S) {
                            M = 0, x && (p += this._zTime = -Ot);
                            break
                        }
                    }
                    v = x
                } else {
                    v = this._last;
                    for (var j = s < 0 ? s : g; v;) {
                        if (x = v._prev, (v._act || j <= v._end) && v._ts && M !== v) {
                            if (v.parent !== this) return this.render(s, a, l);
                            if (v.render(v._ts > 0 ?(j - v._start) * v._ts : (v._dirty ? v.totalDuration() : v._tDur) + (j - v._start) * v._ts, a, l || Oe && gh(v)), g !== this._time || !this._ts && !S) {
                                M = 0, x && (p += this._zTime = j ? -Ot : Ot);
                                break
                            }
                        }
                        v = x
                    }
                }
            if (M && !a && (this.pause(), M.render(g >= u ? 0 : -Ot)._zTime = g >= u ? 1 : -1, this._ts)) return this._start = P, Sl(this), this.render(s, a, l);
            this._onUpdate && !a && wn(this, "onUpdate", !0), (p === h && this._tTime >= this.totalDuration() || !p && u) && (P === this._start || Math.abs(C) !== Math.abs(this._ts)) && (this._lock || ((s || !f) && (p === h && this._ts > 0 || !p && this._ts < 0) && nr(this, 1), !a && !(s < 0 && !u) && (p || u || !h) && (wn(this, p === h && s >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(p < h && this.timeScale() > 0) && this._prom())))
        }
        return this
    }, i.add = function(s, a) {
        var l = this;
        if (Oi(a) || (a = Nn(this, a, s)), !(s instanceof Do)) {
            if (Fe(s)) return s.forEach(function(u) {
                return l.add(u, a)
            }), this;
            if (ke(s)) return this.addLabel(s, a);
            if (te(s)) s = fe.delayedCall(0, s);
            else return this
        }
        return this !== s ? ui(this, s, a) : this
    }, i.getChildren = function(s, a, l, u) {
        s === void 0 && (s = !0), a === void 0 && (a = !0), l === void 0 && (l = !0), u === void 0 && (u = -Vn);
        for (var h = [], f = this._first; f;) f._start >= u && (f instanceof fe ? a && h.push(f) : (l && h.push(f), s && h.push.apply(h, f.getChildren(!0, a, l)))), f = f._next;
        return h
    }, i.getById = function(s) {
        for (var a = this.getChildren(1, 1, 1), l = a.length; l--;)
            if (a[l].vars.id === s) return a[l]
    }, i.remove = function(s) {
        return ke(s) ? this.removeLabel(s) : te(s) ? this.killTweensOf(s) : (s.parent === this && Pl(this, s), s === this._recent && (this._recent = this._last), Dr(this))
    }, i.totalTime = function(s, a) {
        return arguments.length ?(this._forcing = 1, !this._dp && this._ts && (this._start = qt(yn.time - (this._ts > 0 ? s / this._ts : (this.totalDuration() - s) / -this._ts))), n.prototype.totalTime.call(this, s, a), this._forcing = 0, this) : this._tTime
    }, i.addLabel = function(s, a) {
        return this.labels[s] = Nn(this, a), this
    }, i.removeLabel = function(s) {
        return delete this.labels[s], this
    }, i.addPause = function(s, a, l) {
        var u = fe.delayedCall(0, a || Eo, l);
        return u.data = "isPause", this._hasPause = 1, ui(this, u, Nn(this, s))
    }, i.removePause = function(s) {
        var a = this._first;
        for (s = Nn(this, s); a;) a._start === s && a.data === "isPause" && nr(a), a = a._next
    }, i.killTweensOf = function(s, a, l) {
        for (var u = this.getTweensOf(s, l), h = u.length; h--;) Hi !== u[h] && u[h].kill(s, a);
        return this
    }, i.getTweensOf = function(s, a) {
        for (var l = [], u = Fn(s), h = this._first, f = Oi(a), p; h;) h instanceof fe ? PP(h._targets, u) && (f ?(!Hi || h._initted && h._ts) && h.globalTime(0) <= a && h.globalTime(h.totalDuration()) > a : !a || h.isActive()) && l.push(h) : (p = h.getTweensOf(u, a)).length && l.push.apply(l, p), h = h._next;
        return l
    }, i.tweenTo = function(s, a) {
        a = a || {};
        var l = this,
            u = Nn(l, s),
            h = a,
            f = h.startAt,
            p = h.onStart,
            m = h.onStartParams,
            g = h.immediateRender,
            v, x = fe.to(l, Cn({
                ease: a.ease || "none",
                lazy: !1,
                immediateRender: !1,
                time: u,
                overwrite: "auto",
                duration: a.duration || Math.abs((u - (f && "time" in f ? f.time : l._time)) / l.timeScale()) || Ot,
                onStart: function() {
                    if (l.pause(), !v) {
                        var T = a.duration || Math.abs((u - (f && "time" in f ? f.time : l._time)) / l.timeScale());
                        x._dur !== T && Ts(x, T, 0, 1).render(x._time, !0, !0), v = 1
                    }
                    p && p.apply(x, m || [])
                }
            }, a));
        return g ? x.render(0) : x
    }, i.tweenFromTo = function(s, a, l) {
        return this.tweenTo(a, Cn({
            startAt: {
                time: Nn(this, s)
            }
        }, l))
    }, i.recent = function() {
        return this._recent
    }, i.nextLabel = function(s) {
        return s === void 0 && (s = this._time), Qd(this, Nn(this, s))
    }, i.previousLabel = function(s) {
        return s === void 0 && (s = this._time), Qd(this, Nn(this, s), 1)
    }, i.currentLabel = function(s) {
        return arguments.length ? this.seek(s, !0) : this.previousLabel(this._time + Ot)
    }, i.shiftChildren = function(s, a, l) {
        l === void 0 && (l = 0);
        var u = this._first,
            h = this.labels,
            f;
        for (s = qt(s); u;) u._start >= l && (u._start += s, u._end += s), u = u._next;
        if (a)
            for (f in h) h[f] >= l && (h[f] += s);
        return Dr(this)
    }, i.invalidate = function(s) {
        var a = this._first;
        for (this._lock = 0; a;) a.invalidate(s), a = a._next;
        return n.prototype.invalidate.call(this, s)
    }, i.clear = function(s) {
        s === void 0 && (s = !0);
        for (var a = this._first, l; a;) l = a._next, this.remove(a), a = l;
        return this._dp && (this._time = this._tTime = this._pTime = 0), s && (this.labels = {}), Dr(this)
    }, i.totalDuration = function(s) {
        var a = 0,
            l = this,
            u = l._last,
            h = Vn,
            f, p, m;
        if (arguments.length) return l.timeScale((l._repeat < 0 ? l.duration() : l.totalDuration()) / (l.reversed() ? -s : s));
        if (l._dirty) {
            for (m = l.parent; u;) f = u._prev, u._dirty && u.totalDuration(), p = u._start, p > h && l._sort && u._ts && !l._lock ?(l._lock = 1, ui(l, u, p - u._delay, 1)._lock = 0) : h = p, p < 0 && u._ts && (a -= p, (!m && !l._dp || m && m.smoothChildTiming) && (l._start += qt(p / l._ts), l._time -= p, l._tTime -= p), l.shiftChildren(-p, !1, -1 / 0), h = 0), u._end > a && u._ts && (a = u._end), u = f;
            Ts(l, l === Xt && l._time > a ? l._time : a, 1, 1), l._dirty = 0
        }
        return l._tDur
    }, t.updateRoot = function(s) {
        if (Xt._ts && (ug(Xt, al(s, Xt)), ag = yn.frame), yn.frame >= qd) {
            qd += Pn.autoSleep || 120;
            var a = Xt._first;
            if ((!a || !a._ts) && Pn.autoSleep && yn._listeners.length < 2) {
                for (; a && !a._ts;) a = a._next;
                a || yn.sleep()
            }
        }
    }, t
})(Do);
Cn(qe.prototype, {
    _lock: 0,
    _hasPause: 0,
    _forcing: 0
});
var $P = function(t, i, r, s, a, l, u) {
        var h = new cn(this._pt, t, i, 0, 1, zg, null, a),
            f = 0,
            p = 0,
            m, g, v, x, y, T, S, M;
        for (h.b = r, h.e = s, r += "", s += "", (S = ~s.indexOf("random(")) && (s = Ao(s)), l && (M = [r, s], l(M, t, i), r = M[0], s = M[1]), g = r.match(yu) || []; m = yu.exec(s);) x = m[0], y = s.substring(f, m.index), v ? v = (v + 1) % 5 : y.substr(-5) === "rgba(" && (v = 1), x !== g[p++] && (T = parseFloat(g[p - 1]) || 0, h._pt = {
            _next: h._pt,
            p: y || p === 1 ? y : ",",
            s: T,
            c: x.charAt(1) === "=" ? fs(T, x) - T : parseFloat(x) - T,
            m: v && v < 4 ? Math.round : 0
        }, f = yu.lastIndex);
        return h.c = f < s.length ? s.substring(f, s.length) : "", h.fp = u, (ig.test(s) || S) && (h.e = 0), this._pt = h, h
    },
    vh = function(t, i, r, s, a, l, u, h, f, p) {
        te(s) && (s = s(a || 0, t, l));
        var m = t[i],
            g = r !== "get" ? r : te(m) ? f ? t[i.indexOf("set") || !te(t["get" + i.substr(3)]) ? i : "get" + i.substr(3)](f) : t[i]() : m,
            v = te(m) ? f ? JP : Ig : xh,
            x;
        if (ke(s) && (~s.indexOf("random(") && (s = Ao(s)), s.charAt(1) === "=" && (x = fs(g, s) + (Be(g) || 0), (x || x === 0) && (s = x))), !p || g !== s || gc) return !isNaN(g * s) && s !== "" ?(x = new cn(this._pt, t, i, +g || 0, s - (g || 0), typeof m == "boolean" ? tS : Ng, 0, v), f && (x.fp = f), u && x.modifier(u, this, t), this._pt = x) : (!m && !(i in t) && dh(i, s), $P.call(this, t, i, g, s, v, h || Pn.stringFilter, f))
    },
    YP = function(t, i, r, s, a) {
        if (te(t) && (t = ho(t, a, i, r, s)), !mi(t) || t.style && t.nodeType || Fe(t) || eg(t)) return ke(t) ? ho(t, a, i, r, s) : t;
        var l = {},
            u;
        for (u in t) l[u] = ho(t[u], a, i, r, s);
        return l
    },
    Rg = function(t, i, r, s, a, l) {
        var u, h, f, p;
        if (gn[t] && (u = new gn[t]).init(a, u.rawVars ? i[t] : YP(i[t], s, a, l, r), r, s, l) !== !1 && (r._pt = h = new cn(r._pt, a, t, 0, 1, u.render, u, 0, u.priority), r !== cs))
            for (f = r._ptLookup[r._targets.indexOf(a)], p = u._props.length; p--;) f[u._props[p]] = h;
        return u
    },
    Hi, gc, yh = function n(t, i, r) {
        var s = t.vars,
            a = s.ease,
            l = s.startAt,
            u = s.immediateRender,
            h = s.lazy,
            f = s.onUpdate,
            p = s.runBackwards,
            m = s.yoyoEase,
            g = s.keyframes,
            v = s.autoRevert,
            x = t._dur,
            y = t._startAt,
            T = t._targets,
            S = t.parent,
            M = S && S.data === "nested" ? S.vars.targets : T,
            C = t._overwrite === "auto" && !uh,
            P = t.timeline,
            R, N, D, O, z, j, Z, F, K, Y, nt, H, Q;
        if (P && (!g || !a) && (a = "none"), t._ease = Or(a, xs.ease), t._yEase = m ? kg(Or(m === !0 ? a : m, xs.ease)) : 0, m && t._yoyo && !t._repeat && (m = t._yEase, t._yEase = t._ease, t._ease = m), t._from = !P && !!s.runBackwards, !P || g && !s.stagger) {
            if (F = T[0] ? Rr(T[0]).harness : 0, H = F && s[F.prop], R = ol(s, ph), y && (y._zTime < 0 && y.progress(1), i < 0 && p && u && !v ? y.render(-1, !0) : y.revert(p && x ? za : bP), y._lazy = 0), l) {
                if (nr(t._startAt = fe.set(T, Cn({
                        data: "isStart",
                        overwrite: !1,
                        parent: S,
                        immediateRender: !0,
                        lazy: !y && ln(h),
                        startAt: null,
                        delay: 0,
                        onUpdate: f && function() {
                            return wn(t, "onUpdate")
                        },
                        stagger: 0
                    }, l))), t._startAt._dp = 0, t._startAt._sat = t, i < 0 && (Oe || !u && !v) && t._startAt.revert(za), u && x && i <= 0 && r <= 0) {
                    i && (t._zTime = i);
                    return
                }
            } else if (p && x && !y) {
                if (i && (u = !1), D = Cn({
                        overwrite: !1,
                        data: "isFromStart",
                        lazy: u && !y && ln(h),
                        immediateRender: u,
                        stagger: 0,
                        parent: S
                    }, R), H && (D[F.prop] = H), nr(t._startAt = fe.set(T, D)), t._startAt._dp = 0, t._startAt._sat = t, i < 0 && (Oe ? t._startAt.revert(za) : t._startAt.render(-1, !0)), t._zTime = i, !u) n(t._startAt, Ot, Ot);
                else if (!i) return
            }
            for (t._pt = t._ptCache = 0, h = x && ln(h) || h && !x, N = 0; N < T.length; N++) {
                if (z = T[N], Z = z._gsap || _h(T)[N]._gsap, t._ptLookup[N] = Y = {}, hc[Z.id] && Ki.length && sl(), nt = M === T ? N : M.indexOf(z), F && (K = new F).init(z, H || R, t, nt, M) !== !1 && (t._pt = O = new cn(t._pt, z, K.name, 0, 1, K.render, K, 0, K.priority), K._props.forEach(function(U) {
                        Y[U] = O
                    }), K.priority && (j = 1)), !F || H)
                    for (D in R) gn[D] && (K = Rg(D, R, t, nt, z, M)) ? K.priority && (j = 1) : Y[D] = O = vh.call(t, z, D, "get", R[D], nt, M, 0, s.stringFilter);
                t._op && t._op[N] && t.kill(z, t._op[N]), C && t._pt && (Hi = t, Xt.killTweensOf(z, Y, t.globalTime(i)), Q = !t.parent, Hi = 0), t._pt && h && (hc[Z.id] = 1)
            }
            j && jg(t), t._onInit && t._onInit(t)
        }
        t._onUpdate = f, t._initted = (!t._op || t._pt) && !Q, g && i <= 0 && P.render(Vn, !0, !0)
    },
    qP = function(t, i, r, s, a, l, u, h) {
        var f = (t._pt && t._ptCache || (t._ptCache = {}))[i],
            p, m, g, v;
        if (!f)
            for (f = t._ptCache[i] = [], g = t._ptLookup, v = t._targets.length; v--;) {
                if (p = g[v][i], p && p.d && p.d._pt)
                    for (p = p.d._pt; p && p.p !== i && p.fp !== i;) p = p._next;
                if (!p) return gc = 1, t.vars[i] = "+=0", yh(t, u), gc = 0, h ? Lo(i + " not eligible for reset") : 1;
                f.push(p)
            }
        for (v = f.length; v--;) m = f[v], p = m._pt || m, p.s = (s || s === 0) && !a ? s : p.s + (s || 0) + l * p.c, p.c = r - p.s, m.e && (m.e = re(r) + Be(m.e)), m.b && (m.b = p.s + Be(m.b))
    },
    XP = function(t, i) {
        var r = t[0] ? Rr(t[0]).harness : 0,
            s = r && r.aliases,
            a, l, u, h;
        if (!s) return i;
        a = ws({}, i);
        for (l in s)
            if (l in a)
                for (h = s[l].split(","), u = h.length; u--;) a[h[u]] = a[l];
        return a
    },
    KP = function(t, i, r, s) {
        var a = i.ease || s || "power1.inOut",
            l, u;
        if (Fe(i)) u = r[t] || (r[t] = []), i.forEach(function(h, f) {
            return u.push({
                t: f / (i.length - 1) * 100,
                v: h,
                e: a
            })
        });
        else
            for (l in i) u = r[l] || (r[l] = []), l === "ease" || u.push({
                t: parseFloat(t),
                v: i[l],
                e: a
            })
    },
    ho = function(t, i, r, s, a) {
        return te(t) ? t.call(i, r, s, a) : ke(t) && ~t.indexOf("random(") ? Ao(t) : t
    },
    Dg = mh + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",
    Og = {};
un(Dg + ",id,stagger,delay,duration,paused,scrollTrigger", function(n) {
    return Og[n] = 1
});
var fe = (function(n) {
    Q_(t, n);

    function t(r, s, a, l) {
        var u;
        typeof s == "number" && (a.duration = s, s = a, a = null), u = n.call(this, l ? s : uo(s)) || this;
        var h = u.vars,
            f = h.duration,
            p = h.delay,
            m = h.immediateRender,
            g = h.stagger,
            v = h.overwrite,
            x = h.keyframes,
            y = h.defaults,
            T = h.scrollTrigger,
            S = h.yoyoEase,
            M = s.parent || Xt,
            C = (Fe(r) || eg(r) ? Oi(r[0]) : "length" in s) ?[r] : Fn(r),
            P, R, N, D, O, z, j, Z;
        if (u._targets = C.length ? _h(C) : Lo("GSAP target " + r + " not found. https://gsap.com", !Pn.nullTargetWarn) || [], u._ptLookup = [], u._overwrite = v, x || g || _a(f) || _a(p)) {
            if (s = u.vars, P = u.timeline = new qe({
                    data: "nested",
                    defaults: y || {},
                    targets: M && M.data === "nested" ? M.vars.targets : C
                }), P.kill(), P.parent = P._dp = ki(u), P._start = 0, g || _a(f) || _a(p)) {
                if (D = C.length, j = g && vg(g), mi(g))
                    for (O in g) ~Dg.indexOf(O) && (Z || (Z = {}), Z[O] = g[O]);
                for (R = 0; R < D; R++) N = ol(s, Og), N.stagger = 0, S && (N.yoyoEase = S), Z && ws(N, Z), z = C[R], N.duration = +ho(f, ki(u), R, z, C), N.delay = (+ho(p, ki(u), R, z, C) || 0) - u._delay, !g && D === 1 && N.delay && (u._delay = p = N.delay, u._start += p, N.delay = 0), P.to(z, N, j ? j(R, z, C) : 0), P._ease = Tt.none;
                P.duration() ? f = p = 0 : u.timeline = 0
            } else if (x) {
                uo(Cn(P.vars.defaults, {
                    ease: "none"
                })), P._ease = Or(x.ease || s.ease || "none");
                var F = 0,
                    K, Y, nt;
                if (Fe(x)) x.forEach(function(H) {
                    return P.to(C, H, ">")
                }), P.duration();
                else {
                    N = {};
                    for (O in x) O === "ease" || O === "easeEach" || KP(O, x[O], N, x.easeEach);
                    for (O in N)
                        for (K = N[O].sort(function(H, Q) {
                                return H.t - Q.t
                            }), F = 0, R = 0; R < K.length; R++) Y = K[R], nt = {
                            ease: Y.e,
                            duration: (Y.t - (R ? K[R - 1].t : 0)) / 100 * f
                        }, nt[O] = Y.v, P.to(C, nt, F), F += nt.duration;
                    P.duration() < f && P.to({}, {
                        duration: f - P.duration()
                    })
                }
            }
            f || u.duration(f = P.duration())
        } else u.timeline = 0;
        return v === !0 && !uh && (Hi = ki(u), Xt.killTweensOf(C), Hi = 0), ui(M, ki(u), a), s.reversed && u.reverse(), s.paused && u.paused(!0), (m || !f && !x && u._start === qt(M._time) && ln(m) && kP(ki(u)) && M.data !== "nested") && (u._tTime = -Ot, u.render(Math.max(0, -p) || 0)), T && pg(ki(u), T), u
    }
    var i = t.prototype;
    return i.render = function(s, a, l) {
        var u = this._time,
            h = this._tDur,
            f = this._dur,
            p = s < 0,
            m = s > h - Ot && !p ? h : s < Ot ? 0 : s,
            g, v, x, y, T, S, M, C, P;
        if (!f) EP(this, s, a, l);
        else if (m !== this._tTime || !s || l || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== p || this._lazy) {
            if (g = m, C = this.timeline, this._repeat) {
                if (y = f + this._rDelay, this._repeat < -1 && p) return this.totalTime(y * 100 + s, a, l);
                if (g = qt(m % y), m === h ?(x = this._repeat, g = f) : (T = qt(m / y), x = ~~T, x && x === T ?(g = f, x--) : g > f && (g = f)), S = this._yoyo && x & 1, S && (P = this._yEase, g = f - g), T = bs(this._tTime, y), g === u && !l && this._initted && x === T) return this._tTime = m, this;
                x !== T && (C && this._yEase && Lg(C, S), this.vars.repeatRefresh && !S && !this._lock && g !== y && this._initted && (this._lock = l = 1, this.render(qt(y * x), !0).invalidate()._lock = 0))
            }
            if (!this._initted) {
                if (mg(this, p ? s : g, l, a, m)) return this._tTime = 0, this;
                if (u !== this._time && !(l && this.vars.repeatRefresh && x !== T)) return this;
                if (f !== this._dur) return this.render(s, a, l)
            }
            if (this._tTime = m, this._time = g, !this._act && this._ts && (this._act = 1, this._lazy = 0), this.ratio = M = (P || this._ease)(g / f), this._from && (this.ratio = M = 1 - M), !u && m && !a && !T && (wn(this, "onStart"), this._tTime !== m)) return this;
            for (v = this._pt; v;) v.r(M, v.d), v = v._next;
            C && C.render(s < 0 ? s : C._dur * C._ease(g / this._dur), a, l) || this._startAt && (this._zTime = s), this._onUpdate && !a && (p && fc(this, s, a, l), wn(this, "onUpdate")), this._repeat && x !== T && this.vars.onRepeat && !a && this.parent && wn(this, "onRepeat"), (m === this._tDur || !m) && this._tTime === m && (p && !this._onUpdate && fc(this, s, !0, !0), (s || !f) && (m === this._tDur && this._ts > 0 || !m && this._ts < 0) && nr(this, 1), !a && !(p && !u) && (m || u || S) && (wn(this, m === h ? "onComplete" : "onReverseComplete", !0), this._prom && !(m < h && this.timeScale() > 0) && this._prom()))
        }
        return this
    }, i.targets = function() {
        return this._targets
    }, i.invalidate = function(s) {
        return (!s || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(s), n.prototype.invalidate.call(this, s)
    }, i.resetTo = function(s, a, l, u, h) {
        Ro || yn.wake(), this._ts || this.play();
        var f = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
            p;
        return this._initted || yh(this, f), p = this._ease(f / this._dur), qP(this, s, a, l, u, p, f, h) ? this.resetTo(s, a, l, u, 1) : (Cl(this, 0), this.parent || fg(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0))
    }, i.kill = function(s, a) {
        if (a === void 0 && (a = "all"), !s && (!a || a === "all")) return this._lazy = this._pt = 0, this.parent ? Ks(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Oe), this;
        if (this.timeline) {
            var l = this.timeline.totalDuration();
            return this.timeline.killTweensOf(s, a, Hi && Hi.vars.overwrite !== !0)._first || Ks(this), this.parent && l !== this.timeline.totalDuration() && Ts(this, this._dur * this.timeline._tDur / l, 0, 1), this
        }
        var u = this._targets,
            h = s ? Fn(s) : u,
            f = this._ptLookup,
            p = this._pt,
            m, g, v, x, y, T, S;
        if ((!a || a === "all") && CP(u, h)) return a === "all" && (this._pt = 0), Ks(this);
        for (m = this._op = this._op || [], a !== "all" && (ke(a) && (y = {}, un(a, function(M) {
                return y[M] = 1
            }), a = y), a = XP(u, a)), S = u.length; S--;)
            if (~h.indexOf(u[S])) {
                g = f[S], a === "all" ?(m[S] = a, x = g, v = {}) : (v = m[S] = m[S] || {}, x = a);
                for (y in x) T = g && g[y], T && ((!("kill" in T.d) || T.d.kill(y) === !0) && Pl(this, T, "_pt"), delete g[y]), v !== "all" && (v[y] = 1)
            }
        return this._initted && !this._pt && p && Ks(this), this
    }, t.to = function(s, a) {
        return new t(s, a, arguments[2])
    }, t.from = function(s, a) {
        return co(1, arguments)
    }, t.delayedCall = function(s, a, l, u) {
        return new t(a, 0, {
            immediateRender: !1,
            lazy: !1,
            overwrite: !1,
            delay: s,
            onComplete: a,
            onReverseComplete: a,
            onCompleteParams: l,
            onReverseCompleteParams: l,
            callbackScope: u
        })
    }, t.fromTo = function(s, a, l) {
        return co(2, arguments)
    }, t.set = function(s, a) {
        return a.duration = 0, a.repeatDelay || (a.repeat = 0), new t(s, a)
    }, t.killTweensOf = function(s, a, l) {
        return Xt.killTweensOf(s, a, l)
    }, t
})(Do);
Cn(fe.prototype, {
    _targets: [],
    _lazy: 0,
    _startAt: 0,
    _op: 0,
    _onInit: 0
});
un("staggerTo,staggerFrom,staggerFromTo", function(n) {
    fe[n] = function() {
        var t = new qe,
            i = pc.call(arguments, 0);
        return i.splice(n === "staggerFromTo" ? 5 : 4, 0, 0), t[n].apply(t, i)
    }
});
var xh = function(t, i, r) {
        return t[i] = r
    },
    Ig = function(t, i, r) {
        return t[i](r)
    },
    JP = function(t, i, r, s) {
        return t[i](s.fp, r)
    },
    QP = function(t, i, r) {
        return t.setAttribute(i, r)
    },
    wh = function(t, i) {
        return te(t[i]) ? Ig : ch(t[i]) && t.setAttribute ? QP : xh
    },
    Ng = function(t, i) {
        return i.set(i.t, i.p, Math.round((i.s + i.c * t) * 1e6) / 1e6, i)
    },
    tS = function(t, i) {
        return i.set(i.t, i.p, !!(i.s + i.c * t), i)
    },
    zg = function(t, i) {
        var r = i._pt,
            s = "";
        if (!t && i.b) s = i.b;
        else if (t === 1 && i.e) s = i.e;
        else {
            for (; r;) s = r.p + (r.m ? r.m(r.s + r.c * t) : Math.round((r.s + r.c * t) * 1e4) / 1e4) + s, r = r._next;
            s += i.c
        }
        i.set(i.t, i.p, s, i)
    },
    bh = function(t, i) {
        for (var r = i._pt; r;) r.r(t, r.d), r = r._next
    },
    eS = function(t, i, r, s) {
        for (var a = this._pt, l; a;) l = a._next, a.p === s && a.modifier(t, i, r), a = l
    },
    nS = function(t) {
        for (var i = this._pt, r, s; i;) s = i._next, i.p === t && !i.op || i.op === t ? Pl(this, i, "_pt") : i.dep || (r = 1), i = s;
        return !r
    },
    iS = function(t, i, r, s) {
        s.mSet(t, i, s.m.call(s.tween, r, s.mt), s)
    },
    jg = function(t) {
        for (var i = t._pt, r, s, a, l; i;) {
            for (r = i._next, s = a; s && s.pr > i.pr;) s = s._next;
            (i._prev = s ? s._prev : l) ? i._prev._next = i: a = i, (i._next = s) ? s._prev = i : l = i, i = r
        }
        t._pt = a
    },
    cn = (function() {
        function n(i, r, s, a, l, u, h, f, p) {
            this.t = r, this.s = a, this.c = l, this.p = s, this.r = u || Ng, this.d = h || this, this.set = f || xh, this.pr = p || 0, this._next = i, i && (i._prev = this)
        }
        var t = n.prototype;
        return t.modifier = function(r, s, a) {
            this.mSet = this.mSet || this.set, this.set = iS, this.m = r, this.mt = a, this.tween = s
        }, n
    })();
un(mh + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger", function(n) {
    return ph[n] = 1
});
Sn.TweenMax = Sn.TweenLite = fe;
Sn.TimelineLite = Sn.TimelineMax = qe;
Xt = new qe({
    sortChildren: !1,
    defaults: xs,
    autoRemoveChildren: !0,
    id: "root",
    smoothChildTiming: !0
});
Pn.stringFilter = Mg;
var Ir = [],
    Ba = {},
    rS = [],
    ep = 0,
    sS = 0,
    Pu = function(t) {
        return (Ba[t] || rS).map(function(i) {
            return i()
        })
    },
    vc = function() {
        var t = Date.now(),
            i = [];
        t - ep > 2 && (Pu("matchMediaInit"), Ir.forEach(function(r) {
            var s = r.queries,
                a = r.conditions,
                l, u, h, f;
            for (u in s) l = oi.matchMedia(s[u]).matches, l && (h = 1), l !== a[u] && (a[u] = l, f = 1);
            f && (r.revert(), h && i.push(r))
        }), Pu("matchMediaRevert"), i.forEach(function(r) {
            return r.onMatch(r, function(s) {
                return r.add(null, s)
            })
        }), ep = t, Pu("matchMedia"))
    },
    Bg = (function() {
        function n(i, r) {
            this.selector = r && mc(r), this.data = [], this._r = [], this.isReverted = !1, this.id = sS++, i && this.add(i)
        }
        var t = n.prototype;
        return t.add = function(r, s, a) {
            te(r) && (a = s, s = r, r = te);
            var l = this,
                u = function() {
                    var f = Gt,
                        p = l.selector,
                        m;
                    return f && f !== l && f.data.push(l), a && (l.selector = mc(a)), Gt = l, m = s.apply(l, arguments), te(m) && l._r.push(m), Gt = f, l.selector = p, l.isReverted = !1, m
                };
            return l.last = u, r === te ? u(l, function(h) {
                return l.add(null, h)
            }) : r ? l[r] = u : u
        }, t.ignore = function(r) {
            var s = Gt;
            Gt = null, r(this), Gt = s
        }, t.getTweens = function() {
            var r = [];
            return this.data.forEach(function(s) {
                return s instanceof n ? r.push.apply(r, s.getTweens()) : s instanceof fe && !(s.parent && s.parent.data === "nested") && r.push(s)
            }), r
        }, t.clear = function() {
            this._r.length = this.data.length = 0
        }, t.kill = function(r, s) {
            var a = this;
            if (r ?(function() {
                    for (var u = a.getTweens(), h = a.data.length, f; h--;) f = a.data[h], f.data === "isFlip" && (f.revert(), f.getChildren(!0, !0, !1).forEach(function(p) {
                        return u.splice(u.indexOf(p), 1)
                    }));
                    for (u.map(function(p) {
                            return {
                                g: p._dur || p._delay || p._sat && !p._sat.vars.immediateRender ? p.globalTime(0) : -1 / 0,
                                t: p
                            }
                        }).sort(function(p, m) {
                            return m.g - p.g || -1 / 0
                        }).forEach(function(p) {
                            return p.t.revert(r)
                        }), h = a.data.length; h--;) f = a.data[h], f instanceof qe ? f.data !== "nested" && (f.scrollTrigger && f.scrollTrigger.revert(), f.kill()) : !(f instanceof fe) && f.revert && f.revert(r);
                    a._r.forEach(function(p) {
                        return p(r, a)
                    }), a.isReverted = !0
                })() : this.data.forEach(function(u) {
                    return u.kill && u.kill()
                }), this.clear(), s)
                for (var l = Ir.length; l--;) Ir[l].id === this.id && Ir.splice(l, 1)
        }, t.revert = function(r) {
            this.kill(r || {})
        }, n
    })(),
    oS = (function() {
        function n(i) {
            this.contexts = [], this.scope = i, Gt && Gt.data.push(this)
        }
        var t = n.prototype;
        return t.add = function(r, s, a) {
            mi(r) || (r = {
                matches: r
            });
            var l = new Bg(0, a || this.scope),
                u = l.conditions = {},
                h, f, p;
            Gt && !l.selector && (l.selector = Gt.selector), this.contexts.push(l), s = l.add("onMatch", s), l.queries = r;
            for (f in r) f === "all" ? p = 1 : (h = oi.matchMedia(r[f]), h && (Ir.indexOf(l) < 0 && Ir.push(l), (u[f] = h.matches) && (p = 1), h.addListener ? h.addListener(vc) : h.addEventListener("change", vc)));
            return p && s(l, function(m) {
                return l.add(null, m)
            }), this
        }, t.revert = function(r) {
            this.kill(r || {})
        }, t.kill = function(r) {
            this.contexts.forEach(function(s) {
                return s.kill(r, !0)
            })
        }, n
    })(),
    ll = {
        registerPlugin: function() {
            for (var t = arguments.length, i = new Array(t), r = 0; r < t; r++) i[r] = arguments[r];
            i.forEach(function(s) {
                return Pg(s)
            })
        },
        timeline: function(t) {
            return new qe(t)
        },
        getTweensOf: function(t, i) {
            return Xt.getTweensOf(t, i)
        },
        getProperty: function(t, i, r, s) {
            ke(t) && (t = Fn(t)[0]);
            var a = Rr(t || {}).get,
                l = r ? hg : cg;
            return r === "native" && (r = ""), t && (i ? l((gn[i] && gn[i].get || a)(t, i, r, s)) : function(u, h, f) {
                return l((gn[u] && gn[u].get || a)(t, u, h, f))
            })
        },
        quickSetter: function(t, i, r) {
            if (t = Fn(t), t.length > 1) {
                var s = t.map(function(p) {
                        return fn.quickSetter(p, i, r)
                    }),
                    a = s.length;
                return function(p) {
                    for (var m = a; m--;) s[m](p)
                }
            }
            t = t[0] || {};
            var l = gn[i],
                u = Rr(t),
                h = u.harness && (u.harness.aliases || {})[i] || i,
                f = l ? function(p) {
                    var m = new l;
                    cs._pt = 0, m.init(t, r ? p + r : p, cs, 0, [t]), m.render(1, m), cs._pt && bh(1, cs)
                } : u.set(t, h);
            return l ? f : function(p) {
                return f(t, h, r ? p + r : p, u, 1)
            }
        },
        quickTo: function(t, i, r) {
            var s, a = fn.to(t, Cn((s = {}, s[i] = "+=0.1", s.paused = !0, s.stagger = 0, s), r || {})),
                l = function(h, f, p) {
                    return a.resetTo(i, h, f, p)
                };
            return l.tween = a, l
        },
        isTweening: function(t) {
            return Xt.getTweensOf(t, !0).length > 0
        },
        defaults: function(t) {
            return t && t.ease && (t.ease = Or(t.ease, xs.ease)), Xd(xs, t || {})
        },
        config: function(t) {
            return Xd(Pn, t || {})
        },
        registerEffect: function(t) {
            var i = t.name,
                r = t.effect,
                s = t.plugins,
                a = t.defaults,
                l = t.extendTimeline;
            (s || "").split(",").forEach(function(u) {
                return u && !gn[u] && !Sn[u] && Lo(i + " effect requires " + u + " plugin.")
            }), xu[i] = function(u, h, f) {
                return r(Fn(u), Cn(h || {}, a), f)
            }, l && (qe.prototype[i] = function(u, h, f) {
                return this.add(xu[i](u, mi(h) ? h : (f = h) && {}, this), f)
            })
        },
        registerEase: function(t, i) {
            Tt[t] = Or(i)
        },
        parseEase: function(t, i) {
            return arguments.length ? Or(t, i) : Tt
        },
        getById: function(t) {
            return Xt.getById(t)
        },
        exportRoot: function(t, i) {
            t === void 0 && (t = {});
            var r = new qe(t),
                s, a;
            for (r.smoothChildTiming = ln(t.smoothChildTiming), Xt.remove(r), r._dp = 0, r._time = r._tTime = Xt._time, s = Xt._first; s;) a = s._next, (i || !(!s._dur && s instanceof fe && s.vars.onComplete === s._targets[0])) && ui(r, s, s._start - s._delay), s = a;
            return ui(Xt, r, 0), r
        },
        context: function(t, i) {
            return t ? new Bg(t, i) : Gt
        },
        matchMedia: function(t) {
            return new oS(t)
        },
        matchMediaRefresh: function() {
            return Ir.forEach(function(t) {
                var i = t.conditions,
                    r, s;
                for (s in i) i[s] && (i[s] = !1, r = 1);
                r && t.revert()
            }) || vc()
        },
        addEventListener: function(t, i) {
            var r = Ba[t] || (Ba[t] = []);
            ~r.indexOf(i) || r.push(i)
        },
        removeEventListener: function(t, i) {
            var r = Ba[t],
                s = r && r.indexOf(i);
            s >= 0 && r.splice(s, 1)
        },
        utils: {
            wrap: jP,
            wrapYoyo: BP,
            distribute: vg,
            random: xg,
            snap: yg,
            normalize: zP,
            getUnit: Be,
            clamp: DP,
            splitColor: Sg,
            toArray: Fn,
            selector: mc,
            mapRange: bg,
            pipe: IP,
            unitize: NP,
            interpolate: VP,
            shuffle: gg
        },
        install: sg,
        effects: xu,
        ticker: yn,
        updateRoot: qe.updateRoot,
        plugins: gn,
        globalTimeline: Xt,
        core: {
            PropTween: cn,
            globals: og,
            Tween: fe,
            Timeline: qe,
            Animation: Do,
            getCache: Rr,
            _removeLinkedListItem: Pl,
            reverting: function() {
                return Oe
            },
            context: function(t) {
                return t && Gt && (Gt.data.push(t), t._ctx = Gt), Gt
            },
            suppressOverwrites: function(t) {
                return uh = t
            }
        }
    };
un("to,from,fromTo,delayedCall,set,killTweensOf", function(n) {
    return ll[n] = fe[n]
});
yn.add(qe.updateRoot);
cs = ll.to({}, {
    duration: 0
});
var aS = function(t, i) {
        for (var r = t._pt; r && r.p !== i && r.op !== i && r.fp !== i;) r = r._next;
        return r
    },
    lS = function(t, i) {
        var r = t._targets,
            s, a, l;
        for (s in i)
            for (a = r.length; a--;) l = t._ptLookup[a][s], l && (l = l.d) && (l._pt && (l = aS(l, s)), l && l.modifier && l.modifier(i[s], t, r[a], s))
    },
    Su = function(t, i) {
        return {
            name: t,
            headless: 1,
            rawVars: 1,
            init: function(s, a, l) {
                l._onInit = function(u) {
                    var h, f;
                    if (ke(a) && (h = {}, un(a, function(p) {
                            return h[p] = 1
                        }), a = h), i) {
                        h = {};
                        for (f in a) h[f] = i(a[f]);
                        a = h
                    }
                    lS(u, a)
                }
            }
        }
    },
    fn = ll.registerPlugin({
        name: "attr",
        init: function(t, i, r, s, a) {
            var l, u, h;
            this.tween = r;
            for (l in i) h = t.getAttribute(l) || "", u = this.add(t, "setAttribute", (h || 0) + "", i[l], s, a, 0, 0, l), u.op = l, u.b = h, this._props.push(l)
        },
        render: function(t, i) {
            for (var r = i._pt; r;) Oe ? r.set(r.t, r.p, r.b, r) : r.r(t, r.d), r = r._next
        }
    }, {
        name: "endArray",
        headless: 1,
        init: function(t, i) {
            for (var r = i.length; r--;) this.add(t, r, t[r] || 0, i[r], 0, 0, 0, 0, 0, 1)
        }
    }, Su("roundProps", _c), Su("modifiers"), Su("snap", yg)) || ll;
fe.version = qe.version = fn.version = "3.14.2";
rg = 1;
hh() && Ps();
Tt.Power0;
Tt.Power1;
Tt.Power2;
Tt.Power3;
Tt.Power4;
Tt.Linear;
Tt.Quad;
Tt.Cubic;
Tt.Quart;
Tt.Quint;
Tt.Strong;
Tt.Elastic;
Tt.Back;
Tt.SteppedEase;
Tt.Bounce;
Tt.Sine;
Tt.Expo;
Tt.Circ;
/*!
 * CSSPlugin 3.14.2
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */
var np, Gi, ds, Th, kr, ip, Ph, uS = function() {
        return typeof window < "u"
    },
    Ii = {},
    br = 180 / Math.PI,
    ps = Math.PI / 180,
    Qr = Math.atan2,
    rp = 1e8,
    Sh = /([A-Z])/g,
    cS = /(left|right|width|margin|padding|x)/i,
    hS = /[\s,\(]\S/,
    ci = {
        autoAlpha: "opacity,visibility",
        scale: "scaleX,scaleY",
        alpha: "opacity"
    },
    yc = function(t, i) {
        return i.set(i.t, i.p, Math.round((i.s + i.c * t) * 1e4) / 1e4 + i.u, i)
    },
    fS = function(t, i) {
        return i.set(i.t, i.p, t === 1 ? i.e : Math.round((i.s + i.c * t) * 1e4) / 1e4 + i.u, i)
    },
    dS = function(t, i) {
        return i.set(i.t, i.p, t ? Math.round((i.s + i.c * t) * 1e4) / 1e4 + i.u : i.b, i)
    },
    pS = function(t, i) {
        return i.set(i.t, i.p, t === 1 ? i.e : t ? Math.round((i.s + i.c * t) * 1e4) / 1e4 + i.u : i.b, i)
    },
    mS = function(t, i) {
        var r = i.s + i.c * t;
        i.set(i.t, i.p, ~~(r + (r < 0 ? -.5 : .5)) + i.u, i)
    },
    Vg = function(t, i) {
        return i.set(i.t, i.p, t ? i.e : i.b, i)
    },
    Fg = function(t, i) {
        return i.set(i.t, i.p, t !== 1 ? i.b : i.e, i)
    },
    _S = function(t, i, r) {
        return t.style[i] = r
    },
    gS = function(t, i, r) {
        return t.style.setProperty(i, r)
    },
    vS = function(t, i, r) {
        return t._gsap[i] = r
    },
    yS = function(t, i, r) {
        return t._gsap.scaleX = t._gsap.scaleY = r
    },
    xS = function(t, i, r, s, a) {
        var l = t._gsap;
        l.scaleX = l.scaleY = r, l.renderTransform(a, l)
    },
    wS = function(t, i, r, s, a) {
        var l = t._gsap;
        l[i] = r, l.renderTransform(a, l)
    },
    Kt = "transform",
    hn = Kt + "Origin",
    bS = function n(t, i) {
        var r = this,
            s = this.target,
            a = s.style,
            l = s._gsap;
        if (t in Ii && a) {
            if (this.tfm = this.tfm || {}, t !== "transform") t = ci[t] || t, ~t.indexOf(",") ? t.split(",").forEach(function(u) {
                return r.tfm[u] = Li(s, u)
            }) : this.tfm[t] = l.x ? l[t] : Li(s, t), t === hn && (this.tfm.zOrigin = l.zOrigin);
            else return ci.transform.split(",").forEach(function(u) {
                return n.call(r, u, i)
            });
            if (this.props.indexOf(Kt) >= 0) return;
            l.svg && (this.svgo = s.getAttribute("data-svg-origin"), this.props.push(hn, i, "")), t = Kt
        }(a || i) && this.props.push(t, i, a[t])
    },
    Zg = function(t) {
        t.translate && (t.removeProperty("translate"), t.removeProperty("scale"), t.removeProperty("rotate"))
    },
    TS = function() {
        var t = this.props,
            i = this.target,
            r = i.style,
            s = i._gsap,
            a, l;
        for (a = 0; a < t.length; a += 3) t[a + 1] ? t[a + 1] === 2 ? i[t[a]](t[a + 2]) : i[t[a]] = t[a + 2] : t[a + 2] ? r[t[a]] = t[a + 2] : r.removeProperty(t[a].substr(0, 2) === "--" ? t[a] : t[a].replace(Sh, "-$1").toLowerCase());
        if (this.tfm) {
            for (l in this.tfm) s[l] = this.tfm[l];
            s.svg && (s.renderTransform(), i.setAttribute("data-svg-origin", this.svgo || "")), a = Ph(), (!a || !a.isStart) && !r[Kt] && (Zg(r), s.zOrigin && r[hn] && (r[hn] += " " + s.zOrigin + "px", s.zOrigin = 0, s.renderTransform()), s.uncache = 1)
        }
    },
    Wg = function(t, i) {
        var r = {
            target: t,
            props: [],
            revert: TS,
            save: bS
        };
        return t._gsap || fn.core.getCache(t), i && t.style && t.nodeType && i.split(",").forEach(function(s) {
            return r.save(s)
        }), r
    },
    Ug, xc = function(t, i) {
        var r = Gi.createElementNS ? Gi.createElementNS((i || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), t) : Gi.createElement(t);
        return r && r.style ? r : Gi.createElement(t)
    },
    bn = function n(t, i, r) {
        var s = getComputedStyle(t);
        return s[i] || s.getPropertyValue(i.replace(Sh, "-$1").toLowerCase()) || s.getPropertyValue(i) || !r && n(t, Ss(i) || i, 1) || ""
    },
    sp = "O,Moz,ms,Ms,Webkit".split(","),
    Ss = function(t, i, r) {
        var s = i || kr,
            a = s.style,
            l = 5;
        if (t in a && !r) return t;
        for (t = t.charAt(0).toUpperCase() + t.substr(1); l-- && !(sp[l] + t in a););
        return l < 0 ? null : (l === 3 ? "ms" : l >= 0 ? sp[l] : "") + t
    },
    wc = function() {
        uS() && window.document && (np = window, Gi = np.document, ds = Gi.documentElement, kr = xc("div") || {
            style: {}
        }, xc("div"), Kt = Ss(Kt), hn = Kt + "Origin", kr.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Ug = !!Ss("perspective"), Ph = fn.core.reverting, Th = 1)
    },
    op = function(t) {
        var i = t.ownerSVGElement,
            r = xc("svg", i && i.getAttribute("xmlns") || "http://www.w3.org/2000/svg"),
            s = t.cloneNode(!0),
            a;
        s.style.display = "block", r.appendChild(s), ds.appendChild(r);
        try {
            a = s.getBBox()
        } catch {}
        return r.removeChild(s), ds.removeChild(r), a
    },
    ap = function(t, i) {
        for (var r = i.length; r--;)
            if (t.hasAttribute(i[r])) return t.getAttribute(i[r])
    },
    Hg = function(t) {
        var i, r;
        try {
            i = t.getBBox()
        } catch {
            i = op(t), r = 1
        }
        return i && (i.width || i.height) || r || (i = op(t)), i && !i.width && !i.x && !i.y ? {
            x: +ap(t, ["x", "cx", "x1"]) || 0,
            y: +ap(t, ["y", "cy", "y1"]) || 0,
            width: 0,
            height: 0
        } : i
    },
    Gg = function(t) {
        return !!(t.getCTM && (!t.parentNode || t.ownerSVGElement) && Hg(t))
    },
    ir = function(t, i) {
        if (i) {
            var r = t.style,
                s;
            i in Ii && i !== hn && (i = Kt), r.removeProperty ?(s = i.substr(0, 2), (s === "ms" || i.substr(0, 6) === "webkit") && (i = "-" + i), r.removeProperty(s === "--" ? i : i.replace(Sh, "-$1").toLowerCase())) : r.removeAttribute(i)
        }
    },
    $i = function(t, i, r, s, a, l) {
        var u = new cn(t._pt, i, r, 0, 1, l ? Fg : Vg);
        return t._pt = u, u.b = s, u.e = a, t._props.push(r), u
    },
    lp = {
        deg: 1,
        rad: 1,
        turn: 1
    },
    PS = {
        grid: 1,
        flex: 1
    },
    rr = function n(t, i, r, s) {
        var a = parseFloat(r) || 0,
            l = (r + "").trim().substr((a + "").length) || "px",
            u = kr.style,
            h = cS.test(i),
            f = t.tagName.toLowerCase() === "svg",
            p = (f ? "client" : "offset") + (h ? "Width" : "Height"),
            m = 100,
            g = s === "px",
            v = s === "%",
            x, y, T, S;
        if (s === l || !a || lp[s] || lp[l]) return a;
        if (l !== "px" && !g && (a = n(t, i, r, "px")), S = t.getCTM && Gg(t), (v || l === "%") && (Ii[i] || ~i.indexOf("adius"))) return x = S ? t.getBBox()[h ? "width" : "height"] : t[p], re(v ? a / x * m : a / 100 * x);
        if (u[h ? "width" : "height"] = m + (g ? l : s), y = s !== "rem" && ~i.indexOf("adius") || s === "em" && t.appendChild && !f ? t : t.parentNode, S && (y = (t.ownerSVGElement || {}).parentNode), (!y || y === Gi || !y.appendChild) && (y = Gi.body), T = y._gsap, T && v && T.width && h && T.time === yn.time && !T.uncache) return re(a / T.width * m);
        if (v && (i === "height" || i === "width")) {
            var M = t.style[i];
            t.style[i] = m + s, x = t[p], M ? t.style[i] = M : ir(t, i)
        } else(v || l === "%") && !PS[bn(y, "display")] && (u.position = bn(t, "position")), y === t && (u.position = "static"), y.appendChild(kr), x = kr[p], y.removeChild(kr), u.position = "absolute";
        return h && v && (T = Rr(y), T.time = yn.time, T.width = y[p]), re(g ? x * a / m : x && a ? m / x * a : 0)
    },
    Li = function(t, i, r, s) {
        var a;
        return Th || wc(), i in ci && i !== "transform" && (i = ci[i], ~i.indexOf(",") && (i = i.split(",")[0])), Ii[i] && i !== "transform" ?(a = Io(t, s), a = i !== "transformOrigin" ? a[i] : a.svg ? a.origin : cl(bn(t, hn)) + " " + a.zOrigin + "px") : (a = t.style[i], (!a || a === "auto" || s || ~(a + "").indexOf("calc(")) && (a = ul[i] && ul[i](t, i, r) || bn(t, i) || lg(t, i) || (i === "opacity" ? 1 : 0))), r && !~(a + "").trim().indexOf(" ") ? rr(t, i, a, r) + r : a
    },
    SS = function(t, i, r, s) {
        if (!r || r === "none") {
            var a = Ss(i, t, 1),
                l = a && bn(t, a, 1);
            l && l !== r ?(i = a, r = l) : i === "borderColor" && (r = bn(t, "borderTopColor"))
        }
        var u = new cn(this._pt, t.style, i, 0, 1, zg),
            h = 0,
            f = 0,
            p, m, g, v, x, y, T, S, M, C, P, R;
        if (u.b = r, u.e = s, r += "", s += "", s.substring(0, 6) === "var(--" && (s = bn(t, s.substring(4, s.indexOf(")")))), s === "auto" && (y = t.style[i], t.style[i] = s, s = bn(t, i) || s, y ? t.style[i] = y : ir(t, i)), p = [r, s], Mg(p), r = p[0], s = p[1], g = r.match(us) || [], R = s.match(us) || [], R.length) {
            for (; m = us.exec(s);) T = m[0], M = s.substring(h, m.index), x ? x = (x + 1) % 5 : (M.substr(-5) === "rgba(" || M.substr(-5) === "hsla(") && (x = 1), T !== (y = g[f++] || "") && (v = parseFloat(y) || 0, P = y.substr((v + "").length), T.charAt(1) === "=" && (T = fs(v, T) + P), S = parseFloat(T), C = T.substr((S + "").length), h = us.lastIndex - C.length, C || (C = C || Pn.units[i] || P, h === s.length && (s += C, u.e += C)), P !== C && (v = rr(t, i, y, C) || 0), u._pt = {
                _next: u._pt,
                p: M || f === 1 ? M : ",",
                s: v,
                c: S - v,
                m: x && x < 4 || i === "zIndex" ? Math.round : 0
            });
            u.c = h < s.length ? s.substring(h, s.length) : ""
        } else u.r = i === "display" && s === "none" ? Fg : Vg;
        return ig.test(s) && (u.e = 0), this._pt = u, u
    },
    up = {
        top: "0%",
        bottom: "100%",
        left: "0%",
        right: "100%",
        center: "50%"
    },
    CS = function(t) {
        var i = t.split(" "),
            r = i[0],
            s = i[1] || "50%";
        return (r === "top" || r === "bottom" || s === "left" || s === "right") && (t = r, r = s, s = t), i[0] = up[r] || r, i[1] = up[s] || s, i.join(" ")
    },
    MS = function(t, i) {
        if (i.tween && i.tween._time === i.tween._dur) {
            var r = i.t,
                s = r.style,
                a = i.u,
                l = r._gsap,
                u, h, f;
            if (a === "all" || a === !0) s.cssText = "", h = 1;
            else
                for (a = a.split(","), f = a.length; --f > -1;) u = a[f], Ii[u] && (h = 1, u = u === "transformOrigin" ? hn : Kt), ir(r, u);
            h && (ir(r, Kt), l && (l.svg && r.removeAttribute("transform"), s.scale = s.rotate = s.translate = "none", Io(r, 1), l.uncache = 1, Zg(s)))
        }
    },
    ul = {
        clearProps: function(t, i, r, s, a) {
            if (a.data !== "isFromStart") {
                var l = t._pt = new cn(t._pt, i, r, 0, 0, MS);
                return l.u = s, l.pr = -10, l.tween = a, t._props.push(r), 1
            }
        }
    },
    Oo = [1, 0, 0, 1, 0, 0],
    $g = {},
    Yg = function(t) {
        return t === "matrix(1, 0, 0, 1, 0, 0)" || t === "none" || !t
    },
    cp = function(t) {
        var i = bn(t, Kt);
        return Yg(i) ? Oo : i.substr(7).match(ng).map(re)
    },
    Ch = function(t, i) {
        var r = t._gsap || Rr(t),
            s = t.style,
            a = cp(t),
            l, u, h, f;
        return r.svg && t.getAttribute("transform") ?(h = t.transform.baseVal.consolidate().matrix, a = [h.a, h.b, h.c, h.d, h.e, h.f], a.join(",") === "1,0,0,1,0,0" ? Oo : a) : (a === Oo && !t.offsetParent && t !== ds && !r.svg && (h = s.display, s.display = "block", l = t.parentNode, (!l || !t.offsetParent && !t.getBoundingClientRect().width) && (f = 1, u = t.nextElementSibling, ds.appendChild(t)), a = cp(t), h ? s.display = h : ir(t, "display"), f && (u ? l.insertBefore(t, u) : l ? l.appendChild(t) : ds.removeChild(t))), i && a.length > 6 ?[a[0], a[1], a[4], a[5], a[12], a[13]] : a)
    },
    bc = function(t, i, r, s, a, l) {
        var u = t._gsap,
            h = a || Ch(t, !0),
            f = u.xOrigin || 0,
            p = u.yOrigin || 0,
            m = u.xOffset || 0,
            g = u.yOffset || 0,
            v = h[0],
            x = h[1],
            y = h[2],
            T = h[3],
            S = h[4],
            M = h[5],
            C = i.split(" "),
            P = parseFloat(C[0]) || 0,
            R = parseFloat(C[1]) || 0,
            N, D, O, z;
        r ? h !== Oo && (D = v * T - x * y) && (O = P * (T / D) + R * (-y / D) + (y * M - T * S) / D, z = P * (-x / D) + R * (v / D) - (v * M - x * S) / D, P = O, R = z) : (N = Hg(t), P = N.x + (~C[0].indexOf("%") ? P / 100 * N.width : P), R = N.y + (~(C[1] || C[0]).indexOf("%") ? R / 100 * N.height : R)), s || s !== !1 && u.smooth ?(S = P - f, M = R - p, u.xOffset = m + (S * v + M * y) - S, u.yOffset = g + (S * x + M * T) - M) : u.xOffset = u.yOffset = 0, u.xOrigin = P, u.yOrigin = R, u.smooth = !!s, u.origin = i, u.originIsAbsolute = !!r, t.style[hn] = "0px 0px", l && ($i(l, u, "xOrigin", f, P), $i(l, u, "yOrigin", p, R), $i(l, u, "xOffset", m, u.xOffset), $i(l, u, "yOffset", g, u.yOffset)), t.setAttribute("data-svg-origin", P + " " + R)
    },
    Io = function(t, i) {
        var r = t._gsap || new Ag(t);
        if ("x" in r && !i && !r.uncache) return r;
        var s = t.style,
            a = r.scaleX < 0,
            l = "px",
            u = "deg",
            h = getComputedStyle(t),
            f = bn(t, hn) || "0",
            p, m, g, v, x, y, T, S, M, C, P, R, N, D, O, z, j, Z, F, K, Y, nt, H, Q, U, dt, E, tt, Ct, zt, ht, lt;
        return p = m = g = y = T = S = M = C = P = 0, v = x = 1, r.svg = !!(t.getCTM && Gg(t)), h.translate && ((h.translate !== "none" || h.scale !== "none" || h.rotate !== "none") && (s[Kt] = (h.translate !== "none" ? "translate3d(" + (h.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (h.rotate !== "none" ? "rotate(" + h.rotate + ") " : "") + (h.scale !== "none" ? "scale(" + h.scale.split(" ").join(",") + ") " : "") + (h[Kt] !== "none" ? h[Kt] : "")), s.scale = s.rotate = s.translate = "none"), D = Ch(t, r.svg), r.svg && (r.uncache ?(U = t.getBBox(), f = r.xOrigin - U.x + "px " + (r.yOrigin - U.y) + "px", Q = "") : Q = !i && t.getAttribute("data-svg-origin"), bc(t, Q || f, !!Q || r.originIsAbsolute, r.smooth !== !1, D)), R = r.xOrigin || 0, N = r.yOrigin || 0, D !== Oo && (Z = D[0], F = D[1], K = D[2], Y = D[3], p = nt = D[4], m = H = D[5], D.length === 6 ?(v = Math.sqrt(Z * Z + F * F), x = Math.sqrt(Y * Y + K * K), y = Z || F ? Qr(F, Z) * br : 0, M = K || Y ? Qr(K, Y) * br + y : 0, M && (x *= Math.abs(Math.cos(M * ps))), r.svg && (p -= R - (R * Z + N * K), m -= N - (R * F + N * Y))) : (lt = D[6], zt = D[7], E = D[8], tt = D[9], Ct = D[10], ht = D[11], p = D[12], m = D[13], g = D[14], O = Qr(lt, Ct), T = O * br, O && (z = Math.cos(-O), j = Math.sin(-O), Q = nt * z + E * j, U = H * z + tt * j, dt = lt * z + Ct * j, E = nt * -j + E * z, tt = H * -j + tt * z, Ct = lt * -j + Ct * z, ht = zt * -j + ht * z, nt = Q, H = U, lt = dt), O = Qr(-K, Ct), S = O * br, O && (z = Math.cos(-O), j = Math.sin(-O), Q = Z * z - E * j, U = F * z - tt * j, dt = K * z - Ct * j, ht = Y * j + ht * z, Z = Q, F = U, K = dt), O = Qr(F, Z), y = O * br, O && (z = Math.cos(O), j = Math.sin(O), Q = Z * z + F * j, U = nt * z + H * j, F = F * z - Z * j, H = H * z - nt * j, Z = Q, nt = U), T && Math.abs(T) + Math.abs(y) > 359.9 && (T = y = 0, S = 180 - S), v = re(Math.sqrt(Z * Z + F * F + K * K)), x = re(Math.sqrt(H * H + lt * lt)), O = Qr(nt, H), M = Math.abs(O) > 2e-4 ? O * br : 0, P = ht ? 1 / (ht < 0 ? -ht : ht) : 0), r.svg && (Q = t.getAttribute("transform"), r.forceCSS = t.setAttribute("transform", "") || !Yg(bn(t, Kt)), Q && t.setAttribute("transform", Q))), Math.abs(M) > 90 && Math.abs(M) < 270 && (a ?(v *= -1, M += y <= 0 ? 180 : -180, y += y <= 0 ? 180 : -180) : (x *= -1, M += M <= 0 ? 180 : -180)), i = i || r.uncache, r.x = p - ((r.xPercent = p && (!i && r.xPercent || (Math.round(t.offsetWidth / 2) === Math.round(-p) ? -50 : 0))) ? t.offsetWidth * r.xPercent / 100 : 0) + l, r.y = m - ((r.yPercent = m && (!i && r.yPercent || (Math.round(t.offsetHeight / 2) === Math.round(-m) ? -50 : 0))) ? t.offsetHeight * r.yPercent / 100 : 0) + l, r.z = g + l, r.scaleX = re(v), r.scaleY = re(x), r.rotation = re(y) + u, r.rotationX = re(T) + u, r.rotationY = re(S) + u, r.skewX = M + u, r.skewY = C + u, r.transformPerspective = P + l, (r.zOrigin = parseFloat(f.split(" ")[2]) || !i && r.zOrigin || 0) && (s[hn] = cl(f)), r.xOffset = r.yOffset = 0, r.force3D = Pn.force3D, r.renderTransform = r.svg ? LS : Ug ? qg : kS, r.uncache = 0, r
    },
    cl = function(t) {
        return (t = t.split(" "))[0] + " " + t[1]
    },
    Cu = function(t, i, r) {
        var s = Be(i);
        return re(parseFloat(i) + parseFloat(rr(t, "x", r + "px", s))) + s
    },
    kS = function(t, i) {
        i.z = "0px", i.rotationY = i.rotationX = "0deg", i.force3D = 0, qg(t, i)
    },
    vr = "0deg",
    Gs = "0px",
    yr = ") ",
    qg = function(t, i) {
        var r = i || this,
            s = r.xPercent,
            a = r.yPercent,
            l = r.x,
            u = r.y,
            h = r.z,
            f = r.rotation,
            p = r.rotationY,
            m = r.rotationX,
            g = r.skewX,
            v = r.skewY,
            x = r.scaleX,
            y = r.scaleY,
            T = r.transformPerspective,
            S = r.force3D,
            M = r.target,
            C = r.zOrigin,
            P = "",
            R = S === "auto" && t && t !== 1 || S === !0;
        if (C && (m !== vr || p !== vr)) {
            var N = parseFloat(p) * ps,
                D = Math.sin(N),
                O = Math.cos(N),
                z;
            N = parseFloat(m) * ps, z = Math.cos(N), l = Cu(M, l, D * z * -C), u = Cu(M, u, -Math.sin(N) * -C), h = Cu(M, h, O * z * -C + C)
        }
        T !== Gs && (P += "perspective(" + T + yr), (s || a) && (P += "translate(" + s + "%, " + a + "%) "), (R || l !== Gs || u !== Gs || h !== Gs) && (P += h !== Gs || R ? "translate3d(" + l + ", " + u + ", " + h + ") " : "translate(" + l + ", " + u + yr), f !== vr && (P += "rotate(" + f + yr), p !== vr && (P += "rotateY(" + p + yr), m !== vr && (P += "rotateX(" + m + yr), (g !== vr || v !== vr) && (P += "skew(" + g + ", " + v + yr), (x !== 1 || y !== 1) && (P += "scale(" + x + ", " + y + yr), M.style[Kt] = P || "translate(0, 0)"
    },
    LS = function(t, i) {
        var r = i || this,
            s = r.xPercent,
            a = r.yPercent,
            l = r.x,
            u = r.y,
            h = r.rotation,
            f = r.skewX,
            p = r.skewY,
            m = r.scaleX,
            g = r.scaleY,
            v = r.target,
            x = r.xOrigin,
            y = r.yOrigin,
            T = r.xOffset,
            S = r.yOffset,
            M = r.forceCSS,
            C = parseFloat(l),
            P = parseFloat(u),
            R, N, D, O, z;
        h = parseFloat(h), f = parseFloat(f), p = parseFloat(p), p && (p = parseFloat(p), f += p, h += p), h || f ?(h *= ps, f *= ps, R = Math.cos(h) * m, N = Math.sin(h) * m, D = Math.sin(h - f) * -g, O = Math.cos(h - f) * g, f && (p *= ps, z = Math.tan(f - p), z = Math.sqrt(1 + z * z), D *= z, O *= z, p && (z = Math.tan(p), z = Math.sqrt(1 + z * z), R *= z, N *= z)), R = re(R), N = re(N), D = re(D), O = re(O)) : (R = m, O = g, N = D = 0), (C && !~(l + "").indexOf("px") || P && !~(u + "").indexOf("px")) && (C = rr(v, "x", l, "px"), P = rr(v, "y", u, "px")), (x || y || T || S) && (C = re(C + x - (x * R + y * D) + T), P = re(P + y - (x * N + y * O) + S)), (s || a) && (z = v.getBBox(), C = re(C + s / 100 * z.width), P = re(P + a / 100 * z.height)), z = "matrix(" + R + "," + N + "," + D + "," + O + "," + C + "," + P + ")", v.setAttribute("transform", z), M && (v.style[Kt] = z)
    },
    ES = function(t, i, r, s, a) {
        var l = 360,
            u = ke(a),
            h = parseFloat(a) * (u && ~a.indexOf("rad") ? br : 1),
            f = h - s,
            p = s + f + "deg",
            m, g;
        return u && (m = a.split("_")[1], m === "short" && (f %= l, f !== f % (l / 2) && (f += f < 0 ? l : -l)), m === "cw" && f < 0 ? f = (f + l * rp) % l - ~~(f / l) * l : m === "ccw" && f > 0 && (f = (f - l * rp) % l - ~~(f / l) * l)), t._pt = g = new cn(t._pt, i, r, s, f, fS), g.e = p, g.u = "deg", t._props.push(r), g
    },
    hp = function(t, i) {
        for (var r in i) t[r] = i[r];
        return t
    },
    AS = function(t, i, r) {
        var s = hp({}, r._gsap),
            a = "perspective,force3D,transformOrigin,svgOrigin",
            l = r.style,
            u, h, f, p, m, g, v, x;
        s.svg ?(f = r.getAttribute("transform"), r.setAttribute("transform", ""), l[Kt] = i, u = Io(r, 1), ir(r, Kt), r.setAttribute("transform", f)) : (f = getComputedStyle(r)[Kt], l[Kt] = i, u = Io(r, 1), l[Kt] = f);
        for (h in Ii) f = s[h], p = u[h], f !== p && a.indexOf(h) < 0 && (v = Be(f), x = Be(p), m = v !== x ? rr(r, h, f, x) : parseFloat(f), g = parseFloat(p), t._pt = new cn(t._pt, u, h, m, g - m, yc), t._pt.u = x || 0, t._props.push(h));
        hp(u, s)
    };
un("padding,margin,Width,Radius", function(n, t) {
    var i = "Top",
        r = "Right",
        s = "Bottom",
        a = "Left",
        l = (t < 3 ?[i, r, s, a] : [i + a, i + r, s + r, s + a]).map(function(u) {
            return t < 2 ? n + u : "border" + u + n
        });
    ul[t > 1 ? "border" + n : n] = function(u, h, f, p, m) {
        var g, v;
        if (arguments.length < 4) return g = l.map(function(x) {
            return Li(u, x, f)
        }), v = g.join(" "), v.split(g[0]).length === 5 ? g[0] : v;
        g = (p + "").split(" "), v = {}, l.forEach(function(x, y) {
            return v[x] = g[y] = g[y] || g[(y - 1) / 2 | 0]
        }), u.init(h, v, m)
    }
});
var Xg = {
    name: "css",
    register: wc,
    targetTest: function(t) {
        return t.style && t.nodeType
    },
    init: function(t, i, r, s, a) {
        var l = this._props,
            u = t.style,
            h = r.vars.startAt,
            f, p, m, g, v, x, y, T, S, M, C, P, R, N, D, O, z;
        Th || wc(), this.styles = this.styles || Wg(t), O = this.styles.props, this.tween = r;
        for (y in i)
            if (y !== "autoRound" && (p = i[y], !(gn[y] && Rg(y, i, r, s, t, a)))) {
                if (v = typeof p, x = ul[y], v === "function" && (p = p.call(r, s, t, a), v = typeof p), v === "string" && ~p.indexOf("random(") && (p = Ao(p)), x) x(this, t, y, p, r) && (D = 1);
                else if (y.substr(0, 2) === "--") f = (getComputedStyle(t).getPropertyValue(y) + "").trim(), p += "", Ji.lastIndex = 0, Ji.test(f) || (T = Be(f), S = Be(p), S ? T !== S && (f = rr(t, y, f, S) + S) : T && (p += T)), this.add(u, "setProperty", f, p, s, a, 0, 0, y), l.push(y), O.push(y, 0, u[y]);
                else if (v !== "undefined") {
                    if (h && y in h ?(f = typeof h[y] == "function" ? h[y].call(r, s, t, a) : h[y], ke(f) && ~f.indexOf("random(") && (f = Ao(f)), Be(f + "") || f === "auto" || (f += Pn.units[y] || Be(Li(t, y)) || ""), (f + "").charAt(1) === "=" && (f = Li(t, y))) : f = Li(t, y), g = parseFloat(f), M = v === "string" && p.charAt(1) === "=" && p.substr(0, 2), M && (p = p.substr(2)), m = parseFloat(p), y in ci && (y === "autoAlpha" && (g === 1 && Li(t, "visibility") === "hidden" && m && (g = 0), O.push("visibility", 0, u.visibility), $i(this, u, "visibility", g ? "inherit" : "hidden", m ? "inherit" : "hidden", !m)), y !== "scale" && y !== "transform" && (y = ci[y], ~y.indexOf(",") && (y = y.split(",")[0]))), C = y in Ii, C) {
                        if (this.styles.save(y), z = p, v === "string" && p.substring(0, 6) === "var(--") {
                            if (p = bn(t, p.substring(4, p.indexOf(")"))), p.substring(0, 5) === "calc(") {
                                var j = t.style.perspective;
                                t.style.perspective = p, p = bn(t, "perspective"), j ? t.style.perspective = j : ir(t, "perspective")
                            }
                            m = parseFloat(p)
                        }
                        if (P || (R = t._gsap, R.renderTransform && !i.parseTransform || Io(t, i.parseTransform), N = i.smoothOrigin !== !1 && R.smooth, P = this._pt = new cn(this._pt, u, Kt, 0, 1, R.renderTransform, R, 0, -1), P.dep = 1), y === "scale") this._pt = new cn(this._pt, R, "scaleY", R.scaleY, (M ? fs(R.scaleY, M + m) : m) - R.scaleY || 0, yc), this._pt.u = 0, l.push("scaleY", y), y += "X";
                        else if (y === "transformOrigin") {
                            O.push(hn, 0, u[hn]), p = CS(p), R.svg ? bc(t, p, 0, N, 0, this) : (S = parseFloat(p.split(" ")[2]) || 0, S !== R.zOrigin && $i(this, R, "zOrigin", R.zOrigin, S), $i(this, u, y, cl(f), cl(p)));
                            continue
                        } else if (y === "svgOrigin") {
                            bc(t, p, 1, N, 0, this);
                            continue
                        } else if (y in $g) {
                            ES(this, R, y, g, M ? fs(g, M + p) : p);
                            continue
                        } else if (y === "smoothOrigin") {
                            $i(this, R, "smooth", R.smooth, p);
                            continue
                        } else if (y === "force3D") {
                            R[y] = p;
                            continue
                        } else if (y === "transform") {
                            AS(this, p, t);
                            continue
                        }
                    } else y in u || (y = Ss(y) || y);
                    if (C || (m || m === 0) && (g || g === 0) && !hS.test(p) && y in u) T = (f + "").substr((g + "").length), m || (m = 0), S = Be(p) || (y in Pn.units ? Pn.units[y] : T), T !== S && (g = rr(t, y, f, S)), this._pt = new cn(this._pt, C ? R : u, y, g, (M ? fs(g, M + m) : m) - g, !C && (S === "px" || y === "zIndex") && i.autoRound !== !1 ? mS : yc), this._pt.u = S || 0, C && z !== p ?(this._pt.b = f, this._pt.e = z, this._pt.r = pS) : T !== S && S !== "%" && (this._pt.b = f, this._pt.r = dS);
                    else if (y in u) SS.call(this, t, y, f, M ? M + p : p);
                    else if (y in t) this.add(t, y, f || t[y], M ? M + p : p, s, a);
                    else if (y !== "parseTransform") {
                        dh(y, p);
                        continue
                    }
                    C || (y in u ? O.push(y, 0, u[y]) : typeof t[y] == "function" ? O.push(y, 2, t[y]()) : O.push(y, 1, f || t[y])), l.push(y)
                }
            }
        D && jg(this)
    },
    render: function(t, i) {
        if (i.tween._time || !Ph())
            for (var r = i._pt; r;) r.r(t, r.d), r = r._next;
        else i.styles.revert()
    },
    get: Li,
    aliases: ci,
    getSetter: function(t, i, r) {
        var s = ci[i];
        return s && s.indexOf(",") < 0 && (i = s), i in Ii && i !== hn && (t._gsap.x || Li(t, "x")) ? r && ip === r ? i === "scale" ? yS : vS : (ip = r || {}) && (i === "scale" ? xS : wS) : t.style && !ch(t.style[i]) ? _S : ~i.indexOf("-") ? gS : wh(t, i)
    },
    core: {
        _removeProperty: ir,
        _getMatrix: Ch
    }
};
fn.utils.checkPrefix = Ss;
fn.core.getStyleSaver = Wg;
(function(n, t, i, r) {
    var s = un(n + "," + t + "," + i, function(a) {
        Ii[a] = 1
    });
    un(t, function(a) {
        Pn.units[a] = "deg", $g[a] = 1
    }), ci[s[13]] = n + "," + t, un(r, function(a) {
        var l = a.split(":");
        ci[l[1]] = s[l[0]]
    })
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
un("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(n) {
    Pn.units[n] = "px"
});
fn.registerPlugin(Xg);
var Cs = fn.registerPlugin(Xg) || fn;
Cs.core.Tween;

function RS(n, t) {
    for (var i = 0; i < t.length; i++) {
        var r = t[i];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(n, r.key, r)
    }
}

function DS(n, t, i) {
    return t && RS(n.prototype, t), n
}
/*!
 * Observer 3.14.2
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */
var De, Va, xn, Yi, qi, ms, Kg, Tr, fo, Jg, Ai, Kn, Qg, tv = function() {
        return De || typeof window < "u" && (De = window.gsap) && De.registerPlugin && De
    },
    ev = 1,
    hs = [],
    xt = [],
    di = [],
    po = Date.now,
    Tc = function(t, i) {
        return i
    },
    OS = function() {
        var t = fo.core,
            i = t.bridge || {},
            r = t._scrollers,
            s = t._proxies;
        r.push.apply(r, xt), s.push.apply(s, di), xt = r, di = s, Tc = function(l, u) {
            return i[l](u)
        }
    },
    Qi = function(t, i) {
        return ~di.indexOf(t) && di[di.indexOf(t) + 1][i]
    },
    mo = function(t) {
        return !!~Jg.indexOf(t)
    },
    He = function(t, i, r, s, a) {
        return t.addEventListener(i, r, {
            passive: s !== !1,
            capture: !!a
        })
    },
    Ue = function(t, i, r, s) {
        return t.removeEventListener(i, r, !!s)
    },
    ga = "scrollLeft",
    va = "scrollTop",
    Pc = function() {
        return Ai && Ai.isPressed || xt.cache++
    },
    hl = function(t, i) {
        var r = function s(a) {
            if (a || a === 0) {
                ev && (xn.history.scrollRestoration = "manual");
                var l = Ai && Ai.isPressed;
                a = s.v = Math.round(a) || (Ai && Ai.iOS ? 1 : 0), t(a), s.cacheID = xt.cache, l && Tc("ss", a)
            } else(i || xt.cache !== s.cacheID || Tc("ref")) && (s.cacheID = xt.cache, s.v = t());
            return s.v + s.offset
        };
        return r.offset = 0, t && r
    },
    Xe = {
        s: ga,
        p: "left",
        p2: "Left",
        os: "right",
        os2: "Right",
        d: "width",
        d2: "Width",
        a: "x",
        sc: hl(function(n) {
            return arguments.length ? xn.scrollTo(n, we.sc()) : xn.pageXOffset || Yi[ga] || qi[ga] || ms[ga] || 0
        })
    },
    we = {
        s: va,
        p: "top",
        p2: "Top",
        os: "bottom",
        os2: "Bottom",
        d: "height",
        d2: "Height",
        a: "y",
        op: Xe,
        sc: hl(function(n) {
            return arguments.length ? xn.scrollTo(Xe.sc(), n) : xn.pageYOffset || Yi[va] || qi[va] || ms[va] || 0
        })
    },
    an = function(t, i) {
        return (i && i._ctx && i._ctx.selector || De.utils.toArray)(t)[0] || (typeof t == "string" && De.config().nullTargetWarn !== !1 ? console.warn("Element not found:", t) : null)
    },
    IS = function(t, i) {
        for (var r = i.length; r--;)
            if (i[r] === t || i[r].contains(t)) return !0;
        return !1
    },
    sr = function(t, i) {
        var r = i.s,
            s = i.sc;
        mo(t) && (t = Yi.scrollingElement || qi);
        var a = xt.indexOf(t),
            l = s === we.sc ? 1 : 2;
        !~a && (a = xt.push(t) - 1), xt[a + l] || He(t, "scroll", Pc);
        var u = xt[a + l],
            h = u || (xt[a + l] = hl(Qi(t, r), !0) || (mo(t) ? s : hl(function(f) {
                return arguments.length ? t[r] = f : t[r]
            })));
        return h.target = t, u || (h.smooth = De.getProperty(t, "scrollBehavior") === "smooth"), h
    },
    Sc = function(t, i, r) {
        var s = t,
            a = t,
            l = po(),
            u = l,
            h = i || 50,
            f = Math.max(500, h * 3),
            p = function(x, y) {
                var T = po();
                y || T - l > h ?(a = s, s = x, u = l, l = T) : r ? s += x : s = a + (x - a) / (T - u) * (l - u)
            },
            m = function() {
                a = s = r ? 0 : s, u = l = 0
            },
            g = function(x) {
                var y = u,
                    T = a,
                    S = po();
                return (x || x === 0) && x !== s && p(x), l === u || S - u > f ? 0 : (s + (r ? T : -T)) / ((r ? S : l) - y) * 1e3
            };
        return {
            update: p,
            reset: m,
            getVelocity: g
        }
    },
    $s = function(t, i) {
        return i && !t._gsapAllow && t.preventDefault(), t.changedTouches ? t.changedTouches[0] : t
    },
    fp = function(t) {
        var i = Math.max.apply(Math, t),
            r = Math.min.apply(Math, t);
        return Math.abs(i) >= Math.abs(r) ? i : r
    },
    nv = function() {
        fo = De.core.globals().ScrollTrigger, fo && fo.core && OS()
    },
    iv = function(t) {
        return De = t || tv(), !Va && De && typeof document < "u" && document.body && (xn = window, Yi = document, qi = Yi.documentElement, ms = Yi.body, Jg = [xn, Yi, qi, ms], De.utils.clamp, Qg = De.core.context || function() {}, Tr = "onpointerenter" in ms ? "pointer" : "mouse", Kg = se.isTouch = xn.matchMedia && xn.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in xn || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, Kn = se.eventTypes = ("ontouchstart" in qi ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in qi ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
            return ev = 0
        }, 500), nv(), Va = 1), Va
    };
Xe.op = we;
xt.cache = 0;
var se = (function() {
    function n(i) {
        this.init(i)
    }
    var t = n.prototype;
    return t.init = function(r) {
        Va || iv(De) || console.warn("Please gsap.registerPlugin(Observer)"), fo || nv();
        var s = r.tolerance,
            a = r.dragMinimum,
            l = r.type,
            u = r.target,
            h = r.lineHeight,
            f = r.debounce,
            p = r.preventDefault,
            m = r.onStop,
            g = r.onStopDelay,
            v = r.ignore,
            x = r.wheelSpeed,
            y = r.event,
            T = r.onDragStart,
            S = r.onDragEnd,
            M = r.onDrag,
            C = r.onPress,
            P = r.onRelease,
            R = r.onRight,
            N = r.onLeft,
            D = r.onUp,
            O = r.onDown,
            z = r.onChangeX,
            j = r.onChangeY,
            Z = r.onChange,
            F = r.onToggleX,
            K = r.onToggleY,
            Y = r.onHover,
            nt = r.onHoverEnd,
            H = r.onMove,
            Q = r.ignoreCheck,
            U = r.isNormalizer,
            dt = r.onGestureStart,
            E = r.onGestureEnd,
            tt = r.onWheel,
            Ct = r.onEnable,
            zt = r.onDisable,
            ht = r.onClick,
            lt = r.scrollSpeed,
            ot = r.capture,
            kt = r.allowClicks,
            Wt = r.lockAxis,
            de = r.onLockAxis;
        this.target = u = an(u) || qi, this.vars = r, v && (v = De.utils.toArray(v)), s = s || 1e-9, a = a || 0, x = x || 1, lt = lt || 1, l = l || "wheel,touch,pointer", f = f !== !1, h || (h = parseFloat(xn.getComputedStyle(ms).lineHeight) || 22);
        var Mn, pe, ee, wt, $t, Le, Ie, V = this,
            be = 0,
            Un = 0,
            Hn = r.passive || !p && r.passive !== !1,
            jt = sr(u, Xe),
            kn = sr(u, we),
            Gn = jt(),
            _i = kn(),
            ae = ~l.indexOf("touch") && !~l.indexOf("pointer") && Kn[0] === "pointerdown",
            Ln = mo(u),
            Ut = u.ownerDocument || Yi,
            Qe = [0, 0, 0],
            tn = [0, 0, 0],
            En = 0,
            Ni = function() {
                return En = po()
            },
            Jt = function(st, St) {
                return (V.event = st) && v && IS(st.target, v) || St && ae && st.pointerType !== "touch" || Q && Q(st, St)
            },
            lr = function() {
                V._vx.reset(), V._vy.reset(), pe.pause(), m && m(V)
            },
            dn = function() {
                var st = V.deltaX = fp(Qe),
                    St = V.deltaY = fp(tn),
                    G = Math.abs(st) >= s,
                    ut = Math.abs(St) >= s;
                Z && (G || ut) && Z(V, st, St, Qe, tn), G && (R && V.deltaX > 0 && R(V), N && V.deltaX < 0 && N(V), z && z(V), F && V.deltaX < 0 != be < 0 && F(V), be = V.deltaX, Qe[0] = Qe[1] = Qe[2] = 0), ut && (O && V.deltaY > 0 && O(V), D && V.deltaY < 0 && D(V), j && j(V), K && V.deltaY < 0 != Un < 0 && K(V), Un = V.deltaY, tn[0] = tn[1] = tn[2] = 0), (wt || ee) && (H && H(V), ee && (T && ee === 1 && T(V), M && M(V), ee = 0), wt = !1), Le && !(Le = !1) && de && de(V), $t && (tt(V), $t = !1), Mn = 0
            },
            gi = function(st, St, G) {
                Qe[G] += st, tn[G] += St, V._vx.update(st), V._vy.update(St), f ? Mn || (Mn = requestAnimationFrame(dn)) : dn()
            },
            zi = function(st, St) {
                Wt && !Ie && (V.axis = Ie = Math.abs(st) > Math.abs(St) ? "x" : "y", Le = !0), Ie !== "y" && (Qe[2] += st, V._vx.update(st, !0)), Ie !== "x" && (tn[2] += St, V._vy.update(St, !0)), f ? Mn || (Mn = requestAnimationFrame(dn)) : dn()
            },
            en = function(st) {
                if (!Jt(st, 1)) {
                    st = $s(st, p);
                    var St = st.clientX,
                        G = st.clientY,
                        ut = St - V.x,
                        it = G - V.y,
                        rt = V.isDragging;
                    V.x = St, V.y = G, (rt || (ut || it) && (Math.abs(V.startX - St) >= a || Math.abs(V.startY - G) >= a)) && (ee || (ee = rt ? 2 : 1), rt || (V.isDragging = !0), zi(ut, it))
                }
            },
            vi = V.onPress = function(ct) {
                Jt(ct, 1) || ct && ct.button || (V.axis = Ie = null, pe.pause(), V.isPressed = !0, ct = $s(ct), be = Un = 0, V.startX = V.x = ct.clientX, V.startY = V.y = ct.clientY, V._vx.reset(), V._vy.reset(), He(U ? u : Ut, Kn[1], en, Hn, !0), V.deltaX = V.deltaY = 0, C && C(V))
            },
            mt = V.onRelease = function(ct) {
                if (!Jt(ct, 1)) {
                    Ue(U ? u : Ut, Kn[1], en, !0);
                    var st = !isNaN(V.y - V.startY),
                        St = V.isDragging,
                        G = St && (Math.abs(V.x - V.startX) > 3 || Math.abs(V.y - V.startY) > 3),
                        ut = $s(ct);
                    !G && st && (V._vx.reset(), V._vy.reset(), p && kt && De.delayedCall(.08, function() {
                        if (po() - En > 300 && !ct.defaultPrevented) {
                            if (ct.target.click) ct.target.click();
                            else if (Ut.createEvent) {
                                var it = Ut.createEvent("MouseEvents");
                                it.initMouseEvent("click", !0, !0, xn, 1, ut.screenX, ut.screenY, ut.clientX, ut.clientY, !1, !1, !1, !1, 0, null), ct.target.dispatchEvent(it)
                            }
                        }
                    })), V.isDragging = V.isGesturing = V.isPressed = !1, m && St && !U && pe.restart(!0), ee && dn(), S && St && S(V), P && P(V, G)
                }
            },
            ei = function(st) {
                return st.touches && st.touches.length > 1 && (V.isGesturing = !0) && dt(st, V.isDragging)
            },
            nn = function() {
                return (V.isGesturing = !1) || E(V)
            },
            rn = function(st) {
                if (!Jt(st)) {
                    var St = jt(),
                        G = kn();
                    gi((St - Gn) * lt, (G - _i) * lt, 1), Gn = St, _i = G, m && pe.restart(!0)
                }
            },
            pn = function(st) {
                if (!Jt(st)) {
                    st = $s(st, p), tt && ($t = !0);
                    var St = (st.deltaMode === 1 ? h : st.deltaMode === 2 ? xn.innerHeight : 1) * x;
                    gi(st.deltaX * St, st.deltaY * St, 0), m && !U && pe.restart(!0)
                }
            },
            yi = function(st) {
                if (!Jt(st)) {
                    var St = st.clientX,
                        G = st.clientY,
                        ut = St - V.x,
                        it = G - V.y;
                    V.x = St, V.y = G, wt = !0, m && pe.restart(!0), (ut || it) && zi(ut, it)
                }
            },
            ji = function(st) {
                V.event = st, Y(V)
            },
            $n = function(st) {
                V.event = st, nt(V)
            },
            ur = function(st) {
                return Jt(st) || $s(st, p) && ht(V)
            };
        pe = V._dc = De.delayedCall(g || .25, lr).pause(), V.deltaX = V.deltaY = 0, V._vx = Sc(0, 50, !0), V._vy = Sc(0, 50, !0), V.scrollX = jt, V.scrollY = kn, V.isDragging = V.isGesturing = V.isPressed = !1, Qg(this), V.enable = function(ct) {
            return V.isEnabled || (He(Ln ? Ut : u, "scroll", Pc), l.indexOf("scroll") >= 0 && He(Ln ? Ut : u, "scroll", rn, Hn, ot), l.indexOf("wheel") >= 0 && He(u, "wheel", pn, Hn, ot), (l.indexOf("touch") >= 0 && Kg || l.indexOf("pointer") >= 0) && (He(u, Kn[0], vi, Hn, ot), He(Ut, Kn[2], mt), He(Ut, Kn[3], mt), kt && He(u, "click", Ni, !0, !0), ht && He(u, "click", ur), dt && He(Ut, "gesturestart", ei), E && He(Ut, "gestureend", nn), Y && He(u, Tr + "enter", ji), nt && He(u, Tr + "leave", $n), H && He(u, Tr + "move", yi)), V.isEnabled = !0, V.isDragging = V.isGesturing = V.isPressed = wt = ee = !1, V._vx.reset(), V._vy.reset(), Gn = jt(), _i = kn(), ct && ct.type && vi(ct), Ct && Ct(V)), V
        }, V.disable = function() {
            V.isEnabled && (hs.filter(function(ct) {
                return ct !== V && mo(ct.target)
            }).length || Ue(Ln ? Ut : u, "scroll", Pc), V.isPressed && (V._vx.reset(), V._vy.reset(), Ue(U ? u : Ut, Kn[1], en, !0)), Ue(Ln ? Ut : u, "scroll", rn, ot), Ue(u, "wheel", pn, ot), Ue(u, Kn[0], vi, ot), Ue(Ut, Kn[2], mt), Ue(Ut, Kn[3], mt), Ue(u, "click", Ni, !0), Ue(u, "click", ur), Ue(Ut, "gesturestart", ei), Ue(Ut, "gestureend", nn), Ue(u, Tr + "enter", ji), Ue(u, Tr + "leave", $n), Ue(u, Tr + "move", yi), V.isEnabled = V.isPressed = V.isDragging = !1, zt && zt(V))
        }, V.kill = V.revert = function() {
            V.disable();
            var ct = hs.indexOf(V);
            ct >= 0 && hs.splice(ct, 1), Ai === V && (Ai = 0)
        }, hs.push(V), U && mo(u) && (Ai = V), V.enable(y)
    }, DS(n, [{
        key: "velocityX",
        get: function() {
            return this._vx.getVelocity()
        }
    }, {
        key: "velocityY",
        get: function() {
            return this._vy.getVelocity()
        }
    }]), n
})();
se.version = "3.14.2";
se.create = function(n) {
    return new se(n)
};
se.register = iv;
se.getAll = function() {
    return hs.slice()
};
se.getById = function(n) {
    return hs.filter(function(t) {
        return t.vars.id === n
    })[0]
};
tv() && De.registerPlugin(se);
/*!
 * ScrollTrigger 3.14.2
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */
var X, rs, yt, Ft, vn, Et, Mh, fl, No, _o, Qs, ya, ze, Ml, Cc, $e, dp, pp, ss, rv, Mu, sv, Ge, Mc, ov, av, Wi, kc, kh, _s, Lh, go, Lc, ku, xa = 1,
    je = Date.now,
    Lu = je(),
    Wn = 0,
    to = 0,
    mp = function(t, i, r) {
        var s = _n(t) && (t.substr(0, 6) === "clamp(" || t.indexOf("max") > -1);
        return r["_" + i + "Clamp"] = s, s ? t.substr(6, t.length - 7) : t
    },
    _p = function(t, i) {
        return i && (!_n(t) || t.substr(0, 6) !== "clamp(") ? "clamp(" + t + ")" : t
    },
    NS = function n() {
        return to && requestAnimationFrame(n)
    },
    gp = function() {
        return Ml = 1
    },
    vp = function() {
        return Ml = 0
    },
    ai = function(t) {
        return t
    },
    eo = function(t) {
        return Math.round(t * 1e5) / 1e5 || 0
    },
    lv = function() {
        return typeof window < "u"
    },
    uv = function() {
        return X || lv() && (X = window.gsap) && X.registerPlugin && X
    },
    Vr = function(t) {
        return !!~Mh.indexOf(t)
    },
    cv = function(t) {
        return (t === "Height" ? Lh : yt["inner" + t]) || vn["client" + t] || Et["client" + t]
    },
    hv = function(t) {
        return Qi(t, "getBoundingClientRect") || (Vr(t) ? function() {
            return Ha.width = yt.innerWidth, Ha.height = Lh, Ha
        } : function() {
            return Ei(t)
        })
    },
    zS = function(t, i, r) {
        var s = r.d,
            a = r.d2,
            l = r.a;
        return (l = Qi(t, "getBoundingClientRect")) ? function() {
            return l()[s]
        } : function() {
            return (i ? cv(a) : t["client" + a]) || 0
        }
    },
    jS = function(t, i) {
        return !i || ~di.indexOf(t) ? hv(t) : function() {
            return Ha
        }
    },
    hi = function(t, i) {
        var r = i.s,
            s = i.d2,
            a = i.d,
            l = i.a;
        return Math.max(0, (r = "scroll" + s) && (l = Qi(t, r)) ? l() - hv(t)()[a] : Vr(t) ?(vn[r] || Et[r]) - cv(s) : t[r] - t["offset" + s])
    },
    wa = function(t, i) {
        for (var r = 0; r < ss.length; r += 3)(!i || ~i.indexOf(ss[r + 1])) && t(ss[r], ss[r + 1], ss[r + 2])
    },
    _n = function(t) {
        return typeof t == "string"
    },
    Ve = function(t) {
        return typeof t == "function"
    },
    no = function(t) {
        return typeof t == "number"
    },
    Pr = function(t) {
        return typeof t == "object"
    },
    Ys = function(t, i, r) {
        return t && t.progress(i ? 0 : 1) && r && t.pause()
    },
    Eu = function(t, i) {
        if (t.enabled) {
            var r = t._ctx ? t._ctx.add(function() {
                return i(t)
            }) : i(t);
            r && r.totalTime && (t.callbackAnimation = r)
        }
    },
    ts = Math.abs,
    fv = "left",
    dv = "top",
    Eh = "right",
    Ah = "bottom",
    Nr = "width",
    zr = "height",
    vo = "Right",
    yo = "Left",
    xo = "Top",
    wo = "Bottom",
    ce = "padding",
    zn = "margin",
    Ms = "Width",
    Rh = "Height",
    ye = "px",
    jn = function(t) {
        return yt.getComputedStyle(t)
    },
    BS = function(t) {
        var i = jn(t).position;
        t.style.position = i === "absolute" || i === "fixed" ? i : "relative"
    },
    yp = function(t, i) {
        for (var r in i) r in t || (t[r] = i[r]);
        return t
    },
    Ei = function(t, i) {
        var r = i && jn(t)[Cc] !== "matrix(1, 0, 0, 1, 0, 0)" && X.to(t, {
                x: 0,
                y: 0,
                xPercent: 0,
                yPercent: 0,
                rotation: 0,
                rotationX: 0,
                rotationY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0
            }).progress(1),
            s = t.getBoundingClientRect();
        return r && r.progress(0).kill(), s
    },
    dl = function(t, i) {
        var r = i.d2;
        return t["offset" + r] || t["client" + r] || 0
    },
    pv = function(t) {
        var i = [],
            r = t.labels,
            s = t.duration(),
            a;
        for (a in r) i.push(r[a] / s);
        return i
    },
    VS = function(t) {
        return function(i) {
            return X.utils.snap(pv(t), i)
        }
    },
    Dh = function(t) {
        var i = X.utils.snap(t),
            r = Array.isArray(t) && t.slice(0).sort(function(s, a) {
                return s - a
            });
        return r ? function(s, a, l) {
            l === void 0 && (l = .001);
            var u;
            if (!a) return i(s);
            if (a > 0) {
                for (s -= l, u = 0; u < r.length; u++)
                    if (r[u] >= s) return r[u];
                return r[u - 1]
            } else
                for (u = r.length, s += l; u--;)
                    if (r[u] <= s) return r[u];
            return r[0]
        } : function(s, a, l) {
            l === void 0 && (l = .001);
            var u = i(s);
            return !a || Math.abs(u - s) < l || u - s < 0 == a < 0 ? u : i(a < 0 ? s - t : s + t)
        }
    },
    FS = function(t) {
        return function(i, r) {
            return Dh(pv(t))(i, r.direction)
        }
    },
    ba = function(t, i, r, s) {
        return r.split(",").forEach(function(a) {
            return t(i, a, s)
        })
    },
    Me = function(t, i, r, s, a) {
        return t.addEventListener(i, r, {
            passive: !s,
            capture: !!a
        })
    },
    Ce = function(t, i, r, s) {
        return t.removeEventListener(i, r, !!s)
    },
    Ta = function(t, i, r) {
        r = r && r.wheelHandler, r && (t(i, "wheel", r), t(i, "touchmove", r))
    },
    xp = {
        startColor: "green",
        endColor: "red",
        indent: 0,
        fontSize: "16px",
        fontWeight: "normal"
    },
    Pa = {
        toggleActions: "play",
        anticipatePin: 0
    },
    pl = {
        top: 0,
        left: 0,
        center: .5,
        bottom: 1,
        right: 1
    },
    Fa = function(t, i) {
        if (_n(t)) {
            var r = t.indexOf("="),
                s = ~r ? +(t.charAt(r - 1) + 1) * parseFloat(t.substr(r + 1)) : 0;
            ~r && (t.indexOf("%") > r && (s *= i / 100), t = t.substr(0, r - 1)), t = s + (t in pl ? pl[t] * i : ~t.indexOf("%") ? parseFloat(t) * i / 100 : parseFloat(t) || 0)
        }
        return t
    },
    Sa = function(t, i, r, s, a, l, u, h) {
        var f = a.startColor,
            p = a.endColor,
            m = a.fontSize,
            g = a.indent,
            v = a.fontWeight,
            x = Ft.createElement("div"),
            y = Vr(r) || Qi(r, "pinType") === "fixed",
            T = t.indexOf("scroller") !== -1,
            S = y ? Et : r,
            M = t.indexOf("start") !== -1,
            C = M ? f : p,
            P = "border-color:" + C + ";font-size:" + m + ";color:" + C + ";font-weight:" + v + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
        return P += "position:" + ((T || h) && y ? "fixed;" : "absolute;"), (T || h || !y) && (P += (s === we ? Eh : Ah) + ":" + (l + parseFloat(g)) + "px;"), u && (P += "box-sizing:border-box;text-align:left;width:" + u.offsetWidth + "px;"), x._isStart = M, x.setAttribute("class", "gsap-marker-" + t + (i ? " marker-" + i : "")), x.style.cssText = P, x.innerText = i || i === 0 ? t + "-" + i : t, S.children[0] ? S.insertBefore(x, S.children[0]) : S.appendChild(x), x._offset = x["offset" + s.op.d2], Za(x, 0, s, M), x
    },
    Za = function(t, i, r, s) {
        var a = {
                display: "block"
            },
            l = r[s ? "os2" : "p2"],
            u = r[s ? "p2" : "os2"];
        t._isFlipped = s, a[r.a + "Percent"] = s ? -100 : 0, a[r.a] = s ? "1px" : 0, a["border" + l + Ms] = 1, a["border" + u + Ms] = 0, a[r.p] = i + "px", X.set(t, a)
    },
    _t = [],
    Ec = {},
    zo, wp = function() {
        return je() - Wn > 34 && (zo || (zo = requestAnimationFrame(Di)))
    },
    es = function() {
        (!Ge || !Ge.isPressed || Ge.startX > Et.clientWidth) && (xt.cache++, Ge ? zo || (zo = requestAnimationFrame(Di)) : Di(), Wn || Zr("scrollStart"), Wn = je())
    },
    Au = function() {
        av = yt.innerWidth, ov = yt.innerHeight
    },
    io = function(t) {
        xt.cache++, (t === !0 || !ze && !sv && !Ft.fullscreenElement && !Ft.webkitFullscreenElement && (!Mc || av !== yt.innerWidth || Math.abs(yt.innerHeight - ov) > yt.innerHeight * .25)) && fl.restart(!0)
    },
    Fr = {},
    ZS = [],
    mv = function n() {
        return Ce(bt, "scrollEnd", n) || Lr(!0)
    },
    Zr = function(t) {
        return Fr[t] && Fr[t].map(function(i) {
            return i()
        }) || ZS
    },
    mn = [],
    _v = function(t) {
        for (var i = 0; i < mn.length; i += 5)(!t || mn[i + 4] && mn[i + 4].query === t) && (mn[i].style.cssText = mn[i + 1], mn[i].getBBox && mn[i].setAttribute("transform", mn[i + 2] || ""), mn[i + 3].uncache = 1)
    },
    gv = function() {
        return xt.forEach(function(t) {
            return Ve(t) && ++t.cacheID && (t.rec = t())
        })
    },
    Oh = function(t, i) {
        var r;
        for ($e = 0; $e < _t.length; $e++) r = _t[$e], r && (!i || r._ctx === i) && (t ? r.kill(1) : r.revert(!0, !0));
        go = !0, i && _v(i), i || Zr("revert")
    },
    vv = function(t, i) {
        xt.cache++, (i || !Ye) && xt.forEach(function(r) {
            return Ve(r) && r.cacheID++ && (r.rec = 0)
        }), _n(t) && (yt.history.scrollRestoration = kh = t)
    },
    Ye, jr = 0,
    bp, WS = function() {
        if (bp !== jr) {
            var t = bp = jr;
            requestAnimationFrame(function() {
                return t === jr && Lr(!0)
            })
        }
    },
    yv = function() {
        Et.appendChild(_s), Lh = !Ge && _s.offsetHeight || yt.innerHeight, Et.removeChild(_s)
    },
    Tp = function(t) {
        return No(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(i) {
            return i.style.display = t ? "none" : "block"
        })
    },
    Lr = function(t, i) {
        if (vn = Ft.documentElement, Et = Ft.body, Mh = [yt, Ft, vn, Et], Wn && !t && !go) {
            Me(bt, "scrollEnd", mv);
            return
        }
        yv(), Ye = bt.isRefreshing = !0, go || gv();
        var r = Zr("refreshInit");
        rv && bt.sort(), i || Oh(), xt.forEach(function(s) {
            Ve(s) && (s.smooth && (s.target.style.scrollBehavior = "auto"), s(0))
        }), _t.slice(0).forEach(function(s) {
            return s.refresh()
        }), go = !1, _t.forEach(function(s) {
            if (s._subPinOffset && s.pin) {
                var a = s.vars.horizontal ? "offsetWidth" : "offsetHeight",
                    l = s.pin[a];
                s.revert(!0, 1), s.adjustPinSpacing(s.pin[a] - l), s.refresh()
            }
        }), Lc = 1, Tp(!0), _t.forEach(function(s) {
            var a = hi(s.scroller, s._dir),
                l = s.vars.end === "max" || s._endClamp && s.end > a,
                u = s._startClamp && s.start >= a;
            (l || u) && s.setPositions(u ? a - 1 : s.start, l ? Math.max(u ? a : s.start + 1, a) : s.end, !0)
        }), Tp(!1), Lc = 0, r.forEach(function(s) {
            return s && s.render && s.render(-1)
        }), xt.forEach(function(s) {
            Ve(s) && (s.smooth && requestAnimationFrame(function() {
                return s.target.style.scrollBehavior = "smooth"
            }), s.rec && s(s.rec))
        }), vv(kh, 1), fl.pause(), jr++, Ye = 2, Di(2), _t.forEach(function(s) {
            return Ve(s.vars.onRefresh) && s.vars.onRefresh(s)
        }), Ye = bt.isRefreshing = !1, Zr("refresh")
    },
    Ac = 0,
    Wa = 1,
    bo, Di = function(t) {
        if (t === 2 || !Ye && !go) {
            bt.isUpdating = !0, bo && bo.update(0);
            var i = _t.length,
                r = je(),
                s = r - Lu >= 50,
                a = i && _t[0].scroll();
            if (Wa = Ac > a ? -1 : 1, Ye || (Ac = a), s && (Wn && !Ml && r - Wn > 200 && (Wn = 0, Zr("scrollEnd")), Qs = Lu, Lu = r), Wa < 0) {
                for ($e = i; $e-- > 0;) _t[$e] && _t[$e].update(0, s);
                Wa = 1
            } else
                for ($e = 0; $e < i; $e++) _t[$e] && _t[$e].update(0, s);
            bt.isUpdating = !1
        }
        zo = 0
    },
    Rc = [fv, dv, Ah, Eh, zn + wo, zn + vo, zn + xo, zn + yo, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"],
    Ua = Rc.concat([Nr, zr, "boxSizing", "max" + Ms, "max" + Rh, "position", zn, ce, ce + xo, ce + vo, ce + wo, ce + yo]),
    US = function(t, i, r) {
        gs(r);
        var s = t._gsap;
        if (s.spacerIsNative) gs(s.spacerState);
        else if (t._gsap.swappedIn) {
            var a = i.parentNode;
            a && (a.insertBefore(t, i), a.removeChild(i))
        }
        t._gsap.swappedIn = !1
    },
    Ru = function(t, i, r, s) {
        if (!t._gsap.swappedIn) {
            for (var a = Rc.length, l = i.style, u = t.style, h; a--;) h = Rc[a], l[h] = r[h];
            l.position = r.position === "absolute" ? "absolute" : "relative", r.display === "inline" && (l.display = "inline-block"), u[Ah] = u[Eh] = "auto", l.flexBasis = r.flexBasis || "auto", l.overflow = "visible", l.boxSizing = "border-box", l[Nr] = dl(t, Xe) + ye, l[zr] = dl(t, we) + ye, l[ce] = u[zn] = u[dv] = u[fv] = "0", gs(s), u[Nr] = u["max" + Ms] = r[Nr], u[zr] = u["max" + Rh] = r[zr], u[ce] = r[ce], t.parentNode !== i && (t.parentNode.insertBefore(i, t), i.appendChild(t)), t._gsap.swappedIn = !0
        }
    },
    HS = /([A-Z])/g,
    gs = function(t) {
        if (t) {
            var i = t.t.style,
                r = t.length,
                s = 0,
                a, l;
            for ((t.t._gsap || X.core.getCache(t.t)).uncache = 1; s < r; s += 2) l = t[s + 1], a = t[s], l ? i[a] = l : i[a] && i.removeProperty(a.replace(HS, "-$1").toLowerCase())
        }
    },
    Ca = function(t) {
        for (var i = Ua.length, r = t.style, s = [], a = 0; a < i; a++) s.push(Ua[a], r[Ua[a]]);
        return s.t = t, s
    },
    GS = function(t, i, r) {
        for (var s = [], a = t.length, l = r ? 8 : 0, u; l < a; l += 2) u = t[l], s.push(u, u in i ? i[u] : t[l + 1]);
        return s.t = t.t, s
    },
    Ha = {
        left: 0,
        top: 0
    },
    Pp = function(t, i, r, s, a, l, u, h, f, p, m, g, v, x) {
        Ve(t) && (t = t(h)), _n(t) && t.substr(0, 3) === "max" && (t = g + (t.charAt(4) === "=" ? Fa("0" + t.substr(3), r) : 0));
        var y = v ? v.time() : 0,
            T, S, M;
        if (v && v.seek(0), isNaN(t) || (t = +t), no(t)) v && (t = X.utils.mapRange(v.scrollTrigger.start, v.scrollTrigger.end, 0, g, t)), u && Za(u, r, s, !0);
        else {
            Ve(i) && (i = i(h));
            var C = (t || "0").split(" "),
                P, R, N, D;
            M = an(i, h) || Et, P = Ei(M) || {}, (!P || !P.left && !P.top) && jn(M).display === "none" && (D = M.style.display, M.style.display = "block", P = Ei(M), D ? M.style.display = D : M.style.removeProperty("display")), R = Fa(C[0], P[s.d]), N = Fa(C[1] || "0", r), t = P[s.p] - f[s.p] - p + R + a - N, u && Za(u, N, s, r - N < 20 || u._isStart && N > 20), r -= r - N
        }
        if (x && (h[x] = t || -.001, t < 0 && (t = 0)), l) {
            var O = t + r,
                z = l._isStart;
            T = "scroll" + s.d2, Za(l, O, s, z && O > 20 || !z && (m ? Math.max(Et[T], vn[T]) : l.parentNode[T]) <= O + 1), m && (f = Ei(u), m && (l.style[s.op.p] = f[s.op.p] - s.op.m - l._offset + ye))
        }
        return v && M && (T = Ei(M), v.seek(g), S = Ei(M), v._caScrollDist = T[s.p] - S[s.p], t = t / v._caScrollDist * g), v && v.seek(y), v ? t : Math.round(t)
    },
    $S = /(webkit|moz|length|cssText|inset)/i,
    Sp = function(t, i, r, s) {
        if (t.parentNode !== i) {
            var a = t.style,
                l, u;
            if (i === Et) {
                t._stOrig = a.cssText, u = jn(t);
                for (l in u) !+l && !$S.test(l) && u[l] && typeof a[l] == "string" && l !== "0" && (a[l] = u[l]);
                a.top = r, a.left = s
            } else a.cssText = t._stOrig;
            X.core.getCache(t).uncache = 1, i.appendChild(t)
        }
    },
    xv = function(t, i, r) {
        var s = i,
            a = s;
        return function(l) {
            var u = Math.round(t());
            return u !== s && u !== a && Math.abs(u - s) > 3 && Math.abs(u - a) > 3 && (l = u, r && r()), a = s, s = Math.round(l), s
        }
    },
    Ma = function(t, i, r) {
        var s = {};
        s[i.p] = "+=" + r, X.set(t, s)
    },
    Cp = function(t, i) {
        var r = sr(t, i),
            s = "_scroll" + i.p2,
            a = function l(u, h, f, p, m) {
                var g = l.tween,
                    v = h.onComplete,
                    x = {};
                f = f || r();
                var y = xv(r, f, function() {
                    g.kill(), l.tween = 0
                });
                return m = p && m || 0, p = p || u - f, g && g.kill(), h[s] = u, h.inherit = !1, h.modifiers = x, x[s] = function() {
                    return y(f + p * g.ratio + m * g.ratio * g.ratio)
                }, h.onUpdate = function() {
                    xt.cache++, l.tween && Di()
                }, h.onComplete = function() {
                    l.tween = 0, v && v.call(g)
                }, g = l.tween = X.to(t, h), g
            };
        return t[s] = r, r.wheelHandler = function() {
            return a.tween && a.tween.kill() && (a.tween = 0)
        }, Me(t, "wheel", r.wheelHandler), bt.isTouch && Me(t, "touchmove", r.wheelHandler), a
    },
    bt = (function() {
        function n(i, r) {
            rs || n.register(X) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), kc(this), this.init(i, r)
        }
        var t = n.prototype;
        return t.init = function(r, s) {
            if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !to) {
                this.update = this.refresh = this.kill = ai;
                return
            }
            r = yp(_n(r) || no(r) || r.nodeType ? {
                trigger: r
            } : r, Pa);
            var a = r,
                l = a.onUpdate,
                u = a.toggleClass,
                h = a.id,
                f = a.onToggle,
                p = a.onRefresh,
                m = a.scrub,
                g = a.trigger,
                v = a.pin,
                x = a.pinSpacing,
                y = a.invalidateOnRefresh,
                T = a.anticipatePin,
                S = a.onScrubComplete,
                M = a.onSnapComplete,
                C = a.once,
                P = a.snap,
                R = a.pinReparent,
                N = a.pinSpacer,
                D = a.containerAnimation,
                O = a.fastScrollEnd,
                z = a.preventOverlaps,
                j = r.horizontal || r.containerAnimation && r.horizontal !== !1 ? Xe : we,
                Z = !m && m !== 0,
                F = an(r.scroller || yt),
                K = X.core.getCache(F),
                Y = Vr(F),
                nt = ("pinType" in r ? r.pinType : Qi(F, "pinType") || Y && "fixed") === "fixed",
                H = [r.onEnter, r.onLeave, r.onEnterBack, r.onLeaveBack],
                Q = Z && r.toggleActions.split(" "),
                U = "markers" in r ? r.markers : Pa.markers,
                dt = Y ? 0 : parseFloat(jn(F)["border" + j.p2 + Ms]) || 0,
                E = this,
                tt = r.onRefreshInit && function() {
                    return r.onRefreshInit(E)
                },
                Ct = zS(F, Y, j),
                zt = jS(F, Y),
                ht = 0,
                lt = 0,
                ot = 0,
                kt = sr(F, j),
                Wt, de, Mn, pe, ee, wt, $t, Le, Ie, V, be, Un, Hn, jt, kn, Gn, _i, ae, Ln, Ut, Qe, tn, En, Ni, Jt, lr, dn, gi, zi, en, vi, mt, ei, nn, rn, pn, yi, ji, $n;
            if (E._startClamp = E._endClamp = !1, E._dir = j, T *= 45, E.scroller = F, E.scroll = D ? D.time.bind(D) : kt, pe = kt(), E.vars = r, s = s || r.animation, "refreshPriority" in r && (rv = 1, r.refreshPriority === -9999 && (bo = E)), K.tweenScroll = K.tweenScroll || {
                    top: Cp(F, we),
                    left: Cp(F, Xe)
                }, E.tweenTo = Wt = K.tweenScroll[j.p], E.scrubDuration = function(G) {
                    ei = no(G) && G, ei ? mt ? mt.duration(G) : mt = X.to(s, {
                        ease: "expo",
                        totalProgress: "+=0",
                        inherit: !1,
                        duration: ei,
                        paused: !0,
                        onComplete: function() {
                            return S && S(E)
                        }
                    }) : (mt && mt.progress(1).kill(), mt = 0)
                }, s && (s.vars.lazy = !1, s._initted && !E.isReverted || s.vars.immediateRender !== !1 && r.immediateRender !== !1 && s.duration() && s.render(0, !0, !0), E.animation = s.pause(), s.scrollTrigger = E, E.scrubDuration(m), en = 0, h || (h = s.vars.id)), P && ((!Pr(P) || P.push) && (P = {
                    snapTo: P
                }), "scrollBehavior" in Et.style && X.set(Y ?[Et, vn] : F, {
                    scrollBehavior: "auto"
                }), xt.forEach(function(G) {
                    return Ve(G) && G.target === (Y ? Ft.scrollingElement || vn : F) && (G.smooth = !1)
                }), Mn = Ve(P.snapTo) ? P.snapTo : P.snapTo === "labels" ? VS(s) : P.snapTo === "labelsDirectional" ? FS(s) : P.directional !== !1 ? function(G, ut) {
                    return Dh(P.snapTo)(G, je() - lt < 500 ? 0 : ut.direction)
                } : X.utils.snap(P.snapTo), nn = P.duration || {
                    min: .1,
                    max: 2
                }, nn = Pr(nn) ? _o(nn.min, nn.max) : _o(nn, nn), rn = X.delayedCall(P.delay || ei / 2 || .1, function() {
                    var G = kt(),
                        ut = je() - lt < 500,
                        it = Wt.tween;
                    if ((ut || Math.abs(E.getVelocity()) < 10) && !it && !Ml && ht !== G) {
                        var rt = (G - wt) / jt,
                            $ = s && !Z ? s.totalProgress() : rt,
                            gt = ut ? 0 : ($ - vi) / (je() - Qs) * 1e3 || 0,
                            Ht = X.utils.clamp(-rt, 1 - rt, ts(gt / 2) * gt / .185),
                            me = rt + (P.inertia === !1 ? 0 : Ht),
                            Zt, Rt, Lt = P,
                            Te = Lt.onStart,
                            Bt = Lt.onInterrupt,
                            Ze = Lt.onComplete;
                        if (Zt = Mn(me, E), no(Zt) || (Zt = me), Rt = Math.max(0, Math.round(wt + Zt * jt)), G <= $t && G >= wt && Rt !== G) {
                            if (it && !it._initted && it.data <= ts(Rt - G)) return;
                            P.inertia === !1 && (Ht = Zt - rt), Wt(Rt, {
                                duration: nn(ts(Math.max(ts(me - $), ts(Zt - $)) * .185 / gt / .05 || 0)),
                                ease: P.ease || "power3",
                                data: ts(Rt - G),
                                onInterrupt: function() {
                                    return rn.restart(!0) && Bt && Bt(E)
                                },
                                onComplete: function() {
                                    E.update(), ht = kt(), s && !Z && (mt ? mt.resetTo("totalProgress", Zt, s._tTime / s._tDur) : s.progress(Zt)), en = vi = s && !Z ? s.totalProgress() : E.progress, M && M(E), Ze && Ze(E)
                                }
                            }, G, Ht * jt, Rt - G - Ht * jt), Te && Te(E, Wt.tween)
                        }
                    } else E.isActive && ht !== G && rn.restart(!0)
                }).pause()), h && (Ec[h] = E), g = E.trigger = an(g || v !== !0 && v), $n = g && g._gsap && g._gsap.stRevert, $n && ($n = $n(E)), v = v === !0 ? g : an(v), _n(u) && (u = {
                    targets: g,
                    className: u
                }), v && (x === !1 || x === zn || (x = !x && v.parentNode && v.parentNode.style && jn(v.parentNode).display === "flex" ? !1 : ce), E.pin = v, de = X.core.getCache(v), de.spacer ? kn = de.pinState : (N && (N = an(N), N && !N.nodeType && (N = N.current || N.nativeElement), de.spacerIsNative = !!N, N && (de.spacerState = Ca(N))), de.spacer = ae = N || Ft.createElement("div"), ae.classList.add("pin-spacer"), h && ae.classList.add("pin-spacer-" + h), de.pinState = kn = Ca(v)), r.force3D !== !1 && X.set(v, {
                    force3D: !0
                }), E.spacer = ae = de.spacer, zi = jn(v), Ni = zi[x + j.os2], Ut = X.getProperty(v), Qe = X.quickSetter(v, j.a, ye), Ru(v, ae, zi), _i = Ca(v)), U) {
                Un = Pr(U) ? yp(U, xp) : xp, V = Sa("scroller-start", h, F, j, Un, 0), be = Sa("scroller-end", h, F, j, Un, 0, V), Ln = V["offset" + j.op.d2];
                var ur = an(Qi(F, "content") || F);
                Le = this.markerStart = Sa("start", h, ur, j, Un, Ln, 0, D), Ie = this.markerEnd = Sa("end", h, ur, j, Un, Ln, 0, D), D && (ji = X.quickSetter([Le, Ie], j.a, ye)), !nt && !(di.length && Qi(F, "fixedMarkers") === !0) && (BS(Y ? Et : F), X.set([V, be], {
                    force3D: !0
                }), lr = X.quickSetter(V, j.a, ye), gi = X.quickSetter(be, j.a, ye))
            }
            if (D) {
                var ct = D.vars.onUpdate,
                    st = D.vars.onUpdateParams;
                D.eventCallback("onUpdate", function() {
                    E.update(0, 0, 1), ct && ct.apply(D, st || [])
                })
            }
            if (E.previous = function() {
                    return _t[_t.indexOf(E) - 1]
                }, E.next = function() {
                    return _t[_t.indexOf(E) + 1]
                }, E.revert = function(G, ut) {
                    if (!ut) return E.kill(!0);
                    var it = G !== !1 || !E.enabled,
                        rt = ze;
                    it !== E.isReverted && (it && (pn = Math.max(kt(), E.scroll.rec || 0), ot = E.progress, yi = s && s.progress()), Le && [Le, Ie, V, be].forEach(function($) {
                        return $.style.display = it ? "none" : "block"
                    }), it && (ze = E, E.update(it)), v && (!R || !E.isActive) && (it ? US(v, ae, kn) : Ru(v, ae, jn(v), Jt)), it || E.update(it), ze = rt, E.isReverted = it)
                }, E.refresh = function(G, ut, it, rt) {
                    if (!((ze || !E.enabled) && !ut)) {
                        if (v && G && Wn) {
                            Me(n, "scrollEnd", mv);
                            return
                        }!Ye && tt && tt(E), ze = E, Wt.tween && !it && (Wt.tween.kill(), Wt.tween = 0), mt && mt.pause(), y && s && (s.revert({
                            kill: !1
                        }).invalidate(), s.getChildren ? s.getChildren(!0, !0, !1).forEach(function(sn) {
                            return sn.vars.immediateRender && sn.render(0, !0, !0)
                        }) : s.vars.immediateRender && s.render(0, !0, !0)), E.isReverted || E.revert(!0, !0), E._subPinOffset = !1;
                        var $ = Ct(),
                            gt = zt(),
                            Ht = D ? D.duration() : hi(F, j),
                            me = jt <= .01 || !jt,
                            Zt = 0,
                            Rt = rt || 0,
                            Lt = Pr(it) ? it.end : r.end,
                            Te = r.endTrigger || g,
                            Bt = Pr(it) ? it.start : r.start || (r.start === 0 || !g ? 0 : v ? "0 0" : "0 100%"),
                            Ze = E.pinnedContainer = r.pinnedContainer && an(r.pinnedContainer, E),
                            An = g && Math.max(0, _t.indexOf(E)) || 0,
                            _e = An,
                            ge, ve, xi, wi, Pe, ne, Rn, Os, Uo, bi, Ne, Bi, cr;
                        for (U && Pr(it) && (Bi = X.getProperty(V, j.p), cr = X.getProperty(be, j.p)); _e-- > 0;) ne = _t[_e], ne.end || ne.refresh(0, 1) || (ze = E), Rn = ne.pin, Rn && (Rn === g || Rn === v || Rn === Ze) && !ne.isReverted && (bi || (bi = []), bi.unshift(ne), ne.revert(!0, !0)), ne !== _t[_e] && (An--, _e--);
                        for (Ve(Bt) && (Bt = Bt(E)), Bt = mp(Bt, "start", E), wt = Pp(Bt, g, $, j, kt(), Le, V, E, gt, dt, nt, Ht, D, E._startClamp && "_startClamp") || (v ? -.001 : 0), Ve(Lt) && (Lt = Lt(E)), _n(Lt) && !Lt.indexOf("+=") && (~Lt.indexOf(" ") ? Lt = (_n(Bt) ? Bt.split(" ")[0] : "") + Lt : (Zt = Fa(Lt.substr(2), $), Lt = _n(Bt) ? Bt : (D ? X.utils.mapRange(0, D.duration(), D.scrollTrigger.start, D.scrollTrigger.end, wt) : wt) + Zt, Te = g)), Lt = mp(Lt, "end", E), $t = Math.max(wt, Pp(Lt || (Te ? "100% 0" : Ht), Te, $, j, kt() + Zt, Ie, be, E, gt, dt, nt, Ht, D, E._endClamp && "_endClamp")) || -.001, Zt = 0, _e = An; _e--;) ne = _t[_e] || {}, Rn = ne.pin, Rn && ne.start - ne._pinPush <= wt && !D && ne.end > 0 && (ge = ne.end - (E._startClamp ? Math.max(0, ne.start) : ne.start), (Rn === g && ne.start - ne._pinPush < wt || Rn === Ze) && isNaN(Bt) && (Zt += ge * (1 - ne.progress)), Rn === v && (Rt += ge));
                        if (wt += Zt, $t += Zt, E._startClamp && (E._startClamp += Zt), E._endClamp && !Ye && (E._endClamp = $t || -.001, $t = Math.min($t, hi(F, j))), jt = $t - wt || (wt -= .01) && .001, me && (ot = X.utils.clamp(0, 1, X.utils.normalize(wt, $t, pn))), E._pinPush = Rt, Le && Zt && (ge = {}, ge[j.a] = "+=" + Zt, Ze && (ge[j.p] = "-=" + kt()), X.set([Le, Ie], ge)), v && !(Lc && E.end >= hi(F, j))) ge = jn(v), wi = j === we, xi = kt(), tn = parseFloat(Ut(j.a)) + Rt, !Ht && $t > 1 && (Ne = (Y ? Ft.scrollingElement || vn : F).style, Ne = {
                            style: Ne,
                            value: Ne["overflow" + j.a.toUpperCase()]
                        }, Y && jn(Et)["overflow" + j.a.toUpperCase()] !== "scroll" && (Ne.style["overflow" + j.a.toUpperCase()] = "scroll")), Ru(v, ae, ge), _i = Ca(v), ve = Ei(v, !0), Os = nt && sr(F, wi ? Xe : we)(), x ?(Jt = [x + j.os2, jt + Rt + ye], Jt.t = ae, _e = x === ce ? dl(v, j) + jt + Rt : 0, _e && (Jt.push(j.d, _e + ye), ae.style.flexBasis !== "auto" && (ae.style.flexBasis = _e + ye)), gs(Jt), Ze && _t.forEach(function(sn) {
                            sn.pin === Ze && sn.vars.pinSpacing !== !1 && (sn._subPinOffset = !0)
                        }), nt && kt(pn)) : (_e = dl(v, j), _e && ae.style.flexBasis !== "auto" && (ae.style.flexBasis = _e + ye)), nt && (Pe = {
                            top: ve.top + (wi ? xi - wt : Os) + ye,
                            left: ve.left + (wi ? Os : xi - wt) + ye,
                            boxSizing: "border-box",
                            position: "fixed"
                        }, Pe[Nr] = Pe["max" + Ms] = Math.ceil(ve.width) + ye, Pe[zr] = Pe["max" + Rh] = Math.ceil(ve.height) + ye, Pe[zn] = Pe[zn + xo] = Pe[zn + vo] = Pe[zn + wo] = Pe[zn + yo] = "0", Pe[ce] = ge[ce], Pe[ce + xo] = ge[ce + xo], Pe[ce + vo] = ge[ce + vo], Pe[ce + wo] = ge[ce + wo], Pe[ce + yo] = ge[ce + yo], Gn = GS(kn, Pe, R), Ye && kt(0)), s ?(Uo = s._initted, Mu(1), s.render(s.duration(), !0, !0), En = Ut(j.a) - tn + jt + Rt, dn = Math.abs(jt - En) > 1, nt && dn && Gn.splice(Gn.length - 2, 2), s.render(0, !0, !0), Uo || s.invalidate(!0), s.parent || s.totalTime(s.totalTime()), Mu(0)) : En = jt, Ne && (Ne.value ? Ne.style["overflow" + j.a.toUpperCase()] = Ne.value : Ne.style.removeProperty("overflow-" + j.a));
                        else if (g && kt() && !D)
                            for (ve = g.parentNode; ve && ve !== Et;) ve._pinOffset && (wt -= ve._pinOffset, $t -= ve._pinOffset), ve = ve.parentNode;
                        bi && bi.forEach(function(sn) {
                            return sn.revert(!1, !0)
                        }), E.start = wt, E.end = $t, pe = ee = Ye ? pn : kt(), !D && !Ye && (pe < pn && kt(pn), E.scroll.rec = 0), E.revert(!1, !0), lt = je(), rn && (ht = -1, rn.restart(!0)), ze = 0, s && Z && (s._initted || yi) && s.progress() !== yi && s.progress(yi || 0, !0).render(s.time(), !0, !0), (me || ot !== E.progress || D || y || s && !s._initted) && (s && !Z && (s._initted || ot || s.vars.immediateRender !== !1) && s.totalProgress(D && wt < -.001 && !ot ? X.utils.normalize(wt, $t, 0) : ot, !0), E.progress = me || (pe - wt) / jt === ot ? 0 : ot), v && x && (ae._pinOffset = Math.round(E.progress * En)), mt && mt.invalidate(), isNaN(Bi) || (Bi -= X.getProperty(V, j.p), cr -= X.getProperty(be, j.p), Ma(V, j, Bi), Ma(Le, j, Bi - (rt || 0)), Ma(be, j, cr), Ma(Ie, j, cr - (rt || 0))), me && !Ye && E.update(), p && !Ye && !Hn && (Hn = !0, p(E), Hn = !1)
                    }
                }, E.getVelocity = function() {
                    return (kt() - ee) / (je() - Qs) * 1e3 || 0
                }, E.endAnimation = function() {
                    Ys(E.callbackAnimation), s && (mt ? mt.progress(1) : s.paused() ? Z || Ys(s, E.direction < 0, 1) : Ys(s, s.reversed()))
                }, E.labelToScroll = function(G) {
                    return s && s.labels && (wt || E.refresh() || wt) + s.labels[G] / s.duration() * jt || 0
                }, E.getTrailing = function(G) {
                    var ut = _t.indexOf(E),
                        it = E.direction > 0 ? _t.slice(0, ut).reverse() : _t.slice(ut + 1);
                    return (_n(G) ? it.filter(function(rt) {
                        return rt.vars.preventOverlaps === G
                    }) : it).filter(function(rt) {
                        return E.direction > 0 ? rt.end <= wt : rt.start >= $t
                    })
                }, E.update = function(G, ut, it) {
                    if (!(D && !it && !G)) {
                        var rt = Ye === !0 ? pn : E.scroll(),
                            $ = G ? 0 : (rt - wt) / jt,
                            gt = $ < 0 ? 0 : $ > 1 ? 1 : $ || 0,
                            Ht = E.progress,
                            me, Zt, Rt, Lt, Te, Bt, Ze, An;
                        if (ut && (ee = pe, pe = D ? kt() : rt, P && (vi = en, en = s && !Z ? s.totalProgress() : gt)), T && v && !ze && !xa && Wn && (!gt && wt < rt + (rt - ee) / (je() - Qs) * T ? gt = 1e-4 : gt === 1 && $t > rt + (rt - ee) / (je() - Qs) * T && (gt = .9999)), gt !== Ht && E.enabled) {
                            if (me = E.isActive = !!gt && gt < 1, Zt = !!Ht && Ht < 1, Bt = me !== Zt, Te = Bt || !!gt != !!Ht, E.direction = gt > Ht ? 1 : -1, E.progress = gt, Te && !ze && (Rt = gt && !Ht ? 0 : gt === 1 ? 1 : Ht === 1 ? 2 : 3, Z && (Lt = !Bt && Q[Rt + 1] !== "none" && Q[Rt + 1] || Q[Rt], An = s && (Lt === "complete" || Lt === "reset" || Lt in s))), z && (Bt || An) && (An || m || !s) && (Ve(z) ? z(E) : E.getTrailing(z).forEach(function(xi) {
                                    return xi.endAnimation()
                                })), Z || (mt && !ze && !xa ?(mt._dp._time - mt._start !== mt._time && mt.render(mt._dp._time - mt._start), mt.resetTo ? mt.resetTo("totalProgress", gt, s._tTime / s._tDur) : (mt.vars.totalProgress = gt, mt.invalidate().restart())) : s && s.totalProgress(gt, !!(ze && (lt || G)))), v) {
                                if (G && x && (ae.style[x + j.os2] = Ni), !nt) Qe(eo(tn + En * gt));
                                else if (Te) {
                                    if (Ze = !G && gt > Ht && $t + 1 > rt && rt + 1 >= hi(F, j), R)
                                        if (!G && (me || Ze)) {
                                            var _e = Ei(v, !0),
                                                ge = rt - wt;
                                            Sp(v, Et, _e.top + (j === we ? ge : 0) + ye, _e.left + (j === we ? 0 : ge) + ye)
                                        } else Sp(v, ae);
                                    gs(me || Ze ? Gn : _i), dn && gt < 1 && me || Qe(tn + (gt === 1 && !Ze ? En : 0))
                                }
                            }
                            P && !Wt.tween && !ze && !xa && rn.restart(!0), u && (Bt || C && gt && (gt < 1 || !ku)) && No(u.targets).forEach(function(xi) {
                                return xi.classList[me || C ? "add" : "remove"](u.className)
                            }), l && !Z && !G && l(E), Te && !ze ?(Z && (An && (Lt === "complete" ? s.pause().totalProgress(1) : Lt === "reset" ? s.restart(!0).pause() : Lt === "restart" ? s.restart(!0) : s[Lt]()), l && l(E)), (Bt || !ku) && (f && Bt && Eu(E, f), H[Rt] && Eu(E, H[Rt]), C && (gt === 1 ? E.kill(!1, 1) : H[Rt] = 0), Bt || (Rt = gt === 1 ? 1 : 3, H[Rt] && Eu(E, H[Rt]))), O && !me && Math.abs(E.getVelocity()) > (no(O) ? O : 2500) && (Ys(E.callbackAnimation), mt ? mt.progress(1) : Ys(s, Lt === "reverse" ? 1 : !gt, 1))) : Z && l && !ze && l(E)
                        }
                        if (gi) {
                            var ve = D ? rt / D.duration() * (D._caScrollDist || 0) : rt;
                            lr(ve + (V._isFlipped ? 1 : 0)), gi(ve)
                        }
                        ji && ji(-rt / D.duration() * (D._caScrollDist || 0))
                    }
                }, E.enable = function(G, ut) {
                    E.enabled || (E.enabled = !0, Me(F, "resize", io), Y || Me(F, "scroll", es), tt && Me(n, "refreshInit", tt), G !== !1 && (E.progress = ot = 0, pe = ee = ht = kt()), ut !== !1 && E.refresh())
                }, E.getTween = function(G) {
                    return G && Wt ? Wt.tween : mt
                }, E.setPositions = function(G, ut, it, rt) {
                    if (D) {
                        var $ = D.scrollTrigger,
                            gt = D.duration(),
                            Ht = $.end - $.start;
                        G = $.start + Ht * G / gt, ut = $.start + Ht * ut / gt
                    }
                    E.refresh(!1, !1, {
                        start: _p(G, it && !!E._startClamp),
                        end: _p(ut, it && !!E._endClamp)
                    }, rt), E.update()
                }, E.adjustPinSpacing = function(G) {
                    if (Jt && G) {
                        var ut = Jt.indexOf(j.d) + 1;
                        Jt[ut] = parseFloat(Jt[ut]) + G + ye, Jt[1] = parseFloat(Jt[1]) + G + ye, gs(Jt)
                    }
                }, E.disable = function(G, ut) {
                    if (G !== !1 && E.revert(!0, !0), E.enabled && (E.enabled = E.isActive = !1, ut || mt && mt.pause(), pn = 0, de && (de.uncache = 1), tt && Ce(n, "refreshInit", tt), rn && (rn.pause(), Wt.tween && Wt.tween.kill() && (Wt.tween = 0)), !Y)) {
                        for (var it = _t.length; it--;)
                            if (_t[it].scroller === F && _t[it] !== E) return;
                        Ce(F, "resize", io), Y || Ce(F, "scroll", es)
                    }
                }, E.kill = function(G, ut) {
                    E.disable(G, ut), mt && !ut && mt.kill(), h && delete Ec[h];
                    var it = _t.indexOf(E);
                    it >= 0 && _t.splice(it, 1), it === $e && Wa > 0 && $e--, it = 0, _t.forEach(function(rt) {
                        return rt.scroller === E.scroller && (it = 1)
                    }), it || Ye || (E.scroll.rec = 0), s && (s.scrollTrigger = null, G && s.revert({
                        kill: !1
                    }), ut || s.kill()), Le && [Le, Ie, V, be].forEach(function(rt) {
                        return rt.parentNode && rt.parentNode.removeChild(rt)
                    }), bo === E && (bo = 0), v && (de && (de.uncache = 1), it = 0, _t.forEach(function(rt) {
                        return rt.pin === v && it++
                    }), it || (de.spacer = 0)), r.onKill && r.onKill(E)
                }, _t.push(E), E.enable(!1, !1), $n && $n(E), s && s.add && !jt) {
                var St = E.update;
                E.update = function() {
                    E.update = St, xt.cache++, wt || $t || E.refresh()
                }, X.delayedCall(.01, E.update), jt = .01, wt = $t = 0
            } else E.refresh();
            v && WS()
        }, n.register = function(r) {
            return rs || (X = r || uv(), lv() && window.document && n.enable(), rs = to), rs
        }, n.defaults = function(r) {
            if (r)
                for (var s in r) Pa[s] = r[s];
            return Pa
        }, n.disable = function(r, s) {
            to = 0, _t.forEach(function(l) {
                return l[s ? "kill" : "disable"](r)
            }), Ce(yt, "wheel", es), Ce(Ft, "scroll", es), clearInterval(ya), Ce(Ft, "touchcancel", ai), Ce(Et, "touchstart", ai), ba(Ce, Ft, "pointerdown,touchstart,mousedown", gp), ba(Ce, Ft, "pointerup,touchend,mouseup", vp), fl.kill(), wa(Ce);
            for (var a = 0; a < xt.length; a += 3) Ta(Ce, xt[a], xt[a + 1]), Ta(Ce, xt[a], xt[a + 2])
        }, n.enable = function() {
            if (yt = window, Ft = document, vn = Ft.documentElement, Et = Ft.body, X && (No = X.utils.toArray, _o = X.utils.clamp, kc = X.core.context || ai, Mu = X.core.suppressOverwrites || ai, kh = yt.history.scrollRestoration || "auto", Ac = yt.pageYOffset || 0, X.core.globals("ScrollTrigger", n), Et)) {
                to = 1, _s = document.createElement("div"), _s.style.height = "100vh", _s.style.position = "absolute", yv(), NS(), se.register(X), n.isTouch = se.isTouch, Wi = se.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), Mc = se.isTouch === 1, Me(yt, "wheel", es), Mh = [yt, Ft, vn, Et], X.matchMedia ?(n.matchMedia = function(f) {
                    var p = X.matchMedia(),
                        m;
                    for (m in f) p.add(m, f[m]);
                    return p
                }, X.addEventListener("matchMediaInit", function() {
                    gv(), Oh()
                }), X.addEventListener("matchMediaRevert", function() {
                    return _v()
                }), X.addEventListener("matchMedia", function() {
                    Lr(0, 1), Zr("matchMedia")
                }), X.matchMedia().add("(orientation: portrait)", function() {
                    return Au(), Au
                })) : console.warn("Requires GSAP 3.11.0 or later"), Au(), Me(Ft, "scroll", es);
                var r = Et.hasAttribute("style"),
                    s = Et.style,
                    a = s.borderTopStyle,
                    l = X.core.Animation.prototype,
                    u, h;
                for (l.revert || Object.defineProperty(l, "revert", {
                        value: function() {
                            return this.time(-.01, !0)
                        }
                    }), s.borderTopStyle = "solid", u = Ei(Et), we.m = Math.round(u.top + we.sc()) || 0, Xe.m = Math.round(u.left + Xe.sc()) || 0, a ? s.borderTopStyle = a : s.removeProperty("border-top-style"), r || (Et.setAttribute("style", ""), Et.removeAttribute("style")), ya = setInterval(wp, 250), X.delayedCall(.5, function() {
                        return xa = 0
                    }), Me(Ft, "touchcancel", ai), Me(Et, "touchstart", ai), ba(Me, Ft, "pointerdown,touchstart,mousedown", gp), ba(Me, Ft, "pointerup,touchend,mouseup", vp), Cc = X.utils.checkPrefix("transform"), Ua.push(Cc), rs = je(), fl = X.delayedCall(.2, Lr).pause(), ss = [Ft, "visibilitychange", function() {
                        var f = yt.innerWidth,
                            p = yt.innerHeight;
                        Ft.hidden ?(dp = f, pp = p) : (dp !== f || pp !== p) && io()
                    }, Ft, "DOMContentLoaded", Lr, yt, "load", Lr, yt, "resize", io], wa(Me), _t.forEach(function(f) {
                        return f.enable(0, 1)
                    }), h = 0; h < xt.length; h += 3) Ta(Ce, xt[h], xt[h + 1]), Ta(Ce, xt[h], xt[h + 2])
            }
        }, n.config = function(r) {
            "limitCallbacks" in r && (ku = !!r.limitCallbacks);
            var s = r.syncInterval;
            s && clearInterval(ya) || (ya = s) && setInterval(wp, s), "ignoreMobileResize" in r && (Mc = n.isTouch === 1 && r.ignoreMobileResize), "autoRefreshEvents" in r && (wa(Ce) || wa(Me, r.autoRefreshEvents || "none"), sv = (r.autoRefreshEvents + "").indexOf("resize") === -1)
        }, n.scrollerProxy = function(r, s) {
            var a = an(r),
                l = xt.indexOf(a),
                u = Vr(a);
            ~l && xt.splice(l, u ? 6 : 2), s && (u ? di.unshift(yt, s, Et, s, vn, s) : di.unshift(a, s))
        }, n.clearMatchMedia = function(r) {
            _t.forEach(function(s) {
                return s._ctx && s._ctx.query === r && s._ctx.kill(!0, !0)
            })
        }, n.isInViewport = function(r, s, a) {
            var l = (_n(r) ? an(r) : r).getBoundingClientRect(),
                u = l[a ? Nr : zr] * s || 0;
            return a ? l.right - u > 0 && l.left + u < yt.innerWidth : l.bottom - u > 0 && l.top + u < yt.innerHeight
        }, n.positionInViewport = function(r, s, a) {
            _n(r) && (r = an(r));
            var l = r.getBoundingClientRect(),
                u = l[a ? Nr : zr],
                h = s == null ? u / 2 : s in pl ? pl[s] * u : ~s.indexOf("%") ? parseFloat(s) * u / 100 : parseFloat(s) || 0;
            return a ?(l.left + h) / yt.innerWidth : (l.top + h) / yt.innerHeight
        }, n.killAll = function(r) {
            if (_t.slice(0).forEach(function(a) {
                    return a.vars.id !== "ScrollSmoother" && a.kill()
                }), r !== !0) {
                var s = Fr.killAll || [];
                Fr = {}, s.forEach(function(a) {
                    return a()
                })
            }
        }, n
    })();
bt.version = "3.14.2";
bt.saveStyles = function(n) {
    return n ? No(n).forEach(function(t) {
        if (t && t.style) {
            var i = mn.indexOf(t);
            i >= 0 && mn.splice(i, 5), mn.push(t, t.style.cssText, t.getBBox && t.getAttribute("transform"), X.core.getCache(t), kc())
        }
    }) : mn
};
bt.revert = function(n, t) {
    return Oh(!n, t)
};
bt.create = function(n, t) {
    return new bt(n, t)
};
bt.refresh = function(n) {
    return n ? io(!0) : (rs || bt.register()) && Lr(!0)
};
bt.update = function(n) {
    return ++xt.cache && Di(n === !0 ? 2 : 0)
};
bt.clearScrollMemory = vv;
bt.maxScroll = function(n, t) {
    return hi(n, t ? Xe : we)
};
bt.getScrollFunc = function(n, t) {
    return sr(an(n), t ? Xe : we)
};
bt.getById = function(n) {
    return Ec[n]
};
bt.getAll = function() {
    return _t.filter(function(n) {
        return n.vars.id !== "ScrollSmoother"
    })
};
bt.isScrolling = function() {
    return !!Wn
};
bt.snapDirectional = Dh;
bt.addEventListener = function(n, t) {
    var i = Fr[n] || (Fr[n] = []);
    ~i.indexOf(t) || i.push(t)
};
bt.removeEventListener = function(n, t) {
    var i = Fr[n],
        r = i && i.indexOf(t);
    r >= 0 && i.splice(r, 1)
};
bt.batch = function(n, t) {
    var i = [],
        r = {},
        s = t.interval || .016,
        a = t.batchMax || 1e9,
        l = function(f, p) {
            var m = [],
                g = [],
                v = X.delayedCall(s, function() {
                    p(m, g), m = [], g = []
                }).pause();
            return function(x) {
                m.length || v.restart(!0), m.push(x.trigger), g.push(x), a <= m.length && v.progress(1)
            }
        },
        u;
    for (u in t) r[u] = u.substr(0, 2) === "on" && Ve(t[u]) && u !== "onRefreshInit" ? l(u, t[u]) : t[u];
    return Ve(a) && (a = a(), Me(bt, "refresh", function() {
        return a = t.batchMax()
    })), No(n).forEach(function(h) {
        var f = {};
        for (u in r) f[u] = r[u];
        f.trigger = h, i.push(bt.create(f))
    }), i
};
var Mp = function(t, i, r, s) {
        return i > s ? t(s) : i < 0 && t(0), r > s ?(s - i) / (r - i) : r < 0 ? i / (i - r) : 1
    },
    Du = function n(t, i) {
        i === !0 ? t.style.removeProperty("touch-action") : t.style.touchAction = i === !0 ? "auto" : i ? "pan-" + i + (se.isTouch ? " pinch-zoom" : "") : "none", t === vn && n(Et, i)
    },
    ka = {
        auto: 1,
        scroll: 1
    },
    YS = function(t) {
        var i = t.event,
            r = t.target,
            s = t.axis,
            a = (i.changedTouches ? i.changedTouches[0] : i).target,
            l = a._gsap || X.core.getCache(a),
            u = je(),
            h;
        if (!l._isScrollT || u - l._isScrollT > 2e3) {
            for (; a && a !== Et && (a.scrollHeight <= a.clientHeight && a.scrollWidth <= a.clientWidth || !(ka[(h = jn(a)).overflowY] || ka[h.overflowX]));) a = a.parentNode;
            l._isScroll = a && a !== r && !Vr(a) && (ka[(h = jn(a)).overflowY] || ka[h.overflowX]), l._isScrollT = u
        }(l._isScroll || s === "x") && (i.stopPropagation(), i._gsapAllow = !0)
    },
    wv = function(t, i, r, s) {
        return se.create({
            target: t,
            capture: !0,
            debounce: !1,
            lockAxis: !0,
            type: i,
            onWheel: s = s && YS,
            onPress: s,
            onDrag: s,
            onScroll: s,
            onEnable: function() {
                return r && Me(Ft, se.eventTypes[0], Lp, !1, !0)
            },
            onDisable: function() {
                return Ce(Ft, se.eventTypes[0], Lp, !0)
            }
        })
    },
    qS = /(input|label|select|textarea)/i,
    kp, Lp = function(t) {
        var i = qS.test(t.target.tagName);
        (i || kp) && (t._gsapAllow = !0, kp = i)
    },
    XS = function(t) {
        Pr(t) || (t = {}), t.preventDefault = t.isNormalizer = t.allowClicks = !0, t.type || (t.type = "wheel,touch"), t.debounce = !!t.debounce, t.id = t.id || "normalizer";
        var i = t,
            r = i.normalizeScrollX,
            s = i.momentum,
            a = i.allowNestedScroll,
            l = i.onRelease,
            u, h, f = an(t.target) || vn,
            p = X.core.globals().ScrollSmoother,
            m = p && p.get(),
            g = Wi && (t.content && an(t.content) || m && t.content !== !1 && !m.smooth() && m.content()),
            v = sr(f, we),
            x = sr(f, Xe),
            y = 1,
            T = (se.isTouch && yt.visualViewport ? yt.visualViewport.scale * yt.visualViewport.width : yt.outerWidth) / yt.innerWidth,
            S = 0,
            M = Ve(s) ? function() {
                return s(u)
            } : function() {
                return s || 2.8
            },
            C, P, R = wv(f, t.type, !0, a),
            N = function() {
                return P = !1
            },
            D = ai,
            O = ai,
            z = function() {
                h = hi(f, we), O = _o(Wi ? 1 : 0, h), r && (D = _o(0, hi(f, Xe))), C = jr
            },
            j = function() {
                g._gsap.y = eo(parseFloat(g._gsap.y) + v.offset) + "px", g.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(g._gsap.y) + ", 0, 1)", v.offset = v.cacheID = 0
            },
            Z = function() {
                if (P) {
                    requestAnimationFrame(N);
                    var U = eo(u.deltaY / 2),
                        dt = O(v.v - U);
                    if (g && dt !== v.v + v.offset) {
                        v.offset = dt - v.v;
                        var E = eo((parseFloat(g && g._gsap.y) || 0) - v.offset);
                        g.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + E + ", 0, 1)", g._gsap.y = E + "px", v.cacheID = xt.cache, Di()
                    }
                    return !0
                }
                v.offset && j(), P = !0
            },
            F, K, Y, nt, H = function() {
                z(), F.isActive() && F.vars.scrollY > h && (v() > h ? F.progress(1) && v(h) : F.resetTo("scrollY", h))
            };
        return g && X.set(g, {
            y: "+=0"
        }), t.ignoreCheck = function(Q) {
            return Wi && Q.type === "touchmove" && Z() || y > 1.05 && Q.type !== "touchstart" || u.isGesturing || Q.touches && Q.touches.length > 1
        }, t.onPress = function() {
            P = !1;
            var Q = y;
            y = eo((yt.visualViewport && yt.visualViewport.scale || 1) / T), F.pause(), Q !== y && Du(f, y > 1.01 ? !0 : r ? !1 : "x"), K = x(), Y = v(), z(), C = jr
        }, t.onRelease = t.onGestureStart = function(Q, U) {
            if (v.offset && j(), !U) nt.restart(!0);
            else {
                xt.cache++;
                var dt = M(),
                    E, tt;
                r && (E = x(), tt = E + dt * .05 * -Q.velocityX / .227, dt *= Mp(x, E, tt, hi(f, Xe)), F.vars.scrollX = D(tt)), E = v(), tt = E + dt * .05 * -Q.velocityY / .227, dt *= Mp(v, E, tt, hi(f, we)), F.vars.scrollY = O(tt), F.invalidate().duration(dt).play(.01), (Wi && F.vars.scrollY >= h || E >= h - 1) && X.to({}, {
                    onUpdate: H,
                    duration: dt
                })
            }
            l && l(Q)
        }, t.onWheel = function() {
            F._ts && F.pause(), je() - S > 1e3 && (C = 0, S = je())
        }, t.onChange = function(Q, U, dt, E, tt) {
            if (jr !== C && z(), U && r && x(D(E[2] === U ? K + (Q.startX - Q.x) : x() + U - E[1])), dt) {
                v.offset && j();
                var Ct = tt[2] === dt,
                    zt = Ct ? Y + Q.startY - Q.y : v() + dt - tt[1],
                    ht = O(zt);
                Ct && zt !== ht && (Y += ht - zt), v(ht)
            }(dt || U) && Di()
        }, t.onEnable = function() {
            Du(f, r ? !1 : "x"), bt.addEventListener("refresh", H), Me(yt, "resize", H), v.smooth && (v.target.style.scrollBehavior = "auto", v.smooth = x.smooth = !1), R.enable()
        }, t.onDisable = function() {
            Du(f, !0), Ce(yt, "resize", H), bt.removeEventListener("refresh", H), R.kill()
        }, t.lockAxis = t.lockAxis !== !1, u = new se(t), u.iOS = Wi, Wi && !v() && v(1), Wi && X.ticker.add(ai), nt = u._dc, F = X.to(u, {
            ease: "power4",
            paused: !0,
            inherit: !1,
            scrollX: r ? "+=0.1" : "+=0",
            scrollY: "+=0.1",
            modifiers: {
                scrollY: xv(v, v(), function() {
                    return F.pause()
                })
            },
            onUpdate: Di,
            onComplete: nt.vars.onComplete
        }), u
    };
bt.sort = function(n) {
    if (Ve(n)) return _t.sort(n);
    var t = yt.pageYOffset || 0;
    return bt.getAll().forEach(function(i) {
        return i._sortY = i.trigger ? t + i.trigger.getBoundingClientRect().top : i.start + yt.innerHeight
    }), _t.sort(n || function(i, r) {
        return (i.vars.refreshPriority || 0) * -1e6 + (i.vars.containerAnimation ? 1e6 : i._sortY) - ((r.vars.containerAnimation ? 1e6 : r._sortY) + (r.vars.refreshPriority || 0) * -1e6)
    })
};
bt.observe = function(n) {
    return new se(n)
};
bt.normalizeScroll = function(n) {
    if (typeof n > "u") return Ge;
    if (n === !0 && Ge) return Ge.enable();
    if (n === !1) {
        Ge && Ge.kill(), Ge = n;
        return
    }
    var t = n instanceof se ? n : XS(n);
    return Ge && Ge.target === t.target && Ge.kill(), Vr(t.target) && (Ge = t), t
};
bt.core = {
    _getVelocityProp: Sc,
    _inputObserver: wv,
    _scrollers: xt,
    _proxies: di,
    bridge: {
        ss: function() {
            Wn || Zr("scrollStart"), Wn = je()
        },
        ref: function() {
            return ze
        }
    }
};
uv() && X.registerPlugin(bt);
const KS = {
        dressLooks: et.wardrobe.looks
    },
    Ep = n => `/all-invite/vrindavan/resources/art/${n}`;

function JS() {
    const {
        language: n,
        t
    } = oe();
    return {
        wedding: {
            dressLooks: et.wardrobe.looks.map(r => {
                var s, a;
                return { ...r,
                    ...(a = (s = et.wardrobe.localized) == null ? void 0 : s[n]) == null ? void 0 : a[r.id]
                }
            })
        },
        text: t
    }
}
Cs.registerPlugin(bt);
const Ou = [{
        x: 1.32,
        narrowX: 1.42,
        feet: .99,
        scale: 1.06,
        blur: 0,
        opacity: 1
    }, {
        x: .73,
        narrowX: .63,
        feet: .97,
        scale: 1,
        blur: 0,
        opacity: 1
    }, {
        x: .46,
        narrowX: .34,
        feet: .87,
        scale: .73,
        blur: 1,
        opacity: .88
    }, {
        x: .31,
        narrowX: .21,
        feet: .79,
        scale: .54,
        blur: 2.5,
        opacity: .64
    }, {
        x: .2,
        narrowX: .12,
        feet: .73,
        scale: .41,
        blur: 4,
        opacity: .4
    }],
    qs = (n, t, i) => n + (t - n) * i;

function QS(n, t) {
    const i = Cs.utils.clamp(0, Ou.length - 1, n + 1),
        r = Math.min(Math.floor(i), Ou.length - 2),
        s = i - r,
        [a, l] = Ou.slice(r, r + 2),
        u = t ? "narrowX" : "x";
    return {
        x: qs(a[u], l[u], s),
        feet: qs(a.feet, l.feet, s),
        scale: qs(a.scale, l.scale, s),
        blur: qs(a.blur, l.blur, s),
        opacity: qs(a.opacity, l.opacity, s) * Cs.utils.clamp(0, 1, n + 1.65)
    }
}
const xr = KS.dressLooks.length - 1;

function tC() {
    const {
        wedding: {
            dressLooks: n
        },
        text: t
    } = JS(), i = A.useRef(null), r = A.useRef(null), s = A.useRef(null), a = A.useRef(null), l = A.useRef(null), [u, h] = A.useState(0);
    return A.useLayoutEffect(() => {
        const f = i.current,
            p = r.current,
            m = s.current,
            g = m.parentElement,
            v = p.querySelectorAll(".runway-figure"),
            x = Cs.matchMedia();
        return x.add({
            all: "(min-width: 0px)",
            animate: "(prefers-reduced-motion: no-preference)",
            narrow: "(max-width: 700px)"
        }, ({
            conditions: {
                animate: y,
                narrow: T
            }
        }) => {
            const S = {
                look: 0
            };
            let M = -1,
                C = !1;

            function P() {
                if (C || !f.isConnected) return;
                const {
                    look: O
                } = S, z = p.clientWidth, j = p.clientHeight, Z = Math.min(j * .95, z * (T ? 1.16 : .63));
                v.forEach((Y, nt) => {
                    const H = nt - O,
                        Q = QS(H, T);
                    Y.style.setProperty("--look-height", `${Z}px`), Y.style.transform = `translate3d(${Q.x*z}px, ${Q.feet*j}px, 0) scale(${Q.scale})`, Y.style.filter = Q.blur ? `blur(${Q.blur}px)` : "none", Y.style.opacity = y || nt === Math.round(O) ? Q.opacity : 0, Y.style.zIndex = String(xr + 1 - nt)
                });
                const F = O * (T ? g.clientWidth : g.clientHeight);
                m.style.transform = T ? `translate3d(${-F}px, 0, 0)` : `translate3d(0, ${-F}px, 0)`;
                const K = Math.round(O);
                K !== M && (M = K, h(K))
            }
            if (l.current = O => {
                    const z = a.current;
                    z ?(z.isActive || z.refresh(), window.scrollTo({
                        top: z.start + (z.end - z.start) * O / xr,
                        behavior: "smooth"
                    })) : (S.look = O, P())
                }, y && xr > 0) {
                const O = Cs.to(S, {
                    look: xr,
                    ease: "none",
                    onUpdate: P,
                    scrollTrigger: {
                        trigger: f,
                        start: "top top",
                        end: () => `+=${f.clientHeight*.72*xr}`,
                        pin: !0,
                        anticipatePin: 1,
                        scrub: .35,
                        snap: {
                            snapTo: 1 / xr,
                            directional: !1,
                            inertia: !1,
                            duration: {
                                min: .22,
                                max: .55
                            },
                            delay: .13
                        },
                        onRefresh: P
                    }
                });
                a.current = O.scrollTrigger
            }
            const R = new ResizeObserver(P);
            R.observe(p), R.observe(g);
            let N = 0;
            const D = new ResizeObserver(() => {
                cancelAnimationFrame(N), N = requestAnimationFrame(() => {
                    var O;
                    return (O = a.current) == null ? void 0 : O.refresh()
                })
            });
            if (a.current) {
                let O = f.closest("section").previousElementSibling;
                for (; O;) D.observe(O), O = O.previousElementSibling
            }
            return P(), () => {
                C = !0, R.disconnect(), D.disconnect(), cancelAnimationFrame(N), a.current = null, l.current = null
            }
        }), () => x.revert()
    }, []), w.jsx("section", {
        id: "dress-code",
        className: "dress-runway",
        "aria-labelledby": "dress-runway-title",
        children: w.jsxs("div", {
            className: "runway-stage",
            ref: i,
            children: [w.jsxs("header", {
                className: "runway-header",
                children: [w.jsx("h2", {
                    className: "section-heading",
                    id: "dress-runway-title",
                    children: t("dress.title")
                }), w.jsx("p", {
                    className: "section-eyebrow",
                    children: t("dress.main")
                }), w.jsx("p", {
                    className: "runway-blurb",
                    children: t("dress.note")
                }), w.jsx("nav", {
                    className: "runway-tabs",
                    "aria-label": t("dress.selectLook"),
                    children: n.map((f, p) => w.jsx("button", {
                        type: "button",
                        "aria-pressed": u === p,
                        onClick: () => {
                            var m;
                            return (m = l.current) == null ? void 0 : m.call(l, p)
                        },
                        children: f.label
                    }, f.id))
                })]
            }), w.jsxs("div", {
                className: "runway-body",
                children: [w.jsx("div", {
                    className: "runway-catwalk",
                    ref: r,
                    "aria-hidden": "true",
                    children: n.map(f => w.jsx("div", {
                        className: "runway-figure",
                        children: w.jsx("img", {
                            src: Ep(f.image),
                            alt: "",
                            draggable: !1,
                            decoding: "async"
                        })
                    }, f.id))
                }), w.jsx("div", {
                    className: "runway-rail",
                    children: w.jsx("div", {
                        className: "runway-rail-track",
                        ref: s,
                        children: n.map((f, p) => w.jsx("div", {
                            className: "runway-rail-slide",
                            "aria-hidden": p !== u,
                            children: f.pieces.map((m, g) => w.jsxs("div", {
                                className: "runway-piece",
                                children: [w.jsx("div", {
                                    className: "runway-piece-image",
                                    children: w.jsx("img", {
                                        src: Ep(f.image),
                                        alt: "",
                                        style: {
                                            transform: g ? "translateX(-50%)" : void 0
                                        }
                                    })
                                }), w.jsxs("div", {
                                    children: [w.jsx("p", {
                                        children: m.name
                                    }), w.jsx("small", {
                                        children: m.detail
                                    })]
                                })]
                            }, m.name))
                        }, f.id))
                    })
                })]
            }), w.jsxs("footer", {
                className: "runway-footer",
                children: [w.jsxs("div", {
                    className: "runway-counter",
                    "aria-hidden": "true",
                    children: [t("dress.look"), w.jsx("span", {
                        children: String(u + 1).padStart(2, "0").split("").map((f, p) => w.jsx("span", {
                            className: "runway-digit",
                            children: w.jsx("span", {
                                children: f
                            }, f)
                        }, p))
                    })]
                }), w.jsxs("p", {
                    className: "runway-caption",
                    "aria-live": "polite",
                    children: [n[u].label, " · ", n[u].description]
                }), w.jsxs("div", {
                    className: "runway-controls",
                    children: [w.jsx("button", {
                        type: "button",
                        "aria-label": t("dress.previous"),
                        disabled: u === 0,
                        onClick: () => {
                            var f;
                            return (f = l.current) == null ? void 0 : f.call(l, u - 1)
                        },
                        children: w.jsx(L1, {
                            size: 17
                        })
                    }), w.jsx("button", {
                        type: "button",
                        "aria-label": t("dress.next"),
                        disabled: u === xr,
                        onClick: () => {
                            var f;
                            return (f = l.current) == null ? void 0 : f.call(l, u + 1)
                        },
                        children: w.jsx(E1, {
                            size: 17
                        })
                    })]
                })]
            })]
        })
    })
}
var ro = {
    exports: {}
};
/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
var eC = ro.exports,
    Ap;

function nC() {
    return Ap || (Ap = 1, (function(n, t) {
        (function(i, r) {
            r(t)
        })(eC, (function(i) {
            var r = "1.9.4";

            function s(e) {
                var o, c, d, _;
                for (c = 1, d = arguments.length; c < d; c++) {
                    _ = arguments[c];
                    for (o in _) e[o] = _[o]
                }
                return e
            }
            var a = Object.create || (function() {
                function e() {}
                return function(o) {
                    return e.prototype = o, new e
                }
            })();

            function l(e, o) {
                var c = Array.prototype.slice;
                if (e.bind) return e.bind.apply(e, c.call(arguments, 1));
                var d = c.call(arguments, 2);
                return function() {
                    return e.apply(o, d.length ? d.concat(c.call(arguments)) : arguments)
                }
            }
            var u = 0;

            function h(e) {
                return "_leaflet_id" in e || (e._leaflet_id = ++u), e._leaflet_id
            }

            function f(e, o, c) {
                var d, _, b, k;
                return k = function() {
                    d = !1, _ && (b.apply(c, _), _ = !1)
                }, b = function() {
                    d ? _ = arguments : (e.apply(c, arguments), setTimeout(k, o), d = !0)
                }, b
            }

            function p(e, o, c) {
                var d = o[1],
                    _ = o[0],
                    b = d - _;
                return e === d && c ? e : ((e - _) % b + b) % b + _
            }

            function m() {
                return !1
            }

            function g(e, o) {
                if (o === !1) return e;
                var c = Math.pow(10, o === void 0 ? 6 : o);
                return Math.round(e * c) / c
            }

            function v(e) {
                return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, "")
            }

            function x(e) {
                return v(e).split(/\s+/)
            }

            function y(e, o) {
                Object.prototype.hasOwnProperty.call(e, "options") || (e.options = e.options ? a(e.options) : {});
                for (var c in o) e.options[c] = o[c];
                return e.options
            }

            function T(e, o, c) {
                var d = [];
                for (var _ in e) d.push(encodeURIComponent(c ? _.toUpperCase() : _) + "=" + encodeURIComponent(e[_]));
                return (!o || o.indexOf("?") === -1 ? "?" : "&") + d.join("&")
            }
            var S = /\{ *([\w_ -]+) *\}/g;

            function M(e, o) {
                return e.replace(S, function(c, d) {
                    var _ = o[d];
                    if (_ === void 0) throw new Error("No value provided for variable " + c);
                    return typeof _ == "function" && (_ = _(o)), _
                })
            }
            var C = Array.isArray || function(e) {
                return Object.prototype.toString.call(e) === "[object Array]"
            };

            function P(e, o) {
                for (var c = 0; c < e.length; c++)
                    if (e[c] === o) return c;
                return -1
            }
            var R = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

            function N(e) {
                return window["webkit" + e] || window["moz" + e] || window["ms" + e]
            }
            var D = 0;

            function O(e) {
                var o = +new Date,
                    c = Math.max(0, 16 - (o - D));
                return D = o + c, window.setTimeout(e, c)
            }
            var z = window.requestAnimationFrame || N("RequestAnimationFrame") || O,
                j = window.cancelAnimationFrame || N("CancelAnimationFrame") || N("CancelRequestAnimationFrame") || function(e) {
                    window.clearTimeout(e)
                };

            function Z(e, o, c) {
                if (c && z === O) e.call(o);
                else return z.call(window, l(e, o))
            }

            function F(e) {
                e && j.call(window, e)
            }
            var K = {
                __proto__: null,
                extend: s,
                create: a,
                bind: l,
                get lastId() {
                    return u
                },
                stamp: h,
                throttle: f,
                wrapNum: p,
                falseFn: m,
                formatNum: g,
                trim: v,
                splitWords: x,
                setOptions: y,
                getParamString: T,
                template: M,
                isArray: C,
                indexOf: P,
                emptyImageUrl: R,
                requestFn: z,
                cancelFn: j,
                requestAnimFrame: Z,
                cancelAnimFrame: F
            };

            function Y() {}
            Y.extend = function(e) {
                var o = function() {
                        y(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks()
                    },
                    c = o.__super__ = this.prototype,
                    d = a(c);
                d.constructor = o, o.prototype = d;
                for (var _ in this) Object.prototype.hasOwnProperty.call(this, _) && _ !== "prototype" && _ !== "__super__" && (o[_] = this[_]);
                return e.statics && s(o, e.statics), e.includes && (nt(e.includes), s.apply(null, [d].concat(e.includes))), s(d, e), delete d.statics, delete d.includes, d.options && (d.options = c.options ? a(c.options) : {}, s(d.options, e.options)), d._initHooks = [], d.callInitHooks = function() {
                    if (!this._initHooksCalled) {
                        c.callInitHooks && c.callInitHooks.call(this), this._initHooksCalled = !0;
                        for (var b = 0, k = d._initHooks.length; b < k; b++) d._initHooks[b].call(this)
                    }
                }, o
            }, Y.include = function(e) {
                var o = this.prototype.options;
                return s(this.prototype, e), e.options && (this.prototype.options = o, this.mergeOptions(e.options)), this
            }, Y.mergeOptions = function(e) {
                return s(this.prototype.options, e), this
            }, Y.addInitHook = function(e) {
                var o = Array.prototype.slice.call(arguments, 1),
                    c = typeof e == "function" ? e : function() {
                        this[e].apply(this, o)
                    };
                return this.prototype._initHooks = this.prototype._initHooks || [], this.prototype._initHooks.push(c), this
            };

            function nt(e) {
                if (!(typeof L > "u" || !L || !L.Mixin)) {
                    e = C(e) ? e : [e];
                    for (var o = 0; o < e.length; o++) e[o] === L.Mixin.Events && console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", new Error().stack)
                }
            }
            var H = {
                on: function(e, o, c) {
                    if (typeof e == "object")
                        for (var d in e) this._on(d, e[d], o);
                    else {
                        e = x(e);
                        for (var _ = 0, b = e.length; _ < b; _++) this._on(e[_], o, c)
                    }
                    return this
                },
                off: function(e, o, c) {
                    if (!arguments.length) delete this._events;
                    else if (typeof e == "object")
                        for (var d in e) this._off(d, e[d], o);
                    else {
                        e = x(e);
                        for (var _ = arguments.length === 1, b = 0, k = e.length; b < k; b++) _ ? this._off(e[b]) : this._off(e[b], o, c)
                    }
                    return this
                },
                _on: function(e, o, c, d) {
                    if (typeof o != "function") {
                        console.warn("wrong listener type: " + typeof o);
                        return
                    }
                    if (this._listens(e, o, c) === !1) {
                        c === this && (c = void 0);
                        var _ = {
                            fn: o,
                            ctx: c
                        };
                        d && (_.once = !0), this._events = this._events || {}, this._events[e] = this._events[e] || [], this._events[e].push(_)
                    }
                },
                _off: function(e, o, c) {
                    var d, _, b;
                    if (this._events && (d = this._events[e], !!d)) {
                        if (arguments.length === 1) {
                            if (this._firingCount)
                                for (_ = 0, b = d.length; _ < b; _++) d[_].fn = m;
                            delete this._events[e];
                            return
                        }
                        if (typeof o != "function") {
                            console.warn("wrong listener type: " + typeof o);
                            return
                        }
                        var k = this._listens(e, o, c);
                        if (k !== !1) {
                            var I = d[k];
                            this._firingCount && (I.fn = m, this._events[e] = d = d.slice()), d.splice(k, 1)
                        }
                    }
                },
                fire: function(e, o, c) {
                    if (!this.listens(e, c)) return this;
                    var d = s({}, o, {
                        type: e,
                        target: this,
                        sourceTarget: o && o.sourceTarget || this
                    });
                    if (this._events) {
                        var _ = this._events[e];
                        if (_) {
                            this._firingCount = this._firingCount + 1 || 1;
                            for (var b = 0, k = _.length; b < k; b++) {
                                var I = _[b],
                                    B = I.fn;
                                I.once && this.off(e, B, I.ctx), B.call(I.ctx || this, d)
                            }
                            this._firingCount--
                        }
                    }
                    return c && this._propagateEvent(d), this
                },
                listens: function(e, o, c, d) {
                    typeof e != "string" && console.warn('"string" type argument expected');
                    var _ = o;
                    typeof o != "function" && (d = !!o, _ = void 0, c = void 0);
                    var b = this._events && this._events[e];
                    if (b && b.length && this._listens(e, _, c) !== !1) return !0;
                    if (d) {
                        for (var k in this._eventParents)
                            if (this._eventParents[k].listens(e, o, c, d)) return !0
                    }
                    return !1
                },
                _listens: function(e, o, c) {
                    if (!this._events) return !1;
                    var d = this._events[e] || [];
                    if (!o) return !!d.length;
                    c === this && (c = void 0);
                    for (var _ = 0, b = d.length; _ < b; _++)
                        if (d[_].fn === o && d[_].ctx === c) return _;
                    return !1
                },
                once: function(e, o, c) {
                    if (typeof e == "object")
                        for (var d in e) this._on(d, e[d], o, !0);
                    else {
                        e = x(e);
                        for (var _ = 0, b = e.length; _ < b; _++) this._on(e[_], o, c, !0)
                    }
                    return this
                },
                addEventParent: function(e) {
                    return this._eventParents = this._eventParents || {}, this._eventParents[h(e)] = e, this
                },
                removeEventParent: function(e) {
                    return this._eventParents && delete this._eventParents[h(e)], this
                },
                _propagateEvent: function(e) {
                    for (var o in this._eventParents) this._eventParents[o].fire(e.type, s({
                        layer: e.target,
                        propagatedFrom: e.target
                    }, e), !0)
                }
            };
            H.addEventListener = H.on, H.removeEventListener = H.clearAllEventListeners = H.off, H.addOneTimeEventListener = H.once, H.fireEvent = H.fire, H.hasEventListeners = H.listens;
            var Q = Y.extend(H);

            function U(e, o, c) {
                this.x = c ? Math.round(e) : e, this.y = c ? Math.round(o) : o
            }
            var dt = Math.trunc || function(e) {
                return e > 0 ? Math.floor(e) : Math.ceil(e)
            };
            U.prototype = {
                clone: function() {
                    return new U(this.x, this.y)
                },
                add: function(e) {
                    return this.clone()._add(E(e))
                },
                _add: function(e) {
                    return this.x += e.x, this.y += e.y, this
                },
                subtract: function(e) {
                    return this.clone()._subtract(E(e))
                },
                _subtract: function(e) {
                    return this.x -= e.x, this.y -= e.y, this
                },
                divideBy: function(e) {
                    return this.clone()._divideBy(e)
                },
                _divideBy: function(e) {
                    return this.x /= e, this.y /= e, this
                },
                multiplyBy: function(e) {
                    return this.clone()._multiplyBy(e)
                },
                _multiplyBy: function(e) {
                    return this.x *= e, this.y *= e, this
                },
                scaleBy: function(e) {
                    return new U(this.x * e.x, this.y * e.y)
                },
                unscaleBy: function(e) {
                    return new U(this.x / e.x, this.y / e.y)
                },
                round: function() {
                    return this.clone()._round()
                },
                _round: function() {
                    return this.x = Math.round(this.x), this.y = Math.round(this.y), this
                },
                floor: function() {
                    return this.clone()._floor()
                },
                _floor: function() {
                    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this
                },
                ceil: function() {
                    return this.clone()._ceil()
                },
                _ceil: function() {
                    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this
                },
                trunc: function() {
                    return this.clone()._trunc()
                },
                _trunc: function() {
                    return this.x = dt(this.x), this.y = dt(this.y), this
                },
                distanceTo: function(e) {
                    e = E(e);
                    var o = e.x - this.x,
                        c = e.y - this.y;
                    return Math.sqrt(o * o + c * c)
                },
                equals: function(e) {
                    return e = E(e), e.x === this.x && e.y === this.y
                },
                contains: function(e) {
                    return e = E(e), Math.abs(e.x) <= Math.abs(this.x) && Math.abs(e.y) <= Math.abs(this.y)
                },
                toString: function() {
                    return "Point(" + g(this.x) + ", " + g(this.y) + ")"
                }
            };

            function E(e, o, c) {
                return e instanceof U ? e : C(e) ? new U(e[0], e[1]) : e == null ? e : typeof e == "object" && "x" in e && "y" in e ? new U(e.x, e.y) : new U(e, o, c)
            }

            function tt(e, o) {
                if (e)
                    for (var c = o ?[e, o] : e, d = 0, _ = c.length; d < _; d++) this.extend(c[d])
            }
            tt.prototype = {
                extend: function(e) {
                    var o, c;
                    if (!e) return this;
                    if (e instanceof U || typeof e[0] == "number" || "x" in e) o = c = E(e);
                    else if (e = Ct(e), o = e.min, c = e.max, !o || !c) return this;
                    return !this.min && !this.max ?(this.min = o.clone(), this.max = c.clone()) : (this.min.x = Math.min(o.x, this.min.x), this.max.x = Math.max(c.x, this.max.x), this.min.y = Math.min(o.y, this.min.y), this.max.y = Math.max(c.y, this.max.y)), this
                },
                getCenter: function(e) {
                    return E((this.min.x + this.max.x) / 2, (this.min.y + this.max.y) / 2, e)
                },
                getBottomLeft: function() {
                    return E(this.min.x, this.max.y)
                },
                getTopRight: function() {
                    return E(this.max.x, this.min.y)
                },
                getTopLeft: function() {
                    return this.min
                },
                getBottomRight: function() {
                    return this.max
                },
                getSize: function() {
                    return this.max.subtract(this.min)
                },
                contains: function(e) {
                    var o, c;
                    return typeof e[0] == "number" || e instanceof U ? e = E(e) : e = Ct(e), e instanceof tt ?(o = e.min, c = e.max) : o = c = e, o.x >= this.min.x && c.x <= this.max.x && o.y >= this.min.y && c.y <= this.max.y
                },
                intersects: function(e) {
                    e = Ct(e);
                    var o = this.min,
                        c = this.max,
                        d = e.min,
                        _ = e.max,
                        b = _.x >= o.x && d.x <= c.x,
                        k = _.y >= o.y && d.y <= c.y;
                    return b && k
                },
                overlaps: function(e) {
                    e = Ct(e);
                    var o = this.min,
                        c = this.max,
                        d = e.min,
                        _ = e.max,
                        b = _.x > o.x && d.x < c.x,
                        k = _.y > o.y && d.y < c.y;
                    return b && k
                },
                isValid: function() {
                    return !!(this.min && this.max)
                },
                pad: function(e) {
                    var o = this.min,
                        c = this.max,
                        d = Math.abs(o.x - c.x) * e,
                        _ = Math.abs(o.y - c.y) * e;
                    return Ct(E(o.x - d, o.y - _), E(c.x + d, c.y + _))
                },
                equals: function(e) {
                    return e ?(e = Ct(e), this.min.equals(e.getTopLeft()) && this.max.equals(e.getBottomRight())) : !1
                }
            };

            function Ct(e, o) {
                return !e || e instanceof tt ? e : new tt(e, o)
            }

            function zt(e, o) {
                if (e)
                    for (var c = o ?[e, o] : e, d = 0, _ = c.length; d < _; d++) this.extend(c[d])
            }
            zt.prototype = {
                extend: function(e) {
                    var o = this._southWest,
                        c = this._northEast,
                        d, _;
                    if (e instanceof lt) d = e, _ = e;
                    else if (e instanceof zt) {
                        if (d = e._southWest, _ = e._northEast, !d || !_) return this
                    } else return e ? this.extend(ot(e) || ht(e)) : this;
                    return !o && !c ?(this._southWest = new lt(d.lat, d.lng), this._northEast = new lt(_.lat, _.lng)) : (o.lat = Math.min(d.lat, o.lat), o.lng = Math.min(d.lng, o.lng), c.lat = Math.max(_.lat, c.lat), c.lng = Math.max(_.lng, c.lng)), this
                },
                pad: function(e) {
                    var o = this._southWest,
                        c = this._northEast,
                        d = Math.abs(o.lat - c.lat) * e,
                        _ = Math.abs(o.lng - c.lng) * e;
                    return new zt(new lt(o.lat - d, o.lng - _), new lt(c.lat + d, c.lng + _))
                },
                getCenter: function() {
                    return new lt((this._southWest.lat + this._northEast.lat) / 2, (this._southWest.lng + this._northEast.lng) / 2)
                },
                getSouthWest: function() {
                    return this._southWest
                },
                getNorthEast: function() {
                    return this._northEast
                },
                getNorthWest: function() {
                    return new lt(this.getNorth(), this.getWest())
                },
                getSouthEast: function() {
                    return new lt(this.getSouth(), this.getEast())
                },
                getWest: function() {
                    return this._southWest.lng
                },
                getSouth: function() {
                    return this._southWest.lat
                },
                getEast: function() {
                    return this._northEast.lng
                },
                getNorth: function() {
                    return this._northEast.lat
                },
                contains: function(e) {
                    typeof e[0] == "number" || e instanceof lt || "lat" in e ? e = ot(e) : e = ht(e);
                    var o = this._southWest,
                        c = this._northEast,
                        d, _;
                    return e instanceof zt ?(d = e.getSouthWest(), _ = e.getNorthEast()) : d = _ = e, d.lat >= o.lat && _.lat <= c.lat && d.lng >= o.lng && _.lng <= c.lng
                },
                intersects: function(e) {
                    e = ht(e);
                    var o = this._southWest,
                        c = this._northEast,
                        d = e.getSouthWest(),
                        _ = e.getNorthEast(),
                        b = _.lat >= o.lat && d.lat <= c.lat,
                        k = _.lng >= o.lng && d.lng <= c.lng;
                    return b && k
                },
                overlaps: function(e) {
                    e = ht(e);
                    var o = this._southWest,
                        c = this._northEast,
                        d = e.getSouthWest(),
                        _ = e.getNorthEast(),
                        b = _.lat > o.lat && d.lat < c.lat,
                        k = _.lng > o.lng && d.lng < c.lng;
                    return b && k
                },
                toBBoxString: function() {
                    return [this.getWest(), this.getSouth(), this.getEast(), this.getNorth()].join(",")
                },
                equals: function(e, o) {
                    return e ?(e = ht(e), this._southWest.equals(e.getSouthWest(), o) && this._northEast.equals(e.getNorthEast(), o)) : !1
                },
                isValid: function() {
                    return !!(this._southWest && this._northEast)
                }
            };

            function ht(e, o) {
                return e instanceof zt ? e : new zt(e, o)
            }

            function lt(e, o, c) {
                if (isNaN(e) || isNaN(o)) throw new Error("Invalid LatLng object: (" + e + ", " + o + ")");
                this.lat = +e, this.lng = +o, c !== void 0 && (this.alt = +c)
            }
            lt.prototype = {
                equals: function(e, o) {
                    if (!e) return !1;
                    e = ot(e);
                    var c = Math.max(Math.abs(this.lat - e.lat), Math.abs(this.lng - e.lng));
                    return c <= (o === void 0 ? 1e-9 : o)
                },
                toString: function(e) {
                    return "LatLng(" + g(this.lat, e) + ", " + g(this.lng, e) + ")"
                },
                distanceTo: function(e) {
                    return Wt.distance(this, ot(e))
                },
                wrap: function() {
                    return Wt.wrapLatLng(this)
                },
                toBounds: function(e) {
                    var o = 180 * e / 40075017,
                        c = o / Math.cos(Math.PI / 180 * this.lat);
                    return ht([this.lat - o, this.lng - c], [this.lat + o, this.lng + c])
                },
                clone: function() {
                    return new lt(this.lat, this.lng, this.alt)
                }
            };

            function ot(e, o, c) {
                return e instanceof lt ? e : C(e) && typeof e[0] != "object" ? e.length === 3 ? new lt(e[0], e[1], e[2]) : e.length === 2 ? new lt(e[0], e[1]) : null : e == null ? e : typeof e == "object" && "lat" in e ? new lt(e.lat, "lng" in e ? e.lng : e.lon, e.alt) : o === void 0 ? null : new lt(e, o, c)
            }
            var kt = {
                    latLngToPoint: function(e, o) {
                        var c = this.projection.project(e),
                            d = this.scale(o);
                        return this.transformation._transform(c, d)
                    },
                    pointToLatLng: function(e, o) {
                        var c = this.scale(o),
                            d = this.transformation.untransform(e, c);
                        return this.projection.unproject(d)
                    },
                    project: function(e) {
                        return this.projection.project(e)
                    },
                    unproject: function(e) {
                        return this.projection.unproject(e)
                    },
                    scale: function(e) {
                        return 256 * Math.pow(2, e)
                    },
                    zoom: function(e) {
                        return Math.log(e / 256) / Math.LN2
                    },
                    getProjectedBounds: function(e) {
                        if (this.infinite) return null;
                        var o = this.projection.bounds,
                            c = this.scale(e),
                            d = this.transformation.transform(o.min, c),
                            _ = this.transformation.transform(o.max, c);
                        return new tt(d, _)
                    },
                    infinite: !1,
                    wrapLatLng: function(e) {
                        var o = this.wrapLng ? p(e.lng, this.wrapLng, !0) : e.lng,
                            c = this.wrapLat ? p(e.lat, this.wrapLat, !0) : e.lat,
                            d = e.alt;
                        return new lt(c, o, d)
                    },
                    wrapLatLngBounds: function(e) {
                        var o = e.getCenter(),
                            c = this.wrapLatLng(o),
                            d = o.lat - c.lat,
                            _ = o.lng - c.lng;
                        if (d === 0 && _ === 0) return e;
                        var b = e.getSouthWest(),
                            k = e.getNorthEast(),
                            I = new lt(b.lat - d, b.lng - _),
                            B = new lt(k.lat - d, k.lng - _);
                        return new zt(I, B)
                    }
                },
                Wt = s({}, kt, {
                    wrapLng: [-180, 180],
                    R: 6371e3,
                    distance: function(e, o) {
                        var c = Math.PI / 180,
                            d = e.lat * c,
                            _ = o.lat * c,
                            b = Math.sin((o.lat - e.lat) * c / 2),
                            k = Math.sin((o.lng - e.lng) * c / 2),
                            I = b * b + Math.cos(d) * Math.cos(_) * k * k,
                            B = 2 * Math.atan2(Math.sqrt(I), Math.sqrt(1 - I));
                        return this.R * B
                    }
                }),
                de = 6378137,
                Mn = {
                    R: de,
                    MAX_LATITUDE: 85.0511287798,
                    project: function(e) {
                        var o = Math.PI / 180,
                            c = this.MAX_LATITUDE,
                            d = Math.max(Math.min(c, e.lat), -c),
                            _ = Math.sin(d * o);
                        return new U(this.R * e.lng * o, this.R * Math.log((1 + _) / (1 - _)) / 2)
                    },
                    unproject: function(e) {
                        var o = 180 / Math.PI;
                        return new lt((2 * Math.atan(Math.exp(e.y / this.R)) - Math.PI / 2) * o, e.x * o / this.R)
                    },
                    bounds: (function() {
                        var e = de * Math.PI;
                        return new tt([-e, -e], [e, e])
                    })()
                };

            function pe(e, o, c, d) {
                if (C(e)) {
                    this._a = e[0], this._b = e[1], this._c = e[2], this._d = e[3];
                    return
                }
                this._a = e, this._b = o, this._c = c, this._d = d
            }
            pe.prototype = {
                transform: function(e, o) {
                    return this._transform(e.clone(), o)
                },
                _transform: function(e, o) {
                    return o = o || 1, e.x = o * (this._a * e.x + this._b), e.y = o * (this._c * e.y + this._d), e
                },
                untransform: function(e, o) {
                    return o = o || 1, new U((e.x / o - this._b) / this._a, (e.y / o - this._d) / this._c)
                }
            };

            function ee(e, o, c, d) {
                return new pe(e, o, c, d)
            }
            var wt = s({}, Wt, {
                    code: "EPSG:3857",
                    projection: Mn,
                    transformation: (function() {
                        var e = .5 / (Math.PI * Mn.R);
                        return ee(e, .5, -e, .5)
                    })()
                }),
                $t = s({}, wt, {
                    code: "EPSG:900913"
                });

            function Le(e) {
                return document.createElementNS("http://www.w3.org/2000/svg", e)
            }

            function Ie(e, o) {
                var c = "",
                    d, _, b, k, I, B;
                for (d = 0, b = e.length; d < b; d++) {
                    for (I = e[d], _ = 0, k = I.length; _ < k; _++) B = I[_], c += (_ ? "L" : "M") + B.x + " " + B.y;
                    c += o ? $.svg ? "z" : "x" : ""
                }
                return c || "M0 0"
            }
            var V = document.documentElement.style,
                be = "ActiveXObject" in window,
                Un = be && !document.addEventListener,
                Hn = "msLaunchUri" in navigator && !("documentMode" in document),
                jt = rt("webkit"),
                kn = rt("android"),
                Gn = rt("android 2") || rt("android 3"),
                _i = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10),
                ae = kn && rt("Google") && _i < 537 && !("AudioNode" in window),
                Ln = !!window.opera,
                Ut = !Hn && rt("chrome"),
                Qe = rt("gecko") && !jt && !Ln && !be,
                tn = !Ut && rt("safari"),
                En = rt("phantom"),
                Ni = "OTransition" in V,
                Jt = navigator.platform.indexOf("Win") === 0,
                lr = be && "transition" in V,
                dn = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix && !Gn,
                gi = "MozPerspective" in V,
                zi = !window.L_DISABLE_3D && (lr || dn || gi) && !Ni && !En,
                en = typeof orientation < "u" || rt("mobile"),
                vi = en && jt,
                mt = en && dn,
                ei = !window.PointerEvent && window.MSPointerEvent,
                nn = !!(window.PointerEvent || ei),
                rn = "ontouchstart" in window || !!window.TouchEvent,
                pn = !window.L_NO_TOUCH && (rn || nn),
                yi = en && Ln,
                ji = en && Qe,
                $n = (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI) > 1,
                ur = (function() {
                    var e = !1;
                    try {
                        var o = Object.defineProperty({}, "passive", {
                            get: function() {
                                e = !0
                            }
                        });
                        window.addEventListener("testPassiveEventSupport", m, o), window.removeEventListener("testPassiveEventSupport", m, o)
                    } catch {}
                    return e
                })(),
                ct = (function() {
                    return !!document.createElement("canvas").getContext
                })(),
                st = !!(document.createElementNS && Le("svg").createSVGRect),
                St = !!st && (function() {
                    var e = document.createElement("div");
                    return e.innerHTML = "<svg/>", (e.firstChild && e.firstChild.namespaceURI) === "http://www.w3.org/2000/svg"
                })(),
                G = !st && (function() {
                    try {
                        var e = document.createElement("div");
                        e.innerHTML = '<v:shape adj="1"/>';
                        var o = e.firstChild;
                        return o.style.behavior = "url(#default#VML)", o && typeof o.adj == "object"
                    } catch {
                        return !1
                    }
                })(),
                ut = navigator.platform.indexOf("Mac") === 0,
                it = navigator.platform.indexOf("Linux") === 0;

            function rt(e) {
                return navigator.userAgent.toLowerCase().indexOf(e) >= 0
            }
            var $ = {
                    ie: be,
                    ielt9: Un,
                    edge: Hn,
                    webkit: jt,
                    android: kn,
                    android23: Gn,
                    androidStock: ae,
                    opera: Ln,
                    chrome: Ut,
                    gecko: Qe,
                    safari: tn,
                    phantom: En,
                    opera12: Ni,
                    win: Jt,
                    ie3d: lr,
                    webkit3d: dn,
                    gecko3d: gi,
                    any3d: zi,
                    mobile: en,
                    mobileWebkit: vi,
                    mobileWebkit3d: mt,
                    msPointer: ei,
                    pointer: nn,
                    touch: pn,
                    touchNative: rn,
                    mobileOpera: yi,
                    mobileGecko: ji,
                    retina: $n,
                    passiveEvents: ur,
                    canvas: ct,
                    svg: st,
                    vml: G,
                    inlineSvg: St,
                    mac: ut,
                    linux: it
                },
                gt = $.msPointer ? "MSPointerDown" : "pointerdown",
                Ht = $.msPointer ? "MSPointerMove" : "pointermove",
                me = $.msPointer ? "MSPointerUp" : "pointerup",
                Zt = $.msPointer ? "MSPointerCancel" : "pointercancel",
                Rt = {
                    touchstart: gt,
                    touchmove: Ht,
                    touchend: me,
                    touchcancel: Zt
                },
                Lt = {
                    touchstart: Pe,
                    touchmove: wi,
                    touchend: wi,
                    touchcancel: wi
                },
                Te = {},
                Bt = !1;

            function Ze(e, o, c) {
                return o === "touchstart" && xi(), Lt[o] ?(c = Lt[o].bind(this, c), e.addEventListener(Rt[o], c, !1), c) : (console.warn("wrong event specified:", o), m)
            }

            function An(e, o, c) {
                if (!Rt[o]) {
                    console.warn("wrong event specified:", o);
                    return
                }
                e.removeEventListener(Rt[o], c, !1)
            }

            function _e(e) {
                Te[e.pointerId] = e
            }

            function ge(e) {
                Te[e.pointerId] && (Te[e.pointerId] = e)
            }

            function ve(e) {
                delete Te[e.pointerId]
            }

            function xi() {
                Bt || (document.addEventListener(gt, _e, !0), document.addEventListener(Ht, ge, !0), document.addEventListener(me, ve, !0), document.addEventListener(Zt, ve, !0), Bt = !0)
            }

            function wi(e, o) {
                if (o.pointerType !== (o.MSPOINTER_TYPE_MOUSE || "mouse")) {
                    o.touches = [];
                    for (var c in Te) o.touches.push(Te[c]);
                    o.changedTouches = [o], e(o)
                }
            }

            function Pe(e, o) {
                o.MSPOINTER_TYPE_TOUCH && o.pointerType === o.MSPOINTER_TYPE_TOUCH && Ee(o), wi(e, o)
            }

            function ne(e) {
                var o = {},
                    c, d;
                for (d in e) c = e[d], o[d] = c && c.bind ? c.bind(e) : c;
                return e = o, o.type = "dblclick", o.detail = 2, o.isTrusted = !1, o._simulated = !0, o
            }
            var Rn = 200;

            function Os(e, o) {
                e.addEventListener("dblclick", o);
                var c = 0,
                    d;

                function _(b) {
                    if (b.detail !== 1) {
                        d = b.detail;
                        return
                    }
                    if (!(b.pointerType === "mouse" || b.sourceCapabilities && !b.sourceCapabilities.firesTouchEvents)) {
                        var k = zh(b);
                        if (!(k.some(function(B) {
                                return B instanceof HTMLLabelElement && B.attributes.for
                            }) && !k.some(function(B) {
                                return B instanceof HTMLInputElement || B instanceof HTMLSelectElement
                            }))) {
                            var I = Date.now();
                            I - c <= Rn ?(d++, d === 2 && o(ne(b))) : d = 1, c = I
                        }
                    }
                }
                return e.addEventListener("click", _), {
                    dblclick: o,
                    simDblclick: _
                }
            }

            function Uo(e, o) {
                e.removeEventListener("dblclick", o.dblclick), e.removeEventListener("click", o.simDblclick)
            }
            var bi = $o(["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]),
                Ne = $o(["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]),
                Bi = Ne === "webkitTransition" || Ne === "OTransition" ? Ne + "End" : "transitionend";

            function cr(e) {
                return typeof e == "string" ? document.getElementById(e) : e
            }

            function sn(e, o) {
                var c = e.style[o] || e.currentStyle && e.currentStyle[o];
                if ((!c || c === "auto") && document.defaultView) {
                    var d = document.defaultView.getComputedStyle(e, null);
                    c = d ? d[o] : null
                }
                return c === "auto" ? null : c
            }

            function Mt(e, o, c) {
                var d = document.createElement(e);
                return d.className = o || "", c && c.appendChild(d), d
            }

            function Yt(e) {
                var o = e.parentNode;
                o && o.removeChild(e)
            }

            function Ho(e) {
                for (; e.firstChild;) e.removeChild(e.firstChild)
            }

            function Ur(e) {
                var o = e.parentNode;
                o && o.lastChild !== e && o.appendChild(e)
            }

            function Hr(e) {
                var o = e.parentNode;
                o && o.firstChild !== e && o.insertBefore(e, o.firstChild)
            }

            function kl(e, o) {
                if (e.classList !== void 0) return e.classList.contains(o);
                var c = Go(e);
                return c.length > 0 && new RegExp("(^|\\s)" + o + "(\\s|$)").test(c)
            }

            function pt(e, o) {
                if (e.classList !== void 0)
                    for (var c = x(o), d = 0, _ = c.length; d < _; d++) e.classList.add(c[d]);
                else if (!kl(e, o)) {
                    var b = Go(e);
                    Ll(e, (b ? b + " " : "") + o)
                }
            }

            function ie(e, o) {
                e.classList !== void 0 ? e.classList.remove(o) : Ll(e, v((" " + Go(e) + " ").replace(" " + o + " ", " ")))
            }

            function Ll(e, o) {
                e.className.baseVal === void 0 ? e.className = o : e.className.baseVal = o
            }

            function Go(e) {
                return e.correspondingElement && (e = e.correspondingElement), e.className.baseVal === void 0 ? e.className : e.className.baseVal
            }

            function Dn(e, o) {
                "opacity" in e.style ? e.style.opacity = o : "filter" in e.style && bv(e, o)
            }

            function bv(e, o) {
                var c = !1,
                    d = "DXImageTransform.Microsoft.Alpha";
                try {
                    c = e.filters.item(d)
                } catch {
                    if (o === 1) return
                }
                o = Math.round(o * 100), c ?(c.Enabled = o !== 100, c.Opacity = o) : e.style.filter += " progid:" + d + "(opacity=" + o + ")"
            }

            function $o(e) {
                for (var o = document.documentElement.style, c = 0; c < e.length; c++)
                    if (e[c] in o) return e[c];
                return !1
            }

            function hr(e, o, c) {
                var d = o || new U(0, 0);
                e.style[bi] = ($.ie3d ? "translate(" + d.x + "px," + d.y + "px)" : "translate3d(" + d.x + "px," + d.y + "px,0)") + (c ? " scale(" + c + ")" : "")
            }

            function le(e, o) {
                e._leaflet_pos = o, $.any3d ? hr(e, o) : (e.style.left = o.x + "px", e.style.top = o.y + "px")
            }

            function fr(e) {
                return e._leaflet_pos || new U(0, 0)
            }
            var Is, Ns, El;
            if ("onselectstart" in document) Is = function() {
                ft(window, "selectstart", Ee)
            }, Ns = function() {
                Vt(window, "selectstart", Ee)
            };
            else {
                var zs = $o(["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]);
                Is = function() {
                    if (zs) {
                        var e = document.documentElement.style;
                        El = e[zs], e[zs] = "none"
                    }
                }, Ns = function() {
                    zs && (document.documentElement.style[zs] = El, El = void 0)
                }
            }

            function Al() {
                ft(window, "dragstart", Ee)
            }

            function Rl() {
                Vt(window, "dragstart", Ee)
            }
            var Yo, Dl;

            function Ol(e) {
                for (; e.tabIndex === -1;) e = e.parentNode;
                e.style && (qo(), Yo = e, Dl = e.style.outlineStyle, e.style.outlineStyle = "none", ft(window, "keydown", qo))
            }

            function qo() {
                Yo && (Yo.style.outlineStyle = Dl, Yo = void 0, Dl = void 0, Vt(window, "keydown", qo))
            }

            function Ih(e) {
                do e = e.parentNode; while ((!e.offsetWidth || !e.offsetHeight) && e !== document.body);
                return e
            }

            function Il(e) {
                var o = e.getBoundingClientRect();
                return {
                    x: o.width / e.offsetWidth || 1,
                    y: o.height / e.offsetHeight || 1,
                    boundingClientRect: o
                }
            }
            var Tv = {
                __proto__: null,
                TRANSFORM: bi,
                TRANSITION: Ne,
                TRANSITION_END: Bi,
                get: cr,
                getStyle: sn,
                create: Mt,
                remove: Yt,
                empty: Ho,
                toFront: Ur,
                toBack: Hr,
                hasClass: kl,
                addClass: pt,
                removeClass: ie,
                setClass: Ll,
                getClass: Go,
                setOpacity: Dn,
                testProp: $o,
                setTransform: hr,
                setPosition: le,
                getPosition: fr,
                get disableTextSelection() {
                    return Is
                },
                get enableTextSelection() {
                    return Ns
                },
                disableImageDrag: Al,
                enableImageDrag: Rl,
                preventOutline: Ol,
                restoreOutline: qo,
                getSizedParentNode: Ih,
                getScale: Il
            };

            function ft(e, o, c, d) {
                if (o && typeof o == "object")
                    for (var _ in o) zl(e, _, o[_], c);
                else {
                    o = x(o);
                    for (var b = 0, k = o.length; b < k; b++) zl(e, o[b], c, d)
                }
                return this
            }
            var ni = "_leaflet_events";

            function Vt(e, o, c, d) {
                if (arguments.length === 1) Nh(e), delete e[ni];
                else if (o && typeof o == "object")
                    for (var _ in o) jl(e, _, o[_], c);
                else if (o = x(o), arguments.length === 2) Nh(e, function(I) {
                    return P(o, I) !== -1
                });
                else
                    for (var b = 0, k = o.length; b < k; b++) jl(e, o[b], c, d);
                return this
            }

            function Nh(e, o) {
                for (var c in e[ni]) {
                    var d = c.split(/\d/)[0];
                    (!o || o(d)) && jl(e, d, null, null, c)
                }
            }
            var Nl = {
                mouseenter: "mouseover",
                mouseleave: "mouseout",
                wheel: !("onwheel" in window) && "mousewheel"
            };

            function zl(e, o, c, d) {
                var _ = o + h(c) + (d ? "_" + h(d) : "");
                if (e[ni] && e[ni][_]) return this;
                var b = function(I) {
                        return c.call(d || e, I || window.event)
                    },
                    k = b;
                !$.touchNative && $.pointer && o.indexOf("touch") === 0 ? b = Ze(e, o, b) : $.touch && o === "dblclick" ? b = Os(e, b) : "addEventListener" in e ? o === "touchstart" || o === "touchmove" || o === "wheel" || o === "mousewheel" ? e.addEventListener(Nl[o] || o, b, $.passiveEvents ? {
                    passive: !1
                } : !1) : o === "mouseenter" || o === "mouseleave" ?(b = function(I) {
                    I = I || window.event, Vl(e, I) && k(I)
                }, e.addEventListener(Nl[o], b, !1)) : e.addEventListener(o, k, !1) : e.attachEvent("on" + o, b), e[ni] = e[ni] || {}, e[ni][_] = b
            }

            function jl(e, o, c, d, _) {
                _ = _ || o + h(c) + (d ? "_" + h(d) : "");
                var b = e[ni] && e[ni][_];
                if (!b) return this;
                !$.touchNative && $.pointer && o.indexOf("touch") === 0 ? An(e, o, b) : $.touch && o === "dblclick" ? Uo(e, b) : "removeEventListener" in e ? e.removeEventListener(Nl[o] || o, b, !1) : e.detachEvent("on" + o, b), e[ni][_] = null
            }

            function dr(e) {
                return e.stopPropagation ? e.stopPropagation() : e.originalEvent ? e.originalEvent._stopped = !0 : e.cancelBubble = !0, this
            }

            function Bl(e) {
                return zl(e, "wheel", dr), this
            }

            function js(e) {
                return ft(e, "mousedown touchstart dblclick contextmenu", dr), e._leaflet_disable_click = !0, this
            }

            function Ee(e) {
                return e.preventDefault ? e.preventDefault() : e.returnValue = !1, this
            }

            function pr(e) {
                return Ee(e), dr(e), this
            }

            function zh(e) {
                if (e.composedPath) return e.composedPath();
                for (var o = [], c = e.target; c;) o.push(c), c = c.parentNode;
                return o
            }

            function jh(e, o) {
                if (!o) return new U(e.clientX, e.clientY);
                var c = Il(o),
                    d = c.boundingClientRect;
                return new U((e.clientX - d.left) / c.x - o.clientLeft, (e.clientY - d.top) / c.y - o.clientTop)
            }
            var Pv = $.linux && $.chrome ? window.devicePixelRatio : $.mac ? window.devicePixelRatio * 3 : window.devicePixelRatio > 0 ? 2 * window.devicePixelRatio : 1;

            function Bh(e) {
                return $.edge ? e.wheelDeltaY / 2 : e.deltaY && e.deltaMode === 0 ? -e.deltaY / Pv : e.deltaY && e.deltaMode === 1 ? -e.deltaY * 20 : e.deltaY && e.deltaMode === 2 ? -e.deltaY * 60 : e.deltaX || e.deltaZ ? 0 : e.wheelDelta ?(e.wheelDeltaY || e.wheelDelta) / 2 : e.detail && Math.abs(e.detail) < 32765 ? -e.detail * 20 : e.detail ? e.detail / -32765 * 60 : 0
            }

            function Vl(e, o) {
                var c = o.relatedTarget;
                if (!c) return !0;
                try {
                    for (; c && c !== e;) c = c.parentNode
                } catch {
                    return !1
                }
                return c !== e
            }
            var Sv = {
                    __proto__: null,
                    on: ft,
                    off: Vt,
                    stopPropagation: dr,
                    disableScrollPropagation: Bl,
                    disableClickPropagation: js,
                    preventDefault: Ee,
                    stop: pr,
                    getPropagationPath: zh,
                    getMousePosition: jh,
                    getWheelDelta: Bh,
                    isExternalTarget: Vl,
                    addListener: ft,
                    removeListener: Vt
                },
                Vh = Q.extend({
                    run: function(e, o, c, d) {
                        this.stop(), this._el = e, this._inProgress = !0, this._duration = c || .25, this._easeOutPower = 1 / Math.max(d || .5, .2), this._startPos = fr(e), this._offset = o.subtract(this._startPos), this._startTime = +new Date, this.fire("start"), this._animate()
                    },
                    stop: function() {
                        this._inProgress && (this._step(!0), this._complete())
                    },
                    _animate: function() {
                        this._animId = Z(this._animate, this), this._step()
                    },
                    _step: function(e) {
                        var o = +new Date - this._startTime,
                            c = this._duration * 1e3;
                        o < c ? this._runFrame(this._easeOut(o / c), e) : (this._runFrame(1), this._complete())
                    },
                    _runFrame: function(e, o) {
                        var c = this._startPos.add(this._offset.multiplyBy(e));
                        o && c._round(), le(this._el, c), this.fire("step")
                    },
                    _complete: function() {
                        F(this._animId), this._inProgress = !1, this.fire("end")
                    },
                    _easeOut: function(e) {
                        return 1 - Math.pow(1 - e, this._easeOutPower)
                    }
                }),
                Pt = Q.extend({
                    options: {
                        crs: wt,
                        center: void 0,
                        zoom: void 0,
                        minZoom: void 0,
                        maxZoom: void 0,
                        layers: [],
                        maxBounds: void 0,
                        renderer: void 0,
                        zoomAnimation: !0,
                        zoomAnimationThreshold: 4,
                        fadeAnimation: !0,
                        markerZoomAnimation: !0,
                        transform3DLimit: 8388608,
                        zoomSnap: 1,
                        zoomDelta: 1,
                        trackResize: !0
                    },
                    initialize: function(e, o) {
                        o = y(this, o), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(e), this._initLayout(), this._onResize = l(this._onResize, this), this._initEvents(), o.maxBounds && this.setMaxBounds(o.maxBounds), o.zoom !== void 0 && (this._zoom = this._limitZoom(o.zoom)), o.center && o.zoom !== void 0 && this.setView(ot(o.center), o.zoom, {
                            reset: !0
                        }), this.callInitHooks(), this._zoomAnimated = Ne && $.any3d && !$.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), ft(this._proxy, Bi, this._catchTransitionEnd, this)), this._addLayers(this.options.layers)
                    },
                    setView: function(e, o, c) {
                        if (o = o === void 0 ? this._zoom : this._limitZoom(o), e = this._limitCenter(ot(e), o, this.options.maxBounds), c = c || {}, this._stop(), this._loaded && !c.reset && c !== !0) {
                            c.animate !== void 0 && (c.zoom = s({
                                animate: c.animate
                            }, c.zoom), c.pan = s({
                                animate: c.animate,
                                duration: c.duration
                            }, c.pan));
                            var d = this._zoom !== o ? this._tryAnimatedZoom && this._tryAnimatedZoom(e, o, c.zoom) : this._tryAnimatedPan(e, c.pan);
                            if (d) return clearTimeout(this._sizeTimer), this
                        }
                        return this._resetView(e, o, c.pan && c.pan.noMoveStart), this
                    },
                    setZoom: function(e, o) {
                        return this._loaded ? this.setView(this.getCenter(), e, {
                            zoom: o
                        }) : (this._zoom = e, this)
                    },
                    zoomIn: function(e, o) {
                        return e = e || ($.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom + e, o)
                    },
                    zoomOut: function(e, o) {
                        return e = e || ($.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom - e, o)
                    },
                    setZoomAround: function(e, o, c) {
                        var d = this.getZoomScale(o),
                            _ = this.getSize().divideBy(2),
                            b = e instanceof U ? e : this.latLngToContainerPoint(e),
                            k = b.subtract(_).multiplyBy(1 - 1 / d),
                            I = this.containerPointToLatLng(_.add(k));
                        return this.setView(I, o, {
                            zoom: c
                        })
                    },
                    _getBoundsCenterZoom: function(e, o) {
                        o = o || {}, e = e.getBounds ? e.getBounds() : ht(e);
                        var c = E(o.paddingTopLeft || o.padding || [0, 0]),
                            d = E(o.paddingBottomRight || o.padding || [0, 0]),
                            _ = this.getBoundsZoom(e, !1, c.add(d));
                        if (_ = typeof o.maxZoom == "number" ? Math.min(o.maxZoom, _) : _, _ === 1 / 0) return {
                            center: e.getCenter(),
                            zoom: _
                        };
                        var b = d.subtract(c).divideBy(2),
                            k = this.project(e.getSouthWest(), _),
                            I = this.project(e.getNorthEast(), _),
                            B = this.unproject(k.add(I).divideBy(2).add(b), _);
                        return {
                            center: B,
                            zoom: _
                        }
                    },
                    fitBounds: function(e, o) {
                        if (e = ht(e), !e.isValid()) throw new Error("Bounds are not valid.");
                        var c = this._getBoundsCenterZoom(e, o);
                        return this.setView(c.center, c.zoom, o)
                    },
                    fitWorld: function(e) {
                        return this.fitBounds([
                            [-90, -180],
                            [90, 180]
                        ], e)
                    },
                    panTo: function(e, o) {
                        return this.setView(e, this._zoom, {
                            pan: o
                        })
                    },
                    panBy: function(e, o) {
                        if (e = E(e).round(), o = o || {}, !e.x && !e.y) return this.fire("moveend");
                        if (o.animate !== !0 && !this.getSize().contains(e)) return this._resetView(this.unproject(this.project(this.getCenter()).add(e)), this.getZoom()), this;
                        if (this._panAnim || (this._panAnim = new Vh, this._panAnim.on({
                                step: this._onPanTransitionStep,
                                end: this._onPanTransitionEnd
                            }, this)), o.noMoveStart || this.fire("movestart"), o.animate !== !1) {
                            pt(this._mapPane, "leaflet-pan-anim");
                            var c = this._getMapPanePos().subtract(e).round();
                            this._panAnim.run(this._mapPane, c, o.duration || .25, o.easeLinearity)
                        } else this._rawPanBy(e), this.fire("move").fire("moveend");
                        return this
                    },
                    flyTo: function(e, o, c) {
                        if (c = c || {}, c.animate === !1 || !$.any3d) return this.setView(e, o, c);
                        this._stop();
                        var d = this.project(this.getCenter()),
                            _ = this.project(e),
                            b = this.getSize(),
                            k = this._zoom;
                        e = ot(e), o = o === void 0 ? k : o;
                        var I = Math.max(b.x, b.y),
                            B = I * this.getZoomScale(k, o),
                            W = _.distanceTo(d) || 1,
                            q = 1.42,
                            at = q * q;

                        function vt(ue) {
                            var aa = ue ? -1 : 1,
                                dy = ue ? B : I,
                                py = B * B - I * I + aa * at * at * W * W,
                                my = 2 * dy * at * W,
                                Kl = py / my,
                                wf = Math.sqrt(Kl * Kl + 1) - Kl,
                                _y = wf < 1e-9 ? -18 : Math.log(wf);
                            return _y
                        }

                        function We(ue) {
                            return (Math.exp(ue) - Math.exp(-ue)) / 2
                        }

                        function Se(ue) {
                            return (Math.exp(ue) + Math.exp(-ue)) / 2
                        }

                        function In(ue) {
                            return We(ue) / Se(ue)
                        }
                        var on = vt(0);

                        function Kr(ue) {
                            return I * (Se(on) / Se(on + q * ue))
                        }

                        function uy(ue) {
                            return I * (Se(on) * In(on + q * ue) - We(on)) / at
                        }

                        function cy(ue) {
                            return 1 - Math.pow(1 - ue, 1.5)
                        }
                        var hy = Date.now(),
                            yf = (vt(1) - on) / q,
                            fy = c.duration ? 1e3 * c.duration : 1e3 * yf * .8;

                        function xf() {
                            var ue = (Date.now() - hy) / fy,
                                aa = cy(ue) * yf;
                            ue <= 1 ?(this._flyToFrame = Z(xf, this), this._move(this.unproject(d.add(_.subtract(d).multiplyBy(uy(aa) / W)), k), this.getScaleZoom(I / Kr(aa), k), {
                                flyTo: !0
                            })) : this._move(e, o)._moveEnd(!0)
                        }
                        return this._moveStart(!0, c.noMoveStart), xf.call(this), this
                    },
                    flyToBounds: function(e, o) {
                        var c = this._getBoundsCenterZoom(e, o);
                        return this.flyTo(c.center, c.zoom, o)
                    },
                    setMaxBounds: function(e) {
                        return e = ht(e), this.listens("moveend", this._panInsideMaxBounds) && this.off("moveend", this._panInsideMaxBounds), e.isValid() ?(this.options.maxBounds = e, this._loaded && this._panInsideMaxBounds(), this.on("moveend", this._panInsideMaxBounds)) : (this.options.maxBounds = null, this)
                    },
                    setMinZoom: function(e) {
                        var o = this.options.minZoom;
                        return this.options.minZoom = e, this._loaded && o !== e && (this.fire("zoomlevelschange"), this.getZoom() < this.options.minZoom) ? this.setZoom(e) : this
                    },
                    setMaxZoom: function(e) {
                        var o = this.options.maxZoom;
                        return this.options.maxZoom = e, this._loaded && o !== e && (this.fire("zoomlevelschange"), this.getZoom() > this.options.maxZoom) ? this.setZoom(e) : this
                    },
                    panInsideBounds: function(e, o) {
                        this._enforcingBounds = !0;
                        var c = this.getCenter(),
                            d = this._limitCenter(c, this._zoom, ht(e));
                        return c.equals(d) || this.panTo(d, o), this._enforcingBounds = !1, this
                    },
                    panInside: function(e, o) {
                        o = o || {};
                        var c = E(o.paddingTopLeft || o.padding || [0, 0]),
                            d = E(o.paddingBottomRight || o.padding || [0, 0]),
                            _ = this.project(this.getCenter()),
                            b = this.project(e),
                            k = this.getPixelBounds(),
                            I = Ct([k.min.add(c), k.max.subtract(d)]),
                            B = I.getSize();
                        if (!I.contains(b)) {
                            this._enforcingBounds = !0;
                            var W = b.subtract(I.getCenter()),
                                q = I.extend(b).getSize().subtract(B);
                            _.x += W.x < 0 ? -q.x : q.x, _.y += W.y < 0 ? -q.y : q.y, this.panTo(this.unproject(_), o), this._enforcingBounds = !1
                        }
                        return this
                    },
                    invalidateSize: function(e) {
                        if (!this._loaded) return this;
                        e = s({
                            animate: !1,
                            pan: !0
                        }, e === !0 ? {
                            animate: !0
                        } : e);
                        var o = this.getSize();
                        this._sizeChanged = !0, this._lastCenter = null;
                        var c = this.getSize(),
                            d = o.divideBy(2).round(),
                            _ = c.divideBy(2).round(),
                            b = d.subtract(_);
                        return !b.x && !b.y ? this : (e.animate && e.pan ? this.panBy(b) : (e.pan && this._rawPanBy(b), this.fire("move"), e.debounceMoveend ?(clearTimeout(this._sizeTimer), this._sizeTimer = setTimeout(l(this.fire, this, "moveend"), 200)) : this.fire("moveend")), this.fire("resize", {
                            oldSize: o,
                            newSize: c
                        }))
                    },
                    stop: function() {
                        return this.setZoom(this._limitZoom(this._zoom)), this.options.zoomSnap || this.fire("viewreset"), this._stop()
                    },
                    locate: function(e) {
                        if (e = this._locateOptions = s({
                                timeout: 1e4,
                                watch: !1
                            }, e), !("geolocation" in navigator)) return this._handleGeolocationError({
                            code: 0,
                            message: "Geolocation not supported."
                        }), this;
                        var o = l(this._handleGeolocationResponse, this),
                            c = l(this._handleGeolocationError, this);
                        return e.watch ? this._locationWatchId = navigator.geolocation.watchPosition(o, c, e) : navigator.geolocation.getCurrentPosition(o, c, e), this
                    },
                    stopLocate: function() {
                        return navigator.geolocation && navigator.geolocation.clearWatch && navigator.geolocation.clearWatch(this._locationWatchId), this._locateOptions && (this._locateOptions.setView = !1), this
                    },
                    _handleGeolocationError: function(e) {
                        if (this._container._leaflet_id) {
                            var o = e.code,
                                c = e.message || (o === 1 ? "permission denied" : o === 2 ? "position unavailable" : "timeout");
                            this._locateOptions.setView && !this._loaded && this.fitWorld(), this.fire("locationerror", {
                                code: o,
                                message: "Geolocation error: " + c + "."
                            })
                        }
                    },
                    _handleGeolocationResponse: function(e) {
                        if (this._container._leaflet_id) {
                            var o = e.coords.latitude,
                                c = e.coords.longitude,
                                d = new lt(o, c),
                                _ = d.toBounds(e.coords.accuracy * 2),
                                b = this._locateOptions;
                            if (b.setView) {
                                var k = this.getBoundsZoom(_);
                                this.setView(d, b.maxZoom ? Math.min(k, b.maxZoom) : k)
                            }
                            var I = {
                                latlng: d,
                                bounds: _,
                                timestamp: e.timestamp
                            };
                            for (var B in e.coords) typeof e.coords[B] == "number" && (I[B] = e.coords[B]);
                            this.fire("locationfound", I)
                        }
                    },
                    addHandler: function(e, o) {
                        if (!o) return this;
                        var c = this[e] = new o(this);
                        return this._handlers.push(c), this.options[e] && c.enable(), this
                    },
                    remove: function() {
                        if (this._initEvents(!0), this.options.maxBounds && this.off("moveend", this._panInsideMaxBounds), this._containerId !== this._container._leaflet_id) throw new Error("Map container is being reused by another instance");
                        try {
                            delete this._container._leaflet_id, delete this._containerId
                        } catch {
                            this._container._leaflet_id = void 0, this._containerId = void 0
                        }
                        this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), Yt(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest && (F(this._resizeRequest), this._resizeRequest = null), this._clearHandlers(), this._loaded && this.fire("unload");
                        var e;
                        for (e in this._layers) this._layers[e].remove();
                        for (e in this._panes) Yt(this._panes[e]);
                        return this._layers = [], this._panes = [], delete this._mapPane, delete this._renderer, this
                    },
                    createPane: function(e, o) {
                        var c = "leaflet-pane" + (e ? " leaflet-" + e.replace("Pane", "") + "-pane" : ""),
                            d = Mt("div", c, o || this._mapPane);
                        return e && (this._panes[e] = d), d
                    },
                    getCenter: function() {
                        return this._checkIfLoaded(), this._lastCenter && !this._moved() ? this._lastCenter.clone() : this.layerPointToLatLng(this._getCenterLayerPoint())
                    },
                    getZoom: function() {
                        return this._zoom
                    },
                    getBounds: function() {
                        var e = this.getPixelBounds(),
                            o = this.unproject(e.getBottomLeft()),
                            c = this.unproject(e.getTopRight());
                        return new zt(o, c)
                    },
                    getMinZoom: function() {
                        return this.options.minZoom === void 0 ? this._layersMinZoom || 0 : this.options.minZoom
                    },
                    getMaxZoom: function() {
                        return this.options.maxZoom === void 0 ? this._layersMaxZoom === void 0 ? 1 / 0 : this._layersMaxZoom : this.options.maxZoom
                    },
                    getBoundsZoom: function(e, o, c) {
                        e = ht(e), c = E(c || [0, 0]);
                        var d = this.getZoom() || 0,
                            _ = this.getMinZoom(),
                            b = this.getMaxZoom(),
                            k = e.getNorthWest(),
                            I = e.getSouthEast(),
                            B = this.getSize().subtract(c),
                            W = Ct(this.project(I, d), this.project(k, d)).getSize(),
                            q = $.any3d ? this.options.zoomSnap : 1,
                            at = B.x / W.x,
                            vt = B.y / W.y,
                            We = o ? Math.max(at, vt) : Math.min(at, vt);
                        return d = this.getScaleZoom(We, d), q && (d = Math.round(d / (q / 100)) * (q / 100), d = o ? Math.ceil(d / q) * q : Math.floor(d / q) * q), Math.max(_, Math.min(b, d))
                    },
                    getSize: function() {
                        return (!this._size || this._sizeChanged) && (this._size = new U(this._container.clientWidth || 0, this._container.clientHeight || 0), this._sizeChanged = !1), this._size.clone()
                    },
                    getPixelBounds: function(e, o) {
                        var c = this._getTopLeftPoint(e, o);
                        return new tt(c, c.add(this.getSize()))
                    },
                    getPixelOrigin: function() {
                        return this._checkIfLoaded(), this._pixelOrigin
                    },
                    getPixelWorldBounds: function(e) {
                        return this.options.crs.getProjectedBounds(e === void 0 ? this.getZoom() : e)
                    },
                    getPane: function(e) {
                        return typeof e == "string" ? this._panes[e] : e
                    },
                    getPanes: function() {
                        return this._panes
                    },
                    getContainer: function() {
                        return this._container
                    },
                    getZoomScale: function(e, o) {
                        var c = this.options.crs;
                        return o = o === void 0 ? this._zoom : o, c.scale(e) / c.scale(o)
                    },
                    getScaleZoom: function(e, o) {
                        var c = this.options.crs;
                        o = o === void 0 ? this._zoom : o;
                        var d = c.zoom(e * c.scale(o));
                        return isNaN(d) ? 1 / 0 : d
                    },
                    project: function(e, o) {
                        return o = o === void 0 ? this._zoom : o, this.options.crs.latLngToPoint(ot(e), o)
                    },
                    unproject: function(e, o) {
                        return o = o === void 0 ? this._zoom : o, this.options.crs.pointToLatLng(E(e), o)
                    },
                    layerPointToLatLng: function(e) {
                        var o = E(e).add(this.getPixelOrigin());
                        return this.unproject(o)
                    },
                    latLngToLayerPoint: function(e) {
                        var o = this.project(ot(e))._round();
                        return o._subtract(this.getPixelOrigin())
                    },
                    wrapLatLng: function(e) {
                        return this.options.crs.wrapLatLng(ot(e))
                    },
                    wrapLatLngBounds: function(e) {
                        return this.options.crs.wrapLatLngBounds(ht(e))
                    },
                    distance: function(e, o) {
                        return this.options.crs.distance(ot(e), ot(o))
                    },
                    containerPointToLayerPoint: function(e) {
                        return E(e).subtract(this._getMapPanePos())
                    },
                    layerPointToContainerPoint: function(e) {
                        return E(e).add(this._getMapPanePos())
                    },
                    containerPointToLatLng: function(e) {
                        var o = this.containerPointToLayerPoint(E(e));
                        return this.layerPointToLatLng(o)
                    },
                    latLngToContainerPoint: function(e) {
                        return this.layerPointToContainerPoint(this.latLngToLayerPoint(ot(e)))
                    },
                    mouseEventToContainerPoint: function(e) {
                        return jh(e, this._container)
                    },
                    mouseEventToLayerPoint: function(e) {
                        return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(e))
                    },
                    mouseEventToLatLng: function(e) {
                        return this.layerPointToLatLng(this.mouseEventToLayerPoint(e))
                    },
                    _initContainer: function(e) {
                        var o = this._container = cr(e);
                        if (o) {
                            if (o._leaflet_id) throw new Error("Map container is already initialized.")
                        } else throw new Error("Map container not found.");
                        ft(o, "scroll", this._onScroll, this), this._containerId = h(o)
                    },
                    _initLayout: function() {
                        var e = this._container;
                        this._fadeAnimated = this.options.fadeAnimation && $.any3d, pt(e, "leaflet-container" + ($.touch ? " leaflet-touch" : "") + ($.retina ? " leaflet-retina" : "") + ($.ielt9 ? " leaflet-oldie" : "") + ($.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : ""));
                        var o = sn(e, "position");
                        o !== "absolute" && o !== "relative" && o !== "fixed" && o !== "sticky" && (e.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos()
                    },
                    _initPanes: function() {
                        var e = this._panes = {};
                        this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), le(this._mapPane, new U(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (pt(e.markerPane, "leaflet-zoom-hide"), pt(e.shadowPane, "leaflet-zoom-hide"))
                    },
                    _resetView: function(e, o, c) {
                        le(this._mapPane, new U(0, 0));
                        var d = !this._loaded;
                        this._loaded = !0, o = this._limitZoom(o), this.fire("viewprereset");
                        var _ = this._zoom !== o;
                        this._moveStart(_, c)._move(e, o)._moveEnd(_), this.fire("viewreset"), d && this.fire("load")
                    },
                    _moveStart: function(e, o) {
                        return e && this.fire("zoomstart"), o || this.fire("movestart"), this
                    },
                    _move: function(e, o, c, d) {
                        o === void 0 && (o = this._zoom);
                        var _ = this._zoom !== o;
                        return this._zoom = o, this._lastCenter = e, this._pixelOrigin = this._getNewPixelOrigin(e), d ? c && c.pinch && this.fire("zoom", c) : ((_ || c && c.pinch) && this.fire("zoom", c), this.fire("move", c)), this
                    },
                    _moveEnd: function(e) {
                        return e && this.fire("zoomend"), this.fire("moveend")
                    },
                    _stop: function() {
                        return F(this._flyToFrame), this._panAnim && this._panAnim.stop(), this
                    },
                    _rawPanBy: function(e) {
                        le(this._mapPane, this._getMapPanePos().subtract(e))
                    },
                    _getZoomSpan: function() {
                        return this.getMaxZoom() - this.getMinZoom()
                    },
                    _panInsideMaxBounds: function() {
                        this._enforcingBounds || this.panInsideBounds(this.options.maxBounds)
                    },
                    _checkIfLoaded: function() {
                        if (!this._loaded) throw new Error("Set map center and zoom first.")
                    },
                    _initEvents: function(e) {
                        this._targets = {}, this._targets[h(this._container)] = this;
                        var o = e ? Vt : ft;
                        o(this._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && o(window, "resize", this._onResize, this), $.any3d && this.options.transform3DLimit && (e ? this.off : this.on).call(this, "moveend", this._onMoveEnd)
                    },
                    _onResize: function() {
                        F(this._resizeRequest), this._resizeRequest = Z(function() {
                            this.invalidateSize({
                                debounceMoveend: !0
                            })
                        }, this)
                    },
                    _onScroll: function() {
                        this._container.scrollTop = 0, this._container.scrollLeft = 0
                    },
                    _onMoveEnd: function() {
                        var e = this._getMapPanePos();
                        Math.max(Math.abs(e.x), Math.abs(e.y)) >= this.options.transform3DLimit && this._resetView(this.getCenter(), this.getZoom())
                    },
                    _findEventTargets: function(e, o) {
                        for (var c = [], d, _ = o === "mouseout" || o === "mouseover", b = e.target || e.srcElement, k = !1; b;) {
                            if (d = this._targets[h(b)], d && (o === "click" || o === "preclick") && this._draggableMoved(d)) {
                                k = !0;
                                break
                            }
                            if (d && d.listens(o, !0) && (_ && !Vl(b, e) || (c.push(d), _)) || b === this._container) break;
                            b = b.parentNode
                        }
                        return !c.length && !k && !_ && this.listens(o, !0) && (c = [this]), c
                    },
                    _isClickDisabled: function(e) {
                        for (; e && e !== this._container;) {
                            if (e._leaflet_disable_click) return !0;
                            e = e.parentNode
                        }
                    },
                    _handleDOMEvent: function(e) {
                        var o = e.target || e.srcElement;
                        if (!(!this._loaded || o._leaflet_disable_events || e.type === "click" && this._isClickDisabled(o))) {
                            var c = e.type;
                            c === "mousedown" && Ol(o), this._fireDOMEvent(e, c)
                        }
                    },
                    _mouseEvents: ["click", "dblclick", "mouseover", "mouseout", "contextmenu"],
                    _fireDOMEvent: function(e, o, c) {
                        if (e.type === "click") {
                            var d = s({}, e);
                            d.type = "preclick", this._fireDOMEvent(d, d.type, c)
                        }
                        var _ = this._findEventTargets(e, o);
                        if (c) {
                            for (var b = [], k = 0; k < c.length; k++) c[k].listens(o, !0) && b.push(c[k]);
                            _ = b.concat(_)
                        }
                        if (_.length) {
                            o === "contextmenu" && Ee(e);
                            var I = _[0],
                                B = {
                                    originalEvent: e
                                };
                            if (e.type !== "keypress" && e.type !== "keydown" && e.type !== "keyup") {
                                var W = I.getLatLng && (!I._radius || I._radius <= 10);
                                B.containerPoint = W ? this.latLngToContainerPoint(I.getLatLng()) : this.mouseEventToContainerPoint(e), B.layerPoint = this.containerPointToLayerPoint(B.containerPoint), B.latlng = W ? I.getLatLng() : this.layerPointToLatLng(B.layerPoint)
                            }
                            for (k = 0; k < _.length; k++)
                                if (_[k].fire(o, B, !0), B.originalEvent._stopped || _[k].options.bubblingMouseEvents === !1 && P(this._mouseEvents, o) !== -1) return
                        }
                    },
                    _draggableMoved: function(e) {
                        return e = e.dragging && e.dragging.enabled() ? e : this, e.dragging && e.dragging.moved() || this.boxZoom && this.boxZoom.moved()
                    },
                    _clearHandlers: function() {
                        for (var e = 0, o = this._handlers.length; e < o; e++) this._handlers[e].disable()
                    },
                    whenReady: function(e, o) {
                        return this._loaded ? e.call(o || this, {
                            target: this
                        }) : this.on("load", e, o), this
                    },
                    _getMapPanePos: function() {
                        return fr(this._mapPane) || new U(0, 0)
                    },
                    _moved: function() {
                        var e = this._getMapPanePos();
                        return e && !e.equals([0, 0])
                    },
                    _getTopLeftPoint: function(e, o) {
                        var c = e && o !== void 0 ? this._getNewPixelOrigin(e, o) : this.getPixelOrigin();
                        return c.subtract(this._getMapPanePos())
                    },
                    _getNewPixelOrigin: function(e, o) {
                        var c = this.getSize()._divideBy(2);
                        return this.project(e, o)._subtract(c)._add(this._getMapPanePos())._round()
                    },
                    _latLngToNewLayerPoint: function(e, o, c) {
                        var d = this._getNewPixelOrigin(c, o);
                        return this.project(e, o)._subtract(d)
                    },
                    _latLngBoundsToNewLayerBounds: function(e, o, c) {
                        var d = this._getNewPixelOrigin(c, o);
                        return Ct([this.project(e.getSouthWest(), o)._subtract(d), this.project(e.getNorthWest(), o)._subtract(d), this.project(e.getSouthEast(), o)._subtract(d), this.project(e.getNorthEast(), o)._subtract(d)])
                    },
                    _getCenterLayerPoint: function() {
                        return this.containerPointToLayerPoint(this.getSize()._divideBy(2))
                    },
                    _getCenterOffset: function(e) {
                        return this.latLngToLayerPoint(e).subtract(this._getCenterLayerPoint())
                    },
                    _limitCenter: function(e, o, c) {
                        if (!c) return e;
                        var d = this.project(e, o),
                            _ = this.getSize().divideBy(2),
                            b = new tt(d.subtract(_), d.add(_)),
                            k = this._getBoundsOffset(b, c, o);
                        return Math.abs(k.x) <= 1 && Math.abs(k.y) <= 1 ? e : this.unproject(d.add(k), o)
                    },
                    _limitOffset: function(e, o) {
                        if (!o) return e;
                        var c = this.getPixelBounds(),
                            d = new tt(c.min.add(e), c.max.add(e));
                        return e.add(this._getBoundsOffset(d, o))
                    },
                    _getBoundsOffset: function(e, o, c) {
                        var d = Ct(this.project(o.getNorthEast(), c), this.project(o.getSouthWest(), c)),
                            _ = d.min.subtract(e.min),
                            b = d.max.subtract(e.max),
                            k = this._rebound(_.x, -b.x),
                            I = this._rebound(_.y, -b.y);
                        return new U(k, I)
                    },
                    _rebound: function(e, o) {
                        return e + o > 0 ? Math.round(e - o) / 2 : Math.max(0, Math.ceil(e)) - Math.max(0, Math.floor(o))
                    },
                    _limitZoom: function(e) {
                        var o = this.getMinZoom(),
                            c = this.getMaxZoom(),
                            d = $.any3d ? this.options.zoomSnap : 1;
                        return d && (e = Math.round(e / d) * d), Math.max(o, Math.min(c, e))
                    },
                    _onPanTransitionStep: function() {
                        this.fire("move")
                    },
                    _onPanTransitionEnd: function() {
                        ie(this._mapPane, "leaflet-pan-anim"), this.fire("moveend")
                    },
                    _tryAnimatedPan: function(e, o) {
                        var c = this._getCenterOffset(e)._trunc();
                        return (o && o.animate) !== !0 && !this.getSize().contains(c) ? !1 : (this.panBy(c, o), !0)
                    },
                    _createAnimProxy: function() {
                        var e = this._proxy = Mt("div", "leaflet-proxy leaflet-zoom-animated");
                        this._panes.mapPane.appendChild(e), this.on("zoomanim", function(o) {
                            var c = bi,
                                d = this._proxy.style[c];
                            hr(this._proxy, this.project(o.center, o.zoom), this.getZoomScale(o.zoom, 1)), d === this._proxy.style[c] && this._animatingZoom && this._onZoomTransitionEnd()
                        }, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this)
                    },
                    _destroyAnimProxy: function() {
                        Yt(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy
                    },
                    _animMoveEnd: function() {
                        var e = this.getCenter(),
                            o = this.getZoom();
                        hr(this._proxy, this.project(e, o), this.getZoomScale(o, 1))
                    },
                    _catchTransitionEnd: function(e) {
                        this._animatingZoom && e.propertyName.indexOf("transform") >= 0 && this._onZoomTransitionEnd()
                    },
                    _nothingToAnimate: function() {
                        return !this._container.getElementsByClassName("leaflet-zoom-animated").length
                    },
                    _tryAnimatedZoom: function(e, o, c) {
                        if (this._animatingZoom) return !0;
                        if (c = c || {}, !this._zoomAnimated || c.animate === !1 || this._nothingToAnimate() || Math.abs(o - this._zoom) > this.options.zoomAnimationThreshold) return !1;
                        var d = this.getZoomScale(o),
                            _ = this._getCenterOffset(e)._divideBy(1 - 1 / d);
                        return c.animate !== !0 && !this.getSize().contains(_) ? !1 : (Z(function() {
                            this._moveStart(!0, c.noMoveStart || !1)._animateZoom(e, o, !0)
                        }, this), !0)
                    },
                    _animateZoom: function(e, o, c, d) {
                        this._mapPane && (c && (this._animatingZoom = !0, this._animateToCenter = e, this._animateToZoom = o, pt(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", {
                            center: e,
                            zoom: o,
                            noUpdate: d
                        }), this._tempFireZoomEvent || (this._tempFireZoomEvent = this._zoom !== this._animateToZoom), this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(l(this._onZoomTransitionEnd, this), 250))
                    },
                    _onZoomTransitionEnd: function() {
                        this._animatingZoom && (this._mapPane && ie(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0))
                    }
                });

            function Cv(e, o) {
                return new Pt(e, o)
            }
            var Yn = Y.extend({
                    options: {
                        position: "topright"
                    },
                    initialize: function(e) {
                        y(this, e)
                    },
                    getPosition: function() {
                        return this.options.position
                    },
                    setPosition: function(e) {
                        var o = this._map;
                        return o && o.removeControl(this), this.options.position = e, o && o.addControl(this), this
                    },
                    getContainer: function() {
                        return this._container
                    },
                    addTo: function(e) {
                        this.remove(), this._map = e;
                        var o = this._container = this.onAdd(e),
                            c = this.getPosition(),
                            d = e._controlCorners[c];
                        return pt(o, "leaflet-control"), c.indexOf("bottom") !== -1 ? d.insertBefore(o, d.firstChild) : d.appendChild(o), this._map.on("unload", this.remove, this), this
                    },
                    remove: function() {
                        return this._map ?(Yt(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), this._map = null, this) : this
                    },
                    _refocusOnMap: function(e) {
                        this._map && e && e.screenX > 0 && e.screenY > 0 && this._map.getContainer().focus()
                    }
                }),
                Bs = function(e) {
                    return new Yn(e)
                };
            Pt.include({
                addControl: function(e) {
                    return e.addTo(this), this
                },
                removeControl: function(e) {
                    return e.remove(), this
                },
                _initControlPos: function() {
                    var e = this._controlCorners = {},
                        o = "leaflet-",
                        c = this._controlContainer = Mt("div", o + "control-container", this._container);

                    function d(_, b) {
                        var k = o + _ + " " + o + b;
                        e[_ + b] = Mt("div", k, c)
                    }
                    d("top", "left"), d("top", "right"), d("bottom", "left"), d("bottom", "right")
                },
                _clearControlPos: function() {
                    for (var e in this._controlCorners) Yt(this._controlCorners[e]);
                    Yt(this._controlContainer), delete this._controlCorners, delete this._controlContainer
                }
            });
            var Fh = Yn.extend({
                    options: {
                        collapsed: !0,
                        position: "topright",
                        autoZIndex: !0,
                        hideSingleBase: !1,
                        sortLayers: !1,
                        sortFunction: function(e, o, c, d) {
                            return c < d ? -1 : d < c ? 1 : 0
                        }
                    },
                    initialize: function(e, o, c) {
                        y(this, c), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = !1, this._preventClick = !1;
                        for (var d in e) this._addLayer(e[d], d);
                        for (d in o) this._addLayer(o[d], d, !0)
                    },
                    onAdd: function(e) {
                        this._initLayout(), this._update(), this._map = e, e.on("zoomend", this._checkDisabledLayers, this);
                        for (var o = 0; o < this._layers.length; o++) this._layers[o].layer.on("add remove", this._onLayerChange, this);
                        return this._container
                    },
                    addTo: function(e) {
                        return Yn.prototype.addTo.call(this, e), this._expandIfNotCollapsed()
                    },
                    onRemove: function() {
                        this._map.off("zoomend", this._checkDisabledLayers, this);
                        for (var e = 0; e < this._layers.length; e++) this._layers[e].layer.off("add remove", this._onLayerChange, this)
                    },
                    addBaseLayer: function(e, o) {
                        return this._addLayer(e, o), this._map ? this._update() : this
                    },
                    addOverlay: function(e, o) {
                        return this._addLayer(e, o, !0), this._map ? this._update() : this
                    },
                    removeLayer: function(e) {
                        e.off("add remove", this._onLayerChange, this);
                        var o = this._getLayer(h(e));
                        return o && this._layers.splice(this._layers.indexOf(o), 1), this._map ? this._update() : this
                    },
                    expand: function() {
                        pt(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
                        var e = this._map.getSize().y - (this._container.offsetTop + 50);
                        return e < this._section.clientHeight ?(pt(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = e + "px") : ie(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this
                    },
                    collapse: function() {
                        return ie(this._container, "leaflet-control-layers-expanded"), this
                    },
                    _initLayout: function() {
                        var e = "leaflet-control-layers",
                            o = this._container = Mt("div", e),
                            c = this.options.collapsed;
                        o.setAttribute("aria-haspopup", !0), js(o), Bl(o);
                        var d = this._section = Mt("section", e + "-list");
                        c && (this._map.on("click", this.collapse, this), ft(o, {
                            mouseenter: this._expandSafely,
                            mouseleave: this.collapse
                        }, this));
                        var _ = this._layersLink = Mt("a", e + "-toggle", o);
                        _.href = "#", _.title = "Layers", _.setAttribute("role", "button"), ft(_, {
                            keydown: function(b) {
                                b.keyCode === 13 && this._expandSafely()
                            },
                            click: function(b) {
                                Ee(b), this._expandSafely()
                            }
                        }, this), c || this.expand(), this._baseLayersList = Mt("div", e + "-base", d), this._separator = Mt("div", e + "-separator", d), this._overlaysList = Mt("div", e + "-overlays", d), o.appendChild(d)
                    },
                    _getLayer: function(e) {
                        for (var o = 0; o < this._layers.length; o++)
                            if (this._layers[o] && h(this._layers[o].layer) === e) return this._layers[o]
                    },
                    _addLayer: function(e, o, c) {
                        this._map && e.on("add remove", this._onLayerChange, this), this._layers.push({
                            layer: e,
                            name: o,
                            overlay: c
                        }), this.options.sortLayers && this._layers.sort(l(function(d, _) {
                            return this.options.sortFunction(d.layer, _.layer, d.name, _.name)
                        }, this)), this.options.autoZIndex && e.setZIndex && (this._lastZIndex++, e.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed()
                    },
                    _update: function() {
                        if (!this._container) return this;
                        Ho(this._baseLayersList), Ho(this._overlaysList), this._layerControlInputs = [];
                        var e, o, c, d, _ = 0;
                        for (c = 0; c < this._layers.length; c++) d = this._layers[c], this._addItem(d), o = o || d.overlay, e = e || !d.overlay, _ += d.overlay ? 0 : 1;
                        return this.options.hideSingleBase && (e = e && _ > 1, this._baseLayersList.style.display = e ? "" : "none"), this._separator.style.display = o && e ? "" : "none", this
                    },
                    _onLayerChange: function(e) {
                        this._handlingClick || this._update();
                        var o = this._getLayer(h(e.target)),
                            c = o.overlay ? e.type === "add" ? "overlayadd" : "overlayremove" : e.type === "add" ? "baselayerchange" : null;
                        c && this._map.fire(c, o)
                    },
                    _createRadioElement: function(e, o) {
                        var c = '<input type="radio" class="leaflet-control-layers-selector" name="' + e + '"' + (o ? ' checked="checked"' : "") + "/>",
                            d = document.createElement("div");
                        return d.innerHTML = c, d.firstChild
                    },
                    _addItem: function(e) {
                        var o = document.createElement("label"),
                            c = this._map.hasLayer(e.layer),
                            d;
                        e.overlay ?(d = document.createElement("input"), d.type = "checkbox", d.className = "leaflet-control-layers-selector", d.defaultChecked = c) : d = this._createRadioElement("leaflet-base-layers_" + h(this), c), this._layerControlInputs.push(d), d.layerId = h(e.layer), ft(d, "click", this._onInputClick, this);
                        var _ = document.createElement("span");
                        _.innerHTML = " " + e.name;
                        var b = document.createElement("span");
                        o.appendChild(b), b.appendChild(d), b.appendChild(_);
                        var k = e.overlay ? this._overlaysList : this._baseLayersList;
                        return k.appendChild(o), this._checkDisabledLayers(), o
                    },
                    _onInputClick: function() {
                        if (!this._preventClick) {
                            var e = this._layerControlInputs,
                                o, c, d = [],
                                _ = [];
                            this._handlingClick = !0;
                            for (var b = e.length - 1; b >= 0; b--) o = e[b], c = this._getLayer(o.layerId).layer, o.checked ? d.push(c) : o.checked || _.push(c);
                            for (b = 0; b < _.length; b++) this._map.hasLayer(_[b]) && this._map.removeLayer(_[b]);
                            for (b = 0; b < d.length; b++) this._map.hasLayer(d[b]) || this._map.addLayer(d[b]);
                            this._handlingClick = !1, this._refocusOnMap()
                        }
                    },
                    _checkDisabledLayers: function() {
                        for (var e = this._layerControlInputs, o, c, d = this._map.getZoom(), _ = e.length - 1; _ >= 0; _--) o = e[_], c = this._getLayer(o.layerId).layer, o.disabled = c.options.minZoom !== void 0 && d < c.options.minZoom || c.options.maxZoom !== void 0 && d > c.options.maxZoom
                    },
                    _expandIfNotCollapsed: function() {
                        return this._map && !this.options.collapsed && this.expand(), this
                    },
                    _expandSafely: function() {
                        var e = this._section;
                        this._preventClick = !0, ft(e, "click", Ee), this.expand();
                        var o = this;
                        setTimeout(function() {
                            Vt(e, "click", Ee), o._preventClick = !1
                        })
                    }
                }),
                Mv = function(e, o, c) {
                    return new Fh(e, o, c)
                },
                Fl = Yn.extend({
                    options: {
                        position: "topleft",
                        zoomInText: '<span aria-hidden="true">+</span>',
                        zoomInTitle: "Zoom in",
                        zoomOutText: '<span aria-hidden="true">&#x2212;</span>',
                        zoomOutTitle: "Zoom out"
                    },
                    onAdd: function(e) {
                        var o = "leaflet-control-zoom",
                            c = Mt("div", o + " leaflet-bar"),
                            d = this.options;
                        return this._zoomInButton = this._createButton(d.zoomInText, d.zoomInTitle, o + "-in", c, this._zoomIn), this._zoomOutButton = this._createButton(d.zoomOutText, d.zoomOutTitle, o + "-out", c, this._zoomOut), this._updateDisabled(), e.on("zoomend zoomlevelschange", this._updateDisabled, this), c
                    },
                    onRemove: function(e) {
                        e.off("zoomend zoomlevelschange", this._updateDisabled, this)
                    },
                    disable: function() {
                        return this._disabled = !0, this._updateDisabled(), this
                    },
                    enable: function() {
                        return this._disabled = !1, this._updateDisabled(), this
                    },
                    _zoomIn: function(e) {
                        !this._disabled && this._map._zoom < this._map.getMaxZoom() && this._map.zoomIn(this._map.options.zoomDelta * (e.shiftKey ? 3 : 1))
                    },
                    _zoomOut: function(e) {
                        !this._disabled && this._map._zoom > this._map.getMinZoom() && this._map.zoomOut(this._map.options.zoomDelta * (e.shiftKey ? 3 : 1))
                    },
                    _createButton: function(e, o, c, d, _) {
                        var b = Mt("a", c, d);
                        return b.innerHTML = e, b.href = "#", b.title = o, b.setAttribute("role", "button"), b.setAttribute("aria-label", o), js(b), ft(b, "click", pr), ft(b, "click", _, this), ft(b, "click", this._refocusOnMap, this), b
                    },
                    _updateDisabled: function() {
                        var e = this._map,
                            o = "leaflet-disabled";
                        ie(this._zoomInButton, o), ie(this._zoomOutButton, o), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), (this._disabled || e._zoom === e.getMinZoom()) && (pt(this._zoomOutButton, o), this._zoomOutButton.setAttribute("aria-disabled", "true")), (this._disabled || e._zoom === e.getMaxZoom()) && (pt(this._zoomInButton, o), this._zoomInButton.setAttribute("aria-disabled", "true"))
                    }
                });
            Pt.mergeOptions({
                zoomControl: !0
            }), Pt.addInitHook(function() {
                this.options.zoomControl && (this.zoomControl = new Fl, this.addControl(this.zoomControl))
            });
            var kv = function(e) {
                    return new Fl(e)
                },
                Zh = Yn.extend({
                    options: {
                        position: "bottomleft",
                        maxWidth: 100,
                        metric: !0,
                        imperial: !0
                    },
                    onAdd: function(e) {
                        var o = "leaflet-control-scale",
                            c = Mt("div", o),
                            d = this.options;
                        return this._addScales(d, o + "-line", c), e.on(d.updateWhenIdle ? "moveend" : "move", this._update, this), e.whenReady(this._update, this), c
                    },
                    onRemove: function(e) {
                        e.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this)
                    },
                    _addScales: function(e, o, c) {
                        e.metric && (this._mScale = Mt("div", o, c)), e.imperial && (this._iScale = Mt("div", o, c))
                    },
                    _update: function() {
                        var e = this._map,
                            o = e.getSize().y / 2,
                            c = e.distance(e.containerPointToLatLng([0, o]), e.containerPointToLatLng([this.options.maxWidth, o]));
                        this._updateScales(c)
                    },
                    _updateScales: function(e) {
                        this.options.metric && e && this._updateMetric(e), this.options.imperial && e && this._updateImperial(e)
                    },
                    _updateMetric: function(e) {
                        var o = this._getRoundNum(e),
                            c = o < 1e3 ? o + " m" : o / 1e3 + " km";
                        this._updateScale(this._mScale, c, o / e)
                    },
                    _updateImperial: function(e) {
                        var o = e * 3.2808399,
                            c, d, _;
                        o > 5280 ?(c = o / 5280, d = this._getRoundNum(c), this._updateScale(this._iScale, d + " mi", d / c)) : (_ = this._getRoundNum(o), this._updateScale(this._iScale, _ + " ft", _ / o))
                    },
                    _updateScale: function(e, o, c) {
                        e.style.width = Math.round(this.options.maxWidth * c) + "px", e.innerHTML = o
                    },
                    _getRoundNum: function(e) {
                        var o = Math.pow(10, (Math.floor(e) + "").length - 1),
                            c = e / o;
                        return c = c >= 10 ? 10 : c >= 5 ? 5 : c >= 3 ? 3 : c >= 2 ? 2 : 1, o * c
                    }
                }),
                Lv = function(e) {
                    return new Zh(e)
                },
                Ev = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',
                Zl = Yn.extend({
                    options: {
                        position: "bottomright",
                        prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + ($.inlineSvg ? Ev + " " : "") + "Leaflet</a>"
                    },
                    initialize: function(e) {
                        y(this, e), this._attributions = {}
                    },
                    onAdd: function(e) {
                        e.attributionControl = this, this._container = Mt("div", "leaflet-control-attribution"), js(this._container);
                        for (var o in e._layers) e._layers[o].getAttribution && this.addAttribution(e._layers[o].getAttribution());
                        return this._update(), e.on("layeradd", this._addAttribution, this), this._container
                    },
                    onRemove: function(e) {
                        e.off("layeradd", this._addAttribution, this)
                    },
                    _addAttribution: function(e) {
                        e.layer.getAttribution && (this.addAttribution(e.layer.getAttribution()), e.layer.once("remove", function() {
                            this.removeAttribution(e.layer.getAttribution())
                        }, this))
                    },
                    setPrefix: function(e) {
                        return this.options.prefix = e, this._update(), this
                    },
                    addAttribution: function(e) {
                        return e ?(this._attributions[e] || (this._attributions[e] = 0), this._attributions[e]++, this._update(), this) : this
                    },
                    removeAttribution: function(e) {
                        return e ?(this._attributions[e] && (this._attributions[e]--, this._update()), this) : this
                    },
                    _update: function() {
                        if (this._map) {
                            var e = [];
                            for (var o in this._attributions) this._attributions[o] && e.push(o);
                            var c = [];
                            this.options.prefix && c.push(this.options.prefix), e.length && c.push(e.join(", ")), this._container.innerHTML = c.join(' <span aria-hidden="true">|</span> ')
                        }
                    }
                });
            Pt.mergeOptions({
                attributionControl: !0
            }), Pt.addInitHook(function() {
                this.options.attributionControl && new Zl().addTo(this)
            });
            var Av = function(e) {
                return new Zl(e)
            };
            Yn.Layers = Fh, Yn.Zoom = Fl, Yn.Scale = Zh, Yn.Attribution = Zl, Bs.layers = Mv, Bs.zoom = kv, Bs.scale = Lv, Bs.attribution = Av;
            var ii = Y.extend({
                initialize: function(e) {
                    this._map = e
                },
                enable: function() {
                    return this._enabled ? this : (this._enabled = !0, this.addHooks(), this)
                },
                disable: function() {
                    return this._enabled ?(this._enabled = !1, this.removeHooks(), this) : this
                },
                enabled: function() {
                    return !!this._enabled
                }
            });
            ii.addTo = function(e, o) {
                return e.addHandler(o, this), this
            };
            var Rv = {
                    Events: H
                },
                Wh = $.touch ? "touchstart mousedown" : "mousedown",
                Vi = Q.extend({
                    options: {
                        clickTolerance: 3
                    },
                    initialize: function(e, o, c, d) {
                        y(this, d), this._element = e, this._dragStartTarget = o || e, this._preventOutline = c
                    },
                    enable: function() {
                        this._enabled || (ft(this._dragStartTarget, Wh, this._onDown, this), this._enabled = !0)
                    },
                    disable: function() {
                        this._enabled && (Vi._dragging === this && this.finishDrag(!0), Vt(this._dragStartTarget, Wh, this._onDown, this), this._enabled = !1, this._moved = !1)
                    },
                    _onDown: function(e) {
                        if (this._enabled && (this._moved = !1, !kl(this._element, "leaflet-zoom-anim"))) {
                            if (e.touches && e.touches.length !== 1) {
                                Vi._dragging === this && this.finishDrag();
                                return
                            }
                            if (!(Vi._dragging || e.shiftKey || e.which !== 1 && e.button !== 1 && !e.touches) && (Vi._dragging = this, this._preventOutline && Ol(this._element), Al(), Is(), !this._moving)) {
                                this.fire("down");
                                var o = e.touches ? e.touches[0] : e,
                                    c = Ih(this._element);
                                this._startPoint = new U(o.clientX, o.clientY), this._startPos = fr(this._element), this._parentScale = Il(c);
                                var d = e.type === "mousedown";
                                ft(document, d ? "mousemove" : "touchmove", this._onMove, this), ft(document, d ? "mouseup" : "touchend touchcancel", this._onUp, this)
                            }
                        }
                    },
                    _onMove: function(e) {
                        if (this._enabled) {
                            if (e.touches && e.touches.length > 1) {
                                this._moved = !0;
                                return
                            }
                            var o = e.touches && e.touches.length === 1 ? e.touches[0] : e,
                                c = new U(o.clientX, o.clientY)._subtract(this._startPoint);
                            !c.x && !c.y || Math.abs(c.x) + Math.abs(c.y) < this.options.clickTolerance || (c.x /= this._parentScale.x, c.y /= this._parentScale.y, Ee(e), this._moved || (this.fire("dragstart"), this._moved = !0, pt(document.body, "leaflet-dragging"), this._lastTarget = e.target || e.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), pt(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(c), this._moving = !0, this._lastEvent = e, this._updatePosition())
                        }
                    },
                    _updatePosition: function() {
                        var e = {
                            originalEvent: this._lastEvent
                        };
                        this.fire("predrag", e), le(this._element, this._newPos), this.fire("drag", e)
                    },
                    _onUp: function() {
                        this._enabled && this.finishDrag()
                    },
                    finishDrag: function(e) {
                        ie(document.body, "leaflet-dragging"), this._lastTarget && (ie(this._lastTarget, "leaflet-drag-target"), this._lastTarget = null), Vt(document, "mousemove touchmove", this._onMove, this), Vt(document, "mouseup touchend touchcancel", this._onUp, this), Rl(), Ns();
                        var o = this._moved && this._moving;
                        this._moving = !1, Vi._dragging = !1, o && this.fire("dragend", {
                            noInertia: e,
                            distance: this._newPos.distanceTo(this._startPos)
                        })
                    }
                });

            function Uh(e, o, c) {
                var d, _ = [1, 4, 2, 8],
                    b, k, I, B, W, q, at, vt;
                for (b = 0, q = e.length; b < q; b++) e[b]._code = mr(e[b], o);
                for (I = 0; I < 4; I++) {
                    for (at = _[I], d = [], b = 0, q = e.length, k = q - 1; b < q; k = b++) B = e[b], W = e[k], B._code & at ? W._code & at || (vt = Xo(W, B, at, o, c), vt._code = mr(vt, o), d.push(vt)) : (W._code & at && (vt = Xo(W, B, at, o, c), vt._code = mr(vt, o), d.push(vt)), d.push(B));
                    e = d
                }
                return e
            }

            function Hh(e, o) {
                var c, d, _, b, k, I, B, W, q;
                if (!e || e.length === 0) throw new Error("latlngs not passed");
                On(e) || (console.warn("latlngs are not flat! Only the first ring will be used"), e = e[0]);
                var at = ot([0, 0]),
                    vt = ht(e),
                    We = vt.getNorthWest().distanceTo(vt.getSouthWest()) * vt.getNorthEast().distanceTo(vt.getNorthWest());
                We < 1700 && (at = Wl(e));
                var Se = e.length,
                    In = [];
                for (c = 0; c < Se; c++) {
                    var on = ot(e[c]);
                    In.push(o.project(ot([on.lat - at.lat, on.lng - at.lng])))
                }
                for (I = B = W = 0, c = 0, d = Se - 1; c < Se; d = c++) _ = In[c], b = In[d], k = _.y * b.x - b.y * _.x, B += (_.x + b.x) * k, W += (_.y + b.y) * k, I += k * 3;
                I === 0 ? q = In[0] : q = [B / I, W / I];
                var Kr = o.unproject(E(q));
                return ot([Kr.lat + at.lat, Kr.lng + at.lng])
            }

            function Wl(e) {
                for (var o = 0, c = 0, d = 0, _ = 0; _ < e.length; _++) {
                    var b = ot(e[_]);
                    o += b.lat, c += b.lng, d++
                }
                return ot([o / d, c / d])
            }
            var Dv = {
                __proto__: null,
                clipPolygon: Uh,
                polygonCenter: Hh,
                centroid: Wl
            };

            function Gh(e, o) {
                if (!o || !e.length) return e.slice();
                var c = o * o;
                return e = Nv(e, c), e = Iv(e, c), e
            }

            function $h(e, o, c) {
                return Math.sqrt(Vs(e, o, c, !0))
            }

            function Ov(e, o, c) {
                return Vs(e, o, c)
            }

            function Iv(e, o) {
                var c = e.length,
                    d = typeof Uint8Array < "u" ? Uint8Array : Array,
                    _ = new d(c);
                _[0] = _[c - 1] = 1, Ul(e, _, o, 0, c - 1);
                var b, k = [];
                for (b = 0; b < c; b++) _[b] && k.push(e[b]);
                return k
            }

            function Ul(e, o, c, d, _) {
                var b = 0,
                    k, I, B;
                for (I = d + 1; I <= _ - 1; I++) B = Vs(e[I], e[d], e[_], !0), B > b && (k = I, b = B);
                b > c && (o[k] = 1, Ul(e, o, c, d, k), Ul(e, o, c, k, _))
            }

            function Nv(e, o) {
                for (var c = [e[0]], d = 1, _ = 0, b = e.length; d < b; d++) zv(e[d], e[_]) > o && (c.push(e[d]), _ = d);
                return _ < b - 1 && c.push(e[b - 1]), c
            }
            var Yh;

            function qh(e, o, c, d, _) {
                var b = d ? Yh : mr(e, c),
                    k = mr(o, c),
                    I, B, W;
                for (Yh = k;;) {
                    if (!(b | k)) return [e, o];
                    if (b & k) return !1;
                    I = b || k, B = Xo(e, o, I, c, _), W = mr(B, c), I === b ?(e = B, b = W) : (o = B, k = W)
                }
            }

            function Xo(e, o, c, d, _) {
                var b = o.x - e.x,
                    k = o.y - e.y,
                    I = d.min,
                    B = d.max,
                    W, q;
                return c & 8 ?(W = e.x + b * (B.y - e.y) / k, q = B.y) : c & 4 ?(W = e.x + b * (I.y - e.y) / k, q = I.y) : c & 2 ?(W = B.x, q = e.y + k * (B.x - e.x) / b) : c & 1 && (W = I.x, q = e.y + k * (I.x - e.x) / b), new U(W, q, _)
            }

            function mr(e, o) {
                var c = 0;
                return e.x < o.min.x ? c |= 1 : e.x > o.max.x && (c |= 2), e.y < o.min.y ? c |= 4 : e.y > o.max.y && (c |= 8), c
            }

            function zv(e, o) {
                var c = o.x - e.x,
                    d = o.y - e.y;
                return c * c + d * d
            }

            function Vs(e, o, c, d) {
                var _ = o.x,
                    b = o.y,
                    k = c.x - _,
                    I = c.y - b,
                    B = k * k + I * I,
                    W;
                return B > 0 && (W = ((e.x - _) * k + (e.y - b) * I) / B, W > 1 ?(_ = c.x, b = c.y) : W > 0 && (_ += k * W, b += I * W)), k = e.x - _, I = e.y - b, d ? k * k + I * I : new U(_, b)
            }

            function On(e) {
                return !C(e[0]) || typeof e[0][0] != "object" && typeof e[0][0] < "u"
            }

            function Xh(e) {
                return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), On(e)
            }

            function Kh(e, o) {
                var c, d, _, b, k, I, B, W;
                if (!e || e.length === 0) throw new Error("latlngs not passed");
                On(e) || (console.warn("latlngs are not flat! Only the first ring will be used"), e = e[0]);
                var q = ot([0, 0]),
                    at = ht(e),
                    vt = at.getNorthWest().distanceTo(at.getSouthWest()) * at.getNorthEast().distanceTo(at.getNorthWest());
                vt < 1700 && (q = Wl(e));
                var We = e.length,
                    Se = [];
                for (c = 0; c < We; c++) {
                    var In = ot(e[c]);
                    Se.push(o.project(ot([In.lat - q.lat, In.lng - q.lng])))
                }
                for (c = 0, d = 0; c < We - 1; c++) d += Se[c].distanceTo(Se[c + 1]) / 2;
                if (d === 0) W = Se[0];
                else
                    for (c = 0, b = 0; c < We - 1; c++)
                        if (k = Se[c], I = Se[c + 1], _ = k.distanceTo(I), b += _, b > d) {
                            B = (b - d) / _, W = [I.x - B * (I.x - k.x), I.y - B * (I.y - k.y)];
                            break
                        } var on = o.unproject(E(W));
                return ot([on.lat + q.lat, on.lng + q.lng])
            }
            var jv = {
                    __proto__: null,
                    simplify: Gh,
                    pointToSegmentDistance: $h,
                    closestPointOnSegment: Ov,
                    clipSegment: qh,
                    _getEdgeIntersection: Xo,
                    _getBitCode: mr,
                    _sqClosestPointOnSegment: Vs,
                    isFlat: On,
                    _flat: Xh,
                    polylineCenter: Kh
                },
                Hl = {
                    project: function(e) {
                        return new U(e.lng, e.lat)
                    },
                    unproject: function(e) {
                        return new lt(e.y, e.x)
                    },
                    bounds: new tt([-180, -90], [180, 90])
                },
                Gl = {
                    R: 6378137,
                    R_MINOR: 6356752314245179e-9,
                    bounds: new tt([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]),
                    project: function(e) {
                        var o = Math.PI / 180,
                            c = this.R,
                            d = e.lat * o,
                            _ = this.R_MINOR / c,
                            b = Math.sqrt(1 - _ * _),
                            k = b * Math.sin(d),
                            I = Math.tan(Math.PI / 4 - d / 2) / Math.pow((1 - k) / (1 + k), b / 2);
                        return d = -c * Math.log(Math.max(I, 1e-10)), new U(e.lng * o * c, d)
                    },
                    unproject: function(e) {
                        for (var o = 180 / Math.PI, c = this.R, d = this.R_MINOR / c, _ = Math.sqrt(1 - d * d), b = Math.exp(-e.y / c), k = Math.PI / 2 - 2 * Math.atan(b), I = 0, B = .1, W; I < 15 && Math.abs(B) > 1e-7; I++) W = _ * Math.sin(k), W = Math.pow((1 - W) / (1 + W), _ / 2), B = Math.PI / 2 - 2 * Math.atan(b * W) - k, k += B;
                        return new lt(k * o, e.x * o / c)
                    }
                },
                Bv = {
                    __proto__: null,
                    LonLat: Hl,
                    Mercator: Gl,
                    SphericalMercator: Mn
                },
                Vv = s({}, Wt, {
                    code: "EPSG:3395",
                    projection: Gl,
                    transformation: (function() {
                        var e = .5 / (Math.PI * Gl.R);
                        return ee(e, .5, -e, .5)
                    })()
                }),
                Jh = s({}, Wt, {
                    code: "EPSG:4326",
                    projection: Hl,
                    transformation: ee(1 / 180, 1, -1 / 180, .5)
                }),
                Fv = s({}, kt, {
                    projection: Hl,
                    transformation: ee(1, 0, -1, 0),
                    scale: function(e) {
                        return Math.pow(2, e)
                    },
                    zoom: function(e) {
                        return Math.log(e) / Math.LN2
                    },
                    distance: function(e, o) {
                        var c = o.lng - e.lng,
                            d = o.lat - e.lat;
                        return Math.sqrt(c * c + d * d)
                    },
                    infinite: !0
                });
            kt.Earth = Wt, kt.EPSG3395 = Vv, kt.EPSG3857 = wt, kt.EPSG900913 = $t, kt.EPSG4326 = Jh, kt.Simple = Fv;
            var qn = Q.extend({
                options: {
                    pane: "overlayPane",
                    attribution: null,
                    bubblingMouseEvents: !0
                },
                addTo: function(e) {
                    return e.addLayer(this), this
                },
                remove: function() {
                    return this.removeFrom(this._map || this._mapToAdd)
                },
                removeFrom: function(e) {
                    return e && e.removeLayer(this), this
                },
                getPane: function(e) {
                    return this._map.getPane(e ? this.options[e] || e : this.options.pane)
                },
                addInteractiveTarget: function(e) {
                    return this._map._targets[h(e)] = this, this
                },
                removeInteractiveTarget: function(e) {
                    return delete this._map._targets[h(e)], this
                },
                getAttribution: function() {
                    return this.options.attribution
                },
                _layerAdd: function(e) {
                    var o = e.target;
                    if (o.hasLayer(this)) {
                        if (this._map = o, this._zoomAnimated = o._zoomAnimated, this.getEvents) {
                            var c = this.getEvents();
                            o.on(c, this), this.once("remove", function() {
                                o.off(c, this)
                            }, this)
                        }
                        this.onAdd(o), this.fire("add"), o.fire("layeradd", {
                            layer: this
                        })
                    }
                }
            });
            Pt.include({
                addLayer: function(e) {
                    if (!e._layerAdd) throw new Error("The provided object is not a Layer.");
                    var o = h(e);
                    return this._layers[o] ? this : (this._layers[o] = e, e._mapToAdd = this, e.beforeAdd && e.beforeAdd(this), this.whenReady(e._layerAdd, e), this)
                },
                removeLayer: function(e) {
                    var o = h(e);
                    return this._layers[o] ?(this._loaded && e.onRemove(this), delete this._layers[o], this._loaded && (this.fire("layerremove", {
                        layer: e
                    }), e.fire("remove")), e._map = e._mapToAdd = null, this) : this
                },
                hasLayer: function(e) {
                    return h(e) in this._layers
                },
                eachLayer: function(e, o) {
                    for (var c in this._layers) e.call(o, this._layers[c]);
                    return this
                },
                _addLayers: function(e) {
                    e = e ? C(e) ? e : [e] : [];
                    for (var o = 0, c = e.length; o < c; o++) this.addLayer(e[o])
                },
                _addZoomLimit: function(e) {
                    (!isNaN(e.options.maxZoom) || !isNaN(e.options.minZoom)) && (this._zoomBoundLayers[h(e)] = e, this._updateZoomLevels())
                },
                _removeZoomLimit: function(e) {
                    var o = h(e);
                    this._zoomBoundLayers[o] && (delete this._zoomBoundLayers[o], this._updateZoomLevels())
                },
                _updateZoomLevels: function() {
                    var e = 1 / 0,
                        o = -1 / 0,
                        c = this._getZoomSpan();
                    for (var d in this._zoomBoundLayers) {
                        var _ = this._zoomBoundLayers[d].options;
                        e = _.minZoom === void 0 ? e : Math.min(e, _.minZoom), o = _.maxZoom === void 0 ? o : Math.max(o, _.maxZoom)
                    }
                    this._layersMaxZoom = o === -1 / 0 ? void 0 : o, this._layersMinZoom = e === 1 / 0 ? void 0 : e, c !== this._getZoomSpan() && this.fire("zoomlevelschange"), this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom)
                }
            });
            var Gr = qn.extend({
                    initialize: function(e, o) {
                        y(this, o), this._layers = {};
                        var c, d;
                        if (e)
                            for (c = 0, d = e.length; c < d; c++) this.addLayer(e[c])
                    },
                    addLayer: function(e) {
                        var o = this.getLayerId(e);
                        return this._layers[o] = e, this._map && this._map.addLayer(e), this
                    },
                    removeLayer: function(e) {
                        var o = e in this._layers ? e : this.getLayerId(e);
                        return this._map && this._layers[o] && this._map.removeLayer(this._layers[o]), delete this._layers[o], this
                    },
                    hasLayer: function(e) {
                        var o = typeof e == "number" ? e : this.getLayerId(e);
                        return o in this._layers
                    },
                    clearLayers: function() {
                        return this.eachLayer(this.removeLayer, this)
                    },
                    invoke: function(e) {
                        var o = Array.prototype.slice.call(arguments, 1),
                            c, d;
                        for (c in this._layers) d = this._layers[c], d[e] && d[e].apply(d, o);
                        return this
                    },
                    onAdd: function(e) {
                        this.eachLayer(e.addLayer, e)
                    },
                    onRemove: function(e) {
                        this.eachLayer(e.removeLayer, e)
                    },
                    eachLayer: function(e, o) {
                        for (var c in this._layers) e.call(o, this._layers[c]);
                        return this
                    },
                    getLayer: function(e) {
                        return this._layers[e]
                    },
                    getLayers: function() {
                        var e = [];
                        return this.eachLayer(e.push, e), e
                    },
                    setZIndex: function(e) {
                        return this.invoke("setZIndex", e)
                    },
                    getLayerId: function(e) {
                        return h(e)
                    }
                }),
                Zv = function(e, o) {
                    return new Gr(e, o)
                },
                Ti = Gr.extend({
                    addLayer: function(e) {
                        return this.hasLayer(e) ? this : (e.addEventParent(this), Gr.prototype.addLayer.call(this, e), this.fire("layeradd", {
                            layer: e
                        }))
                    },
                    removeLayer: function(e) {
                        return this.hasLayer(e) ?(e in this._layers && (e = this._layers[e]), e.removeEventParent(this), Gr.prototype.removeLayer.call(this, e), this.fire("layerremove", {
                            layer: e
                        })) : this
                    },
                    setStyle: function(e) {
                        return this.invoke("setStyle", e)
                    },
                    bringToFront: function() {
                        return this.invoke("bringToFront")
                    },
                    bringToBack: function() {
                        return this.invoke("bringToBack")
                    },
                    getBounds: function() {
                        var e = new zt;
                        for (var o in this._layers) {
                            var c = this._layers[o];
                            e.extend(c.getBounds ? c.getBounds() : c.getLatLng())
                        }
                        return e
                    }
                }),
                Wv = function(e, o) {
                    return new Ti(e, o)
                },
                $r = Y.extend({
                    options: {
                        popupAnchor: [0, 0],
                        tooltipAnchor: [0, 0],
                        crossOrigin: !1
                    },
                    initialize: function(e) {
                        y(this, e)
                    },
                    createIcon: function(e) {
                        return this._createIcon("icon", e)
                    },
                    createShadow: function(e) {
                        return this._createIcon("shadow", e)
                    },
                    _createIcon: function(e, o) {
                        var c = this._getIconUrl(e);
                        if (!c) {
                            if (e === "icon") throw new Error("iconUrl not set in Icon options (see the docs).");
                            return null
                        }
                        var d = this._createImg(c, o && o.tagName === "IMG" ? o : null);
                        return this._setIconStyles(d, e), (this.options.crossOrigin || this.options.crossOrigin === "") && (d.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), d
                    },
                    _setIconStyles: function(e, o) {
                        var c = this.options,
                            d = c[o + "Size"];
                        typeof d == "number" && (d = [d, d]);
                        var _ = E(d),
                            b = E(o === "shadow" && c.shadowAnchor || c.iconAnchor || _ && _.divideBy(2, !0));
                        e.className = "leaflet-marker-" + o + " " + (c.className || ""), b && (e.style.marginLeft = -b.x + "px", e.style.marginTop = -b.y + "px"), _ && (e.style.width = _.x + "px", e.style.height = _.y + "px")
                    },
                    _createImg: function(e, o) {
                        return o = o || document.createElement("img"), o.src = e, o
                    },
                    _getIconUrl: function(e) {
                        return $.retina && this.options[e + "RetinaUrl"] || this.options[e + "Url"]
                    }
                });

            function Uv(e) {
                return new $r(e)
            }
            var Fs = $r.extend({
                    options: {
                        iconUrl: "marker-icon.png",
                        iconRetinaUrl: "marker-icon-2x.png",
                        shadowUrl: "marker-shadow.png",
                        iconSize: [25, 41],
                        iconAnchor: [12, 41],
                        popupAnchor: [1, -34],
                        tooltipAnchor: [16, -28],
                        shadowSize: [41, 41]
                    },
                    _getIconUrl: function(e) {
                        return typeof Fs.imagePath != "string" && (Fs.imagePath = this._detectIconPath()), (this.options.imagePath || Fs.imagePath) + $r.prototype._getIconUrl.call(this, e)
                    },
                    _stripUrl: function(e) {
                        var o = function(c, d, _) {
                            var b = d.exec(c);
                            return b && b[_]
                        };
                        return e = o(e, /^url\((['"])?(.+)\1\)$/, 2), e && o(e, /^(.*)marker-icon\.png$/, 1)
                    },
                    _detectIconPath: function() {
                        var e = Mt("div", "leaflet-default-icon-path", document.body),
                            o = sn(e, "background-image") || sn(e, "backgroundImage");
                        if (document.body.removeChild(e), o = this._stripUrl(o), o) return o;
                        var c = document.querySelector('link[href$="leaflet.css"]');
                        return c ? c.href.substring(0, c.href.length - 11 - 1) : ""
                    }
                }),
                Qh = ii.extend({
                    initialize: function(e) {
                        this._marker = e
                    },
                    addHooks: function() {
                        var e = this._marker._icon;
                        this._draggable || (this._draggable = new Vi(e, e, !0)), this._draggable.on({
                            dragstart: this._onDragStart,
                            predrag: this._onPreDrag,
                            drag: this._onDrag,
                            dragend: this._onDragEnd
                        }, this).enable(), pt(e, "leaflet-marker-draggable")
                    },
                    removeHooks: function() {
                        this._draggable.off({
                            dragstart: this._onDragStart,
                            predrag: this._onPreDrag,
                            drag: this._onDrag,
                            dragend: this._onDragEnd
                        }, this).disable(), this._marker._icon && ie(this._marker._icon, "leaflet-marker-draggable")
                    },
                    moved: function() {
                        return this._draggable && this._draggable._moved
                    },
                    _adjustPan: function(e) {
                        var o = this._marker,
                            c = o._map,
                            d = this._marker.options.autoPanSpeed,
                            _ = this._marker.options.autoPanPadding,
                            b = fr(o._icon),
                            k = c.getPixelBounds(),
                            I = c.getPixelOrigin(),
                            B = Ct(k.min._subtract(I).add(_), k.max._subtract(I).subtract(_));
                        if (!B.contains(b)) {
                            var W = E((Math.max(B.max.x, b.x) - B.max.x) / (k.max.x - B.max.x) - (Math.min(B.min.x, b.x) - B.min.x) / (k.min.x - B.min.x), (Math.max(B.max.y, b.y) - B.max.y) / (k.max.y - B.max.y) - (Math.min(B.min.y, b.y) - B.min.y) / (k.min.y - B.min.y)).multiplyBy(d);
                            c.panBy(W, {
                                animate: !1
                            }), this._draggable._newPos._add(W), this._draggable._startPos._add(W), le(o._icon, this._draggable._newPos), this._onDrag(e), this._panRequest = Z(this._adjustPan.bind(this, e))
                        }
                    },
                    _onDragStart: function() {
                        this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart")
                    },
                    _onPreDrag: function(e) {
                        this._marker.options.autoPan && (F(this._panRequest), this._panRequest = Z(this._adjustPan.bind(this, e)))
                    },
                    _onDrag: function(e) {
                        var o = this._marker,
                            c = o._shadow,
                            d = fr(o._icon),
                            _ = o._map.layerPointToLatLng(d);
                        c && le(c, d), o._latlng = _, e.latlng = _, e.oldLatLng = this._oldLatLng, o.fire("move", e).fire("drag", e)
                    },
                    _onDragEnd: function(e) {
                        F(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", e)
                    }
                }),
                Ko = qn.extend({
                    options: {
                        icon: new Fs,
                        interactive: !0,
                        keyboard: !0,
                        title: "",
                        alt: "Marker",
                        zIndexOffset: 0,
                        opacity: 1,
                        riseOnHover: !1,
                        riseOffset: 250,
                        pane: "markerPane",
                        shadowPane: "shadowPane",
                        bubblingMouseEvents: !1,
                        autoPanOnFocus: !0,
                        draggable: !1,
                        autoPan: !1,
                        autoPanPadding: [50, 50],
                        autoPanSpeed: 10
                    },
                    initialize: function(e, o) {
                        y(this, o), this._latlng = ot(e)
                    },
                    onAdd: function(e) {
                        this._zoomAnimated = this._zoomAnimated && e.options.markerZoomAnimation, this._zoomAnimated && e.on("zoomanim", this._animateZoom, this), this._initIcon(), this.update()
                    },
                    onRemove: function(e) {
                        this.dragging && this.dragging.enabled() && (this.options.draggable = !0, this.dragging.removeHooks()), delete this.dragging, this._zoomAnimated && e.off("zoomanim", this._animateZoom, this), this._removeIcon(), this._removeShadow()
                    },
                    getEvents: function() {
                        return {
                            zoom: this.update,
                            viewreset: this.update
                        }
                    },
                    getLatLng: function() {
                        return this._latlng
                    },
                    setLatLng: function(e) {
                        var o = this._latlng;
                        return this._latlng = ot(e), this.update(), this.fire("move", {
                            oldLatLng: o,
                            latlng: this._latlng
                        })
                    },
                    setZIndexOffset: function(e) {
                        return this.options.zIndexOffset = e, this.update()
                    },
                    getIcon: function() {
                        return this.options.icon
                    },
                    setIcon: function(e) {
                        return this.options.icon = e, this._map && (this._initIcon(), this.update()), this._popup && this.bindPopup(this._popup, this._popup.options), this
                    },
                    getElement: function() {
                        return this._icon
                    },
                    update: function() {
                        if (this._icon && this._map) {
                            var e = this._map.latLngToLayerPoint(this._latlng).round();
                            this._setPos(e)
                        }
                        return this
                    },
                    _initIcon: function() {
                        var e = this.options,
                            o = "leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide"),
                            c = e.icon.createIcon(this._icon),
                            d = !1;
                        c !== this._icon && (this._icon && this._removeIcon(), d = !0, e.title && (c.title = e.title), c.tagName === "IMG" && (c.alt = e.alt || "")), pt(c, o), e.keyboard && (c.tabIndex = "0", c.setAttribute("role", "button")), this._icon = c, e.riseOnHover && this.on({
                            mouseover: this._bringToFront,
                            mouseout: this._resetZIndex
                        }), this.options.autoPanOnFocus && ft(c, "focus", this._panOnFocus, this);
                        var _ = e.icon.createShadow(this._shadow),
                            b = !1;
                        _ !== this._shadow && (this._removeShadow(), b = !0), _ && (pt(_, o), _.alt = ""), this._shadow = _, e.opacity < 1 && this._updateOpacity(), d && this.getPane().appendChild(this._icon), this._initInteraction(), _ && b && this.getPane(e.shadowPane).appendChild(this._shadow)
                    },
                    _removeIcon: function() {
                        this.options.riseOnHover && this.off({
                            mouseover: this._bringToFront,
                            mouseout: this._resetZIndex
                        }), this.options.autoPanOnFocus && Vt(this._icon, "focus", this._panOnFocus, this), Yt(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null
                    },
                    _removeShadow: function() {
                        this._shadow && Yt(this._shadow), this._shadow = null
                    },
                    _setPos: function(e) {
                        this._icon && le(this._icon, e), this._shadow && le(this._shadow, e), this._zIndex = e.y + this.options.zIndexOffset, this._resetZIndex()
                    },
                    _updateZIndex: function(e) {
                        this._icon && (this._icon.style.zIndex = this._zIndex + e)
                    },
                    _animateZoom: function(e) {
                        var o = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center).round();
                        this._setPos(o)
                    },
                    _initInteraction: function() {
                        if (this.options.interactive && (pt(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), Qh)) {
                            var e = this.options.draggable;
                            this.dragging && (e = this.dragging.enabled(), this.dragging.disable()), this.dragging = new Qh(this), e && this.dragging.enable()
                        }
                    },
                    setOpacity: function(e) {
                        return this.options.opacity = e, this._map && this._updateOpacity(), this
                    },
                    _updateOpacity: function() {
                        var e = this.options.opacity;
                        this._icon && Dn(this._icon, e), this._shadow && Dn(this._shadow, e)
                    },
                    _bringToFront: function() {
                        this._updateZIndex(this.options.riseOffset)
                    },
                    _resetZIndex: function() {
                        this._updateZIndex(0)
                    },
                    _panOnFocus: function() {
                        var e = this._map;
                        if (e) {
                            var o = this.options.icon.options,
                                c = o.iconSize ? E(o.iconSize) : E(0, 0),
                                d = o.iconAnchor ? E(o.iconAnchor) : E(0, 0);
                            e.panInside(this._latlng, {
                                paddingTopLeft: d,
                                paddingBottomRight: c.subtract(d)
                            })
                        }
                    },
                    _getPopupAnchor: function() {
                        return this.options.icon.options.popupAnchor
                    },
                    _getTooltipAnchor: function() {
                        return this.options.icon.options.tooltipAnchor
                    }
                });

            function Hv(e, o) {
                return new Ko(e, o)
            }
            var Fi = qn.extend({
                    options: {
                        stroke: !0,
                        color: "#3388ff",
                        weight: 3,
                        opacity: 1,
                        lineCap: "round",
                        lineJoin: "round",
                        dashArray: null,
                        dashOffset: null,
                        fill: !1,
                        fillColor: null,
                        fillOpacity: .2,
                        fillRule: "evenodd",
                        interactive: !0,
                        bubblingMouseEvents: !0
                    },
                    beforeAdd: function(e) {
                        this._renderer = e.getRenderer(this)
                    },
                    onAdd: function() {
                        this._renderer._initPath(this), this._reset(), this._renderer._addPath(this)
                    },
                    onRemove: function() {
                        this._renderer._removePath(this)
                    },
                    redraw: function() {
                        return this._map && this._renderer._updatePath(this), this
                    },
                    setStyle: function(e) {
                        return y(this, e), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && e && Object.prototype.hasOwnProperty.call(e, "weight") && this._updateBounds()), this
                    },
                    bringToFront: function() {
                        return this._renderer && this._renderer._bringToFront(this), this
                    },
                    bringToBack: function() {
                        return this._renderer && this._renderer._bringToBack(this), this
                    },
                    getElement: function() {
                        return this._path
                    },
                    _reset: function() {
                        this._project(), this._update()
                    },
                    _clickTolerance: function() {
                        return (this.options.stroke ? this.options.weight / 2 : 0) + (this._renderer.options.tolerance || 0)
                    }
                }),
                Jo = Fi.extend({
                    options: {
                        fill: !0,
                        radius: 10
                    },
                    initialize: function(e, o) {
                        y(this, o), this._latlng = ot(e), this._radius = this.options.radius
                    },
                    setLatLng: function(e) {
                        var o = this._latlng;
                        return this._latlng = ot(e), this.redraw(), this.fire("move", {
                            oldLatLng: o,
                            latlng: this._latlng
                        })
                    },
                    getLatLng: function() {
                        return this._latlng
                    },
                    setRadius: function(e) {
                        return this.options.radius = this._radius = e, this.redraw()
                    },
                    getRadius: function() {
                        return this._radius
                    },
                    setStyle: function(e) {
                        var o = e && e.radius || this._radius;
                        return Fi.prototype.setStyle.call(this, e), this.setRadius(o), this
                    },
                    _project: function() {
                        this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds()
                    },
                    _updateBounds: function() {
                        var e = this._radius,
                            o = this._radiusY || e,
                            c = this._clickTolerance(),
                            d = [e + c, o + c];
                        this._pxBounds = new tt(this._point.subtract(d), this._point.add(d))
                    },
                    _update: function() {
                        this._map && this._updatePath()
                    },
                    _updatePath: function() {
                        this._renderer._updateCircle(this)
                    },
                    _empty: function() {
                        return this._radius && !this._renderer._bounds.intersects(this._pxBounds)
                    },
                    _containsPoint: function(e) {
                        return e.distanceTo(this._point) <= this._radius + this._clickTolerance()
                    }
                });

            function Gv(e, o) {
                return new Jo(e, o)
            }
            var $l = Jo.extend({
                initialize: function(e, o, c) {
                    if (typeof o == "number" && (o = s({}, c, {
                            radius: o
                        })), y(this, o), this._latlng = ot(e), isNaN(this.options.radius)) throw new Error("Circle radius cannot be NaN");
                    this._mRadius = this.options.radius
                },
                setRadius: function(e) {
                    return this._mRadius = e, this.redraw()
                },
                getRadius: function() {
                    return this._mRadius
                },
                getBounds: function() {
                    var e = [this._radius, this._radiusY || this._radius];
                    return new zt(this._map.layerPointToLatLng(this._point.subtract(e)), this._map.layerPointToLatLng(this._point.add(e)))
                },
                setStyle: Fi.prototype.setStyle,
                _project: function() {
                    var e = this._latlng.lng,
                        o = this._latlng.lat,
                        c = this._map,
                        d = c.options.crs;
                    if (d.distance === Wt.distance) {
                        var _ = Math.PI / 180,
                            b = this._mRadius / Wt.R / _,
                            k = c.project([o + b, e]),
                            I = c.project([o - b, e]),
                            B = k.add(I).divideBy(2),
                            W = c.unproject(B).lat,
                            q = Math.acos((Math.cos(b * _) - Math.sin(o * _) * Math.sin(W * _)) / (Math.cos(o * _) * Math.cos(W * _))) / _;
                        (isNaN(q) || q === 0) && (q = b / Math.cos(Math.PI / 180 * o)), this._point = B.subtract(c.getPixelOrigin()), this._radius = isNaN(q) ? 0 : B.x - c.project([W, e - q]).x, this._radiusY = B.y - k.y
                    } else {
                        var at = d.unproject(d.project(this._latlng).subtract([this._mRadius, 0]));
                        this._point = c.latLngToLayerPoint(this._latlng), this._radius = this._point.x - c.latLngToLayerPoint(at).x
                    }
                    this._updateBounds()
                }
            });

            function $v(e, o, c) {
                return new $l(e, o, c)
            }
            var Pi = Fi.extend({
                options: {
                    smoothFactor: 1,
                    noClip: !1
                },
                initialize: function(e, o) {
                    y(this, o), this._setLatLngs(e)
                },
                getLatLngs: function() {
                    return this._latlngs
                },
                setLatLngs: function(e) {
                    return this._setLatLngs(e), this.redraw()
                },
                isEmpty: function() {
                    return !this._latlngs.length
                },
                closestLayerPoint: function(e) {
                    for (var o = 1 / 0, c = null, d = Vs, _, b, k = 0, I = this._parts.length; k < I; k++)
                        for (var B = this._parts[k], W = 1, q = B.length; W < q; W++) {
                            _ = B[W - 1], b = B[W];
                            var at = d(e, _, b, !0);
                            at < o && (o = at, c = d(e, _, b))
                        }
                    return c && (c.distance = Math.sqrt(o)), c
                },
                getCenter: function() {
                    if (!this._map) throw new Error("Must add layer to map before using getCenter()");
                    return Kh(this._defaultShape(), this._map.options.crs)
                },
                getBounds: function() {
                    return this._bounds
                },
                addLatLng: function(e, o) {
                    return o = o || this._defaultShape(), e = ot(e), o.push(e), this._bounds.extend(e), this.redraw()
                },
                _setLatLngs: function(e) {
                    this._bounds = new zt, this._latlngs = this._convertLatLngs(e)
                },
                _defaultShape: function() {
                    return On(this._latlngs) ? this._latlngs : this._latlngs[0]
                },
                _convertLatLngs: function(e) {
                    for (var o = [], c = On(e), d = 0, _ = e.length; d < _; d++) c ?(o[d] = ot(e[d]), this._bounds.extend(o[d])) : o[d] = this._convertLatLngs(e[d]);
                    return o
                },
                _project: function() {
                    var e = new tt;
                    this._rings = [], this._projectLatlngs(this._latlngs, this._rings, e), this._bounds.isValid() && e.isValid() && (this._rawPxBounds = e, this._updateBounds())
                },
                _updateBounds: function() {
                    var e = this._clickTolerance(),
                        o = new U(e, e);
                    this._rawPxBounds && (this._pxBounds = new tt([this._rawPxBounds.min.subtract(o), this._rawPxBounds.max.add(o)]))
                },
                _projectLatlngs: function(e, o, c) {
                    var d = e[0] instanceof lt,
                        _ = e.length,
                        b, k;
                    if (d) {
                        for (k = [], b = 0; b < _; b++) k[b] = this._map.latLngToLayerPoint(e[b]), c.extend(k[b]);
                        o.push(k)
                    } else
                        for (b = 0; b < _; b++) this._projectLatlngs(e[b], o, c)
                },
                _clipPoints: function() {
                    var e = this._renderer._bounds;
                    if (this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(e))) {
                        if (this.options.noClip) {
                            this._parts = this._rings;
                            return
                        }
                        var o = this._parts,
                            c, d, _, b, k, I, B;
                        for (c = 0, _ = 0, b = this._rings.length; c < b; c++)
                            for (B = this._rings[c], d = 0, k = B.length; d < k - 1; d++) I = qh(B[d], B[d + 1], e, d, !0), I && (o[_] = o[_] || [], o[_].push(I[0]), (I[1] !== B[d + 1] || d === k - 2) && (o[_].push(I[1]), _++))
                    }
                },
                _simplifyPoints: function() {
                    for (var e = this._parts, o = this.options.smoothFactor, c = 0, d = e.length; c < d; c++) e[c] = Gh(e[c], o)
                },
                _update: function() {
                    this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath())
                },
                _updatePath: function() {
                    this._renderer._updatePoly(this)
                },
                _containsPoint: function(e, o) {
                    var c, d, _, b, k, I, B = this._clickTolerance();
                    if (!this._pxBounds || !this._pxBounds.contains(e)) return !1;
                    for (c = 0, b = this._parts.length; c < b; c++)
                        for (I = this._parts[c], d = 0, k = I.length, _ = k - 1; d < k; _ = d++)
                            if (!(!o && d === 0) && $h(e, I[_], I[d]) <= B) return !0;
                    return !1
                }
            });

            function Yv(e, o) {
                return new Pi(e, o)
            }
            Pi._flat = Xh;
            var Yr = Pi.extend({
                options: {
                    fill: !0
                },
                isEmpty: function() {
                    return !this._latlngs.length || !this._latlngs[0].length
                },
                getCenter: function() {
                    if (!this._map) throw new Error("Must add layer to map before using getCenter()");
                    return Hh(this._defaultShape(), this._map.options.crs)
                },
                _convertLatLngs: function(e) {
                    var o = Pi.prototype._convertLatLngs.call(this, e),
                        c = o.length;
                    return c >= 2 && o[0] instanceof lt && o[0].equals(o[c - 1]) && o.pop(), o
                },
                _setLatLngs: function(e) {
                    Pi.prototype._setLatLngs.call(this, e), On(this._latlngs) && (this._latlngs = [this._latlngs])
                },
                _defaultShape: function() {
                    return On(this._latlngs[0]) ? this._latlngs[0] : this._latlngs[0][0]
                },
                _clipPoints: function() {
                    var e = this._renderer._bounds,
                        o = this.options.weight,
                        c = new U(o, o);
                    if (e = new tt(e.min.subtract(c), e.max.add(c)), this._parts = [], !(!this._pxBounds || !this._pxBounds.intersects(e))) {
                        if (this.options.noClip) {
                            this._parts = this._rings;
                            return
                        }
                        for (var d = 0, _ = this._rings.length, b; d < _; d++) b = Uh(this._rings[d], e, !0), b.length && this._parts.push(b)
                    }
                },
                _updatePath: function() {
                    this._renderer._updatePoly(this, !0)
                },
                _containsPoint: function(e) {
                    var o = !1,
                        c, d, _, b, k, I, B, W;
                    if (!this._pxBounds || !this._pxBounds.contains(e)) return !1;
                    for (b = 0, B = this._parts.length; b < B; b++)
                        for (c = this._parts[b], k = 0, W = c.length, I = W - 1; k < W; I = k++) d = c[k], _ = c[I], d.y > e.y != _.y > e.y && e.x < (_.x - d.x) * (e.y - d.y) / (_.y - d.y) + d.x && (o = !o);
                    return o || Pi.prototype._containsPoint.call(this, e, !0)
                }
            });

            function qv(e, o) {
                return new Yr(e, o)
            }
            var Si = Ti.extend({
                initialize: function(e, o) {
                    y(this, o), this._layers = {}, e && this.addData(e)
                },
                addData: function(e) {
                    var o = C(e) ? e : e.features,
                        c, d, _;
                    if (o) {
                        for (c = 0, d = o.length; c < d; c++) _ = o[c], (_.geometries || _.geometry || _.features || _.coordinates) && this.addData(_);
                        return this
                    }
                    var b = this.options;
                    if (b.filter && !b.filter(e)) return this;
                    var k = Qo(e, b);
                    return k ?(k.feature = na(e), k.defaultOptions = k.options, this.resetStyle(k), b.onEachFeature && b.onEachFeature(e, k), this.addLayer(k)) : this
                },
                resetStyle: function(e) {
                    return e === void 0 ? this.eachLayer(this.resetStyle, this) : (e.options = s({}, e.defaultOptions), this._setLayerStyle(e, this.options.style), this)
                },
                setStyle: function(e) {
                    return this.eachLayer(function(o) {
                        this._setLayerStyle(o, e)
                    }, this)
                },
                _setLayerStyle: function(e, o) {
                    e.setStyle && (typeof o == "function" && (o = o(e.feature)), e.setStyle(o))
                }
            });

            function Qo(e, o) {
                var c = e.type === "Feature" ? e.geometry : e,
                    d = c ? c.coordinates : null,
                    _ = [],
                    b = o && o.pointToLayer,
                    k = o && o.coordsToLatLng || Yl,
                    I, B, W, q;
                if (!d && !c) return null;
                switch (c.type) {
                    case "Point":
                        return I = k(d), tf(b, e, I, o);
                    case "MultiPoint":
                        for (W = 0, q = d.length; W < q; W++) I = k(d[W]), _.push(tf(b, e, I, o));
                        return new Ti(_);
                    case "LineString":
                    case "MultiLineString":
                        return B = ta(d, c.type === "LineString" ? 0 : 1, k), new Pi(B, o);
                    case "Polygon":
                    case "MultiPolygon":
                        return B = ta(d, c.type === "Polygon" ? 1 : 2, k), new Yr(B, o);
                    case "GeometryCollection":
                        for (W = 0, q = c.geometries.length; W < q; W++) {
                            var at = Qo({
                                geometry: c.geometries[W],
                                type: "Feature",
                                properties: e.properties
                            }, o);
                            at && _.push(at)
                        }
                        return new Ti(_);
                    case "FeatureCollection":
                        for (W = 0, q = c.features.length; W < q; W++) {
                            var vt = Qo(c.features[W], o);
                            vt && _.push(vt)
                        }
                        return new Ti(_);
                    default:
                        throw new Error("Invalid GeoJSON object.")
                }
            }

            function tf(e, o, c, d) {
                return e ? e(o, c) : new Ko(c, d && d.markersInheritOptions && d)
            }

            function Yl(e) {
                return new lt(e[1], e[0], e[2])
            }

            function ta(e, o, c) {
                for (var d = [], _ = 0, b = e.length, k; _ < b; _++) k = o ? ta(e[_], o - 1, c) : (c || Yl)(e[_]), d.push(k);
                return d
            }

            function ql(e, o) {
                return e = ot(e), e.alt !== void 0 ?[g(e.lng, o), g(e.lat, o), g(e.alt, o)] : [g(e.lng, o), g(e.lat, o)]
            }

            function ea(e, o, c, d) {
                for (var _ = [], b = 0, k = e.length; b < k; b++) _.push(o ? ea(e[b], On(e[b]) ? 0 : o - 1, c, d) : ql(e[b], d));
                return !o && c && _.length > 0 && _.push(_[0].slice()), _
            }

            function qr(e, o) {
                return e.feature ? s({}, e.feature, {
                    geometry: o
                }) : na(o)
            }

            function na(e) {
                return e.type === "Feature" || e.type === "FeatureCollection" ? e : {
                    type: "Feature",
                    properties: {},
                    geometry: e
                }
            }
            var Xl = {
                toGeoJSON: function(e) {
                    return qr(this, {
                        type: "Point",
                        coordinates: ql(this.getLatLng(), e)
                    })
                }
            };
            Ko.include(Xl), $l.include(Xl), Jo.include(Xl), Pi.include({
                toGeoJSON: function(e) {
                    var o = !On(this._latlngs),
                        c = ea(this._latlngs, o ? 1 : 0, !1, e);
                    return qr(this, {
                        type: (o ? "Multi" : "") + "LineString",
                        coordinates: c
                    })
                }
            }), Yr.include({
                toGeoJSON: function(e) {
                    var o = !On(this._latlngs),
                        c = o && !On(this._latlngs[0]),
                        d = ea(this._latlngs, c ? 2 : o ? 1 : 0, !0, e);
                    return o || (d = [d]), qr(this, {
                        type: (c ? "Multi" : "") + "Polygon",
                        coordinates: d
                    })
                }
            }), Gr.include({
                toMultiPoint: function(e) {
                    var o = [];
                    return this.eachLayer(function(c) {
                        o.push(c.toGeoJSON(e).geometry.coordinates)
                    }), qr(this, {
                        type: "MultiPoint",
                        coordinates: o
                    })
                },
                toGeoJSON: function(e) {
                    var o = this.feature && this.feature.geometry && this.feature.geometry.type;
                    if (o === "MultiPoint") return this.toMultiPoint(e);
                    var c = o === "GeometryCollection",
                        d = [];
                    return this.eachLayer(function(_) {
                        if (_.toGeoJSON) {
                            var b = _.toGeoJSON(e);
                            if (c) d.push(b.geometry);
                            else {
                                var k = na(b);
                                k.type === "FeatureCollection" ? d.push.apply(d, k.features) : d.push(k)
                            }
                        }
                    }), c ? qr(this, {
                        geometries: d,
                        type: "GeometryCollection"
                    }) : {
                        type: "FeatureCollection",
                        features: d
                    }
                }
            });

            function ef(e, o) {
                return new Si(e, o)
            }
            var Xv = ef,
                ia = qn.extend({
                    options: {
                        opacity: 1,
                        alt: "",
                        interactive: !1,
                        crossOrigin: !1,
                        errorOverlayUrl: "",
                        zIndex: 1,
                        className: ""
                    },
                    initialize: function(e, o, c) {
                        this._url = e, this._bounds = ht(o), y(this, c)
                    },
                    onAdd: function() {
                        this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (pt(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset()
                    },
                    onRemove: function() {
                        Yt(this._image), this.options.interactive && this.removeInteractiveTarget(this._image)
                    },
                    setOpacity: function(e) {
                        return this.options.opacity = e, this._image && this._updateOpacity(), this
                    },
                    setStyle: function(e) {
                        return e.opacity && this.setOpacity(e.opacity), this
                    },
                    bringToFront: function() {
                        return this._map && Ur(this._image), this
                    },
                    bringToBack: function() {
                        return this._map && Hr(this._image), this
                    },
                    setUrl: function(e) {
                        return this._url = e, this._image && (this._image.src = e), this
                    },
                    setBounds: function(e) {
                        return this._bounds = ht(e), this._map && this._reset(), this
                    },
                    getEvents: function() {
                        var e = {
                            zoom: this._reset,
                            viewreset: this._reset
                        };
                        return this._zoomAnimated && (e.zoomanim = this._animateZoom), e
                    },
                    setZIndex: function(e) {
                        return this.options.zIndex = e, this._updateZIndex(), this
                    },
                    getBounds: function() {
                        return this._bounds
                    },
                    getElement: function() {
                        return this._image
                    },
                    _initImage: function() {
                        var e = this._url.tagName === "IMG",
                            o = this._image = e ? this._url : Mt("img");
                        if (pt(o, "leaflet-image-layer"), this._zoomAnimated && pt(o, "leaflet-zoom-animated"), this.options.className && pt(o, this.options.className), o.onselectstart = m, o.onmousemove = m, o.onload = l(this.fire, this, "load"), o.onerror = l(this._overlayOnError, this, "error"), (this.options.crossOrigin || this.options.crossOrigin === "") && (o.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), e) {
                            this._url = o.src;
                            return
                        }
                        o.src = this._url, o.alt = this.options.alt
                    },
                    _animateZoom: function(e) {
                        var o = this._map.getZoomScale(e.zoom),
                            c = this._map._latLngBoundsToNewLayerBounds(this._bounds, e.zoom, e.center).min;
                        hr(this._image, c, o)
                    },
                    _reset: function() {
                        var e = this._image,
                            o = new tt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()), this._map.latLngToLayerPoint(this._bounds.getSouthEast())),
                            c = o.getSize();
                        le(e, o.min), e.style.width = c.x + "px", e.style.height = c.y + "px"
                    },
                    _updateOpacity: function() {
                        Dn(this._image, this.options.opacity)
                    },
                    _updateZIndex: function() {
                        this._image && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._image.style.zIndex = this.options.zIndex)
                    },
                    _overlayOnError: function() {
                        this.fire("error");
                        var e = this.options.errorOverlayUrl;
                        e && this._url !== e && (this._url = e, this._image.src = e)
                    },
                    getCenter: function() {
                        return this._bounds.getCenter()
                    }
                }),
                Kv = function(e, o, c) {
                    return new ia(e, o, c)
                },
                nf = ia.extend({
                    options: {
                        autoplay: !0,
                        loop: !0,
                        keepAspectRatio: !0,
                        muted: !1,
                        playsInline: !0
                    },
                    _initImage: function() {
                        var e = this._url.tagName === "VIDEO",
                            o = this._image = e ? this._url : Mt("video");
                        if (pt(o, "leaflet-image-layer"), this._zoomAnimated && pt(o, "leaflet-zoom-animated"), this.options.className && pt(o, this.options.className), o.onselectstart = m, o.onmousemove = m, o.onloadeddata = l(this.fire, this, "load"), e) {
                            for (var c = o.getElementsByTagName("source"), d = [], _ = 0; _ < c.length; _++) d.push(c[_].src);
                            this._url = c.length > 0 ? d : [o.src];
                            return
                        }
                        C(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(o.style, "objectFit") && (o.style.objectFit = "fill"), o.autoplay = !!this.options.autoplay, o.loop = !!this.options.loop, o.muted = !!this.options.muted, o.playsInline = !!this.options.playsInline;
                        for (var b = 0; b < this._url.length; b++) {
                            var k = Mt("source");
                            k.src = this._url[b], o.appendChild(k)
                        }
                    }
                });

            function Jv(e, o, c) {
                return new nf(e, o, c)
            }
            var rf = ia.extend({
                _initImage: function() {
                    var e = this._image = this._url;
                    pt(e, "leaflet-image-layer"), this._zoomAnimated && pt(e, "leaflet-zoom-animated"), this.options.className && pt(e, this.options.className), e.onselectstart = m, e.onmousemove = m
                }
            });

            function Qv(e, o, c) {
                return new rf(e, o, c)
            }
            var ri = qn.extend({
                options: {
                    interactive: !1,
                    offset: [0, 0],
                    className: "",
                    pane: void 0,
                    content: ""
                },
                initialize: function(e, o) {
                    e && (e instanceof lt || C(e)) ?(this._latlng = ot(e), y(this, o)) : (y(this, e), this._source = o), this.options.content && (this._content = this.options.content)
                },
                openOn: function(e) {
                    return e = arguments.length ? e : this._source._map, e.hasLayer(this) || e.addLayer(this), this
                },
                close: function() {
                    return this._map && this._map.removeLayer(this), this
                },
                toggle: function(e) {
                    return this._map ? this.close() : (arguments.length ? this._source = e : e = this._source, this._prepareOpen(), this.openOn(e._map)), this
                },
                onAdd: function(e) {
                    this._zoomAnimated = e._zoomAnimated, this._container || this._initLayout(), e._fadeAnimated && Dn(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), e._fadeAnimated && Dn(this._container, 1), this.bringToFront(), this.options.interactive && (pt(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container))
                },
                onRemove: function(e) {
                    e._fadeAnimated ?(Dn(this._container, 0), this._removeTimeout = setTimeout(l(Yt, void 0, this._container), 200)) : Yt(this._container), this.options.interactive && (ie(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container))
                },
                getLatLng: function() {
                    return this._latlng
                },
                setLatLng: function(e) {
                    return this._latlng = ot(e), this._map && (this._updatePosition(), this._adjustPan()), this
                },
                getContent: function() {
                    return this._content
                },
                setContent: function(e) {
                    return this._content = e, this.update(), this
                },
                getElement: function() {
                    return this._container
                },
                update: function() {
                    this._map && (this._container.style.visibility = "hidden", this._updateContent(), this._updateLayout(), this._updatePosition(), this._container.style.visibility = "", this._adjustPan())
                },
                getEvents: function() {
                    var e = {
                        zoom: this._updatePosition,
                        viewreset: this._updatePosition
                    };
                    return this._zoomAnimated && (e.zoomanim = this._animateZoom), e
                },
                isOpen: function() {
                    return !!this._map && this._map.hasLayer(this)
                },
                bringToFront: function() {
                    return this._map && Ur(this._container), this
                },
                bringToBack: function() {
                    return this._map && Hr(this._container), this
                },
                _prepareOpen: function(e) {
                    var o = this._source;
                    if (!o._map) return !1;
                    if (o instanceof Ti) {
                        o = null;
                        var c = this._source._layers;
                        for (var d in c)
                            if (c[d]._map) {
                                o = c[d];
                                break
                            }
                        if (!o) return !1;
                        this._source = o
                    }
                    if (!e)
                        if (o.getCenter) e = o.getCenter();
                        else if (o.getLatLng) e = o.getLatLng();
                    else if (o.getBounds) e = o.getBounds().getCenter();
                    else throw new Error("Unable to get source layer LatLng.");
                    return this.setLatLng(e), this._map && this.update(), !0
                },
                _updateContent: function() {
                    if (this._content) {
                        var e = this._contentNode,
                            o = typeof this._content == "function" ? this._content(this._source || this) : this._content;
                        if (typeof o == "string") e.innerHTML = o;
                        else {
                            for (; e.hasChildNodes();) e.removeChild(e.firstChild);
                            e.appendChild(o)
                        }
                        this.fire("contentupdate")
                    }
                },
                _updatePosition: function() {
                    if (this._map) {
                        var e = this._map.latLngToLayerPoint(this._latlng),
                            o = E(this.options.offset),
                            c = this._getAnchor();
                        this._zoomAnimated ? le(this._container, e.add(c)) : o = o.add(e).add(c);
                        var d = this._containerBottom = -o.y,
                            _ = this._containerLeft = -Math.round(this._containerWidth / 2) + o.x;
                        this._container.style.bottom = d + "px", this._container.style.left = _ + "px"
                    }
                },
                _getAnchor: function() {
                    return [0, 0]
                }
            });
            Pt.include({
                _initOverlay: function(e, o, c, d) {
                    var _ = o;
                    return _ instanceof e || (_ = new e(d).setContent(o)), c && _.setLatLng(c), _
                }
            }), qn.include({
                _initOverlay: function(e, o, c, d) {
                    var _ = c;
                    return _ instanceof e ?(y(_, d), _._source = this) : (_ = o && !d ? o : new e(d, this), _.setContent(c)), _
                }
            });
            var ra = ri.extend({
                    options: {
                        pane: "popupPane",
                        offset: [0, 7],
                        maxWidth: 300,
                        minWidth: 50,
                        maxHeight: null,
                        autoPan: !0,
                        autoPanPaddingTopLeft: null,
                        autoPanPaddingBottomRight: null,
                        autoPanPadding: [5, 5],
                        keepInView: !1,
                        closeButton: !0,
                        autoClose: !0,
                        closeOnEscapeKey: !0,
                        className: ""
                    },
                    openOn: function(e) {
                        return e = arguments.length ? e : this._source._map, !e.hasLayer(this) && e._popup && e._popup.options.autoClose && e.removeLayer(e._popup), e._popup = this, ri.prototype.openOn.call(this, e)
                    },
                    onAdd: function(e) {
                        ri.prototype.onAdd.call(this, e), e.fire("popupopen", {
                            popup: this
                        }), this._source && (this._source.fire("popupopen", {
                            popup: this
                        }, !0), this._source instanceof Fi || this._source.on("preclick", dr))
                    },
                    onRemove: function(e) {
                        ri.prototype.onRemove.call(this, e), e.fire("popupclose", {
                            popup: this
                        }), this._source && (this._source.fire("popupclose", {
                            popup: this
                        }, !0), this._source instanceof Fi || this._source.off("preclick", dr))
                    },
                    getEvents: function() {
                        var e = ri.prototype.getEvents.call(this);
                        return (this.options.closeOnClick !== void 0 ? this.options.closeOnClick : this._map.options.closePopupOnClick) && (e.preclick = this.close), this.options.keepInView && (e.moveend = this._adjustPan), e
                    },
                    _initLayout: function() {
                        var e = "leaflet-popup",
                            o = this._container = Mt("div", e + " " + (this.options.className || "") + " leaflet-zoom-animated"),
                            c = this._wrapper = Mt("div", e + "-content-wrapper", o);
                        if (this._contentNode = Mt("div", e + "-content", c), js(o), Bl(this._contentNode), ft(o, "contextmenu", dr), this._tipContainer = Mt("div", e + "-tip-container", o), this._tip = Mt("div", e + "-tip", this._tipContainer), this.options.closeButton) {
                            var d = this._closeButton = Mt("a", e + "-close-button", o);
                            d.setAttribute("role", "button"), d.setAttribute("aria-label", "Close popup"), d.href = "#close", d.innerHTML = '<span aria-hidden="true">&#215;</span>', ft(d, "click", function(_) {
                                Ee(_), this.close()
                            }, this)
                        }
                    },
                    _updateLayout: function() {
                        var e = this._contentNode,
                            o = e.style;
                        o.width = "", o.whiteSpace = "nowrap";
                        var c = e.offsetWidth;
                        c = Math.min(c, this.options.maxWidth), c = Math.max(c, this.options.minWidth), o.width = c + 1 + "px", o.whiteSpace = "", o.height = "";
                        var d = e.offsetHeight,
                            _ = this.options.maxHeight,
                            b = "leaflet-popup-scrolled";
                        _ && d > _ ?(o.height = _ + "px", pt(e, b)) : ie(e, b), this._containerWidth = this._container.offsetWidth
                    },
                    _animateZoom: function(e) {
                        var o = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center),
                            c = this._getAnchor();
                        le(this._container, o.add(c))
                    },
                    _adjustPan: function() {
                        if (this.options.autoPan) {
                            if (this._map._panAnim && this._map._panAnim.stop(), this._autopanning) {
                                this._autopanning = !1;
                                return
                            }
                            var e = this._map,
                                o = parseInt(sn(this._container, "marginBottom"), 10) || 0,
                                c = this._container.offsetHeight + o,
                                d = this._containerWidth,
                                _ = new U(this._containerLeft, -c - this._containerBottom);
                            _._add(fr(this._container));
                            var b = e.layerPointToContainerPoint(_),
                                k = E(this.options.autoPanPadding),
                                I = E(this.options.autoPanPaddingTopLeft || k),
                                B = E(this.options.autoPanPaddingBottomRight || k),
                                W = e.getSize(),
                                q = 0,
                                at = 0;
                            b.x + d + B.x > W.x && (q = b.x + d - W.x + B.x), b.x - q - I.x < 0 && (q = b.x - I.x), b.y + c + B.y > W.y && (at = b.y + c - W.y + B.y), b.y - at - I.y < 0 && (at = b.y - I.y), (q || at) && (this.options.keepInView && (this._autopanning = !0), e.fire("autopanstart").panBy([q, at]))
                        }
                    },
                    _getAnchor: function() {
                        return E(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0])
                    }
                }),
                ty = function(e, o) {
                    return new ra(e, o)
                };
            Pt.mergeOptions({
                closePopupOnClick: !0
            }), Pt.include({
                openPopup: function(e, o, c) {
                    return this._initOverlay(ra, e, o, c).openOn(this), this
                },
                closePopup: function(e) {
                    return e = arguments.length ? e : this._popup, e && e.close(), this
                }
            }), qn.include({
                bindPopup: function(e, o) {
                    return this._popup = this._initOverlay(ra, this._popup, e, o), this._popupHandlersAdded || (this.on({
                        click: this._openPopup,
                        keypress: this._onKeyPress,
                        remove: this.closePopup,
                        move: this._movePopup
                    }), this._popupHandlersAdded = !0), this
                },
                unbindPopup: function() {
                    return this._popup && (this.off({
                        click: this._openPopup,
                        keypress: this._onKeyPress,
                        remove: this.closePopup,
                        move: this._movePopup
                    }), this._popupHandlersAdded = !1, this._popup = null), this
                },
                openPopup: function(e) {
                    return this._popup && (this instanceof Ti || (this._popup._source = this), this._popup._prepareOpen(e || this._latlng) && this._popup.openOn(this._map)), this
                },
                closePopup: function() {
                    return this._popup && this._popup.close(), this
                },
                togglePopup: function() {
                    return this._popup && this._popup.toggle(this), this
                },
                isPopupOpen: function() {
                    return this._popup ? this._popup.isOpen() : !1
                },
                setPopupContent: function(e) {
                    return this._popup && this._popup.setContent(e), this
                },
                getPopup: function() {
                    return this._popup
                },
                _openPopup: function(e) {
                    if (!(!this._popup || !this._map)) {
                        pr(e);
                        var o = e.layer || e.target;
                        if (this._popup._source === o && !(o instanceof Fi)) {
                            this._map.hasLayer(this._popup) ? this.closePopup() : this.openPopup(e.latlng);
                            return
                        }
                        this._popup._source = o, this.openPopup(e.latlng)
                    }
                },
                _movePopup: function(e) {
                    this._popup.setLatLng(e.latlng)
                },
                _onKeyPress: function(e) {
                    e.originalEvent.keyCode === 13 && this._openPopup(e)
                }
            });
            var sa = ri.extend({
                    options: {
                        pane: "tooltipPane",
                        offset: [0, 0],
                        direction: "auto",
                        permanent: !1,
                        sticky: !1,
                        opacity: .9
                    },
                    onAdd: function(e) {
                        ri.prototype.onAdd.call(this, e), this.setOpacity(this.options.opacity), e.fire("tooltipopen", {
                            tooltip: this
                        }), this._source && (this.addEventParent(this._source), this._source.fire("tooltipopen", {
                            tooltip: this
                        }, !0))
                    },
                    onRemove: function(e) {
                        ri.prototype.onRemove.call(this, e), e.fire("tooltipclose", {
                            tooltip: this
                        }), this._source && (this.removeEventParent(this._source), this._source.fire("tooltipclose", {
                            tooltip: this
                        }, !0))
                    },
                    getEvents: function() {
                        var e = ri.prototype.getEvents.call(this);
                        return this.options.permanent || (e.preclick = this.close), e
                    },
                    _initLayout: function() {
                        var e = "leaflet-tooltip",
                            o = e + " " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
                        this._contentNode = this._container = Mt("div", o), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + h(this))
                    },
                    _updateLayout: function() {},
                    _adjustPan: function() {},
                    _setPosition: function(e) {
                        var o, c, d = this._map,
                            _ = this._container,
                            b = d.latLngToContainerPoint(d.getCenter()),
                            k = d.layerPointToContainerPoint(e),
                            I = this.options.direction,
                            B = _.offsetWidth,
                            W = _.offsetHeight,
                            q = E(this.options.offset),
                            at = this._getAnchor();
                        I === "top" ?(o = B / 2, c = W) : I === "bottom" ?(o = B / 2, c = 0) : I === "center" ?(o = B / 2, c = W / 2) : I === "right" ?(o = 0, c = W / 2) : I === "left" ?(o = B, c = W / 2) : k.x < b.x ?(I = "right", o = 0, c = W / 2) : (I = "left", o = B + (q.x + at.x) * 2, c = W / 2), e = e.subtract(E(o, c, !0)).add(q).add(at), ie(_, "leaflet-tooltip-right"), ie(_, "leaflet-tooltip-left"), ie(_, "leaflet-tooltip-top"), ie(_, "leaflet-tooltip-bottom"), pt(_, "leaflet-tooltip-" + I), le(_, e)
                    },
                    _updatePosition: function() {
                        var e = this._map.latLngToLayerPoint(this._latlng);
                        this._setPosition(e)
                    },
                    setOpacity: function(e) {
                        this.options.opacity = e, this._container && Dn(this._container, e)
                    },
                    _animateZoom: function(e) {
                        var o = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center);
                        this._setPosition(o)
                    },
                    _getAnchor: function() {
                        return E(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0])
                    }
                }),
                ey = function(e, o) {
                    return new sa(e, o)
                };
            Pt.include({
                openTooltip: function(e, o, c) {
                    return this._initOverlay(sa, e, o, c).openOn(this), this
                },
                closeTooltip: function(e) {
                    return e.close(), this
                }
            }), qn.include({
                bindTooltip: function(e, o) {
                    return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(sa, this._tooltip, e, o), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this
                },
                unbindTooltip: function() {
                    return this._tooltip && (this._initTooltipInteractions(!0), this.closeTooltip(), this._tooltip = null), this
                },
                _initTooltipInteractions: function(e) {
                    if (!(!e && this._tooltipHandlersAdded)) {
                        var o = e ? "off" : "on",
                            c = {
                                remove: this.closeTooltip,
                                move: this._moveTooltip
                            };
                        this._tooltip.options.permanent ? c.add = this._openTooltip : (c.mouseover = this._openTooltip, c.mouseout = this.closeTooltip, c.click = this._openTooltip, this._map ? this._addFocusListeners() : c.add = this._addFocusListeners), this._tooltip.options.sticky && (c.mousemove = this._moveTooltip), this[o](c), this._tooltipHandlersAdded = !e
                    }
                },
                openTooltip: function(e) {
                    return this._tooltip && (this instanceof Ti || (this._tooltip._source = this), this._tooltip._prepareOpen(e) && (this._tooltip.openOn(this._map), this.getElement ? this._setAriaDescribedByOnLayer(this) : this.eachLayer && this.eachLayer(this._setAriaDescribedByOnLayer, this))), this
                },
                closeTooltip: function() {
                    if (this._tooltip) return this._tooltip.close()
                },
                toggleTooltip: function() {
                    return this._tooltip && this._tooltip.toggle(this), this
                },
                isTooltipOpen: function() {
                    return this._tooltip.isOpen()
                },
                setTooltipContent: function(e) {
                    return this._tooltip && this._tooltip.setContent(e), this
                },
                getTooltip: function() {
                    return this._tooltip
                },
                _addFocusListeners: function() {
                    this.getElement ? this._addFocusListenersOnLayer(this) : this.eachLayer && this.eachLayer(this._addFocusListenersOnLayer, this)
                },
                _addFocusListenersOnLayer: function(e) {
                    var o = typeof e.getElement == "function" && e.getElement();
                    o && (ft(o, "focus", function() {
                        this._tooltip._source = e, this.openTooltip()
                    }, this), ft(o, "blur", this.closeTooltip, this))
                },
                _setAriaDescribedByOnLayer: function(e) {
                    var o = typeof e.getElement == "function" && e.getElement();
                    o && o.setAttribute("aria-describedby", this._tooltip._container.id)
                },
                _openTooltip: function(e) {
                    if (!(!this._tooltip || !this._map)) {
                        if (this._map.dragging && this._map.dragging.moving() && !this._openOnceFlag) {
                            this._openOnceFlag = !0;
                            var o = this;
                            this._map.once("moveend", function() {
                                o._openOnceFlag = !1, o._openTooltip(e)
                            });
                            return
                        }
                        this._tooltip._source = e.layer || e.target, this.openTooltip(this._tooltip.options.sticky ? e.latlng : void 0)
                    }
                },
                _moveTooltip: function(e) {
                    var o = e.latlng,
                        c, d;
                    this._tooltip.options.sticky && e.originalEvent && (c = this._map.mouseEventToContainerPoint(e.originalEvent), d = this._map.containerPointToLayerPoint(c), o = this._map.layerPointToLatLng(d)), this._tooltip.setLatLng(o)
                }
            });
            var sf = $r.extend({
                options: {
                    iconSize: [12, 12],
                    html: !1,
                    bgPos: null,
                    className: "leaflet-div-icon"
                },
                createIcon: function(e) {
                    var o = e && e.tagName === "DIV" ? e : document.createElement("div"),
                        c = this.options;
                    if (c.html instanceof Element ?(Ho(o), o.appendChild(c.html)) : o.innerHTML = c.html !== !1 ? c.html : "", c.bgPos) {
                        var d = E(c.bgPos);
                        o.style.backgroundPosition = -d.x + "px " + -d.y + "px"
                    }
                    return this._setIconStyles(o, "icon"), o
                },
                createShadow: function() {
                    return null
                }
            });

            function ny(e) {
                return new sf(e)
            }
            $r.Default = Fs;
            var Zs = qn.extend({
                options: {
                    tileSize: 256,
                    opacity: 1,
                    updateWhenIdle: $.mobile,
                    updateWhenZooming: !0,
                    updateInterval: 200,
                    zIndex: 1,
                    bounds: null,
                    minZoom: 0,
                    maxZoom: void 0,
                    maxNativeZoom: void 0,
                    minNativeZoom: void 0,
                    noWrap: !1,
                    pane: "tilePane",
                    className: "",
                    keepBuffer: 2
                },
                initialize: function(e) {
                    y(this, e)
                },
                onAdd: function() {
                    this._initContainer(), this._levels = {}, this._tiles = {}, this._resetView()
                },
                beforeAdd: function(e) {
                    e._addZoomLimit(this)
                },
                onRemove: function(e) {
                    this._removeAllTiles(), Yt(this._container), e._removeZoomLimit(this), this._container = null, this._tileZoom = void 0
                },
                bringToFront: function() {
                    return this._map && (Ur(this._container), this._setAutoZIndex(Math.max)), this
                },
                bringToBack: function() {
                    return this._map && (Hr(this._container), this._setAutoZIndex(Math.min)), this
                },
                getContainer: function() {
                    return this._container
                },
                setOpacity: function(e) {
                    return this.options.opacity = e, this._updateOpacity(), this
                },
                setZIndex: function(e) {
                    return this.options.zIndex = e, this._updateZIndex(), this
                },
                isLoading: function() {
                    return this._loading
                },
                redraw: function() {
                    if (this._map) {
                        this._removeAllTiles();
                        var e = this._clampZoom(this._map.getZoom());
                        e !== this._tileZoom && (this._tileZoom = e, this._updateLevels()), this._update()
                    }
                    return this
                },
                getEvents: function() {
                    var e = {
                        viewprereset: this._invalidateAll,
                        viewreset: this._resetView,
                        zoom: this._resetView,
                        moveend: this._onMoveEnd
                    };
                    return this.options.updateWhenIdle || (this._onMove || (this._onMove = f(this._onMoveEnd, this.options.updateInterval, this)), e.move = this._onMove), this._zoomAnimated && (e.zoomanim = this._animateZoom), e
                },
                createTile: function() {
                    return document.createElement("div")
                },
                getTileSize: function() {
                    var e = this.options.tileSize;
                    return e instanceof U ? e : new U(e, e)
                },
                _updateZIndex: function() {
                    this._container && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._container.style.zIndex = this.options.zIndex)
                },
                _setAutoZIndex: function(e) {
                    for (var o = this.getPane().children, c = -e(-1 / 0, 1 / 0), d = 0, _ = o.length, b; d < _; d++) b = o[d].style.zIndex, o[d] !== this._container && b && (c = e(c, +b));
                    isFinite(c) && (this.options.zIndex = c + e(-1, 1), this._updateZIndex())
                },
                _updateOpacity: function() {
                    if (this._map && !$.ielt9) {
                        Dn(this._container, this.options.opacity);
                        var e = +new Date,
                            o = !1,
                            c = !1;
                        for (var d in this._tiles) {
                            var _ = this._tiles[d];
                            if (!(!_.current || !_.loaded)) {
                                var b = Math.min(1, (e - _.loaded) / 200);
                                Dn(_.el, b), b < 1 ? o = !0 : (_.active ? c = !0 : this._onOpaqueTile(_), _.active = !0)
                            }
                        }
                        c && !this._noPrune && this._pruneTiles(), o && (F(this._fadeFrame), this._fadeFrame = Z(this._updateOpacity, this))
                    }
                },
                _onOpaqueTile: m,
                _initContainer: function() {
                    this._container || (this._container = Mt("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container))
                },
                _updateLevels: function() {
                    var e = this._tileZoom,
                        o = this.options.maxZoom;
                    if (e !== void 0) {
                        for (var c in this._levels) c = Number(c), this._levels[c].el.children.length || c === e ?(this._levels[c].el.style.zIndex = o - Math.abs(e - c), this._onUpdateLevel(c)) : (Yt(this._levels[c].el), this._removeTilesAtZoom(c), this._onRemoveLevel(c), delete this._levels[c]);
                        var d = this._levels[e],
                            _ = this._map;
                        return d || (d = this._levels[e] = {}, d.el = Mt("div", "leaflet-tile-container leaflet-zoom-animated", this._container), d.el.style.zIndex = o, d.origin = _.project(_.unproject(_.getPixelOrigin()), e).round(), d.zoom = e, this._setZoomTransform(d, _.getCenter(), _.getZoom()), m(d.el.offsetWidth), this._onCreateLevel(d)), this._level = d, d
                    }
                },
                _onUpdateLevel: m,
                _onRemoveLevel: m,
                _onCreateLevel: m,
                _pruneTiles: function() {
                    if (this._map) {
                        var e, o, c = this._map.getZoom();
                        if (c > this.options.maxZoom || c < this.options.minZoom) {
                            this._removeAllTiles();
                            return
                        }
                        for (e in this._tiles) o = this._tiles[e], o.retain = o.current;
                        for (e in this._tiles)
                            if (o = this._tiles[e], o.current && !o.active) {
                                var d = o.coords;
                                this._retainParent(d.x, d.y, d.z, d.z - 5) || this._retainChildren(d.x, d.y, d.z, d.z + 2)
                            }
                        for (e in this._tiles) this._tiles[e].retain || this._removeTile(e)
                    }
                },
                _removeTilesAtZoom: function(e) {
                    for (var o in this._tiles) this._tiles[o].coords.z === e && this._removeTile(o)
                },
                _removeAllTiles: function() {
                    for (var e in this._tiles) this._removeTile(e)
                },
                _invalidateAll: function() {
                    for (var e in this._levels) Yt(this._levels[e].el), this._onRemoveLevel(Number(e)), delete this._levels[e];
                    this._removeAllTiles(), this._tileZoom = void 0
                },
                _retainParent: function(e, o, c, d) {
                    var _ = Math.floor(e / 2),
                        b = Math.floor(o / 2),
                        k = c - 1,
                        I = new U(+_, +b);
                    I.z = +k;
                    var B = this._tileCoordsToKey(I),
                        W = this._tiles[B];
                    return W && W.active ?(W.retain = !0, !0) : (W && W.loaded && (W.retain = !0), k > d ? this._retainParent(_, b, k, d) : !1)
                },
                _retainChildren: function(e, o, c, d) {
                    for (var _ = 2 * e; _ < 2 * e + 2; _++)
                        for (var b = 2 * o; b < 2 * o + 2; b++) {
                            var k = new U(_, b);
                            k.z = c + 1;
                            var I = this._tileCoordsToKey(k),
                                B = this._tiles[I];
                            if (B && B.active) {
                                B.retain = !0;
                                continue
                            } else B && B.loaded && (B.retain = !0);
                            c + 1 < d && this._retainChildren(_, b, c + 1, d)
                        }
                },
                _resetView: function(e) {
                    var o = e && (e.pinch || e.flyTo);
                    this._setView(this._map.getCenter(), this._map.getZoom(), o, o)
                },
                _animateZoom: function(e) {
                    this._setView(e.center, e.zoom, !0, e.noUpdate)
                },
                _clampZoom: function(e) {
                    var o = this.options;
                    return o.minNativeZoom !== void 0 && e < o.minNativeZoom ? o.minNativeZoom : o.maxNativeZoom !== void 0 && o.maxNativeZoom < e ? o.maxNativeZoom : e
                },
                _setView: function(e, o, c, d) {
                    var _ = Math.round(o);
                    this.options.maxZoom !== void 0 && _ > this.options.maxZoom || this.options.minZoom !== void 0 && _ < this.options.minZoom ? _ = void 0 : _ = this._clampZoom(_);
                    var b = this.options.updateWhenZooming && _ !== this._tileZoom;
                    (!d || b) && (this._tileZoom = _, this._abortLoading && this._abortLoading(), this._updateLevels(), this._resetGrid(), _ !== void 0 && this._update(e), c || this._pruneTiles(), this._noPrune = !!c), this._setZoomTransforms(e, o)
                },
                _setZoomTransforms: function(e, o) {
                    for (var c in this._levels) this._setZoomTransform(this._levels[c], e, o)
                },
                _setZoomTransform: function(e, o, c) {
                    var d = this._map.getZoomScale(c, e.zoom),
                        _ = e.origin.multiplyBy(d).subtract(this._map._getNewPixelOrigin(o, c)).round();
                    $.any3d ? hr(e.el, _, d) : le(e.el, _)
                },
                _resetGrid: function() {
                    var e = this._map,
                        o = e.options.crs,
                        c = this._tileSize = this.getTileSize(),
                        d = this._tileZoom,
                        _ = this._map.getPixelWorldBounds(this._tileZoom);
                    _ && (this._globalTileRange = this._pxBoundsToTileRange(_)), this._wrapX = o.wrapLng && !this.options.noWrap && [Math.floor(e.project([0, o.wrapLng[0]], d).x / c.x), Math.ceil(e.project([0, o.wrapLng[1]], d).x / c.y)], this._wrapY = o.wrapLat && !this.options.noWrap && [Math.floor(e.project([o.wrapLat[0], 0], d).y / c.x), Math.ceil(e.project([o.wrapLat[1], 0], d).y / c.y)]
                },
                _onMoveEnd: function() {
                    !this._map || this._map._animatingZoom || this._update()
                },
                _getTiledPixelBounds: function(e) {
                    var o = this._map,
                        c = o._animatingZoom ? Math.max(o._animateToZoom, o.getZoom()) : o.getZoom(),
                        d = o.getZoomScale(c, this._tileZoom),
                        _ = o.project(e, this._tileZoom).floor(),
                        b = o.getSize().divideBy(d * 2);
                    return new tt(_.subtract(b), _.add(b))
                },
                _update: function(e) {
                    var o = this._map;
                    if (o) {
                        var c = this._clampZoom(o.getZoom());
                        if (e === void 0 && (e = o.getCenter()), this._tileZoom !== void 0) {
                            var d = this._getTiledPixelBounds(e),
                                _ = this._pxBoundsToTileRange(d),
                                b = _.getCenter(),
                                k = [],
                                I = this.options.keepBuffer,
                                B = new tt(_.getBottomLeft().subtract([I, -I]), _.getTopRight().add([I, -I]));
                            if (!(isFinite(_.min.x) && isFinite(_.min.y) && isFinite(_.max.x) && isFinite(_.max.y))) throw new Error("Attempted to load an infinite number of tiles");
                            for (var W in this._tiles) {
                                var q = this._tiles[W].coords;
                                (q.z !== this._tileZoom || !B.contains(new U(q.x, q.y))) && (this._tiles[W].current = !1)
                            }
                            if (Math.abs(c - this._tileZoom) > 1) {
                                this._setView(e, c);
                                return
                            }
                            for (var at = _.min.y; at <= _.max.y; at++)
                                for (var vt = _.min.x; vt <= _.max.x; vt++) {
                                    var We = new U(vt, at);
                                    if (We.z = this._tileZoom, !!this._isValidTile(We)) {
                                        var Se = this._tiles[this._tileCoordsToKey(We)];
                                        Se ? Se.current = !0 : k.push(We)
                                    }
                                }
                            if (k.sort(function(on, Kr) {
                                    return on.distanceTo(b) - Kr.distanceTo(b)
                                }), k.length !== 0) {
                                this._loading || (this._loading = !0, this.fire("loading"));
                                var In = document.createDocumentFragment();
                                for (vt = 0; vt < k.length; vt++) this._addTile(k[vt], In);
                                this._level.el.appendChild(In)
                            }
                        }
                    }
                },
                _isValidTile: function(e) {
                    var o = this._map.options.crs;
                    if (!o.infinite) {
                        var c = this._globalTileRange;
                        if (!o.wrapLng && (e.x < c.min.x || e.x > c.max.x) || !o.wrapLat && (e.y < c.min.y || e.y > c.max.y)) return !1
                    }
                    if (!this.options.bounds) return !0;
                    var d = this._tileCoordsToBounds(e);
                    return ht(this.options.bounds).overlaps(d)
                },
                _keyToBounds: function(e) {
                    return this._tileCoordsToBounds(this._keyToTileCoords(e))
                },
                _tileCoordsToNwSe: function(e) {
                    var o = this._map,
                        c = this.getTileSize(),
                        d = e.scaleBy(c),
                        _ = d.add(c),
                        b = o.unproject(d, e.z),
                        k = o.unproject(_, e.z);
                    return [b, k]
                },
                _tileCoordsToBounds: function(e) {
                    var o = this._tileCoordsToNwSe(e),
                        c = new zt(o[0], o[1]);
                    return this.options.noWrap || (c = this._map.wrapLatLngBounds(c)), c
                },
                _tileCoordsToKey: function(e) {
                    return e.x + ":" + e.y + ":" + e.z
                },
                _keyToTileCoords: function(e) {
                    var o = e.split(":"),
                        c = new U(+o[0], +o[1]);
                    return c.z = +o[2], c
                },
                _removeTile: function(e) {
                    var o = this._tiles[e];
                    o && (Yt(o.el), delete this._tiles[e], this.fire("tileunload", {
                        tile: o.el,
                        coords: this._keyToTileCoords(e)
                    }))
                },
                _initTile: function(e) {
                    pt(e, "leaflet-tile");
                    var o = this.getTileSize();
                    e.style.width = o.x + "px", e.style.height = o.y + "px", e.onselectstart = m, e.onmousemove = m, $.ielt9 && this.options.opacity < 1 && Dn(e, this.options.opacity)
                },
                _addTile: function(e, o) {
                    var c = this._getTilePos(e),
                        d = this._tileCoordsToKey(e),
                        _ = this.createTile(this._wrapCoords(e), l(this._tileReady, this, e));
                    this._initTile(_), this.createTile.length < 2 && Z(l(this._tileReady, this, e, null, _)), le(_, c), this._tiles[d] = {
                        el: _,
                        coords: e,
                        current: !0
                    }, o.appendChild(_), this.fire("tileloadstart", {
                        tile: _,
                        coords: e
                    })
                },
                _tileReady: function(e, o, c) {
                    o && this.fire("tileerror", {
                        error: o,
                        tile: c,
                        coords: e
                    });
                    var d = this._tileCoordsToKey(e);
                    c = this._tiles[d], c && (c.loaded = +new Date, this._map._fadeAnimated ?(Dn(c.el, 0), F(this._fadeFrame), this._fadeFrame = Z(this._updateOpacity, this)) : (c.active = !0, this._pruneTiles()), o || (pt(c.el, "leaflet-tile-loaded"), this.fire("tileload", {
                        tile: c.el,
                        coords: e
                    })), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), $.ielt9 || !this._map._fadeAnimated ? Z(this._pruneTiles, this) : setTimeout(l(this._pruneTiles, this), 250)))
                },
                _getTilePos: function(e) {
                    return e.scaleBy(this.getTileSize()).subtract(this._level.origin)
                },
                _wrapCoords: function(e) {
                    var o = new U(this._wrapX ? p(e.x, this._wrapX) : e.x, this._wrapY ? p(e.y, this._wrapY) : e.y);
                    return o.z = e.z, o
                },
                _pxBoundsToTileRange: function(e) {
                    var o = this.getTileSize();
                    return new tt(e.min.unscaleBy(o).floor(), e.max.unscaleBy(o).ceil().subtract([1, 1]))
                },
                _noTilesToLoad: function() {
                    for (var e in this._tiles)
                        if (!this._tiles[e].loaded) return !1;
                    return !0
                }
            });

            function iy(e) {
                return new Zs(e)
            }
            var Xr = Zs.extend({
                options: {
                    minZoom: 0,
                    maxZoom: 18,
                    subdomains: "abc",
                    errorTileUrl: "",
                    zoomOffset: 0,
                    tms: !1,
                    zoomReverse: !1,
                    detectRetina: !1,
                    crossOrigin: !1,
                    referrerPolicy: !1
                },
                initialize: function(e, o) {
                    this._url = e, o = y(this, o), o.detectRetina && $.retina && o.maxZoom > 0 ?(o.tileSize = Math.floor(o.tileSize / 2), o.zoomReverse ?(o.zoomOffset--, o.minZoom = Math.min(o.maxZoom, o.minZoom + 1)) : (o.zoomOffset++, o.maxZoom = Math.max(o.minZoom, o.maxZoom - 1)), o.minZoom = Math.max(0, o.minZoom)) : o.zoomReverse ? o.minZoom = Math.min(o.maxZoom, o.minZoom) : o.maxZoom = Math.max(o.minZoom, o.maxZoom), typeof o.subdomains == "string" && (o.subdomains = o.subdomains.split("")), this.on("tileunload", this._onTileRemove)
                },
                setUrl: function(e, o) {
                    return this._url === e && o === void 0 && (o = !0), this._url = e, o || this.redraw(), this
                },
                createTile: function(e, o) {
                    var c = document.createElement("img");
                    return ft(c, "load", l(this._tileOnLoad, this, o, c)), ft(c, "error", l(this._tileOnError, this, o, c)), (this.options.crossOrigin || this.options.crossOrigin === "") && (c.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (c.referrerPolicy = this.options.referrerPolicy), c.alt = "", c.src = this.getTileUrl(e), c
                },
                getTileUrl: function(e) {
                    var o = {
                        r: $.retina ? "@2x" : "",
                        s: this._getSubdomain(e),
                        x: e.x,
                        y: e.y,
                        z: this._getZoomForUrl()
                    };
                    if (this._map && !this._map.options.crs.infinite) {
                        var c = this._globalTileRange.max.y - e.y;
                        this.options.tms && (o.y = c), o["-y"] = c
                    }
                    return M(this._url, s(o, this.options))
                },
                _tileOnLoad: function(e, o) {
                    $.ielt9 ? setTimeout(l(e, this, null, o), 0) : e(null, o)
                },
                _tileOnError: function(e, o, c) {
                    var d = this.options.errorTileUrl;
                    d && o.getAttribute("src") !== d && (o.src = d), e(c, o)
                },
                _onTileRemove: function(e) {
                    e.tile.onload = null
                },
                _getZoomForUrl: function() {
                    var e = this._tileZoom,
                        o = this.options.maxZoom,
                        c = this.options.zoomReverse,
                        d = this.options.zoomOffset;
                    return c && (e = o - e), e + d
                },
                _getSubdomain: function(e) {
                    var o = Math.abs(e.x + e.y) % this.options.subdomains.length;
                    return this.options.subdomains[o]
                },
                _abortLoading: function() {
                    var e, o;
                    for (e in this._tiles)
                        if (this._tiles[e].coords.z !== this._tileZoom && (o = this._tiles[e].el, o.onload = m, o.onerror = m, !o.complete)) {
                            o.src = R;
                            var c = this._tiles[e].coords;
                            Yt(o), delete this._tiles[e], this.fire("tileabort", {
                                tile: o,
                                coords: c
                            })
                        }
                },
                _removeTile: function(e) {
                    var o = this._tiles[e];
                    if (o) return o.el.setAttribute("src", R), Zs.prototype._removeTile.call(this, e)
                },
                _tileReady: function(e, o, c) {
                    if (!(!this._map || c && c.getAttribute("src") === R)) return Zs.prototype._tileReady.call(this, e, o, c)
                }
            });

            function of (e, o) {
                return new Xr(e, o)
            }
            var af = Xr.extend({
                defaultWmsParams: {
                    service: "WMS",
                    request: "GetMap",
                    layers: "",
                    styles: "",
                    format: "image/jpeg",
                    transparent: !1,
                    version: "1.1.1"
                },
                options: {
                    crs: null,
                    uppercase: !1
                },
                initialize: function(e, o) {
                    this._url = e;
                    var c = s({}, this.defaultWmsParams);
                    for (var d in o) d in this.options || (c[d] = o[d]);
                    o = y(this, o);
                    var _ = o.detectRetina && $.retina ? 2 : 1,
                        b = this.getTileSize();
                    c.width = b.x * _, c.height = b.y * _, this.wmsParams = c
                },
                onAdd: function(e) {
                    this._crs = this.options.crs || e.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
                    var o = this._wmsVersion >= 1.3 ? "crs" : "srs";
                    this.wmsParams[o] = this._crs.code, Xr.prototype.onAdd.call(this, e)
                },
                getTileUrl: function(e) {
                    var o = this._tileCoordsToNwSe(e),
                        c = this._crs,
                        d = Ct(c.project(o[0]), c.project(o[1])),
                        _ = d.min,
                        b = d.max,
                        k = (this._wmsVersion >= 1.3 && this._crs === Jh ?[_.y, _.x, b.y, b.x] : [_.x, _.y, b.x, b.y]).join(","),
                        I = Xr.prototype.getTileUrl.call(this, e);
                    return I + T(this.wmsParams, I, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + k
                },
                setParams: function(e, o) {
                    return s(this.wmsParams, e), o || this.redraw(), this
                }
            });

            function ry(e, o) {
                return new af(e, o)
            }
            Xr.WMS = af, of .wms = ry;
            var Ci = qn.extend({
                    options: {
                        padding: .1
                    },
                    initialize: function(e) {
                        y(this, e), h(this), this._layers = this._layers || {}
                    },
                    onAdd: function() {
                        this._container || (this._initContainer(), pt(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this)
                    },
                    onRemove: function() {
                        this.off("update", this._updatePaths, this), this._destroyContainer()
                    },
                    getEvents: function() {
                        var e = {
                            viewreset: this._reset,
                            zoom: this._onZoom,
                            moveend: this._update,
                            zoomend: this._onZoomEnd
                        };
                        return this._zoomAnimated && (e.zoomanim = this._onAnimZoom), e
                    },
                    _onAnimZoom: function(e) {
                        this._updateTransform(e.center, e.zoom)
                    },
                    _onZoom: function() {
                        this._updateTransform(this._map.getCenter(), this._map.getZoom())
                    },
                    _updateTransform: function(e, o) {
                        var c = this._map.getZoomScale(o, this._zoom),
                            d = this._map.getSize().multiplyBy(.5 + this.options.padding),
                            _ = this._map.project(this._center, o),
                            b = d.multiplyBy(-c).add(_).subtract(this._map._getNewPixelOrigin(e, o));
                        $.any3d ? hr(this._container, b, c) : le(this._container, b)
                    },
                    _reset: function() {
                        this._update(), this._updateTransform(this._center, this._zoom);
                        for (var e in this._layers) this._layers[e]._reset()
                    },
                    _onZoomEnd: function() {
                        for (var e in this._layers) this._layers[e]._project()
                    },
                    _updatePaths: function() {
                        for (var e in this._layers) this._layers[e]._update()
                    },
                    _update: function() {
                        var e = this.options.padding,
                            o = this._map.getSize(),
                            c = this._map.containerPointToLayerPoint(o.multiplyBy(-e)).round();
                        this._bounds = new tt(c, c.add(o.multiplyBy(1 + e * 2)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom()
                    }
                }),
                lf = Ci.extend({
                    options: {
                        tolerance: 0
                    },
                    getEvents: function() {
                        var e = Ci.prototype.getEvents.call(this);
                        return e.viewprereset = this._onViewPreReset, e
                    },
                    _onViewPreReset: function() {
                        this._postponeUpdatePaths = !0
                    },
                    onAdd: function() {
                        Ci.prototype.onAdd.call(this), this._draw()
                    },
                    _initContainer: function() {
                        var e = this._container = document.createElement("canvas");
                        ft(e, "mousemove", this._onMouseMove, this), ft(e, "click dblclick mousedown mouseup contextmenu", this._onClick, this), ft(e, "mouseout", this._handleMouseOut, this), e._leaflet_disable_events = !0, this._ctx = e.getContext("2d")
                    },
                    _destroyContainer: function() {
                        F(this._redrawRequest), delete this._ctx, Yt(this._container), Vt(this._container), delete this._container
                    },
                    _updatePaths: function() {
                        if (!this._postponeUpdatePaths) {
                            var e;
                            this._redrawBounds = null;
                            for (var o in this._layers) e = this._layers[o], e._update();
                            this._redraw()
                        }
                    },
                    _update: function() {
                        if (!(this._map._animatingZoom && this._bounds)) {
                            Ci.prototype._update.call(this);
                            var e = this._bounds,
                                o = this._container,
                                c = e.getSize(),
                                d = $.retina ? 2 : 1;
                            le(o, e.min), o.width = d * c.x, o.height = d * c.y, o.style.width = c.x + "px", o.style.height = c.y + "px", $.retina && this._ctx.scale(2, 2), this._ctx.translate(-e.min.x, -e.min.y), this.fire("update")
                        }
                    },
                    _reset: function() {
                        Ci.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths())
                    },
                    _initPath: function(e) {
                        this._updateDashArray(e), this._layers[h(e)] = e;
                        var o = e._order = {
                            layer: e,
                            prev: this._drawLast,
                            next: null
                        };
                        this._drawLast && (this._drawLast.next = o), this._drawLast = o, this._drawFirst = this._drawFirst || this._drawLast
                    },
                    _addPath: function(e) {
                        this._requestRedraw(e)
                    },
                    _removePath: function(e) {
                        var o = e._order,
                            c = o.next,
                            d = o.prev;
                        c ? c.prev = d : this._drawLast = d, d ? d.next = c : this._drawFirst = c, delete e._order, delete this._layers[h(e)], this._requestRedraw(e)
                    },
                    _updatePath: function(e) {
                        this._extendRedrawBounds(e), e._project(), e._update(), this._requestRedraw(e)
                    },
                    _updateStyle: function(e) {
                        this._updateDashArray(e), this._requestRedraw(e)
                    },
                    _updateDashArray: function(e) {
                        if (typeof e.options.dashArray == "string") {
                            var o = e.options.dashArray.split(/[, ]+/),
                                c = [],
                                d, _;
                            for (_ = 0; _ < o.length; _++) {
                                if (d = Number(o[_]), isNaN(d)) return;
                                c.push(d)
                            }
                            e.options._dashArray = c
                        } else e.options._dashArray = e.options.dashArray
                    },
                    _requestRedraw: function(e) {
                        this._map && (this._extendRedrawBounds(e), this._redrawRequest = this._redrawRequest || Z(this._redraw, this))
                    },
                    _extendRedrawBounds: function(e) {
                        if (e._pxBounds) {
                            var o = (e.options.weight || 0) + 1;
                            this._redrawBounds = this._redrawBounds || new tt, this._redrawBounds.extend(e._pxBounds.min.subtract([o, o])), this._redrawBounds.extend(e._pxBounds.max.add([o, o]))
                        }
                    },
                    _redraw: function() {
                        this._redrawRequest = null, this._redrawBounds && (this._redrawBounds.min._floor(), this._redrawBounds.max._ceil()), this._clear(), this._draw(), this._redrawBounds = null
                    },
                    _clear: function() {
                        var e = this._redrawBounds;
                        if (e) {
                            var o = e.getSize();
                            this._ctx.clearRect(e.min.x, e.min.y, o.x, o.y)
                        } else this._ctx.save(), this._ctx.setTransform(1, 0, 0, 1, 0, 0), this._ctx.clearRect(0, 0, this._container.width, this._container.height), this._ctx.restore()
                    },
                    _draw: function() {
                        var e, o = this._redrawBounds;
                        if (this._ctx.save(), o) {
                            var c = o.getSize();
                            this._ctx.beginPath(), this._ctx.rect(o.min.x, o.min.y, c.x, c.y), this._ctx.clip()
                        }
                        this._drawing = !0;
                        for (var d = this._drawFirst; d; d = d.next) e = d.layer, (!o || e._pxBounds && e._pxBounds.intersects(o)) && e._updatePath();
                        this._drawing = !1, this._ctx.restore()
                    },
                    _updatePoly: function(e, o) {
                        if (this._drawing) {
                            var c, d, _, b, k = e._parts,
                                I = k.length,
                                B = this._ctx;
                            if (I) {
                                for (B.beginPath(), c = 0; c < I; c++) {
                                    for (d = 0, _ = k[c].length; d < _; d++) b = k[c][d], B[d ? "lineTo" : "moveTo"](b.x, b.y);
                                    o && B.closePath()
                                }
                                this._fillStroke(B, e)
                            }
                        }
                    },
                    _updateCircle: function(e) {
                        if (!(!this._drawing || e._empty())) {
                            var o = e._point,
                                c = this._ctx,
                                d = Math.max(Math.round(e._radius), 1),
                                _ = (Math.max(Math.round(e._radiusY), 1) || d) / d;
                            _ !== 1 && (c.save(), c.scale(1, _)), c.beginPath(), c.arc(o.x, o.y / _, d, 0, Math.PI * 2, !1), _ !== 1 && c.restore(), this._fillStroke(c, e)
                        }
                    },
                    _fillStroke: function(e, o) {
                        var c = o.options;
                        c.fill && (e.globalAlpha = c.fillOpacity, e.fillStyle = c.fillColor || c.color, e.fill(c.fillRule || "evenodd")), c.stroke && c.weight !== 0 && (e.setLineDash && e.setLineDash(o.options && o.options._dashArray || []), e.globalAlpha = c.opacity, e.lineWidth = c.weight, e.strokeStyle = c.color, e.lineCap = c.lineCap, e.lineJoin = c.lineJoin, e.stroke())
                    },
                    _onClick: function(e) {
                        for (var o = this._map.mouseEventToLayerPoint(e), c, d, _ = this._drawFirst; _; _ = _.next) c = _.layer, c.options.interactive && c._containsPoint(o) && (!(e.type === "click" || e.type === "preclick") || !this._map._draggableMoved(c)) && (d = c);
                        this._fireEvent(d ?[d] : !1, e)
                    },
                    _onMouseMove: function(e) {
                        if (!(!this._map || this._map.dragging.moving() || this._map._animatingZoom)) {
                            var o = this._map.mouseEventToLayerPoint(e);
                            this._handleMouseHover(e, o)
                        }
                    },
                    _handleMouseOut: function(e) {
                        var o = this._hoveredLayer;
                        o && (ie(this._container, "leaflet-interactive"), this._fireEvent([o], e, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = !1)
                    },
                    _handleMouseHover: function(e, o) {
                        if (!this._mouseHoverThrottled) {
                            for (var c, d, _ = this._drawFirst; _; _ = _.next) c = _.layer, c.options.interactive && c._containsPoint(o) && (d = c);
                            d !== this._hoveredLayer && (this._handleMouseOut(e), d && (pt(this._container, "leaflet-interactive"), this._fireEvent([d], e, "mouseover"), this._hoveredLayer = d)), this._fireEvent(this._hoveredLayer ?[this._hoveredLayer] : !1, e), this._mouseHoverThrottled = !0, setTimeout(l(function() {
                                this._mouseHoverThrottled = !1
                            }, this), 32)
                        }
                    },
                    _fireEvent: function(e, o, c) {
                        this._map._fireDOMEvent(o, c || o.type, e)
                    },
                    _bringToFront: function(e) {
                        var o = e._order;
                        if (o) {
                            var c = o.next,
                                d = o.prev;
                            if (c) c.prev = d;
                            else return;
                            d ? d.next = c : c && (this._drawFirst = c), o.prev = this._drawLast, this._drawLast.next = o, o.next = null, this._drawLast = o, this._requestRedraw(e)
                        }
                    },
                    _bringToBack: function(e) {
                        var o = e._order;
                        if (o) {
                            var c = o.next,
                                d = o.prev;
                            if (d) d.next = c;
                            else return;
                            c ? c.prev = d : d && (this._drawLast = d), o.prev = null, o.next = this._drawFirst, this._drawFirst.prev = o, this._drawFirst = o, this._requestRedraw(e)
                        }
                    }
                });

            function uf(e) {
                return $.canvas ? new lf(e) : null
            }
            var Ws = (function() {
                    try {
                        return document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml"),
                            function(e) {
                                return document.createElement("<lvml:" + e + ' class="lvml">')
                            }
                    } catch {}
                    return function(e) {
                        return document.createElement("<" + e + ' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')
                    }
                })(),
                sy = {
                    _initContainer: function() {
                        this._container = Mt("div", "leaflet-vml-container")
                    },
                    _update: function() {
                        this._map._animatingZoom || (Ci.prototype._update.call(this), this.fire("update"))
                    },
                    _initPath: function(e) {
                        var o = e._container = Ws("shape");
                        pt(o, "leaflet-vml-shape " + (this.options.className || "")), o.coordsize = "1 1", e._path = Ws("path"), o.appendChild(e._path), this._updateStyle(e), this._layers[h(e)] = e
                    },
                    _addPath: function(e) {
                        var o = e._container;
                        this._container.appendChild(o), e.options.interactive && e.addInteractiveTarget(o)
                    },
                    _removePath: function(e) {
                        var o = e._container;
                        Yt(o), e.removeInteractiveTarget(o), delete this._layers[h(e)]
                    },
                    _updateStyle: function(e) {
                        var o = e._stroke,
                            c = e._fill,
                            d = e.options,
                            _ = e._container;
                        _.stroked = !!d.stroke, _.filled = !!d.fill, d.stroke ?(o || (o = e._stroke = Ws("stroke")), _.appendChild(o), o.weight = d.weight + "px", o.color = d.color, o.opacity = d.opacity, d.dashArray ? o.dashStyle = C(d.dashArray) ? d.dashArray.join(" ") : d.dashArray.replace(/( *, *)/g, " ") : o.dashStyle = "", o.endcap = d.lineCap.replace("butt", "flat"), o.joinstyle = d.lineJoin) : o && (_.removeChild(o), e._stroke = null), d.fill ?(c || (c = e._fill = Ws("fill")), _.appendChild(c), c.color = d.fillColor || d.color, c.opacity = d.fillOpacity) : c && (_.removeChild(c), e._fill = null)
                    },
                    _updateCircle: function(e) {
                        var o = e._point.round(),
                            c = Math.round(e._radius),
                            d = Math.round(e._radiusY || c);
                        this._setPath(e, e._empty() ? "M0 0" : "AL " + o.x + "," + o.y + " " + c + "," + d + " 0," + 65535 * 360)
                    },
                    _setPath: function(e, o) {
                        e._path.v = o
                    },
                    _bringToFront: function(e) {
                        Ur(e._container)
                    },
                    _bringToBack: function(e) {
                        Hr(e._container)
                    }
                },
                oa = $.vml ? Ws : Le,
                Us = Ci.extend({
                    _initContainer: function() {
                        this._container = oa("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = oa("g"), this._container.appendChild(this._rootGroup)
                    },
                    _destroyContainer: function() {
                        Yt(this._container), Vt(this._container), delete this._container, delete this._rootGroup, delete this._svgSize
                    },
                    _update: function() {
                        if (!(this._map._animatingZoom && this._bounds)) {
                            Ci.prototype._update.call(this);
                            var e = this._bounds,
                                o = e.getSize(),
                                c = this._container;
                            (!this._svgSize || !this._svgSize.equals(o)) && (this._svgSize = o, c.setAttribute("width", o.x), c.setAttribute("height", o.y)), le(c, e.min), c.setAttribute("viewBox", [e.min.x, e.min.y, o.x, o.y].join(" ")), this.fire("update")
                        }
                    },
                    _initPath: function(e) {
                        var o = e._path = oa("path");
                        e.options.className && pt(o, e.options.className), e.options.interactive && pt(o, "leaflet-interactive"), this._updateStyle(e), this._layers[h(e)] = e
                    },
                    _addPath: function(e) {
                        this._rootGroup || this._initContainer(), this._rootGroup.appendChild(e._path), e.addInteractiveTarget(e._path)
                    },
                    _removePath: function(e) {
                        Yt(e._path), e.removeInteractiveTarget(e._path), delete this._layers[h(e)]
                    },
                    _updatePath: function(e) {
                        e._project(), e._update()
                    },
                    _updateStyle: function(e) {
                        var o = e._path,
                            c = e.options;
                        o && (c.stroke ?(o.setAttribute("stroke", c.color), o.setAttribute("stroke-opacity", c.opacity), o.setAttribute("stroke-width", c.weight), o.setAttribute("stroke-linecap", c.lineCap), o.setAttribute("stroke-linejoin", c.lineJoin), c.dashArray ? o.setAttribute("stroke-dasharray", c.dashArray) : o.removeAttribute("stroke-dasharray"), c.dashOffset ? o.setAttribute("stroke-dashoffset", c.dashOffset) : o.removeAttribute("stroke-dashoffset")) : o.setAttribute("stroke", "none"), c.fill ?(o.setAttribute("fill", c.fillColor || c.color), o.setAttribute("fill-opacity", c.fillOpacity), o.setAttribute("fill-rule", c.fillRule || "evenodd")) : o.setAttribute("fill", "none"))
                    },
                    _updatePoly: function(e, o) {
                        this._setPath(e, Ie(e._parts, o))
                    },
                    _updateCircle: function(e) {
                        var o = e._point,
                            c = Math.max(Math.round(e._radius), 1),
                            d = Math.max(Math.round(e._radiusY), 1) || c,
                            _ = "a" + c + "," + d + " 0 1,0 ",
                            b = e._empty() ? "M0 0" : "M" + (o.x - c) + "," + o.y + _ + c * 2 + ",0 " + _ + -c * 2 + ",0 ";
                        this._setPath(e, b)
                    },
                    _setPath: function(e, o) {
                        e._path.setAttribute("d", o)
                    },
                    _bringToFront: function(e) {
                        Ur(e._path)
                    },
                    _bringToBack: function(e) {
                        Hr(e._path)
                    }
                });
            $.vml && Us.include(sy);

            function cf(e) {
                return $.svg || $.vml ? new Us(e) : null
            }
            Pt.include({
                getRenderer: function(e) {
                    var o = e.options.renderer || this._getPaneRenderer(e.options.pane) || this.options.renderer || this._renderer;
                    return o || (o = this._renderer = this._createRenderer()), this.hasLayer(o) || this.addLayer(o), o
                },
                _getPaneRenderer: function(e) {
                    if (e === "overlayPane" || e === void 0) return !1;
                    var o = this._paneRenderers[e];
                    return o === void 0 && (o = this._createRenderer({
                        pane: e
                    }), this._paneRenderers[e] = o), o
                },
                _createRenderer: function(e) {
                    return this.options.preferCanvas && uf(e) || cf(e)
                }
            });
            var hf = Yr.extend({
                initialize: function(e, o) {
                    Yr.prototype.initialize.call(this, this._boundsToLatLngs(e), o)
                },
                setBounds: function(e) {
                    return this.setLatLngs(this._boundsToLatLngs(e))
                },
                _boundsToLatLngs: function(e) {
                    return e = ht(e), [e.getSouthWest(), e.getNorthWest(), e.getNorthEast(), e.getSouthEast()]
                }
            });

            function oy(e, o) {
                return new hf(e, o)
            }
            Us.create = oa, Us.pointsToPath = Ie, Si.geometryToLayer = Qo, Si.coordsToLatLng = Yl, Si.coordsToLatLngs = ta, Si.latLngToCoords = ql, Si.latLngsToCoords = ea, Si.getFeature = qr, Si.asFeature = na, Pt.mergeOptions({
                boxZoom: !0
            });
            var ff = ii.extend({
                initialize: function(e) {
                    this._map = e, this._container = e._container, this._pane = e._panes.overlayPane, this._resetStateTimeout = 0, e.on("unload", this._destroy, this)
                },
                addHooks: function() {
                    ft(this._container, "mousedown", this._onMouseDown, this)
                },
                removeHooks: function() {
                    Vt(this._container, "mousedown", this._onMouseDown, this)
                },
                moved: function() {
                    return this._moved
                },
                _destroy: function() {
                    Yt(this._pane), delete this._pane
                },
                _resetState: function() {
                    this._resetStateTimeout = 0, this._moved = !1
                },
                _clearDeferredResetState: function() {
                    this._resetStateTimeout !== 0 && (clearTimeout(this._resetStateTimeout), this._resetStateTimeout = 0)
                },
                _onMouseDown: function(e) {
                    if (!e.shiftKey || e.which !== 1 && e.button !== 1) return !1;
                    this._clearDeferredResetState(), this._resetState(), Is(), Al(), this._startPoint = this._map.mouseEventToContainerPoint(e), ft(document, {
                        contextmenu: pr,
                        mousemove: this._onMouseMove,
                        mouseup: this._onMouseUp,
                        keydown: this._onKeyDown
                    }, this)
                },
                _onMouseMove: function(e) {
                    this._moved || (this._moved = !0, this._box = Mt("div", "leaflet-zoom-box", this._container), pt(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(e);
                    var o = new tt(this._point, this._startPoint),
                        c = o.getSize();
                    le(this._box, o.min), this._box.style.width = c.x + "px", this._box.style.height = c.y + "px"
                },
                _finish: function() {
                    this._moved && (Yt(this._box), ie(this._container, "leaflet-crosshair")), Ns(), Rl(), Vt(document, {
                        contextmenu: pr,
                        mousemove: this._onMouseMove,
                        mouseup: this._onMouseUp,
                        keydown: this._onKeyDown
                    }, this)
                },
                _onMouseUp: function(e) {
                    if (!(e.which !== 1 && e.button !== 1) && (this._finish(), !!this._moved)) {
                        this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(l(this._resetState, this), 0);
                        var o = new zt(this._map.containerPointToLatLng(this._startPoint), this._map.containerPointToLatLng(this._point));
                        this._map.fitBounds(o).fire("boxzoomend", {
                            boxZoomBounds: o
                        })
                    }
                },
                _onKeyDown: function(e) {
                    e.keyCode === 27 && (this._finish(), this._clearDeferredResetState(), this._resetState())
                }
            });
            Pt.addInitHook("addHandler", "boxZoom", ff), Pt.mergeOptions({
                doubleClickZoom: !0
            });
            var df = ii.extend({
                addHooks: function() {
                    this._map.on("dblclick", this._onDoubleClick, this)
                },
                removeHooks: function() {
                    this._map.off("dblclick", this._onDoubleClick, this)
                },
                _onDoubleClick: function(e) {
                    var o = this._map,
                        c = o.getZoom(),
                        d = o.options.zoomDelta,
                        _ = e.originalEvent.shiftKey ? c - d : c + d;
                    o.options.doubleClickZoom === "center" ? o.setZoom(_) : o.setZoomAround(e.containerPoint, _)
                }
            });
            Pt.addInitHook("addHandler", "doubleClickZoom", df), Pt.mergeOptions({
                dragging: !0,
                inertia: !0,
                inertiaDeceleration: 3400,
                inertiaMaxSpeed: 1 / 0,
                easeLinearity: .2,
                worldCopyJump: !1,
                maxBoundsViscosity: 0
            });
            var pf = ii.extend({
                addHooks: function() {
                    if (!this._draggable) {
                        var e = this._map;
                        this._draggable = new Vi(e._mapPane, e._container), this._draggable.on({
                            dragstart: this._onDragStart,
                            drag: this._onDrag,
                            dragend: this._onDragEnd
                        }, this), this._draggable.on("predrag", this._onPreDragLimit, this), e.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), e.on("zoomend", this._onZoomEnd, this), e.whenReady(this._onZoomEnd, this))
                    }
                    pt(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = []
                },
                removeHooks: function() {
                    ie(this._map._container, "leaflet-grab"), ie(this._map._container, "leaflet-touch-drag"), this._draggable.disable()
                },
                moved: function() {
                    return this._draggable && this._draggable._moved
                },
                moving: function() {
                    return this._draggable && this._draggable._moving
                },
                _onDragStart: function() {
                    var e = this._map;
                    if (e._stop(), this._map.options.maxBounds && this._map.options.maxBoundsViscosity) {
                        var o = ht(this._map.options.maxBounds);
                        this._offsetLimit = Ct(this._map.latLngToContainerPoint(o.getNorthWest()).multiplyBy(-1), this._map.latLngToContainerPoint(o.getSouthEast()).multiplyBy(-1).add(this._map.getSize())), this._viscosity = Math.min(1, Math.max(0, this._map.options.maxBoundsViscosity))
                    } else this._offsetLimit = null;
                    e.fire("movestart").fire("dragstart"), e.options.inertia && (this._positions = [], this._times = [])
                },
                _onDrag: function(e) {
                    if (this._map.options.inertia) {
                        var o = this._lastTime = +new Date,
                            c = this._lastPos = this._draggable._absPos || this._draggable._newPos;
                        this._positions.push(c), this._times.push(o), this._prunePositions(o)
                    }
                    this._map.fire("move", e).fire("drag", e)
                },
                _prunePositions: function(e) {
                    for (; this._positions.length > 1 && e - this._times[0] > 50;) this._positions.shift(), this._times.shift()
                },
                _onZoomEnd: function() {
                    var e = this._map.getSize().divideBy(2),
                        o = this._map.latLngToLayerPoint([0, 0]);
                    this._initialWorldOffset = o.subtract(e).x, this._worldWidth = this._map.getPixelWorldBounds().getSize().x
                },
                _viscousLimit: function(e, o) {
                    return e - (e - o) * this._viscosity
                },
                _onPreDragLimit: function() {
                    if (!(!this._viscosity || !this._offsetLimit)) {
                        var e = this._draggable._newPos.subtract(this._draggable._startPos),
                            o = this._offsetLimit;
                        e.x < o.min.x && (e.x = this._viscousLimit(e.x, o.min.x)), e.y < o.min.y && (e.y = this._viscousLimit(e.y, o.min.y)), e.x > o.max.x && (e.x = this._viscousLimit(e.x, o.max.x)), e.y > o.max.y && (e.y = this._viscousLimit(e.y, o.max.y)), this._draggable._newPos = this._draggable._startPos.add(e)
                    }
                },
                _onPreDragWrap: function() {
                    var e = this._worldWidth,
                        o = Math.round(e / 2),
                        c = this._initialWorldOffset,
                        d = this._draggable._newPos.x,
                        _ = (d - o + c) % e + o - c,
                        b = (d + o + c) % e - o - c,
                        k = Math.abs(_ + c) < Math.abs(b + c) ? _ : b;
                    this._draggable._absPos = this._draggable._newPos.clone(), this._draggable._newPos.x = k
                },
                _onDragEnd: function(e) {
                    var o = this._map,
                        c = o.options,
                        d = !c.inertia || e.noInertia || this._times.length < 2;
                    if (o.fire("dragend", e), d) o.fire("moveend");
                    else {
                        this._prunePositions(+new Date);
                        var _ = this._lastPos.subtract(this._positions[0]),
                            b = (this._lastTime - this._times[0]) / 1e3,
                            k = c.easeLinearity,
                            I = _.multiplyBy(k / b),
                            B = I.distanceTo([0, 0]),
                            W = Math.min(c.inertiaMaxSpeed, B),
                            q = I.multiplyBy(W / B),
                            at = W / (c.inertiaDeceleration * k),
                            vt = q.multiplyBy(-at / 2).round();
                        !vt.x && !vt.y ? o.fire("moveend") : (vt = o._limitOffset(vt, o.options.maxBounds), Z(function() {
                            o.panBy(vt, {
                                duration: at,
                                easeLinearity: k,
                                noMoveStart: !0,
                                animate: !0
                            })
                        }))
                    }
                }
            });
            Pt.addInitHook("addHandler", "dragging", pf), Pt.mergeOptions({
                keyboard: !0,
                keyboardPanDelta: 80
            });
            var mf = ii.extend({
                keyCodes: {
                    left: [37],
                    right: [39],
                    down: [40],
                    up: [38],
                    zoomIn: [187, 107, 61, 171],
                    zoomOut: [189, 109, 54, 173]
                },
                initialize: function(e) {
                    this._map = e, this._setPanDelta(e.options.keyboardPanDelta), this._setZoomDelta(e.options.zoomDelta)
                },
                addHooks: function() {
                    var e = this._map._container;
                    e.tabIndex <= 0 && (e.tabIndex = "0"), ft(e, {
                        focus: this._onFocus,
                        blur: this._onBlur,
                        mousedown: this._onMouseDown
                    }, this), this._map.on({
                        focus: this._addHooks,
                        blur: this._removeHooks
                    }, this)
                },
                removeHooks: function() {
                    this._removeHooks(), Vt(this._map._container, {
                        focus: this._onFocus,
                        blur: this._onBlur,
                        mousedown: this._onMouseDown
                    }, this), this._map.off({
                        focus: this._addHooks,
                        blur: this._removeHooks
                    }, this)
                },
                _onMouseDown: function() {
                    if (!this._focused) {
                        var e = document.body,
                            o = document.documentElement,
                            c = e.scrollTop || o.scrollTop,
                            d = e.scrollLeft || o.scrollLeft;
                        this._map._container.focus(), window.scrollTo(d, c)
                    }
                },
                _onFocus: function() {
                    this._focused = !0, this._map.fire("focus")
                },
                _onBlur: function() {
                    this._focused = !1, this._map.fire("blur")
                },
                _setPanDelta: function(e) {
                    var o = this._panKeys = {},
                        c = this.keyCodes,
                        d, _;
                    for (d = 0, _ = c.left.length; d < _; d++) o[c.left[d]] = [-1 * e, 0];
                    for (d = 0, _ = c.right.length; d < _; d++) o[c.right[d]] = [e, 0];
                    for (d = 0, _ = c.down.length; d < _; d++) o[c.down[d]] = [0, e];
                    for (d = 0, _ = c.up.length; d < _; d++) o[c.up[d]] = [0, -1 * e]
                },
                _setZoomDelta: function(e) {
                    var o = this._zoomKeys = {},
                        c = this.keyCodes,
                        d, _;
                    for (d = 0, _ = c.zoomIn.length; d < _; d++) o[c.zoomIn[d]] = e;
                    for (d = 0, _ = c.zoomOut.length; d < _; d++) o[c.zoomOut[d]] = -e
                },
                _addHooks: function() {
                    ft(document, "keydown", this._onKeyDown, this)
                },
                _removeHooks: function() {
                    Vt(document, "keydown", this._onKeyDown, this)
                },
                _onKeyDown: function(e) {
                    if (!(e.altKey || e.ctrlKey || e.metaKey)) {
                        var o = e.keyCode,
                            c = this._map,
                            d;
                        if (o in this._panKeys) {
                            if (!c._panAnim || !c._panAnim._inProgress)
                                if (d = this._panKeys[o], e.shiftKey && (d = E(d).multiplyBy(3)), c.options.maxBounds && (d = c._limitOffset(E(d), c.options.maxBounds)), c.options.worldCopyJump) {
                                    var _ = c.wrapLatLng(c.unproject(c.project(c.getCenter()).add(d)));
                                    c.panTo(_)
                                } else c.panBy(d)
                        } else if (o in this._zoomKeys) c.setZoom(c.getZoom() + (e.shiftKey ? 3 : 1) * this._zoomKeys[o]);
                        else if (o === 27 && c._popup && c._popup.options.closeOnEscapeKey) c.closePopup();
                        else return;
                        pr(e)
                    }
                }
            });
            Pt.addInitHook("addHandler", "keyboard", mf), Pt.mergeOptions({
                scrollWheelZoom: !0,
                wheelDebounceTime: 40,
                wheelPxPerZoomLevel: 60
            });
            var _f = ii.extend({
                addHooks: function() {
                    ft(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0
                },
                removeHooks: function() {
                    Vt(this._map._container, "wheel", this._onWheelScroll, this)
                },
                _onWheelScroll: function(e) {
                    var o = Bh(e),
                        c = this._map.options.wheelDebounceTime;
                    this._delta += o, this._lastMousePos = this._map.mouseEventToContainerPoint(e), this._startTime || (this._startTime = +new Date);
                    var d = Math.max(c - (+new Date - this._startTime), 0);
                    clearTimeout(this._timer), this._timer = setTimeout(l(this._performZoom, this), d), pr(e)
                },
                _performZoom: function() {
                    var e = this._map,
                        o = e.getZoom(),
                        c = this._map.options.zoomSnap || 0;
                    e._stop();
                    var d = this._delta / (this._map.options.wheelPxPerZoomLevel * 4),
                        _ = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(d)))) / Math.LN2,
                        b = c ? Math.ceil(_ / c) * c : _,
                        k = e._limitZoom(o + (this._delta > 0 ? b : -b)) - o;
                    this._delta = 0, this._startTime = null, k && (e.options.scrollWheelZoom === "center" ? e.setZoom(o + k) : e.setZoomAround(this._lastMousePos, o + k))
                }
            });
            Pt.addInitHook("addHandler", "scrollWheelZoom", _f);
            var ay = 600;
            Pt.mergeOptions({
                tapHold: $.touchNative && $.safari && $.mobile,
                tapTolerance: 15
            });
            var gf = ii.extend({
                addHooks: function() {
                    ft(this._map._container, "touchstart", this._onDown, this)
                },
                removeHooks: function() {
                    Vt(this._map._container, "touchstart", this._onDown, this)
                },
                _onDown: function(e) {
                    if (clearTimeout(this._holdTimeout), e.touches.length === 1) {
                        var o = e.touches[0];
                        this._startPos = this._newPos = new U(o.clientX, o.clientY), this._holdTimeout = setTimeout(l(function() {
                            this._cancel(), this._isTapValid() && (ft(document, "touchend", Ee), ft(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", o))
                        }, this), ay), ft(document, "touchend touchcancel contextmenu", this._cancel, this), ft(document, "touchmove", this._onMove, this)
                    }
                },
                _cancelClickPrevent: function e() {
                    Vt(document, "touchend", Ee), Vt(document, "touchend touchcancel", e)
                },
                _cancel: function() {
                    clearTimeout(this._holdTimeout), Vt(document, "touchend touchcancel contextmenu", this._cancel, this), Vt(document, "touchmove", this._onMove, this)
                },
                _onMove: function(e) {
                    var o = e.touches[0];
                    this._newPos = new U(o.clientX, o.clientY)
                },
                _isTapValid: function() {
                    return this._newPos.distanceTo(this._startPos) <= this._map.options.tapTolerance
                },
                _simulateEvent: function(e, o) {
                    var c = new MouseEvent(e, {
                        bubbles: !0,
                        cancelable: !0,
                        view: window,
                        screenX: o.screenX,
                        screenY: o.screenY,
                        clientX: o.clientX,
                        clientY: o.clientY
                    });
                    c._simulated = !0, o.target.dispatchEvent(c)
                }
            });
            Pt.addInitHook("addHandler", "tapHold", gf), Pt.mergeOptions({
                touchZoom: $.touch,
                bounceAtZoomLimits: !0
            });
            var vf = ii.extend({
                addHooks: function() {
                    pt(this._map._container, "leaflet-touch-zoom"), ft(this._map._container, "touchstart", this._onTouchStart, this)
                },
                removeHooks: function() {
                    ie(this._map._container, "leaflet-touch-zoom"), Vt(this._map._container, "touchstart", this._onTouchStart, this)
                },
                _onTouchStart: function(e) {
                    var o = this._map;
                    if (!(!e.touches || e.touches.length !== 2 || o._animatingZoom || this._zooming)) {
                        var c = o.mouseEventToContainerPoint(e.touches[0]),
                            d = o.mouseEventToContainerPoint(e.touches[1]);
                        this._centerPoint = o.getSize()._divideBy(2), this._startLatLng = o.containerPointToLatLng(this._centerPoint), o.options.touchZoom !== "center" && (this._pinchStartLatLng = o.containerPointToLatLng(c.add(d)._divideBy(2))), this._startDist = c.distanceTo(d), this._startZoom = o.getZoom(), this._moved = !1, this._zooming = !0, o._stop(), ft(document, "touchmove", this._onTouchMove, this), ft(document, "touchend touchcancel", this._onTouchEnd, this), Ee(e)
                    }
                },
                _onTouchMove: function(e) {
                    if (!(!e.touches || e.touches.length !== 2 || !this._zooming)) {
                        var o = this._map,
                            c = o.mouseEventToContainerPoint(e.touches[0]),
                            d = o.mouseEventToContainerPoint(e.touches[1]),
                            _ = c.distanceTo(d) / this._startDist;
                        if (this._zoom = o.getScaleZoom(_, this._startZoom), !o.options.bounceAtZoomLimits && (this._zoom < o.getMinZoom() && _ < 1 || this._zoom > o.getMaxZoom() && _ > 1) && (this._zoom = o._limitZoom(this._zoom)), o.options.touchZoom === "center") {
                            if (this._center = this._startLatLng, _ === 1) return
                        } else {
                            var b = c._add(d)._divideBy(2)._subtract(this._centerPoint);
                            if (_ === 1 && b.x === 0 && b.y === 0) return;
                            this._center = o.unproject(o.project(this._pinchStartLatLng, this._zoom).subtract(b), this._zoom)
                        }
                        this._moved || (o._moveStart(!0, !1), this._moved = !0), F(this._animRequest);
                        var k = l(o._move, o, this._center, this._zoom, {
                            pinch: !0,
                            round: !1
                        }, void 0);
                        this._animRequest = Z(k, this, !0), Ee(e)
                    }
                },
                _onTouchEnd: function() {
                    if (!this._moved || !this._zooming) {
                        this._zooming = !1;
                        return
                    }
                    this._zooming = !1, F(this._animRequest), Vt(document, "touchmove", this._onTouchMove, this), Vt(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom))
                }
            });
            Pt.addInitHook("addHandler", "touchZoom", vf), Pt.BoxZoom = ff, Pt.DoubleClickZoom = df, Pt.Drag = pf, Pt.Keyboard = mf, Pt.ScrollWheelZoom = _f, Pt.TapHold = gf, Pt.TouchZoom = vf, i.Bounds = tt, i.Browser = $, i.CRS = kt, i.Canvas = lf, i.Circle = $l, i.CircleMarker = Jo, i.Class = Y, i.Control = Yn, i.DivIcon = sf, i.DivOverlay = ri, i.DomEvent = Sv, i.DomUtil = Tv, i.Draggable = Vi, i.Evented = Q, i.FeatureGroup = Ti, i.GeoJSON = Si, i.GridLayer = Zs, i.Handler = ii, i.Icon = $r, i.ImageOverlay = ia, i.LatLng = lt, i.LatLngBounds = zt, i.Layer = qn, i.LayerGroup = Gr, i.LineUtil = jv, i.Map = Pt, i.Marker = Ko, i.Mixin = Rv, i.Path = Fi, i.Point = U, i.PolyUtil = Dv, i.Polygon = Yr, i.Polyline = Pi, i.Popup = ra, i.PosAnimation = Vh, i.Projection = Bv, i.Rectangle = hf, i.Renderer = Ci, i.SVG = Us, i.SVGOverlay = rf, i.TileLayer = Xr, i.Tooltip = sa, i.Transformation = pe, i.Util = K, i.VideoOverlay = nf, i.bind = l, i.bounds = Ct, i.canvas = uf, i.circle = $v, i.circleMarker = Gv, i.control = Bs, i.divIcon = ny, i.extend = s, i.featureGroup = Wv, i.geoJSON = ef, i.geoJson = Xv, i.gridLayer = iy, i.icon = Uv, i.imageOverlay = Kv, i.latLng = ot, i.latLngBounds = ht, i.layerGroup = Zv, i.map = Cv, i.marker = Hv, i.point = E, i.polygon = qv, i.polyline = Yv, i.popup = ty, i.rectangle = oy, i.setOptions = y, i.stamp = h, i.svg = cf, i.svgOverlay = Qv, i.tileLayer = of , i.tooltip = ey, i.transformation = ee, i.version = r, i.videoOverlay = Jv;
            var ly = window.L;
            i.noConflict = function() {
                return window.L = ly, this
            }, window.L = i
        }))
    })(ro, ro.exports)), ro.exports
}
var iC = nC();
const ns = vy(iC),
    rC = "/all-invite/vrindavan/resources/art/peacock-map-pin-v5.webp";

function sC({
    events: n,
    selectedId: t,
    onSelect: i,
    language: r
}) {
    const {
        t: s
    } = oe(), a = A.useRef(null), l = A.useRef(new Map), u = A.useRef(i);
    u.current = i;
    const [h, f] = A.useState(!1);
    return A.useEffect(() => {
        const p = new IntersectionObserver(([m]) => {
            m.isIntersecting && (f(!0), p.disconnect())
        });
        return p.observe(a.current), () => p.disconnect()
    }, []), A.useEffect(() => {
        if (!h) return;
        const p = ns.map(a.current, {
            scrollWheelZoom: !1,
            attributionControl: !0,
            zoomControl: !1
        });
        ns.control.zoom({
            position: "bottomleft",
            zoomInTitle: s("maps.zoomIn"),
            zoomOutTitle: s("maps.zoomOut")
        }).addTo(p), ns.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 19
        }).addTo(p);
        const m = ns.latLngBounds(n.map(y => y.coordinates)),
            g = () => {
                p.invalidateSize(), p.fitBounds(m, {
                    padding: [30, 42],
                    maxZoom: 13
                })
            },
            v = l.current;
        for (const y of n) {
            const T = il(y, r),
                S = ns.icon({
                    iconUrl: rC,
                    iconSize: [38, 44],
                    iconAnchor: [19, 42],
                    popupAnchor: [0, -38],
                    className: "peacock-venue-marker"
                }),
                M = document.createElement("div"),
                C = document.createElement("strong");
            C.textContent = T;
            const P = document.createElement("span");
            P.textContent = (r === "hi" ? y.venueHi ?? y.venue : y.venue) ?? y.address, M.className = "venue-map-popup", M.append(C, P);
            const R = ns.marker(y.coordinates, {
                icon: S,
                title: `${T} · ${y.venue}`,
                alt: T,
                keyboard: !0
            }).addTo(p).bindPopup(M, {
                closeButton: !1,
                autoPan: !1
            });
            R.on("click", () => u.current(y.id)), v.set(y.id, R)
        }
        g();
        const x = new ResizeObserver(g);
        return x.observe(a.current), () => {
            x.disconnect(), v.clear(), p.remove()
        }
    }, [n, r, h]), A.useEffect(() => {
        l.current.forEach((p, m) => {
            var g;
            (g = p.getElement()) == null || g.classList.toggle("venue-marker-selected", m === t), p.setZIndexOffset(m === t ? 500 : 0), m !== t && p.closePopup()
        })
    }, [t, r, h]), w.jsx("div", {
        className: "themed-venue-map",
        ref: a,
        role: "region",
        "aria-label": s("maps.region")
    })
}

function oC(n) {
    if (n.events.every(r => Array.isArray(r.coordinates) && r.coordinates.length === 2 && r.coordinates.every(Number.isFinite))) return w.jsx(sC, { ...n
    });
    const i = n.events.find(r => r.id === n.selectedId) || n.events[0];
    return w.jsx("iframe", {
        className: "themed-venue-map",
        title: "Event venue map",
        src: RT(i),
        loading: "lazy",
        style: {
            border: 0,
            width: "100%"
        }
    })
}

function aC() {
    const [n, t] = A.useState(et.events[0].id), {
        language: i,
        t: r
    } = oe(), s = et.events.find(({
        id: a
    }) => a === n);
    return w.jsx("section", {
        id: "venues",
        className: "hindu-venues px-6 text-center",
        "aria-labelledby": "venues-title",
        children: w.jsxs(At.div, {
            className: "hindu-venues-inner",
            initial: {
                opacity: 0,
                y: 18
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .6
            },
            children: [w.jsx("h2", {
                id: "venues-title",
                className: "font-display text-5xl md:text-7xl",
                children: r("maps.title")
            }), w.jsx("p", {
                className: "hindu-map-intro font-body",
                children: r("maps.subtitle")
            }), w.jsxs("div", {
                className: "hindu-map-card",
                children: [w.jsx("img", {
                    className: "venue-painted-border",
                    src: "/all-invite/vrindavan/resources/art/venue-frame-v4.webp",
                    alt: "",
                    "aria-hidden": "true",
                    loading: "lazy"
                }), w.jsx("label", {
                    htmlFor: "venue-event",
                    className: "hindu-map-label",
                    children: r("maps.label")
                }), w.jsxs("div", {
                    className: "hindu-map-select",
                    children: [w.jsx("select", {
                        id: "venue-event",
                        value: n,
                        onChange: a => t(a.target.value),
                        children: et.events.map(a => w.jsx("option", {
                            value: a.id,
                            children: il(a, i)
                        }, a.id))
                    }), w.jsx(T_, {
                        size: 18,
                        "aria-hidden": "true"
                    })]
                }), w.jsx(oC, {
                    events: et.events,
                    selectedId: n,
                    onSelect: t,
                    language: i
                }), w.jsx("nav", {
                    className: "venue-event-chips",
                    "aria-label": r("maps.label"),
                    children: et.events.map(a => w.jsx("button", {
                        type: "button",
                        "aria-pressed": n === a.id,
                        onClick: () => t(a.id),
                        children: il(a, i)
                    }, a.id))
                }), w.jsxs("div", {
                    className: "hindu-map-details",
                    "aria-live": "polite",
                    children: [w.jsxs("h3", {
                        className: "font-display",
                        children: [w.jsx("img", {
                            className: "venue-title-pin",
                            src: "/all-invite/vrindavan/resources/art/peacock-map-pin-v5.webp",
                            alt: "",
                            "aria-hidden": "true"
                        }), (i === "hi" ? s.venueHi ?? s.venue : s.venue) ?? s.address]
                    }), w.jsx("p", {
                        children: s.address
                    }), w.jsxs("p", {
                        children: [$_(s, et.date, i, {
                            weekday: "long"
                        }), " ·", " ", lh(s.time, i)]
                    })]
                }), w.jsx("div", {
                    className: "hindu-map-actions",
                    children: w.jsx("a", {
                        href: q_(s),
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: r("maps.open")
                    })
                })]
            })]
        })
    })
}
const lC = "/all-invite/vrindavan/resources/art/family-frame-overlay-v8.webp",
    uC = "/all-invite/vrindavan/resources/art/peacock-garland-v3.webp",
    cC = "/all-invite/vrindavan/resources/assets/textura-oliva-ext.webp",
    Rp = "/all-invite/vrindavan/resources/assets/arco-oliva-mask.webp",
    hC = "/all-invite/vrindavan/resources/assets/petalo-1.webp",
    fC = "/all-invite/vrindavan/resources/assets/petalo-2.webp",
    dC = "/all-invite/vrindavan/resources/assets/petalo-3.webp",
    pC = "/all-invite/vrindavan/resources/art/family-peacock-transition-v7.webp",
    mC = [hC, fC, dC, "/all-invite/vrindavan/resources/art/peacock-feather-fall-v3.webp"],
    _C = [{
        left: "12%",
        size: 24,
        fall: 14,
        sway: 3.2,
        delay: 0,
        src: 0
    }, {
        left: "26%",
        size: 20,
        fall: 17,
        sway: 2.6,
        delay: 4.5,
        src: 1
    }, {
        left: "38%",
        size: 20,
        fall: 15,
        sway: 3.8,
        delay: 8,
        src: 2
    }, {
        left: "50%",
        size: 22,
        fall: 18,
        sway: 3,
        delay: 2,
        src: 0
    }, {
        left: "62%",
        size: 34,
        fall: 14.5,
        sway: 3.4,
        delay: 10.5,
        src: 3
    }, {
        left: "74%",
        size: 26,
        fall: 17.5,
        sway: 2.8,
        delay: 6.5,
        src: 2
    }, {
        left: "86%",
        size: 20,
        fall: 15.5,
        sway: 3.6,
        delay: 12.5,
        src: 0
    }];

function gC() {
    const {
        t: n,
        language: t
    } = oe();
    return w.jsx("section", {
        id: "families",
        className: "families-section px-6 overflow-hidden",
        children: w.jsx("div", {
            className: "mx-auto max-w-3xl text-center",
            children: w.jsx("div", {
                className: "relative left-1/2 w-[116vw] max-w-none -translate-x-1/2 md:left-0 md:mx-auto md:w-full md:max-w-[520px] md:-translate-x-0",
                children: w.jsxs(At.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .6
                    },
                    className: "relative",
                    children: [w.jsx("div", {
                        "aria-hidden": !0,
                        className: "family-extension pointer-events-none absolute left-1/2 -top-[46px] -z-10 h-[40vw] w-[120vw] max-w-none -translate-x-1/2 -translate-y-[45%] overflow-hidden md:-top-[52px] md:h-[180px] md:w-[540px]",
                        style: {
                            WebkitMaskImage: `url(${Rp})`,
                            maskImage: `url(${Rp})`,
                            WebkitMaskSize: "100% 100%",
                            maskSize: "100% 100%",
                            WebkitMaskRepeat: "no-repeat",
                            maskRepeat: "no-repeat"
                        },
                        children: w.jsx("img", {
                            src: cC,
                            alt: "",
                            "aria-hidden": "true",
                            className: "absolute left-[1.67%] top-[-173.6%] w-[96.67%] select-none md:left-[1.85%] md:top-[-172.6%] md:w-[96.3%]"
                        })
                    }), w.jsx("div", {
                        className: "family-panel-sheet",
                        children: w.jsx("img", {
                            src: lC,
                            alt: "",
                            "aria-hidden": "true",
                            loading: "lazy",
                            className: "family-panel-art pointer-events-none block h-[157vw] w-full object-cover object-top arch-top md:h-[700px]"
                        })
                    }), w.jsx("img", {
                        src: uC,
                        alt: "",
                        "aria-hidden": "true",
                        loading: "lazy",
                        className: "family-top-feathers pointer-events-none absolute left-1/2 -top-[46px] z-10 w-[120vw] max-w-none -translate-x-1/2 -translate-y-[45%] md:-top-[52px] md:w-[540px]"
                    }), w.jsx("div", {
                        "aria-hidden": !0,
                        className: "pointer-events-none absolute inset-0 z-[1] overflow-hidden",
                        children: _C.map((i, r) => w.jsx("div", {
                            className: "feather-fall absolute top-0",
                            style: {
                                left: i.left,
                                animationDuration: `${i.fall}s`,
                                animationDelay: `${i.delay}s`
                            },
                            children: w.jsx("img", {
                                src: mC[i.src],
                                alt: "",
                                className: "feather-sway block select-none",
                                style: {
                                    width: i.size,
                                    animationDuration: `${i.sway}s`,
                                    animationDelay: `${i.delay*.7}s`
                                }
                            })
                        }, r))
                    }), w.jsx("img", {
                        src: pC,
                        alt: "",
                        "aria-hidden": "true",
                        loading: "lazy",
                        className: "family-bottom-feathers pointer-events-none absolute bottom-0 left-1/2 z-[5] w-[126vw] max-w-none -translate-x-1/2 translate-y-[62%] select-none md:w-[560px]"
                    }), w.jsx("div", {
                        className: "ls-fam-area absolute inset-x-[23%] top-[22.5vw] bottom-[32.8vw] z-10 flex flex-col items-center justify-center text-center md:top-[101px] md:bottom-[144px]",
                        children: w.jsxs("div", {
                            children: [w.jsx("p", { className: "ls-fam-kicker font-body", children: n("families.kicker") }),
                                w.jsxs("h3", { className: "ls-fam-title title-on-olive font-display", children: [
                                    w.jsx("span", { className: "block", children: n("dress.cruiseTitle") }),
                                    w.jsx("span", { className: "block", children: n("dress.cruiseTitle2") })] }),
                                w.jsxs("div", { className: "ls-fam-family", children: [
                                    w.jsx("p", { className: "ls-fam-name font-display", children: n("families.groomFamily") }),
                                    w.jsx("p", { className: "ls-fam-parents font-body", children: n("families.groomParents") })] }),
                                w.jsx("p", { className: "ls-fam-amp font-display", "aria-hidden": "true", children: "✦" }),
                                w.jsxs("div", { className: "ls-fam-family", children: [
                                    w.jsx("p", { className: "ls-fam-name font-display", children: n("families.brideFamily") }),
                                    w.jsx("p", { className: "ls-fam-parents font-body", children: n("families.brideParents") })] }),
                                w.jsx("p", { className: "ls-fam-welcome font-body", children: n("families.welcome") })]
                        })
                    })]
                })
            })
        })
    })
}

function LsCouplePhotos() {
    const { t: p } = oe(), photos = et.couplePhotos || [];
    return w.jsxs("section", {
        id: "couple-photos",
        className: "ls-couple px-6",
        children: [w.jsx("p", { className: "ls-couple-kicker font-body", children: p("photos.kicker") }),
            w.jsx("h2", { className: "ls-couple-title font-display", children: p("photos.title") }),
            w.jsx("img", { className: "ls-couple-divider", src: "/all-invite/vrindavan/resources/art/lotus-divider-v2.webp", alt: "", "aria-hidden": "true", loading: "lazy" }),
            w.jsx("div", { className: "ls-couple-grid", children: photos.map((ph, i) => w.jsx(At.figure, {
                className: "ls-couple-frame",
                initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: !0, amount: .25 },
                transition: { duration: .7, delay: i * .12 },
                children: w.jsx("img", { src: ph.src, alt: p(ph.altKey), loading: "lazy", width: ph.width, height: ph.height })
            }, ph.src)) }),
            w.jsx("p", { className: "ls-couple-caption font-body", children: p("photos.caption") })]
    })
}
function vC() {
    const {
        sections: n,
        features: t
    } = wy(et), [i, r] = A.useState(!n.intro), [s, a] = A.useState(!1), [l, u] = A.useState(!1), h = A.useRef(null), {
        details: f,
        t: p
    } = oe(), [m, g] = f.names;
    A.useEffect(() => {
        if (i) return;
        const y = document.body.style.overflow;
        return document.body.style.overflow = "hidden", () => {
            document.body.style.overflow = y
        }
    }, [i]);

    function v() {
        const y = h.current;
        !t.music || !y || (y.volume = .5, y.play().catch(() => a(!1)))
    }

    function x() {
        h.current.paused ? v() : h.current.pause()
    }
    return w.jsxs(w.Fragment, {
        children: [i && w.jsxs("main", {
            className: "bg-background text-foreground overflow-x-hidden",
            children: [t.languageSwitch && w.jsx(sP, {}), n.hero && w.jsx(OT, {
                name1: m,
                name2: g,
                onStarted: () => u(!0)
            }), n.countdown && w.jsx(zT, {}), n.story && w.jsx(BT, {
                name1: m,
                name2: g
            }), n.celebration && w.jsxs(w.Fragment, {
                children: [w.jsxs(VT, {
                    children: [w.jsx(ZT, {}), w.jsx(HT, {})]
                }), w.jsx(UT, {})]
            }), n.schedule && w.jsxs(w.Fragment, {
                children: [w.jsx(XT, {}), w.jsx(KT, {})]
            }), n.wardrobe && w.jsx(tC, {}), (et.couplePhotos || []).length > 0 && w.jsx(LsCouplePhotos, {}), n.families && w.jsx(gC, {}), n.venues && w.jsx(aC, {}), n.rsvp && w.jsxs(w.Fragment, {
                children: [w.jsx("div", {
                    className: "rsvp-still-life",
                    children: w.jsx("img", {
                        src: "/all-invite/vrindavan/resources/art/rsvp-urli-v2.webp",
                        alt: p("art.rsvpAlt"),
                        loading: "lazy"
                    })
                }), w.jsx(nP, {})]
            }), n.footer && w.jsx(rP, {
                name1: m,
                name2: g
            })]
        }), w.jsx(s_, {
            children: !i && w.jsx(dP, {
                onEnter: () => r(!0),
                onStartMusic: v,
                showHeroCopy: n.hero
            }, "envelope")
        }), t.music && w.jsx("audio", {
            ref: h,
            src: et.media.music,
            preload: "none",
            loop: !0,
            onPlay: () => a(!0),
            onPause: () => a(!1)
        }), i && w.jsxs(w.Fragment, {
            children: [t.music && w.jsx(IT, {
                isMuted: !s,
                onToggle: x
            }), t.autoScroll && w.jsx(aP, {
                autoStartWhen: l || !n.hero || !et.media.heroVideo
            })]
        })]
    })
}

function wC() {
    const [n, t] = A.useState(() => window.innerWidth >= 768), i = new URLSearchParams(window.location.search).has("invitation-frame");
    if (A.useEffect(() => {
            const r = window.matchMedia("(min-width: 768px)"),
                s = () => t(r.matches);
            return r.addEventListener("change", s), () => r.removeEventListener("change", s)
        }, []), n && !i) {
        const r = new URL(window.location.href);
        return r.searchParams.set("invitation-frame", "1"), w.jsx("div", {
            className: "desktop-invitation-shell",
            children: w.jsx("iframe", {
                className: "desktop-invitation-frame",
                src: r.href,
                title: et.copy[et.languages[0].code]["app.frameTitle"],
                allow: "autoplay"
            })
        })
    }
    return w.jsx(mb, {
        reducedMotion: "user",
        children: w.jsx(w1, {
            children: w.jsx(vC, {})
        })
    })
}
export {
    wC as
    default
};