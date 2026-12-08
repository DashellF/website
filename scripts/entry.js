var Mg = Object.defineProperty;
var Sg = (n, e, t) => e in n ? Mg(n, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: t
}) : n[e] = t;
var Ye = (n, e, t) => (Sg(n, typeof e != "symbol" ? e + "" : e, t),
t);
function Fc(n, e) {
    const t = Object.create(null)
      , i = n.split(",");
    for (let r = 0; r < i.length; r++)
        t[i[r]] = !0;
    return e ? r => !!t[r.toLowerCase()] : r => !!t[r]
}
const rt = {}
  , Sr = []
  , yn = () => {}
  , Eg = () => !1
  , bg = /^on[^a-z]/
  , Vs = n => bg.test(n)
  , Oc = n => n.startsWith("onUpdate:")
  , _t = Object.assign
  , zc = (n, e) => {
    const t = n.indexOf(e);
    t > -1 && n.splice(t, 1)
}
  , Tg = Object.prototype.hasOwnProperty
  , Je = (n, e) => Tg.call(n, e)
  , Ie = Array.isArray
  , Er = n => Ws(n) === "[object Map]"
  , Fd = n => Ws(n) === "[object Set]"
  , wg = n => Ws(n) === "[object RegExp]"
  , He = n => typeof n == "function"
  , lt = n => typeof n == "string"
  , Bc = n => typeof n == "symbol"
  , tt = n => n !== null && typeof n == "object"
  , Od = n => tt(n) && He(n.then) && He(n.catch)
  , zd = Object.prototype.toString
  , Ws = n => zd.call(n)
  , Ag = n => Ws(n).slice(8, -1)
  , Bd = n => Ws(n) === "[object Object]"
  , Hc = n => lt(n) && n !== "NaN" && n[0] !== "-" && "" + parseInt(n, 10) === n
  , ds = Fc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted")
  , ma = n => {
    const e = Object.create(null);
    return t => e[t] || (e[t] = n(t))
}
  , Rg = /-(\w)/g
  , Pn = ma(n => n.replace(Rg, (e, t) => t ? t.toUpperCase() : ""))
  , Cg = /\B([A-Z])/g
  , Vr = ma(n => n.replace(Cg, "-$1").toLowerCase())
  , ga = ma(n => n.charAt(0).toUpperCase() + n.slice(1))
  , Wa = ma(n => n ? `on${ga(n)}` : "")
  , Rs = (n, e) => !Object.is(n, e)
  , ps = (n, e) => {
    for (let t = 0; t < n.length; t++)
        n[t](e)
}
  , Xo = (n, e, t) => {
    Object.defineProperty(n, e, {
        configurable: !0,
        enumerable: !1,
        value: t
    })
}
  , Pg = n => {
    const e = parseFloat(n);
    return isNaN(e) ? n : e
}
  , Hd = n => {
    const e = lt(n) ? Number(n) : NaN;
    return isNaN(e) ? n : e
}
;
let Uu;
const Wl = () => Uu || (Uu = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function _a(n) {
    if (Ie(n)) {
        const e = {};
        for (let t = 0; t < n.length; t++) {
            const i = n[t]
              , r = lt(i) ? Ug(i) : _a(i);
            if (r)
                for (const s in r)
                    e[s] = r[s]
        }
        return e
    } else {
        if (lt(n))
            return n;
        if (tt(n))
            return n
    }
}
const Lg = /;(?![^(]*\))/g
  , Dg = /:([^]+)/
  , Ig = /\/\*[^]*?\*\//g;
function Ug(n) {
    const e = {};
    return n.replace(Ig, "").split(Lg).forEach(t => {
        if (t) {
            const i = t.split(Dg);
            i.length > 1 && (e[i[0].trim()] = i[1].trim())
        }
    }
    ),
    e
}
function va(n) {
    let e = "";
    if (lt(n))
        e = n;
    else if (Ie(n))
        for (let t = 0; t < n.length; t++) {
            const i = va(n[t]);
            i && (e += i + " ")
        }
    else if (tt(n))
        for (const t in n)
            n[t] && (e += t + " ");
    return e.trim()
}
function Ng(n) {
    if (!n)
        return null;
    let {class: e, style: t} = n;
    return e && !lt(e) && (n.class = va(e)),
    t && (n.style = _a(t)),
    n
}
const Fg = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly"
  , Og = Fc(Fg);
function kd(n) {
    return !!n || n === ""
}
const UR = n => lt(n) ? n : n == null ? "" : Ie(n) || tt(n) && (n.toString === zd || !He(n.toString)) ? JSON.stringify(n, Gd, 2) : String(n)
  , Gd = (n, e) => e && e.__v_isRef ? Gd(n, e.value) : Er(e) ? {
    [`Map(${e.size})`]: [...e.entries()].reduce( (t, [i,r]) => (t[`${i} =>`] = r,
    t), {})
} : Fd(e) ? {
    [`Set(${e.size})`]: [...e.values()]
} : tt(e) && !Ie(e) && !Bd(e) ? String(e) : e;
let dn;
class zg {
    constructor(e=!1) {
        this.detached = e,
        this._active = !0,
        this.effects = [],
        this.cleanups = [],
        this.parent = dn,
        !e && dn && (this.index = (dn.scopes || (dn.scopes = [])).push(this) - 1)
    }
    get active() {
        return this._active
    }
    run(e) {
        if (this._active) {
            const t = dn;
            try {
                return dn = this,
                e()
            } finally {
                dn = t
            }
        }
    }
    on() {
        dn = this
    }
    off() {
        dn = this.parent
    }
    stop(e) {
        if (this._active) {
            let t, i;
            for (t = 0,
            i = this.effects.length; t < i; t++)
                this.effects[t].stop();
            for (t = 0,
            i = this.cleanups.length; t < i; t++)
                this.cleanups[t]();
            if (this.scopes)
                for (t = 0,
                i = this.scopes.length; t < i; t++)
                    this.scopes[t].stop(!0);
            if (!this.detached && this.parent && !e) {
                const r = this.parent.scopes.pop();
                r && r !== this && (this.parent.scopes[this.index] = r,
                r.index = this.index)
            }
            this.parent = void 0,
            this._active = !1
        }
    }
}
function Bg(n, e=dn) {
    e && e.active && e.effects.push(n)
}
function Hg() {
    return dn
}
const kc = n => {
    const e = new Set(n);
    return e.w = 0,
    e.n = 0,
    e
}
  , Vd = n => (n.w & xi) > 0
  , Wd = n => (n.n & xi) > 0
  , kg = ({deps: n}) => {
    if (n.length)
        for (let e = 0; e < n.length; e++)
            n[e].w |= xi
}
  , Gg = n => {
    const {deps: e} = n;
    if (e.length) {
        let t = 0;
        for (let i = 0; i < e.length; i++) {
            const r = e[i];
            Vd(r) && !Wd(r) ? r.delete(n) : e[t++] = r,
            r.w &= ~xi,
            r.n &= ~xi
        }
        e.length = t
    }
}
  , $o = new WeakMap;
let cs = 0
  , xi = 1;
const Xl = 30;
let mn;
const zi = Symbol("")
  , $l = Symbol("");
class Gc {
    constructor(e, t=null, i) {
        this.fn = e,
        this.scheduler = t,
        this.active = !0,
        this.deps = [],
        this.parent = void 0,
        Bg(this, i)
    }
    run() {
        if (!this.active)
            return this.fn();
        let e = mn
          , t = pi;
        for (; e; ) {
            if (e === this)
                return;
            e = e.parent
        }
        try {
            return this.parent = mn,
            mn = this,
            pi = !0,
            xi = 1 << ++cs,
            cs <= Xl ? kg(this) : Nu(this),
            this.fn()
        } finally {
            cs <= Xl && Gg(this),
            xi = 1 << --cs,
            mn = this.parent,
            pi = t,
            this.parent = void 0,
            this.deferStop && this.stop()
        }
    }
    stop() {
        mn === this ? this.deferStop = !0 : this.active && (Nu(this),
        this.onStop && this.onStop(),
        this.active = !1)
    }
}
function Nu(n) {
    const {deps: e} = n;
    if (e.length) {
        for (let t = 0; t < e.length; t++)
            e[t].delete(n);
        e.length = 0
    }
}
let pi = !0;
const Xd = [];
function Wr() {
    Xd.push(pi),
    pi = !1
}
function Xr() {
    const n = Xd.pop();
    pi = n === void 0 ? !0 : n
}
function Xt(n, e, t) {
    if (pi && mn) {
        let i = $o.get(n);
        i || $o.set(n, i = new Map);
        let r = i.get(t);
        r || i.set(t, r = kc()),
        $d(r)
    }
}
function $d(n, e) {
    let t = !1;
    cs <= Xl ? Wd(n) || (n.n |= xi,
    t = !Vd(n)) : t = !n.has(mn),
    t && (n.add(mn),
    mn.deps.push(n))
}
function qn(n, e, t, i, r, s) {
    const o = $o.get(n);
    if (!o)
        return;
    let a = [];
    if (e === "clear")
        a = [...o.values()];
    else if (t === "length" && Ie(n)) {
        const l = Number(i);
        o.forEach( (c, u) => {
            (u === "length" || u >= l) && a.push(c)
        }
        )
    } else
        switch (t !== void 0 && a.push(o.get(t)),
        e) {
        case "add":
            Ie(n) ? Hc(t) && a.push(o.get("length")) : (a.push(o.get(zi)),
            Er(n) && a.push(o.get($l)));
            break;
        case "delete":
            Ie(n) || (a.push(o.get(zi)),
            Er(n) && a.push(o.get($l)));
            break;
        case "set":
            Er(n) && a.push(o.get(zi));
            break
        }
    if (a.length === 1)
        a[0] && jl(a[0]);
    else {
        const l = [];
        for (const c of a)
            c && l.push(...c);
        jl(kc(l))
    }
}
function jl(n, e) {
    const t = Ie(n) ? n : [...n];
    for (const i of t)
        i.computed && Fu(i);
    for (const i of t)
        i.computed || Fu(i)
}
function Fu(n, e) {
    (n !== mn || n.allowRecurse) && (n.scheduler ? n.scheduler() : n.run())
}
function Vg(n, e) {
    var t;
    return (t = $o.get(n)) == null ? void 0 : t.get(e)
}
const Wg = Fc("__proto__,__v_isRef,__isVue")
  , jd = new Set(Object.getOwnPropertyNames(Symbol).filter(n => n !== "arguments" && n !== "caller").map(n => Symbol[n]).filter(Bc))
  , Xg = Vc()
  , $g = Vc(!1, !0)
  , jg = Vc(!0)
  , Ou = Kg();
function Kg() {
    const n = {};
    return ["includes", "indexOf", "lastIndexOf"].forEach(e => {
        n[e] = function(...t) {
            const i = Ze(this);
            for (let s = 0, o = this.length; s < o; s++)
                Xt(i, "get", s + "");
            const r = i[e](...t);
            return r === -1 || r === !1 ? i[e](...t.map(Ze)) : r
        }
    }
    ),
    ["push", "pop", "shift", "unshift", "splice"].forEach(e => {
        n[e] = function(...t) {
            Wr();
            const i = Ze(this)[e].apply(this, t);
            return Xr(),
            i
        }
    }
    ),
    n
}
function qg(n) {
    const e = Ze(this);
    return Xt(e, "has", n),
    e.hasOwnProperty(n)
}
function Vc(n=!1, e=!1) {
    return function(i, r, s) {
        if (r === "__v_isReactive")
            return !n;
        if (r === "__v_isReadonly")
            return n;
        if (r === "__v_isShallow")
            return e;
        if (r === "__v_raw" && s === (n ? e ? h_ : Zd : e ? Jd : Yd).get(i))
            return i;
        const o = Ie(i);
        if (!n) {
            if (o && Je(Ou, r))
                return Reflect.get(Ou, r, s);
            if (r === "hasOwnProperty")
                return qg
        }
        const a = Reflect.get(i, r, s);
        return (Bc(r) ? jd.has(r) : Wg(r)) || (n || Xt(i, "get", r),
        e) ? a : Et(a) ? o && Hc(r) ? a : a.value : tt(a) ? n ? Qd(a) : yi(a) : a
    }
}
const Yg = Kd()
  , Jg = Kd(!0);
function Kd(n=!1) {
    return function(t, i, r, s) {
        let o = t[i];
        if (Vi(o) && Et(o) && !Et(r))
            return !1;
        if (!n && (!jo(r) && !Vi(r) && (o = Ze(o),
        r = Ze(r)),
        !Ie(t) && Et(o) && !Et(r)))
            return o.value = r,
            !0;
        const a = Ie(t) && Hc(i) ? Number(i) < t.length : Je(t, i)
          , l = Reflect.set(t, i, r, s);
        return t === Ze(s) && (a ? Rs(r, o) && qn(t, "set", i, r) : qn(t, "add", i, r)),
        l
    }
}
function Zg(n, e) {
    const t = Je(n, e);
    n[e];
    const i = Reflect.deleteProperty(n, e);
    return i && t && qn(n, "delete", e, void 0),
    i
}
function Qg(n, e) {
    const t = Reflect.has(n, e);
    return (!Bc(e) || !jd.has(e)) && Xt(n, "has", e),
    t
}
function e_(n) {
    return Xt(n, "iterate", Ie(n) ? "length" : zi),
    Reflect.ownKeys(n)
}
const qd = {
    get: Xg,
    set: Yg,
    deleteProperty: Zg,
    has: Qg,
    ownKeys: e_
}
  , t_ = {
    get: jg,
    set(n, e) {
        return !0
    },
    deleteProperty(n, e) {
        return !0
    }
}
  , n_ = _t({}, qd, {
    get: $g,
    set: Jg
})
  , Wc = n => n
  , xa = n => Reflect.getPrototypeOf(n);
function eo(n, e, t=!1, i=!1) {
    n = n.__v_raw;
    const r = Ze(n)
      , s = Ze(e);
    t || (e !== s && Xt(r, "get", e),
    Xt(r, "get", s));
    const {has: o} = xa(r)
      , a = i ? Wc : t ? jc : Cs;
    if (o.call(r, e))
        return a(n.get(e));
    if (o.call(r, s))
        return a(n.get(s));
    n !== r && n.get(e)
}
function to(n, e=!1) {
    const t = this.__v_raw
      , i = Ze(t)
      , r = Ze(n);
    return e || (n !== r && Xt(i, "has", n),
    Xt(i, "has", r)),
    n === r ? t.has(n) : t.has(n) || t.has(r)
}
function no(n, e=!1) {
    return n = n.__v_raw,
    !e && Xt(Ze(n), "iterate", zi),
    Reflect.get(n, "size", n)
}
function zu(n) {
    n = Ze(n);
    const e = Ze(this);
    return xa(e).has.call(e, n) || (e.add(n),
    qn(e, "add", n, n)),
    this
}
function Bu(n, e) {
    e = Ze(e);
    const t = Ze(this)
      , {has: i, get: r} = xa(t);
    let s = i.call(t, n);
    s || (n = Ze(n),
    s = i.call(t, n));
    const o = r.call(t, n);
    return t.set(n, e),
    s ? Rs(e, o) && qn(t, "set", n, e) : qn(t, "add", n, e),
    this
}
function Hu(n) {
    const e = Ze(this)
      , {has: t, get: i} = xa(e);
    let r = t.call(e, n);
    r || (n = Ze(n),
    r = t.call(e, n)),
    i && i.call(e, n);
    const s = e.delete(n);
    return r && qn(e, "delete", n, void 0),
    s
}
function ku() {
    const n = Ze(this)
      , e = n.size !== 0
      , t = n.clear();
    return e && qn(n, "clear", void 0, void 0),
    t
}
function io(n, e) {
    return function(i, r) {
        const s = this
          , o = s.__v_raw
          , a = Ze(o)
          , l = e ? Wc : n ? jc : Cs;
        return !n && Xt(a, "iterate", zi),
        o.forEach( (c, u) => i.call(r, l(c), l(u), s))
    }
}
function ro(n, e, t) {
    return function(...i) {
        const r = this.__v_raw
          , s = Ze(r)
          , o = Er(s)
          , a = n === "entries" || n === Symbol.iterator && o
          , l = n === "keys" && o
          , c = r[n](...i)
          , u = t ? Wc : e ? jc : Cs;
        return !e && Xt(s, "iterate", l ? $l : zi),
        {
            next() {
                const {value: h, done: f} = c.next();
                return f ? {
                    value: h,
                    done: f
                } : {
                    value: a ? [u(h[0]), u(h[1])] : u(h),
                    done: f
                }
            },
            [Symbol.iterator]() {
                return this
            }
        }
    }
}
function ei(n) {
    return function(...e) {
        return n === "delete" ? !1 : this
    }
}
function i_() {
    const n = {
        get(s) {
            return eo(this, s)
        },
        get size() {
            return no(this)
        },
        has: to,
        add: zu,
        set: Bu,
        delete: Hu,
        clear: ku,
        forEach: io(!1, !1)
    }
      , e = {
        get(s) {
            return eo(this, s, !1, !0)
        },
        get size() {
            return no(this)
        },
        has: to,
        add: zu,
        set: Bu,
        delete: Hu,
        clear: ku,
        forEach: io(!1, !0)
    }
      , t = {
        get(s) {
            return eo(this, s, !0)
        },
        get size() {
            return no(this, !0)
        },
        has(s) {
            return to.call(this, s, !0)
        },
        add: ei("add"),
        set: ei("set"),
        delete: ei("delete"),
        clear: ei("clear"),
        forEach: io(!0, !1)
    }
      , i = {
        get(s) {
            return eo(this, s, !0, !0)
        },
        get size() {
            return no(this, !0)
        },
        has(s) {
            return to.call(this, s, !0)
        },
        add: ei("add"),
        set: ei("set"),
        delete: ei("delete"),
        clear: ei("clear"),
        forEach: io(!0, !0)
    };
    return ["keys", "values", "entries", Symbol.iterator].forEach(s => {
        n[s] = ro(s, !1, !1),
        t[s] = ro(s, !0, !1),
        e[s] = ro(s, !1, !0),
        i[s] = ro(s, !0, !0)
    }
    ),
    [n, t, e, i]
}
const [r_,s_,o_,a_] = i_();
function Xc(n, e) {
    const t = e ? n ? a_ : o_ : n ? s_ : r_;
    return (i, r, s) => r === "__v_isReactive" ? !n : r === "__v_isReadonly" ? n : r === "__v_raw" ? i : Reflect.get(Je(t, r) && r in i ? t : i, r, s)
}
const l_ = {
    get: Xc(!1, !1)
}
  , c_ = {
    get: Xc(!1, !0)
}
  , u_ = {
    get: Xc(!0, !1)
}
  , Yd = new WeakMap
  , Jd = new WeakMap
  , Zd = new WeakMap
  , h_ = new WeakMap;
function f_(n) {
    switch (n) {
    case "Object":
    case "Array":
        return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
        return 2;
    default:
        return 0
    }
}
function d_(n) {
    return n.__v_skip || !Object.isExtensible(n) ? 0 : f_(Ag(n))
}
function yi(n) {
    return Vi(n) ? n : $c(n, !1, qd, l_, Yd)
}
function Xs(n) {
    return $c(n, !1, n_, c_, Jd)
}
function Qd(n) {
    return $c(n, !0, t_, u_, Zd)
}
function $c(n, e, t, i, r) {
    if (!tt(n) || n.__v_raw && !(e && n.__v_isReactive))
        return n;
    const s = r.get(n);
    if (s)
        return s;
    const o = d_(n);
    if (o === 0)
        return n;
    const a = new Proxy(n,o === 2 ? i : t);
    return r.set(n, a),
    a
}
function br(n) {
    return Vi(n) ? br(n.__v_raw) : !!(n && n.__v_isReactive)
}
function Vi(n) {
    return !!(n && n.__v_isReadonly)
}
function jo(n) {
    return !!(n && n.__v_isShallow)
}
function ep(n) {
    return br(n) || Vi(n)
}
function Ze(n) {
    const e = n && n.__v_raw;
    return e ? Ze(e) : n
}
function tp(n) {
    return Xo(n, "__v_skip", !0),
    n
}
const Cs = n => tt(n) ? yi(n) : n
  , jc = n => tt(n) ? Qd(n) : n;
function np(n) {
    pi && mn && (n = Ze(n),
    $d(n.dep || (n.dep = kc())))
}
function ip(n, e) {
    n = Ze(n);
    const t = n.dep;
    t && jl(t)
}
function Et(n) {
    return !!(n && n.__v_isRef === !0)
}
function Rn(n) {
    return rp(n, !1)
}
function Ps(n) {
    return rp(n, !0)
}
function rp(n, e) {
    return Et(n) ? n : new p_(n,e)
}
class p_ {
    constructor(e, t) {
        this.__v_isShallow = t,
        this.dep = void 0,
        this.__v_isRef = !0,
        this._rawValue = t ? e : Ze(e),
        this._value = t ? e : Cs(e)
    }
    get value() {
        return np(this),
        this._value
    }
    set value(e) {
        const t = this.__v_isShallow || jo(e) || Vi(e);
        e = t ? e : Ze(e),
        Rs(e, this._rawValue) && (this._rawValue = e,
        this._value = t ? e : Cs(e),
        ip(this))
    }
}
function st(n) {
    return Et(n) ? n.value : n
}
const m_ = {
    get: (n, e, t) => st(Reflect.get(n, e, t)),
    set: (n, e, t, i) => {
        const r = n[e];
        return Et(r) && !Et(t) ? (r.value = t,
        !0) : Reflect.set(n, e, t, i)
    }
};
function sp(n) {
    return br(n) ? n : new Proxy(n,m_)
}
class g_ {
    constructor(e, t, i) {
        this._object = e,
        this._key = t,
        this._defaultValue = i,
        this.__v_isRef = !0
    }
    get value() {
        const e = this._object[this._key];
        return e === void 0 ? this._defaultValue : e
    }
    set value(e) {
        this._object[this._key] = e
    }
    get dep() {
        return Vg(Ze(this._object), this._key)
    }
}
class __ {
    constructor(e) {
        this._getter = e,
        this.__v_isRef = !0,
        this.__v_isReadonly = !0
    }
    get value() {
        return this._getter()
    }
}
function v_(n, e, t) {
    return Et(n) ? n : He(n) ? new __(n) : tt(n) && arguments.length > 1 ? x_(n, e, t) : Rn(n)
}
function x_(n, e, t) {
    const i = n[e];
    return Et(i) ? i : new g_(n,e,t)
}
class y_ {
    constructor(e, t, i, r) {
        this._setter = t,
        this.dep = void 0,
        this.__v_isRef = !0,
        this.__v_isReadonly = !1,
        this._dirty = !0,
        this.effect = new Gc(e, () => {
            this._dirty || (this._dirty = !0,
            ip(this))
        }
        ),
        this.effect.computed = this,
        this.effect.active = this._cacheable = !r,
        this.__v_isReadonly = i
    }
    get value() {
        const e = Ze(this);
        return np(e),
        (e._dirty || !e._cacheable) && (e._dirty = !1,
        e._value = e.effect.run()),
        e._value
    }
    set value(e) {
        this._setter(e)
    }
}
function M_(n, e, t=!1) {
    let i, r;
    const s = He(n);
    return s ? (i = n,
    r = yn) : (i = n.get,
    r = n.set),
    new y_(i,r,s || !r,t)
}
function mi(n, e, t, i) {
    let r;
    try {
        r = i ? n(...i) : n()
    } catch (s) {
        $r(s, e, t)
    }
    return r
}
function ln(n, e, t, i) {
    if (He(n)) {
        const s = mi(n, e, t, i);
        return s && Od(s) && s.catch(o => {
            $r(o, e, t)
        }
        ),
        s
    }
    const r = [];
    for (let s = 0; s < n.length; s++)
        r.push(ln(n[s], e, t, i));
    return r
}
function $r(n, e, t, i=!0) {
    const r = e ? e.vnode : null;
    if (e) {
        let s = e.parent;
        const o = e.proxy
          , a = t;
        for (; s; ) {
            const c = s.ec;
            if (c) {
                for (let u = 0; u < c.length; u++)
                    if (c[u](n, o, a) === !1)
                        return
            }
            s = s.parent
        }
        const l = e.appContext.config.errorHandler;
        if (l) {
            mi(l, null, 10, [n, o, a]);
            return
        }
    }
    S_(n, t, r, i)
}
function S_(n, e, t, i=!0) {
    console.error(n)
}
let Ls = !1
  , Kl = !1;
const Dt = [];
let wn = 0;
const Tr = [];
let Vn = null
  , Ni = 0;
const op = Promise.resolve();
let Kc = null;
function jr(n) {
    const e = Kc || op;
    return n ? e.then(this ? n.bind(this) : n) : e
}
function E_(n) {
    let e = wn + 1
      , t = Dt.length;
    for (; e < t; ) {
        const i = e + t >>> 1;
        Ds(Dt[i]) < n ? e = i + 1 : t = i
    }
    return e
}
function ya(n) {
    (!Dt.length || !Dt.includes(n, Ls && n.allowRecurse ? wn + 1 : wn)) && (n.id == null ? Dt.push(n) : Dt.splice(E_(n.id), 0, n),
    ap())
}
function ap() {
    !Ls && !Kl && (Kl = !0,
    Kc = op.then(cp))
}
function b_(n) {
    const e = Dt.indexOf(n);
    e > wn && Dt.splice(e, 1)
}
function lp(n) {
    Ie(n) ? Tr.push(...n) : (!Vn || !Vn.includes(n, n.allowRecurse ? Ni + 1 : Ni)) && Tr.push(n),
    ap()
}
function Gu(n, e=Ls ? wn + 1 : 0) {
    for (; e < Dt.length; e++) {
        const t = Dt[e];
        t && t.pre && (Dt.splice(e, 1),
        e--,
        t())
    }
}
function Ko(n) {
    if (Tr.length) {
        const e = [...new Set(Tr)];
        if (Tr.length = 0,
        Vn) {
            Vn.push(...e);
            return
        }
        for (Vn = e,
        Vn.sort( (t, i) => Ds(t) - Ds(i)),
        Ni = 0; Ni < Vn.length; Ni++)
            Vn[Ni]();
        Vn = null,
        Ni = 0
    }
}
const Ds = n => n.id == null ? 1 / 0 : n.id
  , T_ = (n, e) => {
    const t = Ds(n) - Ds(e);
    if (t === 0) {
        if (n.pre && !e.pre)
            return -1;
        if (e.pre && !n.pre)
            return 1
    }
    return t
}
;
function cp(n) {
    Kl = !1,
    Ls = !0,
    Dt.sort(T_);
    const e = yn;
    try {
        for (wn = 0; wn < Dt.length; wn++) {
            const t = Dt[wn];
            t && t.active !== !1 && mi(t, null, 14)
        }
    } finally {
        wn = 0,
        Dt.length = 0,
        Ko(),
        Ls = !1,
        Kc = null,
        (Dt.length || Tr.length) && cp()
    }
}
function w_(n, e, ...t) {
    if (n.isUnmounted)
        return;
    const i = n.vnode.props || rt;
    let r = t;
    const s = e.startsWith("update:")
      , o = s && e.slice(7);
    if (o && o in i) {
        const u = `${o === "modelValue" ? "model" : o}Modifiers`
          , {number: h, trim: f} = i[u] || rt;
        f && (r = t.map(p => lt(p) ? p.trim() : p)),
        h && (r = t.map(Pg))
    }
    let a, l = i[a = Wa(e)] || i[a = Wa(Pn(e))];
    !l && s && (l = i[a = Wa(Vr(e))]),
    l && ln(l, n, 6, r);
    const c = i[a + "Once"];
    if (c) {
        if (!n.emitted)
            n.emitted = {};
        else if (n.emitted[a])
            return;
        n.emitted[a] = !0,
        ln(c, n, 6, r)
    }
}
function up(n, e, t=!1) {
    const i = e.emitsCache
      , r = i.get(n);
    if (r !== void 0)
        return r;
    const s = n.emits;
    let o = {}
      , a = !1;
    if (!He(n)) {
        const l = c => {
            const u = up(c, e, !0);
            u && (a = !0,
            _t(o, u))
        }
        ;
        !t && e.mixins.length && e.mixins.forEach(l),
        n.extends && l(n.extends),
        n.mixins && n.mixins.forEach(l)
    }
    return !s && !a ? (tt(n) && i.set(n, null),
    null) : (Ie(s) ? s.forEach(l => o[l] = null) : _t(o, s),
    tt(n) && i.set(n, o),
    o)
}
function Ma(n, e) {
    return !n || !Vs(e) ? !1 : (e = e.slice(2).replace(/Once$/, ""),
    Je(n, e[0].toLowerCase() + e.slice(1)) || Je(n, Vr(e)) || Je(n, e))
}
let Yt = null
  , Sa = null;
function qo(n) {
    const e = Yt;
    return Yt = n,
    Sa = n && n.type.__scopeId || null,
    e
}
function NR(n) {
    Sa = n
}
function FR() {
    Sa = null
}
function qc(n, e=Yt, t) {
    if (!e || n._n)
        return n;
    const i = (...r) => {
        i._d && nh(-1);
        const s = qo(e);
        let o;
        try {
            o = n(...r)
        } finally {
            qo(s),
            i._d && nh(1)
        }
        return o
    }
    ;
    return i._n = !0,
    i._c = !0,
    i._d = !0,
    i
}
function Xa(n) {
    const {type: e, vnode: t, proxy: i, withProxy: r, props: s, propsOptions: [o], slots: a, attrs: l, emit: c, render: u, renderCache: h, data: f, setupState: p, ctx: g, inheritAttrs: x} = n;
    let m, d;
    const v = qo(n);
    try {
        if (t.shapeFlag & 4) {
            const M = r || i;
            m = rn(u.call(M, M, h, s, p, f, g)),
            d = l
        } else {
            const M = e;
            m = rn(M.length > 1 ? M(s, {
                attrs: l,
                slots: a,
                emit: c
            }) : M(s, null)),
            d = e.props ? l : R_(l)
        }
    } catch (M) {
        vs.length = 0,
        $r(M, n, 1),
        m = at(cn)
    }
    let _ = m;
    if (d && x !== !1) {
        const M = Object.keys(d)
          , {shapeFlag: b} = _;
        M.length && b & 7 && (o && M.some(Oc) && (d = C_(d, o)),
        _ = Yn(_, d))
    }
    return t.dirs && (_ = Yn(_),
    _.dirs = _.dirs ? _.dirs.concat(t.dirs) : t.dirs),
    t.transition && (_.transition = t.transition),
    m = _,
    qo(v),
    m
}
function A_(n) {
    let e;
    for (let t = 0; t < n.length; t++) {
        const i = n[t];
        if (Ns(i)) {
            if (i.type !== cn || i.children === "v-if") {
                if (e)
                    return;
                e = i
            }
        } else
            return
    }
    return e
}
const R_ = n => {
    let e;
    for (const t in n)
        (t === "class" || t === "style" || Vs(t)) && ((e || (e = {}))[t] = n[t]);
    return e
}
  , C_ = (n, e) => {
    const t = {};
    for (const i in n)
        (!Oc(i) || !(i.slice(9)in e)) && (t[i] = n[i]);
    return t
}
;
function P_(n, e, t) {
    const {props: i, children: r, component: s} = n
      , {props: o, children: a, patchFlag: l} = e
      , c = s.emitsOptions;
    if (e.dirs || e.transition)
        return !0;
    if (t && l >= 0) {
        if (l & 1024)
            return !0;
        if (l & 16)
            return i ? Vu(i, o, c) : !!o;
        if (l & 8) {
            const u = e.dynamicProps;
            for (let h = 0; h < u.length; h++) {
                const f = u[h];
                if (o[f] !== i[f] && !Ma(c, f))
                    return !0
            }
        }
    } else
        return (r || a) && (!a || !a.$stable) ? !0 : i === o ? !1 : i ? o ? Vu(i, o, c) : !0 : !!o;
    return !1
}
function Vu(n, e, t) {
    const i = Object.keys(e);
    if (i.length !== Object.keys(n).length)
        return !0;
    for (let r = 0; r < i.length; r++) {
        const s = i[r];
        if (e[s] !== n[s] && !Ma(t, s))
            return !0
    }
    return !1
}
function Yc({vnode: n, parent: e}, t) {
    for (; e && e.subTree === n; )
        (n = e.vnode).el = t,
        e = e.parent
}
const hp = n => n.__isSuspense
  , L_ = {
    name: "Suspense",
    __isSuspense: !0,
    process(n, e, t, i, r, s, o, a, l, c) {
        n == null ? D_(e, t, i, r, s, o, a, l, c) : I_(n, e, t, i, r, o, a, l, c)
    },
    hydrate: U_,
    create: Jc,
    normalize: N_
}
  , fp = L_;
function Is(n, e) {
    const t = n.props && n.props[e];
    He(t) && t()
}
function D_(n, e, t, i, r, s, o, a, l) {
    const {p: c, o: {createElement: u}} = l
      , h = u("div")
      , f = n.suspense = Jc(n, r, i, e, h, t, s, o, a, l);
    c(null, f.pendingBranch = n.ssContent, h, null, i, f, s, o),
    f.deps > 0 ? (Is(n, "onPending"),
    Is(n, "onFallback"),
    c(null, n.ssFallback, e, t, i, null, s, o),
    wr(f, n.ssFallback)) : f.resolve(!1, !0)
}
function I_(n, e, t, i, r, s, o, a, {p: l, um: c, o: {createElement: u}}) {
    const h = e.suspense = n.suspense;
    h.vnode = e,
    e.el = n.el;
    const f = e.ssContent
      , p = e.ssFallback
      , {activeBranch: g, pendingBranch: x, isInFallback: m, isHydrating: d} = h;
    if (x)
        h.pendingBranch = f,
        gn(f, x) ? (l(x, f, h.hiddenContainer, null, r, h, s, o, a),
        h.deps <= 0 ? h.resolve() : m && (l(g, p, t, i, r, null, s, o, a),
        wr(h, p))) : (h.pendingId++,
        d ? (h.isHydrating = !1,
        h.activeBranch = x) : c(x, r, h),
        h.deps = 0,
        h.effects.length = 0,
        h.hiddenContainer = u("div"),
        m ? (l(null, f, h.hiddenContainer, null, r, h, s, o, a),
        h.deps <= 0 ? h.resolve() : (l(g, p, t, i, r, null, s, o, a),
        wr(h, p))) : g && gn(f, g) ? (l(g, f, t, i, r, h, s, o, a),
        h.resolve(!0)) : (l(null, f, h.hiddenContainer, null, r, h, s, o, a),
        h.deps <= 0 && h.resolve()));
    else if (g && gn(f, g))
        l(g, f, t, i, r, h, s, o, a),
        wr(h, f);
    else if (Is(e, "onPending"),
    h.pendingBranch = f,
    h.pendingId++,
    l(null, f, h.hiddenContainer, null, r, h, s, o, a),
    h.deps <= 0)
        h.resolve();
    else {
        const {timeout: v, pendingId: _} = h;
        v > 0 ? setTimeout( () => {
            h.pendingId === _ && h.fallback(p)
        }
        , v) : v === 0 && h.fallback(p)
    }
}
function Jc(n, e, t, i, r, s, o, a, l, c, u=!1) {
    const {p: h, m: f, um: p, n: g, o: {parentNode: x, remove: m}} = c;
    let d;
    const v = F_(n);
    v && e != null && e.pendingBranch && (d = e.pendingId,
    e.deps++);
    const _ = n.props ? Hd(n.props.timeout) : void 0
      , M = {
        vnode: n,
        parent: e,
        parentComponent: t,
        isSVG: o,
        container: i,
        hiddenContainer: r,
        anchor: s,
        deps: 0,
        pendingId: 0,
        timeout: typeof _ == "number" ? _ : -1,
        activeBranch: null,
        pendingBranch: null,
        isInFallback: !0,
        isHydrating: u,
        isUnmounted: !1,
        effects: [],
        resolve(b=!1, A=!1) {
            const {vnode: C, activeBranch: P, pendingBranch: S, pendingId: T, effects: F, parentComponent: k, container: X} = M;
            if (M.isHydrating)
                M.isHydrating = !1;
            else if (!b) {
                const V = P && S.transition && S.transition.mode === "out-in";
                V && (P.transition.afterLeave = () => {
                    T === M.pendingId && f(S, X, $, 0)
                }
                );
                let {anchor: $} = M;
                P && ($ = g(P),
                p(P, k, M, !0)),
                V || f(S, X, $, 0)
            }
            wr(M, S),
            M.pendingBranch = null,
            M.isInFallback = !1;
            let L = M.parent
              , G = !1;
            for (; L; ) {
                if (L.pendingBranch) {
                    L.effects.push(...F),
                    G = !0;
                    break
                }
                L = L.parent
            }
            G || lp(F),
            M.effects = [],
            v && e && e.pendingBranch && d === e.pendingId && (e.deps--,
            e.deps === 0 && !A && e.resolve()),
            Is(C, "onResolve")
        },
        fallback(b) {
            if (!M.pendingBranch)
                return;
            const {vnode: A, activeBranch: C, parentComponent: P, container: S, isSVG: T} = M;
            Is(A, "onFallback");
            const F = g(C)
              , k = () => {
                M.isInFallback && (h(null, b, S, F, P, null, T, a, l),
                wr(M, b))
            }
              , X = b.transition && b.transition.mode === "out-in";
            X && (C.transition.afterLeave = k),
            M.isInFallback = !0,
            p(C, P, null, !0),
            X || k()
        },
        move(b, A, C) {
            M.activeBranch && f(M.activeBranch, b, A, C),
            M.container = b
        },
        next() {
            return M.activeBranch && g(M.activeBranch)
        },
        registerDep(b, A) {
            const C = !!M.pendingBranch;
            C && M.deps++;
            const P = b.vnode.el;
            b.asyncDep.catch(S => {
                $r(S, b, 0)
            }
            ).then(S => {
                if (b.isUnmounted || M.isUnmounted || M.pendingId !== b.suspenseId)
                    return;
                b.asyncResolved = !0;
                const {vnode: T} = b;
                ec(b, S, !1),
                P && (T.el = P);
                const F = !P && b.subTree.el;
                A(b, T, x(P || b.subTree.el), P ? null : g(b.subTree), M, o, l),
                F && m(F),
                Yc(b, T.el),
                C && --M.deps === 0 && M.resolve()
            }
            )
        },
        unmount(b, A) {
            M.isUnmounted = !0,
            M.activeBranch && p(M.activeBranch, t, b, A),
            M.pendingBranch && p(M.pendingBranch, t, b, A)
        }
    };
    return M
}
function U_(n, e, t, i, r, s, o, a, l) {
    const c = e.suspense = Jc(e, i, t, n.parentNode, document.createElement("div"), null, r, s, o, a, !0)
      , u = l(n, c.pendingBranch = e.ssContent, t, c, s, o);
    return c.deps === 0 && c.resolve(!1, !0),
    u
}
function N_(n) {
    const {shapeFlag: e, children: t} = n
      , i = e & 32;
    n.ssContent = Wu(i ? t.default : t),
    n.ssFallback = i ? Wu(t.fallback) : at(cn)
}
function Wu(n) {
    let e;
    if (He(n)) {
        const t = Ir && n._c;
        t && (n._d = !1,
        Wn()),
        n = n(),
        t && (n._d = !0,
        e = an,
        Up())
    }
    return Ie(n) && (n = A_(n)),
    n = rn(n),
    e && !n.dynamicChildren && (n.dynamicChildren = e.filter(t => t !== n)),
    n
}
function dp(n, e) {
    e && e.pendingBranch ? Ie(n) ? e.effects.push(...n) : e.effects.push(n) : lp(n)
}
function wr(n, e) {
    n.activeBranch = e;
    const {vnode: t, parentComponent: i} = n
      , r = t.el = e.el;
    i && i.subTree === t && (i.vnode.el = r,
    Yc(i, r))
}
function F_(n) {
    var e;
    return ((e = n.props) == null ? void 0 : e.suspensible) != null && n.props.suspensible !== !1
}
function OR(n, e) {
    return Zc(n, null, e)
}
const so = {};
function ms(n, e, t) {
    return Zc(n, e, t)
}
function Zc(n, e, {immediate: t, deep: i, flush: r, onTrack: s, onTrigger: o}=rt) {
    var a;
    const l = Hg() === ((a = gt) == null ? void 0 : a.scope) ? gt : null;
    let c, u = !1, h = !1;
    if (Et(n) ? (c = () => n.value,
    u = jo(n)) : br(n) ? (c = () => n,
    i = !0) : Ie(n) ? (h = !0,
    u = n.some(M => br(M) || jo(M)),
    c = () => n.map(M => {
        if (Et(M))
            return M.value;
        if (br(M))
            return vr(M);
        if (He(M))
            return mi(M, l, 2)
    }
    )) : He(n) ? e ? c = () => mi(n, l, 2) : c = () => {
        if (!(l && l.isUnmounted))
            return f && f(),
            ln(n, l, 3, [p])
    }
    : c = yn,
    e && i) {
        const M = c;
        c = () => vr(M())
    }
    let f, p = M => {
        f = v.onStop = () => {
            mi(M, l, 4)
        }
    }
    , g;
    if (Nr)
        if (p = yn,
        e ? t && ln(e, l, 3, [c(), h ? [] : void 0, p]) : c(),
        r === "sync") {
            const M = Av();
            g = M.__watcherHandles || (M.__watcherHandles = [])
        } else
            return yn;
    let x = h ? new Array(n.length).fill(so) : so;
    const m = () => {
        if (v.active)
            if (e) {
                const M = v.run();
                (i || u || (h ? M.some( (b, A) => Rs(b, x[A])) : Rs(M, x))) && (f && f(),
                ln(e, l, 3, [M, x === so ? void 0 : h && x[0] === so ? [] : x, p]),
                x = M)
            } else
                v.run()
    }
    ;
    m.allowRecurse = !!e;
    let d;
    r === "sync" ? d = m : r === "post" ? d = () => wt(m, l && l.suspense) : (m.pre = !0,
    l && (m.id = l.uid),
    d = () => ya(m));
    const v = new Gc(c,d);
    e ? t ? m() : x = v.run() : r === "post" ? wt(v.run.bind(v), l && l.suspense) : v.run();
    const _ = () => {
        v.stop(),
        l && l.scope && zc(l.scope.effects, v)
    }
    ;
    return g && g.push(_),
    _
}
function O_(n, e, t) {
    const i = this.proxy
      , r = lt(n) ? n.includes(".") ? pp(i, n) : () => i[n] : n.bind(i, i);
    let s;
    He(e) ? s = e : (s = e.handler,
    t = e);
    const o = gt;
    Ur(this);
    const a = Zc(r, s.bind(i), t);
    return o ? Ur(o) : Bi(),
    a
}
function pp(n, e) {
    const t = e.split(".");
    return () => {
        let i = n;
        for (let r = 0; r < t.length && i; r++)
            i = i[t[r]];
        return i
    }
}
function vr(n, e) {
    if (!tt(n) || n.__v_skip || (e = e || new Set,
    e.has(n)))
        return n;
    if (e.add(n),
    Et(n))
        vr(n.value, e);
    else if (Ie(n))
        for (let t = 0; t < n.length; t++)
            vr(n[t], e);
    else if (Fd(n) || Er(n))
        n.forEach(t => {
            vr(t, e)
        }
        );
    else if (Bd(n))
        for (const t in n)
            vr(n[t], e);
    return n
}
function bn(n, e, t, i) {
    const r = n.dirs
      , s = e && e.dirs;
    for (let o = 0; o < r.length; o++) {
        const a = r[o];
        s && (a.oldValue = s[o].value);
        let l = a.dir[i];
        l && (Wr(),
        ln(l, t, 8, [n.el, a, n, e]),
        Xr())
    }
}
function z_() {
    const n = {
        isMounted: !1,
        isLeaving: !1,
        isUnmounting: !1,
        leavingVNodes: new Map
    };
    return js( () => {
        n.isMounted = !0
    }
    ),
    Qc( () => {
        n.isUnmounting = !0
    }
    ),
    n
}
const en = [Function, Array]
  , mp = {
    mode: String,
    appear: Boolean,
    persisted: Boolean,
    onBeforeEnter: en,
    onEnter: en,
    onAfterEnter: en,
    onEnterCancelled: en,
    onBeforeLeave: en,
    onLeave: en,
    onAfterLeave: en,
    onLeaveCancelled: en,
    onBeforeAppear: en,
    onAppear: en,
    onAfterAppear: en,
    onAppearCancelled: en
}
  , B_ = {
    name: "BaseTransition",
    props: mp,
    setup(n, {slots: e}) {
        const t = ou()
          , i = z_();
        let r;
        return () => {
            const s = e.default && _p(e.default(), !0);
            if (!s || !s.length)
                return;
            let o = s[0];
            if (s.length > 1) {
                for (const x of s)
                    if (x.type !== cn) {
                        o = x;
                        break
                    }
            }
            const a = Ze(n)
              , {mode: l} = a;
            if (i.isLeaving)
                return $a(o);
            const c = Xu(o);
            if (!c)
                return $a(o);
            const u = ql(c, a, i, t);
            Yo(c, u);
            const h = t.subTree
              , f = h && Xu(h);
            let p = !1;
            const {getTransitionKey: g} = c.type;
            if (g) {
                const x = g();
                r === void 0 ? r = x : x !== r && (r = x,
                p = !0)
            }
            if (f && f.type !== cn && (!gn(c, f) || p)) {
                const x = ql(f, a, i, t);
                if (Yo(f, x),
                l === "out-in")
                    return i.isLeaving = !0,
                    x.afterLeave = () => {
                        i.isLeaving = !1,
                        t.update.active !== !1 && t.update()
                    }
                    ,
                    $a(o);
                l === "in-out" && c.type !== cn && (x.delayLeave = (m, d, v) => {
                    const _ = gp(i, f);
                    _[String(f.key)] = f,
                    m._leaveCb = () => {
                        d(),
                        m._leaveCb = void 0,
                        delete u.delayedLeave
                    }
                    ,
                    u.delayedLeave = v
                }
                )
            }
            return o
        }
    }
}
  , H_ = B_;
function gp(n, e) {
    const {leavingVNodes: t} = n;
    let i = t.get(e.type);
    return i || (i = Object.create(null),
    t.set(e.type, i)),
    i
}
function ql(n, e, t, i) {
    const {appear: r, mode: s, persisted: o=!1, onBeforeEnter: a, onEnter: l, onAfterEnter: c, onEnterCancelled: u, onBeforeLeave: h, onLeave: f, onAfterLeave: p, onLeaveCancelled: g, onBeforeAppear: x, onAppear: m, onAfterAppear: d, onAppearCancelled: v} = e
      , _ = String(n.key)
      , M = gp(t, n)
      , b = (P, S) => {
        P && ln(P, i, 9, S)
    }
      , A = (P, S) => {
        const T = S[1];
        b(P, S),
        Ie(P) ? P.every(F => F.length <= 1) && T() : P.length <= 1 && T()
    }
      , C = {
        mode: s,
        persisted: o,
        beforeEnter(P) {
            let S = a;
            if (!t.isMounted)
                if (r)
                    S = x || a;
                else
                    return;
            P._leaveCb && P._leaveCb(!0);
            const T = M[_];
            T && gn(n, T) && T.el._leaveCb && T.el._leaveCb(),
            b(S, [P])
        },
        enter(P) {
            let S = l
              , T = c
              , F = u;
            if (!t.isMounted)
                if (r)
                    S = m || l,
                    T = d || c,
                    F = v || u;
                else
                    return;
            let k = !1;
            const X = P._enterCb = L => {
                k || (k = !0,
                L ? b(F, [P]) : b(T, [P]),
                C.delayedLeave && C.delayedLeave(),
                P._enterCb = void 0)
            }
            ;
            S ? A(S, [P, X]) : X()
        },
        leave(P, S) {
            const T = String(n.key);
            if (P._enterCb && P._enterCb(!0),
            t.isUnmounting)
                return S();
            b(h, [P]);
            let F = !1;
            const k = P._leaveCb = X => {
                F || (F = !0,
                S(),
                X ? b(g, [P]) : b(p, [P]),
                P._leaveCb = void 0,
                M[T] === n && delete M[T])
            }
            ;
            M[T] = n,
            f ? A(f, [P, k]) : k()
        },
        clone(P) {
            return ql(P, e, t, i)
        }
    };
    return C
}
function $a(n) {
    if ($s(n))
        return n = Yn(n),
        n.children = null,
        n
}
function Xu(n) {
    return $s(n) ? n.children ? n.children[0] : void 0 : n
}
function Yo(n, e) {
    n.shapeFlag & 6 && n.component ? Yo(n.component.subTree, e) : n.shapeFlag & 128 ? (n.ssContent.transition = e.clone(n.ssContent),
    n.ssFallback.transition = e.clone(n.ssFallback)) : n.transition = e
}
function _p(n, e=!1, t) {
    let i = []
      , r = 0;
    for (let s = 0; s < n.length; s++) {
        let o = n[s];
        const a = t == null ? o.key : String(t) + String(o.key != null ? o.key : s);
        o.type === nn ? (o.patchFlag & 128 && r++,
        i = i.concat(_p(o.children, e, a))) : (e || o.type !== cn) && i.push(a != null ? Yn(o, {
            key: a
        }) : o)
    }
    if (r > 1)
        for (let s = 0; s < i.length; s++)
            i[s].patchFlag = -2;
    return i
}
function $i(n, e) {
    return He(n) ? ( () => _t({
        name: n.name
    }, e, {
        setup: n
    }))() : n
}
const Ar = n => !!n.type.__asyncLoader;
function $u(n) {
    He(n) && (n = {
        loader: n
    });
    const {loader: e, loadingComponent: t, errorComponent: i, delay: r=200, timeout: s, suspensible: o=!0, onError: a} = n;
    let l = null, c, u = 0;
    const h = () => (u++,
    l = null,
    f())
      , f = () => {
        let p;
        return l || (p = l = e().catch(g => {
            if (g = g instanceof Error ? g : new Error(String(g)),
            a)
                return new Promise( (x, m) => {
                    a(g, () => x(h()), () => m(g), u + 1)
                }
                );
            throw g
        }
        ).then(g => p !== l && l ? l : (g && (g.__esModule || g[Symbol.toStringTag] === "Module") && (g = g.default),
        c = g,
        g)))
    }
    ;
    return $i({
        name: "AsyncComponentWrapper",
        __asyncLoader: f,
        get __asyncResolved() {
            return c
        },
        setup() {
            const p = gt;
            if (c)
                return () => ja(c, p);
            const g = v => {
                l = null,
                $r(v, p, 13, !i)
            }
            ;
            if (o && p.suspense || Nr)
                return f().then(v => () => ja(v, p)).catch(v => (g(v),
                () => i ? at(i, {
                    error: v
                }) : null));
            const x = Rn(!1)
              , m = Rn()
              , d = Rn(!!r);
            return r && setTimeout( () => {
                d.value = !1
            }
            , r),
            s != null && setTimeout( () => {
                if (!x.value && !m.value) {
                    const v = new Error(`Async component timed out after ${s}ms.`);
                    g(v),
                    m.value = v
                }
            }
            , s),
            f().then( () => {
                x.value = !0,
                p.parent && $s(p.parent.vnode) && ya(p.parent.update)
            }
            ).catch(v => {
                g(v),
                m.value = v
            }
            ),
            () => {
                if (x.value && c)
                    return ja(c, p);
                if (m.value && i)
                    return at(i, {
                        error: m.value
                    });
                if (t && !d.value)
                    return at(t)
            }
        }
    })
}
function ja(n, e) {
    const {ref: t, props: i, children: r, ce: s} = e.vnode
      , o = at(n, i, r);
    return o.ref = t,
    o.ce = s,
    delete e.vnode.ce,
    o
}
const $s = n => n.type.__isKeepAlive
  , k_ = {
    name: "KeepAlive",
    __isKeepAlive: !0,
    props: {
        include: [String, RegExp, Array],
        exclude: [String, RegExp, Array],
        max: [String, Number]
    },
    setup(n, {slots: e}) {
        const t = ou()
          , i = t.ctx;
        if (!i.renderer)
            return () => {
                const v = e.default && e.default();
                return v && v.length === 1 ? v[0] : v
            }
            ;
        const r = new Map
          , s = new Set;
        let o = null;
        const a = t.suspense
          , {renderer: {p: l, m: c, um: u, o: {createElement: h}}} = i
          , f = h("div");
        i.activate = (v, _, M, b, A) => {
            const C = v.component;
            c(v, _, M, 0, a),
            l(C.vnode, v, _, M, C, a, b, v.slotScopeIds, A),
            wt( () => {
                C.isDeactivated = !1,
                C.a && ps(C.a);
                const P = v.props && v.props.onVnodeMounted;
                P && kt(P, C.parent, v)
            }
            , a)
        }
        ,
        i.deactivate = v => {
            const _ = v.component;
            c(v, f, null, 1, a),
            wt( () => {
                _.da && ps(_.da);
                const M = v.props && v.props.onVnodeUnmounted;
                M && kt(M, _.parent, v),
                _.isDeactivated = !0
            }
            , a)
        }
        ;
        function p(v) {
            Ka(v),
            u(v, t, a, !0)
        }
        function g(v) {
            r.forEach( (_, M) => {
                const b = tc(_.type);
                b && (!v || !v(b)) && x(M)
            }
            )
        }
        function x(v) {
            const _ = r.get(v);
            !o || !gn(_, o) ? p(_) : o && Ka(o),
            r.delete(v),
            s.delete(v)
        }
        ms( () => [n.include, n.exclude], ([v,_]) => {
            v && g(M => us(v, M)),
            _ && g(M => !us(_, M))
        }
        , {
            flush: "post",
            deep: !0
        });
        let m = null;
        const d = () => {
            m != null && r.set(m, qa(t.subTree))
        }
        ;
        return js(d),
        xp(d),
        Qc( () => {
            r.forEach(v => {
                const {subTree: _, suspense: M} = t
                  , b = qa(_);
                if (v.type === b.type && v.key === b.key) {
                    Ka(b);
                    const A = b.component.da;
                    A && wt(A, M);
                    return
                }
                p(v)
            }
            )
        }
        ),
        () => {
            if (m = null,
            !e.default)
                return null;
            const v = e.default()
              , _ = v[0];
            if (v.length > 1)
                return o = null,
                v;
            if (!Ns(_) || !(_.shapeFlag & 4) && !(_.shapeFlag & 128))
                return o = null,
                _;
            let M = qa(_);
            const b = M.type
              , A = tc(Ar(M) ? M.type.__asyncResolved || {} : b)
              , {include: C, exclude: P, max: S} = n;
            if (C && (!A || !us(C, A)) || P && A && us(P, A))
                return o = M,
                _;
            const T = M.key == null ? b : M.key
              , F = r.get(T);
            return M.el && (M = Yn(M),
            _.shapeFlag & 128 && (_.ssContent = M)),
            m = T,
            F ? (M.el = F.el,
            M.component = F.component,
            M.transition && Yo(M, M.transition),
            M.shapeFlag |= 512,
            s.delete(T),
            s.add(T)) : (s.add(T),
            S && s.size > parseInt(S, 10) && x(s.values().next().value)),
            M.shapeFlag |= 256,
            o = M,
            hp(_.type) ? _ : M
        }
    }
}
  , G_ = k_;
function us(n, e) {
    return Ie(n) ? n.some(t => us(t, e)) : lt(n) ? n.split(",").includes(e) : wg(n) ? n.test(e) : !1
}
function V_(n, e) {
    vp(n, "a", e)
}
function W_(n, e) {
    vp(n, "da", e)
}
function vp(n, e, t=gt) {
    const i = n.__wdc || (n.__wdc = () => {
        let r = t;
        for (; r; ) {
            if (r.isDeactivated)
                return;
            r = r.parent
        }
        return n()
    }
    );
    if (Ea(e, i, t),
    t) {
        let r = t.parent;
        for (; r && r.parent; )
            $s(r.parent.vnode) && X_(i, e, t, r),
            r = r.parent
    }
}
function X_(n, e, t, i) {
    const r = Ea(e, n, i, !0);
    yp( () => {
        zc(i[e], r)
    }
    , t)
}
function Ka(n) {
    n.shapeFlag &= -257,
    n.shapeFlag &= -513
}
function qa(n) {
    return n.shapeFlag & 128 ? n.ssContent : n
}
function Ea(n, e, t=gt, i=!1) {
    if (t) {
        const r = t[n] || (t[n] = [])
          , s = e.__weh || (e.__weh = (...o) => {
            if (t.isUnmounted)
                return;
            Wr(),
            Ur(t);
            const a = ln(e, t, n, o);
            return Bi(),
            Xr(),
            a
        }
        );
        return i ? r.unshift(s) : r.push(s),
        s
    }
}
const Qn = n => (e, t=gt) => (!Nr || n === "sp") && Ea(n, (...i) => e(...i), t)
  , $_ = Qn("bm")
  , js = Qn("m")
  , j_ = Qn("bu")
  , xp = Qn("u")
  , Qc = Qn("bum")
  , yp = Qn("um")
  , K_ = Qn("sp")
  , q_ = Qn("rtg")
  , Y_ = Qn("rtc");
function Mp(n, e=gt) {
    Ea("ec", n, e)
}
const eu = "components";
function zR(n, e) {
    return Ep(eu, n, !0, e) || n
}
const Sp = Symbol.for("v-ndc");
function J_(n) {
    return lt(n) ? Ep(eu, n, !1) || n : n || Sp
}
function Ep(n, e, t=!0, i=!1) {
    const r = Yt || gt;
    if (r) {
        const s = r.type;
        if (n === eu) {
            const a = tc(s, !1);
            if (a && (a === e || a === Pn(e) || a === ga(Pn(e))))
                return s
        }
        const o = ju(r[n] || s[n], e) || ju(r.appContext[n], e);
        return !o && i ? s : o
    }
}
function ju(n, e) {
    return n && (n[e] || n[Pn(e)] || n[ga(Pn(e))])
}
function BR(n, e, t, i) {
    let r;
    const s = t && t[i];
    if (Ie(n) || lt(n)) {
        r = new Array(n.length);
        for (let o = 0, a = n.length; o < a; o++)
            r[o] = e(n[o], o, void 0, s && s[o])
    } else if (typeof n == "number") {
        r = new Array(n);
        for (let o = 0; o < n; o++)
            r[o] = e(o + 1, o, void 0, s && s[o])
    } else if (tt(n))
        if (n[Symbol.iterator])
            r = Array.from(n, (o, a) => e(o, a, void 0, s && s[a]));
        else {
            const o = Object.keys(n);
            r = new Array(o.length);
            for (let a = 0, l = o.length; a < l; a++) {
                const c = o[a];
                r[a] = e(n[c], c, a, s && s[a])
            }
        }
    else
        r = [];
    return t && (t[i] = r),
    r
}
const Yl = n => n ? Bp(n) ? lu(n) || n.proxy : Yl(n.parent) : null
  , gs = _t(Object.create(null), {
    $: n => n,
    $el: n => n.vnode.el,
    $data: n => n.data,
    $props: n => n.props,
    $attrs: n => n.attrs,
    $slots: n => n.slots,
    $refs: n => n.refs,
    $parent: n => Yl(n.parent),
    $root: n => Yl(n.root),
    $emit: n => n.emit,
    $options: n => tu(n),
    $forceUpdate: n => n.f || (n.f = () => ya(n.update)),
    $nextTick: n => n.n || (n.n = jr.bind(n.proxy)),
    $watch: n => O_.bind(n)
})
  , Ya = (n, e) => n !== rt && !n.__isScriptSetup && Je(n, e)
  , Z_ = {
    get({_: n}, e) {
        const {ctx: t, setupState: i, data: r, props: s, accessCache: o, type: a, appContext: l} = n;
        let c;
        if (e[0] !== "$") {
            const p = o[e];
            if (p !== void 0)
                switch (p) {
                case 1:
                    return i[e];
                case 2:
                    return r[e];
                case 4:
                    return t[e];
                case 3:
                    return s[e]
                }
            else {
                if (Ya(i, e))
                    return o[e] = 1,
                    i[e];
                if (r !== rt && Je(r, e))
                    return o[e] = 2,
                    r[e];
                if ((c = n.propsOptions[0]) && Je(c, e))
                    return o[e] = 3,
                    s[e];
                if (t !== rt && Je(t, e))
                    return o[e] = 4,
                    t[e];
                Jl && (o[e] = 0)
            }
        }
        const u = gs[e];
        let h, f;
        if (u)
            return e === "$attrs" && Xt(n, "get", e),
            u(n);
        if ((h = a.__cssModules) && (h = h[e]))
            return h;
        if (t !== rt && Je(t, e))
            return o[e] = 4,
            t[e];
        if (f = l.config.globalProperties,
        Je(f, e))
            return f[e]
    },
    set({_: n}, e, t) {
        const {data: i, setupState: r, ctx: s} = n;
        return Ya(r, e) ? (r[e] = t,
        !0) : i !== rt && Je(i, e) ? (i[e] = t,
        !0) : Je(n.props, e) || e[0] === "$" && e.slice(1)in n ? !1 : (s[e] = t,
        !0)
    },
    has({_: {data: n, setupState: e, accessCache: t, ctx: i, appContext: r, propsOptions: s}}, o) {
        let a;
        return !!t[o] || n !== rt && Je(n, o) || Ya(e, o) || (a = s[0]) && Je(a, o) || Je(i, o) || Je(gs, o) || Je(r.config.globalProperties, o)
    },
    defineProperty(n, e, t) {
        return t.get != null ? n._.accessCache[e] = 0 : Je(t, "value") && this.set(n, e, t.value, null),
        Reflect.defineProperty(n, e, t)
    }
};
function Ku(n) {
    return Ie(n) ? n.reduce( (e, t) => (e[t] = null,
    e), {}) : n
}
let Jl = !0;
function Q_(n) {
    const e = tu(n)
      , t = n.proxy
      , i = n.ctx;
    Jl = !1,
    e.beforeCreate && qu(e.beforeCreate, n, "bc");
    const {data: r, computed: s, methods: o, watch: a, provide: l, inject: c, created: u, beforeMount: h, mounted: f, beforeUpdate: p, updated: g, activated: x, deactivated: m, beforeDestroy: d, beforeUnmount: v, destroyed: _, unmounted: M, render: b, renderTracked: A, renderTriggered: C, errorCaptured: P, serverPrefetch: S, expose: T, inheritAttrs: F, components: k, directives: X, filters: L} = e;
    if (c && ev(c, i, null),
    o)
        for (const $ in o) {
            const re = o[$];
            He(re) && (i[$] = re.bind(t))
        }
    if (r) {
        const $ = r.call(t, t);
        tt($) && (n.data = yi($))
    }
    if (Jl = !0,
    s)
        for (const $ in s) {
            const re = s[$]
              , ee = He(re) ? re.bind(t, t) : He(re.get) ? re.get.bind(t, t) : yn
              , le = !He(re) && He(re.set) ? re.set.bind(t) : yn
              , B = _n({
                get: ee,
                set: le
            });
            Object.defineProperty(i, $, {
                enumerable: !0,
                configurable: !0,
                get: () => B.value,
                set: J => B.value = J
            })
        }
    if (a)
        for (const $ in a)
            bp(a[$], i, t, $);
    if (l) {
        const $ = He(l) ? l.call(t) : l;
        Reflect.ownKeys($).forEach(re => {
            Rr(re, $[re])
        }
        )
    }
    u && qu(u, n, "c");
    function V($, re) {
        Ie(re) ? re.forEach(ee => $(ee.bind(t))) : re && $(re.bind(t))
    }
    if (V($_, h),
    V(js, f),
    V(j_, p),
    V(xp, g),
    V(V_, x),
    V(W_, m),
    V(Mp, P),
    V(Y_, A),
    V(q_, C),
    V(Qc, v),
    V(yp, M),
    V(K_, S),
    Ie(T))
        if (T.length) {
            const $ = n.exposed || (n.exposed = {});
            T.forEach(re => {
                Object.defineProperty($, re, {
                    get: () => t[re],
                    set: ee => t[re] = ee
                })
            }
            )
        } else
            n.exposed || (n.exposed = {});
    b && n.render === yn && (n.render = b),
    F != null && (n.inheritAttrs = F),
    k && (n.components = k),
    X && (n.directives = X)
}
function ev(n, e, t=yn) {
    Ie(n) && (n = Zl(n));
    for (const i in n) {
        const r = n[i];
        let s;
        tt(r) ? "default"in r ? s = Jt(r.from || i, r.default, !0) : s = Jt(r.from || i) : s = Jt(r),
        Et(s) ? Object.defineProperty(e, i, {
            enumerable: !0,
            configurable: !0,
            get: () => s.value,
            set: o => s.value = o
        }) : e[i] = s
    }
}
function qu(n, e, t) {
    ln(Ie(n) ? n.map(i => i.bind(e.proxy)) : n.bind(e.proxy), e, t)
}
function bp(n, e, t, i) {
    const r = i.includes(".") ? pp(t, i) : () => t[i];
    if (lt(n)) {
        const s = e[n];
        He(s) && ms(r, s)
    } else if (He(n))
        ms(r, n.bind(t));
    else if (tt(n))
        if (Ie(n))
            n.forEach(s => bp(s, e, t, i));
        else {
            const s = He(n.handler) ? n.handler.bind(t) : e[n.handler];
            He(s) && ms(r, s, n)
        }
}
function tu(n) {
    const e = n.type
      , {mixins: t, extends: i} = e
      , {mixins: r, optionsCache: s, config: {optionMergeStrategies: o}} = n.appContext
      , a = s.get(e);
    let l;
    return a ? l = a : !r.length && !t && !i ? l = e : (l = {},
    r.length && r.forEach(c => Jo(l, c, o, !0)),
    Jo(l, e, o)),
    tt(e) && s.set(e, l),
    l
}
function Jo(n, e, t, i=!1) {
    const {mixins: r, extends: s} = e;
    s && Jo(n, s, t, !0),
    r && r.forEach(o => Jo(n, o, t, !0));
    for (const o in e)
        if (!(i && o === "expose")) {
            const a = tv[o] || t && t[o];
            n[o] = a ? a(n[o], e[o]) : e[o]
        }
    return n
}
const tv = {
    data: Yu,
    props: Ju,
    emits: Ju,
    methods: hs,
    computed: hs,
    beforeCreate: Ft,
    created: Ft,
    beforeMount: Ft,
    mounted: Ft,
    beforeUpdate: Ft,
    updated: Ft,
    beforeDestroy: Ft,
    beforeUnmount: Ft,
    destroyed: Ft,
    unmounted: Ft,
    activated: Ft,
    deactivated: Ft,
    errorCaptured: Ft,
    serverPrefetch: Ft,
    components: hs,
    directives: hs,
    watch: iv,
    provide: Yu,
    inject: nv
};
function Yu(n, e) {
    return e ? n ? function() {
        return _t(He(n) ? n.call(this, this) : n, He(e) ? e.call(this, this) : e)
    }
    : e : n
}
function nv(n, e) {
    return hs(Zl(n), Zl(e))
}
function Zl(n) {
    if (Ie(n)) {
        const e = {};
        for (let t = 0; t < n.length; t++)
            e[n[t]] = n[t];
        return e
    }
    return n
}
function Ft(n, e) {
    return n ? [...new Set([].concat(n, e))] : e
}
function hs(n, e) {
    return n ? _t(Object.create(null), n, e) : e
}
function Ju(n, e) {
    return n ? Ie(n) && Ie(e) ? [...new Set([...n, ...e])] : _t(Object.create(null), Ku(n), Ku(e ?? {})) : e
}
function iv(n, e) {
    if (!n)
        return e;
    if (!e)
        return n;
    const t = _t(Object.create(null), n);
    for (const i in e)
        t[i] = Ft(n[i], e[i]);
    return t
}
function Tp() {
    return {
        app: null,
        config: {
            isNativeTag: Eg,
            performance: !1,
            globalProperties: {},
            optionMergeStrategies: {},
            errorHandler: void 0,
            warnHandler: void 0,
            compilerOptions: {}
        },
        mixins: [],
        components: {},
        directives: {},
        provides: Object.create(null),
        optionsCache: new WeakMap,
        propsCache: new WeakMap,
        emitsCache: new WeakMap
    }
}
let rv = 0;
function sv(n, e) {
    return function(i, r=null) {
        He(i) || (i = _t({}, i)),
        r != null && !tt(r) && (r = null);
        const s = Tp()
          , o = new Set;
        let a = !1;
        const l = s.app = {
            _uid: rv++,
            _component: i,
            _props: r,
            _container: null,
            _context: s,
            _instance: null,
            version: kp,
            get config() {
                return s.config
            },
            set config(c) {},
            use(c, ...u) {
                return o.has(c) || (c && He(c.install) ? (o.add(c),
                c.install(l, ...u)) : He(c) && (o.add(c),
                c(l, ...u))),
                l
            },
            mixin(c) {
                return s.mixins.includes(c) || s.mixins.push(c),
                l
            },
            component(c, u) {
                return u ? (s.components[c] = u,
                l) : s.components[c]
            },
            directive(c, u) {
                return u ? (s.directives[c] = u,
                l) : s.directives[c]
            },
            mount(c, u, h) {
                if (!a) {
                    const f = at(i, r);
                    return f.appContext = s,
                    u && e ? e(f, c) : n(f, c, h),
                    a = !0,
                    l._container = c,
                    c.__vue_app__ = l,
                    lu(f.component) || f.component.proxy
                }
            },
            unmount() {
                a && (n(null, l._container),
                delete l._container.__vue_app__)
            },
            provide(c, u) {
                return s.provides[c] = u,
                l
            },
            runWithContext(c) {
                Us = l;
                try {
                    return c()
                } finally {
                    Us = null
                }
            }
        };
        return l
    }
}
let Us = null;
function Rr(n, e) {
    if (gt) {
        let t = gt.provides;
        const i = gt.parent && gt.parent.provides;
        i === t && (t = gt.provides = Object.create(i)),
        t[n] = e
    }
}
function Jt(n, e, t=!1) {
    const i = gt || Yt;
    if (i || Us) {
        const r = i ? i.parent == null ? i.vnode.appContext && i.vnode.appContext.provides : i.parent.provides : Us._context.provides;
        if (r && n in r)
            return r[n];
        if (arguments.length > 1)
            return t && He(e) ? e.call(i && i.proxy) : e
    }
}
function wp() {
    return !!(gt || Yt || Us)
}
function ov(n, e, t, i=!1) {
    const r = {}
      , s = {};
    Xo(s, ba, 1),
    n.propsDefaults = Object.create(null),
    Ap(n, e, r, s);
    for (const o in n.propsOptions[0])
        o in r || (r[o] = void 0);
    t ? n.props = i ? r : Xs(r) : n.type.props ? n.props = r : n.props = s,
    n.attrs = s
}
function av(n, e, t, i) {
    const {props: r, attrs: s, vnode: {patchFlag: o}} = n
      , a = Ze(r)
      , [l] = n.propsOptions;
    let c = !1;
    if ((i || o > 0) && !(o & 16)) {
        if (o & 8) {
            const u = n.vnode.dynamicProps;
            for (let h = 0; h < u.length; h++) {
                let f = u[h];
                if (Ma(n.emitsOptions, f))
                    continue;
                const p = e[f];
                if (l)
                    if (Je(s, f))
                        p !== s[f] && (s[f] = p,
                        c = !0);
                    else {
                        const g = Pn(f);
                        r[g] = Ql(l, a, g, p, n, !1)
                    }
                else
                    p !== s[f] && (s[f] = p,
                    c = !0)
            }
        }
    } else {
        Ap(n, e, r, s) && (c = !0);
        let u;
        for (const h in a)
            (!e || !Je(e, h) && ((u = Vr(h)) === h || !Je(e, u))) && (l ? t && (t[h] !== void 0 || t[u] !== void 0) && (r[h] = Ql(l, a, h, void 0, n, !0)) : delete r[h]);
        if (s !== a)
            for (const h in s)
                (!e || !Je(e, h)) && (delete s[h],
                c = !0)
    }
    c && qn(n, "set", "$attrs")
}
function Ap(n, e, t, i) {
    const [r,s] = n.propsOptions;
    let o = !1, a;
    if (e)
        for (let l in e) {
            if (ds(l))
                continue;
            const c = e[l];
            let u;
            r && Je(r, u = Pn(l)) ? !s || !s.includes(u) ? t[u] = c : (a || (a = {}))[u] = c : Ma(n.emitsOptions, l) || (!(l in i) || c !== i[l]) && (i[l] = c,
            o = !0)
        }
    if (s) {
        const l = Ze(t)
          , c = a || rt;
        for (let u = 0; u < s.length; u++) {
            const h = s[u];
            t[h] = Ql(r, l, h, c[h], n, !Je(c, h))
        }
    }
    return o
}
function Ql(n, e, t, i, r, s) {
    const o = n[t];
    if (o != null) {
        const a = Je(o, "default");
        if (a && i === void 0) {
            const l = o.default;
            if (o.type !== Function && !o.skipFactory && He(l)) {
                const {propsDefaults: c} = r;
                t in c ? i = c[t] : (Ur(r),
                i = c[t] = l.call(null, e),
                Bi())
            } else
                i = l
        }
        o[0] && (s && !a ? i = !1 : o[1] && (i === "" || i === Vr(t)) && (i = !0))
    }
    return i
}
function Rp(n, e, t=!1) {
    const i = e.propsCache
      , r = i.get(n);
    if (r)
        return r;
    const s = n.props
      , o = {}
      , a = [];
    let l = !1;
    if (!He(n)) {
        const u = h => {
            l = !0;
            const [f,p] = Rp(h, e, !0);
            _t(o, f),
            p && a.push(...p)
        }
        ;
        !t && e.mixins.length && e.mixins.forEach(u),
        n.extends && u(n.extends),
        n.mixins && n.mixins.forEach(u)
    }
    if (!s && !l)
        return tt(n) && i.set(n, Sr),
        Sr;
    if (Ie(s))
        for (let u = 0; u < s.length; u++) {
            const h = Pn(s[u]);
            Zu(h) && (o[h] = rt)
        }
    else if (s)
        for (const u in s) {
            const h = Pn(u);
            if (Zu(h)) {
                const f = s[u]
                  , p = o[h] = Ie(f) || He(f) ? {
                    type: f
                } : _t({}, f);
                if (p) {
                    const g = th(Boolean, p.type)
                      , x = th(String, p.type);
                    p[0] = g > -1,
                    p[1] = x < 0 || g < x,
                    (g > -1 || Je(p, "default")) && a.push(h)
                }
            }
        }
    const c = [o, a];
    return tt(n) && i.set(n, c),
    c
}
function Zu(n) {
    return n[0] !== "$"
}
function Qu(n) {
    const e = n && n.toString().match(/^\s*(function|class) (\w+)/);
    return e ? e[2] : n === null ? "null" : ""
}
function eh(n, e) {
    return Qu(n) === Qu(e)
}
function th(n, e) {
    return Ie(e) ? e.findIndex(t => eh(t, n)) : He(e) && eh(e, n) ? 0 : -1
}
const Cp = n => n[0] === "_" || n === "$stable"
  , nu = n => Ie(n) ? n.map(rn) : [rn(n)]
  , lv = (n, e, t) => {
    if (e._n)
        return e;
    const i = qc( (...r) => nu(e(...r)), t);
    return i._c = !1,
    i
}
  , Pp = (n, e, t) => {
    const i = n._ctx;
    for (const r in n) {
        if (Cp(r))
            continue;
        const s = n[r];
        if (He(s))
            e[r] = lv(r, s, i);
        else if (s != null) {
            const o = nu(s);
            e[r] = () => o
        }
    }
}
  , Lp = (n, e) => {
    const t = nu(e);
    n.slots.default = () => t
}
  , cv = (n, e) => {
    if (n.vnode.shapeFlag & 32) {
        const t = e._;
        t ? (n.slots = Ze(e),
        Xo(e, "_", t)) : Pp(e, n.slots = {})
    } else
        n.slots = {},
        e && Lp(n, e);
    Xo(n.slots, ba, 1)
}
  , uv = (n, e, t) => {
    const {vnode: i, slots: r} = n;
    let s = !0
      , o = rt;
    if (i.shapeFlag & 32) {
        const a = e._;
        a ? t && a === 1 ? s = !1 : (_t(r, e),
        !t && a === 1 && delete r._) : (s = !e.$stable,
        Pp(e, r)),
        o = e
    } else
        e && (Lp(n, e),
        o = {
            default: 1
        });
    if (s)
        for (const a in r)
            !Cp(a) && !(a in o) && delete r[a]
}
;
function Zo(n, e, t, i, r=!1) {
    if (Ie(n)) {
        n.forEach( (f, p) => Zo(f, e && (Ie(e) ? e[p] : e), t, i, r));
        return
    }
    if (Ar(i) && !r)
        return;
    const s = i.shapeFlag & 4 ? lu(i.component) || i.component.proxy : i.el
      , o = r ? null : s
      , {i: a, r: l} = n
      , c = e && e.r
      , u = a.refs === rt ? a.refs = {} : a.refs
      , h = a.setupState;
    if (c != null && c !== l && (lt(c) ? (u[c] = null,
    Je(h, c) && (h[c] = null)) : Et(c) && (c.value = null)),
    He(l))
        mi(l, a, 12, [o, u]);
    else {
        const f = lt(l)
          , p = Et(l);
        if (f || p) {
            const g = () => {
                if (n.f) {
                    const x = f ? Je(h, l) ? h[l] : u[l] : l.value;
                    r ? Ie(x) && zc(x, s) : Ie(x) ? x.includes(s) || x.push(s) : f ? (u[l] = [s],
                    Je(h, l) && (h[l] = u[l])) : (l.value = [s],
                    n.k && (u[n.k] = l.value))
                } else
                    f ? (u[l] = o,
                    Je(h, l) && (h[l] = o)) : p && (l.value = o,
                    n.k && (u[n.k] = o))
            }
            ;
            o ? (g.id = -1,
            wt(g, t)) : g()
        }
    }
}
let ti = !1;
const oo = n => /svg/.test(n.namespaceURI) && n.tagName !== "foreignObject"
  , ao = n => n.nodeType === 8;
function hv(n) {
    const {mt: e, p: t, o: {patchProp: i, createText: r, nextSibling: s, parentNode: o, remove: a, insert: l, createComment: c}} = n
      , u = (d, v) => {
        if (!v.hasChildNodes()) {
            t(null, d, v),
            Ko(),
            v._vnode = d;
            return
        }
        ti = !1,
        h(v.firstChild, d, null, null, null),
        Ko(),
        v._vnode = d,
        ti && console.error("Hydration completed but contains mismatches.")
    }
      , h = (d, v, _, M, b, A=!1) => {
        const C = ao(d) && d.data === "["
          , P = () => x(d, v, _, M, b, C)
          , {type: S, ref: T, shapeFlag: F, patchFlag: k} = v;
        let X = d.nodeType;
        v.el = d,
        k === -2 && (A = !1,
        v.dynamicChildren = null);
        let L = null;
        switch (S) {
        case Dr:
            X !== 3 ? v.children === "" ? (l(v.el = r(""), o(d), d),
            L = d) : L = P() : (d.data !== v.children && (ti = !0,
            d.data = v.children),
            L = s(d));
            break;
        case cn:
            X !== 8 || C ? L = P() : L = s(d);
            break;
        case _s:
            if (C && (d = s(d),
            X = d.nodeType),
            X === 1 || X === 3) {
                L = d;
                const G = !v.children.length;
                for (let V = 0; V < v.staticCount; V++)
                    G && (v.children += L.nodeType === 1 ? L.outerHTML : L.data),
                    V === v.staticCount - 1 && (v.anchor = L),
                    L = s(L);
                return C ? s(L) : L
            } else
                P();
            break;
        case nn:
            C ? L = g(d, v, _, M, b, A) : L = P();
            break;
        default:
            if (F & 1)
                X !== 1 || v.type.toLowerCase() !== d.tagName.toLowerCase() ? L = P() : L = f(d, v, _, M, b, A);
            else if (F & 6) {
                v.slotScopeIds = b;
                const G = o(d);
                if (e(v, G, null, _, M, oo(G), A),
                L = C ? m(d) : s(d),
                L && ao(L) && L.data === "teleport end" && (L = s(L)),
                Ar(v)) {
                    let V;
                    C ? (V = at(nn),
                    V.anchor = L ? L.previousSibling : G.lastChild) : V = d.nodeType === 3 ? zp("") : at("div"),
                    V.el = d,
                    v.component.subTree = V
                }
            } else
                F & 64 ? X !== 8 ? L = P() : L = v.type.hydrate(d, v, _, M, b, A, n, p) : F & 128 && (L = v.type.hydrate(d, v, _, M, oo(o(d)), b, A, n, h))
        }
        return T != null && Zo(T, null, M, v),
        L
    }
      , f = (d, v, _, M, b, A) => {
        A = A || !!v.dynamicChildren;
        const {type: C, props: P, patchFlag: S, shapeFlag: T, dirs: F} = v
          , k = C === "input" && F || C === "option";
        if (k || S !== -1) {
            if (F && bn(v, null, _, "created"),
            P)
                if (k || !A || S & 48)
                    for (const L in P)
                        (k && L.endsWith("value") || Vs(L) && !ds(L)) && i(d, L, null, P[L], !1, void 0, _);
                else
                    P.onClick && i(d, "onClick", null, P.onClick, !1, void 0, _);
            let X;
            if ((X = P && P.onVnodeBeforeMount) && kt(X, _, v),
            F && bn(v, null, _, "beforeMount"),
            ((X = P && P.onVnodeMounted) || F) && dp( () => {
                X && kt(X, _, v),
                F && bn(v, null, _, "mounted")
            }
            , M),
            T & 16 && !(P && (P.innerHTML || P.textContent))) {
                let L = p(d.firstChild, v, d, _, M, b, A);
                for (; L; ) {
                    ti = !0;
                    const G = L;
                    L = L.nextSibling,
                    a(G)
                }
            } else
                T & 8 && d.textContent !== v.children && (ti = !0,
                d.textContent = v.children)
        }
        return d.nextSibling
    }
      , p = (d, v, _, M, b, A, C) => {
        C = C || !!v.dynamicChildren;
        const P = v.children
          , S = P.length;
        for (let T = 0; T < S; T++) {
            const F = C ? P[T] : P[T] = rn(P[T]);
            if (d)
                d = h(d, F, M, b, A, C);
            else {
                if (F.type === Dr && !F.children)
                    continue;
                ti = !0,
                t(null, F, _, null, M, b, oo(_), A)
            }
        }
        return d
    }
      , g = (d, v, _, M, b, A) => {
        const {slotScopeIds: C} = v;
        C && (b = b ? b.concat(C) : C);
        const P = o(d)
          , S = p(s(d), v, P, _, M, b, A);
        return S && ao(S) && S.data === "]" ? s(v.anchor = S) : (ti = !0,
        l(v.anchor = c("]"), P, S),
        S)
    }
      , x = (d, v, _, M, b, A) => {
        if (ti = !0,
        v.el = null,
        A) {
            const S = m(d);
            for (; ; ) {
                const T = s(d);
                if (T && T !== S)
                    a(T);
                else
                    break
            }
        }
        const C = s(d)
          , P = o(d);
        return a(d),
        t(null, v, P, C, _, M, oo(P), b),
        C
    }
      , m = d => {
        let v = 0;
        for (; d; )
            if (d = s(d),
            d && ao(d) && (d.data === "[" && v++,
            d.data === "]")) {
                if (v === 0)
                    return s(d);
                v--
            }
        return d
    }
    ;
    return [u, h]
}
const wt = dp;
function fv(n) {
    return Dp(n)
}
function dv(n) {
    return Dp(n, hv)
}
function Dp(n, e) {
    const t = Wl();
    t.__VUE__ = !0;
    const {insert: i, remove: r, patchProp: s, createElement: o, createText: a, createComment: l, setText: c, setElementText: u, parentNode: h, nextSibling: f, setScopeId: p=yn, insertStaticContent: g} = n
      , x = (y, R, D, O=null, N=null, j=null, Z=!1, Y=null, oe=!!R.dynamicChildren) => {
        if (y === R)
            return;
        y && !gn(y, R) && (O = W(y),
        J(y, N, j, !0),
        y = null),
        R.patchFlag === -2 && (oe = !1,
        R.dynamicChildren = null);
        const {type: Q, ref: be, shapeFlag: w} = R;
        switch (Q) {
        case Dr:
            m(y, R, D, O);
            break;
        case cn:
            d(y, R, D, O);
            break;
        case _s:
            y == null && v(R, D, O, Z);
            break;
        case nn:
            k(y, R, D, O, N, j, Z, Y, oe);
            break;
        default:
            w & 1 ? b(y, R, D, O, N, j, Z, Y, oe) : w & 6 ? X(y, R, D, O, N, j, Z, Y, oe) : (w & 64 || w & 128) && Q.process(y, R, D, O, N, j, Z, Y, oe, ce)
        }
        be != null && N && Zo(be, y && y.ref, j, R || y, !R)
    }
      , m = (y, R, D, O) => {
        if (y == null)
            i(R.el = a(R.children), D, O);
        else {
            const N = R.el = y.el;
            R.children !== y.children && c(N, R.children)
        }
    }
      , d = (y, R, D, O) => {
        y == null ? i(R.el = l(R.children || ""), D, O) : R.el = y.el
    }
      , v = (y, R, D, O) => {
        [y.el,y.anchor] = g(y.children, R, D, O, y.el, y.anchor)
    }
      , _ = ({el: y, anchor: R}, D, O) => {
        let N;
        for (; y && y !== R; )
            N = f(y),
            i(y, D, O),
            y = N;
        i(R, D, O)
    }
      , M = ({el: y, anchor: R}) => {
        let D;
        for (; y && y !== R; )
            D = f(y),
            r(y),
            y = D;
        r(R)
    }
      , b = (y, R, D, O, N, j, Z, Y, oe) => {
        Z = Z || R.type === "svg",
        y == null ? A(R, D, O, N, j, Z, Y, oe) : S(y, R, N, j, Z, Y, oe)
    }
      , A = (y, R, D, O, N, j, Z, Y) => {
        let oe, Q;
        const {type: be, props: w, shapeFlag: E, transition: z, dirs: ie} = y;
        if (oe = y.el = o(y.type, j, w && w.is, w),
        E & 8 ? u(oe, y.children) : E & 16 && P(y.children, oe, null, O, N, j && be !== "foreignObject", Z, Y),
        ie && bn(y, null, O, "created"),
        C(oe, y, y.scopeId, Z, O),
        w) {
            for (const ue in w)
                ue !== "value" && !ds(ue) && s(oe, ue, null, w[ue], j, y.children, O, N, Ae);
            "value"in w && s(oe, "value", null, w.value),
            (Q = w.onVnodeBeforeMount) && kt(Q, O, y)
        }
        ie && bn(y, null, O, "beforeMount");
        const ae = (!N || N && !N.pendingBranch) && z && !z.persisted;
        ae && z.beforeEnter(oe),
        i(oe, R, D),
        ((Q = w && w.onVnodeMounted) || ae || ie) && wt( () => {
            Q && kt(Q, O, y),
            ae && z.enter(oe),
            ie && bn(y, null, O, "mounted")
        }
        , N)
    }
      , C = (y, R, D, O, N) => {
        if (D && p(y, D),
        O)
            for (let j = 0; j < O.length; j++)
                p(y, O[j]);
        if (N) {
            let j = N.subTree;
            if (R === j) {
                const Z = N.vnode;
                C(y, Z, Z.scopeId, Z.slotScopeIds, N.parent)
            }
        }
    }
      , P = (y, R, D, O, N, j, Z, Y, oe=0) => {
        for (let Q = oe; Q < y.length; Q++) {
            const be = y[Q] = Y ? hi(y[Q]) : rn(y[Q]);
            x(null, be, R, D, O, N, j, Z, Y)
        }
    }
      , S = (y, R, D, O, N, j, Z) => {
        const Y = R.el = y.el;
        let {patchFlag: oe, dynamicChildren: Q, dirs: be} = R;
        oe |= y.patchFlag & 16;
        const w = y.props || rt
          , E = R.props || rt;
        let z;
        D && bi(D, !1),
        (z = E.onVnodeBeforeUpdate) && kt(z, D, R, y),
        be && bn(R, y, D, "beforeUpdate"),
        D && bi(D, !0);
        const ie = N && R.type !== "foreignObject";
        if (Q ? T(y.dynamicChildren, Q, Y, D, O, ie, j) : Z || re(y, R, Y, null, D, O, ie, j, !1),
        oe > 0) {
            if (oe & 16)
                F(Y, R, w, E, D, O, N);
            else if (oe & 2 && w.class !== E.class && s(Y, "class", null, E.class, N),
            oe & 4 && s(Y, "style", w.style, E.style, N),
            oe & 8) {
                const ae = R.dynamicProps;
                for (let ue = 0; ue < ae.length; ue++) {
                    const Se = ae[ue]
                      , pe = w[Se]
                      , Ee = E[Se];
                    (Ee !== pe || Se === "value") && s(Y, Se, pe, Ee, N, y.children, D, O, Ae)
                }
            }
            oe & 1 && y.children !== R.children && u(Y, R.children)
        } else
            !Z && Q == null && F(Y, R, w, E, D, O, N);
        ((z = E.onVnodeUpdated) || be) && wt( () => {
            z && kt(z, D, R, y),
            be && bn(R, y, D, "updated")
        }
        , O)
    }
      , T = (y, R, D, O, N, j, Z) => {
        for (let Y = 0; Y < R.length; Y++) {
            const oe = y[Y]
              , Q = R[Y]
              , be = oe.el && (oe.type === nn || !gn(oe, Q) || oe.shapeFlag & 70) ? h(oe.el) : D;
            x(oe, Q, be, null, O, N, j, Z, !0)
        }
    }
      , F = (y, R, D, O, N, j, Z) => {
        if (D !== O) {
            if (D !== rt)
                for (const Y in D)
                    !ds(Y) && !(Y in O) && s(y, Y, D[Y], null, Z, R.children, N, j, Ae);
            for (const Y in O) {
                if (ds(Y))
                    continue;
                const oe = O[Y]
                  , Q = D[Y];
                oe !== Q && Y !== "value" && s(y, Y, Q, oe, Z, R.children, N, j, Ae)
            }
            "value"in O && s(y, "value", D.value, O.value)
        }
    }
      , k = (y, R, D, O, N, j, Z, Y, oe) => {
        const Q = R.el = y ? y.el : a("")
          , be = R.anchor = y ? y.anchor : a("");
        let {patchFlag: w, dynamicChildren: E, slotScopeIds: z} = R;
        z && (Y = Y ? Y.concat(z) : z),
        y == null ? (i(Q, D, O),
        i(be, D, O),
        P(R.children, D, be, N, j, Z, Y, oe)) : w > 0 && w & 64 && E && y.dynamicChildren ? (T(y.dynamicChildren, E, D, N, j, Z, Y),
        (R.key != null || N && R === N.subTree) && Ip(y, R, !0)) : re(y, R, D, be, N, j, Z, Y, oe)
    }
      , X = (y, R, D, O, N, j, Z, Y, oe) => {
        R.slotScopeIds = Y,
        y == null ? R.shapeFlag & 512 ? N.ctx.activate(R, D, O, Z, oe) : L(R, D, O, N, j, Z, oe) : G(y, R, oe)
    }
      , L = (y, R, D, O, N, j, Z) => {
        const Y = y.component = yv(y, O, N);
        if ($s(y) && (Y.ctx.renderer = ce),
        Mv(Y),
        Y.asyncDep) {
            if (N && N.registerDep(Y, V),
            !y.el) {
                const oe = Y.subTree = at(cn);
                d(null, oe, R, D)
            }
            return
        }
        V(Y, y, R, D, N, j, Z)
    }
      , G = (y, R, D) => {
        const O = R.component = y.component;
        if (P_(y, R, D))
            if (O.asyncDep && !O.asyncResolved) {
                $(O, R, D);
                return
            } else
                O.next = R,
                b_(O.update),
                O.update();
        else
            R.el = y.el,
            O.vnode = R
    }
      , V = (y, R, D, O, N, j, Z) => {
        const Y = () => {
            if (y.isMounted) {
                let {next: be, bu: w, u: E, parent: z, vnode: ie} = y, ae = be, ue;
                bi(y, !1),
                be ? (be.el = ie.el,
                $(y, be, Z)) : be = ie,
                w && ps(w),
                (ue = be.props && be.props.onVnodeBeforeUpdate) && kt(ue, z, be, ie),
                bi(y, !0);
                const Se = Xa(y)
                  , pe = y.subTree;
                y.subTree = Se,
                x(pe, Se, h(pe.el), W(pe), y, N, j),
                be.el = Se.el,
                ae === null && Yc(y, Se.el),
                E && wt(E, N),
                (ue = be.props && be.props.onVnodeUpdated) && wt( () => kt(ue, z, be, ie), N)
            } else {
                let be;
                const {el: w, props: E} = R
                  , {bm: z, m: ie, parent: ae} = y
                  , ue = Ar(R);
                if (bi(y, !1),
                z && ps(z),
                !ue && (be = E && E.onVnodeBeforeMount) && kt(be, ae, R),
                bi(y, !0),
                w && he) {
                    const Se = () => {
                        y.subTree = Xa(y),
                        he(w, y.subTree, y, N, null)
                    }
                    ;
                    ue ? R.type.__asyncLoader().then( () => !y.isUnmounted && Se()) : Se()
                } else {
                    const Se = y.subTree = Xa(y);
                    x(null, Se, D, O, y, N, j),
                    R.el = Se.el
                }
                if (ie && wt(ie, N),
                !ue && (be = E && E.onVnodeMounted)) {
                    const Se = R;
                    wt( () => kt(be, ae, Se), N)
                }
                (R.shapeFlag & 256 || ae && Ar(ae.vnode) && ae.vnode.shapeFlag & 256) && y.a && wt(y.a, N),
                y.isMounted = !0,
                R = D = O = null
            }
        }
          , oe = y.effect = new Gc(Y, () => ya(Q),y.scope)
          , Q = y.update = () => oe.run();
        Q.id = y.uid,
        bi(y, !0),
        Q()
    }
      , $ = (y, R, D) => {
        R.component = y;
        const O = y.vnode.props;
        y.vnode = R,
        y.next = null,
        av(y, R.props, O, D),
        uv(y, R.children, D),
        Wr(),
        Gu(),
        Xr()
    }
      , re = (y, R, D, O, N, j, Z, Y, oe=!1) => {
        const Q = y && y.children
          , be = y ? y.shapeFlag : 0
          , w = R.children
          , {patchFlag: E, shapeFlag: z} = R;
        if (E > 0) {
            if (E & 128) {
                le(Q, w, D, O, N, j, Z, Y, oe);
                return
            } else if (E & 256) {
                ee(Q, w, D, O, N, j, Z, Y, oe);
                return
            }
        }
        z & 8 ? (be & 16 && Ae(Q, N, j),
        w !== Q && u(D, w)) : be & 16 ? z & 16 ? le(Q, w, D, O, N, j, Z, Y, oe) : Ae(Q, N, j, !0) : (be & 8 && u(D, ""),
        z & 16 && P(w, D, O, N, j, Z, Y, oe))
    }
      , ee = (y, R, D, O, N, j, Z, Y, oe) => {
        y = y || Sr,
        R = R || Sr;
        const Q = y.length
          , be = R.length
          , w = Math.min(Q, be);
        let E;
        for (E = 0; E < w; E++) {
            const z = R[E] = oe ? hi(R[E]) : rn(R[E]);
            x(y[E], z, D, null, N, j, Z, Y, oe)
        }
        Q > be ? Ae(y, N, j, !0, !1, w) : P(R, D, O, N, j, Z, Y, oe, w)
    }
      , le = (y, R, D, O, N, j, Z, Y, oe) => {
        let Q = 0;
        const be = R.length;
        let w = y.length - 1
          , E = be - 1;
        for (; Q <= w && Q <= E; ) {
            const z = y[Q]
              , ie = R[Q] = oe ? hi(R[Q]) : rn(R[Q]);
            if (gn(z, ie))
                x(z, ie, D, null, N, j, Z, Y, oe);
            else
                break;
            Q++
        }
        for (; Q <= w && Q <= E; ) {
            const z = y[w]
              , ie = R[E] = oe ? hi(R[E]) : rn(R[E]);
            if (gn(z, ie))
                x(z, ie, D, null, N, j, Z, Y, oe);
            else
                break;
            w--,
            E--
        }
        if (Q > w) {
            if (Q <= E) {
                const z = E + 1
                  , ie = z < be ? R[z].el : O;
                for (; Q <= E; )
                    x(null, R[Q] = oe ? hi(R[Q]) : rn(R[Q]), D, ie, N, j, Z, Y, oe),
                    Q++
            }
        } else if (Q > E)
            for (; Q <= w; )
                J(y[Q], N, j, !0),
                Q++;
        else {
            const z = Q
              , ie = Q
              , ae = new Map;
            for (Q = ie; Q <= E; Q++) {
                const ke = R[Q] = oe ? hi(R[Q]) : rn(R[Q]);
                ke.key != null && ae.set(ke.key, Q)
            }
            let ue, Se = 0;
            const pe = E - ie + 1;
            let Ee = !1
              , Ne = 0;
            const je = new Array(pe);
            for (Q = 0; Q < pe; Q++)
                je[Q] = 0;
            for (Q = z; Q <= w; Q++) {
                const ke = y[Q];
                if (Se >= pe) {
                    J(ke, N, j, !0);
                    continue
                }
                let Le;
                if (ke.key != null)
                    Le = ae.get(ke.key);
                else
                    for (ue = ie; ue <= E; ue++)
                        if (je[ue - ie] === 0 && gn(ke, R[ue])) {
                            Le = ue;
                            break
                        }
                Le === void 0 ? J(ke, N, j, !0) : (je[Le - ie] = Q + 1,
                Le >= Ne ? Ne = Le : Ee = !0,
                x(ke, R[Le], D, null, N, j, Z, Y, oe),
                Se++)
            }
            const me = Ee ? pv(je) : Sr;
            for (ue = me.length - 1,
            Q = pe - 1; Q >= 0; Q--) {
                const ke = ie + Q
                  , Le = R[ke]
                  , Fe = ke + 1 < be ? R[ke + 1].el : O;
                je[Q] === 0 ? x(null, Le, D, Fe, N, j, Z, Y, oe) : Ee && (ue < 0 || Q !== me[ue] ? B(Le, D, Fe, 2) : ue--)
            }
        }
    }
      , B = (y, R, D, O, N=null) => {
        const {el: j, type: Z, transition: Y, children: oe, shapeFlag: Q} = y;
        if (Q & 6) {
            B(y.component.subTree, R, D, O);
            return
        }
        if (Q & 128) {
            y.suspense.move(R, D, O);
            return
        }
        if (Q & 64) {
            Z.move(y, R, D, ce);
            return
        }
        if (Z === nn) {
            i(j, R, D);
            for (let w = 0; w < oe.length; w++)
                B(oe[w], R, D, O);
            i(y.anchor, R, D);
            return
        }
        if (Z === _s) {
            _(y, R, D);
            return
        }
        if (O !== 2 && Q & 1 && Y)
            if (O === 0)
                Y.beforeEnter(j),
                i(j, R, D),
                wt( () => Y.enter(j), N);
            else {
                const {leave: w, delayLeave: E, afterLeave: z} = Y
                  , ie = () => i(j, R, D)
                  , ae = () => {
                    w(j, () => {
                        ie(),
                        z && z()
                    }
                    )
                }
                ;
                E ? E(j, ie, ae) : ae()
            }
        else
            i(j, R, D)
    }
      , J = (y, R, D, O=!1, N=!1) => {
        const {type: j, props: Z, ref: Y, children: oe, dynamicChildren: Q, shapeFlag: be, patchFlag: w, dirs: E} = y;
        if (Y != null && Zo(Y, null, D, y, !0),
        be & 256) {
            R.ctx.deactivate(y);
            return
        }
        const z = be & 1 && E
          , ie = !Ar(y);
        let ae;
        if (ie && (ae = Z && Z.onVnodeBeforeUnmount) && kt(ae, R, y),
        be & 6)
            Te(y.component, D, O);
        else {
            if (be & 128) {
                y.suspense.unmount(D, O);
                return
            }
            z && bn(y, null, R, "beforeUnmount"),
            be & 64 ? y.type.remove(y, R, D, N, ce, O) : Q && (j !== nn || w > 0 && w & 64) ? Ae(Q, R, D, !1, !0) : (j === nn && w & 384 || !N && be & 16) && Ae(oe, R, D),
            O && fe(y)
        }
        (ie && (ae = Z && Z.onVnodeUnmounted) || z) && wt( () => {
            ae && kt(ae, R, y),
            z && bn(y, null, R, "unmounted")
        }
        , D)
    }
      , fe = y => {
        const {type: R, el: D, anchor: O, transition: N} = y;
        if (R === nn) {
            _e(D, O);
            return
        }
        if (R === _s) {
            M(y);
            return
        }
        const j = () => {
            r(D),
            N && !N.persisted && N.afterLeave && N.afterLeave()
        }
        ;
        if (y.shapeFlag & 1 && N && !N.persisted) {
            const {leave: Z, delayLeave: Y} = N
              , oe = () => Z(D, j);
            Y ? Y(y.el, j, oe) : oe()
        } else
            j()
    }
      , _e = (y, R) => {
        let D;
        for (; y !== R; )
            D = f(y),
            r(y),
            y = D;
        r(R)
    }
      , Te = (y, R, D) => {
        const {bum: O, scope: N, update: j, subTree: Z, um: Y} = y;
        O && ps(O),
        N.stop(),
        j && (j.active = !1,
        J(Z, y, R, D)),
        Y && wt(Y, R),
        wt( () => {
            y.isUnmounted = !0
        }
        , R),
        R && R.pendingBranch && !R.isUnmounted && y.asyncDep && !y.asyncResolved && y.suspenseId === R.pendingId && (R.deps--,
        R.deps === 0 && R.resolve())
    }
      , Ae = (y, R, D, O=!1, N=!1, j=0) => {
        for (let Z = j; Z < y.length; Z++)
            J(y[Z], R, D, O, N)
    }
      , W = y => y.shapeFlag & 6 ? W(y.component.subTree) : y.shapeFlag & 128 ? y.suspense.next() : f(y.anchor || y.el)
      , se = (y, R, D) => {
        y == null ? R._vnode && J(R._vnode, null, null, !0) : x(R._vnode || null, y, R, null, null, null, D),
        Gu(),
        Ko(),
        R._vnode = y
    }
      , ce = {
        p: x,
        um: J,
        m: B,
        r: fe,
        mt: L,
        mc: P,
        pc: re,
        pbc: T,
        n: W,
        o: n
    };
    let ge, he;
    return e && ([ge,he] = e(ce)),
    {
        render: se,
        hydrate: ge,
        createApp: sv(se, ge)
    }
}
function bi({effect: n, update: e}, t) {
    n.allowRecurse = e.allowRecurse = t
}
function Ip(n, e, t=!1) {
    const i = n.children
      , r = e.children;
    if (Ie(i) && Ie(r))
        for (let s = 0; s < i.length; s++) {
            const o = i[s];
            let a = r[s];
            a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = r[s] = hi(r[s]),
            a.el = o.el),
            t || Ip(o, a)),
            a.type === Dr && (a.el = o.el)
        }
}
function pv(n) {
    const e = n.slice()
      , t = [0];
    let i, r, s, o, a;
    const l = n.length;
    for (i = 0; i < l; i++) {
        const c = n[i];
        if (c !== 0) {
            if (r = t[t.length - 1],
            n[r] < c) {
                e[i] = r,
                t.push(i);
                continue
            }
            for (s = 0,
            o = t.length - 1; s < o; )
                a = s + o >> 1,
                n[t[a]] < c ? s = a + 1 : o = a;
            c < n[t[s]] && (s > 0 && (e[i] = t[s - 1]),
            t[s] = i)
        }
    }
    for (s = t.length,
    o = t[s - 1]; s-- > 0; )
        t[s] = o,
        o = e[o];
    return t
}
const mv = n => n.__isTeleport
  , nn = Symbol.for("v-fgt")
  , Dr = Symbol.for("v-txt")
  , cn = Symbol.for("v-cmt")
  , _s = Symbol.for("v-stc")
  , vs = [];
let an = null;
function Wn(n=!1) {
    vs.push(an = n ? null : [])
}
function Up() {
    vs.pop(),
    an = vs[vs.length - 1] || null
}
let Ir = 1;
function nh(n) {
    Ir += n
}
function Np(n) {
    return n.dynamicChildren = Ir > 0 ? an || Sr : null,
    Up(),
    Ir > 0 && an && an.push(n),
    n
}
function iu(n, e, t, i, r, s) {
    return Np(ru(n, e, t, i, r, s, !0))
}
function pr(n, e, t, i, r) {
    return Np(at(n, e, t, i, r, !0))
}
function Ns(n) {
    return n ? n.__v_isVNode === !0 : !1
}
function gn(n, e) {
    return n.type === e.type && n.key === e.key
}
const ba = "__vInternal"
  , Fp = ({key: n}) => n ?? null
  , Ho = ({ref: n, ref_key: e, ref_for: t}) => (typeof n == "number" && (n = "" + n),
n != null ? lt(n) || Et(n) || He(n) ? {
    i: Yt,
    r: n,
    k: e,
    f: !!t
} : n : null);
function ru(n, e=null, t=null, i=0, r=null, s=n === nn ? 0 : 1, o=!1, a=!1) {
    const l = {
        __v_isVNode: !0,
        __v_skip: !0,
        type: n,
        props: e,
        key: e && Fp(e),
        ref: e && Ho(e),
        scopeId: Sa,
        slotScopeIds: null,
        children: t,
        component: null,
        suspense: null,
        ssContent: null,
        ssFallback: null,
        dirs: null,
        transition: null,
        el: null,
        anchor: null,
        target: null,
        targetAnchor: null,
        staticCount: 0,
        shapeFlag: s,
        patchFlag: i,
        dynamicProps: r,
        dynamicChildren: null,
        appContext: null,
        ctx: Yt
    };
    return a ? (su(l, t),
    s & 128 && n.normalize(l)) : t && (l.shapeFlag |= lt(t) ? 8 : 16),
    Ir > 0 && !o && an && (l.patchFlag > 0 || s & 6) && l.patchFlag !== 32 && an.push(l),
    l
}
const at = gv;
function gv(n, e=null, t=null, i=0, r=null, s=!1) {
    if ((!n || n === Sp) && (n = cn),
    Ns(n)) {
        const a = Yn(n, e, !0);
        return t && su(a, t),
        Ir > 0 && !s && an && (a.shapeFlag & 6 ? an[an.indexOf(n)] = a : an.push(a)),
        a.patchFlag |= -2,
        a
    }
    if (Tv(n) && (n = n.__vccOpts),
    e) {
        e = Op(e);
        let {class: a, style: l} = e;
        a && !lt(a) && (e.class = va(a)),
        tt(l) && (ep(l) && !Ie(l) && (l = _t({}, l)),
        e.style = _a(l))
    }
    const o = lt(n) ? 1 : hp(n) ? 128 : mv(n) ? 64 : tt(n) ? 4 : He(n) ? 2 : 0;
    return ru(n, e, t, i, r, o, s, !0)
}
function Op(n) {
    return n ? ep(n) || ba in n ? _t({}, n) : n : null
}
function Yn(n, e, t=!1) {
    const {props: i, ref: r, patchFlag: s, children: o} = n
      , a = e ? _v(i || {}, e) : i;
    return {
        __v_isVNode: !0,
        __v_skip: !0,
        type: n.type,
        props: a,
        key: a && Fp(a),
        ref: e && e.ref ? t && r ? Ie(r) ? r.concat(Ho(e)) : [r, Ho(e)] : Ho(e) : r,
        scopeId: n.scopeId,
        slotScopeIds: n.slotScopeIds,
        children: o,
        target: n.target,
        targetAnchor: n.targetAnchor,
        staticCount: n.staticCount,
        shapeFlag: n.shapeFlag,
        patchFlag: e && n.type !== nn ? s === -1 ? 16 : s | 16 : s,
        dynamicProps: n.dynamicProps,
        dynamicChildren: n.dynamicChildren,
        appContext: n.appContext,
        dirs: n.dirs,
        transition: n.transition,
        component: n.component,
        suspense: n.suspense,
        ssContent: n.ssContent && Yn(n.ssContent),
        ssFallback: n.ssFallback && Yn(n.ssFallback),
        el: n.el,
        anchor: n.anchor,
        ctx: n.ctx,
        ce: n.ce
    }
}
function zp(n=" ", e=0) {
    return at(Dr, null, n, e)
}
function HR(n, e) {
    const t = at(_s, null, n);
    return t.staticCount = e,
    t
}
function rn(n) {
    return n == null || typeof n == "boolean" ? at(cn) : Ie(n) ? at(nn, null, n.slice()) : typeof n == "object" ? hi(n) : at(Dr, null, String(n))
}
function hi(n) {
    return n.el === null && n.patchFlag !== -1 || n.memo ? n : Yn(n)
}
function su(n, e) {
    let t = 0;
    const {shapeFlag: i} = n;
    if (e == null)
        e = null;
    else if (Ie(e))
        t = 16;
    else if (typeof e == "object")
        if (i & 65) {
            const r = e.default;
            r && (r._c && (r._d = !1),
            su(n, r()),
            r._c && (r._d = !0));
            return
        } else {
            t = 32;
            const r = e._;
            !r && !(ba in e) ? e._ctx = Yt : r === 3 && Yt && (Yt.slots._ === 1 ? e._ = 1 : (e._ = 2,
            n.patchFlag |= 1024))
        }
    else
        He(e) ? (e = {
            default: e,
            _ctx: Yt
        },
        t = 32) : (e = String(e),
        i & 64 ? (t = 16,
        e = [zp(e)]) : t = 8);
    n.children = e,
    n.shapeFlag |= t
}
function _v(...n) {
    const e = {};
    for (let t = 0; t < n.length; t++) {
        const i = n[t];
        for (const r in i)
            if (r === "class")
                e.class !== i.class && (e.class = va([e.class, i.class]));
            else if (r === "style")
                e.style = _a([e.style, i.style]);
            else if (Vs(r)) {
                const s = e[r]
                  , o = i[r];
                o && s !== o && !(Ie(s) && s.includes(o)) && (e[r] = s ? [].concat(s, o) : o)
            } else
                r !== "" && (e[r] = i[r])
    }
    return e
}
function kt(n, e, t, i=null) {
    ln(n, e, 7, [t, i])
}
const vv = Tp();
let xv = 0;
function yv(n, e, t) {
    const i = n.type
      , r = (e ? e.appContext : n.appContext) || vv
      , s = {
        uid: xv++,
        vnode: n,
        type: i,
        parent: e,
        appContext: r,
        root: null,
        next: null,
        subTree: null,
        effect: null,
        update: null,
        scope: new zg(!0),
        render: null,
        proxy: null,
        exposed: null,
        exposeProxy: null,
        withProxy: null,
        provides: e ? e.provides : Object.create(r.provides),
        accessCache: null,
        renderCache: [],
        components: null,
        directives: null,
        propsOptions: Rp(i, r),
        emitsOptions: up(i, r),
        emit: null,
        emitted: null,
        propsDefaults: rt,
        inheritAttrs: i.inheritAttrs,
        ctx: rt,
        data: rt,
        props: rt,
        attrs: rt,
        slots: rt,
        refs: rt,
        setupState: rt,
        setupContext: null,
        attrsProxy: null,
        slotsProxy: null,
        suspense: t,
        suspenseId: t ? t.pendingId : 0,
        asyncDep: null,
        asyncResolved: !1,
        isMounted: !1,
        isUnmounted: !1,
        isDeactivated: !1,
        bc: null,
        c: null,
        bm: null,
        m: null,
        bu: null,
        u: null,
        um: null,
        bum: null,
        da: null,
        a: null,
        rtg: null,
        rtc: null,
        ec: null,
        sp: null
    };
    return s.ctx = {
        _: s
    },
    s.root = e ? e.root : s,
    s.emit = w_.bind(null, s),
    n.ce && n.ce(s),
    s
}
let gt = null;
const ou = () => gt || Yt;
let au, qi, ih = "__VUE_INSTANCE_SETTERS__";
(qi = Wl()[ih]) || (qi = Wl()[ih] = []),
qi.push(n => gt = n),
au = n => {
    qi.length > 1 ? qi.forEach(e => e(n)) : qi[0](n)
}
;
const Ur = n => {
    au(n),
    n.scope.on()
}
  , Bi = () => {
    gt && gt.scope.off(),
    au(null)
}
;
function Bp(n) {
    return n.vnode.shapeFlag & 4
}
let Nr = !1;
function Mv(n, e=!1) {
    Nr = e;
    const {props: t, children: i} = n.vnode
      , r = Bp(n);
    ov(n, t, r, e),
    cv(n, i);
    const s = r ? Sv(n, e) : void 0;
    return Nr = !1,
    s
}
function Sv(n, e) {
    const t = n.type;
    n.accessCache = Object.create(null),
    n.proxy = tp(new Proxy(n.ctx,Z_));
    const {setup: i} = t;
    if (i) {
        const r = n.setupContext = i.length > 1 ? bv(n) : null;
        Ur(n),
        Wr();
        const s = mi(i, n, 0, [n.props, r]);
        if (Xr(),
        Bi(),
        Od(s)) {
            if (s.then(Bi, Bi),
            e)
                return s.then(o => {
                    ec(n, o, e)
                }
                ).catch(o => {
                    $r(o, n, 0)
                }
                );
            n.asyncDep = s
        } else
            ec(n, s, e)
    } else
        Hp(n, e)
}
function ec(n, e, t) {
    He(e) ? n.type.__ssrInlineRender ? n.ssrRender = e : n.render = e : tt(e) && (n.setupState = sp(e)),
    Hp(n, t)
}
let rh;
function Hp(n, e, t) {
    const i = n.type;
    if (!n.render) {
        if (!e && rh && !i.render) {
            const r = i.template || tu(n).template;
            if (r) {
                const {isCustomElement: s, compilerOptions: o} = n.appContext.config
                  , {delimiters: a, compilerOptions: l} = i
                  , c = _t(_t({
                    isCustomElement: s,
                    delimiters: a
                }, o), l);
                i.render = rh(r, c)
            }
        }
        n.render = i.render || yn
    }
    Ur(n),
    Wr(),
    Q_(n),
    Xr(),
    Bi()
}
function Ev(n) {
    return n.attrsProxy || (n.attrsProxy = new Proxy(n.attrs,{
        get(e, t) {
            return Xt(n, "get", "$attrs"),
            e[t]
        }
    }))
}
function bv(n) {
    const e = t => {
        n.exposed = t || {}
    }
    ;
    return {
        get attrs() {
            return Ev(n)
        },
        slots: n.slots,
        emit: n.emit,
        expose: e
    }
}
function lu(n) {
    if (n.exposed)
        return n.exposeProxy || (n.exposeProxy = new Proxy(sp(tp(n.exposed)),{
            get(e, t) {
                if (t in e)
                    return e[t];
                if (t in gs)
                    return gs[t](n)
            },
            has(e, t) {
                return t in e || t in gs
            }
        }))
}
function tc(n, e=!0) {
    return He(n) ? n.displayName || n.name : n.name || e && n.__name
}
function Tv(n) {
    return He(n) && "__vccOpts"in n
}
const _n = (n, e) => M_(n, e, Nr);
function Kn(n, e, t) {
    const i = arguments.length;
    return i === 2 ? tt(e) && !Ie(e) ? Ns(e) ? at(n, null, [e]) : at(n, e) : at(n, null, e) : (i > 3 ? t = Array.prototype.slice.call(arguments, 2) : i === 3 && Ns(t) && (t = [t]),
    at(n, e, t))
}
const wv = Symbol.for("v-scx")
  , Av = () => Jt(wv)
  , kp = "3.3.4"
  , Rv = "http://www.w3.org/2000/svg"
  , Fi = typeof document < "u" ? document : null
  , sh = Fi && Fi.createElement("template")
  , Cv = {
    insert: (n, e, t) => {
        e.insertBefore(n, t || null)
    }
    ,
    remove: n => {
        const e = n.parentNode;
        e && e.removeChild(n)
    }
    ,
    createElement: (n, e, t, i) => {
        const r = e ? Fi.createElementNS(Rv, n) : Fi.createElement(n, t ? {
            is: t
        } : void 0);
        return n === "select" && i && i.multiple != null && r.setAttribute("multiple", i.multiple),
        r
    }
    ,
    createText: n => Fi.createTextNode(n),
    createComment: n => Fi.createComment(n),
    setText: (n, e) => {
        n.nodeValue = e
    }
    ,
    setElementText: (n, e) => {
        n.textContent = e
    }
    ,
    parentNode: n => n.parentNode,
    nextSibling: n => n.nextSibling,
    querySelector: n => Fi.querySelector(n),
    setScopeId(n, e) {
        n.setAttribute(e, "")
    },
    insertStaticContent(n, e, t, i, r, s) {
        const o = t ? t.previousSibling : e.lastChild;
        if (r && (r === s || r.nextSibling))
            for (; e.insertBefore(r.cloneNode(!0), t),
            !(r === s || !(r = r.nextSibling)); )
                ;
        else {
            sh.innerHTML = i ? `<svg>${n}</svg>` : n;
            const a = sh.content;
            if (i) {
                const l = a.firstChild;
                for (; l.firstChild; )
                    a.appendChild(l.firstChild);
                a.removeChild(l)
            }
            e.insertBefore(a, t)
        }
        return [o ? o.nextSibling : e.firstChild, t ? t.previousSibling : e.lastChild]
    }
};
function Pv(n, e, t) {
    const i = n._vtc;
    i && (e = (e ? [e, ...i] : [...i]).join(" ")),
    e == null ? n.removeAttribute("class") : t ? n.setAttribute("class", e) : n.className = e
}
function Lv(n, e, t) {
    const i = n.style
      , r = lt(t);
    if (t && !r) {
        if (e && !lt(e))
            for (const s in e)
                t[s] == null && nc(i, s, "");
        for (const s in t)
            nc(i, s, t[s])
    } else {
        const s = i.display;
        r ? e !== t && (i.cssText = t) : e && n.removeAttribute("style"),
        "_vod"in n && (i.display = s)
    }
}
const oh = /\s*!important$/;
function nc(n, e, t) {
    if (Ie(t))
        t.forEach(i => nc(n, e, i));
    else if (t == null && (t = ""),
    e.startsWith("--"))
        n.setProperty(e, t);
    else {
        const i = Dv(n, e);
        oh.test(t) ? n.setProperty(Vr(i), t.replace(oh, ""), "important") : n[i] = t
    }
}
const ah = ["Webkit", "Moz", "ms"]
  , Ja = {};
function Dv(n, e) {
    const t = Ja[e];
    if (t)
        return t;
    let i = Pn(e);
    if (i !== "filter" && i in n)
        return Ja[e] = i;
    i = ga(i);
    for (let r = 0; r < ah.length; r++) {
        const s = ah[r] + i;
        if (s in n)
            return Ja[e] = s
    }
    return e
}
const lh = "http://www.w3.org/1999/xlink";
function Iv(n, e, t, i, r) {
    if (i && e.startsWith("xlink:"))
        t == null ? n.removeAttributeNS(lh, e.slice(6, e.length)) : n.setAttributeNS(lh, e, t);
    else {
        const s = Og(e);
        t == null || s && !kd(t) ? n.removeAttribute(e) : n.setAttribute(e, s ? "" : t)
    }
}
function Uv(n, e, t, i, r, s, o) {
    if (e === "innerHTML" || e === "textContent") {
        i && o(i, r, s),
        n[e] = t ?? "";
        return
    }
    const a = n.tagName;
    if (e === "value" && a !== "PROGRESS" && !a.includes("-")) {
        n._value = t;
        const c = a === "OPTION" ? n.getAttribute("value") : n.value
          , u = t ?? "";
        c !== u && (n.value = u),
        t == null && n.removeAttribute(e);
        return
    }
    let l = !1;
    if (t === "" || t == null) {
        const c = typeof n[e];
        c === "boolean" ? t = kd(t) : t == null && c === "string" ? (t = "",
        l = !0) : c === "number" && (t = 0,
        l = !0)
    }
    try {
        n[e] = t
    } catch {}
    l && n.removeAttribute(e)
}
function Nv(n, e, t, i) {
    n.addEventListener(e, t, i)
}
function Fv(n, e, t, i) {
    n.removeEventListener(e, t, i)
}
function Ov(n, e, t, i, r=null) {
    const s = n._vei || (n._vei = {})
      , o = s[e];
    if (i && o)
        o.value = i;
    else {
        const [a,l] = zv(e);
        if (i) {
            const c = s[e] = kv(i, r);
            Nv(n, a, c, l)
        } else
            o && (Fv(n, a, o, l),
            s[e] = void 0)
    }
}
const ch = /(?:Once|Passive|Capture)$/;
function zv(n) {
    let e;
    if (ch.test(n)) {
        e = {};
        let i;
        for (; i = n.match(ch); )
            n = n.slice(0, n.length - i[0].length),
            e[i[0].toLowerCase()] = !0
    }
    return [n[2] === ":" ? n.slice(3) : Vr(n.slice(2)), e]
}
let Za = 0;
const Bv = Promise.resolve()
  , Hv = () => Za || (Bv.then( () => Za = 0),
Za = Date.now());
function kv(n, e) {
    const t = i => {
        if (!i._vts)
            i._vts = Date.now();
        else if (i._vts <= t.attached)
            return;
        ln(Gv(i, t.value), e, 5, [i])
    }
    ;
    return t.value = n,
    t.attached = Hv(),
    t
}
function Gv(n, e) {
    if (Ie(e)) {
        const t = n.stopImmediatePropagation;
        return n.stopImmediatePropagation = () => {
            t.call(n),
            n._stopped = !0
        }
        ,
        e.map(i => r => !r._stopped && i && i(r))
    } else
        return e
}
const uh = /^on[a-z]/
  , Vv = (n, e, t, i, r=!1, s, o, a, l) => {
    e === "class" ? Pv(n, i, r) : e === "style" ? Lv(n, t, i) : Vs(e) ? Oc(e) || Ov(n, e, t, i, o) : (e[0] === "." ? (e = e.slice(1),
    !0) : e[0] === "^" ? (e = e.slice(1),
    !1) : Wv(n, e, i, r)) ? Uv(n, e, i, s, o, a, l) : (e === "true-value" ? n._trueValue = i : e === "false-value" && (n._falseValue = i),
    Iv(n, e, i, r))
}
;
function Wv(n, e, t, i) {
    return i ? !!(e === "innerHTML" || e === "textContent" || e in n && uh.test(e) && He(t)) : e === "spellcheck" || e === "draggable" || e === "translate" || e === "form" || e === "list" && n.tagName === "INPUT" || e === "type" && n.tagName === "TEXTAREA" || uh.test(e) && lt(t) ? !1 : e in n
}
const ni = "transition"
  , es = "animation"
  , cu = (n, {slots: e}) => Kn(H_, Xv(n), e);
cu.displayName = "Transition";
const Gp = {
    name: String,
    type: String,
    css: {
        type: Boolean,
        default: !0
    },
    duration: [String, Number, Object],
    enterFromClass: String,
    enterActiveClass: String,
    enterToClass: String,
    appearFromClass: String,
    appearActiveClass: String,
    appearToClass: String,
    leaveFromClass: String,
    leaveActiveClass: String,
    leaveToClass: String
};
cu.props = _t({}, mp, Gp);
const Ti = (n, e=[]) => {
    Ie(n) ? n.forEach(t => t(...e)) : n && n(...e)
}
  , hh = n => n ? Ie(n) ? n.some(e => e.length > 1) : n.length > 1 : !1;
function Xv(n) {
    const e = {};
    for (const k in n)
        k in Gp || (e[k] = n[k]);
    if (n.css === !1)
        return e;
    const {name: t="v", type: i, duration: r, enterFromClass: s=`${t}-enter-from`, enterActiveClass: o=`${t}-enter-active`, enterToClass: a=`${t}-enter-to`, appearFromClass: l=s, appearActiveClass: c=o, appearToClass: u=a, leaveFromClass: h=`${t}-leave-from`, leaveActiveClass: f=`${t}-leave-active`, leaveToClass: p=`${t}-leave-to`} = n
      , g = $v(r)
      , x = g && g[0]
      , m = g && g[1]
      , {onBeforeEnter: d, onEnter: v, onEnterCancelled: _, onLeave: M, onLeaveCancelled: b, onBeforeAppear: A=d, onAppear: C=v, onAppearCancelled: P=_} = e
      , S = (k, X, L) => {
        wi(k, X ? u : a),
        wi(k, X ? c : o),
        L && L()
    }
      , T = (k, X) => {
        k._isLeaving = !1,
        wi(k, h),
        wi(k, p),
        wi(k, f),
        X && X()
    }
      , F = k => (X, L) => {
        const G = k ? C : v
          , V = () => S(X, k, L);
        Ti(G, [X, V]),
        fh( () => {
            wi(X, k ? l : s),
            ii(X, k ? u : a),
            hh(G) || dh(X, i, x, V)
        }
        )
    }
    ;
    return _t(e, {
        onBeforeEnter(k) {
            Ti(d, [k]),
            ii(k, s),
            ii(k, o)
        },
        onBeforeAppear(k) {
            Ti(A, [k]),
            ii(k, l),
            ii(k, c)
        },
        onEnter: F(!1),
        onAppear: F(!0),
        onLeave(k, X) {
            k._isLeaving = !0;
            const L = () => T(k, X);
            ii(k, h),
            qv(),
            ii(k, f),
            fh( () => {
                k._isLeaving && (wi(k, h),
                ii(k, p),
                hh(M) || dh(k, i, m, L))
            }
            ),
            Ti(M, [k, L])
        },
        onEnterCancelled(k) {
            S(k, !1),
            Ti(_, [k])
        },
        onAppearCancelled(k) {
            S(k, !0),
            Ti(P, [k])
        },
        onLeaveCancelled(k) {
            T(k),
            Ti(b, [k])
        }
    })
}
function $v(n) {
    if (n == null)
        return null;
    if (tt(n))
        return [Qa(n.enter), Qa(n.leave)];
    {
        const e = Qa(n);
        return [e, e]
    }
}
function Qa(n) {
    return Hd(n)
}
function ii(n, e) {
    e.split(/\s+/).forEach(t => t && n.classList.add(t)),
    (n._vtc || (n._vtc = new Set)).add(e)
}
function wi(n, e) {
    e.split(/\s+/).forEach(i => i && n.classList.remove(i));
    const {_vtc: t} = n;
    t && (t.delete(e),
    t.size || (n._vtc = void 0))
}
function fh(n) {
    requestAnimationFrame( () => {
        requestAnimationFrame(n)
    }
    )
}
let jv = 0;
function dh(n, e, t, i) {
    const r = n._endId = ++jv
      , s = () => {
        r === n._endId && i()
    }
    ;
    if (t)
        return setTimeout(s, t);
    const {type: o, timeout: a, propCount: l} = Kv(n, e);
    if (!o)
        return i();
    const c = o + "end";
    let u = 0;
    const h = () => {
        n.removeEventListener(c, f),
        s()
    }
      , f = p => {
        p.target === n && ++u >= l && h()
    }
    ;
    setTimeout( () => {
        u < l && h()
    }
    , a + 1),
    n.addEventListener(c, f)
}
function Kv(n, e) {
    const t = window.getComputedStyle(n)
      , i = g => (t[g] || "").split(", ")
      , r = i(`${ni}Delay`)
      , s = i(`${ni}Duration`)
      , o = ph(r, s)
      , a = i(`${es}Delay`)
      , l = i(`${es}Duration`)
      , c = ph(a, l);
    let u = null
      , h = 0
      , f = 0;
    e === ni ? o > 0 && (u = ni,
    h = o,
    f = s.length) : e === es ? c > 0 && (u = es,
    h = c,
    f = l.length) : (h = Math.max(o, c),
    u = h > 0 ? o > c ? ni : es : null,
    f = u ? u === ni ? s.length : l.length : 0);
    const p = u === ni && /\b(transform|all)(,|$)/.test(i(`${ni}Property`).toString());
    return {
        type: u,
        timeout: h,
        propCount: f,
        hasTransform: p
    }
}
function ph(n, e) {
    for (; n.length < e.length; )
        n = n.concat(n);
    return Math.max(...e.map( (t, i) => mh(t) + mh(n[i])))
}
function mh(n) {
    return Number(n.slice(0, -1).replace(",", ".")) * 1e3
}
function qv() {
    return document.body.offsetHeight
}
const Vp = _t({
    patchProp: Vv
}, Cv);
let xs, gh = !1;
function Yv() {
    return xs || (xs = fv(Vp))
}
function Jv() {
    return xs = gh ? xs : dv(Vp),
    gh = !0,
    xs
}
const Zv = (...n) => {
    const e = Yv().createApp(...n)
      , {mount: t} = e;
    return e.mount = i => {
        const r = Wp(i);
        if (!r)
            return;
        const s = e._component;
        !He(s) && !s.render && !s.template && (s.template = r.innerHTML),
        r.innerHTML = "";
        const o = t(r, !1, r instanceof SVGElement);
        return r instanceof Element && (r.removeAttribute("v-cloak"),
        r.setAttribute("data-v-app", "")),
        o
    }
    ,
    e
}
  , Qv = (...n) => {
    const e = Jv().createApp(...n)
      , {mount: t} = e;
    return e.mount = i => {
        const r = Wp(i);
        if (r)
            return t(r, !0, r instanceof SVGElement)
    }
    ,
    e
}
;
function Wp(n) {
    return lt(n) ? document.querySelector(n) : n
}
const e0 = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/
  , t0 = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/
  , n0 = /^\s*["[{]|^\s*-?\d[\d.]{0,14}\s*$/;
function i0(n, e) {
    if (n === "__proto__" || n === "constructor" && e && typeof e == "object" && "prototype"in e) {
        r0(n);
        return
    }
    return e
}
function r0(n) {
    console.warn(`[destr] Dropping "${n}" key to prevent prototype pollution.`)
}
function Qo(n, e={}) {
    if (typeof n != "string")
        return n;
    const t = n.trim();
    if (n[0] === '"' && n[n.length - 1] === '"')
        return t.slice(1, -1);
    if (t.length <= 9) {
        const i = t.toLowerCase();
        if (i === "true")
            return !0;
        if (i === "false")
            return !1;
        if (i === "undefined")
            return;
        if (i === "null")
            return null;
        if (i === "nan")
            return Number.NaN;
        if (i === "infinity")
            return Number.POSITIVE_INFINITY;
        if (i === "-infinity")
            return Number.NEGATIVE_INFINITY
    }
    if (!n0.test(n)) {
        if (e.strict)
            throw new SyntaxError("[destr] Invalid JSON");
        return n
    }
    try {
        if (e0.test(n) || t0.test(n)) {
            if (e.strict)
                throw new Error("[destr] Possible prototype pollution");
            return JSON.parse(n, i0)
        }
        return JSON.parse(n)
    } catch (i) {
        if (e.strict)
            throw i;
        return n
    }
}
const Xp = /#/g
  , $p = /&/g
  , s0 = /\//g
  , o0 = /=/g
  , a0 = /\?/g
  , Ta = /\+/g
  , l0 = /%5e/gi
  , c0 = /%60/gi
  , u0 = /%7c/gi
  , h0 = /%20/gi
  , f0 = /%252f/gi;
function jp(n) {
    return encodeURI("" + n).replace(u0, "|")
}
function ic(n) {
    return jp(typeof n == "string" ? n : JSON.stringify(n)).replace(Ta, "%2B").replace(h0, "+").replace(Xp, "%23").replace($p, "%26").replace(c0, "`").replace(l0, "^")
}
function el(n) {
    return ic(n).replace(o0, "%3D")
}
function d0(n) {
    return jp(n).replace(Xp, "%23").replace(a0, "%3F").replace(f0, "%2F").replace($p, "%26").replace(Ta, "%2B")
}
function kR(n) {
    return d0(n).replace(s0, "%2F")
}
function ea(n="") {
    try {
        return decodeURIComponent("" + n)
    } catch {
        return "" + n
    }
}
function p0(n) {
    return ea(n.replace(Ta, " "))
}
function m0(n) {
    return ea(n.replace(Ta, " "))
}
function g0(n="") {
    const e = {};
    n[0] === "?" && (n = n.slice(1));
    for (const t of n.split("&")) {
        const i = t.match(/([^=]+)=?(.*)/) || [];
        if (i.length < 2)
            continue;
        const r = p0(i[1]);
        if (r === "__proto__" || r === "constructor")
            continue;
        const s = m0(i[2] || "");
        e[r] === void 0 ? e[r] = s : Array.isArray(e[r]) ? e[r].push(s) : e[r] = [e[r], s]
    }
    return e
}
function _0(n, e) {
    return (typeof e == "number" || typeof e == "boolean") && (e = String(e)),
    e ? Array.isArray(e) ? e.map(t => `${el(n)}=${ic(t)}`).join("&") : `${el(n)}=${ic(e)}` : el(n)
}
function v0(n) {
    return Object.keys(n).filter(e => n[e] !== void 0).map(e => _0(e, n[e])).filter(Boolean).join("&")
}
const x0 = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/
  , y0 = /^[\s\w\0+.-]{2,}:([/\\]{2})?/
  , M0 = /^([/\\]\s*){2,}[^/\\]/;
function Ks(n, e={}) {
    return typeof e == "boolean" && (e = {
        acceptRelative: e
    }),
    e.strict ? x0.test(n) : y0.test(n) || (e.acceptRelative ? M0.test(n) : !1)
}
const S0 = /^[\s\0]*(blob|data|javascript|vbscript):$/i;
function E0(n) {
    return !!n && S0.test(n)
}
const b0 = /\/$|\/\?/;
function rc(n="", e=!1) {
    return e ? b0.test(n) : n.endsWith("/")
}
function Kp(n="", e=!1) {
    if (!e)
        return (rc(n) ? n.slice(0, -1) : n) || "/";
    if (!rc(n, !0))
        return n || "/";
    const [t,...i] = n.split("?");
    return (t.slice(0, -1) || "/") + (i.length > 0 ? `?${i.join("?")}` : "")
}
function sc(n="", e=!1) {
    if (!e)
        return n.endsWith("/") ? n : n + "/";
    if (rc(n, !0))
        return n || "/";
    const [t,...i] = n.split("?");
    return t + "/" + (i.length > 0 ? `?${i.join("?")}` : "")
}
function T0(n="") {
    return n.startsWith("/")
}
function _h(n="") {
    return T0(n) ? n : "/" + n
}
function w0(n, e) {
    if (Yp(e) || Ks(n))
        return n;
    const t = Kp(e);
    return n.startsWith(t) ? n : qs(t, n)
}
function vh(n, e) {
    if (Yp(e))
        return n;
    const t = Kp(e);
    if (!n.startsWith(t))
        return n;
    const i = n.slice(t.length);
    return i[0] === "/" ? i : "/" + i
}
function qp(n, e) {
    const t = wa(n)
      , i = {
        ...g0(t.search),
        ...e
    };
    return t.search = v0(i),
    P0(t)
}
function Yp(n) {
    return !n || n === "/"
}
function A0(n) {
    return n && n !== "/"
}
const R0 = /^\.?\//;
function qs(n, ...e) {
    let t = n || "";
    for (const i of e.filter(r => A0(r)))
        if (t) {
            const r = i.replace(R0, "");
            t = sc(t) + r
        } else
            t = i;
    return t
}
function C0(n, e, t={}) {
    return t.trailingSlash || (n = sc(n),
    e = sc(e)),
    t.leadingSlash || (n = _h(n),
    e = _h(e)),
    t.encoding || (n = ea(n),
    e = ea(e)),
    n === e
}
function wa(n="", e) {
    const t = n.match(/^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/);
    if (t) {
        const [,h,f=""] = t;
        return {
            protocol: h,
            pathname: f,
            href: h + f,
            auth: "",
            host: "",
            search: "",
            hash: ""
        }
    }
    if (!Ks(n, {
        acceptRelative: !0
    }))
        return e ? wa(e + n) : xh(n);
    const [,i="",r,s=""] = n.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || []
      , [,o="",a=""] = s.match(/([^#/?]*)(.*)?/) || []
      , {pathname: l, search: c, hash: u} = xh(a.replace(/\/(?=[A-Za-z]:)/, ""));
    return {
        protocol: i,
        auth: r ? r.slice(0, Math.max(0, r.length - 1)) : "",
        host: o,
        pathname: l,
        search: c,
        hash: u
    }
}
function xh(n="") {
    const [e="",t="",i=""] = (n.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
    return {
        pathname: e,
        search: t,
        hash: i
    }
}
function P0(n) {
    const e = n.pathname || ""
      , t = n.search ? (n.search.startsWith("?") ? "" : "?") + n.search : ""
      , i = n.hash || ""
      , r = n.auth ? n.auth + "@" : ""
      , s = n.host || "";
    return (n.protocol ? n.protocol + "//" : "") + r + s + e + t + i
}
class L0 extends Error {
    constructor(e, t) {
        super(e, t),
        this.name = "FetchError",
        t != null && t.cause && !this.cause && (this.cause = t.cause)
    }
}
function D0(n) {
    var l, c, u, h, f;
    const e = ((l = n.error) == null ? void 0 : l.message) || ((c = n.error) == null ? void 0 : c.toString()) || ""
      , t = ((u = n.request) == null ? void 0 : u.method) || ((h = n.options) == null ? void 0 : h.method) || "GET"
      , i = ((f = n.request) == null ? void 0 : f.url) || String(n.request) || "/"
      , r = `[${t}] ${JSON.stringify(i)}`
      , s = n.response ? `${n.response.status} ${n.response.statusText}` : "<no response>"
      , o = `${r}: ${s}${e ? ` ${e}` : ""}`
      , a = new L0(o,n.error ? {
        cause: n.error
    } : void 0);
    for (const p of ["request", "options", "response"])
        Object.defineProperty(a, p, {
            get() {
                return n[p]
            }
        });
    for (const [p,g] of [["data", "_data"], ["status", "status"], ["statusCode", "status"], ["statusText", "statusText"], ["statusMessage", "statusText"]])
        Object.defineProperty(a, p, {
            get() {
                return n.response && n.response[g]
            }
        });
    return a
}
const I0 = new Set(Object.freeze(["PATCH", "POST", "PUT", "DELETE"]));
function yh(n="GET") {
    return I0.has(n.toUpperCase())
}
function U0(n) {
    if (n === void 0)
        return !1;
    const e = typeof n;
    return e === "string" || e === "number" || e === "boolean" || e === null ? !0 : e !== "object" ? !1 : Array.isArray(n) ? !0 : n.buffer ? !1 : n.constructor && n.constructor.name === "Object" || typeof n.toJSON == "function"
}
const N0 = new Set(["image/svg", "application/xml", "application/xhtml", "application/html"])
  , F0 = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function O0(n="") {
    if (!n)
        return "json";
    const e = n.split(";").shift() || "";
    return F0.test(e) ? "json" : N0.has(e) || e.startsWith("text/") ? "text" : "blob"
}
function z0(n, e, t=globalThis.Headers) {
    const i = {
        ...e,
        ...n
    };
    if (e != null && e.params && (n != null && n.params) && (i.params = {
        ...e == null ? void 0 : e.params,
        ...n == null ? void 0 : n.params
    }),
    e != null && e.query && (n != null && n.query) && (i.query = {
        ...e == null ? void 0 : e.query,
        ...n == null ? void 0 : n.query
    }),
    e != null && e.headers && (n != null && n.headers)) {
        i.headers = new t((e == null ? void 0 : e.headers) || {});
        for (const [r,s] of new t((n == null ? void 0 : n.headers) || {}))
            i.headers.set(r, s)
    }
    return i
}
const B0 = new Set([408, 409, 425, 429, 500, 502, 503, 504])
  , H0 = new Set([101, 204, 205, 304]);
function Jp(n={}) {
    const {fetch: e=globalThis.fetch, Headers: t=globalThis.Headers, AbortController: i=globalThis.AbortController} = n;
    async function r(a) {
        const l = a.error && a.error.name === "AbortError" && !a.options.timeout || !1;
        if (a.options.retry !== !1 && !l) {
            let u;
            typeof a.options.retry == "number" ? u = a.options.retry : u = yh(a.options.method) ? 0 : 1;
            const h = a.response && a.response.status || 500;
            if (u > 0 && (Array.isArray(a.options.retryStatusCodes) ? a.options.retryStatusCodes.includes(h) : B0.has(h))) {
                const f = a.options.retryDelay || 0;
                return f > 0 && await new Promise(p => setTimeout(p, f)),
                s(a.request, {
                    ...a.options,
                    retry: u - 1,
                    timeout: a.options.timeout
                })
            }
        }
        const c = D0(a);
        throw Error.captureStackTrace && Error.captureStackTrace(c, s),
        c
    }
    const s = async function(l, c={}) {
        var f;
        const u = {
            request: l,
            options: z0(c, n.defaults, t),
            response: void 0,
            error: void 0
        };
        if (u.options.method = (f = u.options.method) == null ? void 0 : f.toUpperCase(),
        u.options.onRequest && await u.options.onRequest(u),
        typeof u.request == "string" && (u.options.baseURL && (u.request = w0(u.request, u.options.baseURL)),
        (u.options.query || u.options.params) && (u.request = qp(u.request, {
            ...u.options.params,
            ...u.options.query
        }))),
        u.options.body && yh(u.options.method) && (U0(u.options.body) ? (u.options.body = typeof u.options.body == "string" ? u.options.body : JSON.stringify(u.options.body),
        u.options.headers = new t(u.options.headers || {}),
        u.options.headers.has("content-type") || u.options.headers.set("content-type", "application/json"),
        u.options.headers.has("accept") || u.options.headers.set("accept", "application/json")) : ("pipeTo"in u.options.body && typeof u.options.body.pipeTo == "function" || typeof u.options.body.pipe == "function") && ("duplex"in u.options || (u.options.duplex = "half"))),
        !u.options.signal && u.options.timeout) {
            const p = new i;
            setTimeout( () => p.abort(), u.options.timeout),
            u.options.signal = p.signal
        }
        try {
            u.response = await e(u.request, u.options)
        } catch (p) {
            return u.error = p,
            u.options.onRequestError && await u.options.onRequestError(u),
            await r(u)
        }
        if (u.response.body && !H0.has(u.response.status) && u.options.method !== "HEAD") {
            const p = (u.options.parseResponse ? "json" : u.options.responseType) || O0(u.response.headers.get("content-type") || "");
            switch (p) {
            case "json":
                {
                    const g = await u.response.text()
                      , x = u.options.parseResponse || Qo;
                    u.response._data = x(g);
                    break
                }
            case "stream":
                {
                    u.response._data = u.response.body;
                    break
                }
            default:
                u.response._data = await u.response[p]()
            }
        }
        return u.options.onResponse && await u.options.onResponse(u),
        !u.options.ignoreResponseError && u.response.status >= 400 && u.response.status < 600 ? (u.options.onResponseError && await u.options.onResponseError(u),
        await r(u)) : u.response
    }
      , o = async function(l, c) {
        return (await s(l, c))._data
    };
    return o.raw = s,
    o.native = (...a) => e(...a),
    o.create = (a={}) => Jp({
        ...n,
        defaults: {
            ...n.defaults,
            ...a
        }
    }),
    o
}
const uu = function() {
    if (typeof globalThis < "u")
        return globalThis;
    if (typeof self < "u")
        return self;
    if (typeof window < "u")
        return window;
    if (typeof global < "u")
        return global;
    throw new Error("unable to locate global object")
}()
  , k0 = uu.fetch || ( () => Promise.reject(new Error("[ofetch] global.fetch is not supported!")))
  , G0 = uu.Headers
  , V0 = uu.AbortController
  , W0 = Jp({
    fetch: k0,
    Headers: G0,
    AbortController: V0
})
  , X0 = W0
  , $0 = () => {
    var n;
    return ((n = window == null ? void 0 : window.__NUXT__) == null ? void 0 : n.config) || {}
}
  , ta = $0().app
  , j0 = () => ta.baseURL
  , K0 = () => ta.buildAssetsDir
  , q0 = (...n) => qs(Zp(), K0(), ...n)
  , Zp = (...n) => {
    const e = ta.cdnURL || ta.baseURL;
    return n.length ? qs(e, ...n) : e
}
;
globalThis.__buildAssetsURL = q0,
globalThis.__publicAssetsURL = Zp;
function oc(n, e={}, t) {
    for (const i in n) {
        const r = n[i]
          , s = t ? `${t}:${i}` : i;
        typeof r == "object" && r !== null ? oc(r, e, s) : typeof r == "function" && (e[s] = r)
    }
    return e
}
const Y0 = {
    run: n => n()
}
  , J0 = () => Y0
  , Qp = typeof console.createTask < "u" ? console.createTask : J0;
function Z0(n, e) {
    const t = e.shift()
      , i = Qp(t);
    return n.reduce( (r, s) => r.then( () => i.run( () => s(...e))), Promise.resolve())
}
function Q0(n, e) {
    const t = e.shift()
      , i = Qp(t);
    return Promise.all(n.map(r => i.run( () => r(...e))))
}
function tl(n, e) {
    for (const t of [...n])
        t(e)
}
class ex {
    constructor() {
        this._hooks = {},
        this._before = void 0,
        this._after = void 0,
        this._deprecatedMessages = void 0,
        this._deprecatedHooks = {},
        this.hook = this.hook.bind(this),
        this.callHook = this.callHook.bind(this),
        this.callHookWith = this.callHookWith.bind(this)
    }
    hook(e, t, i={}) {
        if (!e || typeof t != "function")
            return () => {}
            ;
        const r = e;
        let s;
        for (; this._deprecatedHooks[e]; )
            s = this._deprecatedHooks[e],
            e = s.to;
        if (s && !i.allowDeprecated) {
            let o = s.message;
            o || (o = `${r} hook has been deprecated` + (s.to ? `, please use ${s.to}` : "")),
            this._deprecatedMessages || (this._deprecatedMessages = new Set),
            this._deprecatedMessages.has(o) || (console.warn(o),
            this._deprecatedMessages.add(o))
        }
        if (!t.name)
            try {
                Object.defineProperty(t, "name", {
                    get: () => "_" + e.replace(/\W+/g, "_") + "_hook_cb",
                    configurable: !0
                })
            } catch {}
        return this._hooks[e] = this._hooks[e] || [],
        this._hooks[e].push(t),
        () => {
            t && (this.removeHook(e, t),
            t = void 0)
        }
    }
    hookOnce(e, t) {
        let i, r = (...s) => (typeof i == "function" && i(),
        i = void 0,
        r = void 0,
        t(...s));
        return i = this.hook(e, r),
        i
    }
    removeHook(e, t) {
        if (this._hooks[e]) {
            const i = this._hooks[e].indexOf(t);
            i !== -1 && this._hooks[e].splice(i, 1),
            this._hooks[e].length === 0 && delete this._hooks[e]
        }
    }
    deprecateHook(e, t) {
        this._deprecatedHooks[e] = typeof t == "string" ? {
            to: t
        } : t;
        const i = this._hooks[e] || [];
        delete this._hooks[e];
        for (const r of i)
            this.hook(e, r)
    }
    deprecateHooks(e) {
        Object.assign(this._deprecatedHooks, e);
        for (const t in e)
            this.deprecateHook(t, e[t])
    }
    addHooks(e) {
        const t = oc(e)
          , i = Object.keys(t).map(r => this.hook(r, t[r]));
        return () => {
            for (const r of i.splice(0, i.length))
                r()
        }
    }
    removeHooks(e) {
        const t = oc(e);
        for (const i in t)
            this.removeHook(i, t[i])
    }
    removeAllHooks() {
        for (const e in this._hooks)
            delete this._hooks[e]
    }
    callHook(e, ...t) {
        return t.unshift(e),
        this.callHookWith(Z0, e, ...t)
    }
    callHookParallel(e, ...t) {
        return t.unshift(e),
        this.callHookWith(Q0, e, ...t)
    }
    callHookWith(e, t, ...i) {
        const r = this._before || this._after ? {
            name: t,
            args: i,
            context: {}
        } : void 0;
        this._before && tl(this._before, r);
        const s = e(t in this._hooks ? [...this._hooks[t]] : [], i);
        return s instanceof Promise ? s.finally( () => {
            this._after && r && tl(this._after, r)
        }
        ) : (this._after && r && tl(this._after, r),
        s)
    }
    beforeEach(e) {
        return this._before = this._before || [],
        this._before.push(e),
        () => {
            if (this._before !== void 0) {
                const t = this._before.indexOf(e);
                t !== -1 && this._before.splice(t, 1)
            }
        }
    }
    afterEach(e) {
        return this._after = this._after || [],
        this._after.push(e),
        () => {
            if (this._after !== void 0) {
                const t = this._after.indexOf(e);
                t !== -1 && this._after.splice(t, 1)
            }
        }
    }
}
function em() {
    return new ex
}
function tx(n={}) {
    let e, t = !1;
    const i = o => {
        if (e && e !== o)
            throw new Error("Context conflict")
    }
    ;
    let r;
    if (n.asyncContext) {
        const o = n.AsyncLocalStorage || globalThis.AsyncLocalStorage;
        o ? r = new o : console.warn("[unctx] `AsyncLocalStorage` is not provided.")
    }
    const s = () => {
        if (r && e === void 0) {
            const o = r.getStore();
            if (o !== void 0)
                return o
        }
        return e
    }
    ;
    return {
        use: () => {
            const o = s();
            if (o === void 0)
                throw new Error("Context is not available");
            return o
        }
        ,
        tryUse: () => s(),
        set: (o, a) => {
            a || i(o),
            e = o,
            t = !0
        }
        ,
        unset: () => {
            e = void 0,
            t = !1
        }
        ,
        call: (o, a) => {
            i(o),
            e = o;
            try {
                return r ? r.run(o, a) : a()
            } finally {
                t || (e = void 0)
            }
        }
        ,
        async callAsync(o, a) {
            e = o;
            const l = () => {
                e = o
            }
              , c = () => e === o ? l : void 0;
            ac.add(c);
            try {
                const u = r ? r.run(o, a) : a();
                return t || (e = void 0),
                await u
            } finally {
                ac.delete(c)
            }
        }
    }
}
function nx(n={}) {
    const e = {};
    return {
        get(t, i={}) {
            return e[t] || (e[t] = tx({
                ...n,
                ...i
            })),
            e[t],
            e[t]
        }
    }
}
const na = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof global < "u" ? global : typeof window < "u" ? window : {}
  , Mh = "__unctx__"
  , ix = na[Mh] || (na[Mh] = nx())
  , rx = (n, e={}) => ix.get(n, e)
  , Sh = "__unctx_async_handlers__"
  , ac = na[Sh] || (na[Sh] = new Set);
function ia(n) {
    const e = [];
    for (const r of ac) {
        const s = r();
        s && e.push(s)
    }
    const t = () => {
        for (const r of e)
            r()
    }
    ;
    let i = n();
    return i && typeof i == "object" && "catch"in i && (i = i.catch(r => {
        throw t(),
        r
    }
    )),
    [i, t]
}
const tm = rx("nuxt-app", {
    asyncContext: !1
})
  , sx = "__nuxt_plugin";
function ox(n) {
    let e = 0;
    const t = {
        provide: void 0,
        globalName: "nuxt",
        versions: {
            get nuxt() {
                return "3.7.4"
            },
            get vue() {
                return t.vueApp.version
            }
        },
        payload: yi({
            data: {},
            state: {},
            _errors: {},
            ...window.__NUXT__ ?? {}
        }),
        static: {
            data: {}
        },
        runWithContext: r => cx(t, r),
        isHydrating: !0,
        deferHydration() {
            if (!t.isHydrating)
                return () => {}
                ;
            e++;
            let r = !1;
            return () => {
                if (!r && (r = !0,
                e--,
                e === 0))
                    return t.isHydrating = !1,
                    t.callHook("app:suspense:resolve")
            }
        },
        _asyncDataPromises: {},
        _asyncData: {},
        _payloadRevivers: {},
        ...n
    };
    t.hooks = em(),
    t.hook = t.hooks.hook,
    t.callHook = t.hooks.callHook,
    t.provide = (r, s) => {
        const o = "$" + r;
        lo(t, o, s),
        lo(t.vueApp.config.globalProperties, o, s)
    }
    ,
    lo(t.vueApp, "$nuxt", t),
    lo(t.vueApp.config.globalProperties, "$nuxt", t);
    {
        window.addEventListener("nuxt.preloadError", s => {
            t.callHook("app:chunkError", {
                error: s.payload
            })
        }
        ),
        window.useNuxtApp = window.useNuxtApp || ft;
        const r = t.hook("app:error", (...s) => {
            console.error("[nuxt] error caught during app initialization", ...s)
        }
        );
        t.hook("app:mounted", r)
    }
    const i = yi(t.payload.config);
    return t.provide("config", i),
    t
}
async function ax(n, e) {
    if (e.hooks && n.hooks.addHooks(e.hooks),
    typeof e == "function") {
        const {provide: t} = await n.runWithContext( () => e(n)) || {};
        if (t && typeof t == "object")
            for (const i in t)
                n.provide(i, t[i])
    }
}
async function lx(n, e) {
    const t = []
      , i = [];
    for (const r of e) {
        const s = ax(n, r);
        r.parallel ? t.push(s.catch(o => i.push(o))) : await s
    }
    if (await Promise.all(t),
    i.length)
        throw i[0]
}
/*! @__NO_SIDE_EFFECTS__ */
function ji(n) {
    return typeof n == "function" ? n : (delete n.name,
    Object.assign(n.setup || ( () => {}
    ), n, {
        [sx]: !0
    }))
}
function cx(n, e, t) {
    const i = () => t ? e(...t) : e();
    return tm.set(n),
    n.vueApp.runWithContext(i)
}
/*! @__NO_SIDE_EFFECTS__ */
function ft() {
    var e;
    let n;
    if (wp() && (n = (e = ou()) == null ? void 0 : e.appContext.app.$nuxt),
    n = n || tm.tryUse(),
    !n)
        throw new Error("[nuxt] instance unavailable");
    return n
}
/*! @__NO_SIDE_EFFECTS__ */
function Aa() {
    return ft().$config
}
function lo(n, e, t) {
    Object.defineProperty(n, e, {
        get: () => t
    })
}
const ux = "modulepreload"
  , hx = function(n, e) {
    return n[0] === "." ? new URL(n,e).href : n
}
  , Eh = {}
  , fx = function(e, t, i) {
    if (!t || t.length === 0)
        return e();
    const r = document.getElementsByTagName("link");
    return Promise.all(t.map(s => {
        if (s = hx(s, i),
        s in Eh)
            return;
        Eh[s] = !0;
        const o = s.endsWith(".css")
          , a = o ? '[rel="stylesheet"]' : "";
        if (!!i)
            for (let u = r.length - 1; u >= 0; u--) {
                const h = r[u];
                if (h.href === s && (!o || h.rel === "stylesheet"))
                    return
            }
        else if (document.querySelector(`link[href="${s}"]${a}`))
            return;
        const c = document.createElement("link");
        if (c.rel = o ? "stylesheet" : ux,
        o || (c.as = "script",
        c.crossOrigin = ""),
        c.href = s,
        document.head.appendChild(c),
        o)
            return new Promise( (u, h) => {
                c.addEventListener("load", u),
                c.addEventListener("error", () => h(new Error(`Unable to preload CSS for ${s}`)))
            }
            )
    }
    )).then( () => e()).catch(s => {
        const o = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (o.payload = s,
        window.dispatchEvent(o),
        !o.defaultPrevented)
            throw s
    }
    )
}
  , lc = (...n) => fx(...n).catch(e => {
    const t = new Event("nuxt.preloadError");
    throw t.payload = e,
    window.dispatchEvent(t),
    e
}
)
  , dx = -1
  , px = -2
  , mx = -3
  , gx = -4
  , _x = -5
  , vx = -6;
function xx(n, e) {
    return yx(JSON.parse(n), e)
}
function yx(n, e) {
    if (typeof n == "number")
        return r(n, !0);
    if (!Array.isArray(n) || n.length === 0)
        throw new Error("Invalid input");
    const t = n
      , i = Array(t.length);
    function r(s, o=!1) {
        if (s === dx)
            return;
        if (s === mx)
            return NaN;
        if (s === gx)
            return 1 / 0;
        if (s === _x)
            return -1 / 0;
        if (s === vx)
            return -0;
        if (o)
            throw new Error("Invalid input");
        if (s in i)
            return i[s];
        const a = t[s];
        if (!a || typeof a != "object")
            i[s] = a;
        else if (Array.isArray(a))
            if (typeof a[0] == "string") {
                const l = a[0]
                  , c = e == null ? void 0 : e[l];
                if (c)
                    return i[s] = c(r(a[1]));
                switch (l) {
                case "Date":
                    i[s] = new Date(a[1]);
                    break;
                case "Set":
                    const u = new Set;
                    i[s] = u;
                    for (let p = 1; p < a.length; p += 1)
                        u.add(r(a[p]));
                    break;
                case "Map":
                    const h = new Map;
                    i[s] = h;
                    for (let p = 1; p < a.length; p += 2)
                        h.set(r(a[p]), r(a[p + 1]));
                    break;
                case "RegExp":
                    i[s] = new RegExp(a[1],a[2]);
                    break;
                case "Object":
                    i[s] = Object(a[1]);
                    break;
                case "BigInt":
                    i[s] = BigInt(a[1]);
                    break;
                case "null":
                    const f = Object.create(null);
                    i[s] = f;
                    for (let p = 1; p < a.length; p += 2)
                        f[a[p]] = r(a[p + 1]);
                    break;
                default:
                    throw new Error(`Unknown type ${l}`)
                }
            } else {
                const l = new Array(a.length);
                i[s] = l;
                for (let c = 0; c < a.length; c += 1) {
                    const u = a[c];
                    u !== px && (l[c] = r(u))
                }
            }
        else {
            const l = {};
            i[s] = l;
            for (const c in a) {
                const u = a[c];
                l[c] = r(u)
            }
        }
        return i[s]
    }
    return r(0)
}
function Mx(n) {
    return Array.isArray(n) ? n : [n]
}
const Sx = ["title", "titleTemplate", "script", "style", "noscript"]
  , ko = ["base", "meta", "link", "style", "script", "noscript"]
  , Ex = ["title", "titleTemplate", "templateParams", "base", "htmlAttrs", "bodyAttrs", "meta", "link", "style", "script", "noscript"]
  , bx = ["base", "title", "titleTemplate", "bodyAttrs", "htmlAttrs", "templateParams"]
  , nm = ["tagPosition", "tagPriority", "tagDuplicateStrategy", "innerHTML", "textContent", "processTemplateParams"]
  , Tx = typeof window < "u";
function im(n) {
    let e = 9;
    for (let t = 0; t < n.length; )
        e = Math.imul(e ^ n.charCodeAt(t++), 9 ** 9);
    return ((e ^ e >>> 9) + 65536).toString(16).substring(1, 8).toLowerCase()
}
function bh(n) {
    return n._h || im(n._d ? n._d : `${n.tag}:${n.textContent || n.innerHTML || ""}:${Object.entries(n.props).map( ([e,t]) => `${e}:${String(t)}`).join(",")}`)
}
function rm(n, e) {
    const {props: t, tag: i} = n;
    if (bx.includes(i))
        return i;
    if (i === "link" && t.rel === "canonical")
        return "canonical";
    if (t.charset)
        return "charset";
    const r = ["id"];
    i === "meta" && r.push("name", "property", "http-equiv");
    for (const s of r)
        if (typeof t[s] < "u") {
            const o = String(t[s]);
            return e && !e(o) ? !1 : `${i}:${s}:${o}`
        }
    return !1
}
function Th(n, e) {
    return n == null ? e || null : typeof n == "function" ? n(e) : n
}
async function wx(n, e, t) {
    const i = {
        tag: n,
        props: await sm(typeof e == "object" && typeof e != "function" && !(e instanceof Promise) ? {
            ...e
        } : {
            [["script", "noscript", "style"].includes(n) ? "innerHTML" : "textContent"]: e
        }, ["templateParams", "titleTemplate"].includes(n))
    };
    return nm.forEach(r => {
        const s = typeof i.props[r] < "u" ? i.props[r] : t[r];
        typeof s < "u" && ((!["innerHTML", "textContent"].includes(r) || Sx.includes(i.tag)) && (i[r] = s),
        delete i.props[r])
    }
    ),
    i.props.body && (i.tagPosition = "bodyClose",
    delete i.props.body),
    i.props.children && (i.innerHTML = i.props.children,
    delete i.props.children),
    i.tag === "script" && (typeof i.innerHTML == "object" && (i.innerHTML = JSON.stringify(i.innerHTML),
    i.props.type = i.props.type || "application/json"),
    i.innerHTML && ["application/ld+json", "application/json"].includes(i.props.type) && (i.innerHTML = i.innerHTML.replace(/</g, "\\u003C"))),
    Array.isArray(i.props.content) ? i.props.content.map(r => ({
        ...i,
        props: {
            ...i.props,
            content: r
        }
    })) : i
}
function Ax(n) {
    return typeof n == "object" && !Array.isArray(n) && (n = Object.keys(n).filter(e => n[e])),
    (Array.isArray(n) ? n.join(" ") : n).split(" ").filter(e => e.trim()).filter(Boolean).join(" ")
}
async function sm(n, e) {
    for (const t of Object.keys(n)) {
        if (t === "class") {
            n[t] = Ax(n[t]);
            continue
        }
        if (n[t]instanceof Promise && (n[t] = await n[t]),
        !e && !nm.includes(t)) {
            const i = String(n[t])
              , r = t.startsWith("data-");
            i === "true" || i === "" ? n[t] = r ? "true" : !0 : n[t] || (r && i === "false" ? n[t] = "false" : delete n[t])
        }
    }
    return n
}
const Rx = 10;
async function Cx(n) {
    const e = [];
    return Object.entries(n.resolvedInput).filter( ([t,i]) => typeof i < "u" && Ex.includes(t)).forEach( ([t,i]) => {
        const r = Mx(i);
        e.push(...r.map(s => wx(t, s, n)).flat())
    }
    ),
    (await Promise.all(e)).flat().filter(Boolean).map( (t, i) => (t._e = n._i,
    n.mode && (t._m = n.mode),
    t._p = (n._i << Rx) + i,
    t))
}
const wh = {
    base: -10,
    title: 10
}
  , Ah = {
    critical: -80,
    high: -10,
    low: 20
};
function ra(n) {
    let e = 100;
    const t = n.tagPriority;
    return typeof t == "number" ? t : (n.tag === "meta" ? (n.props["http-equiv"] === "content-security-policy" && (e = -30),
    n.props.charset && (e = -20),
    n.props.name === "viewport" && (e = -15)) : n.tag === "link" && n.props.rel === "preconnect" ? e = 20 : n.tag in wh && (e = wh[n.tag]),
    typeof t == "string" && t in Ah ? e + Ah[t] : e)
}
const Px = [{
    prefix: "before:",
    offset: -1
}, {
    prefix: "after:",
    offset: 1
}]
  , ri = "%separator";
function Li(n, e, t) {
    if (typeof n != "string" || !n.includes("%"))
        return n;
    function i(o) {
        let a;
        return ["s", "pageTitle"].includes(o) ? a = e.pageTitle : o.includes(".") ? a = o.split(".").reduce( (l, c) => l && l[c] || void 0, e) : a = e[o],
        typeof a < "u" ? (a || "").replace(/"/g, '\\"') : !1
    }
    let r = n;
    try {
        r = decodeURI(n)
    } catch {}
    return (r.match(/%(\w+\.+\w+)|%(\w+)/g) || []).sort().reverse().forEach(o => {
        const a = i(o.slice(1));
        typeof a == "string" && (n = n.replace(new RegExp(`\\${o}(\\W|$)`,"g"), (l, c) => `${a}${c}`).trim())
    }
    ),
    n.includes(ri) && (n.endsWith(ri) && (n = n.slice(0, -ri.length).trim()),
    n.startsWith(ri) && (n = n.slice(ri.length).trim()),
    n = n.replace(new RegExp(`\\${ri}\\s*\\${ri}`,"g"), ri),
    n = Li(n, {
        separator: t
    }, t)),
    n
}
async function Lx(n) {
    const e = {
        tag: n.tagName.toLowerCase(),
        props: await sm(n.getAttributeNames().reduce( (t, i) => ({
            ...t,
            [i]: n.getAttribute(i)
        }), {})),
        innerHTML: n.innerHTML
    };
    return e._d = rm(e),
    e
}
async function om(n, e={}) {
    var u;
    const t = e.document || n.resolvedOptions.document;
    if (!t)
        return;
    const i = {
        shouldRender: n.dirty,
        tags: []
    };
    if (await n.hooks.callHook("dom:beforeRender", i),
    !i.shouldRender)
        return;
    const r = (await n.resolveTags()).map(h => ({
        tag: h,
        id: ko.includes(h.tag) ? bh(h) : h.tag,
        shouldRender: !0
    }));
    let s = n._dom;
    if (!s) {
        s = {
            elMap: {
                htmlAttrs: t.documentElement,
                bodyAttrs: t.body
            }
        };
        for (const h of ["body", "head"]) {
            const f = (u = t == null ? void 0 : t[h]) == null ? void 0 : u.children;
            for (const p of [...f].filter(g => ko.includes(g.tagName.toLowerCase())))
                s.elMap[p.getAttribute("data-hid") || bh(await Lx(p))] = p
        }
    }
    s.pendingSideEffects = {
        ...s.sideEffects || {}
    },
    s.sideEffects = {};
    function o(h, f, p) {
        const g = `${h}:${f}`;
        s.sideEffects[g] = p,
        delete s.pendingSideEffects[g]
    }
    function a({id: h, $el: f, tag: p}) {
        const g = p.tag.endsWith("Attrs");
        s.elMap[h] = f,
        g || (["textContent", "innerHTML"].forEach(x => {
            p[x] && p[x] !== f[x] && (f[x] = p[x])
        }
        ),
        o(h, "el", () => {
            s.elMap[h].remove(),
            delete s.elMap[h]
        }
        )),
        Object.entries(p.props).forEach( ([x,m]) => {
            const d = `attr:${x}`;
            if (x === "class")
                for (const v of (m || "").split(" ").filter(Boolean))
                    g && o(h, `${d}:${v}`, () => f.classList.remove(v)),
                    !f.classList.contains(v) && f.classList.add(v);
            else
                f.getAttribute(x) !== m && f.setAttribute(x, m === !0 ? "" : String(m)),
                g && o(h, d, () => f.removeAttribute(x))
        }
        )
    }
    const l = []
      , c = {
        bodyClose: void 0,
        bodyOpen: void 0,
        head: void 0
    };
    for (const h of r) {
        const {tag: f, shouldRender: p, id: g} = h;
        if (p) {
            if (f.tag === "title") {
                t.title = f.textContent;
                continue
            }
            h.$el = h.$el || s.elMap[g],
            h.$el ? a(h) : ko.includes(f.tag) && l.push(h)
        }
    }
    for (const h of l) {
        const f = h.tag.tagPosition || "head";
        h.$el = t.createElement(h.tag.tag),
        a(h),
        c[f] = c[f] || t.createDocumentFragment(),
        c[f].appendChild(h.$el)
    }
    for (const h of r)
        await n.hooks.callHook("dom:renderTag", h, t, o);
    c.head && t.head.appendChild(c.head),
    c.bodyOpen && t.body.insertBefore(c.bodyOpen, t.body.firstChild),
    c.bodyClose && t.body.appendChild(c.bodyClose),
    Object.values(s.pendingSideEffects).forEach(h => h()),
    n._dom = s,
    n.dirty = !1,
    await n.hooks.callHook("dom:rendered", {
        renders: r
    })
}
async function Dx(n, e={}) {
    const t = e.delayFn || (i => setTimeout(i, 10));
    return n._domUpdatePromise = n._domUpdatePromise || new Promise(i => t(async () => {
        await om(n, e),
        delete n._domUpdatePromise,
        i()
    }
    ))
}
function Ix(n) {
    return e => {
        var i, r;
        const t = ((r = (i = e.resolvedOptions.document) == null ? void 0 : i.head.querySelector('script[id="unhead:payload"]')) == null ? void 0 : r.innerHTML) || !1;
        return t && e.push(JSON.parse(t)),
        {
            mode: "client",
            hooks: {
                "entries:updated": function(s) {
                    Dx(s, n)
                }
            }
        }
    }
}
const Ux = ["templateParams", "htmlAttrs", "bodyAttrs"]
  , Nx = {
    hooks: {
        "tag:normalise": function({tag: n}) {
            ["hid", "vmid", "key"].forEach(i => {
                n.props[i] && (n.key = n.props[i],
                delete n.props[i])
            }
            );
            const t = rm(n) || (n.key ? `${n.tag}:${n.key}` : !1);
            t && (n._d = t)
        },
        "tags:resolve": function(n) {
            const e = {};
            n.tags.forEach(i => {
                const r = (i.key ? `${i.tag}:${i.key}` : i._d) || i._p
                  , s = e[r];
                if (s) {
                    let a = i == null ? void 0 : i.tagDuplicateStrategy;
                    if (!a && Ux.includes(i.tag) && (a = "merge"),
                    a === "merge") {
                        const l = s.props;
                        ["class", "style"].forEach(c => {
                            i.props[c] && l[c] && (c === "style" && !l[c].endsWith(";") && (l[c] += ";"),
                            i.props[c] = `${l[c]} ${i.props[c]}`)
                        }
                        ),
                        e[r].props = {
                            ...l,
                            ...i.props
                        };
                        return
                    } else if (i._e === s._e) {
                        s._duped = s._duped || [],
                        i._d = `${s._d}:${s._duped.length + 1}`,
                        s._duped.push(i);
                        return
                    } else if (ra(i) > ra(s))
                        return
                }
                const o = Object.keys(i.props).length + (i.innerHTML ? 1 : 0) + (i.textContent ? 1 : 0);
                if (ko.includes(i.tag) && o === 0) {
                    delete e[r];
                    return
                }
                e[r] = i
            }
            );
            const t = [];
            Object.values(e).forEach(i => {
                const r = i._duped;
                delete i._duped,
                t.push(i),
                r && t.push(...r)
            }
            ),
            n.tags = t,
            n.tags = n.tags.filter(i => !(i.tag === "meta" && (i.props.name || i.props.property) && !i.props.content))
        }
    }
}
  , Fx = {
    mode: "server",
    hooks: {
        "tags:resolve": function(n) {
            const e = {};
            n.tags.filter(t => ["titleTemplate", "templateParams", "title"].includes(t.tag) && t._m === "server").forEach(t => {
                e[t.tag] = t.tag.startsWith("title") ? t.textContent : t.props
            }
            ),
            Object.keys(e).length && n.tags.push({
                tag: "script",
                innerHTML: JSON.stringify(e),
                props: {
                    id: "unhead:payload",
                    type: "application/json"
                }
            })
        }
    }
}
  , Rh = ["script", "link", "bodyAttrs"];
function Ch(n) {
    const e = {}
      , t = {};
    return Object.entries(n.props).forEach( ([i,r]) => {
        i.startsWith("on") && typeof r == "function" ? t[i] = r : e[i] = r
    }
    ),
    {
        props: e,
        eventHandlers: t
    }
}
const Ox = {
    hooks: {
        "ssr:render": function(n) {
            n.tags = n.tags.map(e => (!Rh.includes(e.tag) || !Object.entries(e.props).find( ([t,i]) => t.startsWith("on") && typeof i == "function") || (e.props = Ch(e).props),
            e))
        },
        "tags:resolve": function(n) {
            n.tags = n.tags.map(e => {
                if (!Rh.includes(e.tag))
                    return e;
                const {props: t, eventHandlers: i} = Ch(e);
                return Object.keys(i).length && (e.props = t,
                e._eventHandlers = i),
                e
            }
            )
        },
        "dom:renderTag": function(n, e, t) {
            if (!n.tag._eventHandlers)
                return;
            const i = n.tag.tag === "bodyAttrs" ? e.defaultView : n.$el;
            Object.entries(n.tag._eventHandlers).forEach( ([r,s]) => {
                const o = `${n.tag._d || n.tag._p}:${r}`
                  , a = r.slice(2).toLowerCase()
                  , l = `data-h-${a}`;
                if (t(n.id, o, () => {}
                ),
                n.$el.hasAttribute(l))
                    return;
                const c = s;
                n.$el.setAttribute(l, ""),
                i.addEventListener(a, c),
                n.entry && t(n.id, o, () => {
                    i.removeEventListener(a, c),
                    n.$el.removeAttribute(l)
                }
                )
            }
            )
        }
    }
}
  , zx = ["link", "style", "script", "noscript"]
  , Bx = {
    hooks: {
        "tag:normalise": ({tag: n}) => {
            n.key && zx.includes(n.tag) && (n.props["data-hid"] = n._h = im(n.key))
        }
    }
}
  , Hx = {
    hooks: {
        "tags:resolve": n => {
            const e = t => {
                var i;
                return (i = n.tags.find(r => r._d === t)) == null ? void 0 : i._p
            }
            ;
            for (const {prefix: t, offset: i} of Px)
                for (const r of n.tags.filter(s => typeof s.tagPriority == "string" && s.tagPriority.startsWith(t))) {
                    const s = e(r.tagPriority.replace(t, ""));
                    typeof s < "u" && (r._p = s + i)
                }
            n.tags.sort( (t, i) => t._p - i._p).sort( (t, i) => ra(t) - ra(i))
        }
    }
}
  , kx = {
    hooks: {
        "tags:resolve": n => {
            var o;
            const {tags: e} = n
              , t = (o = e.find(a => a.tag === "title")) == null ? void 0 : o.textContent
              , i = e.findIndex(a => a.tag === "templateParams")
              , r = i !== -1 ? e[i].props : {}
              , s = r.separator || "|";
            delete r.separator,
            r.pageTitle = Li(r.pageTitle || t || "", r, s);
            for (const a of e)
                a.processTemplateParams !== !1 && (["titleTemplate", "title"].includes(a.tag) && typeof a.textContent == "string" ? a.textContent = Li(a.textContent, r, s) : a.tag === "meta" && typeof a.props.content == "string" ? a.props.content = Li(a.props.content, r, s) : a.tag === "link" && typeof a.props.href == "string" ? a.props.href = Li(a.props.href, r, s) : a.processTemplateParams === !0 && (a.innerHTML ? a.innerHTML = Li(a.innerHTML, r, s) : a.textContent && (a.textContent = Li(a.textContent, r, s))));
            n.tags = e.filter(a => a.tag !== "templateParams")
        }
    }
}
  , Gx = {
    hooks: {
        "tags:resolve": n => {
            const {tags: e} = n;
            let t = e.findIndex(r => r.tag === "titleTemplate");
            const i = e.findIndex(r => r.tag === "title");
            if (i !== -1 && t !== -1) {
                const r = Th(e[t].textContent, e[i].textContent);
                r !== null ? e[i].textContent = r || e[i].textContent : delete e[i]
            } else if (t !== -1) {
                const r = Th(e[t].textContent);
                r !== null && (e[t].textContent = r,
                e[t].tag = "title",
                t = -1)
            }
            t !== -1 && delete e[t],
            n.tags = e.filter(Boolean)
        }
    }
};
let am;
function Vx(n={}) {
    const e = Wx(n);
    return e.use(Ix()),
    am = e
}
function Ph(n, e) {
    return !n || n === "server" && e || n === "client" && !e
}
function Wx(n={}) {
    const e = em();
    e.addHooks(n.hooks || {}),
    n.document = n.document || (Tx ? document : void 0);
    const t = !n.document;
    n.plugins = [Nx, Fx, Ox, Bx, Hx, kx, Gx, ...(n == null ? void 0 : n.plugins) || []];
    const i = () => {
        o.dirty = !0,
        e.callHook("entries:updated", o)
    }
    ;
    let r = 0
      , s = [];
    const o = {
        dirty: !1,
        resolvedOptions: n,
        hooks: e,
        headEntries() {
            return s
        },
        use(a) {
            const l = typeof a == "function" ? a(o) : a;
            Ph(l.mode, t) && e.addHooks(l.hooks || {})
        },
        push(a, l) {
            l == null || delete l.head;
            const c = {
                _i: r++,
                input: a,
                ...l
            };
            return Ph(c.mode, t) && (s.push(c),
            i()),
            {
                dispose() {
                    s = s.filter(u => u._i !== c._i),
                    e.callHook("entries:updated", o),
                    i()
                },
                patch(u) {
                    s = s.map(h => (h._i === c._i && (h.input = c.input = u),
                    h)),
                    i()
                }
            }
        },
        async resolveTags() {
            const a = {
                tags: [],
                entries: [...s]
            };
            await e.callHook("entries:resolve", a);
            for (const l of a.entries) {
                const c = l.resolvedInput || l.input;
                if (l.resolvedInput = await (l.transform ? l.transform(c) : c),
                l.resolvedInput)
                    for (const u of await Cx(l)) {
                        const h = {
                            tag: u,
                            entry: l,
                            resolvedOptions: o.resolvedOptions
                        };
                        await e.callHook("tag:normalise", h),
                        a.tags.push(h.tag)
                    }
            }
            return await e.callHook("tags:beforeResolve", a),
            await e.callHook("tags:resolve", a),
            a.tags
        },
        ssr: t
    };
    return n.plugins.forEach(a => o.use(a)),
    o.hooks.callHook("init", o),
    o
}
function Xx() {
    return am
}
const $x = kp.startsWith("3");
function jx(n) {
    return typeof n == "function" ? n() : st(n)
}
function cc(n, e="") {
    if (n instanceof Promise)
        return n;
    const t = jx(n);
    return !n || !t ? t : Array.isArray(t) ? t.map(i => cc(i, e)) : typeof t == "object" ? Object.fromEntries(Object.entries(t).map( ([i,r]) => i === "titleTemplate" || i.startsWith("on") ? [i, st(r)] : [i, cc(r, i)])) : t
}
const Kx = {
    hooks: {
        "entries:resolve": function(n) {
            for (const e of n.entries)
                e.resolvedInput = cc(e.input)
        }
    }
}
  , lm = "usehead";
function qx(n) {
    return {
        install(t) {
            $x && (t.config.globalProperties.$unhead = n,
            t.config.globalProperties.$head = n,
            t.provide(lm, n))
        }
    }.install
}
function Yx(n={}) {
    n.domDelayFn = n.domDelayFn || (t => jr( () => setTimeout( () => t(), 0)));
    const e = Vx(n);
    return e.use(Kx),
    e.install = qx(e),
    e
}
const uc = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}
  , hc = "__unhead_injection_handler__";
function Jx(n) {
    uc[hc] = n
}
function GR() {
    if (hc in uc)
        return uc[hc]();
    const n = Jt(lm);
    return n || Xx()
}
function nl(n) {
    return n !== null && typeof n == "object"
}
function fc(n, e, t=".", i) {
    if (!nl(e))
        return fc(n, {}, t, i);
    const r = Object.assign({}, e);
    for (const s in n) {
        if (s === "__proto__" || s === "constructor")
            continue;
        const o = n[s];
        o != null && (i && i(r, s, o, t) || (Array.isArray(o) && Array.isArray(r[s]) ? r[s] = [...o, ...r[s]] : nl(o) && nl(r[s]) ? r[s] = fc(o, r[s], (t ? `${t}.` : "") + s.toString(), i) : r[s] = o))
    }
    return r
}
function Zx(n) {
    return (...e) => e.reduce( (t, i) => fc(t, i, "", n), {})
}
const Qx = Zx();
function ey(n, e) {
    try {
        return e in n
    } catch {
        return !1
    }
}
var ty = Object.defineProperty
  , ny = (n, e, t) => e in n ? ty(n, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: t
}) : n[e] = t
  , Di = (n, e, t) => (ny(n, typeof e != "symbol" ? e + "" : e, t),
t);
class dc extends Error {
    constructor(e, t={}) {
        super(e, t),
        Di(this, "statusCode", 500),
        Di(this, "fatal", !1),
        Di(this, "unhandled", !1),
        Di(this, "statusMessage"),
        Di(this, "data"),
        Di(this, "cause"),
        t.cause && !this.cause && (this.cause = t.cause)
    }
    toJSON() {
        const e = {
            message: this.message,
            statusCode: mc(this.statusCode, 500)
        };
        return this.statusMessage && (e.statusMessage = cm(this.statusMessage)),
        this.data !== void 0 && (e.data = this.data),
        e
    }
}
Di(dc, "__h3_error__", !0);
function pc(n) {
    if (typeof n == "string")
        return new dc(n);
    if (iy(n))
        return n;
    const e = new dc(n.message ?? n.statusMessage ?? "",{
        cause: n.cause || n
    });
    if (ey(n, "stack"))
        try {
            Object.defineProperty(e, "stack", {
                get() {
                    return n.stack
                }
            })
        } catch {
            try {
                e.stack = n.stack
            } catch {}
        }
    if (n.data && (e.data = n.data),
    n.statusCode ? e.statusCode = mc(n.statusCode, e.statusCode) : n.status && (e.statusCode = mc(n.status, e.statusCode)),
    n.statusMessage ? e.statusMessage = n.statusMessage : n.statusText && (e.statusMessage = n.statusText),
    e.statusMessage) {
        const t = e.statusMessage;
        cm(e.statusMessage) !== t && console.warn("[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default.")
    }
    return n.fatal !== void 0 && (e.fatal = n.fatal),
    n.unhandled !== void 0 && (e.unhandled = n.unhandled),
    e
}
function iy(n) {
    var e;
    return ((e = n == null ? void 0 : n.constructor) == null ? void 0 : e.__h3_error__) === !0
}
const ry = /[^\u0009\u0020-\u007E]/g;
function cm(n="") {
    return n.replace(ry, "")
}
function mc(n, e=200) {
    return !n || (typeof n == "string" && (n = Number.parseInt(n, 10)),
    n < 100 || n > 999) ? e : n
}
const sy = Symbol("layout-meta")
  , Ra = Symbol("route")
  , Ki = () => {
    var n;
    return (n = ft()) == null ? void 0 : n.$router
}
  , um = () => wp() ? Jt(Ra, ft()._route) : ft()._route;
/*! @__NO_SIDE_EFFECTS__ */
const oy = () => {
    try {
        if (ft()._processingMiddleware)
            return !0
    } catch {
        return !0
    }
    return !1
}
  , VR = (n, e) => {
    n || (n = "/");
    const t = typeof n == "string" ? n : qp(n.path || "/", n.query || {}) + (n.hash || "");
    if (e != null && e.open) {
        {
            const {target: a="_blank", windowFeatures: l={}} = e.open
              , c = Object.entries(l).filter( ([u,h]) => h !== void 0).map( ([u,h]) => `${u.toLowerCase()}=${h}`).join(", ");
            open(t, a, c)
        }
        return Promise.resolve()
    }
    const i = (e == null ? void 0 : e.external) || Ks(t, {
        acceptRelative: !0
    });
    if (i) {
        if (!(e != null && e.external))
            throw new Error("Navigating to an external URL is not allowed by default. Use `navigateTo(url, { external: true })`.");
        const a = wa(t).protocol;
        if (a && E0(a))
            throw new Error(`Cannot navigate to a URL with '${a}' protocol.`)
    }
    const r = oy();
    if (!i && r)
        return n;
    const s = Ki()
      , o = ft();
    return i ? (e != null && e.replace ? location.replace(t) : location.href = t,
    r ? o.isHydrating ? new Promise( () => {}
    ) : !1 : Promise.resolve()) : e != null && e.replace ? s.replace(n) : s.push(n)
}
  , Ca = () => v_(ft().payload, "error")
  , xr = n => {
    const e = hu(n);
    try {
        const t = ft()
          , i = Ca();
        t.hooks.callHook("app:error", e),
        i.value = i.value || e
    } catch {
        throw e
    }
    return e
}
  , ay = async (n={}) => {
    const e = ft()
      , t = Ca();
    e.callHook("app:error:cleared", n),
    n.redirect && await Ki().replace(n.redirect),
    t.value = null
}
  , ly = n => !!(n && typeof n == "object" && "__nuxt_error"in n)
  , hu = n => {
    const e = pc(n);
    return e.__nuxt_error = !0,
    e
}
  , Lh = globalThis.requestIdleCallback || (n => {
    const e = Date.now()
      , t = {
        didTimeout: !1,
        timeRemaining: () => Math.max(0, 50 - (Date.now() - e))
    };
    return setTimeout( () => {
        n(t)
    }
    , 1)
}
)
  , WR = globalThis.cancelIdleCallback || (n => {
    clearTimeout(n)
}
)
  , cy = n => {
    const e = ft();
    e.isHydrating ? e.hooks.hookOnce("app:suspense:resolve", () => {
        Lh(n)
    }
    ) : Lh(n)
}
;
function uy(n={}) {
    const e = n.path || window.location.pathname;
    let t = {};
    try {
        t = Qo(sessionStorage.getItem("nuxt:reload") || "{}")
    } catch {}
    if (n.force || (t == null ? void 0 : t.path) !== e || (t == null ? void 0 : t.expires) < Date.now()) {
        try {
            sessionStorage.setItem("nuxt:reload", JSON.stringify({
                path: e,
                expires: Date.now() + (n.ttl ?? 1e4)
            }))
        } catch {}
        if (n.persistState)
            try {
                sessionStorage.setItem("nuxt:reload:state", JSON.stringify({
                    state: ft().payload.state
                }))
            } catch {}
        window.location.pathname !== e ? window.location.href = e : window.location.reload()
    }
}
const gc = !1
  , hy = !1
  , fy = "#__nuxt";
function Dh(n, e={}) {
    const t = dy(n, e)
      , i = ft()
      , r = i._payloadCache = i._payloadCache || {};
    return t in r || (r[t] = py().then(s => s ? hm(t).then(o => o || (delete r[t],
    null)) : (r[t] = null,
    null))),
    r[t]
}
const Ih = "json";
function dy(n, e={}) {
    const t = new URL(n,"http://localhost");
    if (t.search)
        throw new Error("Payload URL cannot contain search params: " + n);
    if (t.host !== "localhost" || Ks(t.pathname, {
        acceptRelative: !0
    }))
        throw new Error("Payload URL must not include hostname: " + n);
    const i = e.hash || (e.fresh ? Date.now() : "");
    return qs(Aa().app.baseURL, t.pathname, i ? `_payload.${i}.${Ih}` : `_payload.${Ih}`)
}
async function hm(n) {
    const e = fetch(n).then(t => t.text().then(fm));
    try {
        return await e
    } catch (t) {
        console.warn("[nuxt] Cannot load payload ", n, t)
    }
    return null
}
async function py(n=um().path) {
    return !!ft().payload.prerenderedAt
}
let co = null;
async function my() {
    if (co)
        return co;
    const n = document.getElementById("__NUXT_DATA__");
    if (!n)
        return {};
    const e = fm(n.textContent || "")
      , t = n.dataset.src ? await hm(n.dataset.src) : void 0;
    return co = {
        ...e,
        ...t,
        ...window.__NUXT__
    },
    co
}
function fm(n) {
    return xx(n, ft()._payloadRevivers)
}
function gy(n, e) {
    ft()._payloadRevivers[n] = e
}
const Uh = {
    NuxtError: n => hu(n),
    EmptyShallowRef: n => Ps(n === "_" ? void 0 : n === "0n" ? BigInt(0) : Qo(n)),
    EmptyRef: n => Rn(n === "_" ? void 0 : n === "0n" ? BigInt(0) : Qo(n)),
    ShallowRef: n => Ps(n),
    ShallowReactive: n => Xs(n),
    Ref: n => Rn(n),
    Reactive: n => yi(n)
}
  , _y = ji({
    name: "nuxt:revive-payload:client",
    order: -30,
    async setup(n) {
        let e, t;
        for (const i in Uh)
            gy(i, Uh[i]);
        Object.assign(n.payload, ([e,t] = ia( () => n.runWithContext(my)),
        e = await e,
        t(),
        e)),
        window.__NUXT__ = n.payload
    }
})
  , vy = []
  , xy = ji({
    name: "nuxt:head",
    enforce: "pre",
    setup(n) {
        const e = Yx({
            plugins: vy
        });
        Jx( () => ft().vueApp._context.provides.usehead),
        n.vueApp.use(e);
        {
            let t = !0;
            const i = async () => {
                t = !1,
                await om(e)
            }
            ;
            e.hooks.hook("dom:beforeRender", r => {
                r.shouldRender = !t
            }
            ),
            n.hooks.hook("page:start", () => {
                t = !0
            }
            ),
            n.hooks.hook("page:finish", () => {
                n.isHydrating || i()
            }
            ),
            n.hooks.hook("app:error", i),
            n.hooks.hook("app:suspense:resolve", i)
        }
    }
});
/*!
  * vue-router v4.2.5
  * (c) 2023 Eduardo San Martin Morote
  * @license MIT
  */
const mr = typeof window < "u";
function yy(n) {
    return n.__esModule || n[Symbol.toStringTag] === "Module"
}
const Qe = Object.assign;
function il(n, e) {
    const t = {};
    for (const i in e) {
        const r = e[i];
        t[i] = Mn(r) ? r.map(n) : n(r)
    }
    return t
}
const ys = () => {}
  , Mn = Array.isArray
  , My = /\/$/
  , Sy = n => n.replace(My, "");
function rl(n, e, t="/") {
    let i, r = {}, s = "", o = "";
    const a = e.indexOf("#");
    let l = e.indexOf("?");
    return a < l && a >= 0 && (l = -1),
    l > -1 && (i = e.slice(0, l),
    s = e.slice(l + 1, a > -1 ? a : e.length),
    r = n(s)),
    a > -1 && (i = i || e.slice(0, a),
    o = e.slice(a, e.length)),
    i = wy(i ?? e, t),
    {
        fullPath: i + (s && "?") + s + o,
        path: i,
        query: r,
        hash: o
    }
}
function Ey(n, e) {
    const t = e.query ? n(e.query) : "";
    return e.path + (t && "?") + t + (e.hash || "")
}
function Nh(n, e) {
    return !e || !n.toLowerCase().startsWith(e.toLowerCase()) ? n : n.slice(e.length) || "/"
}
function by(n, e, t) {
    const i = e.matched.length - 1
      , r = t.matched.length - 1;
    return i > -1 && i === r && Fr(e.matched[i], t.matched[r]) && dm(e.params, t.params) && n(e.query) === n(t.query) && e.hash === t.hash
}
function Fr(n, e) {
    return (n.aliasOf || n) === (e.aliasOf || e)
}
function dm(n, e) {
    if (Object.keys(n).length !== Object.keys(e).length)
        return !1;
    for (const t in n)
        if (!Ty(n[t], e[t]))
            return !1;
    return !0
}
function Ty(n, e) {
    return Mn(n) ? Fh(n, e) : Mn(e) ? Fh(e, n) : n === e
}
function Fh(n, e) {
    return Mn(e) ? n.length === e.length && n.every( (t, i) => t === e[i]) : n.length === 1 && n[0] === e
}
function wy(n, e) {
    if (n.startsWith("/"))
        return n;
    if (!n)
        return e;
    const t = e.split("/")
      , i = n.split("/")
      , r = i[i.length - 1];
    (r === ".." || r === ".") && i.push("");
    let s = t.length - 1, o, a;
    for (o = 0; o < i.length; o++)
        if (a = i[o],
        a !== ".")
            if (a === "..")
                s > 1 && s--;
            else
                break;
    return t.slice(0, s).join("/") + "/" + i.slice(o - (o === i.length ? 1 : 0)).join("/")
}
var Fs;
(function(n) {
    n.pop = "pop",
    n.push = "push"
}
)(Fs || (Fs = {}));
var Ms;
(function(n) {
    n.back = "back",
    n.forward = "forward",
    n.unknown = ""
}
)(Ms || (Ms = {}));
function Ay(n) {
    if (!n)
        if (mr) {
            const e = document.querySelector("base");
            n = e && e.getAttribute("href") || "/",
            n = n.replace(/^\w+:\/\/[^\/]+/, "")
        } else
            n = "/";
    return n[0] !== "/" && n[0] !== "#" && (n = "/" + n),
    Sy(n)
}
const Ry = /^[^#]+#/;
function Cy(n, e) {
    return n.replace(Ry, "#") + e
}
function Py(n, e) {
    const t = document.documentElement.getBoundingClientRect()
      , i = n.getBoundingClientRect();
    return {
        behavior: e.behavior,
        left: i.left - t.left - (e.left || 0),
        top: i.top - t.top - (e.top || 0)
    }
}
const Pa = () => ({
    left: window.pageXOffset,
    top: window.pageYOffset
});
function Ly(n) {
    let e;
    if ("el"in n) {
        const t = n.el
          , i = typeof t == "string" && t.startsWith("#")
          , r = typeof t == "string" ? i ? document.getElementById(t.slice(1)) : document.querySelector(t) : t;
        if (!r)
            return;
        e = Py(r, n)
    } else
        e = n;
    "scrollBehavior"in document.documentElement.style ? window.scrollTo(e) : window.scrollTo(e.left != null ? e.left : window.pageXOffset, e.top != null ? e.top : window.pageYOffset)
}
function Oh(n, e) {
    return (history.state ? history.state.position - e : -1) + n
}
const _c = new Map;
function Dy(n, e) {
    _c.set(n, e)
}
function Iy(n) {
    const e = _c.get(n);
    return _c.delete(n),
    e
}
let Uy = () => location.protocol + "//" + location.host;
function pm(n, e) {
    const {pathname: t, search: i, hash: r} = e
      , s = n.indexOf("#");
    if (s > -1) {
        let a = r.includes(n.slice(s)) ? n.slice(s).length : 1
          , l = r.slice(a);
        return l[0] !== "/" && (l = "/" + l),
        Nh(l, "")
    }
    return Nh(t, n) + i + r
}
function Ny(n, e, t, i) {
    let r = []
      , s = []
      , o = null;
    const a = ({state: f}) => {
        const p = pm(n, location)
          , g = t.value
          , x = e.value;
        let m = 0;
        if (f) {
            if (t.value = p,
            e.value = f,
            o && o === g) {
                o = null;
                return
            }
            m = x ? f.position - x.position : 0
        } else
            i(p);
        r.forEach(d => {
            d(t.value, g, {
                delta: m,
                type: Fs.pop,
                direction: m ? m > 0 ? Ms.forward : Ms.back : Ms.unknown
            })
        }
        )
    }
    ;
    function l() {
        o = t.value
    }
    function c(f) {
        r.push(f);
        const p = () => {
            const g = r.indexOf(f);
            g > -1 && r.splice(g, 1)
        }
        ;
        return s.push(p),
        p
    }
    function u() {
        const {history: f} = window;
        f.state && f.replaceState(Qe({}, f.state, {
            scroll: Pa()
        }), "")
    }
    function h() {
        for (const f of s)
            f();
        s = [],
        window.removeEventListener("popstate", a),
        window.removeEventListener("beforeunload", u)
    }
    return window.addEventListener("popstate", a),
    window.addEventListener("beforeunload", u, {
        passive: !0
    }),
    {
        pauseListeners: l,
        listen: c,
        destroy: h
    }
}
function zh(n, e, t, i=!1, r=!1) {
    return {
        back: n,
        current: e,
        forward: t,
        replaced: i,
        position: window.history.length,
        scroll: r ? Pa() : null
    }
}
function Fy(n) {
    const {history: e, location: t} = window
      , i = {
        value: pm(n, t)
    }
      , r = {
        value: e.state
    };
    r.value || s(i.value, {
        back: null,
        current: i.value,
        forward: null,
        position: e.length - 1,
        replaced: !0,
        scroll: null
    }, !0);
    function s(l, c, u) {
        const h = n.indexOf("#")
          , f = h > -1 ? (t.host && document.querySelector("base") ? n : n.slice(h)) + l : Uy() + n + l;
        try {
            e[u ? "replaceState" : "pushState"](c, "", f),
            r.value = c
        } catch (p) {
            console.error(p),
            t[u ? "replace" : "assign"](f)
        }
    }
    function o(l, c) {
        const u = Qe({}, e.state, zh(r.value.back, l, r.value.forward, !0), c, {
            position: r.value.position
        });
        s(l, u, !0),
        i.value = l
    }
    function a(l, c) {
        const u = Qe({}, r.value, e.state, {
            forward: l,
            scroll: Pa()
        });
        s(u.current, u, !0);
        const h = Qe({}, zh(i.value, l, null), {
            position: u.position + 1
        }, c);
        s(l, h, !1),
        i.value = l
    }
    return {
        location: i,
        state: r,
        push: a,
        replace: o
    }
}
function mm(n) {
    n = Ay(n);
    const e = Fy(n)
      , t = Ny(n, e.state, e.location, e.replace);
    function i(s, o=!0) {
        o || t.pauseListeners(),
        history.go(s)
    }
    const r = Qe({
        location: "",
        base: n,
        go: i,
        createHref: Cy.bind(null, n)
    }, e, t);
    return Object.defineProperty(r, "location", {
        enumerable: !0,
        get: () => e.location.value
    }),
    Object.defineProperty(r, "state", {
        enumerable: !0,
        get: () => e.state.value
    }),
    r
}
function Oy(n) {
    return n = location.host ? n || location.pathname + location.search : "",
    n.includes("#") || (n += "#"),
    mm(n)
}
function zy(n) {
    return typeof n == "string" || n && typeof n == "object"
}
function gm(n) {
    return typeof n == "string" || typeof n == "symbol"
}
const En = {
    path: "/",
    name: void 0,
    params: {},
    query: {},
    hash: "",
    fullPath: "/",
    matched: [],
    meta: {},
    redirectedFrom: void 0
}
  , _m = Symbol("");
var Bh;
(function(n) {
    n[n.aborted = 4] = "aborted",
    n[n.cancelled = 8] = "cancelled",
    n[n.duplicated = 16] = "duplicated"
}
)(Bh || (Bh = {}));
function Or(n, e) {
    return Qe(new Error, {
        type: n,
        [_m]: !0
    }, e)
}
function Un(n, e) {
    return n instanceof Error && _m in n && (e == null || !!(n.type & e))
}
const Hh = "[^/]+?"
  , By = {
    sensitive: !1,
    strict: !1,
    start: !0,
    end: !0
}
  , Hy = /[.+*?^${}()[\]/\\]/g;
function ky(n, e) {
    const t = Qe({}, By, e)
      , i = [];
    let r = t.start ? "^" : "";
    const s = [];
    for (const c of n) {
        const u = c.length ? [] : [90];
        t.strict && !c.length && (r += "/");
        for (let h = 0; h < c.length; h++) {
            const f = c[h];
            let p = 40 + (t.sensitive ? .25 : 0);
            if (f.type === 0)
                h || (r += "/"),
                r += f.value.replace(Hy, "\\$&"),
                p += 40;
            else if (f.type === 1) {
                const {value: g, repeatable: x, optional: m, regexp: d} = f;
                s.push({
                    name: g,
                    repeatable: x,
                    optional: m
                });
                const v = d || Hh;
                if (v !== Hh) {
                    p += 10;
                    try {
                        new RegExp(`(${v})`)
                    } catch (M) {
                        throw new Error(`Invalid custom RegExp for param "${g}" (${v}): ` + M.message)
                    }
                }
                let _ = x ? `((?:${v})(?:/(?:${v}))*)` : `(${v})`;
                h || (_ = m && c.length < 2 ? `(?:/${_})` : "/" + _),
                m && (_ += "?"),
                r += _,
                p += 20,
                m && (p += -8),
                x && (p += -20),
                v === ".*" && (p += -50)
            }
            u.push(p)
        }
        i.push(u)
    }
    if (t.strict && t.end) {
        const c = i.length - 1;
        i[c][i[c].length - 1] += .7000000000000001
    }
    t.strict || (r += "/?"),
    t.end ? r += "$" : t.strict && (r += "(?:/|$)");
    const o = new RegExp(r,t.sensitive ? "" : "i");
    function a(c) {
        const u = c.match(o)
          , h = {};
        if (!u)
            return null;
        for (let f = 1; f < u.length; f++) {
            const p = u[f] || ""
              , g = s[f - 1];
            h[g.name] = p && g.repeatable ? p.split("/") : p
        }
        return h
    }
    function l(c) {
        let u = ""
          , h = !1;
        for (const f of n) {
            (!h || !u.endsWith("/")) && (u += "/"),
            h = !1;
            for (const p of f)
                if (p.type === 0)
                    u += p.value;
                else if (p.type === 1) {
                    const {value: g, repeatable: x, optional: m} = p
                      , d = g in c ? c[g] : "";
                    if (Mn(d) && !x)
                        throw new Error(`Provided param "${g}" is an array but it is not repeatable (* or + modifiers)`);
                    const v = Mn(d) ? d.join("/") : d;
                    if (!v)
                        if (m)
                            f.length < 2 && (u.endsWith("/") ? u = u.slice(0, -1) : h = !0);
                        else
                            throw new Error(`Missing required param "${g}"`);
                    u += v
                }
        }
        return u || "/"
    }
    return {
        re: o,
        score: i,
        keys: s,
        parse: a,
        stringify: l
    }
}
function Gy(n, e) {
    let t = 0;
    for (; t < n.length && t < e.length; ) {
        const i = e[t] - n[t];
        if (i)
            return i;
        t++
    }
    return n.length < e.length ? n.length === 1 && n[0] === 40 + 40 ? -1 : 1 : n.length > e.length ? e.length === 1 && e[0] === 40 + 40 ? 1 : -1 : 0
}
function Vy(n, e) {
    let t = 0;
    const i = n.score
      , r = e.score;
    for (; t < i.length && t < r.length; ) {
        const s = Gy(i[t], r[t]);
        if (s)
            return s;
        t++
    }
    if (Math.abs(r.length - i.length) === 1) {
        if (kh(i))
            return 1;
        if (kh(r))
            return -1
    }
    return r.length - i.length
}
function kh(n) {
    const e = n[n.length - 1];
    return n.length > 0 && e[e.length - 1] < 0
}
const Wy = {
    type: 0,
    value: ""
}
  , Xy = /[a-zA-Z0-9_]/;
function $y(n) {
    if (!n)
        return [[]];
    if (n === "/")
        return [[Wy]];
    if (!n.startsWith("/"))
        throw new Error(`Invalid path "${n}"`);
    function e(p) {
        throw new Error(`ERR (${t})/"${c}": ${p}`)
    }
    let t = 0
      , i = t;
    const r = [];
    let s;
    function o() {
        s && r.push(s),
        s = []
    }
    let a = 0, l, c = "", u = "";
    function h() {
        c && (t === 0 ? s.push({
            type: 0,
            value: c
        }) : t === 1 || t === 2 || t === 3 ? (s.length > 1 && (l === "*" || l === "+") && e(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),
        s.push({
            type: 1,
            value: c,
            regexp: u,
            repeatable: l === "*" || l === "+",
            optional: l === "*" || l === "?"
        })) : e("Invalid state to consume buffer"),
        c = "")
    }
    function f() {
        c += l
    }
    for (; a < n.length; ) {
        if (l = n[a++],
        l === "\\" && t !== 2) {
            i = t,
            t = 4;
            continue
        }
        switch (t) {
        case 0:
            l === "/" ? (c && h(),
            o()) : l === ":" ? (h(),
            t = 1) : f();
            break;
        case 4:
            f(),
            t = i;
            break;
        case 1:
            l === "(" ? t = 2 : Xy.test(l) ? f() : (h(),
            t = 0,
            l !== "*" && l !== "?" && l !== "+" && a--);
            break;
        case 2:
            l === ")" ? u[u.length - 1] == "\\" ? u = u.slice(0, -1) + l : t = 3 : u += l;
            break;
        case 3:
            h(),
            t = 0,
            l !== "*" && l !== "?" && l !== "+" && a--,
            u = "";
            break;
        default:
            e("Unknown state");
            break
        }
    }
    return t === 2 && e(`Unfinished custom RegExp for param "${c}"`),
    h(),
    o(),
    r
}
function jy(n, e, t) {
    const i = ky($y(n.path), t)
      , r = Qe(i, {
        record: n,
        parent: e,
        children: [],
        alias: []
    });
    return e && !r.record.aliasOf == !e.record.aliasOf && e.children.push(r),
    r
}
function Ky(n, e) {
    const t = []
      , i = new Map;
    e = Wh({
        strict: !1,
        end: !0,
        sensitive: !1
    }, e);
    function r(u) {
        return i.get(u)
    }
    function s(u, h, f) {
        const p = !f
          , g = qy(u);
        g.aliasOf = f && f.record;
        const x = Wh(e, u)
          , m = [g];
        if ("alias"in u) {
            const _ = typeof u.alias == "string" ? [u.alias] : u.alias;
            for (const M of _)
                m.push(Qe({}, g, {
                    components: f ? f.record.components : g.components,
                    path: M,
                    aliasOf: f ? f.record : g
                }))
        }
        let d, v;
        for (const _ of m) {
            const {path: M} = _;
            if (h && M[0] !== "/") {
                const b = h.record.path
                  , A = b[b.length - 1] === "/" ? "" : "/";
                _.path = h.record.path + (M && A + M)
            }
            if (d = jy(_, h, x),
            f ? f.alias.push(d) : (v = v || d,
            v !== d && v.alias.push(d),
            p && u.name && !Vh(d) && o(u.name)),
            g.children) {
                const b = g.children;
                for (let A = 0; A < b.length; A++)
                    s(b[A], d, f && f.children[A])
            }
            f = f || d,
            (d.record.components && Object.keys(d.record.components).length || d.record.name || d.record.redirect) && l(d)
        }
        return v ? () => {
            o(v)
        }
        : ys
    }
    function o(u) {
        if (gm(u)) {
            const h = i.get(u);
            h && (i.delete(u),
            t.splice(t.indexOf(h), 1),
            h.children.forEach(o),
            h.alias.forEach(o))
        } else {
            const h = t.indexOf(u);
            h > -1 && (t.splice(h, 1),
            u.record.name && i.delete(u.record.name),
            u.children.forEach(o),
            u.alias.forEach(o))
        }
    }
    function a() {
        return t
    }
    function l(u) {
        let h = 0;
        for (; h < t.length && Vy(u, t[h]) >= 0 && (u.record.path !== t[h].record.path || !vm(u, t[h])); )
            h++;
        t.splice(h, 0, u),
        u.record.name && !Vh(u) && i.set(u.record.name, u)
    }
    function c(u, h) {
        let f, p = {}, g, x;
        if ("name"in u && u.name) {
            if (f = i.get(u.name),
            !f)
                throw Or(1, {
                    location: u
                });
            x = f.record.name,
            p = Qe(Gh(h.params, f.keys.filter(v => !v.optional).map(v => v.name)), u.params && Gh(u.params, f.keys.map(v => v.name))),
            g = f.stringify(p)
        } else if ("path"in u)
            g = u.path,
            f = t.find(v => v.re.test(g)),
            f && (p = f.parse(g),
            x = f.record.name);
        else {
            if (f = h.name ? i.get(h.name) : t.find(v => v.re.test(h.path)),
            !f)
                throw Or(1, {
                    location: u,
                    currentLocation: h
                });
            x = f.record.name,
            p = Qe({}, h.params, u.params),
            g = f.stringify(p)
        }
        const m = [];
        let d = f;
        for (; d; )
            m.unshift(d.record),
            d = d.parent;
        return {
            name: x,
            path: g,
            params: p,
            matched: m,
            meta: Jy(m)
        }
    }
    return n.forEach(u => s(u)),
    {
        addRoute: s,
        resolve: c,
        removeRoute: o,
        getRoutes: a,
        getRecordMatcher: r
    }
}
function Gh(n, e) {
    const t = {};
    for (const i of e)
        i in n && (t[i] = n[i]);
    return t
}
function qy(n) {
    return {
        path: n.path,
        redirect: n.redirect,
        name: n.name,
        meta: n.meta || {},
        aliasOf: void 0,
        beforeEnter: n.beforeEnter,
        props: Yy(n),
        children: n.children || [],
        instances: {},
        leaveGuards: new Set,
        updateGuards: new Set,
        enterCallbacks: {},
        components: "components"in n ? n.components || null : n.component && {
            default: n.component
        }
    }
}
function Yy(n) {
    const e = {}
      , t = n.props || !1;
    if ("component"in n)
        e.default = t;
    else
        for (const i in n.components)
            e[i] = typeof t == "object" ? t[i] : t;
    return e
}
function Vh(n) {
    for (; n; ) {
        if (n.record.aliasOf)
            return !0;
        n = n.parent
    }
    return !1
}
function Jy(n) {
    return n.reduce( (e, t) => Qe(e, t.meta), {})
}
function Wh(n, e) {
    const t = {};
    for (const i in n)
        t[i] = i in e ? e[i] : n[i];
    return t
}
function vm(n, e) {
    return e.children.some(t => t === n || vm(n, t))
}
const xm = /#/g
  , Zy = /&/g
  , Qy = /\//g
  , eM = /=/g
  , tM = /\?/g
  , ym = /\+/g
  , nM = /%5B/g
  , iM = /%5D/g
  , Mm = /%5E/g
  , rM = /%60/g
  , Sm = /%7B/g
  , sM = /%7C/g
  , Em = /%7D/g
  , oM = /%20/g;
function fu(n) {
    return encodeURI("" + n).replace(sM, "|").replace(nM, "[").replace(iM, "]")
}
function aM(n) {
    return fu(n).replace(Sm, "{").replace(Em, "}").replace(Mm, "^")
}
function vc(n) {
    return fu(n).replace(ym, "%2B").replace(oM, "+").replace(xm, "%23").replace(Zy, "%26").replace(rM, "`").replace(Sm, "{").replace(Em, "}").replace(Mm, "^")
}
function lM(n) {
    return vc(n).replace(eM, "%3D")
}
function cM(n) {
    return fu(n).replace(xm, "%23").replace(tM, "%3F")
}
function uM(n) {
    return n == null ? "" : cM(n).replace(Qy, "%2F")
}
function sa(n) {
    try {
        return decodeURIComponent("" + n)
    } catch {}
    return "" + n
}
function hM(n) {
    const e = {};
    if (n === "" || n === "?")
        return e;
    const i = (n[0] === "?" ? n.slice(1) : n).split("&");
    for (let r = 0; r < i.length; ++r) {
        const s = i[r].replace(ym, " ")
          , o = s.indexOf("=")
          , a = sa(o < 0 ? s : s.slice(0, o))
          , l = o < 0 ? null : sa(s.slice(o + 1));
        if (a in e) {
            let c = e[a];
            Mn(c) || (c = e[a] = [c]),
            c.push(l)
        } else
            e[a] = l
    }
    return e
}
function Xh(n) {
    let e = "";
    for (let t in n) {
        const i = n[t];
        if (t = lM(t),
        i == null) {
            i !== void 0 && (e += (e.length ? "&" : "") + t);
            continue
        }
        (Mn(i) ? i.map(s => s && vc(s)) : [i && vc(i)]).forEach(s => {
            s !== void 0 && (e += (e.length ? "&" : "") + t,
            s != null && (e += "=" + s))
        }
        )
    }
    return e
}
function fM(n) {
    const e = {};
    for (const t in n) {
        const i = n[t];
        i !== void 0 && (e[t] = Mn(i) ? i.map(r => r == null ? null : "" + r) : i == null ? i : "" + i)
    }
    return e
}
const dM = Symbol("")
  , $h = Symbol("")
  , du = Symbol("")
  , bm = Symbol("")
  , xc = Symbol("");
function ts() {
    let n = [];
    function e(i) {
        return n.push(i),
        () => {
            const r = n.indexOf(i);
            r > -1 && n.splice(r, 1)
        }
    }
    function t() {
        n = []
    }
    return {
        add: e,
        list: () => n.slice(),
        reset: t
    }
}
function fi(n, e, t, i, r) {
    const s = i && (i.enterCallbacks[r] = i.enterCallbacks[r] || []);
    return () => new Promise( (o, a) => {
        const l = h => {
            h === !1 ? a(Or(4, {
                from: t,
                to: e
            })) : h instanceof Error ? a(h) : zy(h) ? a(Or(2, {
                from: e,
                to: h
            })) : (s && i.enterCallbacks[r] === s && typeof h == "function" && s.push(h),
            o())
        }
          , c = n.call(i && i.instances[r], e, t, l);
        let u = Promise.resolve(c);
        n.length < 3 && (u = u.then(l)),
        u.catch(h => a(h))
    }
    )
}
function sl(n, e, t, i) {
    const r = [];
    for (const s of n)
        for (const o in s.components) {
            let a = s.components[o];
            if (!(e !== "beforeRouteEnter" && !s.instances[o]))
                if (pM(a)) {
                    const c = (a.__vccOpts || a)[e];
                    c && r.push(fi(c, t, i, s, o))
                } else {
                    let l = a();
                    r.push( () => l.then(c => {
                        if (!c)
                            return Promise.reject(new Error(`Couldn't resolve component "${o}" at "${s.path}"`));
                        const u = yy(c) ? c.default : c;
                        s.components[o] = u;
                        const f = (u.__vccOpts || u)[e];
                        return f && fi(f, t, i, s, o)()
                    }
                    ))
                }
        }
    return r
}
function pM(n) {
    return typeof n == "object" || "displayName"in n || "props"in n || "__vccOpts"in n
}
function jh(n) {
    const e = Jt(du)
      , t = Jt(bm)
      , i = _n( () => e.resolve(st(n.to)))
      , r = _n( () => {
        const {matched: l} = i.value
          , {length: c} = l
          , u = l[c - 1]
          , h = t.matched;
        if (!u || !h.length)
            return -1;
        const f = h.findIndex(Fr.bind(null, u));
        if (f > -1)
            return f;
        const p = Kh(l[c - 2]);
        return c > 1 && Kh(u) === p && h[h.length - 1].path !== p ? h.findIndex(Fr.bind(null, l[c - 2])) : f
    }
    )
      , s = _n( () => r.value > -1 && vM(t.params, i.value.params))
      , o = _n( () => r.value > -1 && r.value === t.matched.length - 1 && dm(t.params, i.value.params));
    function a(l={}) {
        return _M(l) ? e[st(n.replace) ? "replace" : "push"](st(n.to)).catch(ys) : Promise.resolve()
    }
    return {
        route: i,
        href: _n( () => i.value.href),
        isActive: s,
        isExactActive: o,
        navigate: a
    }
}
const mM = $i({
    name: "RouterLink",
    compatConfig: {
        MODE: 3
    },
    props: {
        to: {
            type: [String, Object],
            required: !0
        },
        replace: Boolean,
        activeClass: String,
        exactActiveClass: String,
        custom: Boolean,
        ariaCurrentValue: {
            type: String,
            default: "page"
        }
    },
    useLink: jh,
    setup(n, {slots: e}) {
        const t = yi(jh(n))
          , {options: i} = Jt(du)
          , r = _n( () => ({
            [qh(n.activeClass, i.linkActiveClass, "router-link-active")]: t.isActive,
            [qh(n.exactActiveClass, i.linkExactActiveClass, "router-link-exact-active")]: t.isExactActive
        }));
        return () => {
            const s = e.default && e.default(t);
            return n.custom ? s : Kn("a", {
                "aria-current": t.isExactActive ? n.ariaCurrentValue : null,
                href: t.href,
                onClick: t.navigate,
                class: r.value
            }, s)
        }
    }
})
  , gM = mM;
function _M(n) {
    if (!(n.metaKey || n.altKey || n.ctrlKey || n.shiftKey) && !n.defaultPrevented && !(n.button !== void 0 && n.button !== 0)) {
        if (n.currentTarget && n.currentTarget.getAttribute) {
            const e = n.currentTarget.getAttribute("target");
            if (/\b_blank\b/i.test(e))
                return
        }
        return n.preventDefault && n.preventDefault(),
        !0
    }
}
function vM(n, e) {
    for (const t in e) {
        const i = e[t]
          , r = n[t];
        if (typeof i == "string") {
            if (i !== r)
                return !1
        } else if (!Mn(r) || r.length !== i.length || i.some( (s, o) => s !== r[o]))
            return !1
    }
    return !0
}
function Kh(n) {
    return n ? n.aliasOf ? n.aliasOf.path : n.path : ""
}
const qh = (n, e, t) => n ?? e ?? t
  , xM = $i({
    name: "RouterView",
    inheritAttrs: !1,
    props: {
        name: {
            type: String,
            default: "default"
        },
        route: Object
    },
    compatConfig: {
        MODE: 3
    },
    setup(n, {attrs: e, slots: t}) {
        const i = Jt(xc)
          , r = _n( () => n.route || i.value)
          , s = Jt($h, 0)
          , o = _n( () => {
            let c = st(s);
            const {matched: u} = r.value;
            let h;
            for (; (h = u[c]) && !h.components; )
                c++;
            return c
        }
        )
          , a = _n( () => r.value.matched[o.value]);
        Rr($h, _n( () => o.value + 1)),
        Rr(dM, a),
        Rr(xc, r);
        const l = Rn();
        return ms( () => [l.value, a.value, n.name], ([c,u,h], [f,p,g]) => {
            u && (u.instances[h] = c,
            p && p !== u && c && c === f && (u.leaveGuards.size || (u.leaveGuards = p.leaveGuards),
            u.updateGuards.size || (u.updateGuards = p.updateGuards))),
            c && u && (!p || !Fr(u, p) || !f) && (u.enterCallbacks[h] || []).forEach(x => x(c))
        }
        , {
            flush: "post"
        }),
        () => {
            const c = r.value
              , u = n.name
              , h = a.value
              , f = h && h.components[u];
            if (!f)
                return Yh(t.default, {
                    Component: f,
                    route: c
                });
            const p = h.props[u]
              , g = p ? p === !0 ? c.params : typeof p == "function" ? p(c) : p : null
              , m = Kn(f, Qe({}, g, e, {
                onVnodeUnmounted: d => {
                    d.component.isUnmounted && (h.instances[u] = null)
                }
                ,
                ref: l
            }));
            return Yh(t.default, {
                Component: m,
                route: c
            }) || m
        }
    }
});
function Yh(n, e) {
    if (!n)
        return null;
    const t = n(e);
    return t.length === 1 ? t[0] : t
}
const Tm = xM;
function yM(n) {
    const e = Ky(n.routes, n)
      , t = n.parseQuery || hM
      , i = n.stringifyQuery || Xh
      , r = n.history
      , s = ts()
      , o = ts()
      , a = ts()
      , l = Ps(En);
    let c = En;
    mr && n.scrollBehavior && "scrollRestoration"in history && (history.scrollRestoration = "manual");
    const u = il.bind(null, W => "" + W)
      , h = il.bind(null, uM)
      , f = il.bind(null, sa);
    function p(W, se) {
        let ce, ge;
        return gm(W) ? (ce = e.getRecordMatcher(W),
        ge = se) : ge = W,
        e.addRoute(ge, ce)
    }
    function g(W) {
        const se = e.getRecordMatcher(W);
        se && e.removeRoute(se)
    }
    function x() {
        return e.getRoutes().map(W => W.record)
    }
    function m(W) {
        return !!e.getRecordMatcher(W)
    }
    function d(W, se) {
        if (se = Qe({}, se || l.value),
        typeof W == "string") {
            const D = rl(t, W, se.path)
              , O = e.resolve({
                path: D.path
            }, se)
              , N = r.createHref(D.fullPath);
            return Qe(D, O, {
                params: f(O.params),
                hash: sa(D.hash),
                redirectedFrom: void 0,
                href: N
            })
        }
        let ce;
        if ("path"in W)
            ce = Qe({}, W, {
                path: rl(t, W.path, se.path).path
            });
        else {
            const D = Qe({}, W.params);
            for (const O in D)
                D[O] == null && delete D[O];
            ce = Qe({}, W, {
                params: h(D)
            }),
            se.params = h(se.params)
        }
        const ge = e.resolve(ce, se)
          , he = W.hash || "";
        ge.params = u(f(ge.params));
        const y = Ey(i, Qe({}, W, {
            hash: aM(he),
            path: ge.path
        }))
          , R = r.createHref(y);
        return Qe({
            fullPath: y,
            hash: he,
            query: i === Xh ? fM(W.query) : W.query || {}
        }, ge, {
            redirectedFrom: void 0,
            href: R
        })
    }
    function v(W) {
        return typeof W == "string" ? rl(t, W, l.value.path) : Qe({}, W)
    }
    function _(W, se) {
        if (c !== W)
            return Or(8, {
                from: se,
                to: W
            })
    }
    function M(W) {
        return C(W)
    }
    function b(W) {
        return M(Qe(v(W), {
            replace: !0
        }))
    }
    function A(W) {
        const se = W.matched[W.matched.length - 1];
        if (se && se.redirect) {
            const {redirect: ce} = se;
            let ge = typeof ce == "function" ? ce(W) : ce;
            return typeof ge == "string" && (ge = ge.includes("?") || ge.includes("#") ? ge = v(ge) : {
                path: ge
            },
            ge.params = {}),
            Qe({
                query: W.query,
                hash: W.hash,
                params: "path"in ge ? {} : W.params
            }, ge)
        }
    }
    function C(W, se) {
        const ce = c = d(W)
          , ge = l.value
          , he = W.state
          , y = W.force
          , R = W.replace === !0
          , D = A(ce);
        if (D)
            return C(Qe(v(D), {
                state: typeof D == "object" ? Qe({}, he, D.state) : he,
                force: y,
                replace: R
            }), se || ce);
        const O = ce;
        O.redirectedFrom = se;
        let N;
        return !y && by(i, ge, ce) && (N = Or(16, {
            to: O,
            from: ge
        }),
        B(ge, ge, !0, !1)),
        (N ? Promise.resolve(N) : T(O, ge)).catch(j => Un(j) ? Un(j, 2) ? j : le(j) : re(j, O, ge)).then(j => {
            if (j) {
                if (Un(j, 2))
                    return C(Qe({
                        replace: R
                    }, v(j.to), {
                        state: typeof j.to == "object" ? Qe({}, he, j.to.state) : he,
                        force: y
                    }), se || O)
            } else
                j = k(O, ge, !0, R, he);
            return F(O, ge, j),
            j
        }
        )
    }
    function P(W, se) {
        const ce = _(W, se);
        return ce ? Promise.reject(ce) : Promise.resolve()
    }
    function S(W) {
        const se = _e.values().next().value;
        return se && typeof se.runWithContext == "function" ? se.runWithContext(W) : W()
    }
    function T(W, se) {
        let ce;
        const [ge,he,y] = MM(W, se);
        ce = sl(ge.reverse(), "beforeRouteLeave", W, se);
        for (const D of ge)
            D.leaveGuards.forEach(O => {
                ce.push(fi(O, W, se))
            }
            );
        const R = P.bind(null, W, se);
        return ce.push(R),
        Ae(ce).then( () => {
            ce = [];
            for (const D of s.list())
                ce.push(fi(D, W, se));
            return ce.push(R),
            Ae(ce)
        }
        ).then( () => {
            ce = sl(he, "beforeRouteUpdate", W, se);
            for (const D of he)
                D.updateGuards.forEach(O => {
                    ce.push(fi(O, W, se))
                }
                );
            return ce.push(R),
            Ae(ce)
        }
        ).then( () => {
            ce = [];
            for (const D of y)
                if (D.beforeEnter)
                    if (Mn(D.beforeEnter))
                        for (const O of D.beforeEnter)
                            ce.push(fi(O, W, se));
                    else
                        ce.push(fi(D.beforeEnter, W, se));
            return ce.push(R),
            Ae(ce)
        }
        ).then( () => (W.matched.forEach(D => D.enterCallbacks = {}),
        ce = sl(y, "beforeRouteEnter", W, se),
        ce.push(R),
        Ae(ce))).then( () => {
            ce = [];
            for (const D of o.list())
                ce.push(fi(D, W, se));
            return ce.push(R),
            Ae(ce)
        }
        ).catch(D => Un(D, 8) ? D : Promise.reject(D))
    }
    function F(W, se, ce) {
        a.list().forEach(ge => S( () => ge(W, se, ce)))
    }
    function k(W, se, ce, ge, he) {
        const y = _(W, se);
        if (y)
            return y;
        const R = se === En
          , D = mr ? history.state : {};
        ce && (ge || R ? r.replace(W.fullPath, Qe({
            scroll: R && D && D.scroll
        }, he)) : r.push(W.fullPath, he)),
        l.value = W,
        B(W, se, ce, R),
        le()
    }
    let X;
    function L() {
        X || (X = r.listen( (W, se, ce) => {
            if (!Te.listening)
                return;
            const ge = d(W)
              , he = A(ge);
            if (he) {
                C(Qe(he, {
                    replace: !0
                }), ge).catch(ys);
                return
            }
            c = ge;
            const y = l.value;
            mr && Dy(Oh(y.fullPath, ce.delta), Pa()),
            T(ge, y).catch(R => Un(R, 12) ? R : Un(R, 2) ? (C(R.to, ge).then(D => {
                Un(D, 20) && !ce.delta && ce.type === Fs.pop && r.go(-1, !1)
            }
            ).catch(ys),
            Promise.reject()) : (ce.delta && r.go(-ce.delta, !1),
            re(R, ge, y))).then(R => {
                R = R || k(ge, y, !1),
                R && (ce.delta && !Un(R, 8) ? r.go(-ce.delta, !1) : ce.type === Fs.pop && Un(R, 20) && r.go(-1, !1)),
                F(ge, y, R)
            }
            ).catch(ys)
        }
        ))
    }
    let G = ts(), V = ts(), $;
    function re(W, se, ce) {
        le(W);
        const ge = V.list();
        return ge.length ? ge.forEach(he => he(W, se, ce)) : console.error(W),
        Promise.reject(W)
    }
    function ee() {
        return $ && l.value !== En ? Promise.resolve() : new Promise( (W, se) => {
            G.add([W, se])
        }
        )
    }
    function le(W) {
        return $ || ($ = !W,
        L(),
        G.list().forEach( ([se,ce]) => W ? ce(W) : se()),
        G.reset()),
        W
    }
    function B(W, se, ce, ge) {
        const {scrollBehavior: he} = n;
        if (!mr || !he)
            return Promise.resolve();
        const y = !ce && Iy(Oh(W.fullPath, 0)) || (ge || !ce) && history.state && history.state.scroll || null;
        return jr().then( () => he(W, se, y)).then(R => R && Ly(R)).catch(R => re(R, W, se))
    }
    const J = W => r.go(W);
    let fe;
    const _e = new Set
      , Te = {
        currentRoute: l,
        listening: !0,
        addRoute: p,
        removeRoute: g,
        hasRoute: m,
        getRoutes: x,
        resolve: d,
        options: n,
        push: M,
        replace: b,
        go: J,
        back: () => J(-1),
        forward: () => J(1),
        beforeEach: s.add,
        beforeResolve: o.add,
        afterEach: a.add,
        onError: V.add,
        isReady: ee,
        install(W) {
            const se = this;
            W.component("RouterLink", gM),
            W.component("RouterView", Tm),
            W.config.globalProperties.$router = se,
            Object.defineProperty(W.config.globalProperties, "$route", {
                enumerable: !0,
                get: () => st(l)
            }),
            mr && !fe && l.value === En && (fe = !0,
            M(r.location).catch(he => {}
            ));
            const ce = {};
            for (const he in En)
                Object.defineProperty(ce, he, {
                    get: () => l.value[he],
                    enumerable: !0
                });
            W.provide(du, se),
            W.provide(bm, Xs(ce)),
            W.provide(xc, l);
            const ge = W.unmount;
            _e.add(W),
            W.unmount = function() {
                _e.delete(W),
                _e.size < 1 && (c = En,
                X && X(),
                X = null,
                l.value = En,
                fe = !1,
                $ = !1),
                ge()
            }
        }
    };
    function Ae(W) {
        return W.reduce( (se, ce) => se.then( () => S(ce)), Promise.resolve())
    }
    return Te
}
function MM(n, e) {
    const t = []
      , i = []
      , r = []
      , s = Math.max(e.matched.length, n.matched.length);
    for (let o = 0; o < s; o++) {
        const a = e.matched[o];
        a && (n.matched.find(c => Fr(c, a)) ? i.push(a) : t.push(a));
        const l = n.matched[o];
        l && (e.matched.find(c => Fr(c, l)) || r.push(l))
    }
    return [t, i, r]
}
const Jh = [{
    name: "index",
    path: "/",
    meta: {},
    alias: [],
    redirect: void 0,
    component: () => lc( () => import("./index.js"), ["./index.js", "./vue.js", "./index.css"], import.meta.url).then(n => n.default || n)
}]
  , SM = {
    scrollBehavior(n, e, t) {
        var c;
        const i = ft()
          , r = ((c = Ki().options) == null ? void 0 : c.scrollBehaviorType) ?? "auto";
        let s = t || void 0;
        const o = typeof n.meta.scrollToTop == "function" ? n.meta.scrollToTop(n, e) : n.meta.scrollToTop;
        if (!s && e && n && o !== !1 && EM(e, n) && (s = {
            left: 0,
            top: 0
        }),
        n.path === e.path) {
            if (e.hash && !n.hash)
                return {
                    left: 0,
                    top: 0
                };
            if (n.hash)
                return {
                    el: n.hash,
                    top: Zh(n.hash),
                    behavior: r
                }
        }
        const a = u => !!(u.meta.pageTransition ?? gc)
          , l = a(e) && a(n) ? "page:transition:finish" : "page:finish";
        return new Promise(u => {
            i.hooks.hookOnce(l, async () => {
                await jr(),
                n.hash && (s = {
                    el: n.hash,
                    top: Zh(n.hash),
                    behavior: r
                }),
                u(s)
            }
            )
        }
        )
    }
};
function Zh(n) {
    try {
        const e = document.querySelector(n);
        if (e)
            return parseFloat(getComputedStyle(e).scrollMarginTop)
    } catch {}
    return 0
}
function EM(n, e) {
    return e.path !== n.path || JSON.stringify(n.params) !== JSON.stringify(e.params)
}
const bM = {}
  , Bt = {
    ...bM,
    ...SM
}
  , TM = async n => {
    var l;
    let e, t;
    if (!((l = n.meta) != null && l.validate))
        return;
    const i = ft()
      , r = Ki();
    if (([e,t] = ia( () => Promise.resolve(n.meta.validate(n))),
    e = await e,
    t(),
    e) === !0)
        return;
    const o = hu({
        statusCode: 404,
        statusMessage: `Page Not Found: ${n.fullPath}`
    })
      , a = r.beforeResolve(c => {
        if (a(),
        c === n) {
            const u = r.afterEach(async () => {
                u(),
                await i.runWithContext( () => xr(o)),
                window.history.pushState({}, "", n.fullPath)
            }
            );
            return !1
        }
    }
    )
}
  , wM = [TM]
  , Ss = {};
function AM(n, e, t) {
    const {pathname: i, search: r, hash: s} = e
      , o = n.indexOf("#");
    if (o > -1) {
        const c = s.includes(n.slice(o)) ? n.slice(o).length : 1;
        let u = s.slice(c);
        return u[0] !== "/" && (u = "/" + u),
        vh(u, "")
    }
    const a = vh(i, n)
      , l = !t || C0(a, t, {
        trailingSlash: !0
    }) ? a : t;
    return l + (l.includes("?") ? "" : r) + s
}
const RM = ji({
    name: "nuxt:router",
    enforce: "pre",
    async setup(n) {
        var x, m;
        let e, t, i = Aa().app.baseURL;
        Bt.hashMode && !i.includes("#") && (i += "#");
        const r = ((x = Bt.history) == null ? void 0 : x.call(Bt, i)) ?? (Bt.hashMode ? Oy(i) : mm(i))
          , s = ((m = Bt.routes) == null ? void 0 : m.call(Bt, Jh)) ?? Jh;
        let o;
        const a = AM(i, window.location, n.payload.path)
          , l = yM({
            ...Bt,
            scrollBehavior: (d, v, _) => {
                var M;
                if (v === En) {
                    o = _;
                    return
                }
                return l.options.scrollBehavior = Bt.scrollBehavior,
                (M = Bt.scrollBehavior) == null ? void 0 : M.call(Bt, d, En, o || _)
            }
            ,
            history: r,
            routes: s
        });
        n.vueApp.use(l);
        const c = Ps(l.currentRoute.value);
        l.afterEach( (d, v) => {
            c.value = v
        }
        ),
        Object.defineProperty(n.vueApp.config.globalProperties, "previousRoute", {
            get: () => c.value
        });
        const u = Ps(l.resolve(a))
          , h = () => {
            u.value = l.currentRoute.value
        }
        ;
        n.hook("page:finish", h),
        l.afterEach( (d, v) => {
            var _, M, b, A;
            ((M = (_ = d.matched[0]) == null ? void 0 : _.components) == null ? void 0 : M.default) === ((A = (b = v.matched[0]) == null ? void 0 : b.components) == null ? void 0 : A.default) && h()
        }
        );
        const f = {};
        for (const d in u.value)
            Object.defineProperty(f, d, {
                get: () => u.value[d]
            });
        n._route = Xs(f),
        n._middleware = n._middleware || {
            global: [],
            named: {}
        };
        const p = Ca();
        try {
            [e,t] = ia( () => l.isReady()),
            await e,
            t()
        } catch (d) {
            [e,t] = ia( () => n.runWithContext( () => xr(d))),
            await e,
            t()
        }
        const g = n.payload.state._layout;
        return l.beforeEach(async (d, v) => {
            var _;
            d.meta = yi(d.meta),
            n.isHydrating && g && !Vi(d.meta.layout) && (d.meta.layout = g),
            n._processingMiddleware = !0;
            {
                const M = new Set([...wM, ...n._middleware.global]);
                for (const b of d.matched) {
                    const A = b.meta.middleware;
                    if (A)
                        if (Array.isArray(A))
                            for (const C of A)
                                M.add(C);
                        else
                            M.add(A)
                }
                for (const b of M) {
                    const A = typeof b == "string" ? n._middleware.named[b] || await ((_ = Ss[b]) == null ? void 0 : _.call(Ss).then(P => P.default || P)) : b;
                    if (!A)
                        throw new Error(`Unknown route middleware: '${b}'.`);
                    const C = await n.runWithContext( () => A(d, v));
                    if (!n.payload.serverRendered && n.isHydrating && (C === !1 || C instanceof Error)) {
                        const P = C || pc({
                            statusCode: 404,
                            statusMessage: `Page Not Found: ${a}`
                        });
                        return await n.runWithContext( () => xr(P)),
                        !1
                    }
                    if (C !== !0 && (C || C === !1))
                        return C
                }
            }
        }
        ),
        l.onError( () => {
            delete n._processingMiddleware
        }
        ),
        l.afterEach(async (d, v, _) => {
            delete n._processingMiddleware,
            !n.isHydrating && p.value && await n.runWithContext(ay),
            d.matched.length === 0 && await n.runWithContext( () => xr(pc({
                statusCode: 404,
                fatal: !1,
                statusMessage: `Page not found: ${d.fullPath}`
            })))
        }
        ),
        n.hooks.hookOnce("app:created", async () => {
            try {
                await l.replace({
                    ...l.resolve(a),
                    name: void 0,
                    force: !0
                }),
                l.options.scrollBehavior = Bt.scrollBehavior
            } catch (d) {
                await n.runWithContext( () => xr(d))
            }
        }
        ),
        {
            provide: {
                router: l
            }
        }
    }
})
  , CM = ji({
    name: "nuxt:payload",
    setup(n) {
        Ki().beforeResolve(async (e, t) => {
            if (e.path === t.path)
                return;
            const i = await Dh(e.path);
            i && Object.assign(n.static.data, i.data)
        }
        ),
        cy( () => {
            n.hooks.hook("link:prefetch", async e => {
                wa(e).protocol || await Dh(e)
            }
            )
        }
        )
    }
})
  , PM = ji({
    name: "nuxt:global-components"
})
  , uo = {}
  , LM = ji({
    name: "nuxt:prefetch",
    setup(n) {
        const e = Ki();
        n.hooks.hook("app:mounted", () => {
            e.beforeEach(async t => {
                var r;
                const i = (r = t == null ? void 0 : t.meta) == null ? void 0 : r.layout;
                i && typeof uo[i] == "function" && await uo[i]()
            }
            )
        }
        ),
        n.hooks.hook("link:prefetch", t => {
            var o, a, l, c;
            if (Ks(t))
                return;
            const i = e.resolve(t);
            if (!i)
                return;
            const r = (o = i == null ? void 0 : i.meta) == null ? void 0 : o.layout;
            let s = Array.isArray((a = i == null ? void 0 : i.meta) == null ? void 0 : a.middleware) ? (l = i == null ? void 0 : i.meta) == null ? void 0 : l.middleware : [(c = i == null ? void 0 : i.meta) == null ? void 0 : c.middleware];
            s = s.filter(u => typeof u == "string");
            for (const u of s)
                typeof Ss[u] == "function" && Ss[u]();
            r && typeof uo[r] == "function" && uo[r]()
        }
        )
    }
})
  , DM = ji({
    name: "nuxt:chunk-reload",
    setup(n) {
        const e = Ki()
          , t = Aa()
          , i = new Set;
        e.beforeEach( () => {
            i.clear()
        }
        ),
        n.hook("app:chunkError", ({error: s}) => {
            i.add(s)
        }
        );
        function r(s) {
            const a = "href"in s && s.href.startsWith("#") ? t.app.baseURL + s.href : qs(t.app.baseURL, s.fullPath);
            uy({
                path: a,
                persistState: !0
            })
        }
        n.hook("app:manifest:update", () => {
            e.beforeResolve(r)
        }
        ),
        e.onError( (s, o) => {
            i.has(s) && r(o)
        }
        )
    }
})
  , IM = [_y, xy, RM, CM, PM, LM, DM];
const pR = {
    id: "threejs-container"
}
  , mR = $i({
    __name: "ThreeJS",
    setup(n) {
        const e = Rn();
        return js(() => {
            requestAnimationFrame(() => {
                const loadScene = async () => {
                    if (!e.value || !document.querySelector(".scene")) return;
                    try {
                        const { ThreeScene } = await import("./scene.js");
                        if (e.value) new ThreeScene(e.value, false);
                    } catch (error) {
                        console.error("Could not initialize the 3D background:", error);
                    }
                };
                if ("requestIdleCallback" in window) {
                    window.requestIdleCallback(loadScene, { timeout: 1000 });
                } else {
                    setTimeout(loadScene, 0);
                }
            });
        }),
        (t, i) => (Wn(),
        iu("div", pR, [ru("div", {
            id: "threejs",
            ref_key: "canvasParent",
            ref: e
        }, null, 512)]))
    }
});
const mg = (n, e) => {
    const t = n.__vccOpts || n;
    for (const [i,r] of e)
        t[i] = r;
    return t
}
  , gR = mR , _R = $i({
    name: "ClientOnly",
    inheritAttrs: !1,
    props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
    setup(n, {slots: e, attrs: t}) {
        const i = Rn(!1);
        return js( () => {
            i.value = !0
        }
        ),
        r => {
            var l;
            if (i.value)
                return (l = e.default) == null ? void 0 : l.call(e);
            const s = e.fallback || e.placeholder;
            if (s)
                return s();
            const o = r.fallback || r.placeholder || ""
              , a = r.fallbackTag || r.placeholderTag || "span";
            return iu(a, t, o)
        }
    }
})
  , vR = (n, e) => e.path.replace(/(:\w+)\([^)]+\)/g, "$1").replace(/(:\w+)[?+*]/g, "$1").replace(/:\w+/g, t => {
    var i;
    return ((i = n.params[t.slice(1)]) == null ? void 0 : i.toString()) || ""
}
)
  , Nc = (n, e) => {
    const t = n.route.matched.find(r => {
        var s;
        return ((s = r.components) == null ? void 0 : s.default) === n.Component.type
    }
    )
      , i = e ?? (t == null ? void 0 : t.meta.key) ?? (t && vR(n.route, t));
    return typeof i == "function" ? i(n.route) : i
}
  , xR = (n, e) => ({
    default: () => n ? Kn(G_, n === !0 ? {} : n, e) : e
})
  , yR = $i({
    name: "RouteProvider",
    props: {
        vnode: {
            type: Object,
            required: !0
        },
        route: {
            type: Object,
            required: !0
        },
        vnodeRef: Object,
        renderKey: String,
        trackRootNodes: Boolean
    },
    setup(n) {
        const e = n.renderKey
          , t = n.route
          , i = {};
        for (const r in n.route)
            Object.defineProperty(i, r, {
                get: () => e === n.renderKey ? n.route[r] : t[r]
            });
        return Rr(Ra, Xs(i)),
        () => Kn(n.vnode, {
            ref: n.vnodeRef
        })
    }
})
  , MR = (n, e, t) => (e = e === !0 ? {} : e,
{
    default: () => {
        var i;
        return e ? Kn(n, e, t) : (i = t.default) == null ? void 0 : i.call(t)
    }
})
  , SR = $i({
    name: "NuxtPage",
    inheritAttrs: !1,
    props: {
        name: {
            type: String
        },
        transition: {
            type: [Boolean, Object],
            default: void 0
        },
        keepalive: {
            type: [Boolean, Object],
            default: void 0
        },
        route: {
            type: Object
        },
        pageKey: {
            type: [Function, String],
            default: null
        }
    },
    setup(n, {attrs: e, expose: t}) {
        const i = ft()
          , r = Rn()
          , s = Jt(Ra, null);
        t({
            pageRef: r
        });
        const o = Jt(sy, null);
        let a;
        const l = i.deferHydration();
        return () => Kn(Tm, {
            name: n.name,
            route: n.route,
            ...e
        }, {
            default: c => {
                const u = TR(s, c.route, c.Component)
                  , h = s && s.matched.length === c.route.matched.length;
                if (!c.Component)
                    return a && !h ? a : void 0;
                if (a && o && !o.isCurrent(c.route))
                    return a;
                if (u && s && (!o || o != null && o.isCurrent(s)))
                    return h ? a : null;
                const f = Nc(c, n.pageKey)
                  , p = !!(n.transition ?? c.route.meta.pageTransition ?? gc)
                  , g = p && bR([n.transition, c.route.meta.pageTransition, gc, {
                    onAfterLeave: () => {
                        i.callHook("page:transition:finish", c.Component)
                    }
                }].filter(Boolean));
                return a = MR(cu, p && g, xR(n.keepalive ?? c.route.meta.keepalive ?? hy, Kn(fp, {
                    suspensible: !0,
                    onPending: () => i.callHook("page:start", c.Component),
                    onResolve: () => {
                        jr( () => i.callHook("page:finish", c.Component).finally(l))
                    }
                }, {
                    default: () => Kn(yR, {
                        key: f,
                        vnode: c.Component,
                        route: c.route,
                        renderKey: f,
                        trackRootNodes: p,
                        vnodeRef: r
                    })
                }))).default(),
                a
            }
        })
    }
});
function ER(n) {
    return Array.isArray(n) ? n : n ? [n] : []
}
function bR(n) {
    const e = n.map(t => ({
        ...t,
        onAfterLeave: ER(t.onAfterLeave)
    }));
    return Qx(...e)
}
function TR(n, e, t) {
    if (!n)
        return !1;
    const i = e.matched.findIndex(r => {
        var s;
        return ((s = r.components) == null ? void 0 : s.default) === (t == null ? void 0 : t.type)
    }
    );
    return !i || i === -1 ? !1 : e.matched.slice(0, i).some( (r, s) => {
        var o, a, l;
        return ((o = r.components) == null ? void 0 : o.default) !== ((l = (a = n.matched[s]) == null ? void 0 : a.components) == null ? void 0 : l.default)
    }
    ) || t && Nc({
        route: e,
        Component: t
    }) !== Nc({
        route: n,
        Component: t
    })
}
const wR = {}
  , AR = {
    id: "main-app"
};
function RR(n, e) {
    const t = gR
      , i = _R
      , r = SR;
    return Wn(),
    iu("div", AR, [at(i, null, {
        default: qc( () => [at(t)]),
        _: 1
    }), at(r)])
}
const CR = mg(wR, [["render", RR]])
  , PR = {
    __name: "nuxt-error-page",
    props: {
        error: Object
    },
    setup(n) {
        const t = n.error;
        (t.stack || "").split(`
`).splice(1).map(h => ({
            text: h.replace("webpack:/", "").replace(".vue", ".js").trim(),
            internal: h.includes("node_modules") && !h.includes(".cache") || h.includes("internal") || h.includes("new Promise")
        })).map(h => `<span class="stack${h.internal ? " internal" : ""}">${h.text}</span>`).join(`
`);
        const i = Number(t.statusCode || 500)
          , r = i === 404
          , s = t.statusMessage ?? (r ? "Page Not Found" : "Internal Server Error")
          , o = t.message || t.toString()
          , a = void 0
          , u = r ? $u( () => lc( () => import("./error_404.js"), ["./error_404.js", "./vue.js", "./error_404.css"], import.meta.url).then(h => h.default || h)) : $u( () => lc( () => import("./error_500.js"), ["./error_500.js", "./vue.js", "./error_500.css"], import.meta.url).then(h => h.default || h));
        return (h, f) => (Wn(),
        pr(st(u), Ng(Op({
            statusCode: st(i),
            statusMessage: st(s),
            description: st(o),
            stack: st(a)
        })), null, 16))
    }
}
  , LR = PR
  , DR = {
    __name: "nuxt-root",
    setup(n) {
        const e = () => null
          , t = ft()
          , i = t.deferHydration()
          , r = !1;
        Rr(Ra, um()),
        t.hooks.callHookWith(a => a.map(l => l()), "vue:setup");
        const s = Ca();
        Mp( (a, l, c) => {
            if (t.hooks.callHook("vue:error", a, l, c).catch(u => console.error("[nuxt] Error in `vue:error` hook", u)),
            ly(a) && (a.fatal || a.unhandled))
                return t.runWithContext( () => xr(a)),
                !1
        }
        );
        const o = !1;
        return (a, l) => (Wn(),
        pr(fp, {
            onResolve: st(i)
        }, {
            default: qc( () => [st(s) ? (Wn(),
            pr(st(LR), {
                key: 0,
                error: st(s)
            }, null, 8, ["error"])) : st(o) ? (Wn(),
            pr(st(e), {
                key: 1,
                context: st(o)
            }, null, 8, ["context"])) : st(r) ? (Wn(),
            pr(J_(st(r)), {
                key: 2
            })) : (Wn(),
            pr(st(CR), {
                key: 3
            }))]),
            _: 1
        }, 8, ["onResolve"]))
    }
}
  , Ud = DR;
globalThis.$fetch || (globalThis.$fetch = X0.create({
    baseURL: j0()
}));
let Nd;
{
    let n;
    Nd = async function() {
        var s, o;
        if (n)
            return n;
        const i = !!((s = window.__NUXT__) != null && s.serverRendered || ((o = document.getElementById("__NUXT_DATA__")) == null ? void 0 : o.dataset.ssr) === "true") ? Qv(Ud) : Zv(Ud)
          , r = ox({
            vueApp: i
        });
        try {
            await lx(r, IM)
        } catch (a) {
            await r.callHook("app:error", a),
            r.payload.error = r.payload.error || a
        }
        try {
            await r.hooks.callHook("app:created", i),
            await r.hooks.callHook("app:beforeMount", i),
            i.mount(document.querySelector("#__nuxt") ? "#__nuxt" : (document.querySelector("#scripts") ? "#scripts" : "body")),
            await r.hooks.callHook("app:mounted", i),
            await jr()
        } catch (a) {
            await r.callHook("app:error", a),
            r.payload.error = r.payload.error || a
        }
        return i
    }
    ,
    n = Nd().catch(e => {
        console.error("Error while mounting app:", e)
    }
    )
}
export {FR as A, BR as B, st as C, _h as D, qs as E, nn as F, Qx as G, d0 as H, kR as I, Aa as J, va as K, HR as L, GR as M, OR as N, ms as O, W_ as P, V_ as Q, cc as R, ou as S, mg as _, cy as a, Lh as b, _n as c, $i as d, Qc as e, WR as f, Kn as g, Ks as h, zR as i, g0 as j, Kp as k, ft as l, Wn as m, VR as n, js as o, wa as p, iu as q, Rn as r, ru as s, UR as t, Ki as u, at as v, sc as w, qc as x, zp as y, NR as z};
