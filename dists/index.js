import { jsx as y, jsxs as ee, Fragment as sn } from "react/jsx-runtime";
import { Button as tt, CircularProgress as Kn, Accordion as qn, AccordionSummary as Qn, Typography as fe, AccordionDetails as Xn, Card as Je, CardMedia as Jn, CardContent as Qt, CardActions as Zn, FormControlLabel as rr, Checkbox as eo, Dialog as to, DialogTitle as ro, DialogContent as no, DialogContentText as oo, DialogActions as io, InputAdornment as Sr, TextField as ao, FormControl as cn, FormLabel as so, RadioGroup as co, Radio as lo, InputLabel as uo, Select as fo, MenuItem as vr, FormHelperText as po, IconButton as ln, Drawer as mo, Box as me, Divider as ho, List as go, ListItem as yo, ListItemButton as bo, ListItemIcon as xo, ListItemText as So, Skeleton as Dt, Snackbar as vo, Alert as Co, Switch as To, Paper as Eo, CssBaseline as wo, Tooltip as $o } from "@mui/material";
import * as j from "react";
import { useState as Xt, createContext as ko, useMemo as Oo, useContext as _o } from "react";
import Ao from "@emotion/styled";
import { Global as Ro, ThemeContext as un } from "@emotion/react";
const Ws = ({
  label: e,
  onClick: t,
  variant: r,
  color: n,
  size: o,
  disabled: i,
  fullWidth: a,
  loading: c,
  startIcon: d,
  endIcon: u,
  href: f,
  target: m,
  disableElevation: h,
  disableRipple: b,
  ...g
}) => {
  const l = {
    onClick: t,
    variant: r,
    color: n,
    size: o,
    disabled: i || c,
    fullWidth: a,
    startIcon: c ? /* @__PURE__ */ y(Kn, { size: 16 }) : d,
    endIcon: u,
    disableElevation: h,
    disableRipple: b,
    ...g
  };
  return f && (l.href = f, m && (l.target = m)), /* @__PURE__ */ y(tt, { ...l, children: e });
}, Cr = (e) => e, Po = () => {
  let e = Cr;
  return {
    configure(t) {
      e = t;
    },
    generate(t) {
      return e(t);
    },
    reset() {
      e = Cr;
    }
  };
}, Mo = Po();
function Be(e, ...t) {
  const r = new URL(`https://mui.com/production-error/?code=${e}`);
  return t.forEach((n) => r.searchParams.append("args[]", n)), `Minified MUI error #${e}; visit ${r} for the full message.`;
}
function ze(e) {
  if (typeof e != "string")
    throw new Error(process.env.NODE_ENV !== "production" ? "MUI: `capitalize(string)` expects a string argument." : Be(7));
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function Io(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var lt = { exports: {} }, ut = { exports: {} }, q = {};
var Tr;
function No() {
  if (Tr) return q;
  Tr = 1;
  var e = typeof Symbol == "function" && Symbol.for, t = e ? /* @__PURE__ */ Symbol.for("react.element") : 60103, r = e ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, n = e ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, o = e ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, i = e ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, a = e ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, c = e ? /* @__PURE__ */ Symbol.for("react.context") : 60110, d = e ? /* @__PURE__ */ Symbol.for("react.async_mode") : 60111, u = e ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, f = e ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, m = e ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, h = e ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, b = e ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, g = e ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, l = e ? /* @__PURE__ */ Symbol.for("react.block") : 60121, v = e ? /* @__PURE__ */ Symbol.for("react.fundamental") : 60117, $ = e ? /* @__PURE__ */ Symbol.for("react.responder") : 60118, R = e ? /* @__PURE__ */ Symbol.for("react.scope") : 60119;
  function M(x) {
    if (typeof x == "object" && x !== null) {
      var k = x.$$typeof;
      switch (k) {
        case t:
          switch (x = x.type, x) {
            case d:
            case u:
            case n:
            case i:
            case o:
            case m:
              return x;
            default:
              switch (x = x && x.$$typeof, x) {
                case c:
                case f:
                case g:
                case b:
                case a:
                  return x;
                default:
                  return k;
              }
          }
        case r:
          return k;
      }
    }
  }
  function w(x) {
    return M(x) === u;
  }
  return q.AsyncMode = d, q.ConcurrentMode = u, q.ContextConsumer = c, q.ContextProvider = a, q.Element = t, q.ForwardRef = f, q.Fragment = n, q.Lazy = g, q.Memo = b, q.Portal = r, q.Profiler = i, q.StrictMode = o, q.Suspense = m, q.isAsyncMode = function(x) {
    return w(x) || M(x) === d;
  }, q.isConcurrentMode = w, q.isContextConsumer = function(x) {
    return M(x) === c;
  }, q.isContextProvider = function(x) {
    return M(x) === a;
  }, q.isElement = function(x) {
    return typeof x == "object" && x !== null && x.$$typeof === t;
  }, q.isForwardRef = function(x) {
    return M(x) === f;
  }, q.isFragment = function(x) {
    return M(x) === n;
  }, q.isLazy = function(x) {
    return M(x) === g;
  }, q.isMemo = function(x) {
    return M(x) === b;
  }, q.isPortal = function(x) {
    return M(x) === r;
  }, q.isProfiler = function(x) {
    return M(x) === i;
  }, q.isStrictMode = function(x) {
    return M(x) === o;
  }, q.isSuspense = function(x) {
    return M(x) === m;
  }, q.isValidElementType = function(x) {
    return typeof x == "string" || typeof x == "function" || x === n || x === u || x === i || x === o || x === m || x === h || typeof x == "object" && x !== null && (x.$$typeof === g || x.$$typeof === b || x.$$typeof === a || x.$$typeof === c || x.$$typeof === f || x.$$typeof === v || x.$$typeof === $ || x.$$typeof === R || x.$$typeof === l);
  }, q.typeOf = M, q;
}
var Q = {};
var Er;
function Do() {
  return Er || (Er = 1, process.env.NODE_ENV !== "production" && (function() {
    var e = typeof Symbol == "function" && Symbol.for, t = e ? /* @__PURE__ */ Symbol.for("react.element") : 60103, r = e ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, n = e ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, o = e ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, i = e ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, a = e ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, c = e ? /* @__PURE__ */ Symbol.for("react.context") : 60110, d = e ? /* @__PURE__ */ Symbol.for("react.async_mode") : 60111, u = e ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, f = e ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, m = e ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, h = e ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, b = e ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, g = e ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, l = e ? /* @__PURE__ */ Symbol.for("react.block") : 60121, v = e ? /* @__PURE__ */ Symbol.for("react.fundamental") : 60117, $ = e ? /* @__PURE__ */ Symbol.for("react.responder") : 60118, R = e ? /* @__PURE__ */ Symbol.for("react.scope") : 60119;
    function M(E) {
      return typeof E == "string" || typeof E == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      E === n || E === u || E === i || E === o || E === m || E === h || typeof E == "object" && E !== null && (E.$$typeof === g || E.$$typeof === b || E.$$typeof === a || E.$$typeof === c || E.$$typeof === f || E.$$typeof === v || E.$$typeof === $ || E.$$typeof === R || E.$$typeof === l);
    }
    function w(E) {
      if (typeof E == "object" && E !== null) {
        var ge = E.$$typeof;
        switch (ge) {
          case t:
            var De = E.type;
            switch (De) {
              case d:
              case u:
              case n:
              case i:
              case o:
              case m:
                return De;
              default:
                var qe = De && De.$$typeof;
                switch (qe) {
                  case c:
                  case f:
                  case g:
                  case b:
                  case a:
                    return qe;
                  default:
                    return ge;
                }
            }
          case r:
            return ge;
        }
      }
    }
    var x = d, k = u, X = c, I = a, A = t, N = f, D = n, s = g, _ = b, T = r, B = i, U = o, le = m, pe = !1;
    function Ne(E) {
      return pe || (pe = !0, console.warn("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.")), S(E) || w(E) === d;
    }
    function S(E) {
      return w(E) === u;
    }
    function O(E) {
      return w(E) === c;
    }
    function P(E) {
      return w(E) === a;
    }
    function V(E) {
      return typeof E == "object" && E !== null && E.$$typeof === t;
    }
    function z(E) {
      return w(E) === f;
    }
    function Y(E) {
      return w(E) === n;
    }
    function F(E) {
      return w(E) === g;
    }
    function L(E) {
      return w(E) === b;
    }
    function H(E) {
      return w(E) === r;
    }
    function K(E) {
      return w(E) === i;
    }
    function G(E) {
      return w(E) === o;
    }
    function ue(E) {
      return w(E) === m;
    }
    Q.AsyncMode = x, Q.ConcurrentMode = k, Q.ContextConsumer = X, Q.ContextProvider = I, Q.Element = A, Q.ForwardRef = N, Q.Fragment = D, Q.Lazy = s, Q.Memo = _, Q.Portal = T, Q.Profiler = B, Q.StrictMode = U, Q.Suspense = le, Q.isAsyncMode = Ne, Q.isConcurrentMode = S, Q.isContextConsumer = O, Q.isContextProvider = P, Q.isElement = V, Q.isForwardRef = z, Q.isFragment = Y, Q.isLazy = F, Q.isMemo = L, Q.isPortal = H, Q.isProfiler = K, Q.isStrictMode = G, Q.isSuspense = ue, Q.isValidElementType = M, Q.typeOf = w;
  })()), Q;
}
var wr;
function dn() {
  return wr || (wr = 1, process.env.NODE_ENV === "production" ? ut.exports = No() : ut.exports = Do()), ut.exports;
}
var Vt, $r;
function Vo() {
  if ($r) return Vt;
  $r = 1;
  var e = Object.getOwnPropertySymbols, t = Object.prototype.hasOwnProperty, r = Object.prototype.propertyIsEnumerable;
  function n(i) {
    if (i == null)
      throw new TypeError("Object.assign cannot be called with null or undefined");
    return Object(i);
  }
  function o() {
    try {
      if (!Object.assign)
        return !1;
      var i = new String("abc");
      if (i[5] = "de", Object.getOwnPropertyNames(i)[0] === "5")
        return !1;
      for (var a = {}, c = 0; c < 10; c++)
        a["_" + String.fromCharCode(c)] = c;
      var d = Object.getOwnPropertyNames(a).map(function(f) {
        return a[f];
      });
      if (d.join("") !== "0123456789")
        return !1;
      var u = {};
      return "abcdefghijklmnopqrst".split("").forEach(function(f) {
        u[f] = f;
      }), Object.keys(Object.assign({}, u)).join("") === "abcdefghijklmnopqrst";
    } catch {
      return !1;
    }
  }
  return Vt = o() ? Object.assign : function(i, a) {
    for (var c, d = n(i), u, f = 1; f < arguments.length; f++) {
      c = Object(arguments[f]);
      for (var m in c)
        t.call(c, m) && (d[m] = c[m]);
      if (e) {
        u = e(c);
        for (var h = 0; h < u.length; h++)
          r.call(c, u[h]) && (d[u[h]] = c[u[h]]);
      }
    }
    return d;
  }, Vt;
}
var jt, kr;
function nr() {
  if (kr) return jt;
  kr = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return jt = e, jt;
}
var Bt, Or;
function fn() {
  return Or || (Or = 1, Bt = Function.call.bind(Object.prototype.hasOwnProperty)), Bt;
}
var zt, _r;
function jo() {
  if (_r) return zt;
  _r = 1;
  var e = function() {
  };
  if (process.env.NODE_ENV !== "production") {
    var t = /* @__PURE__ */ nr(), r = {}, n = /* @__PURE__ */ fn();
    e = function(i) {
      var a = "Warning: " + i;
      typeof console < "u" && console.error(a);
      try {
        throw new Error(a);
      } catch {
      }
    };
  }
  function o(i, a, c, d, u) {
    if (process.env.NODE_ENV !== "production") {
      for (var f in i)
        if (n(i, f)) {
          var m;
          try {
            if (typeof i[f] != "function") {
              var h = Error(
                (d || "React class") + ": " + c + " type `" + f + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof i[f] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`."
              );
              throw h.name = "Invariant Violation", h;
            }
            m = i[f](a, f, d, c, null, t);
          } catch (g) {
            m = g;
          }
          if (m && !(m instanceof Error) && e(
            (d || "React class") + ": type specification of " + c + " `" + f + "` is invalid; the type checker function must return `null` or an `Error` but returned a " + typeof m + ". You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument)."
          ), m instanceof Error && !(m.message in r)) {
            r[m.message] = !0;
            var b = u ? u() : "";
            e(
              "Failed " + c + " type: " + m.message + (b ?? "")
            );
          }
        }
    }
  }
  return o.resetWarningCache = function() {
    process.env.NODE_ENV !== "production" && (r = {});
  }, zt = o, zt;
}
var Lt, Ar;
function Bo() {
  if (Ar) return Lt;
  Ar = 1;
  var e = dn(), t = Vo(), r = /* @__PURE__ */ nr(), n = /* @__PURE__ */ fn(), o = /* @__PURE__ */ jo(), i = function() {
  };
  process.env.NODE_ENV !== "production" && (i = function(c) {
    var d = "Warning: " + c;
    typeof console < "u" && console.error(d);
    try {
      throw new Error(d);
    } catch {
    }
  });
  function a() {
    return null;
  }
  return Lt = function(c, d) {
    var u = typeof Symbol == "function" && Symbol.iterator, f = "@@iterator";
    function m(S) {
      var O = S && (u && S[u] || S[f]);
      if (typeof O == "function")
        return O;
    }
    var h = "<<anonymous>>", b = {
      array: $("array"),
      bigint: $("bigint"),
      bool: $("boolean"),
      func: $("function"),
      number: $("number"),
      object: $("object"),
      string: $("string"),
      symbol: $("symbol"),
      any: R(),
      arrayOf: M,
      element: w(),
      elementType: x(),
      instanceOf: k,
      node: N(),
      objectOf: I,
      oneOf: X,
      oneOfType: A,
      shape: s,
      exact: _
    };
    function g(S, O) {
      return S === O ? S !== 0 || 1 / S === 1 / O : S !== S && O !== O;
    }
    function l(S, O) {
      this.message = S, this.data = O && typeof O == "object" ? O : {}, this.stack = "";
    }
    l.prototype = Error.prototype;
    function v(S) {
      if (process.env.NODE_ENV !== "production")
        var O = {}, P = 0;
      function V(Y, F, L, H, K, G, ue) {
        if (H = H || h, G = G || L, ue !== r) {
          if (d) {
            var E = new Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use `PropTypes.checkPropTypes()` to call them. Read more at http://fb.me/use-check-prop-types"
            );
            throw E.name = "Invariant Violation", E;
          } else if (process.env.NODE_ENV !== "production" && typeof console < "u") {
            var ge = H + ":" + L;
            !O[ge] && // Avoid spamming the console because they are often not actionable except for lib authors
            P < 3 && (i(
              "You are manually calling a React.PropTypes validation function for the `" + G + "` prop on `" + H + "`. This is deprecated and will throw in the standalone `prop-types` package. You may be seeing this warning due to a third-party PropTypes library. See https://fb.me/react-warning-dont-call-proptypes for details."
            ), O[ge] = !0, P++);
          }
        }
        return F[L] == null ? Y ? F[L] === null ? new l("The " + K + " `" + G + "` is marked as required " + ("in `" + H + "`, but its value is `null`.")) : new l("The " + K + " `" + G + "` is marked as required in " + ("`" + H + "`, but its value is `undefined`.")) : null : S(F, L, H, K, G);
      }
      var z = V.bind(null, !1);
      return z.isRequired = V.bind(null, !0), z;
    }
    function $(S) {
      function O(P, V, z, Y, F, L) {
        var H = P[V], K = U(H);
        if (K !== S) {
          var G = le(H);
          return new l(
            "Invalid " + Y + " `" + F + "` of type " + ("`" + G + "` supplied to `" + z + "`, expected ") + ("`" + S + "`."),
            { expectedType: S }
          );
        }
        return null;
      }
      return v(O);
    }
    function R() {
      return v(a);
    }
    function M(S) {
      function O(P, V, z, Y, F) {
        if (typeof S != "function")
          return new l("Property `" + F + "` of component `" + z + "` has invalid PropType notation inside arrayOf.");
        var L = P[V];
        if (!Array.isArray(L)) {
          var H = U(L);
          return new l("Invalid " + Y + " `" + F + "` of type " + ("`" + H + "` supplied to `" + z + "`, expected an array."));
        }
        for (var K = 0; K < L.length; K++) {
          var G = S(L, K, z, Y, F + "[" + K + "]", r);
          if (G instanceof Error)
            return G;
        }
        return null;
      }
      return v(O);
    }
    function w() {
      function S(O, P, V, z, Y) {
        var F = O[P];
        if (!c(F)) {
          var L = U(F);
          return new l("Invalid " + z + " `" + Y + "` of type " + ("`" + L + "` supplied to `" + V + "`, expected a single ReactElement."));
        }
        return null;
      }
      return v(S);
    }
    function x() {
      function S(O, P, V, z, Y) {
        var F = O[P];
        if (!e.isValidElementType(F)) {
          var L = U(F);
          return new l("Invalid " + z + " `" + Y + "` of type " + ("`" + L + "` supplied to `" + V + "`, expected a single ReactElement type."));
        }
        return null;
      }
      return v(S);
    }
    function k(S) {
      function O(P, V, z, Y, F) {
        if (!(P[V] instanceof S)) {
          var L = S.name || h, H = Ne(P[V]);
          return new l("Invalid " + Y + " `" + F + "` of type " + ("`" + H + "` supplied to `" + z + "`, expected ") + ("instance of `" + L + "`."));
        }
        return null;
      }
      return v(O);
    }
    function X(S) {
      if (!Array.isArray(S))
        return process.env.NODE_ENV !== "production" && (arguments.length > 1 ? i(
          "Invalid arguments supplied to oneOf, expected an array, got " + arguments.length + " arguments. A common mistake is to write oneOf(x, y, z) instead of oneOf([x, y, z])."
        ) : i("Invalid argument supplied to oneOf, expected an array.")), a;
      function O(P, V, z, Y, F) {
        for (var L = P[V], H = 0; H < S.length; H++)
          if (g(L, S[H]))
            return null;
        var K = JSON.stringify(S, function(ue, E) {
          var ge = le(E);
          return ge === "symbol" ? String(E) : E;
        });
        return new l("Invalid " + Y + " `" + F + "` of value `" + String(L) + "` " + ("supplied to `" + z + "`, expected one of " + K + "."));
      }
      return v(O);
    }
    function I(S) {
      function O(P, V, z, Y, F) {
        if (typeof S != "function")
          return new l("Property `" + F + "` of component `" + z + "` has invalid PropType notation inside objectOf.");
        var L = P[V], H = U(L);
        if (H !== "object")
          return new l("Invalid " + Y + " `" + F + "` of type " + ("`" + H + "` supplied to `" + z + "`, expected an object."));
        for (var K in L)
          if (n(L, K)) {
            var G = S(L, K, z, Y, F + "." + K, r);
            if (G instanceof Error)
              return G;
          }
        return null;
      }
      return v(O);
    }
    function A(S) {
      if (!Array.isArray(S))
        return process.env.NODE_ENV !== "production" && i("Invalid argument supplied to oneOfType, expected an instance of array."), a;
      for (var O = 0; O < S.length; O++) {
        var P = S[O];
        if (typeof P != "function")
          return i(
            "Invalid argument supplied to oneOfType. Expected an array of check functions, but received " + pe(P) + " at index " + O + "."
          ), a;
      }
      function V(z, Y, F, L, H) {
        for (var K = [], G = 0; G < S.length; G++) {
          var ue = S[G], E = ue(z, Y, F, L, H, r);
          if (E == null)
            return null;
          E.data && n(E.data, "expectedType") && K.push(E.data.expectedType);
        }
        var ge = K.length > 0 ? ", expected one of type [" + K.join(", ") + "]" : "";
        return new l("Invalid " + L + " `" + H + "` supplied to " + ("`" + F + "`" + ge + "."));
      }
      return v(V);
    }
    function N() {
      function S(O, P, V, z, Y) {
        return T(O[P]) ? null : new l("Invalid " + z + " `" + Y + "` supplied to " + ("`" + V + "`, expected a ReactNode."));
      }
      return v(S);
    }
    function D(S, O, P, V, z) {
      return new l(
        (S || "React class") + ": " + O + " type `" + P + "." + V + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + z + "`."
      );
    }
    function s(S) {
      function O(P, V, z, Y, F) {
        var L = P[V], H = U(L);
        if (H !== "object")
          return new l("Invalid " + Y + " `" + F + "` of type `" + H + "` " + ("supplied to `" + z + "`, expected `object`."));
        for (var K in S) {
          var G = S[K];
          if (typeof G != "function")
            return D(z, Y, F, K, le(G));
          var ue = G(L, K, z, Y, F + "." + K, r);
          if (ue)
            return ue;
        }
        return null;
      }
      return v(O);
    }
    function _(S) {
      function O(P, V, z, Y, F) {
        var L = P[V], H = U(L);
        if (H !== "object")
          return new l("Invalid " + Y + " `" + F + "` of type `" + H + "` " + ("supplied to `" + z + "`, expected `object`."));
        var K = t({}, P[V], S);
        for (var G in K) {
          var ue = S[G];
          if (n(S, G) && typeof ue != "function")
            return D(z, Y, F, G, le(ue));
          if (!ue)
            return new l(
              "Invalid " + Y + " `" + F + "` key `" + G + "` supplied to `" + z + "`.\nBad object: " + JSON.stringify(P[V], null, "  ") + `
Valid keys: ` + JSON.stringify(Object.keys(S), null, "  ")
            );
          var E = ue(L, G, z, Y, F + "." + G, r);
          if (E)
            return E;
        }
        return null;
      }
      return v(O);
    }
    function T(S) {
      switch (typeof S) {
        case "number":
        case "string":
        case "undefined":
          return !0;
        case "boolean":
          return !S;
        case "object":
          if (Array.isArray(S))
            return S.every(T);
          if (S === null || c(S))
            return !0;
          var O = m(S);
          if (O) {
            var P = O.call(S), V;
            if (O !== S.entries) {
              for (; !(V = P.next()).done; )
                if (!T(V.value))
                  return !1;
            } else
              for (; !(V = P.next()).done; ) {
                var z = V.value;
                if (z && !T(z[1]))
                  return !1;
              }
          } else
            return !1;
          return !0;
        default:
          return !1;
      }
    }
    function B(S, O) {
      return S === "symbol" ? !0 : O ? O["@@toStringTag"] === "Symbol" || typeof Symbol == "function" && O instanceof Symbol : !1;
    }
    function U(S) {
      var O = typeof S;
      return Array.isArray(S) ? "array" : S instanceof RegExp ? "object" : B(O, S) ? "symbol" : O;
    }
    function le(S) {
      if (typeof S > "u" || S === null)
        return "" + S;
      var O = U(S);
      if (O === "object") {
        if (S instanceof Date)
          return "date";
        if (S instanceof RegExp)
          return "regexp";
      }
      return O;
    }
    function pe(S) {
      var O = le(S);
      switch (O) {
        case "array":
        case "object":
          return "an " + O;
        case "boolean":
        case "date":
        case "regexp":
          return "a " + O;
        default:
          return O;
      }
    }
    function Ne(S) {
      return !S.constructor || !S.constructor.name ? h : S.constructor.name;
    }
    return b.checkPropTypes = o, b.resetWarningCache = o.resetWarningCache, b.PropTypes = b, b;
  }, Lt;
}
var Ft, Rr;
function zo() {
  if (Rr) return Ft;
  Rr = 1;
  var e = /* @__PURE__ */ nr();
  function t() {
  }
  function r() {
  }
  return r.resetWarningCache = t, Ft = function() {
    function n(a, c, d, u, f, m) {
      if (m !== e) {
        var h = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw h.name = "Invariant Violation", h;
      }
    }
    n.isRequired = n;
    function o() {
      return n;
    }
    var i = {
      array: n,
      bigint: n,
      bool: n,
      func: n,
      number: n,
      object: n,
      string: n,
      symbol: n,
      any: n,
      arrayOf: o,
      element: n,
      elementType: n,
      instanceOf: o,
      node: n,
      objectOf: o,
      oneOf: o,
      oneOfType: o,
      shape: o,
      exact: o,
      checkPropTypes: r,
      resetWarningCache: t
    };
    return i.PropTypes = i, i;
  }, Ft;
}
var Pr;
function Lo() {
  if (Pr) return lt.exports;
  if (Pr = 1, process.env.NODE_ENV !== "production") {
    var e = dn(), t = !0;
    lt.exports = /* @__PURE__ */ Bo()(e.isElement, t);
  } else
    lt.exports = /* @__PURE__ */ zo()();
  return lt.exports;
}
var Fo = /* @__PURE__ */ Lo();
const C = /* @__PURE__ */ Io(Fo);
function pn(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = pn(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function mn() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = pn(e)) && (n && (n += " "), n += t);
  return n;
}
function Wo(e, t, r = void 0) {
  const n = {};
  for (const o in e) {
    const i = e[o];
    let a = "", c = !0;
    for (let d = 0; d < i.length; d += 1) {
      const u = i[d];
      u && (a += (c === !0 ? "" : " ") + t(u), c = !1, r && r[u] && (a += " " + r[u]));
    }
    n[o] = a;
  }
  return n;
}
var dt = { exports: {} }, te = {};
var Mr;
function Uo() {
  if (Mr) return te;
  Mr = 1;
  var e = /* @__PURE__ */ Symbol.for("react.transitional.element"), t = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), n = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), i = /* @__PURE__ */ Symbol.for("react.consumer"), a = /* @__PURE__ */ Symbol.for("react.context"), c = /* @__PURE__ */ Symbol.for("react.forward_ref"), d = /* @__PURE__ */ Symbol.for("react.suspense"), u = /* @__PURE__ */ Symbol.for("react.suspense_list"), f = /* @__PURE__ */ Symbol.for("react.memo"), m = /* @__PURE__ */ Symbol.for("react.lazy"), h = /* @__PURE__ */ Symbol.for("react.view_transition"), b = /* @__PURE__ */ Symbol.for("react.client.reference");
  function g(l) {
    if (typeof l == "object" && l !== null) {
      var v = l.$$typeof;
      switch (v) {
        case e:
          switch (l = l.type, l) {
            case r:
            case o:
            case n:
            case d:
            case u:
            case h:
              return l;
            default:
              switch (l = l && l.$$typeof, l) {
                case a:
                case c:
                case m:
                case f:
                  return l;
                case i:
                  return l;
                default:
                  return v;
              }
          }
        case t:
          return v;
      }
    }
  }
  return te.ContextConsumer = i, te.ContextProvider = a, te.Element = e, te.ForwardRef = c, te.Fragment = r, te.Lazy = m, te.Memo = f, te.Portal = t, te.Profiler = o, te.StrictMode = n, te.Suspense = d, te.SuspenseList = u, te.isContextConsumer = function(l) {
    return g(l) === i;
  }, te.isContextProvider = function(l) {
    return g(l) === a;
  }, te.isElement = function(l) {
    return typeof l == "object" && l !== null && l.$$typeof === e;
  }, te.isForwardRef = function(l) {
    return g(l) === c;
  }, te.isFragment = function(l) {
    return g(l) === r;
  }, te.isLazy = function(l) {
    return g(l) === m;
  }, te.isMemo = function(l) {
    return g(l) === f;
  }, te.isPortal = function(l) {
    return g(l) === t;
  }, te.isProfiler = function(l) {
    return g(l) === o;
  }, te.isStrictMode = function(l) {
    return g(l) === n;
  }, te.isSuspense = function(l) {
    return g(l) === d;
  }, te.isSuspenseList = function(l) {
    return g(l) === u;
  }, te.isValidElementType = function(l) {
    return typeof l == "string" || typeof l == "function" || l === r || l === o || l === n || l === d || l === u || typeof l == "object" && l !== null && (l.$$typeof === m || l.$$typeof === f || l.$$typeof === a || l.$$typeof === i || l.$$typeof === c || l.$$typeof === b || l.getModuleId !== void 0);
  }, te.typeOf = g, te;
}
var re = {};
var Ir;
function Yo() {
  return Ir || (Ir = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(l) {
      if (typeof l == "object" && l !== null) {
        var v = l.$$typeof;
        switch (v) {
          case t:
            switch (l = l.type, l) {
              case n:
              case i:
              case o:
              case u:
              case f:
              case b:
                return l;
              default:
                switch (l = l && l.$$typeof, l) {
                  case c:
                  case d:
                  case h:
                  case m:
                    return l;
                  case a:
                    return l;
                  default:
                    return v;
                }
            }
          case r:
            return v;
        }
      }
    }
    var t = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.portal"), n = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), i = /* @__PURE__ */ Symbol.for("react.profiler"), a = /* @__PURE__ */ Symbol.for("react.consumer"), c = /* @__PURE__ */ Symbol.for("react.context"), d = /* @__PURE__ */ Symbol.for("react.forward_ref"), u = /* @__PURE__ */ Symbol.for("react.suspense"), f = /* @__PURE__ */ Symbol.for("react.suspense_list"), m = /* @__PURE__ */ Symbol.for("react.memo"), h = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.view_transition"), g = /* @__PURE__ */ Symbol.for("react.client.reference");
    re.ContextConsumer = a, re.ContextProvider = c, re.Element = t, re.ForwardRef = d, re.Fragment = n, re.Lazy = h, re.Memo = m, re.Portal = r, re.Profiler = i, re.StrictMode = o, re.Suspense = u, re.SuspenseList = f, re.isContextConsumer = function(l) {
      return e(l) === a;
    }, re.isContextProvider = function(l) {
      return e(l) === c;
    }, re.isElement = function(l) {
      return typeof l == "object" && l !== null && l.$$typeof === t;
    }, re.isForwardRef = function(l) {
      return e(l) === d;
    }, re.isFragment = function(l) {
      return e(l) === n;
    }, re.isLazy = function(l) {
      return e(l) === h;
    }, re.isMemo = function(l) {
      return e(l) === m;
    }, re.isPortal = function(l) {
      return e(l) === r;
    }, re.isProfiler = function(l) {
      return e(l) === i;
    }, re.isStrictMode = function(l) {
      return e(l) === o;
    }, re.isSuspense = function(l) {
      return e(l) === u;
    }, re.isSuspenseList = function(l) {
      return e(l) === f;
    }, re.isValidElementType = function(l) {
      return typeof l == "string" || typeof l == "function" || l === n || l === i || l === o || l === u || l === f || typeof l == "object" && l !== null && (l.$$typeof === h || l.$$typeof === m || l.$$typeof === c || l.$$typeof === a || l.$$typeof === d || l.$$typeof === g || l.getModuleId !== void 0);
    }, re.typeOf = e;
  })()), re;
}
var Nr;
function Ho() {
  return Nr || (Nr = 1, process.env.NODE_ENV === "production" ? dt.exports = /* @__PURE__ */ Uo() : dt.exports = /* @__PURE__ */ Yo()), dt.exports;
}
var ht = /* @__PURE__ */ Ho();
function Oe(e) {
  if (typeof e != "object" || e === null)
    return !1;
  const t = Object.getPrototypeOf(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
}
function hn(e) {
  if (/* @__PURE__ */ j.isValidElement(e) || ht.isValidElementType(e) || !Oe(e))
    return e;
  const t = {};
  return Object.keys(e).forEach((r) => {
    t[r] = hn(e[r]);
  }), t;
}
function be(e, t, r = {
  clone: !0
}) {
  const n = r.clone ? {
    ...e
  } : e;
  return Oe(e) && Oe(t) && Object.keys(t).forEach((o) => {
    /* @__PURE__ */ j.isValidElement(t[o]) || ht.isValidElementType(t[o]) ? n[o] = t[o] : Oe(t[o]) && // Avoid prototype pollution
    Object.prototype.hasOwnProperty.call(e, o) && Oe(e[o]) ? n[o] = be(e[o], t[o], r) : r.clone ? n[o] = Oe(t[o]) ? hn(t[o]) : t[o] : n[o] = t[o];
  }), n;
}
function rt(e, t) {
  return t ? be(e, t, {
    clone: !1
    // No need to clone deep, it's way faster.
  }) : e;
}
const Ie = process.env.NODE_ENV !== "production" ? C.oneOfType([C.number, C.string, C.object, C.array]) : {};
function Dr(e, t) {
  if (!e.containerQueries)
    return t;
  const r = Object.keys(t).filter((n) => n.startsWith("@container")).sort((n, o) => {
    const i = /min-width:\s*([0-9.]+)/;
    return +(n.match(i)?.[1] || 0) - +(o.match(i)?.[1] || 0);
  });
  return r.length ? r.reduce((n, o) => {
    const i = t[o];
    return delete n[o], n[o] = i, n;
  }, {
    ...t
  }) : t;
}
function Go(e, t) {
  return t === "@" || t.startsWith("@") && (e.some((r) => t.startsWith(`@${r}`)) || !!t.match(/^@\d/));
}
function Ko(e, t) {
  const r = t.match(/^@([^/]+)?\/?(.+)?$/);
  if (!r) {
    if (process.env.NODE_ENV !== "production")
      throw (
        /* minify-error */
        new Error(`MUI: The provided shorthand ${`(${t})`} is invalid. The format should be \`@<breakpoint | number>\` or \`@<breakpoint | number>/<container>\`.
For example, \`@sm\` or \`@600\` or \`@40rem/sidebar\`.`)
      );
    return null;
  }
  const [, n, o] = r, i = Number.isNaN(+n) ? n || 0 : +n;
  return e.containerQueries(o).up(i);
}
function qo(e) {
  const t = (i, a) => i.replace("@media", a ? `@container ${a}` : "@container");
  function r(i, a) {
    i.up = (...c) => t(e.breakpoints.up(...c), a), i.down = (...c) => t(e.breakpoints.down(...c), a), i.between = (...c) => t(e.breakpoints.between(...c), a), i.only = (...c) => t(e.breakpoints.only(...c), a), i.not = (...c) => {
      const d = t(e.breakpoints.not(...c), a);
      return d.includes("not all and") ? d.replace("not all and ", "").replace("min-width:", "width<").replace("max-width:", "width>").replace("and", "or") : d;
    };
  }
  const n = {}, o = (i) => (r(n, i), n);
  return r(o), {
    ...e,
    containerQueries: o
  };
}
const St = {
  xs: 0,
  // phone
  sm: 600,
  // tablet
  md: 900,
  // small laptop
  lg: 1200,
  // desktop
  xl: 1536
  // large screen
}, Vr = {
  // Sorted ASC by size. That's important.
  // It can't be configured as it's used statically for propTypes.
  keys: ["xs", "sm", "md", "lg", "xl"],
  up: (e) => `@media (min-width:${St[e]}px)`
}, Qo = {
  containerQueries: (e) => ({
    up: (t) => {
      let r = typeof t == "number" ? t : St[t] || t;
      return typeof r == "number" && (r = `${r}px`), e ? `@container ${e} (min-width:${r})` : `@container (min-width:${r})`;
    }
  })
};
function _e(e, t, r) {
  const n = e.theme || {};
  if (Array.isArray(t)) {
    const i = n.breakpoints || Vr;
    return t.reduce((a, c, d) => (a[i.up(i.keys[d])] = r(t[d]), a), {});
  }
  if (typeof t == "object") {
    const i = n.breakpoints || Vr;
    return Object.keys(t).reduce((a, c) => {
      if (Go(i.keys, c)) {
        const d = Ko(n.containerQueries ? n : Qo, c);
        d && (a[d] = r(t[c], c));
      } else if (Object.keys(i.values || St).includes(c)) {
        const d = i.up(c);
        a[d] = r(t[c], c);
      } else {
        const d = c;
        a[d] = t[d];
      }
      return a;
    }, {});
  }
  return r(t);
}
function Xo(e = {}) {
  return e.keys?.reduce((r, n) => {
    const o = e.up(n);
    return r[o] = {}, r;
  }, {}) || {};
}
function jr(e, t) {
  return e.reduce((r, n) => {
    const o = r[n];
    return (!o || Object.keys(o).length === 0) && delete r[n], r;
  }, t);
}
function vt(e, t, r = !0) {
  if (!t || typeof t != "string")
    return null;
  if (e && e.vars && r) {
    const n = `vars.${t}`.split(".").reduce((o, i) => o && o[i] ? o[i] : null, e);
    if (n != null)
      return n;
  }
  return t.split(".").reduce((n, o) => n && n[o] != null ? n[o] : null, e);
}
function gt(e, t, r, n = r) {
  let o;
  return typeof e == "function" ? o = e(r) : Array.isArray(e) ? o = e[r] || n : o = vt(e, r) || n, t && (o = t(o, n, e)), o;
}
function ce(e) {
  const {
    prop: t,
    cssProperty: r = e.prop,
    themeKey: n,
    transform: o
  } = e, i = (a) => {
    if (a[t] == null)
      return null;
    const c = a[t], d = a.theme, u = vt(d, n) || {};
    return _e(a, c, (m) => {
      let h = gt(u, o, m);
      return m === h && typeof m == "string" && (h = gt(u, o, `${t}${m === "default" ? "" : ze(m)}`, m)), r === !1 ? h : {
        [r]: h
      };
    });
  };
  return i.propTypes = process.env.NODE_ENV !== "production" ? {
    [t]: Ie
  } : {}, i.filterProps = [t], i;
}
function Jo(e) {
  const t = {};
  return (r) => (t[r] === void 0 && (t[r] = e(r)), t[r]);
}
const Zo = {
  m: "margin",
  p: "padding"
}, ei = {
  t: "Top",
  r: "Right",
  b: "Bottom",
  l: "Left",
  x: ["Left", "Right"],
  y: ["Top", "Bottom"]
}, Br = {
  marginX: "mx",
  marginY: "my",
  paddingX: "px",
  paddingY: "py"
}, ti = Jo((e) => {
  if (e.length > 2)
    if (Br[e])
      e = Br[e];
    else
      return [e];
  const [t, r] = e.split(""), n = Zo[t], o = ei[r] || "";
  return Array.isArray(o) ? o.map((i) => n + i) : [n + o];
}), Ct = ["m", "mt", "mr", "mb", "ml", "mx", "my", "margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "marginX", "marginY", "marginInline", "marginInlineStart", "marginInlineEnd", "marginBlock", "marginBlockStart", "marginBlockEnd"], Tt = ["p", "pt", "pr", "pb", "pl", "px", "py", "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "paddingX", "paddingY", "paddingInline", "paddingInlineStart", "paddingInlineEnd", "paddingBlock", "paddingBlockStart", "paddingBlockEnd"], ri = [...Ct, ...Tt];
function it(e, t, r, n) {
  const o = vt(e, t, !0) ?? r;
  return typeof o == "number" || typeof o == "string" ? (i) => typeof i == "string" ? i : (process.env.NODE_ENV !== "production" && typeof i != "number" && console.error(`MUI: Expected ${n} argument to be a number or a string, got ${i}.`), typeof o == "string" ? o.startsWith("var(") && i === 0 ? 0 : o.startsWith("var(") && i === 1 ? o : `calc(${i} * ${o})` : o * i) : Array.isArray(o) ? (i) => {
    if (typeof i == "string")
      return i;
    const a = Math.abs(i);
    process.env.NODE_ENV !== "production" && (Number.isInteger(a) ? a > o.length - 1 && console.error([`MUI: The value provided (${a}) overflows.`, `The supported values are: ${JSON.stringify(o)}.`, `${a} > ${o.length - 1}, you need to add the missing values.`].join(`
`)) : console.error([`MUI: The \`theme.${t}\` array type cannot be combined with non integer values.You should either use an integer value that can be used as index, or define the \`theme.${t}\` as a number.`].join(`
`)));
    const c = o[a];
    return i >= 0 ? c : typeof c == "number" ? -c : typeof c == "string" && c.startsWith("var(") ? `calc(-1 * ${c})` : `-${c}`;
  } : typeof o == "function" ? o : (process.env.NODE_ENV !== "production" && console.error([`MUI: The \`theme.${t}\` value (${o}) is invalid.`, "It should be a number, an array or a function."].join(`
`)), () => {
  });
}
function or(e) {
  return it(e, "spacing", 8, "spacing");
}
function at(e, t) {
  return typeof t == "string" || t == null ? t : e(t);
}
function ni(e, t) {
  return (r) => e.reduce((n, o) => (n[o] = at(t, r), n), {});
}
function oi(e, t, r, n) {
  if (!t.includes(r))
    return null;
  const o = ti(r), i = ni(o, n), a = e[r];
  return _e(e, a, i);
}
function gn(e, t) {
  const r = or(e.theme);
  return Object.keys(e).map((n) => oi(e, t, n, r)).reduce(rt, {});
}
function ie(e) {
  return gn(e, Ct);
}
ie.propTypes = process.env.NODE_ENV !== "production" ? Ct.reduce((e, t) => (e[t] = Ie, e), {}) : {};
ie.filterProps = Ct;
function ae(e) {
  return gn(e, Tt);
}
ae.propTypes = process.env.NODE_ENV !== "production" ? Tt.reduce((e, t) => (e[t] = Ie, e), {}) : {};
ae.filterProps = Tt;
process.env.NODE_ENV !== "production" && ri.reduce((e, t) => (e[t] = Ie, e), {});
function Et(...e) {
  const t = e.reduce((n, o) => (o.filterProps.forEach((i) => {
    n[i] = o;
  }), n), {}), r = (n) => Object.keys(n).reduce((o, i) => t[i] ? rt(o, t[i](n)) : o, {});
  return r.propTypes = process.env.NODE_ENV !== "production" ? e.reduce((n, o) => Object.assign(n, o.propTypes), {}) : {}, r.filterProps = e.reduce((n, o) => n.concat(o.filterProps), []), r;
}
function Ce(e) {
  return typeof e != "number" ? e : `${e}px solid`;
}
function Te(e, t) {
  return ce({
    prop: e,
    themeKey: "borders",
    transform: t
  });
}
const ii = Te("border", Ce), ai = Te("borderTop", Ce), si = Te("borderRight", Ce), ci = Te("borderBottom", Ce), li = Te("borderLeft", Ce), ui = Te("borderColor"), di = Te("borderTopColor"), fi = Te("borderRightColor"), pi = Te("borderBottomColor"), mi = Te("borderLeftColor"), hi = Te("outline", Ce), gi = Te("outlineColor"), wt = (e) => {
  if (e.borderRadius !== void 0 && e.borderRadius !== null) {
    const t = it(e.theme, "shape.borderRadius", 4, "borderRadius"), r = (n) => ({
      borderRadius: at(t, n)
    });
    return _e(e, e.borderRadius, r);
  }
  return null;
};
wt.propTypes = process.env.NODE_ENV !== "production" ? {
  borderRadius: Ie
} : {};
wt.filterProps = ["borderRadius"];
Et(ii, ai, si, ci, li, ui, di, fi, pi, mi, wt, hi, gi);
const $t = (e) => {
  if (e.gap !== void 0 && e.gap !== null) {
    const t = it(e.theme, "spacing", 8, "gap"), r = (n) => ({
      gap: at(t, n)
    });
    return _e(e, e.gap, r);
  }
  return null;
};
$t.propTypes = process.env.NODE_ENV !== "production" ? {
  gap: Ie
} : {};
$t.filterProps = ["gap"];
const kt = (e) => {
  if (e.columnGap !== void 0 && e.columnGap !== null) {
    const t = it(e.theme, "spacing", 8, "columnGap"), r = (n) => ({
      columnGap: at(t, n)
    });
    return _e(e, e.columnGap, r);
  }
  return null;
};
kt.propTypes = process.env.NODE_ENV !== "production" ? {
  columnGap: Ie
} : {};
kt.filterProps = ["columnGap"];
const Ot = (e) => {
  if (e.rowGap !== void 0 && e.rowGap !== null) {
    const t = it(e.theme, "spacing", 8, "rowGap"), r = (n) => ({
      rowGap: at(t, n)
    });
    return _e(e, e.rowGap, r);
  }
  return null;
};
Ot.propTypes = process.env.NODE_ENV !== "production" ? {
  rowGap: Ie
} : {};
Ot.filterProps = ["rowGap"];
const yi = ce({
  prop: "gridColumn"
}), bi = ce({
  prop: "gridRow"
}), xi = ce({
  prop: "gridAutoFlow"
}), Si = ce({
  prop: "gridAutoColumns"
}), vi = ce({
  prop: "gridAutoRows"
}), Ci = ce({
  prop: "gridTemplateColumns"
}), Ti = ce({
  prop: "gridTemplateRows"
}), Ei = ce({
  prop: "gridTemplateAreas"
}), wi = ce({
  prop: "gridArea"
});
Et($t, kt, Ot, yi, bi, xi, Si, vi, Ci, Ti, Ei, wi);
function Ke(e, t) {
  return t === "grey" ? t : e;
}
const $i = ce({
  prop: "color",
  themeKey: "palette",
  transform: Ke
}), ki = ce({
  prop: "bgcolor",
  cssProperty: "backgroundColor",
  themeKey: "palette",
  transform: Ke
}), Oi = ce({
  prop: "backgroundColor",
  themeKey: "palette",
  transform: Ke
});
Et($i, ki, Oi);
function ye(e) {
  return e <= 1 && e !== 0 ? `${e * 100}%` : e;
}
const _i = ce({
  prop: "width",
  transform: ye
}), ir = (e) => {
  if (e.maxWidth !== void 0 && e.maxWidth !== null) {
    const t = (r) => {
      const n = e.theme?.breakpoints?.values?.[r] || St[r];
      return n ? e.theme?.breakpoints?.unit !== "px" ? {
        maxWidth: `${n}${e.theme.breakpoints.unit}`
      } : {
        maxWidth: n
      } : {
        maxWidth: ye(r)
      };
    };
    return _e(e, e.maxWidth, t);
  }
  return null;
};
ir.filterProps = ["maxWidth"];
const Ai = ce({
  prop: "minWidth",
  transform: ye
}), Ri = ce({
  prop: "height",
  transform: ye
}), Pi = ce({
  prop: "maxHeight",
  transform: ye
}), Mi = ce({
  prop: "minHeight",
  transform: ye
});
ce({
  prop: "size",
  cssProperty: "width",
  transform: ye
});
ce({
  prop: "size",
  cssProperty: "height",
  transform: ye
});
const Ii = ce({
  prop: "boxSizing"
});
Et(_i, ir, Ai, Ri, Pi, Mi, Ii);
const _t = {
  // borders
  border: {
    themeKey: "borders",
    transform: Ce
  },
  borderTop: {
    themeKey: "borders",
    transform: Ce
  },
  borderRight: {
    themeKey: "borders",
    transform: Ce
  },
  borderBottom: {
    themeKey: "borders",
    transform: Ce
  },
  borderLeft: {
    themeKey: "borders",
    transform: Ce
  },
  borderColor: {
    themeKey: "palette"
  },
  borderTopColor: {
    themeKey: "palette"
  },
  borderRightColor: {
    themeKey: "palette"
  },
  borderBottomColor: {
    themeKey: "palette"
  },
  borderLeftColor: {
    themeKey: "palette"
  },
  outline: {
    themeKey: "borders",
    transform: Ce
  },
  outlineColor: {
    themeKey: "palette"
  },
  borderRadius: {
    themeKey: "shape.borderRadius",
    style: wt
  },
  // palette
  color: {
    themeKey: "palette",
    transform: Ke
  },
  bgcolor: {
    themeKey: "palette",
    cssProperty: "backgroundColor",
    transform: Ke
  },
  backgroundColor: {
    themeKey: "palette",
    transform: Ke
  },
  // spacing
  p: {
    style: ae
  },
  pt: {
    style: ae
  },
  pr: {
    style: ae
  },
  pb: {
    style: ae
  },
  pl: {
    style: ae
  },
  px: {
    style: ae
  },
  py: {
    style: ae
  },
  padding: {
    style: ae
  },
  paddingTop: {
    style: ae
  },
  paddingRight: {
    style: ae
  },
  paddingBottom: {
    style: ae
  },
  paddingLeft: {
    style: ae
  },
  paddingX: {
    style: ae
  },
  paddingY: {
    style: ae
  },
  paddingInline: {
    style: ae
  },
  paddingInlineStart: {
    style: ae
  },
  paddingInlineEnd: {
    style: ae
  },
  paddingBlock: {
    style: ae
  },
  paddingBlockStart: {
    style: ae
  },
  paddingBlockEnd: {
    style: ae
  },
  m: {
    style: ie
  },
  mt: {
    style: ie
  },
  mr: {
    style: ie
  },
  mb: {
    style: ie
  },
  ml: {
    style: ie
  },
  mx: {
    style: ie
  },
  my: {
    style: ie
  },
  margin: {
    style: ie
  },
  marginTop: {
    style: ie
  },
  marginRight: {
    style: ie
  },
  marginBottom: {
    style: ie
  },
  marginLeft: {
    style: ie
  },
  marginX: {
    style: ie
  },
  marginY: {
    style: ie
  },
  marginInline: {
    style: ie
  },
  marginInlineStart: {
    style: ie
  },
  marginInlineEnd: {
    style: ie
  },
  marginBlock: {
    style: ie
  },
  marginBlockStart: {
    style: ie
  },
  marginBlockEnd: {
    style: ie
  },
  // display
  displayPrint: {
    cssProperty: !1,
    transform: (e) => ({
      "@media print": {
        display: e
      }
    })
  },
  display: {},
  overflow: {},
  textOverflow: {},
  visibility: {},
  whiteSpace: {},
  // flexbox
  flexBasis: {},
  flexDirection: {},
  flexWrap: {},
  justifyContent: {},
  alignItems: {},
  alignContent: {},
  order: {},
  flex: {},
  flexGrow: {},
  flexShrink: {},
  alignSelf: {},
  justifyItems: {},
  justifySelf: {},
  // grid
  gap: {
    style: $t
  },
  rowGap: {
    style: Ot
  },
  columnGap: {
    style: kt
  },
  gridColumn: {},
  gridRow: {},
  gridAutoFlow: {},
  gridAutoColumns: {},
  gridAutoRows: {},
  gridTemplateColumns: {},
  gridTemplateRows: {},
  gridTemplateAreas: {},
  gridArea: {},
  // positions
  position: {},
  zIndex: {
    themeKey: "zIndex"
  },
  top: {},
  right: {},
  bottom: {},
  left: {},
  // shadows
  boxShadow: {
    themeKey: "shadows"
  },
  // sizing
  width: {
    transform: ye
  },
  maxWidth: {
    style: ir
  },
  minWidth: {
    transform: ye
  },
  height: {
    transform: ye
  },
  maxHeight: {
    transform: ye
  },
  minHeight: {
    transform: ye
  },
  boxSizing: {},
  // typography
  font: {
    themeKey: "font"
  },
  fontFamily: {
    themeKey: "typography"
  },
  fontSize: {
    themeKey: "typography"
  },
  fontStyle: {
    themeKey: "typography"
  },
  fontWeight: {
    themeKey: "typography"
  },
  letterSpacing: {},
  textTransform: {},
  lineHeight: {},
  textAlign: {},
  typography: {
    cssProperty: !1,
    themeKey: "typography"
  }
};
function Ni(...e) {
  const t = e.reduce((n, o) => n.concat(Object.keys(o)), []), r = new Set(t);
  return e.every((n) => r.size === Object.keys(n).length);
}
function Di(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Vi() {
  function e(r, n, o, i) {
    const a = {
      [r]: n,
      theme: o
    }, c = i[r];
    if (!c)
      return {
        [r]: n
      };
    const {
      cssProperty: d = r,
      themeKey: u,
      transform: f,
      style: m
    } = c;
    if (n == null)
      return null;
    if (u === "typography" && n === "inherit")
      return {
        [r]: n
      };
    const h = vt(o, u) || {};
    return m ? m(a) : _e(a, n, (g) => {
      let l = gt(h, f, g);
      return g === l && typeof g == "string" && (l = gt(h, f, `${r}${g === "default" ? "" : ze(g)}`, g)), d === !1 ? l : {
        [d]: l
      };
    });
  }
  function t(r) {
    const {
      sx: n,
      theme: o = {},
      nested: i
    } = r || {};
    if (!n)
      return null;
    const a = o.unstable_sxConfig ?? _t;
    function c(d) {
      let u = d;
      if (typeof d == "function")
        u = d(o);
      else if (typeof d != "object")
        return d;
      if (!u)
        return null;
      const f = Xo(o.breakpoints), m = Object.keys(f);
      let h = f;
      return Object.keys(u).forEach((b) => {
        const g = Di(u[b], o);
        if (g != null)
          if (typeof g == "object")
            if (a[b])
              h = rt(h, e(b, g, o, a));
            else {
              const l = _e({
                theme: o
              }, g, (v) => ({
                [b]: v
              }));
              Ni(l, g) ? h[b] = t({
                sx: g,
                theme: o,
                nested: !0
              }) : h = rt(h, l);
            }
          else
            h = rt(h, e(b, g, o, a));
      }), !i && o.modularCssLayers ? {
        "@layer sx": Dr(o, jr(m, h))
      } : Dr(o, jr(m, h));
    }
    return Array.isArray(n) ? n.map(c) : c(n);
  }
  return t;
}
const Le = Vi();
Le.filterProps = ["sx"];
function ji(e) {
  for (var t = 0, r, n = 0, o = e.length; o >= 4; ++n, o -= 4)
    r = e.charCodeAt(n) & 255 | (e.charCodeAt(++n) & 255) << 8 | (e.charCodeAt(++n) & 255) << 16 | (e.charCodeAt(++n) & 255) << 24, r = /* Math.imul(k, m): */
    (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16), r ^= /* k >>> r: */
    r >>> 24, t = /* Math.imul(k, m): */
    (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
  switch (o) {
    case 3:
      t ^= (e.charCodeAt(n + 2) & 255) << 16;
    case 2:
      t ^= (e.charCodeAt(n + 1) & 255) << 8;
    case 1:
      t ^= e.charCodeAt(n) & 255, t = /* Math.imul(h, m): */
      (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
  }
  return t ^= t >>> 13, t = /* Math.imul(h, m): */
  (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16), ((t ^ t >>> 15) >>> 0).toString(36);
}
var Bi = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  scale: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
};
function zi(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return function(r) {
    return t[r] === void 0 && (t[r] = e(r)), t[r];
  };
}
var Li = /[A-Z]|^ms/g, Fi = /_EMO_([^_]+?)_([^]*?)_EMO_/g, yn = function(t) {
  return t.charCodeAt(1) === 45;
}, zr = function(t) {
  return t != null && typeof t != "boolean";
}, Wt = /* @__PURE__ */ zi(function(e) {
  return yn(e) ? e : e.replace(Li, "-$&").toLowerCase();
}), Lr = function(t, r) {
  switch (t) {
    case "animation":
    case "animationName":
      if (typeof r == "string")
        return r.replace(Fi, function(n, o, i) {
          return Ae = {
            name: o,
            styles: i,
            next: Ae
          }, o;
        });
  }
  return Bi[t] !== 1 && !yn(t) && typeof r == "number" && r !== 0 ? r + "px" : r;
};
function yt(e, t, r) {
  if (r == null)
    return "";
  var n = r;
  if (n.__emotion_styles !== void 0)
    return n;
  switch (typeof r) {
    case "boolean":
      return "";
    case "object": {
      var o = r;
      if (o.anim === 1)
        return Ae = {
          name: o.name,
          styles: o.styles,
          next: Ae
        }, o.name;
      var i = r;
      if (i.styles !== void 0) {
        var a = i.next;
        if (a !== void 0)
          for (; a !== void 0; )
            Ae = {
              name: a.name,
              styles: a.styles,
              next: Ae
            }, a = a.next;
        var c = i.styles + ";";
        return c;
      }
      return Wi(e, t, r);
    }
  }
  var d = r;
  return d;
}
function Wi(e, t, r) {
  var n = "";
  if (Array.isArray(r))
    for (var o = 0; o < r.length; o++)
      n += yt(e, t, r[o]) + ";";
  else
    for (var i in r) {
      var a = r[i];
      if (typeof a != "object") {
        var c = a;
        zr(c) && (n += Wt(i) + ":" + Lr(i, c) + ";");
      } else if (Array.isArray(a) && typeof a[0] == "string" && t == null)
        for (var d = 0; d < a.length; d++)
          zr(a[d]) && (n += Wt(i) + ":" + Lr(i, a[d]) + ";");
      else {
        var u = yt(e, t, a);
        switch (i) {
          case "animation":
          case "animationName": {
            n += Wt(i) + ":" + u + ";";
            break;
          }
          default:
            n += i + "{" + u + "}";
        }
      }
    }
  return n;
}
var Fr = /label:\s*([^\s;{]+)\s*(;|$)/g, Ae;
function Ui(e, t, r) {
  if (e.length === 1 && typeof e[0] == "object" && e[0] !== null && e[0].styles !== void 0)
    return e[0];
  var n = !0, o = "";
  Ae = void 0;
  var i = e[0];
  if (i == null || i.raw === void 0)
    n = !1, o += yt(r, t, i);
  else {
    var a = i;
    o += a[0];
  }
  for (var c = 1; c < e.length; c++)
    if (o += yt(r, t, e[c]), n) {
      var d = i;
      o += d[c];
    }
  Fr.lastIndex = 0;
  for (var u = "", f; (f = Fr.exec(o)) !== null; )
    u += "-" + f[1];
  var m = ji(o) + u;
  return {
    name: m,
    styles: o,
    next: Ae
  };
}
function Yi(e) {
  return e == null || Object.keys(e).length === 0;
}
function ar(e) {
  const {
    styles: t,
    defaultTheme: r = {}
  } = e;
  return /* @__PURE__ */ y(Ro, {
    styles: typeof t == "function" ? (o) => t(Yi(o) ? r : o) : t
  });
}
process.env.NODE_ENV !== "production" && (ar.propTypes = {
  defaultTheme: C.object,
  styles: C.oneOfType([C.array, C.string, C.object, C.func])
});
function Hi(e, t) {
  const r = Ao(e, t);
  return process.env.NODE_ENV !== "production" ? (...n) => {
    const o = typeof e == "string" ? `"${e}"` : "component";
    return n.length === 0 ? console.error([`MUI: Seems like you called \`styled(${o})()\` without a \`style\` argument.`, 'You must provide a `styles` argument: `styled("div")(styleYouForgotToPass)`.'].join(`
`)) : n.some((i) => i === void 0) && console.error(`MUI: the styled(${o})(...args) API requires all its args to be defined.`), r(...n);
  } : r;
}
function Gi(e, t) {
  Array.isArray(e.__emotion_styles) && (e.__emotion_styles = t(e.__emotion_styles));
}
const Wr = [];
function Re(e) {
  return Wr[0] = e, Ui(Wr);
}
const Ki = (e) => {
  const t = Object.keys(e).map((r) => ({
    key: r,
    val: e[r]
  })) || [];
  return t.sort((r, n) => r.val - n.val), t.reduce((r, n) => ({
    ...r,
    [n.key]: n.val
  }), {});
};
function qi(e) {
  const {
    // The breakpoint **start** at this value.
    // For instance with the first breakpoint xs: [xs, sm).
    values: t = {
      xs: 0,
      // phone
      sm: 600,
      // tablet
      md: 900,
      // small laptop
      lg: 1200,
      // desktop
      xl: 1536
      // large screen
    },
    unit: r = "px",
    step: n = 5,
    ...o
  } = e, i = Ki(t), a = Object.keys(i);
  function c(h) {
    return `@media (min-width:${typeof t[h] == "number" ? t[h] : h}${r})`;
  }
  function d(h) {
    return `@media (max-width:${(typeof t[h] == "number" ? t[h] : h) - n / 100}${r})`;
  }
  function u(h, b) {
    const g = a.indexOf(b);
    return `@media (min-width:${typeof t[h] == "number" ? t[h] : h}${r}) and (max-width:${(g !== -1 && typeof t[a[g]] == "number" ? t[a[g]] : b) - n / 100}${r})`;
  }
  function f(h) {
    return a.indexOf(h) + 1 < a.length ? u(h, a[a.indexOf(h) + 1]) : c(h);
  }
  function m(h) {
    const b = a.indexOf(h);
    return b === 0 ? c(a[1]) : b === a.length - 1 ? d(a[b]) : u(h, a[a.indexOf(h) + 1]).replace("@media", "@media not all and");
  }
  return {
    keys: a,
    values: i,
    up: c,
    down: d,
    between: u,
    only: f,
    not: m,
    unit: r,
    ...o
  };
}
const Qi = {
  borderRadius: 4
};
function bn(e = 8, t = or({
  spacing: e
})) {
  if (e.mui)
    return e;
  const r = (...n) => (process.env.NODE_ENV !== "production" && (n.length <= 4 || console.error(`MUI: Too many arguments provided, expected between 0 and 4, got ${n.length}`)), (n.length === 0 ? [1] : n).map((i) => {
    const a = t(i);
    return typeof a == "number" ? `${a}px` : a;
  }).join(" "));
  return r.mui = !0, r;
}
function Xi(e, t) {
  const r = this;
  if (r.vars) {
    if (!r.colorSchemes?.[e] || typeof r.getColorSchemeSelector != "function")
      return {};
    let n = r.getColorSchemeSelector(e);
    return n === "&" ? t : ((n.includes("data-") || n.includes(".")) && (n = `*:where(${n.replace(/\s*&$/, "")}) &`), {
      [n]: t
    });
  }
  return r.palette.mode === e ? t : {};
}
function sr(e = {}, ...t) {
  const {
    breakpoints: r = {},
    palette: n = {},
    spacing: o,
    shape: i = {},
    ...a
  } = e, c = qi(r), d = bn(o);
  let u = be({
    breakpoints: c,
    direction: "ltr",
    components: {},
    // Inject component definitions.
    palette: {
      mode: "light",
      ...n
    },
    spacing: d,
    shape: {
      ...Qi,
      ...i
    }
  }, a);
  return u = qo(u), u.applyStyles = Xi, u = t.reduce((f, m) => be(f, m), u), u.unstable_sxConfig = {
    ..._t,
    ...a?.unstable_sxConfig
  }, u.unstable_sx = function(m) {
    return Le({
      sx: m,
      theme: this
    });
  }, u;
}
function Ji(e) {
  return Object.keys(e).length === 0;
}
function cr(e = null) {
  const t = j.useContext(un);
  return !t || Ji(t) ? e : t;
}
const Zi = sr();
function xn(e = Zi) {
  return cr(e);
}
function Ut(e) {
  const t = Re(e);
  return e !== t && t.styles ? (t.styles.match(/^@layer\s+[^{]*$/) || (t.styles = `@layer global{${t.styles}}`), t) : e;
}
function Sn({
  styles: e,
  themeId: t,
  defaultTheme: r = {}
}) {
  const n = xn(r), o = t && n[t] || n;
  let i = typeof e == "function" ? e(o) : e;
  return o.modularCssLayers && (Array.isArray(i) ? i = i.map((a) => Ut(typeof a == "function" ? a(o) : a)) : i = Ut(i)), /* @__PURE__ */ y(ar, {
    styles: i
  });
}
process.env.NODE_ENV !== "production" && (Sn.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │ To update them, edit the TypeScript types and run `pnpm proptypes`. │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * @ignore
   */
  defaultTheme: C.object,
  /**
   * @ignore
   */
  styles: C.oneOfType([C.array, C.func, C.number, C.object, C.string, C.bool]),
  /**
   * @ignore
   */
  themeId: C.string
});
const ea = {
  active: "active",
  checked: "checked",
  completed: "completed",
  disabled: "disabled",
  error: "error",
  expanded: "expanded",
  focused: "focused",
  focusVisible: "focusVisible",
  open: "open",
  readOnly: "readOnly",
  required: "required",
  selected: "selected"
};
function lr(e, t, r = "Mui") {
  const n = ea[t];
  return n ? `${r}-${n}` : `${Mo.generate(e)}-${t}`;
}
function ta(e, t, r = "Mui") {
  const n = {};
  return t.forEach((o) => {
    n[o] = lr(e, o, r);
  }), n;
}
function vn(e, t = "") {
  return e.displayName || e.name || t;
}
function Ur(e, t, r) {
  const n = vn(t);
  return e.displayName || (n !== "" ? `${r}(${n})` : r);
}
function ra(e) {
  if (e != null) {
    if (typeof e == "string")
      return e;
    if (typeof e == "function")
      return vn(e, "Component");
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ht.ForwardRef:
          return Ur(e, e.render, "ForwardRef");
        case ht.Memo:
          return Ur(e, e.type, "memo");
        default:
          return;
      }
  }
}
function Cn(e) {
  const {
    variants: t,
    ...r
  } = e, n = {
    variants: t,
    style: Re(r),
    isProcessed: !0
  };
  return n.style === r || t && t.forEach((o) => {
    typeof o.style != "function" && (o.style = Re(o.style));
  }), n;
}
const na = sr();
function Yt(e) {
  return e !== "ownerState" && e !== "theme" && e !== "sx" && e !== "as";
}
function je(e, t) {
  return t && e && typeof e == "object" && e.styles && !e.styles.startsWith("@layer") && (e.styles = `@layer ${t}{${String(e.styles)}}`), e;
}
function oa(e) {
  return e ? (t, r) => r[e] : null;
}
function ia(e, t, r) {
  e.theme = la(e.theme) ? r : e.theme[t] || e.theme;
}
function mt(e, t, r) {
  const n = typeof t == "function" ? t(e) : t;
  if (Array.isArray(n))
    return n.flatMap((o) => mt(e, o, r));
  if (Array.isArray(n?.variants)) {
    let o;
    if (n.isProcessed)
      o = r ? je(n.style, r) : n.style;
    else {
      const {
        variants: i,
        ...a
      } = n;
      o = r ? je(Re(a), r) : a;
    }
    return Tn(e, n.variants, [o], r);
  }
  return n?.isProcessed ? r ? je(Re(n.style), r) : n.style : r ? je(Re(n), r) : n;
}
function Tn(e, t, r = [], n = void 0) {
  let o;
  e: for (let i = 0; i < t.length; i += 1) {
    const a = t[i];
    if (typeof a.props == "function") {
      if (o ??= {
        ...e,
        ...e.ownerState,
        ownerState: e.ownerState
      }, !a.props(o))
        continue;
    } else
      for (const c in a.props)
        if (e[c] !== a.props[c] && e.ownerState?.[c] !== a.props[c])
          continue e;
    typeof a.style == "function" ? (o ??= {
      ...e,
      ...e.ownerState,
      ownerState: e.ownerState
    }, r.push(n ? je(Re(a.style(o)), n) : a.style(o))) : r.push(n ? je(Re(a.style), n) : a.style);
  }
  return r;
}
function aa(e = {}) {
  const {
    themeId: t,
    defaultTheme: r = na,
    rootShouldForwardProp: n = Yt,
    slotShouldForwardProp: o = Yt
  } = e;
  function i(c) {
    ia(c, t, r);
  }
  return (c, d = {}) => {
    Gi(c, (k) => k.filter((X) => X !== Le));
    const {
      name: u,
      slot: f,
      skipVariantsResolver: m,
      skipSx: h,
      // TODO v6: remove `lowercaseFirstLetter()` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      overridesResolver: b = oa(En(f)),
      ...g
    } = d, l = u && u.startsWith("Mui") || f ? "components" : "custom", v = m !== void 0 ? m : (
      // TODO v6: remove `Root` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      f && f !== "Root" && f !== "root" || !1
    ), $ = h || !1;
    let R = Yt;
    f === "Root" || f === "root" ? R = n : f ? R = o : ua(c) && (R = void 0);
    const M = Hi(c, {
      shouldForwardProp: R,
      label: ca(u, f),
      ...g
    }), w = (k) => {
      if (k.__emotion_real === k)
        return k;
      if (typeof k == "function")
        return function(I) {
          return mt(I, k, I.theme.modularCssLayers ? l : void 0);
        };
      if (Oe(k)) {
        const X = Cn(k);
        return function(A) {
          return X.variants ? mt(A, X, A.theme.modularCssLayers ? l : void 0) : A.theme.modularCssLayers ? je(X.style, l) : X.style;
        };
      }
      return k;
    }, x = (...k) => {
      const X = [], I = k.map(w), A = [];
      if (X.push(i), u && b && A.push(function(_) {
        const B = _.theme.components?.[u]?.styleOverrides;
        if (!B)
          return null;
        const U = {};
        for (const le in B)
          U[le] = mt(_, B[le], _.theme.modularCssLayers ? "theme" : void 0);
        return b(_, U);
      }), u && !v && A.push(function(_) {
        const B = _.theme?.components?.[u]?.variants;
        return B ? Tn(_, B, [], _.theme.modularCssLayers ? "theme" : void 0) : null;
      }), $ || A.push(Le), Array.isArray(I[0])) {
        const s = I.shift(), _ = new Array(X.length).fill(""), T = new Array(A.length).fill("");
        let B;
        B = [..._, ...s, ...T], B.raw = [..._, ...s.raw, ...T], X.unshift(B);
      }
      const N = [...X, ...I, ...A], D = M(...N);
      return c.muiName && (D.muiName = c.muiName), process.env.NODE_ENV !== "production" && (D.displayName = sa(u, f, c)), D;
    };
    return M.withConfig && (x.withConfig = M.withConfig), x;
  };
}
function sa(e, t, r) {
  return e ? `${e}${ze(t || "")}` : `Styled(${ra(r)})`;
}
function ca(e, t) {
  let r;
  return process.env.NODE_ENV !== "production" && e && (r = `${e}-${En(t || "Root")}`), r;
}
function la(e) {
  for (const t in e)
    return !1;
  return !0;
}
function ua(e) {
  return typeof e == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  e.charCodeAt(0) > 96;
}
function En(e) {
  return e && e.charAt(0).toLowerCase() + e.slice(1);
}
function Jt(e, t, r = !1) {
  const n = {
    ...t
  };
  for (const o in e)
    if (Object.prototype.hasOwnProperty.call(e, o)) {
      const i = o;
      if (i === "components" || i === "slots")
        n[i] = {
          ...e[i],
          ...n[i]
        };
      else if (i === "componentsProps" || i === "slotProps") {
        const a = e[i], c = t[i];
        if (!c)
          n[i] = a || {};
        else if (!a)
          n[i] = c;
        else {
          n[i] = {
            ...c
          };
          for (const d in a)
            if (Object.prototype.hasOwnProperty.call(a, d)) {
              const u = d;
              n[i][u] = Jt(a[u], c[u], r);
            }
        }
      } else i === "className" && r && t.className ? n.className = mn(e?.className, t?.className) : i === "style" && r && t.style ? n.style = {
        ...e?.style,
        ...t?.style
      } : n[i] === void 0 && (n[i] = e[i]);
    }
  return n;
}
const wn = typeof window < "u" ? j.useLayoutEffect : j.useEffect;
function da(e, t = Number.MIN_SAFE_INTEGER, r = Number.MAX_SAFE_INTEGER) {
  return Math.max(t, Math.min(e, r));
}
function ur(e, t = 0, r = 1) {
  return process.env.NODE_ENV !== "production" && (e < t || e > r) && console.error(`MUI: The value provided ${e} is out of range [${t}, ${r}].`), da(e, t, r);
}
function fa(e) {
  e = e.slice(1);
  const t = new RegExp(`.{1,${e.length >= 6 ? 2 : 1}}`, "g");
  let r = e.match(t);
  return r && r[0].length === 1 && (r = r.map((n) => n + n)), process.env.NODE_ENV !== "production" && e.length !== e.trim().length && console.error(`MUI: The color: "${e}" is invalid. Make sure the color input doesn't contain leading/trailing space.`), r ? `rgb${r.length === 4 ? "a" : ""}(${r.map((n, o) => o < 3 ? parseInt(n, 16) : Math.round(parseInt(n, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
}
function Me(e) {
  if (e.type)
    return e;
  if (e.charAt(0) === "#")
    return Me(fa(e));
  const t = e.indexOf("("), r = e.substring(0, t);
  if (!["rgb", "rgba", "hsl", "hsla", "color"].includes(r))
    throw new Error(process.env.NODE_ENV !== "production" ? `MUI: Unsupported \`${e}\` color.
The following formats are supported: #nnn, #nnnnnn, rgb(), rgba(), hsl(), hsla(), color().` : Be(9, e));
  let n = e.substring(t + 1, e.length - 1), o;
  if (r === "color") {
    if (n = n.split(" "), o = n.shift(), n.length === 4 && n[3].charAt(0) === "/" && (n[3] = n[3].slice(1)), !["srgb", "display-p3", "a98-rgb", "prophoto-rgb", "rec-2020"].includes(o))
      throw new Error(process.env.NODE_ENV !== "production" ? `MUI: unsupported \`${o}\` color space.
The following color spaces are supported: srgb, display-p3, a98-rgb, prophoto-rgb, rec-2020.` : Be(10, o));
  } else
    n = n.split(",");
  return n = n.map((i) => parseFloat(i)), {
    type: r,
    values: n,
    colorSpace: o
  };
}
const pa = (e) => {
  const t = Me(e);
  return t.values.slice(0, 3).map((r, n) => t.type.includes("hsl") && n !== 0 ? `${r}%` : r).join(" ");
}, Ze = (e, t) => {
  try {
    return pa(e);
  } catch {
    return t && process.env.NODE_ENV !== "production" && console.warn(t), e;
  }
};
function At(e) {
  const {
    type: t,
    colorSpace: r
  } = e;
  let {
    values: n
  } = e;
  return t.includes("rgb") ? n = n.map((o, i) => i < 3 ? parseInt(o, 10) : o) : t.includes("hsl") && (n[1] = `${n[1]}%`, n[2] = `${n[2]}%`), t.includes("color") ? n = `${r} ${n.join(" ")}` : n = `${n.join(", ")}`, `${t}(${n})`;
}
function $n(e) {
  e = Me(e);
  const {
    values: t
  } = e, r = t[0], n = t[1] / 100, o = t[2] / 100, i = n * Math.min(o, 1 - o), a = (u, f = (u + r / 30) % 12) => o - i * Math.max(Math.min(f - 3, 9 - f, 1), -1);
  let c = "rgb";
  const d = [Math.round(a(0) * 255), Math.round(a(8) * 255), Math.round(a(4) * 255)];
  return e.type === "hsla" && (c += "a", d.push(t[3])), At({
    type: c,
    values: d
  });
}
function Zt(e) {
  e = Me(e);
  let t = e.type === "hsl" || e.type === "hsla" ? Me($n(e)).values : e.values;
  return t = t.map((r) => (e.type !== "color" && (r /= 255), r <= 0.03928 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4)), Number((0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2]).toFixed(3));
}
function Yr(e, t) {
  const r = Zt(e), n = Zt(t);
  return (Math.max(r, n) + 0.05) / (Math.min(r, n) + 0.05);
}
function kn(e, t) {
  return e = Me(e), t = ur(t), (e.type === "rgb" || e.type === "hsl") && (e.type += "a"), e.type === "color" ? e.values[3] = `/${t}` : e.values[3] = t, At(e);
}
function Ve(e, t, r) {
  try {
    return kn(e, t);
  } catch {
    return r && process.env.NODE_ENV !== "production" && console.warn(r), e;
  }
}
function Rt(e, t) {
  if (e = Me(e), t = ur(t), e.type.includes("hsl"))
    e.values[2] *= 1 - t;
  else if (e.type.includes("rgb") || e.type.includes("color"))
    for (let r = 0; r < 3; r += 1)
      e.values[r] *= 1 - t;
  return At(e);
}
function J(e, t, r) {
  try {
    return Rt(e, t);
  } catch {
    return r && process.env.NODE_ENV !== "production" && console.warn(r), e;
  }
}
function Pt(e, t) {
  if (e = Me(e), t = ur(t), e.type.includes("hsl"))
    e.values[2] += (100 - e.values[2]) * t;
  else if (e.type.includes("rgb"))
    for (let r = 0; r < 3; r += 1)
      e.values[r] += (255 - e.values[r]) * t;
  else if (e.type.includes("color"))
    for (let r = 0; r < 3; r += 1)
      e.values[r] += (1 - e.values[r]) * t;
  return At(e);
}
function Z(e, t, r) {
  try {
    return Pt(e, t);
  } catch {
    return r && process.env.NODE_ENV !== "production" && console.warn(r), e;
  }
}
function ma(e, t = 0.15) {
  return Zt(e) > 0.5 ? Rt(e, t) : Pt(e, t);
}
function ft(e, t, r) {
  try {
    return ma(e, t);
  } catch {
    return e;
  }
}
const ha = "exact-prop: ​";
function On(e) {
  return process.env.NODE_ENV === "production" ? e : {
    ...e,
    [ha]: (t) => {
      const r = Object.keys(t).filter((n) => !e.hasOwnProperty(n));
      return r.length > 0 ? new Error(`The following props are not supported: ${r.map((n) => `\`${n}\``).join(", ")}. Please remove them.`) : null;
    }
  };
}
const dr = /* @__PURE__ */ j.createContext(null);
process.env.NODE_ENV !== "production" && (dr.displayName = "ThemeContext");
function fr() {
  const e = j.useContext(dr);
  return process.env.NODE_ENV !== "production" && j.useDebugValue(e), e;
}
const ga = typeof Symbol == "function" && Symbol.for, ya = ga ? /* @__PURE__ */ Symbol.for("mui.nested") : "__THEME_NESTED__";
function ba(e, t) {
  if (typeof t == "function") {
    const r = t(e);
    return process.env.NODE_ENV !== "production" && (r || console.error(["MUI: You should return an object from your theme function, i.e.", "<ThemeProvider theme={() => ({})} />"].join(`
`))), r;
  }
  return {
    ...e,
    ...t
  };
}
function bt(e) {
  const {
    children: t,
    theme: r
  } = e, n = fr();
  process.env.NODE_ENV !== "production" && n === null && typeof r == "function" && console.error(["MUI: You are providing a theme function prop to the ThemeProvider component:", "<ThemeProvider theme={outerTheme => outerTheme} />", "", "However, no outer theme is present.", "Make sure a theme is already injected higher in the React tree or provide a theme object."].join(`
`));
  const o = j.useMemo(() => {
    const i = n === null ? {
      ...r
    } : ba(n, r);
    return i != null && (i[ya] = n !== null), i;
  }, [r, n]);
  return /* @__PURE__ */ y(dr.Provider, {
    value: o,
    children: t
  });
}
process.env.NODE_ENV !== "production" && (bt.propTypes = {
  /**
   * Your component tree.
   */
  children: C.node,
  /**
   * A theme object. You can provide a function to extend the outer theme.
   */
  theme: C.oneOfType([C.object, C.func]).isRequired
});
process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "production" && (bt.propTypes = On(bt.propTypes));
const xa = /* @__PURE__ */ j.createContext();
function _n({
  value: e,
  ...t
}) {
  return /* @__PURE__ */ y(xa.Provider, {
    value: e ?? !0,
    ...t
  });
}
process.env.NODE_ENV !== "production" && (_n.propTypes = {
  children: C.node,
  value: C.bool
});
const An = /* @__PURE__ */ j.createContext(void 0);
function Rn({
  value: e,
  children: t
}) {
  return /* @__PURE__ */ y(An.Provider, {
    value: e,
    children: t
  });
}
process.env.NODE_ENV !== "production" && (Rn.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │ To update them, edit the TypeScript types and run `pnpm proptypes`. │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * @ignore
   */
  children: C.node,
  /**
   * @ignore
   */
  value: C.object
});
function Sa(e) {
  const {
    theme: t,
    name: r,
    props: n
  } = e;
  if (!t || !t.components || !t.components[r])
    return n;
  const o = t.components[r];
  return o.defaultProps ? Jt(o.defaultProps, n, t.components.mergeClassNameAndStyle) : !o.styleOverrides && !o.variants ? Jt(o, n, t.components.mergeClassNameAndStyle) : n;
}
function va({
  props: e,
  name: t
}) {
  const r = j.useContext(An);
  return Sa({
    props: e,
    name: t,
    theme: {
      components: r
    }
  });
}
let Hr = 0;
function Ca(e) {
  const [t, r] = j.useState(e), n = e || t;
  return j.useEffect(() => {
    t == null && (Hr += 1, r(`mui-${Hr}`));
  }, [t]), n;
}
const Ta = {
  ...j
}, Gr = Ta.useId;
function Ea(e) {
  return Gr !== void 0 ? Gr() : Ca(e);
}
function wa(e) {
  const t = cr(), r = Ea() || "", {
    modularCssLayers: n
  } = e;
  let o = "mui.global, mui.components, mui.theme, mui.custom, mui.sx";
  return !n || t !== null ? o = "" : typeof n == "string" ? o = n.replace(/mui(?!\.)/g, o) : o = `@layer ${o};`, wn(() => {
    const i = document.querySelector("head");
    if (!i)
      return;
    const a = i.firstChild;
    if (o) {
      if (a && a.hasAttribute?.("data-mui-layer-order") && a.getAttribute("data-mui-layer-order") === r)
        return;
      const c = document.createElement("style");
      c.setAttribute("data-mui-layer-order", r), c.textContent = o, i.prepend(c);
    } else
      i.querySelector(`style[data-mui-layer-order="${r}"]`)?.remove();
  }, [o, r]), o ? /* @__PURE__ */ y(Sn, {
    styles: o
  }) : null;
}
const Kr = {};
function qr(e, t, r, n = !1) {
  return j.useMemo(() => {
    const o = e && t[e] || t;
    if (typeof r == "function") {
      const i = r(o), a = e ? {
        ...t,
        [e]: i
      } : i;
      return n ? () => a : a;
    }
    return e ? {
      ...t,
      [e]: r
    } : {
      ...t,
      ...r
    };
  }, [e, t, r, n]);
}
function nt(e) {
  const {
    children: t,
    theme: r,
    themeId: n
  } = e, o = cr(Kr), i = fr() || Kr;
  process.env.NODE_ENV !== "production" && (o === null && typeof r == "function" || n && o && !o[n] && typeof r == "function") && console.error(["MUI: You are providing a theme function prop to the ThemeProvider component:", "<ThemeProvider theme={outerTheme => outerTheme} />", "", "However, no outer theme is present.", "Make sure a theme is already injected higher in the React tree or provide a theme object."].join(`
`));
  const a = qr(n, o, r), c = qr(n, i, r, !0), d = (n ? a[n] : a).direction === "rtl", u = wa(a);
  return /* @__PURE__ */ y(bt, {
    theme: c,
    children: /* @__PURE__ */ y(un.Provider, {
      value: a,
      children: /* @__PURE__ */ y(_n, {
        value: d,
        children: /* @__PURE__ */ ee(Rn, {
          value: n ? a[n].components : a.components,
          children: [u, t]
        })
      })
    })
  });
}
process.env.NODE_ENV !== "production" && (nt.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * Your component tree.
   */
  children: C.node,
  /**
   * A theme object. You can provide a function to extend the outer theme.
   */
  theme: C.oneOfType([C.func, C.object]).isRequired,
  /**
   * The design system's unique id for getting the corresponded theme when there are multiple design systems.
   */
  themeId: C.string
});
process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "production" && (nt.propTypes = On(nt.propTypes));
const Qr = {
  theme: void 0
};
function $a(e) {
  let t, r;
  return function(o) {
    let i = t;
    return (i === void 0 || o.theme !== r) && (Qr.theme = o.theme, i = Cn(e(Qr)), t = i, r = o.theme), i;
  };
}
const pr = "mode", mr = "color-scheme", ka = "data-color-scheme";
function Oa(e) {
  const {
    defaultMode: t = "system",
    defaultLightColorScheme: r = "light",
    defaultDarkColorScheme: n = "dark",
    modeStorageKey: o = pr,
    colorSchemeStorageKey: i = mr,
    attribute: a = ka,
    colorSchemeNode: c = "document.documentElement",
    nonce: d
  } = e || {};
  let u = "", f = a;
  if (a === "class" && (f = ".%s"), a === "data" && (f = "[data-%s]"), f.startsWith(".")) {
    const h = f.substring(1);
    u += `${c}.classList.remove('${h}'.replace('%s', light), '${h}'.replace('%s', dark));
      ${c}.classList.add('${h}'.replace('%s', colorScheme));`;
  }
  const m = f.match(/\[([^[\]]+)\]/);
  if (m) {
    const [h, b] = m[1].split("=");
    b || (u += `${c}.removeAttribute('${h}'.replace('%s', light));
      ${c}.removeAttribute('${h}'.replace('%s', dark));`), u += `
      ${c}.setAttribute('${h}'.replace('%s', colorScheme), ${b ? `${b}.replace('%s', colorScheme)` : '""'});`;
  } else f !== ".%s" && (u += `${c}.setAttribute('${f}', colorScheme);`);
  return /* @__PURE__ */ y("script", {
    suppressHydrationWarning: !0,
    nonce: typeof window > "u" ? d : "",
    dangerouslySetInnerHTML: {
      __html: `(function() {
try {
  let colorScheme = '';
  const mode = localStorage.getItem('${o}') || '${t}';
  const dark = localStorage.getItem('${i}-dark') || '${n}';
  const light = localStorage.getItem('${i}-light') || '${r}';
  if (mode === 'system') {
    // handle system mode
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    if (mql.matches) {
      colorScheme = dark
    } else {
      colorScheme = light
    }
  }
  if (mode === 'light') {
    colorScheme = light;
  }
  if (mode === 'dark') {
    colorScheme = dark;
  }
  if (colorScheme) {
    ${u}
  }
} catch(e){}})();`
    }
  }, "mui-color-scheme-init");
}
function _a() {
}
const Aa = ({
  key: e,
  storageWindow: t
}) => (!t && typeof window < "u" && (t = window), {
  get(r) {
    if (typeof window > "u")
      return;
    if (!t)
      return r;
    let n;
    try {
      n = t.localStorage.getItem(e);
    } catch {
    }
    return n || r;
  },
  set: (r) => {
    if (t)
      try {
        t.localStorage.setItem(e, r);
      } catch {
      }
  },
  subscribe: (r) => {
    if (!t)
      return _a;
    const n = (o) => {
      const i = o.newValue;
      o.key === e && r(i);
    };
    return t.addEventListener("storage", n), () => {
      t.removeEventListener("storage", n);
    };
  }
});
function Ht() {
}
function Xr(e) {
  if (typeof window < "u" && typeof window.matchMedia == "function" && e === "system")
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function Pn(e, t) {
  if (e.mode === "light" || e.mode === "system" && e.systemMode === "light")
    return t("light");
  if (e.mode === "dark" || e.mode === "system" && e.systemMode === "dark")
    return t("dark");
}
function Ra(e) {
  return Pn(e, (t) => {
    if (t === "light")
      return e.lightColorScheme;
    if (t === "dark")
      return e.darkColorScheme;
  });
}
function Pa(e) {
  const {
    defaultMode: t = "light",
    defaultLightColorScheme: r,
    defaultDarkColorScheme: n,
    supportedColorSchemes: o = [],
    modeStorageKey: i = pr,
    colorSchemeStorageKey: a = mr,
    storageWindow: c = typeof window > "u" ? void 0 : window,
    storageManager: d = Aa,
    noSsr: u = !1
  } = e, f = o.join(","), m = o.length > 1, h = j.useMemo(() => d?.({
    key: i,
    storageWindow: c
  }), [d, i, c]), b = j.useMemo(() => d?.({
    key: `${a}-light`,
    storageWindow: c
  }), [d, a, c]), g = j.useMemo(() => d?.({
    key: `${a}-dark`,
    storageWindow: c
  }), [d, a, c]), [l, v] = j.useState(() => {
    const I = h?.get(t) || t, A = b?.get(r) || r, N = g?.get(n) || n;
    return {
      mode: I,
      systemMode: Xr(I),
      lightColorScheme: A,
      darkColorScheme: N
    };
  }), [$, R] = j.useState(u || !m);
  j.useEffect(() => {
    R(!0);
  }, []);
  const M = Ra(l), w = j.useCallback((I) => {
    v((A) => {
      if (I === A.mode)
        return A;
      const N = I ?? t;
      return h?.set(N), {
        ...A,
        mode: N,
        systemMode: Xr(N)
      };
    });
  }, [h, t]), x = j.useCallback((I) => {
    I ? typeof I == "string" ? I && !f.includes(I) ? console.error(`\`${I}\` does not exist in \`theme.colorSchemes\`.`) : v((A) => {
      const N = {
        ...A
      };
      return Pn(A, (D) => {
        D === "light" && (b?.set(I), N.lightColorScheme = I), D === "dark" && (g?.set(I), N.darkColorScheme = I);
      }), N;
    }) : v((A) => {
      const N = {
        ...A
      }, D = I.light === null ? r : I.light, s = I.dark === null ? n : I.dark;
      return D && (f.includes(D) ? (N.lightColorScheme = D, b?.set(D)) : console.error(`\`${D}\` does not exist in \`theme.colorSchemes\`.`)), s && (f.includes(s) ? (N.darkColorScheme = s, g?.set(s)) : console.error(`\`${s}\` does not exist in \`theme.colorSchemes\`.`)), N;
    }) : v((A) => (b?.set(r), g?.set(n), {
      ...A,
      lightColorScheme: r,
      darkColorScheme: n
    }));
  }, [f, b, g, r, n]), k = j.useCallback((I) => {
    l.mode === "system" && v((A) => {
      const N = I?.matches ? "dark" : "light";
      return A.systemMode === N ? A : {
        ...A,
        systemMode: N
      };
    });
  }, [l.mode]), X = j.useRef(k);
  return X.current = k, j.useEffect(() => {
    if (typeof window.matchMedia != "function" || !m)
      return;
    const I = (...N) => X.current(...N), A = window.matchMedia("(prefers-color-scheme: dark)");
    return A.addListener(I), I(A), () => {
      A.removeListener(I);
    };
  }, [m]), j.useEffect(() => {
    if (m) {
      const I = h?.subscribe((D) => {
        (!D || ["light", "dark", "system"].includes(D)) && w(D || t);
      }) || Ht, A = b?.subscribe((D) => {
        (!D || f.match(D)) && x({
          light: D
        });
      }) || Ht, N = g?.subscribe((D) => {
        (!D || f.match(D)) && x({
          dark: D
        });
      }) || Ht;
      return () => {
        I(), A(), N();
      };
    }
  }, [x, w, f, t, c, m, h, b, g]), {
    ...l,
    mode: $ ? l.mode : void 0,
    systemMode: $ ? l.systemMode : void 0,
    colorScheme: $ ? M : void 0,
    setMode: w,
    setColorScheme: x
  };
}
const Ma = "*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}";
function Ia(e) {
  const {
    themeId: t,
    /**
     * This `theme` object needs to follow a certain structure to
     * be used correctly by the finel `CssVarsProvider`. It should have a
     * `colorSchemes` key with the light and dark (and any other) palette.
     * It should also ideally have a vars object created using `prepareCssVars`.
     */
    theme: r = {},
    modeStorageKey: n = pr,
    colorSchemeStorageKey: o = mr,
    disableTransitionOnChange: i = !1,
    defaultColorScheme: a,
    resolveTheme: c
  } = e, d = {
    allColorSchemes: [],
    colorScheme: void 0,
    darkColorScheme: void 0,
    lightColorScheme: void 0,
    mode: void 0,
    setColorScheme: () => {
    },
    setMode: () => {
    },
    systemMode: void 0
  }, u = /* @__PURE__ */ j.createContext(void 0);
  process.env.NODE_ENV !== "production" && (u.displayName = "ColorSchemeContext");
  const f = () => j.useContext(u) || d, m = {}, h = {};
  function b($) {
    const {
      children: R,
      theme: M,
      modeStorageKey: w = n,
      colorSchemeStorageKey: x = o,
      disableTransitionOnChange: k = i,
      storageManager: X,
      storageWindow: I = typeof window > "u" ? void 0 : window,
      documentNode: A = typeof document > "u" ? void 0 : document,
      colorSchemeNode: N = typeof document > "u" ? void 0 : document.documentElement,
      disableNestedContext: D = !1,
      disableStyleSheetGeneration: s = !1,
      defaultMode: _ = "system",
      forceThemeRerender: T = !1,
      noSsr: B
    } = $, U = j.useRef(!1), le = fr(), pe = j.useContext(u), Ne = !!pe && !D, S = j.useMemo(() => M || (typeof r == "function" ? r() : r), [M]), O = S[t], P = O || S, {
      colorSchemes: V = m,
      components: z = h,
      cssVarPrefix: Y
    } = P, F = Object.keys(V).filter((he) => !!V[he]).join(","), L = j.useMemo(() => F.split(","), [F]), H = typeof a == "string" ? a : a.light, K = typeof a == "string" ? a : a.dark, G = V[H] && V[K] ? _ : V[P.defaultColorScheme]?.palette?.mode || P.palette?.mode, {
      mode: ue,
      setMode: E,
      systemMode: ge,
      lightColorScheme: De,
      darkColorScheme: qe,
      colorScheme: Yn,
      setColorScheme: yr
    } = Pa({
      supportedColorSchemes: L,
      defaultLightColorScheme: H,
      defaultDarkColorScheme: K,
      modeStorageKey: w,
      colorSchemeStorageKey: x,
      defaultMode: G,
      storageManager: X,
      storageWindow: I,
      noSsr: B
    });
    let It = ue, Ee = Yn;
    Ne && (It = pe.mode, Ee = pe.colorScheme), process.env.NODE_ENV !== "production" && T && !P.vars && console.warn(["MUI: The `forceThemeRerender` prop should only be used with CSS theme variables.", "Note that it will slow down the app when changing between modes, so only do this when you cannot find a better solution."].join(`
`));
    let st = Ee || P.defaultColorScheme;
    P.vars && !T && (st = P.defaultColorScheme);
    const ct = j.useMemo(() => {
      const he = P.generateThemeVars?.() || P.vars, se = {
        ...P,
        components: z,
        colorSchemes: V,
        cssVarPrefix: Y,
        vars: he
      };
      if (typeof se.generateSpacing == "function" && (se.spacing = se.generateSpacing()), st) {
        const xe = V[st];
        xe && typeof xe == "object" && Object.keys(xe).forEach((we) => {
          xe[we] && typeof xe[we] == "object" ? se[we] = {
            ...se[we],
            ...xe[we]
          } : se[we] = xe[we];
        });
      }
      return c ? c(se) : se;
    }, [P, st, z, V, Y]), Qe = P.colorSchemeSelector;
    wn(() => {
      if (Ee && N && Qe && Qe !== "media") {
        const he = Qe;
        let se = Qe;
        if (he === "class" && (se = ".%s"), he === "data" && (se = "[data-%s]"), he?.startsWith("data-") && !he.includes("%s") && (se = `[${he}="%s"]`), se.startsWith("."))
          N.classList.remove(...L.map((xe) => se.substring(1).replace("%s", xe))), N.classList.add(se.substring(1).replace("%s", Ee));
        else {
          const xe = se.replace("%s", Ee).match(/\[([^\]]+)\]/);
          if (xe) {
            const [we, Nt] = xe[1].split("=");
            Nt || L.forEach((Gn) => {
              N.removeAttribute(we.replace(Ee, Gn));
            }), N.setAttribute(we, Nt ? Nt.replace(/"|'/g, "") : "");
          } else
            N.setAttribute(se, Ee);
        }
      }
    }, [Ee, Qe, N, L]), j.useEffect(() => {
      let he;
      if (k && U.current && A) {
        const se = A.createElement("style");
        se.appendChild(A.createTextNode(Ma)), A.head.appendChild(se), window.getComputedStyle(A.body), he = setTimeout(() => {
          A.head.removeChild(se);
        }, 1);
      }
      return () => {
        clearTimeout(he);
      };
    }, [Ee, k, A]), j.useEffect(() => (U.current = !0, () => {
      U.current = !1;
    }), []);
    const Hn = j.useMemo(() => ({
      allColorSchemes: L,
      colorScheme: Ee,
      darkColorScheme: qe,
      lightColorScheme: De,
      mode: It,
      setColorScheme: yr,
      setMode: process.env.NODE_ENV === "production" ? E : (he) => {
        ct.colorSchemeSelector === "media" && console.error(["MUI: The `setMode` function has no effect if `colorSchemeSelector` is `media` (`media` is the default value).", "To toggle the mode manually, please configure `colorSchemeSelector` to use a class or data attribute.", "To learn more, visit https://mui.com/material-ui/customization/css-theme-variables/configuration/#toggling-dark-mode-manually"].join(`
`)), E(he);
      },
      systemMode: ge
    }), [L, Ee, qe, De, It, yr, E, ge, ct.colorSchemeSelector]);
    let br = !0;
    (s || P.cssVariables === !1 || Ne && le?.cssVarPrefix === Y) && (br = !1);
    const xr = /* @__PURE__ */ ee(j.Fragment, {
      children: [/* @__PURE__ */ y(nt, {
        themeId: O ? t : void 0,
        theme: ct,
        children: R
      }), br && /* @__PURE__ */ y(ar, {
        styles: ct.generateStyleSheets?.() || []
      })]
    });
    return Ne ? xr : /* @__PURE__ */ y(u.Provider, {
      value: Hn,
      children: xr
    });
  }
  process.env.NODE_ENV !== "production" && (b.propTypes = {
    /**
     * The component tree.
     */
    children: C.node,
    /**
     * The node used to attach the color-scheme attribute
     */
    colorSchemeNode: C.any,
    /**
     * localStorage key used to store `colorScheme`
     */
    colorSchemeStorageKey: C.string,
    /**
     * The default mode when the storage is empty,
     * require the theme to have `colorSchemes` with light and dark.
     */
    defaultMode: C.string,
    /**
     * If `true`, the provider creates its own context and generate stylesheet as if it is a root `CssVarsProvider`.
     */
    disableNestedContext: C.bool,
    /**
     * If `true`, the style sheet won't be generated.
     *
     * This is useful for controlling nested CssVarsProvider behavior.
     */
    disableStyleSheetGeneration: C.bool,
    /**
     * Disable CSS transitions when switching between modes or color schemes.
     */
    disableTransitionOnChange: C.bool,
    /**
     * The document to attach the attribute to.
     */
    documentNode: C.any,
    /**
     * If `true`, theme values are recalculated when the mode changes.
     */
    forceThemeRerender: C.bool,
    /**
     * The key in the local storage used to store current color scheme.
     */
    modeStorageKey: C.string,
    /**
     * If `true`, the mode will be the same value as the storage without an extra rerendering after the hydration.
     * You should use this option in conjunction with `InitColorSchemeScript` component.
     */
    noSsr: C.bool,
    /**
     * The storage manager to be used for storing the mode and color scheme
     * @default using `window.localStorage`
     */
    storageManager: C.func,
    /**
     * The window that attaches the 'storage' event listener.
     * @default window
     */
    storageWindow: C.any,
    /**
     * The calculated theme object that will be passed through context.
     */
    theme: C.object
  });
  const g = typeof a == "string" ? a : a.light, l = typeof a == "string" ? a : a.dark;
  return {
    CssVarsProvider: b,
    useColorScheme: f,
    getInitColorSchemeScript: ($) => Oa({
      colorSchemeStorageKey: o,
      defaultLightColorScheme: g,
      defaultDarkColorScheme: l,
      modeStorageKey: n,
      ...$
    })
  };
}
function Na(e = "") {
  function t(...n) {
    if (!n.length)
      return "";
    const o = n[0];
    return typeof o == "string" && !o.match(/(#|\(|\)|(-?(\d*\.)?\d+)(px|em|%|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc))|^(-?(\d*\.)?\d+)$|(\d+ \d+ \d+)/) ? `, var(--${e ? `${e}-` : ""}${o}${t(...n.slice(1))})` : `, ${o}`;
  }
  return (n, ...o) => `var(--${e ? `${e}-` : ""}${n}${t(...o)})`;
}
const Jr = (e, t, r, n = []) => {
  let o = e;
  t.forEach((i, a) => {
    a === t.length - 1 ? Array.isArray(o) ? o[Number(i)] = r : o && typeof o == "object" && (o[i] = r) : o && typeof o == "object" && (o[i] || (o[i] = n.includes(i) ? [] : {}), o = o[i]);
  });
}, Da = (e, t, r) => {
  function n(o, i = [], a = []) {
    Object.entries(o).forEach(([c, d]) => {
      (!r || r && !r([...i, c])) && d != null && (typeof d == "object" && Object.keys(d).length > 0 ? n(d, [...i, c], Array.isArray(d) ? [...a, c] : a) : t([...i, c], d, a));
    });
  }
  n(e);
}, Va = (e, t) => typeof t == "number" ? ["lineHeight", "fontWeight", "opacity", "zIndex"].some((n) => e.includes(n)) || e[e.length - 1].toLowerCase().includes("opacity") ? t : `${t}px` : t;
function Gt(e, t) {
  const {
    prefix: r,
    shouldSkipGeneratingVar: n
  } = t || {}, o = {}, i = {}, a = {};
  return Da(
    e,
    (c, d, u) => {
      if ((typeof d == "string" || typeof d == "number") && (!n || !n(c, d))) {
        const f = `--${r ? `${r}-` : ""}${c.join("-")}`, m = Va(c, d);
        Object.assign(o, {
          [f]: m
        }), Jr(i, c, `var(${f})`, u), Jr(a, c, `var(${f}, ${m})`, u);
      }
    },
    (c) => c[0] === "vars"
    // skip 'vars/*' paths
  ), {
    css: o,
    vars: i,
    varsWithDefaults: a
  };
}
function ja(e, t = {}) {
  const {
    getSelector: r = $,
    disableCssColorScheme: n,
    colorSchemeSelector: o,
    enableContrastVars: i
  } = t, {
    colorSchemes: a = {},
    components: c,
    defaultColorScheme: d = "light",
    ...u
  } = e, {
    vars: f,
    css: m,
    varsWithDefaults: h
  } = Gt(u, t);
  let b = h;
  const g = {}, {
    [d]: l,
    ...v
  } = a;
  if (Object.entries(v || {}).forEach(([w, x]) => {
    const {
      vars: k,
      css: X,
      varsWithDefaults: I
    } = Gt(x, t);
    b = be(b, I), g[w] = {
      css: X,
      vars: k
    };
  }), l) {
    const {
      css: w,
      vars: x,
      varsWithDefaults: k
    } = Gt(l, t);
    b = be(b, k), g[d] = {
      css: w,
      vars: x
    };
  }
  function $(w, x) {
    let k = o;
    if (o === "class" && (k = ".%s"), o === "data" && (k = "[data-%s]"), o?.startsWith("data-") && !o.includes("%s") && (k = `[${o}="%s"]`), w) {
      if (k === "media")
        return e.defaultColorScheme === w ? ":root" : {
          [`@media (prefers-color-scheme: ${a[w]?.palette?.mode || w})`]: {
            ":root": x
          }
        };
      if (k)
        return e.defaultColorScheme === w ? `:root, ${k.replace("%s", String(w))}` : k.replace("%s", String(w));
    }
    return ":root";
  }
  return {
    vars: b,
    generateThemeVars: () => {
      let w = {
        ...f
      };
      return Object.entries(g).forEach(([, {
        vars: x
      }]) => {
        w = be(w, x);
      }), w;
    },
    generateStyleSheets: () => {
      const w = [], x = e.defaultColorScheme || "light";
      function k(A, N) {
        Object.keys(N).length && w.push(typeof A == "string" ? {
          [A]: {
            ...N
          }
        } : A);
      }
      k(r(void 0, {
        ...m
      }), m);
      const {
        [x]: X,
        ...I
      } = g;
      if (X) {
        const {
          css: A
        } = X, N = a[x]?.palette?.mode, D = !n && N ? {
          colorScheme: N,
          ...A
        } : {
          ...A
        };
        k(r(x, {
          ...D
        }), D);
      }
      return Object.entries(I).forEach(([A, {
        css: N
      }]) => {
        const D = a[A]?.palette?.mode, s = !n && D ? {
          colorScheme: D,
          ...N
        } : {
          ...N
        };
        k(r(A, {
          ...s
        }), s);
      }), i && w.push({
        ":root": {
          // use double underscore to indicate that these are private variables
          "--__l-threshold": "0.7",
          "--__l": "clamp(0, (l / var(--__l-threshold) - 1) * -infinity, 1)",
          "--__a": "clamp(0.87, (l / var(--__l-threshold) - 1) * -infinity, 1)"
          // 0.87 is the default alpha value for black text.
        }
      }), w;
    }
  };
}
function Ba(e) {
  return function(r) {
    return e === "media" ? (process.env.NODE_ENV !== "production" && r !== "light" && r !== "dark" && console.error(`MUI: @media (prefers-color-scheme) supports only 'light' or 'dark', but receive '${r}'.`), `@media (prefers-color-scheme: ${r})`) : e ? e.startsWith("data-") && !e.includes("%s") ? `[${e}="${r}"] &` : e === "class" ? `.${r} &` : e === "data" ? `[data-${r}] &` : `${e.replace("%s", r)} &` : "&";
  };
}
const ot = {
  black: "#000",
  white: "#fff"
}, za = {
  50: "#fafafa",
  100: "#f5f5f5",
  200: "#eeeeee",
  300: "#e0e0e0",
  400: "#bdbdbd",
  500: "#9e9e9e",
  600: "#757575",
  700: "#616161",
  800: "#424242",
  900: "#212121",
  A100: "#f5f5f5",
  A200: "#eeeeee",
  A400: "#bdbdbd",
  A700: "#616161"
}, Fe = {
  50: "#f3e5f5",
  200: "#ce93d8",
  300: "#ba68c8",
  400: "#ab47bc",
  500: "#9c27b0",
  700: "#7b1fa2"
}, We = {
  300: "#e57373",
  400: "#ef5350",
  500: "#f44336",
  700: "#d32f2f",
  800: "#c62828"
}, Xe = {
  300: "#ffb74d",
  400: "#ffa726",
  500: "#ff9800",
  700: "#f57c00",
  900: "#e65100"
}, Ue = {
  50: "#e3f2fd",
  200: "#90caf9",
  400: "#42a5f5",
  700: "#1976d2",
  800: "#1565c0"
}, Ye = {
  300: "#4fc3f7",
  400: "#29b6f6",
  500: "#03a9f4",
  700: "#0288d1",
  900: "#01579b"
}, He = {
  300: "#81c784",
  400: "#66bb6a",
  500: "#4caf50",
  700: "#388e3c",
  800: "#2e7d32",
  900: "#1b5e20"
};
function Mn() {
  return {
    // The colors used to style the text.
    text: {
      // The most important text.
      primary: "rgba(0, 0, 0, 0.87)",
      // Secondary text.
      secondary: "rgba(0, 0, 0, 0.6)",
      // Disabled text have even lower visual prominence.
      disabled: "rgba(0, 0, 0, 0.38)"
    },
    // The color used to divide different elements.
    divider: "rgba(0, 0, 0, 0.12)",
    // The background colors used to style the surfaces.
    // Consistency between these values is important.
    background: {
      paper: ot.white,
      default: ot.white
    },
    // The colors used to style the action elements.
    action: {
      // The color of an active action like an icon button.
      active: "rgba(0, 0, 0, 0.54)",
      // The color of an hovered action.
      hover: "rgba(0, 0, 0, 0.04)",
      hoverOpacity: 0.04,
      // The color of a selected action.
      selected: "rgba(0, 0, 0, 0.08)",
      selectedOpacity: 0.08,
      // The color of a disabled action.
      disabled: "rgba(0, 0, 0, 0.26)",
      // The background color of a disabled action.
      disabledBackground: "rgba(0, 0, 0, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(0, 0, 0, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.12
    }
  };
}
const In = Mn();
function Nn() {
  return {
    text: {
      primary: ot.white,
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
      icon: "rgba(255, 255, 255, 0.5)"
    },
    divider: "rgba(255, 255, 255, 0.12)",
    background: {
      paper: "#121212",
      default: "#121212"
    },
    action: {
      active: ot.white,
      hover: "rgba(255, 255, 255, 0.08)",
      hoverOpacity: 0.08,
      selected: "rgba(255, 255, 255, 0.16)",
      selectedOpacity: 0.16,
      disabled: "rgba(255, 255, 255, 0.3)",
      disabledBackground: "rgba(255, 255, 255, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(255, 255, 255, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.24
    }
  };
}
const er = Nn();
function Zr(e, t, r, n) {
  const o = n.light || n, i = n.dark || n * 1.5;
  e[t] || (e.hasOwnProperty(r) ? e[t] = e[r] : t === "light" ? e.light = Pt(e.main, o) : t === "dark" && (e.dark = Rt(e.main, i)));
}
function en(e, t, r, n, o) {
  const i = o.light || o, a = o.dark || o * 1.5;
  t[r] || (t.hasOwnProperty(n) ? t[r] = t[n] : r === "light" ? t.light = `color-mix(in ${e}, ${t.main}, #fff ${(i * 100).toFixed(0)}%)` : r === "dark" && (t.dark = `color-mix(in ${e}, ${t.main}, #000 ${(a * 100).toFixed(0)}%)`));
}
function La(e = "light") {
  return e === "dark" ? {
    main: Ue[200],
    light: Ue[50],
    dark: Ue[400]
  } : {
    main: Ue[700],
    light: Ue[400],
    dark: Ue[800]
  };
}
function Fa(e = "light") {
  return e === "dark" ? {
    main: Fe[200],
    light: Fe[50],
    dark: Fe[400]
  } : {
    main: Fe[500],
    light: Fe[300],
    dark: Fe[700]
  };
}
function Wa(e = "light") {
  return e === "dark" ? {
    main: We[500],
    light: We[300],
    dark: We[700]
  } : {
    main: We[700],
    light: We[400],
    dark: We[800]
  };
}
function Ua(e = "light") {
  return e === "dark" ? {
    main: Ye[400],
    light: Ye[300],
    dark: Ye[700]
  } : {
    main: Ye[700],
    light: Ye[500],
    dark: Ye[900]
  };
}
function Ya(e = "light") {
  return e === "dark" ? {
    main: He[400],
    light: He[300],
    dark: He[700]
  } : {
    main: He[800],
    light: He[500],
    dark: He[900]
  };
}
function Ha(e = "light") {
  return e === "dark" ? {
    main: Xe[400],
    light: Xe[300],
    dark: Xe[700]
  } : {
    main: "#ed6c02",
    // closest to orange[800] that pass 3:1.
    light: Xe[500],
    dark: Xe[900]
  };
}
function Ga(e) {
  return `oklch(from ${e} var(--__l) 0 h / var(--__a))`;
}
function hr(e) {
  const {
    mode: t = "light",
    contrastThreshold: r = 3,
    tonalOffset: n = 0.2,
    colorSpace: o,
    ...i
  } = e, a = e.primary || La(t), c = e.secondary || Fa(t), d = e.error || Wa(t), u = e.info || Ua(t), f = e.success || Ya(t), m = e.warning || Ha(t);
  function h(v) {
    if (o)
      return Ga(v);
    const $ = Yr(v, er.text.primary) >= r ? er.text.primary : In.text.primary;
    if (process.env.NODE_ENV !== "production") {
      const R = Yr(v, $);
      R < 3 && console.error([`MUI: The contrast ratio of ${R}:1 for ${$} on ${v}`, "falls below the WCAG recommended absolute minimum contrast ratio of 3:1.", "https://www.w3.org/TR/2008/REC-WCAG20-20081211/#visual-audio-contrast-contrast"].join(`
`));
    }
    return $;
  }
  const b = ({
    color: v,
    name: $,
    mainShade: R = 500,
    lightShade: M = 300,
    darkShade: w = 700
  }) => {
    if (v = {
      ...v
    }, !v.main && v[R] && (v.main = v[R]), !v.hasOwnProperty("main"))
      throw new Error(process.env.NODE_ENV !== "production" ? `MUI: The color${$ ? ` (${$})` : ""} provided to augmentColor(color) is invalid.
The color object needs to have a \`main\` property or a \`${R}\` property.` : Be(11, $ ? ` (${$})` : "", R));
    if (typeof v.main != "string")
      throw new Error(process.env.NODE_ENV !== "production" ? `MUI: The color${$ ? ` (${$})` : ""} provided to augmentColor(color) is invalid.
\`color.main\` should be a string, but \`${JSON.stringify(v.main)}\` was provided instead.

Did you intend to use one of the following approaches?

import { green } from "@mui/material/colors";

const theme1 = createTheme({ palette: {
  primary: green,
} });

const theme2 = createTheme({ palette: {
  primary: { main: green[500] },
} });` : Be(12, $ ? ` (${$})` : "", JSON.stringify(v.main)));
    return o ? (en(o, v, "light", M, n), en(o, v, "dark", w, n)) : (Zr(v, "light", M, n), Zr(v, "dark", w, n)), v.contrastText || (v.contrastText = h(v.main)), v;
  };
  let g;
  return t === "light" ? g = Mn() : t === "dark" && (g = Nn()), process.env.NODE_ENV !== "production" && (g || console.error(`MUI: The palette mode \`${t}\` is not supported.`)), be({
    // A collection of common colors.
    common: {
      ...ot
    },
    // prevent mutable object.
    // The palette mode, can be light or dark.
    mode: t,
    // The colors used to represent primary interface elements for a user.
    primary: b({
      color: a,
      name: "primary"
    }),
    // The colors used to represent secondary interface elements for a user.
    secondary: b({
      color: c,
      name: "secondary",
      mainShade: "A400",
      lightShade: "A200",
      darkShade: "A700"
    }),
    // The colors used to represent interface elements that the user should be made aware of.
    error: b({
      color: d,
      name: "error"
    }),
    // The colors used to represent potentially dangerous actions or important messages.
    warning: b({
      color: m,
      name: "warning"
    }),
    // The colors used to present information to the user that is neutral and not necessarily important.
    info: b({
      color: u,
      name: "info"
    }),
    // The colors used to indicate the successful completion of an action that user triggered.
    success: b({
      color: f,
      name: "success"
    }),
    // The grey colors.
    grey: za,
    // Used by `getContrastText()` to maximize the contrast between
    // the background and the text.
    contrastThreshold: r,
    // Takes a background color and returns the text color that maximizes the contrast.
    getContrastText: h,
    // Generate a rich color object.
    augmentColor: b,
    // Used by the functions below to shift a color's luminance by approximately
    // two indexes within its tonal palette.
    // E.g., shift from Red 500 to Red 300 or Red 700.
    tonalOffset: n,
    // The light and dark mode object.
    ...g
  }, i);
}
function Ka(e) {
  const t = {};
  return Object.entries(e).forEach((n) => {
    const [o, i] = n;
    typeof i == "object" && (t[o] = `${i.fontStyle ? `${i.fontStyle} ` : ""}${i.fontVariant ? `${i.fontVariant} ` : ""}${i.fontWeight ? `${i.fontWeight} ` : ""}${i.fontStretch ? `${i.fontStretch} ` : ""}${i.fontSize || ""}${i.lineHeight ? `/${i.lineHeight} ` : ""}${i.fontFamily || ""}`);
  }), t;
}
function qa(e, t) {
  return {
    toolbar: {
      minHeight: 56,
      [e.up("xs")]: {
        "@media (orientation: landscape)": {
          minHeight: 48
        }
      },
      [e.up("sm")]: {
        minHeight: 64
      }
    },
    ...t
  };
}
function Qa(e) {
  return Math.round(e * 1e5) / 1e5;
}
const tn = {
  textTransform: "uppercase"
}, rn = '"Roboto", "Helvetica", "Arial", sans-serif';
function Dn(e, t) {
  const {
    fontFamily: r = rn,
    // The default font size of the Material Specification.
    fontSize: n = 14,
    // px
    fontWeightLight: o = 300,
    fontWeightRegular: i = 400,
    fontWeightMedium: a = 500,
    fontWeightBold: c = 700,
    // Tell MUI what's the font-size on the html element.
    // 16px is the default font-size used by browsers.
    htmlFontSize: d = 16,
    // Apply the CSS properties to all the variants.
    allVariants: u,
    pxToRem: f,
    ...m
  } = typeof t == "function" ? t(e) : t;
  process.env.NODE_ENV !== "production" && (typeof n != "number" && console.error("MUI: `fontSize` is required to be a number."), typeof d != "number" && console.error("MUI: `htmlFontSize` is required to be a number."));
  const h = n / 14, b = f || ((v) => `${v / d * h}rem`), g = (v, $, R, M, w) => ({
    fontFamily: r,
    fontWeight: v,
    fontSize: b($),
    // Unitless following https://meyerweb.com/eric/thoughts/2006/02/08/unitless-line-heights/
    lineHeight: R,
    // The letter spacing was designed for the Roboto font-family. Using the same letter-spacing
    // across font-families can cause issues with the kerning.
    ...r === rn ? {
      letterSpacing: `${Qa(M / $)}em`
    } : {},
    ...w,
    ...u
  }), l = {
    h1: g(o, 96, 1.167, -1.5),
    h2: g(o, 60, 1.2, -0.5),
    h3: g(i, 48, 1.167, 0),
    h4: g(i, 34, 1.235, 0.25),
    h5: g(i, 24, 1.334, 0),
    h6: g(a, 20, 1.6, 0.15),
    subtitle1: g(i, 16, 1.75, 0.15),
    subtitle2: g(a, 14, 1.57, 0.1),
    body1: g(i, 16, 1.5, 0.15),
    body2: g(i, 14, 1.43, 0.15),
    button: g(a, 14, 1.75, 0.4, tn),
    caption: g(i, 12, 1.66, 0.4),
    overline: g(i, 12, 2.66, 1, tn),
    // TODO v6: Remove handling of 'inherit' variant from the theme as it is already handled in Material UI's Typography component. Also, remember to remove the associated types.
    inherit: {
      fontFamily: "inherit",
      fontWeight: "inherit",
      fontSize: "inherit",
      lineHeight: "inherit",
      letterSpacing: "inherit"
    }
  };
  return be({
    htmlFontSize: d,
    pxToRem: b,
    fontFamily: r,
    fontSize: n,
    fontWeightLight: o,
    fontWeightRegular: i,
    fontWeightMedium: a,
    fontWeightBold: c,
    ...l
  }, m, {
    clone: !1
    // No need to clone deep
  });
}
const Xa = 0.2, Ja = 0.14, Za = 0.12;
function oe(...e) {
  return [`${e[0]}px ${e[1]}px ${e[2]}px ${e[3]}px rgba(0,0,0,${Xa})`, `${e[4]}px ${e[5]}px ${e[6]}px ${e[7]}px rgba(0,0,0,${Ja})`, `${e[8]}px ${e[9]}px ${e[10]}px ${e[11]}px rgba(0,0,0,${Za})`].join(",");
}
const es = ["none", oe(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0), oe(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0), oe(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0), oe(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0), oe(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0), oe(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0), oe(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1), oe(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2), oe(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2), oe(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3), oe(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3), oe(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4), oe(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4), oe(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4), oe(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5), oe(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5), oe(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5), oe(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6), oe(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6), oe(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7), oe(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7), oe(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7), oe(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8), oe(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)], ts = {
  // This is the most common easing curve.
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  // Objects enter the screen at full velocity from off-screen and
  // slowly decelerate to a resting point.
  easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
  // Objects leave the screen at full velocity. They do not decelerate when off-screen.
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  // The sharp curve is used by objects that may return to the screen at any time.
  sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
}, rs = {
  shortest: 150,
  shorter: 200,
  short: 250,
  // most basic recommended timing
  standard: 300,
  // this is to be used in complex animations
  complex: 375,
  // recommended when something is entering screen
  enteringScreen: 225,
  // recommended when something is leaving screen
  leavingScreen: 195
};
function nn(e) {
  return `${Math.round(e)}ms`;
}
function ns(e) {
  if (!e)
    return 0;
  const t = e / 36;
  return Math.min(Math.round((4 + 15 * t ** 0.25 + t / 5) * 10), 3e3);
}
function os(e) {
  const t = {
    ...ts,
    ...e.easing
  }, r = {
    ...rs,
    ...e.duration
  };
  return {
    getAutoHeightDuration: ns,
    create: (o = ["all"], i = {}) => {
      const {
        duration: a = r.standard,
        easing: c = t.easeInOut,
        delay: d = 0,
        ...u
      } = i;
      if (process.env.NODE_ENV !== "production") {
        const f = (h) => typeof h == "string", m = (h) => !Number.isNaN(parseFloat(h));
        !f(o) && !Array.isArray(o) && console.error('MUI: Argument "props" must be a string or Array.'), !m(a) && !f(a) && console.error(`MUI: Argument "duration" must be a number or a string but found ${a}.`), f(c) || console.error('MUI: Argument "easing" must be a string.'), !m(d) && !f(d) && console.error('MUI: Argument "delay" must be a number or a string.'), typeof i != "object" && console.error(["MUI: Secong argument of transition.create must be an object.", "Arguments should be either `create('prop1', options)` or `create(['prop1', 'prop2'], options)`"].join(`
`)), Object.keys(u).length !== 0 && console.error(`MUI: Unrecognized argument(s) [${Object.keys(u).join(",")}].`);
      }
      return (Array.isArray(o) ? o : [o]).map((f) => `${f} ${typeof a == "string" ? a : nn(a)} ${c} ${typeof d == "string" ? d : nn(d)}`).join(",");
    },
    ...e,
    easing: t,
    duration: r
  };
}
const is = {
  mobileStepper: 1e3,
  fab: 1050,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500
};
function as(e) {
  return Oe(e) || typeof e > "u" || typeof e == "string" || typeof e == "boolean" || typeof e == "number" || Array.isArray(e);
}
function Vn(e = {}) {
  const t = {
    ...e
  };
  function r(n) {
    const o = Object.entries(n);
    for (let i = 0; i < o.length; i++) {
      const [a, c] = o[i];
      !as(c) || a.startsWith("unstable_") ? delete n[a] : Oe(c) && (n[a] = {
        ...c
      }, r(n[a]));
    }
  }
  return r(t), `import { unstable_createBreakpoints as createBreakpoints, createTransitions } from '@mui/material/styles';

const theme = ${JSON.stringify(t, null, 2)};

theme.breakpoints = createBreakpoints(theme.breakpoints || {});
theme.transitions = createTransitions(theme.transitions || {});

export default theme;`;
}
function on(e) {
  return typeof e == "number" ? `${(e * 100).toFixed(0)}%` : `calc((${e}) * 100%)`;
}
const ss = (e) => {
  if (!Number.isNaN(+e))
    return +e;
  const t = e.match(/\d*\.?\d+/g);
  if (!t)
    return 0;
  let r = 0;
  for (let n = 0; n < t.length; n += 1)
    r += +t[n];
  return r;
};
function cs(e) {
  Object.assign(e, {
    alpha(t, r) {
      const n = this || e;
      return n.colorSpace ? `oklch(from ${t} l c h / ${typeof r == "string" ? `calc(${r})` : r})` : n.vars ? `rgba(${t.replace(/var\(--([^,\s)]+)(?:,[^)]+)?\)+/g, "var(--$1Channel)")} / ${typeof r == "string" ? `calc(${r})` : r})` : kn(t, ss(r));
    },
    lighten(t, r) {
      const n = this || e;
      return n.colorSpace ? `color-mix(in ${n.colorSpace}, ${t}, #fff ${on(r)})` : Pt(t, r);
    },
    darken(t, r) {
      const n = this || e;
      return n.colorSpace ? `color-mix(in ${n.colorSpace}, ${t}, #000 ${on(r)})` : Rt(t, r);
    }
  });
}
function tr(e = {}, ...t) {
  const {
    breakpoints: r,
    mixins: n = {},
    spacing: o,
    palette: i = {},
    transitions: a = {},
    typography: c = {},
    shape: d,
    colorSpace: u,
    ...f
  } = e;
  if (e.vars && // The error should throw only for the root theme creation because user is not allowed to use a custom node `vars`.
  // `generateThemeVars` is the closest identifier for checking that the `options` is a result of `createTheme` with CSS variables so that user can create new theme for nested ThemeProvider.
  e.generateThemeVars === void 0)
    throw new Error(process.env.NODE_ENV !== "production" ? "MUI: `vars` is a private field used for CSS variables support.\nPlease use another name or follow the [docs](https://mui.com/material-ui/customization/css-theme-variables/usage/) to enable the feature." : Be(20));
  const m = hr({
    ...i,
    colorSpace: u
  }), h = sr(e);
  let b = be(h, {
    mixins: qa(h.breakpoints, n),
    palette: m,
    // Don't use [...shadows] until you've verified its transpiled code is not invoking the iterator protocol.
    shadows: es.slice(),
    typography: Dn(m, c),
    transitions: os(a),
    zIndex: {
      ...is
    }
  });
  if (b = be(b, f), b = t.reduce((g, l) => be(g, l), b), process.env.NODE_ENV !== "production") {
    const g = ["active", "checked", "completed", "disabled", "error", "expanded", "focused", "focusVisible", "required", "selected"], l = (v, $) => {
      let R;
      for (R in v) {
        const M = v[R];
        if (g.includes(R) && Object.keys(M).length > 0) {
          if (process.env.NODE_ENV !== "production") {
            const w = lr("", R);
            console.error([`MUI: The \`${$}\` component increases the CSS specificity of the \`${R}\` internal state.`, "You can not override it like this: ", JSON.stringify(v, null, 2), "", `Instead, you need to use the '&.${w}' syntax:`, JSON.stringify({
              root: {
                [`&.${w}`]: M
              }
            }, null, 2), "", "https://mui.com/r/state-classes-guide"].join(`
`));
          }
          v[R] = {};
        }
      }
    };
    Object.keys(b.components).forEach((v) => {
      const $ = b.components[v].styleOverrides;
      $ && v.startsWith("Mui") && l($, v);
    });
  }
  return b.unstable_sxConfig = {
    ..._t,
    ...f?.unstable_sxConfig
  }, b.unstable_sx = function(l) {
    return Le({
      sx: l,
      theme: this
    });
  }, b.toRuntimeSource = Vn, cs(b), b;
}
function ls(e) {
  let t;
  return e < 1 ? t = 5.11916 * e ** 2 : t = 4.5 * Math.log(e + 1) + 2, Math.round(t * 10) / 1e3;
}
const us = [...Array(25)].map((e, t) => {
  if (t === 0)
    return "none";
  const r = ls(t);
  return `linear-gradient(rgba(255 255 255 / ${r}), rgba(255 255 255 / ${r}))`;
});
function jn(e) {
  return {
    inputPlaceholder: e === "dark" ? 0.5 : 0.42,
    inputUnderline: e === "dark" ? 0.7 : 0.42,
    switchTrackDisabled: e === "dark" ? 0.2 : 0.12,
    switchTrack: e === "dark" ? 0.3 : 0.38
  };
}
function Bn(e) {
  return e === "dark" ? us : [];
}
function ds(e) {
  const {
    palette: t = {
      mode: "light"
    },
    // need to cast to avoid module augmentation test
    opacity: r,
    overlays: n,
    colorSpace: o,
    ...i
  } = e, a = hr({
    ...t,
    colorSpace: o
  });
  return {
    palette: a,
    opacity: {
      ...jn(a.mode),
      ...r
    },
    overlays: n || Bn(a.mode),
    ...i
  };
}
function fs(e) {
  return !!e[0].match(/(cssVarPrefix|colorSchemeSelector|modularCssLayers|rootSelector|typography|mixins|breakpoints|direction|transitions)/) || !!e[0].match(/sxConfig$/) || // ends with sxConfig
  e[0] === "palette" && !!e[1]?.match(/(mode|contrastThreshold|tonalOffset)/);
}
const ps = (e) => [...[...Array(25)].map((t, r) => `--${e ? `${e}-` : ""}overlays-${r}`), `--${e ? `${e}-` : ""}palette-AppBar-darkBg`, `--${e ? `${e}-` : ""}palette-AppBar-darkColor`], ms = (e) => (t, r) => {
  const n = e.rootSelector || ":root", o = e.colorSchemeSelector;
  let i = o;
  if (o === "class" && (i = ".%s"), o === "data" && (i = "[data-%s]"), o?.startsWith("data-") && !o.includes("%s") && (i = `[${o}="%s"]`), e.defaultColorScheme === t) {
    if (t === "dark") {
      const a = {};
      return ps(e.cssVarPrefix).forEach((c) => {
        a[c] = r[c], delete r[c];
      }), i === "media" ? {
        [n]: r,
        "@media (prefers-color-scheme: dark)": {
          [n]: a
        }
      } : i ? {
        [i.replace("%s", t)]: a,
        [`${n}, ${i.replace("%s", t)}`]: r
      } : {
        [n]: {
          ...r,
          ...a
        }
      };
    }
    if (i && i !== "media")
      return `${n}, ${i.replace("%s", String(t))}`;
  } else if (t) {
    if (i === "media")
      return {
        [`@media (prefers-color-scheme: ${String(t)})`]: {
          [n]: r
        }
      };
    if (i)
      return i.replace("%s", String(t));
  }
  return n;
};
function hs(e, t) {
  t.forEach((r) => {
    e[r] || (e[r] = {});
  });
}
function p(e, t, r) {
  !e[t] && r && (e[t] = r);
}
function et(e) {
  return typeof e != "string" || !e.startsWith("hsl") ? e : $n(e);
}
function ke(e, t) {
  `${t}Channel` in e || (e[`${t}Channel`] = Ze(et(e[t]), `MUI: Can't create \`palette.${t}Channel\` because \`palette.${t}\` is not one of these formats: #nnn, #nnnnnn, rgb(), rgba(), hsl(), hsla(), color().
To suppress this warning, you need to explicitly provide the \`palette.${t}Channel\` as a string (in rgb format, for example "12 12 12") or undefined if you want to remove the channel token.`));
}
function gs(e) {
  return typeof e == "number" ? `${e}px` : typeof e == "string" || typeof e == "function" || Array.isArray(e) ? e : "8px";
}
const $e = (e) => {
  try {
    return e();
  } catch {
  }
}, ys = (e = "mui") => Na(e);
function Kt(e, t, r, n, o) {
  if (!r)
    return;
  r = r === !0 ? {} : r;
  const i = o === "dark" ? "dark" : "light";
  if (!n) {
    t[o] = ds({
      ...r,
      palette: {
        mode: i,
        ...r?.palette
      },
      colorSpace: e
    });
    return;
  }
  const {
    palette: a,
    ...c
  } = tr({
    ...n,
    palette: {
      mode: i,
      ...r?.palette
    },
    colorSpace: e
  });
  return t[o] = {
    ...r,
    palette: a,
    opacity: {
      ...jn(i),
      ...r?.opacity
    },
    overlays: r?.overlays || Bn(i)
  }, c;
}
function bs(e = {}, ...t) {
  const {
    colorSchemes: r = {
      light: !0
    },
    defaultColorScheme: n,
    disableCssColorScheme: o = !1,
    cssVarPrefix: i = "mui",
    nativeColor: a = !1,
    shouldSkipGeneratingVar: c = fs,
    colorSchemeSelector: d = r.light && r.dark ? "media" : void 0,
    rootSelector: u = ":root",
    ...f
  } = e, m = Object.keys(r)[0], h = n || (r.light && m !== "light" ? "light" : m), b = ys(i), {
    [h]: g,
    light: l,
    dark: v,
    ...$
  } = r, R = {
    ...$
  };
  let M = g;
  if ((h === "dark" && !("dark" in r) || h === "light" && !("light" in r)) && (M = !0), !M)
    throw new Error(process.env.NODE_ENV !== "production" ? `MUI: The \`colorSchemes.${h}\` option is either missing or invalid.` : Be(21, h));
  let w;
  a && (w = "oklch");
  const x = Kt(w, R, M, f, h);
  l && !R.light && Kt(w, R, l, void 0, "light"), v && !R.dark && Kt(w, R, v, void 0, "dark");
  let k = {
    defaultColorScheme: h,
    ...x,
    cssVarPrefix: i,
    colorSchemeSelector: d,
    rootSelector: u,
    getCssVar: b,
    colorSchemes: R,
    font: {
      ...Ka(x.typography),
      ...x.font
    },
    spacing: gs(f.spacing)
  };
  Object.keys(k.colorSchemes).forEach((D) => {
    const s = k.colorSchemes[D].palette, _ = (B) => {
      const U = B.split("-"), le = U[1], pe = U[2];
      return b(B, s[le][pe]);
    };
    s.mode === "light" && (p(s.common, "background", "#fff"), p(s.common, "onBackground", "#000")), s.mode === "dark" && (p(s.common, "background", "#000"), p(s.common, "onBackground", "#fff"));
    function T(B, U, le) {
      if (w) {
        let pe;
        return B === Ve && (pe = `transparent ${((1 - le) * 100).toFixed(0)}%`), B === J && (pe = `#000 ${(le * 100).toFixed(0)}%`), B === Z && (pe = `#fff ${(le * 100).toFixed(0)}%`), `color-mix(in ${w}, ${U}, ${pe})`;
      }
      return B(U, le);
    }
    if (hs(s, ["Alert", "AppBar", "Avatar", "Button", "Chip", "FilledInput", "LinearProgress", "Skeleton", "Slider", "SnackbarContent", "SpeedDialAction", "StepConnector", "StepContent", "Switch", "TableCell", "Tooltip"]), s.mode === "light") {
      p(s.Alert, "errorColor", T(J, s.error.light, 0.6)), p(s.Alert, "infoColor", T(J, s.info.light, 0.6)), p(s.Alert, "successColor", T(J, s.success.light, 0.6)), p(s.Alert, "warningColor", T(J, s.warning.light, 0.6)), p(s.Alert, "errorFilledBg", _("palette-error-main")), p(s.Alert, "infoFilledBg", _("palette-info-main")), p(s.Alert, "successFilledBg", _("palette-success-main")), p(s.Alert, "warningFilledBg", _("palette-warning-main")), p(s.Alert, "errorFilledColor", $e(() => s.getContrastText(s.error.main))), p(s.Alert, "infoFilledColor", $e(() => s.getContrastText(s.info.main))), p(s.Alert, "successFilledColor", $e(() => s.getContrastText(s.success.main))), p(s.Alert, "warningFilledColor", $e(() => s.getContrastText(s.warning.main))), p(s.Alert, "errorStandardBg", T(Z, s.error.light, 0.9)), p(s.Alert, "infoStandardBg", T(Z, s.info.light, 0.9)), p(s.Alert, "successStandardBg", T(Z, s.success.light, 0.9)), p(s.Alert, "warningStandardBg", T(Z, s.warning.light, 0.9)), p(s.Alert, "errorIconColor", _("palette-error-main")), p(s.Alert, "infoIconColor", _("palette-info-main")), p(s.Alert, "successIconColor", _("palette-success-main")), p(s.Alert, "warningIconColor", _("palette-warning-main")), p(s.AppBar, "defaultBg", _("palette-grey-100")), p(s.Avatar, "defaultBg", _("palette-grey-400")), p(s.Button, "inheritContainedBg", _("palette-grey-300")), p(s.Button, "inheritContainedHoverBg", _("palette-grey-A100")), p(s.Chip, "defaultBorder", _("palette-grey-400")), p(s.Chip, "defaultAvatarColor", _("palette-grey-700")), p(s.Chip, "defaultIconColor", _("palette-grey-700")), p(s.FilledInput, "bg", "rgba(0, 0, 0, 0.06)"), p(s.FilledInput, "hoverBg", "rgba(0, 0, 0, 0.09)"), p(s.FilledInput, "disabledBg", "rgba(0, 0, 0, 0.12)"), p(s.LinearProgress, "primaryBg", T(Z, s.primary.main, 0.62)), p(s.LinearProgress, "secondaryBg", T(Z, s.secondary.main, 0.62)), p(s.LinearProgress, "errorBg", T(Z, s.error.main, 0.62)), p(s.LinearProgress, "infoBg", T(Z, s.info.main, 0.62)), p(s.LinearProgress, "successBg", T(Z, s.success.main, 0.62)), p(s.LinearProgress, "warningBg", T(Z, s.warning.main, 0.62)), p(s.Skeleton, "bg", w ? T(Ve, s.text.primary, 0.11) : `rgba(${_("palette-text-primaryChannel")} / 0.11)`), p(s.Slider, "primaryTrack", T(Z, s.primary.main, 0.62)), p(s.Slider, "secondaryTrack", T(Z, s.secondary.main, 0.62)), p(s.Slider, "errorTrack", T(Z, s.error.main, 0.62)), p(s.Slider, "infoTrack", T(Z, s.info.main, 0.62)), p(s.Slider, "successTrack", T(Z, s.success.main, 0.62)), p(s.Slider, "warningTrack", T(Z, s.warning.main, 0.62));
      const B = w ? T(J, s.background.default, 0.6825) : ft(s.background.default, 0.8);
      p(s.SnackbarContent, "bg", B), p(s.SnackbarContent, "color", $e(() => w ? er.text.primary : s.getContrastText(B))), p(s.SpeedDialAction, "fabHoverBg", ft(s.background.paper, 0.15)), p(s.StepConnector, "border", _("palette-grey-400")), p(s.StepContent, "border", _("palette-grey-400")), p(s.Switch, "defaultColor", _("palette-common-white")), p(s.Switch, "defaultDisabledColor", _("palette-grey-100")), p(s.Switch, "primaryDisabledColor", T(Z, s.primary.main, 0.62)), p(s.Switch, "secondaryDisabledColor", T(Z, s.secondary.main, 0.62)), p(s.Switch, "errorDisabledColor", T(Z, s.error.main, 0.62)), p(s.Switch, "infoDisabledColor", T(Z, s.info.main, 0.62)), p(s.Switch, "successDisabledColor", T(Z, s.success.main, 0.62)), p(s.Switch, "warningDisabledColor", T(Z, s.warning.main, 0.62)), p(s.TableCell, "border", T(Z, T(Ve, s.divider, 1), 0.88)), p(s.Tooltip, "bg", T(Ve, s.grey[700], 0.92));
    }
    if (s.mode === "dark") {
      p(s.Alert, "errorColor", T(Z, s.error.light, 0.6)), p(s.Alert, "infoColor", T(Z, s.info.light, 0.6)), p(s.Alert, "successColor", T(Z, s.success.light, 0.6)), p(s.Alert, "warningColor", T(Z, s.warning.light, 0.6)), p(s.Alert, "errorFilledBg", _("palette-error-dark")), p(s.Alert, "infoFilledBg", _("palette-info-dark")), p(s.Alert, "successFilledBg", _("palette-success-dark")), p(s.Alert, "warningFilledBg", _("palette-warning-dark")), p(s.Alert, "errorFilledColor", $e(() => s.getContrastText(s.error.dark))), p(s.Alert, "infoFilledColor", $e(() => s.getContrastText(s.info.dark))), p(s.Alert, "successFilledColor", $e(() => s.getContrastText(s.success.dark))), p(s.Alert, "warningFilledColor", $e(() => s.getContrastText(s.warning.dark))), p(s.Alert, "errorStandardBg", T(J, s.error.light, 0.9)), p(s.Alert, "infoStandardBg", T(J, s.info.light, 0.9)), p(s.Alert, "successStandardBg", T(J, s.success.light, 0.9)), p(s.Alert, "warningStandardBg", T(J, s.warning.light, 0.9)), p(s.Alert, "errorIconColor", _("palette-error-main")), p(s.Alert, "infoIconColor", _("palette-info-main")), p(s.Alert, "successIconColor", _("palette-success-main")), p(s.Alert, "warningIconColor", _("palette-warning-main")), p(s.AppBar, "defaultBg", _("palette-grey-900")), p(s.AppBar, "darkBg", _("palette-background-paper")), p(s.AppBar, "darkColor", _("palette-text-primary")), p(s.Avatar, "defaultBg", _("palette-grey-600")), p(s.Button, "inheritContainedBg", _("palette-grey-800")), p(s.Button, "inheritContainedHoverBg", _("palette-grey-700")), p(s.Chip, "defaultBorder", _("palette-grey-700")), p(s.Chip, "defaultAvatarColor", _("palette-grey-300")), p(s.Chip, "defaultIconColor", _("palette-grey-300")), p(s.FilledInput, "bg", "rgba(255, 255, 255, 0.09)"), p(s.FilledInput, "hoverBg", "rgba(255, 255, 255, 0.13)"), p(s.FilledInput, "disabledBg", "rgba(255, 255, 255, 0.12)"), p(s.LinearProgress, "primaryBg", T(J, s.primary.main, 0.5)), p(s.LinearProgress, "secondaryBg", T(J, s.secondary.main, 0.5)), p(s.LinearProgress, "errorBg", T(J, s.error.main, 0.5)), p(s.LinearProgress, "infoBg", T(J, s.info.main, 0.5)), p(s.LinearProgress, "successBg", T(J, s.success.main, 0.5)), p(s.LinearProgress, "warningBg", T(J, s.warning.main, 0.5)), p(s.Skeleton, "bg", w ? T(Ve, s.text.primary, 0.13) : `rgba(${_("palette-text-primaryChannel")} / 0.13)`), p(s.Slider, "primaryTrack", T(J, s.primary.main, 0.5)), p(s.Slider, "secondaryTrack", T(J, s.secondary.main, 0.5)), p(s.Slider, "errorTrack", T(J, s.error.main, 0.5)), p(s.Slider, "infoTrack", T(J, s.info.main, 0.5)), p(s.Slider, "successTrack", T(J, s.success.main, 0.5)), p(s.Slider, "warningTrack", T(J, s.warning.main, 0.5));
      const B = w ? T(Z, s.background.default, 0.985) : ft(s.background.default, 0.98);
      p(s.SnackbarContent, "bg", B), p(s.SnackbarContent, "color", $e(() => w ? In.text.primary : s.getContrastText(B))), p(s.SpeedDialAction, "fabHoverBg", ft(s.background.paper, 0.15)), p(s.StepConnector, "border", _("palette-grey-600")), p(s.StepContent, "border", _("palette-grey-600")), p(s.Switch, "defaultColor", _("palette-grey-300")), p(s.Switch, "defaultDisabledColor", _("palette-grey-600")), p(s.Switch, "primaryDisabledColor", T(J, s.primary.main, 0.55)), p(s.Switch, "secondaryDisabledColor", T(J, s.secondary.main, 0.55)), p(s.Switch, "errorDisabledColor", T(J, s.error.main, 0.55)), p(s.Switch, "infoDisabledColor", T(J, s.info.main, 0.55)), p(s.Switch, "successDisabledColor", T(J, s.success.main, 0.55)), p(s.Switch, "warningDisabledColor", T(J, s.warning.main, 0.55)), p(s.TableCell, "border", T(J, T(Ve, s.divider, 1), 0.68)), p(s.Tooltip, "bg", T(Ve, s.grey[700], 0.92));
    }
    ke(s.background, "default"), ke(s.background, "paper"), ke(s.common, "background"), ke(s.common, "onBackground"), ke(s, "divider"), Object.keys(s).forEach((B) => {
      const U = s[B];
      B !== "tonalOffset" && U && typeof U == "object" && (U.main && p(s[B], "mainChannel", Ze(et(U.main))), U.light && p(s[B], "lightChannel", Ze(et(U.light))), U.dark && p(s[B], "darkChannel", Ze(et(U.dark))), U.contrastText && p(s[B], "contrastTextChannel", Ze(et(U.contrastText))), B === "text" && (ke(s[B], "primary"), ke(s[B], "secondary")), B === "action" && (U.active && ke(s[B], "active"), U.selected && ke(s[B], "selected")));
    });
  }), k = t.reduce((D, s) => be(D, s), k);
  const X = {
    prefix: i,
    disableCssColorScheme: o,
    shouldSkipGeneratingVar: c,
    getSelector: ms(k),
    enableContrastVars: a
  }, {
    vars: I,
    generateThemeVars: A,
    generateStyleSheets: N
  } = ja(k, X);
  return k.vars = I, Object.entries(k.colorSchemes[k.defaultColorScheme]).forEach(([D, s]) => {
    k[D] = s;
  }), k.generateThemeVars = A, k.generateStyleSheets = N, k.generateSpacing = function() {
    return bn(f.spacing, or(this));
  }, k.getColorSchemeSelector = Ba(d), k.spacing = k.generateSpacing(), k.shouldSkipGeneratingVar = c, k.unstable_sxConfig = {
    ..._t,
    ...f?.unstable_sxConfig
  }, k.unstable_sx = function(s) {
    return Le({
      sx: s,
      theme: this
    });
  }, k.toRuntimeSource = Vn, k;
}
function an(e, t, r) {
  e.colorSchemes && r && (e.colorSchemes[t] = {
    ...r !== !0 && r,
    palette: hr({
      ...r === !0 ? {} : r.palette,
      mode: t
    })
    // cast type to skip module augmentation test
  });
}
function gr(e = {}, ...t) {
  const {
    palette: r,
    cssVariables: n = !1,
    colorSchemes: o = r ? void 0 : {
      light: !0
    },
    defaultColorScheme: i = r?.mode,
    ...a
  } = e, c = i || "light", d = o?.[c], u = {
    ...o,
    ...r ? {
      [c]: {
        ...typeof d != "boolean" && d,
        palette: r
      }
    } : void 0
  };
  if (n === !1) {
    if (!("colorSchemes" in e))
      return tr(e, ...t);
    let f = r;
    "palette" in e || u[c] && (u[c] !== !0 ? f = u[c].palette : c === "dark" && (f = {
      mode: "dark"
    }));
    const m = tr({
      ...e,
      palette: f
    }, ...t);
    return m.defaultColorScheme = c, m.colorSchemes = u, m.palette.mode === "light" && (m.colorSchemes.light = {
      ...u.light !== !0 && u.light,
      palette: m.palette
    }, an(m, "dark", u.dark)), m.palette.mode === "dark" && (m.colorSchemes.dark = {
      ...u.dark !== !0 && u.dark,
      palette: m.palette
    }, an(m, "light", u.light)), m;
  }
  return !r && !("light" in u) && c === "light" && (u.light = !0), bs({
    ...a,
    colorSchemes: u,
    defaultColorScheme: c,
    ...typeof n != "boolean" && n
  }, ...t);
}
const zn = gr(), Pe = "$$material";
function xs() {
  const e = xn(zn);
  return process.env.NODE_ENV !== "production" && j.useDebugValue(e), e[Pe] || e;
}
function Ss(e) {
  return e !== "ownerState" && e !== "theme" && e !== "sx" && e !== "as";
}
const vs = (e) => Ss(e) && e !== "classes", Cs = aa({
  themeId: Pe,
  defaultTheme: zn,
  rootShouldForwardProp: vs
}), Ts = $a;
process.env.NODE_ENV !== "production" && (C.node, C.object.isRequired);
function Es(e) {
  return va(e);
}
function ws(e) {
  return lr("MuiSvgIcon", e);
}
ta("MuiSvgIcon", ["root", "colorPrimary", "colorSecondary", "colorAction", "colorError", "colorDisabled", "fontSizeInherit", "fontSizeSmall", "fontSizeMedium", "fontSizeLarge"]);
const $s = (e) => {
  const {
    color: t,
    fontSize: r,
    classes: n
  } = e, o = {
    root: ["root", t !== "inherit" && `color${ze(t)}`, `fontSize${ze(r)}`]
  };
  return Wo(o, ws, n);
}, ks = Cs("svg", {
  name: "MuiSvgIcon",
  slot: "Root",
  overridesResolver: (e, t) => {
    const {
      ownerState: r
    } = e;
    return [t.root, r.color !== "inherit" && t[`color${ze(r.color)}`], t[`fontSize${ze(r.fontSize)}`]];
  }
})(Ts(({
  theme: e
}) => ({
  userSelect: "none",
  width: "1em",
  height: "1em",
  display: "inline-block",
  flexShrink: 0,
  transition: e.transitions?.create?.("fill", {
    duration: (e.vars ?? e).transitions?.duration?.shorter
  }),
  variants: [
    {
      props: (t) => !t.hasSvgAsChild,
      style: {
        // the <svg> will define the property that has `currentColor`
        // for example heroicons uses fill="none" and stroke="currentColor"
        fill: "currentColor"
      }
    },
    {
      props: {
        fontSize: "inherit"
      },
      style: {
        fontSize: "inherit"
      }
    },
    {
      props: {
        fontSize: "small"
      },
      style: {
        fontSize: e.typography?.pxToRem?.(20) || "1.25rem"
      }
    },
    {
      props: {
        fontSize: "medium"
      },
      style: {
        fontSize: e.typography?.pxToRem?.(24) || "1.5rem"
      }
    },
    {
      props: {
        fontSize: "large"
      },
      style: {
        fontSize: e.typography?.pxToRem?.(35) || "2.1875rem"
      }
    },
    // TODO v5 deprecate color prop, v6 remove for sx
    ...Object.entries((e.vars ?? e).palette).filter(([, t]) => t && t.main).map(([t]) => ({
      props: {
        color: t
      },
      style: {
        color: (e.vars ?? e).palette?.[t]?.main
      }
    })),
    {
      props: {
        color: "action"
      },
      style: {
        color: (e.vars ?? e).palette?.action?.active
      }
    },
    {
      props: {
        color: "disabled"
      },
      style: {
        color: (e.vars ?? e).palette?.action?.disabled
      }
    },
    {
      props: {
        color: "inherit"
      },
      style: {
        color: void 0
      }
    }
  ]
}))), xt = /* @__PURE__ */ j.forwardRef(function(t, r) {
  const n = Es({
    props: t,
    name: "MuiSvgIcon"
  }), {
    children: o,
    className: i,
    color: a = "inherit",
    component: c = "svg",
    fontSize: d = "medium",
    htmlColor: u,
    inheritViewBox: f = !1,
    titleAccess: m,
    viewBox: h = "0 0 24 24",
    ...b
  } = n, g = /* @__PURE__ */ j.isValidElement(o) && o.type === "svg", l = {
    ...n,
    color: a,
    component: c,
    fontSize: d,
    instanceFontSize: t.fontSize,
    inheritViewBox: f,
    viewBox: h,
    hasSvgAsChild: g
  }, v = {};
  f || (v.viewBox = h);
  const $ = $s(l);
  return /* @__PURE__ */ ee(ks, {
    as: c,
    className: mn($.root, i),
    focusable: "false",
    color: u,
    "aria-hidden": m ? void 0 : !0,
    role: m ? "img" : void 0,
    ref: r,
    ...v,
    ...b,
    ...g && o.props,
    ownerState: l,
    children: [g ? o.props.children : o, m ? /* @__PURE__ */ y("title", {
      children: m
    }) : null]
  });
});
process.env.NODE_ENV !== "production" && (xt.propTypes = {
  // ┌────────────────────────────── Warning ──────────────────────────────┐
  // │ These PropTypes are generated from the TypeScript type definitions. │
  // │    To update them, edit the d.ts file and run `pnpm proptypes`.     │
  // └─────────────────────────────────────────────────────────────────────┘
  /**
   * Node passed into the SVG element.
   */
  children: C.node,
  /**
   * Override or extend the styles applied to the component.
   */
  classes: C.object,
  /**
   * @ignore
   */
  className: C.string,
  /**
   * The color of the component.
   * It supports both default and custom theme colors, which can be added as shown in the
   * [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors).
   * You can use the `htmlColor` prop to apply a color attribute to the SVG element.
   * @default 'inherit'
   */
  color: C.oneOfType([C.oneOf(["inherit", "action", "disabled", "primary", "secondary", "error", "info", "success", "warning"]), C.string]),
  /**
   * The component used for the root node.
   * Either a string to use a HTML element or a component.
   */
  component: C.elementType,
  /**
   * The fontSize applied to the icon. Defaults to 24px, but can be configure to inherit font size.
   * @default 'medium'
   */
  fontSize: C.oneOfType([C.oneOf(["inherit", "large", "medium", "small"]), C.string]),
  /**
   * Applies a color attribute to the SVG element.
   */
  htmlColor: C.string,
  /**
   * If `true`, the root node will inherit the custom `component`'s viewBox and the `viewBox`
   * prop will be ignored.
   * Useful when you want to reference a custom `component` and have `SvgIcon` pass that
   * `component`'s viewBox to the root node.
   * @default false
   */
  inheritViewBox: C.bool,
  /**
   * The shape-rendering attribute. The behavior of the different options is described on the
   * [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/shape-rendering).
   * If you are having issues with blurry icons you should investigate this prop.
   */
  shapeRendering: C.string,
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx: C.oneOfType([C.arrayOf(C.oneOfType([C.func, C.object, C.bool])), C.func, C.object]),
  /**
   * Provides a human-readable title for the element that contains it.
   * https://www.w3.org/TR/SVG-access/#Equivalent
   */
  titleAccess: C.string,
  /**
   * Allows you to redefine what the coordinates without units mean inside an SVG element.
   * For example, if the SVG element is 500 (width) by 200 (height),
   * and you pass viewBox="0 0 50 20",
   * this means that the coordinates inside the SVG will go from the top left corner (0,0)
   * to bottom right (50,20) and each unit will be worth 10px.
   * @default '0 0 24 24'
   */
  viewBox: C.string
});
xt.muiName = "SvgIcon";
function Mt(e, t) {
  function r(n, o) {
    return /* @__PURE__ */ y(xt, {
      "data-testid": process.env.NODE_ENV !== "production" ? `${t}Icon` : void 0,
      ref: o,
      ...n,
      children: e
    });
  }
  return process.env.NODE_ENV !== "production" && (r.displayName = `${t}Icon`), r.muiName = xt.muiName, /* @__PURE__ */ j.memo(/* @__PURE__ */ j.forwardRef(r));
}
const Os = Mt(/* @__PURE__ */ y("path", {
  d: "M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"
}), "ExpandMore"), Us = ({
  items: e,
  expanded: t,
  onChange: r,
  allowMultiple: n,
  expandIcon: o,
  ...i
}) => {
  const a = (c) => (d, u) => {
    r && r(u ? c : "");
  };
  return /* @__PURE__ */ y(sn, { children: e.map((c) => /* @__PURE__ */ ee(
    qn,
    {
      expanded: n ? void 0 : t === c.id,
      onChange: n ? void 0 : a(c.id),
      disabled: c.disabled,
      ...i,
      children: [
        /* @__PURE__ */ y(
          Qn,
          {
            expandIcon: o || /* @__PURE__ */ y(Os, {}),
            "aria-controls": `${c.id}-content`,
            id: `${c.id}-header`,
            children: /* @__PURE__ */ y(fe, { children: c.title })
          }
        ),
        /* @__PURE__ */ y(Xn, { children: typeof c.content == "string" ? /* @__PURE__ */ y(fe, { children: c.content }) : c.content })
      ]
    },
    c.id
  )) });
}, qt = ({ text: e, ...t }) => /* @__PURE__ */ y(fe, { ...t, children: e }), Ys = ({
  title: e,
  subtitle: t,
  description: r,
  image: n,
  imageHeight: o = 140,
  actions: i,
  elevation: a = 1,
  sx: c
}) => /* @__PURE__ */ ee(Je, { elevation: a, sx: c, children: [
  n && /* @__PURE__ */ y(
    Jn,
    {
      component: "img",
      height: o,
      image: n,
      alt: e || "Card image"
    }
  ),
  /* @__PURE__ */ ee(Qt, { children: [
    e && /* @__PURE__ */ y(qt, { text: e, variant: "h5", component: "div" }),
    t && /* @__PURE__ */ y(qt, { text: t, variant: "body2", color: "text.secondary", sx: { mb: 1.5 } }),
    r && /* @__PURE__ */ y(qt, { text: r, variant: "body2" })
  ] }),
  i && i.length > 0 && /* @__PURE__ */ y(Zn, { children: i.map((d, u) => /* @__PURE__ */ y(
    tt,
    {
      size: "small",
      variant: d.variant || "text",
      color: d.color || "primary",
      onClick: d.onClick,
      children: d.label
    },
    u
  )) })
] }), Hs = ({
  label: e,
  checked: t,
  onChange: r,
  labelPlacement: n,
  formControlLabelProps: o,
  ...i
}) => /* @__PURE__ */ y(
  rr,
  {
    control: /* @__PURE__ */ y(
      eo,
      {
        checked: t,
        onChange: (a) => r(a.target.checked),
        ...i
      }
    ),
    label: e,
    labelPlacement: n,
    ...o
  }
), Gs = ({
  open: e,
  title: t,
  description: r,
  onClose: n,
  confirmButton: o,
  cancelButton: i,
  additionalButtons: a,
  maxWidth: c,
  fullWidth: d,
  fullScreen: u,
  disableBackdropClick: f,
  showActions: m,
  titleSx: h,
  contentSx: b,
  actionsSx: g,
  dialogProps: l,
  sx: v
}) => /* @__PURE__ */ ee(
  to,
  {
    open: e,
    onClose: (R, M) => {
      f && M === "backdropClick" || n();
    },
    maxWidth: c,
    fullWidth: d,
    fullScreen: u,
    sx: v,
    ...l,
    children: [
      /* @__PURE__ */ y(ro, { sx: h, children: t }),
      r && /* @__PURE__ */ y(no, { sx: b, children: typeof r == "string" ? /* @__PURE__ */ y(oo, { children: r }) : r }),
      (m === void 0 || m) && /* @__PURE__ */ ee(io, { sx: g, children: [
        i && /* @__PURE__ */ y(
          tt,
          {
            onClick: i.onClick,
            variant: i.variant || "outlined",
            color: i.color,
            disabled: i.disabled,
            ...i.buttonProps,
            children: i.label
          }
        ),
        a?.map((R, M) => /* @__PURE__ */ y(
          tt,
          {
            onClick: R.onClick,
            variant: R.variant || "text",
            color: R.color,
            disabled: R.disabled,
            ...R.buttonProps,
            children: R.label
          },
          M
        )),
        o && /* @__PURE__ */ y(
          tt,
          {
            onClick: o.onClick,
            variant: o.variant || "contained",
            color: o.color || "primary",
            disabled: o.disabled,
            ...o.buttonProps,
            children: o.label
          }
        )
      ] })
    ]
  }
), Ks = ({
  label: e,
  value: t,
  onChange: r,
  type: n,
  placeholder: o,
  helperText: i,
  error: a,
  disabled: c,
  required: d,
  fullWidth: u,
  multiline: f,
  rows: m,
  maxRows: h,
  variant: b,
  size: g,
  autoFocus: l,
  autoComplete: v,
  inputProps: $,
  InputProps: R,
  startAdornment: M,
  endAdornment: w,
  ...x
}) => {
  const k = {
    ...R,
    ...M && { startAdornment: /* @__PURE__ */ y(Sr, { position: "start", children: M }) },
    ...w && { endAdornment: /* @__PURE__ */ y(Sr, { position: "end", children: w }) }
  };
  return /* @__PURE__ */ y(
    ao,
    {
      label: e,
      value: t,
      onChange: r,
      type: n,
      placeholder: o,
      helperText: i,
      error: a,
      disabled: c,
      required: d,
      fullWidth: u,
      multiline: f,
      rows: m,
      maxRows: h,
      variant: b,
      size: g,
      autoFocus: l,
      autoComplete: v,
      inputProps: $,
      InputProps: k,
      ...x
    }
  );
}, qs = ({
  label: e,
  options: t,
  value: r,
  onChange: n,
  row: o,
  color: i,
  size: a,
  formControlProps: c,
  ...d
}) => /* @__PURE__ */ ee(cn, { ...c, children: [
  /* @__PURE__ */ y(so, { children: e }),
  /* @__PURE__ */ y(
    co,
    {
      value: r,
      onChange: (u) => n(u.target.value),
      row: o,
      ...d,
      children: t.map((u) => /* @__PURE__ */ y(
        rr,
        {
          value: u.value,
          control: /* @__PURE__ */ y(lo, { color: i, size: a }),
          label: u.label,
          disabled: u.disabled
        },
        u.value
      ))
    }
  )
] }), Qs = ({
  label: e,
  value: t,
  options: r,
  onChange: n,
  disabled: o,
  error: i,
  helperText: a,
  fullWidth: c,
  required: d,
  variant: u,
  size: f,
  multiple: m,
  placeholder: h,
  formControlProps: b,
  selectProps: g,
  sx: l
}) => /* @__PURE__ */ ee(
  cn,
  {
    fullWidth: c,
    disabled: o,
    error: i,
    required: d,
    variant: u,
    size: f,
    sx: l,
    ...b,
    children: [
      /* @__PURE__ */ y(uo, { children: e }),
      /* @__PURE__ */ ee(
        fo,
        {
          value: t,
          label: e,
          onChange: ($) => {
            n($.target.value);
          },
          multiple: m,
          displayEmpty: !!h,
          renderValue: !t && h ? () => h : void 0,
          ...g,
          children: [
            h && /* @__PURE__ */ y(vr, { disabled: !0, value: "", children: /* @__PURE__ */ y("em", { children: h }) }),
            r.map(($) => /* @__PURE__ */ y(
              vr,
              {
                value: $.value,
                disabled: $.disabled,
                children: $.label
              },
              $.value
            ))
          ]
        }
      ),
      a && /* @__PURE__ */ y(po, { children: a })
    ]
  }
), _s = Mt(/* @__PURE__ */ y("path", {
  d: "M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"
}), "Menu"), Xs = ({
  width: e,
  title: t,
  items: r,
  anchor: n,
  menuIcon: o,
  defaultActive: i,
  showDivider: a,
  headerBgColor: c,
  headerTextColor: d,
  iconButtonProps: u,
  drawerProps: f,
  headerSx: m,
  listSx: h
}) => {
  const [b, g] = Xt(!1), [l, v] = Xt(i || r[0]?.label || "");
  return /* @__PURE__ */ ee(sn, { children: [
    /* @__PURE__ */ y(ln, { onClick: () => g(!0), ...u, children: o || /* @__PURE__ */ y(_s, {}) }),
    /* @__PURE__ */ y(
      mo,
      {
        anchor: n || "left",
        open: b,
        onClose: () => g(!1),
        ...f,
        children: /* @__PURE__ */ ee(me, { sx: { width: e }, role: "presentation", children: [
          /* @__PURE__ */ y(
            me,
            {
              sx: {
                p: 2,
                bgcolor: c || "primary.main",
                color: d || "white",
                ...m
              },
              children: /* @__PURE__ */ y(fe, { variant: "h6", children: t })
            }
          ),
          (a === void 0 || a) && /* @__PURE__ */ y(ho, {}),
          /* @__PURE__ */ y(go, { sx: h, children: r.map(($) => /* @__PURE__ */ y(yo, { disablePadding: !0, children: /* @__PURE__ */ ee(
            bo,
            {
              selected: l === $.label,
              disabled: $.disabled,
              onClick: () => {
                v($.label), $.onClick?.(), g(!1);
              },
              children: [
                /* @__PURE__ */ y(xo, { children: $.icon }),
                /* @__PURE__ */ y(So, { primary: $.label })
              ]
            }
          ) }, $.label)) })
        ] })
      }
    )
  ] });
}, Js = ({
  items: e,
  count: t,
  spacing: r,
  ...n
}) => e && e.length > 0 ? /* @__PURE__ */ y(me, { sx: { display: "flex", flexDirection: "column", gap: r || 1 }, children: e.map((o, i) => /* @__PURE__ */ y(
  Dt,
  {
    variant: o.variant,
    width: o.width,
    height: o.height,
    animation: o.animation,
    sx: o.sx
  },
  i
)) }) : t && t > 1 ? /* @__PURE__ */ y(me, { sx: { display: "flex", flexDirection: "column", gap: r || 1 }, children: Array.from({ length: t }).map((o, i) => /* @__PURE__ */ y(Dt, { ...n }, i)) }) : /* @__PURE__ */ y(Dt, { ...n }), Zs = ({
  open: e,
  message: t,
  severity: r,
  duration: n,
  position: o,
  onClose: i
}) => /* @__PURE__ */ y(
  vo,
  {
    open: e,
    autoHideDuration: n,
    onClose: i,
    anchorOrigin: o,
    children: /* @__PURE__ */ y(Co, { onClose: i, severity: r, variant: "filled", sx: { width: "100%" }, children: t })
  }
), ec = ({
  label: e,
  checked: t,
  onChange: r,
  labelPlacement: n,
  formControlLabelProps: o,
  ...i
}) => /* @__PURE__ */ y(
  rr,
  {
    control: /* @__PURE__ */ y(
      To,
      {
        checked: t,
        onChange: (a) => r(a.target.checked),
        ...i
      }
    ),
    label: e,
    labelPlacement: n,
    ...o
  }
);
function As({
  theme: e,
  ...t
}) {
  const r = Pe in e ? e[Pe] : void 0;
  return /* @__PURE__ */ y(nt, {
    ...t,
    themeId: r ? Pe : void 0,
    theme: r || e
  });
}
const pt = {
  colorSchemeStorageKey: "mui-color-scheme",
  defaultLightColorScheme: "light",
  defaultDarkColorScheme: "dark",
  modeStorageKey: "mui-mode"
};
process.env.NODE_ENV !== "production" && (C.string, C.string, C.string, C.string, C.string, C.oneOf(["dark", "light", "system"]), C.string, C.string);
const {
  CssVarsProvider: Rs
} = Ia({
  themeId: Pe,
  // @ts-ignore ignore module augmentation tests
  theme: () => gr({
    cssVariables: !0
  }),
  colorSchemeStorageKey: pt.colorSchemeStorageKey,
  modeStorageKey: pt.modeStorageKey,
  defaultColorScheme: {
    light: pt.defaultLightColorScheme,
    dark: pt.defaultDarkColorScheme
  },
  resolveTheme: (e) => {
    const t = {
      ...e,
      typography: Dn(e.palette, e.typography)
    };
    return t.unstable_sx = function(n) {
      return Le({
        sx: n,
        theme: this
      });
    }, t;
  }
}), Ps = Rs;
function Ms({
  theme: e,
  ...t
}) {
  const r = j.useMemo(() => {
    if (typeof e == "function")
      return e;
    const n = Pe in e ? e[Pe] : e;
    return "colorSchemes" in n ? null : "vars" in n ? e : {
      ...e,
      vars: null
    };
  }, [e]);
  return r ? /* @__PURE__ */ y(As, {
    theme: r,
    ...t
  }) : /* @__PURE__ */ y(Ps, {
    theme: e,
    ...t
  });
}
const de = {
  // Primary Colors
  primary: {
    50: "#e3f2fd",
    100: "#bbdefb",
    200: "#90caf9",
    300: "#64b5f6",
    400: "#42a5f5",
    500: "#1976d2",
    600: "#1e88e5",
    700: "#1565c0",
    800: "#0d47a1",
    900: "#0a3d91",
    main: "#1976d2",
    light: "#42a5f5",
    dark: "#1565c0",
    contrastText: "#ffffff"
  },
  // Secondary Colors
  secondary: {
    50: "#f3e5f5",
    100: "#e1bee7",
    200: "#ce93d8",
    300: "#ba68c8",
    400: "#ab47bc",
    500: "#9c27b0",
    600: "#8e24aa",
    700: "#7b1fa2",
    800: "#6a1b9a",
    900: "#4a148c",
    main: "#9c27b0",
    light: "#ba68c8",
    dark: "#7b1fa2",
    contrastText: "#ffffff"
  },
  // Success Colors
  success: {
    50: "#e8f5e9",
    100: "#c8e6c9",
    200: "#a5d6a7",
    300: "#81c784",
    400: "#66bb6a",
    500: "#4caf50",
    600: "#43a047",
    700: "#388e3c",
    800: "#2e7d32",
    900: "#1b5e20",
    main: "#4caf50",
    light: "#81c784",
    dark: "#388e3c",
    contrastText: "#ffffff"
  },
  // Error Colors
  error: {
    50: "#ffebee",
    100: "#ffcdd2",
    200: "#ef9a9a",
    300: "#e57373",
    400: "#ef5350",
    500: "#f44336",
    600: "#e53935",
    700: "#d32f2f",
    800: "#c62828",
    900: "#b71c1c",
    main: "#d32f2f",
    light: "#ef5350",
    dark: "#c62828",
    contrastText: "#ffffff"
  },
  // Warning Colors
  warning: {
    50: "#fff3e0",
    100: "#ffe0b2",
    200: "#ffcc80",
    300: "#ffb74d",
    400: "#ffa726",
    500: "#ff9800",
    600: "#fb8c00",
    700: "#f57c00",
    800: "#ef6c00",
    900: "#e65100",
    main: "#ed6c02",
    light: "#ff9800",
    dark: "#e65100",
    contrastText: "#ffffff"
  },
  // Info Colors
  info: {
    50: "#e3f2fd",
    100: "#bbdefb",
    200: "#90caf9",
    300: "#64b5f6",
    400: "#42a5f5",
    500: "#2196f3",
    600: "#1e88e5",
    700: "#1976d2",
    800: "#1565c0",
    900: "#0d47a1",
    main: "#0288d1",
    light: "#03a9f4",
    dark: "#01579b",
    contrastText: "#ffffff"
  },
  // Neutral/Grey Colors
  grey: {
    50: "#fafafa",
    100: "#f5f5f5",
    200: "#eeeeee",
    300: "#e0e0e0",
    400: "#bdbdbd",
    500: "#9e9e9e",
    600: "#757575",
    700: "#616161",
    800: "#424242",
    900: "#212121",
    A100: "#f5f5f5",
    A200: "#eeeeee",
    A400: "#bdbdbd",
    A700: "#616161"
  },
  // Common Colors
  common: {
    black: "#000000",
    white: "#ffffff"
  },
  // Background Colors
  background: {
    light: {
      default: "#ffffff",
      paper: "#ffffff",
      paperElevated: "#f5f5f5"
    },
    dark: {
      default: "#121212",
      paper: "#1e1e1e",
      paperElevated: "#2c2c2c"
    }
  },
  // Text Colors
  text: {
    light: {
      primary: "rgba(0, 0, 0, 0.87)",
      secondary: "rgba(0, 0, 0, 0.6)",
      disabled: "rgba(0, 0, 0, 0.38)",
      hint: "rgba(0, 0, 0, 0.38)"
    },
    dark: {
      primary: "#ffffff",
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
      hint: "rgba(255, 255, 255, 0.5)"
    }
  },
  // Divider Colors
  divider: {
    light: "rgba(0, 0, 0, 0.12)",
    dark: "rgba(255, 255, 255, 0.12)"
  },
  // Action Colors
  action: {
    light: {
      active: "rgba(0, 0, 0, 0.54)",
      hover: "rgba(0, 0, 0, 0.04)",
      hoverOpacity: 0.04,
      selected: "rgba(0, 0, 0, 0.08)",
      selectedOpacity: 0.08,
      disabled: "rgba(0, 0, 0, 0.26)",
      disabledBackground: "rgba(0, 0, 0, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(0, 0, 0, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.12
    },
    dark: {
      active: "#ffffff",
      hover: "rgba(255, 255, 255, 0.08)",
      hoverOpacity: 0.08,
      selected: "rgba(255, 255, 255, 0.16)",
      selectedOpacity: 0.16,
      disabled: "rgba(255, 255, 255, 0.3)",
      disabledBackground: "rgba(255, 255, 255, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(255, 255, 255, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.24
    }
  }
}, Ln = {
  // Base spacing unit (in pixels)
  baseUnit: 8,
  // Spacing scale (multipliers of base unit)
  scale: {
    0: 0,
    // 0px
    0.5: 0.5,
    // 4px
    1: 1,
    // 8px
    1.5: 1.5,
    // 12px
    2: 2,
    // 16px
    2.5: 2.5,
    // 20px
    3: 3,
    // 24px
    3.5: 3.5,
    // 28px
    4: 4,
    // 32px
    5: 5,
    // 40px
    6: 6,
    // 48px
    7: 7,
    // 56px
    8: 8,
    // 64px
    9: 9,
    // 72px
    10: 10,
    // 80px
    12: 12,
    // 96px
    16: 16,
    // 128px
    20: 20,
    // 160px
    24: 24,
    // 192px
    32: 32
    // 256px
  },
  // Named spacing tokens for common use cases
  named: {
    xxs: 4,
    // 0.5 * base
    xs: 8,
    // 1 * base
    sm: 16,
    // 2 * base
    md: 24,
    // 3 * base
    lg: 32,
    // 4 * base
    xl: 40,
    // 5 * base
    xxl: 48,
    // 6 * base
    xxxl: 64
    // 8 * base
  },
  // Component-specific spacing
  component: {
    padding: {
      button: {
        small: "4px 10px",
        medium: "6px 16px",
        large: "8px 22px"
      },
      input: {
        small: "4px 8px",
        medium: "8px 12px",
        large: "12px 16px"
      },
      card: {
        default: 16,
        dense: 8,
        comfortable: 24
      },
      dialog: {
        default: 24,
        dense: 16
      }
    },
    margin: {
      section: 32,
      subsection: 24,
      element: 16
    },
    gap: {
      tight: 4,
      normal: 8,
      relaxed: 16,
      loose: 24
    }
  }
}, W = {
  // Font Families
  fontFamily: {
    primary: '"Roboto", "Helvetica", "Arial", sans-serif',
    secondary: '"Roboto", "Helvetica", "Arial", sans-serif',
    monospace: '"Roboto Mono", "Courier New", monospace',
    code: '"Source Code Pro", "Menlo", "Monaco", "Courier New", monospace'
  },
  // Font Weights
  fontWeight: {
    light: 300,
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
    extraBold: 800
  },
  // Font Sizes (in pixels)
  fontSize: {
    xs: 10,
    sm: 12,
    base: 14,
    md: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 36,
    "5xl": 48,
    "6xl": 60,
    "7xl": 72,
    "8xl": 96
  },
  // Line Heights
  lineHeight: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2
  },
  // Letter Spacing (in em units)
  letterSpacing: {
    tighter: "-0.05em",
    tight: "-0.025em",
    normal: "0",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em"
  },
  // Typography Variants (MUI-compatible)
  variants: {
    h1: {
      fontSize: 96,
      fontWeight: 300,
      lineHeight: 1.167,
      letterSpacing: "-0.015625em"
    },
    h2: {
      fontSize: 60,
      fontWeight: 300,
      lineHeight: 1.2,
      letterSpacing: "-0.00833em"
    },
    h3: {
      fontSize: 48,
      fontWeight: 400,
      lineHeight: 1.167,
      letterSpacing: "0em"
    },
    h4: {
      fontSize: 34,
      fontWeight: 400,
      lineHeight: 1.235,
      letterSpacing: "0.00735em"
    },
    h5: {
      fontSize: 24,
      fontWeight: 400,
      lineHeight: 1.334,
      letterSpacing: "0em"
    },
    h6: {
      fontSize: 20,
      fontWeight: 500,
      lineHeight: 1.6,
      letterSpacing: "0.0075em"
    },
    subtitle1: {
      fontSize: 16,
      fontWeight: 400,
      lineHeight: 1.75,
      letterSpacing: "0.00938em"
    },
    subtitle2: {
      fontSize: 14,
      fontWeight: 500,
      lineHeight: 1.57,
      letterSpacing: "0.00714em"
    },
    body1: {
      fontSize: 16,
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: "0.00938em"
    },
    body2: {
      fontSize: 14,
      fontWeight: 400,
      lineHeight: 1.43,
      letterSpacing: "0.01071em"
    },
    button: {
      fontSize: 14,
      fontWeight: 500,
      lineHeight: 1.75,
      letterSpacing: "0.02857em",
      textTransform: "uppercase"
    },
    caption: {
      fontSize: 12,
      fontWeight: 400,
      lineHeight: 1.66,
      letterSpacing: "0.03333em"
    },
    overline: {
      fontSize: 12,
      fontWeight: 400,
      lineHeight: 2.66,
      letterSpacing: "0.08333em",
      textTransform: "uppercase"
    }
  }
}, Ge = {
  // Border Widths
  width: {
    none: 0,
    thin: 1,
    medium: 2,
    thick: 3,
    extraThick: 4
  },
  // Border Radius
  radius: {
    none: 0,
    xs: 2,
    sm: 4,
    md: 6,
    lg: 8,
    xl: 12,
    "2xl": 16,
    "3xl": 24,
    full: 9999,
    circle: "50%"
  },
  // Border Styles
  style: {
    none: "none",
    solid: "solid",
    dashed: "dashed",
    dotted: "dotted"
  },
  // Component-specific borders
  component: {
    button: {
      radius: 4,
      width: 1
    },
    input: {
      radius: 4,
      width: 1,
      focusWidth: 2
    },
    card: {
      radius: 8,
      width: 1
    },
    dialog: {
      radius: 8,
      width: 0
    },
    chip: {
      radius: 16,
      width: 1
    }
  }
}, ne = {
  // Elevation Shadows (based on Material Design)
  elevation: {
    0: "none",
    1: "0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)",
    2: "0px 3px 1px -2px rgba(0,0,0,0.2), 0px 2px 2px 0px rgba(0,0,0,0.14), 0px 1px 5px 0px rgba(0,0,0,0.12)",
    3: "0px 3px 3px -2px rgba(0,0,0,0.2), 0px 3px 4px 0px rgba(0,0,0,0.14), 0px 1px 8px 0px rgba(0,0,0,0.12)",
    4: "0px 2px 4px -1px rgba(0,0,0,0.2), 0px 4px 5px 0px rgba(0,0,0,0.14), 0px 1px 10px 0px rgba(0,0,0,0.12)",
    5: "0px 3px 5px -1px rgba(0,0,0,0.2), 0px 5px 8px 0px rgba(0,0,0,0.14), 0px 1px 14px 0px rgba(0,0,0,0.12)",
    6: "0px 3px 5px -1px rgba(0,0,0,0.2), 0px 6px 10px 0px rgba(0,0,0,0.14), 0px 1px 18px 0px rgba(0,0,0,0.12)",
    7: "0px 4px 5px -2px rgba(0,0,0,0.2), 0px 7px 10px 1px rgba(0,0,0,0.14), 0px 2px 16px 1px rgba(0,0,0,0.12)",
    8: "0px 5px 5px -3px rgba(0,0,0,0.2), 0px 8px 10px 1px rgba(0,0,0,0.14), 0px 3px 14px 2px rgba(0,0,0,0.12)",
    9: "0px 5px 6px -3px rgba(0,0,0,0.2), 0px 9px 12px 1px rgba(0,0,0,0.14), 0px 3px 16px 2px rgba(0,0,0,0.12)",
    10: "0px 6px 6px -3px rgba(0,0,0,0.2), 0px 10px 14px 1px rgba(0,0,0,0.14), 0px 4px 18px 3px rgba(0,0,0,0.12)",
    11: "0px 6px 7px -4px rgba(0,0,0,0.2), 0px 11px 15px 1px rgba(0,0,0,0.14), 0px 4px 20px 3px rgba(0,0,0,0.12)",
    12: "0px 7px 8px -4px rgba(0,0,0,0.2), 0px 12px 17px 2px rgba(0,0,0,0.14), 0px 5px 22px 4px rgba(0,0,0,0.12)",
    13: "0px 7px 8px -4px rgba(0,0,0,0.2), 0px 13px 19px 2px rgba(0,0,0,0.14), 0px 5px 24px 4px rgba(0,0,0,0.12)",
    14: "0px 7px 9px -4px rgba(0,0,0,0.2), 0px 14px 21px 2px rgba(0,0,0,0.14), 0px 5px 26px 4px rgba(0,0,0,0.12)",
    15: "0px 8px 9px -5px rgba(0,0,0,0.2), 0px 15px 22px 2px rgba(0,0,0,0.14), 0px 6px 28px 5px rgba(0,0,0,0.12)",
    16: "0px 8px 10px -5px rgba(0,0,0,0.2), 0px 16px 24px 2px rgba(0,0,0,0.14), 0px 6px 30px 5px rgba(0,0,0,0.12)",
    17: "0px 8px 11px -5px rgba(0,0,0,0.2), 0px 17px 26px 2px rgba(0,0,0,0.14), 0px 6px 32px 5px rgba(0,0,0,0.12)",
    18: "0px 9px 11px -5px rgba(0,0,0,0.2), 0px 18px 28px 2px rgba(0,0,0,0.14), 0px 7px 34px 6px rgba(0,0,0,0.12)",
    19: "0px 9px 12px -6px rgba(0,0,0,0.2), 0px 19px 29px 2px rgba(0,0,0,0.14), 0px 7px 36px 6px rgba(0,0,0,0.12)",
    20: "0px 10px 13px -6px rgba(0,0,0,0.2), 0px 20px 31px 3px rgba(0,0,0,0.14), 0px 8px 38px 7px rgba(0,0,0,0.12)",
    21: "0px 10px 13px -6px rgba(0,0,0,0.2), 0px 21px 33px 3px rgba(0,0,0,0.14), 0px 8px 40px 7px rgba(0,0,0,0.12)",
    22: "0px 10px 14px -6px rgba(0,0,0,0.2), 0px 22px 35px 3px rgba(0,0,0,0.14), 0px 8px 42px 7px rgba(0,0,0,0.12)",
    23: "0px 11px 14px -7px rgba(0,0,0,0.2), 0px 23px 36px 3px rgba(0,0,0,0.14), 0px 9px 44px 8px rgba(0,0,0,0.12)",
    24: "0px 11px 15px -7px rgba(0,0,0,0.2), 0px 24px 38px 3px rgba(0,0,0,0.14), 0px 9px 46px 8px rgba(0,0,0,0.12)"
  },
  // Named shadows for common use cases
  named: {
    none: "none",
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    base: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)"
  },
  // Component-specific shadows
  component: {
    button: {
      rest: "none",
      hover: "0px 2px 4px -1px rgba(0,0,0,0.2), 0px 4px 5px 0px rgba(0,0,0,0.14), 0px 1px 10px 0px rgba(0,0,0,0.12)",
      active: "0px 5px 5px -3px rgba(0,0,0,0.2), 0px 8px 10px 1px rgba(0,0,0,0.14), 0px 3px 14px 2px rgba(0,0,0,0.12)"
    },
    card: {
      default: "0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)",
      hover: "0px 3px 3px -2px rgba(0,0,0,0.2), 0px 3px 4px 0px rgba(0,0,0,0.14), 0px 1px 8px 0px rgba(0,0,0,0.12)"
    },
    dialog: {
      default: "0px 11px 15px -7px rgba(0,0,0,0.2), 0px 24px 38px 3px rgba(0,0,0,0.14), 0px 9px 46px 8px rgba(0,0,0,0.12)"
    },
    dropdown: {
      default: "0px 5px 5px -3px rgba(0,0,0,0.2), 0px 8px 10px 1px rgba(0,0,0,0.14), 0px 3px 14px 2px rgba(0,0,0,0.12)"
    }
  }
}, Se = {
  // Duration (in milliseconds)
  duration: {
    shortest: 150,
    shorter: 200,
    short: 250,
    standard: 300,
    complex: 375,
    enteringScreen: 225,
    leavingScreen: 195
  },
  // Easing Functions
  easing: {
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
  },
  // Common Transitions
  create: {
    all: "all 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    opacity: "opacity 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    transform: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    color: "color 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    backgroundColor: "background-color 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1)",
    border: "border 300ms cubic-bezier(0.4, 0, 0.2, 1)"
  }
}, Fn = {
  // Breakpoint values (in pixels)
  values: {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536
  },
  // Container max widths
  container: {
    xs: 444,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536
  },
  // Media query helpers
  up: {
    xs: "@media (min-width:0px)",
    sm: "@media (min-width:600px)",
    md: "@media (min-width:900px)",
    lg: "@media (min-width:1200px)",
    xl: "@media (min-width:1536px)"
  },
  down: {
    xs: "@media (max-width:599.95px)",
    sm: "@media (max-width:899.95px)",
    md: "@media (max-width:1199.95px)",
    lg: "@media (max-width:1535.95px)",
    xl: "@media (max-width:9999px)"
  },
  between: {
    "xs-sm": "@media (min-width:0px) and (max-width:899.95px)",
    "sm-md": "@media (min-width:600px) and (max-width:1199.95px)",
    "md-lg": "@media (min-width:900px) and (max-width:1535.95px)",
    "lg-xl": "@media (min-width:1200px)"
  }
}, Wn = {
  // Base z-index values
  mobileStepper: 1e3,
  fab: 1050,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500,
  // Custom z-index layers
  base: 0,
  dropdown: 1e3,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modalForeground: 1050,
  popover: 1060,
  overlay: 1070,
  max: 9999
}, ve = {
  colors: de,
  spacing: Ln,
  typography: W,
  borders: Ge,
  shadows: ne,
  transitions: Se,
  breakpoints: Fn,
  zIndex: Wn
}, Is = () => {
  const e = xs();
  return {
    // Design tokens
    tokens: ve,
    // Quick access to common tokens
    colors: ve.colors,
    spacing: ve.spacing,
    typography: ve.typography,
    borders: ve.borders,
    shadows: ve.shadows,
    transitions: ve.transitions,
    breakpoints: ve.breakpoints,
    zIndex: ve.zIndex,
    // MUI theme (for accessing theme mode, etc.)
    theme: e
  };
}, tc = (e) => ve.spacing.baseUnit * e, rc = (e, t = "standard", r = "easeInOut") => `${e} ${ve.transitions.duration[t]}ms ${ve.transitions.easing[r]}`, nc = () => {
  const { colors: e, spacing: t, typography: r, borders: n, shadows: o } = Is(), i = ["primary", "secondary", "success", "error", "warning", "info"];
  return /* @__PURE__ */ ee(me, { sx: { p: t.scale[4] }, children: [
    /* @__PURE__ */ y(fe, { variant: "h3", sx: { mb: t.scale[4] }, children: "Design Tokens Showcase" }),
    /* @__PURE__ */ ee(me, { sx: { mb: t.scale[6] }, children: [
      /* @__PURE__ */ y(fe, { variant: "h4", sx: { mb: t.scale[3] }, children: "Colors" }),
      /* @__PURE__ */ y(me, { sx: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: t.scale[2] }, children: i.map((a) => /* @__PURE__ */ ee(Je, { sx: { borderRadius: n.radius.lg }, children: [
        /* @__PURE__ */ y(me, { sx: { height: 100, bgcolor: e[a].main, display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ y(fe, { sx: { color: e[a].contrastText, fontWeight: r.fontWeight.bold }, children: a.toUpperCase() }) }),
        /* @__PURE__ */ ee(Qt, { children: [
          /* @__PURE__ */ ee(fe, { variant: "body2", children: [
            /* @__PURE__ */ y("strong", { children: "Main:" }),
            " ",
            e[a].main
          ] }),
          /* @__PURE__ */ ee(fe, { variant: "body2", children: [
            /* @__PURE__ */ y("strong", { children: "Light:" }),
            " ",
            e[a].light
          ] }),
          /* @__PURE__ */ ee(fe, { variant: "body2", children: [
            /* @__PURE__ */ y("strong", { children: "Dark:" }),
            " ",
            e[a].dark
          ] })
        ] })
      ] }, a)) })
    ] }),
    /* @__PURE__ */ ee(me, { sx: { mb: t.scale[6] }, children: [
      /* @__PURE__ */ y(fe, { variant: "h4", sx: { mb: t.scale[3] }, children: "Spacing" }),
      /* @__PURE__ */ y(me, { sx: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: t.scale[2] }, children: Object.entries(t.named).map(([a, c]) => /* @__PURE__ */ y(Je, { sx: { borderRadius: n.radius.md }, children: /* @__PURE__ */ ee(Qt, { children: [
        /* @__PURE__ */ y(me, { sx: { height: c, bgcolor: e.primary.main, mb: t.scale[1], borderRadius: n.radius.sm } }),
        /* @__PURE__ */ ee(fe, { variant: "body2", children: [
          /* @__PURE__ */ ee("strong", { children: [
            a,
            ":"
          ] }),
          " ",
          c,
          "px"
        ] })
      ] }) }, a)) })
    ] }),
    /* @__PURE__ */ ee(me, { sx: { mb: t.scale[6] }, children: [
      /* @__PURE__ */ y(fe, { variant: "h4", sx: { mb: t.scale[3] }, children: "Shadows" }),
      /* @__PURE__ */ y(me, { sx: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: t.scale[3] }, children: [0, 1, 2, 4, 6, 8, 12, 16, 24].map((a) => /* @__PURE__ */ y(Je, { sx: { height: 120, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: n.radius.lg, boxShadow: o.elevation[a] }, children: /* @__PURE__ */ ee(fe, { variant: "h6", children: [
        "Elevation ",
        a
      ] }) }, a)) })
    ] }),
    /* @__PURE__ */ ee(Je, { sx: { borderRadius: n.radius.lg, p: t.scale[4], bgcolor: e.info[50], border: `${n.width.thin}px solid ${e.info.main}` }, children: [
      /* @__PURE__ */ y(fe, { variant: "h5", sx: { mb: t.scale[2], color: e.info.dark }, children: "💡 Using Design Tokens" }),
      /* @__PURE__ */ y(fe, { variant: "body1", sx: { mb: t.scale[2] }, children: "All values are driven by tokens. Example usage:" }),
      /* @__PURE__ */ y(me, { component: "pre", sx: { p: t.scale[2], bgcolor: e.grey[900], color: e.common.white, borderRadius: n.radius.md, overflow: "auto", fontFamily: r.fontFamily.code, fontSize: r.fontSize.sm }, children: `import { useDesignTokens } from './hooks/useDesignTokens';

const { colors, spacing } = useDesignTokens();

<Box sx={{
  padding: spacing.named.md,
  backgroundColor: colors.primary.main,
}}>Content</Box>` })
    ] })
  ] });
}, oc = ({
  children: e,
  component: t,
  sx: r,
  ...n
}) => /* @__PURE__ */ y(me, { component: t, sx: r, ...n, children: e }), ic = ({
  children: e,
  elevation: t = 1,
  variant: r = "elevation",
  square: n = !1,
  sx: o
}) => /* @__PURE__ */ y(
  Eo,
  {
    elevation: t,
    variant: r,
    square: n,
    sx: o,
    children: e
  }
), Un = ko({
  mode: "light",
  toggleTheme: () => {
  }
}), Ns = () => _o(Un), ac = ({ children: e, themeOverrides: t }) => {
  const [r, n] = Xt("light"), o = () => n((a) => a === "light" ? "dark" : "light"), i = Oo(
    () => {
      const a = { ...de.primary, ...t?.primary }, c = { ...de.secondary, ...t?.secondary }, d = { ...de.success, ...t?.success }, u = { ...de.error, ...t?.error }, f = { ...de.warning, ...t?.warning }, m = { ...de.info, ...t?.info };
      return gr({
        palette: {
          mode: r,
          primary: {
            main: a.main,
            light: a.light,
            dark: a.dark,
            contrastText: a.contrastText
          },
          secondary: {
            main: c.main,
            light: c.light,
            dark: c.dark,
            contrastText: c.contrastText
          },
          success: {
            main: d.main,
            light: d.light,
            dark: d.dark,
            contrastText: d.contrastText
          },
          error: {
            main: u.main,
            light: u.light,
            dark: u.dark,
            contrastText: u.contrastText
          },
          warning: {
            main: f.main,
            light: f.light,
            dark: f.dark,
            contrastText: f.contrastText
          },
          info: {
            main: m.main,
            light: m.light,
            dark: m.dark,
            contrastText: m.contrastText
          },
          grey: de.grey,
          text: r === "light" ? { ...de.text.light, ...t?.text?.light } : { ...de.text.dark, ...t?.text?.dark },
          background: r === "light" ? { ...de.background.light, ...t?.background?.light } : { ...de.background.dark, ...t?.background?.dark },
          divider: r === "light" ? t?.divider?.light || de.divider.light : t?.divider?.dark || de.divider.dark,
          action: r === "light" ? de.action.light : de.action.dark
          // Keep complex actions default for now
        },
        typography: {
          fontFamily: W.fontFamily.primary,
          fontSize: W.fontSize.base,
          fontWeightLight: W.fontWeight.light,
          fontWeightRegular: W.fontWeight.regular,
          fontWeightMedium: W.fontWeight.medium,
          fontWeightBold: W.fontWeight.bold,
          h1: {
            fontSize: W.variants.h1.fontSize,
            fontWeight: W.variants.h1.fontWeight,
            lineHeight: W.variants.h1.lineHeight,
            letterSpacing: W.variants.h1.letterSpacing
          },
          h2: {
            fontSize: W.variants.h2.fontSize,
            fontWeight: W.variants.h2.fontWeight,
            lineHeight: W.variants.h2.lineHeight,
            letterSpacing: W.variants.h2.letterSpacing
          },
          h3: {
            fontSize: W.variants.h3.fontSize,
            fontWeight: W.variants.h3.fontWeight,
            lineHeight: W.variants.h3.lineHeight,
            letterSpacing: W.variants.h3.letterSpacing
          },
          h4: {
            fontSize: W.variants.h4.fontSize,
            fontWeight: W.variants.h4.fontWeight,
            lineHeight: W.variants.h4.lineHeight,
            letterSpacing: W.variants.h4.letterSpacing
          },
          h5: {
            fontSize: W.variants.h5.fontSize,
            fontWeight: W.variants.h5.fontWeight,
            lineHeight: W.variants.h5.lineHeight,
            letterSpacing: W.variants.h5.letterSpacing
          },
          h6: {
            fontSize: W.variants.h6.fontSize,
            fontWeight: W.variants.h6.fontWeight,
            lineHeight: W.variants.h6.lineHeight,
            letterSpacing: W.variants.h6.letterSpacing
          },
          subtitle1: W.variants.subtitle1,
          subtitle2: W.variants.subtitle2,
          body1: W.variants.body1,
          body2: W.variants.body2,
          button: W.variants.button,
          caption: W.variants.caption,
          overline: W.variants.overline
        },
        spacing: Ln.baseUnit,
        shape: {
          borderRadius: Ge.radius.md
        },
        shadows: [
          ne.elevation[0],
          ne.elevation[1],
          ne.elevation[2],
          ne.elevation[3],
          ne.elevation[4],
          ne.elevation[5],
          ne.elevation[6],
          ne.elevation[7],
          ne.elevation[8],
          ne.elevation[9],
          ne.elevation[10],
          ne.elevation[11],
          ne.elevation[12],
          ne.elevation[13],
          ne.elevation[14],
          ne.elevation[15],
          ne.elevation[16],
          ne.elevation[17],
          ne.elevation[18],
          ne.elevation[19],
          ne.elevation[20],
          ne.elevation[21],
          ne.elevation[22],
          ne.elevation[23],
          ne.elevation[24]
        ],
        transitions: {
          duration: {
            shortest: Se.duration.shortest,
            shorter: Se.duration.shorter,
            short: Se.duration.short,
            standard: Se.duration.standard,
            complex: Se.duration.complex,
            enteringScreen: Se.duration.enteringScreen,
            leavingScreen: Se.duration.leavingScreen
          },
          easing: {
            easeInOut: Se.easing.easeInOut,
            easeOut: Se.easing.easeOut,
            easeIn: Se.easing.easeIn,
            sharp: Se.easing.sharp
          }
        },
        breakpoints: {
          values: Fn.values
        },
        zIndex: Wn,
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: Ge.component.button.radius,
                textTransform: "none"
              }
            }
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: Ge.component.card.radius
              }
            }
          },
          MuiDialog: {
            styleOverrides: {
              paper: {
                borderRadius: Ge.component.dialog.radius
              }
            }
          },
          MuiTextField: {
            styleOverrides: {
              root: {
                "& .MuiOutlinedInput-root": {
                  borderRadius: Ge.component.input.radius
                }
              }
            }
          }
        }
      });
    },
    [r, t]
  );
  return /* @__PURE__ */ y(Un.Provider, { value: { mode: r, toggleTheme: o }, children: /* @__PURE__ */ ee(Ms, { theme: i, children: [
    /* @__PURE__ */ y(wo, {}),
    e
  ] }) });
}, Ds = Mt(/* @__PURE__ */ y("path", {
  d: "M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5M2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1m18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1M11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1m0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1M5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0z"
}), "LightMode"), Vs = Mt(/* @__PURE__ */ y("path", {
  d: "M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1"
}), "DarkMode"), sc = () => {
  const { mode: e, toggleTheme: t } = Ns();
  return /* @__PURE__ */ y($o, { title: `Switch to ${e === "light" ? "dark" : "light"} mode`, children: /* @__PURE__ */ y(ln, { onClick: t, color: "inherit", children: e === "light" ? /* @__PURE__ */ y(Vs, {}) : /* @__PURE__ */ y(Ds, {}) }) });
};
export {
  Us as Accordion,
  oc as Box,
  Ws as Button,
  Ys as Card,
  Hs as Checkbox,
  Gs as Dialog,
  Ks as Input,
  ac as MyThemeProvider,
  ic as Paper,
  qs as RadioButton,
  Qs as Select,
  Xs as SideNav,
  Js as Skeleton,
  Zs as Snackbar,
  sc as ThemeToggle,
  ec as Toggle,
  nc as TokenShowcase,
  qt as Typography,
  Ge as borderTokens,
  Fn as breakpointTokens,
  de as colorTokens,
  rc as createTransition,
  ve as designTokens,
  tc as getSpacing,
  ne as shadowTokens,
  Ln as spacingTokens,
  Se as transitionTokens,
  W as typographyTokens,
  Is as useDesignTokens,
  Ns as useThemeMode,
  Wn as zIndexTokens
};
