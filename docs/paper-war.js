//#region \0rolldown/runtime.js
var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), t = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) if (n(c) !== null) m = !0, S || (S = !0, E());
		else {
			var t = n(l);
			t !== null && re(x, t.startTime - e);
		}
	}
	var S = !1, C = -1, w = 5, ee = -1;
	function T() {
		return g ? !0 : !(e.unstable_now() - ee < w);
	}
	function te() {
		if (g = !1, S) {
			var t = e.unstable_now();
			ee = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && T());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && re(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? E() : S = !1;
			}
		}
	}
	var E;
	if (typeof y == "function") E = function() {
		y(te);
	};
	else if (typeof MessageChannel < "u") {
		var D = new MessageChannel(), ne = D.port2;
		D.port1.onmessage = te, E = function() {
			ne.postMessage(null);
		};
	} else E = function() {
		_(te, 0);
	};
	function re(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, re(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, E()))), r;
	}, e.unstable_shouldYield = T, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), n = /* @__PURE__ */ e(((e, n) => {
	n.exports = t();
})), r = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, ee = Object.prototype.hasOwnProperty;
	function T(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function te(e, t) {
		return T(e.type, t, e.props);
	}
	function E(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function D(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var ne = /\/+/g;
	function re(e, t) {
		return typeof e == "object" && e && e.key != null ? D("" + e.key) : t.toString(36);
	}
	function ie(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function ae(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ae(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + re(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(ne, "$&/") + "/"), ae(o, r, i, "", function(e) {
			return e;
		})) : o != null && (E(o) && (o = te(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ne, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + re(a, u), c += ae(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + re(a, u++), c += ae(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ae(ie(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function oe(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ae(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function se(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var O = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, k = {
		map: oe,
		forEach: function(e, t, n) {
			oe(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return oe(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return oe(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!E(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = k, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !ee.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return T(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) ee.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return T(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = E, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: se
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = w.T, n = {};
		w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, O);
		} catch (e) {
			O(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.2.6";
})), i = /* @__PURE__ */ e(((e, t) => {
	t.exports = r();
})), a = /* @__PURE__ */ e(((e) => {
	var t = i();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var a = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for("react.portal");
	function s(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: o,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function l(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return s(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = c.T, n = a.p;
		try {
			if (c.T = null, a.p = 2, e) return e();
		} finally {
			c.T = t, a.p = n, a.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, a.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && a.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin), i = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? a.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o
			}) : n === "script" && a.d.X(e, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") if (typeof t == "object" && t) {
			if (t.as == null || t.as === "script") {
				var n = l(t.as, t.crossOrigin);
				a.d.M(e, {
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		} else t ?? a.d.M(e);
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin);
			a.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") if (t) {
			var n = l(t.as, t.crossOrigin);
			a.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0
			});
		} else a.d.m(e);
	}, e.requestFormReset = function(e) {
		a.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return c.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return c.H.useHostTransitionStatus();
	}, e.version = "19.2.6";
})), o = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = a();
})), s = /* @__PURE__ */ e(((e) => {
	var t = n(), r = i(), a = o();
	function s(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function c(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function l(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function u(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function f(e) {
		if (l(e) !== e) throw Error(s(188));
	}
	function p(e) {
		var t = e.alternate;
		if (!t) {
			if (t = l(e), t === null) throw Error(s(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var a = i.alternate;
			if (a === null) {
				if (r = i.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === a.child) {
				for (a = i.child; a;) {
					if (a === n) return f(i), e;
					if (a === r) return f(i), t;
					a = a.sibling;
				}
				throw Error(s(188));
			}
			if (n.return !== r.return) n = i, r = a;
			else {
				for (var o = !1, c = i.child; c;) {
					if (c === n) {
						o = !0, n = i, r = a;
						break;
					}
					if (c === r) {
						o = !0, r = i, n = a;
						break;
					}
					c = c.sibling;
				}
				if (!o) {
					for (c = a.child; c;) {
						if (c === n) {
							o = !0, n = a, r = i;
							break;
						}
						if (c === r) {
							o = !0, r = a, n = i;
							break;
						}
						c = c.sibling;
					}
					if (!o) throw Error(s(189));
				}
			}
			if (n.alternate !== r) throw Error(s(190));
		}
		if (n.tag !== 3) throw Error(s(188));
		return n.stateNode.current === n ? e : t;
	}
	function m(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = m(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var h = Object.assign, g = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), C = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), T = Symbol.for("react.suspense_list"), te = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), D = Symbol.for("react.activity"), ne = Symbol.for("react.memo_cache_sentinel"), re = Symbol.iterator;
	function ie(e) {
		return typeof e != "object" || !e ? null : (e = re && e[re] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var ae = Symbol.for("react.client.reference");
	function oe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ae ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case ee: return "Suspense";
			case T: return "SuspenseList";
			case D: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case C: return e.displayName || "Context";
			case S: return (e._context.displayName || "Context") + ".Consumer";
			case w:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case te: return t = e.displayName || null, t === null ? oe(e.type) || "Memo" : t;
			case E:
				t = e._payload, e = e._init;
				try {
					return oe(e(t));
				} catch {}
		}
		return null;
	}
	var se = Array.isArray, O = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, k = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, le = [], ue = -1;
	function de(e) {
		return { current: e };
	}
	function A(e) {
		0 > ue || (e.current = le[ue], le[ue] = null, ue--);
	}
	function j(e, t) {
		ue++, le[ue] = e.current, e.current = t;
	}
	var M = de(null), fe = de(null), pe = de(null), me = de(null);
	function he(e, t) {
		switch (j(pe, t), j(fe, e), j(M, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Vd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Vd(t), e = Hd(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		A(M), j(M, e);
	}
	function ge() {
		A(M), A(fe), A(pe);
	}
	function _e(e) {
		e.memoizedState !== null && j(me, e);
		var t = M.current, n = Hd(t, e.type);
		t !== n && (j(fe, e), j(M, n));
	}
	function ve(e) {
		fe.current === e && (A(M), A(fe)), me.current === e && (A(me), Qf._currentValue = ce);
	}
	var ye, be;
	function N(e) {
		if (ye === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ye = t && t[1] || "", be = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + ye + e + be;
	}
	var xe = !1;
	function Se(e, t) {
		if (!e || xe) return "";
		xe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			xe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? N(n) : "";
	}
	function Ce(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return N(e.type);
			case 16: return N("Lazy");
			case 13: return e.child !== t && t !== null ? N("Suspense Fallback") : N("Suspense");
			case 19: return N("SuspenseList");
			case 0:
			case 15: return Se(e.type, !1);
			case 11: return Se(e.type.render, !1);
			case 1: return Se(e.type, !0);
			case 31: return N("Activity");
			default: return "";
		}
	}
	function P(e) {
		try {
			var t = "", n = null;
			do
				t += Ce(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var F = Object.prototype.hasOwnProperty, I = t.unstable_scheduleCallback, we = t.unstable_cancelCallback, Te = t.unstable_shouldYield, Ee = t.unstable_requestPaint, De = t.unstable_now, Oe = t.unstable_getCurrentPriorityLevel, ke = t.unstable_ImmediatePriority, Ae = t.unstable_UserBlockingPriority, je = t.unstable_NormalPriority, Me = t.unstable_LowPriority, Ne = t.unstable_IdlePriority, Pe = t.log, Fe = t.unstable_setDisableYieldValue, Ie = null, Le = null;
	function Re(e) {
		if (typeof Pe == "function" && Fe(e), Le && typeof Le.setStrictMode == "function") try {
			Le.setStrictMode(Ie, e);
		} catch {}
	}
	var ze = Math.clz32 ? Math.clz32 : He, Be = Math.log, Ve = Math.LN2;
	function He(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Be(e) / Ve | 0) | 0;
	}
	var Ue = 256, L = 262144, We = 4194304;
	function Ge(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function R(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ge(n))) : i = Ge(o) : i = Ge(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ge(n))) : i = Ge(o)) : i = Ge(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function z(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function B(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function Ke() {
		var e = We;
		return We <<= 1, !(We & 62914560) && (We = 4194304), e;
	}
	function qe(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Je(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Ye(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - ze(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Xe(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Xe(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ze(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function Ze(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ze(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Qe(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : $e(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function $e(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function et(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function tt() {
		var e = k.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function nt(e, t) {
		var n = k.p;
		try {
			return k.p = e, t();
		} finally {
			k.p = n;
		}
	}
	var rt = Math.random().toString(36).slice(2), it = "__reactFiber$" + rt, at = "__reactProps$" + rt, ot = "__reactContainer$" + rt, st = "__reactEvents$" + rt, ct = "__reactListeners$" + rt, lt = "__reactHandles$" + rt, ut = "__reactResources$" + rt, dt = "__reactMarker$" + rt;
	function ft(e) {
		delete e[it], delete e[at], delete e[st], delete e[ct], delete e[lt];
	}
	function pt(e) {
		var t = e[it];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[ot] || n[it]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = df(e); e !== null;) {
					if (n = e[it]) return n;
					e = df(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function mt(e) {
		if (e = e[it] || e[ot]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function ht(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(s(33));
	}
	function gt(e) {
		var t = e[ut];
		return t ||= e[ut] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function V(e) {
		e[dt] = !0;
	}
	var _t = /* @__PURE__ */ new Set(), vt = {};
	function yt(e, t) {
		bt(e, t), bt(e + "Capture", t);
	}
	function bt(e, t) {
		for (vt[e] = t, e = 0; e < t.length; e++) _t.add(t[e]);
	}
	var xt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), St = {}, H = {};
	function Ct(e) {
		return F.call(H, e) ? !0 : F.call(St, e) ? !1 : xt.test(e) ? H[e] = !0 : (St[e] = !0, !1);
	}
	function wt(e, t, n) {
		if (Ct(t)) if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
					e.removeAttribute(t);
					return;
				case "boolean":
					var r = t.toLowerCase().slice(0, 5);
					if (r !== "data-" && r !== "aria-") {
						e.removeAttribute(t);
						return;
					}
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Tt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Et(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function Dt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Ot(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function kt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function At(e) {
		if (!e._valueTracker) {
			var t = Ot(e) ? "checked" : "value";
			e._valueTracker = kt(e, t, "" + e[t]);
		}
	}
	function jt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Ot(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function Mt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Nt = /[\n"\\]/g;
	function Pt(e) {
		return e.replace(Nt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Ft(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Dt(t)) : e.value !== "" + Dt(t) && (e.value = "" + Dt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Lt(e, o, Dt(n)) : Lt(e, o, Dt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Dt(s) : e.removeAttribute("name");
	}
	function It(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				At(e);
				return;
			}
			n = n == null ? "" : "" + Dt(n), t = t == null ? n : "" + Dt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), At(e);
	}
	function Lt(e, t, n) {
		t === "number" && Mt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Rt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Dt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function zt(e, t, n) {
		if (t != null && (t = "" + Dt(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + Dt(n);
	}
	function Bt(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(s(92));
				if (se(r)) {
					if (1 < r.length) throw Error(s(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Dt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), At(e);
	}
	function Vt(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Ht = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Ut(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Ht.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Wt(e, t, n) {
		if (t != null && typeof t != "object") throw Error(s(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && Ut(e, i, r);
		} else for (var a in t) t.hasOwnProperty(a) && Ut(e, a, t[a]);
	}
	function Gt(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var Kt = new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), qt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Jt(e) {
		return qt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function U() {}
	var Yt = null;
	function Xt(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Zt = null, Qt = null;
	function $t(e) {
		var t = mt(e);
		if (t && (e = t.stateNode)) {
			var n = e[at] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Ft(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Pt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[at] || null;
								if (!i) throw Error(s(90));
								Ft(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && jt(r);
					}
					break a;
				case "textarea":
					zt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Rt(e, !!n.multiple, t, !1);
			}
		}
	}
	var en = !1;
	function tn(e, t, n) {
		if (en) return e(t, n);
		en = !0;
		try {
			return e(t);
		} finally {
			if (en = !1, (Zt !== null || Qt !== null) && (bu(), Zt && (t = Zt, e = Qt, Qt = Zt = null, $t(t), e))) for (t = 0; t < e.length; t++) $t(e[t]);
		}
	}
	function nn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[at] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(s(231, t, typeof n));
		return n;
	}
	var rn = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), an = !1;
	if (rn) try {
		var on = {};
		Object.defineProperty(on, "passive", { get: function() {
			an = !0;
		} }), window.addEventListener("test", on, on), window.removeEventListener("test", on, on);
	} catch {
		an = !1;
	}
	var sn = null, cn = null, ln = null;
	function un() {
		if (ln) return ln;
		var e, t = cn, n = t.length, r, i = "value" in sn ? sn.value : sn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ln = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function dn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function fn() {
		return !0;
	}
	function pn() {
		return !1;
	}
	function mn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? fn : pn, this.isPropagationStopped = pn, this;
		}
		return h(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = fn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = fn);
			},
			persist: function() {},
			isPersistent: fn
		}), t;
	}
	var hn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, gn = mn(hn), _n = h({}, hn, {
		view: 0,
		detail: 0
	}), vn = mn(_n), yn, bn, xn, Sn = h({}, _n, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Nn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== xn && (xn && e.type === "mousemove" ? (yn = e.screenX - xn.screenX, bn = e.screenY - xn.screenY) : bn = yn = 0, xn = e), yn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : bn;
		}
	}), Cn = mn(Sn), wn = mn(h({}, Sn, { dataTransfer: 0 })), Tn = mn(h({}, _n, { relatedTarget: 0 })), En = mn(h({}, hn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Dn = mn(h({}, hn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), On = mn(h({}, hn, { data: 0 })), kn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, An = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, jn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Mn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = jn[e]) ? !!t[e] : !1;
	}
	function Nn() {
		return Mn;
	}
	var Pn = mn(h({}, _n, {
		key: function(e) {
			if (e.key) {
				var t = kn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = dn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? An[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Nn,
		charCode: function(e) {
			return e.type === "keypress" ? dn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? dn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Fn = mn(h({}, Sn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), In = mn(h({}, _n, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Nn
	})), Ln = mn(h({}, hn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Rn = mn(h({}, Sn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), zn = mn(h({}, hn, {
		newState: 0,
		oldState: 0
	})), Bn = [
		9,
		13,
		27,
		32
	], Vn = rn && "CompositionEvent" in window, Hn = null;
	rn && "documentMode" in document && (Hn = document.documentMode);
	var Un = rn && "TextEvent" in window && !Hn, Wn = rn && (!Vn || Hn && 8 < Hn && 11 >= Hn), Gn = " ", Kn = !1;
	function qn(e, t) {
		switch (e) {
			case "keyup": return Bn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Jn(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Yn = !1;
	function Xn(e, t) {
		switch (e) {
			case "compositionend": return Jn(t);
			case "keypress": return t.which === 32 ? (Kn = !0, Gn) : null;
			case "textInput": return e = t.data, e === Gn && Kn ? null : e;
			default: return null;
		}
	}
	function Zn(e, t) {
		if (Yn) return e === "compositionend" || !Vn && qn(e, t) ? (e = un(), ln = cn = sn = null, Yn = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Wn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Qn = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function $n(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Qn[e.type] : t === "textarea";
	}
	function er(e, t, n, r) {
		Zt ? Qt ? Qt.push(r) : Qt = [r] : Zt = r, t = Ed(t, "onChange"), 0 < t.length && (n = new gn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var tr = null, nr = null;
	function rr(e) {
		yd(e, 0);
	}
	function ir(e) {
		if (jt(ht(e))) return e;
	}
	function ar(e, t) {
		if (e === "change") return t;
	}
	var or = !1;
	if (rn) {
		var sr;
		if (rn) {
			var cr = "oninput" in document;
			if (!cr) {
				var lr = document.createElement("div");
				lr.setAttribute("oninput", "return;"), cr = typeof lr.oninput == "function";
			}
			sr = cr;
		} else sr = !1;
		or = sr && (!document.documentMode || 9 < document.documentMode);
	}
	function ur() {
		tr && (tr.detachEvent("onpropertychange", dr), nr = tr = null);
	}
	function dr(e) {
		if (e.propertyName === "value" && ir(nr)) {
			var t = [];
			er(t, nr, e, Xt(e)), tn(rr, t);
		}
	}
	function fr(e, t, n) {
		e === "focusin" ? (ur(), tr = t, nr = n, tr.attachEvent("onpropertychange", dr)) : e === "focusout" && ur();
	}
	function pr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ir(nr);
	}
	function mr(e, t) {
		if (e === "click") return ir(t);
	}
	function hr(e, t) {
		if (e === "input" || e === "change") return ir(t);
	}
	function gr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var _r = typeof Object.is == "function" ? Object.is : gr;
	function vr(e, t) {
		if (_r(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!F.call(t, i) || !_r(e[i], t[i])) return !1;
		}
		return !0;
	}
	function yr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function br(e, t) {
		var n = yr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = yr(n);
		}
	}
	function xr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Sr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Mt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Mt(e.document);
		}
		return t;
	}
	function Cr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var wr = rn && "documentMode" in document && 11 >= document.documentMode, Tr = null, Er = null, Dr = null, Or = !1;
	function kr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Or || Tr == null || Tr !== Mt(r) || (r = Tr, "selectionStart" in r && Cr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Dr && vr(Dr, r) || (Dr = r, r = Ed(Er, "onSelect"), 0 < r.length && (t = new gn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Tr)));
	}
	function Ar(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var jr = {
		animationend: Ar("Animation", "AnimationEnd"),
		animationiteration: Ar("Animation", "AnimationIteration"),
		animationstart: Ar("Animation", "AnimationStart"),
		transitionrun: Ar("Transition", "TransitionRun"),
		transitionstart: Ar("Transition", "TransitionStart"),
		transitioncancel: Ar("Transition", "TransitionCancel"),
		transitionend: Ar("Transition", "TransitionEnd")
	}, Mr = {}, Nr = {};
	rn && (Nr = document.createElement("div").style, "AnimationEvent" in window || (delete jr.animationend.animation, delete jr.animationiteration.animation, delete jr.animationstart.animation), "TransitionEvent" in window || delete jr.transitionend.transition);
	function Pr(e) {
		if (Mr[e]) return Mr[e];
		if (!jr[e]) return e;
		var t = jr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Nr) return Mr[e] = t[n];
		return e;
	}
	var Fr = Pr("animationend"), Ir = Pr("animationiteration"), Lr = Pr("animationstart"), Rr = Pr("transitionrun"), zr = Pr("transitionstart"), Br = Pr("transitioncancel"), Vr = Pr("transitionend"), Hr = /* @__PURE__ */ new Map(), Ur = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Ur.push("scrollEnd");
	function Wr(e, t) {
		Hr.set(e, t), yt(t, [e]);
	}
	var Gr = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Kr = [], qr = 0, Jr = 0;
	function Yr() {
		for (var e = qr, t = Jr = qr = 0; t < e;) {
			var n = Kr[t];
			Kr[t++] = null;
			var r = Kr[t];
			Kr[t++] = null;
			var i = Kr[t];
			Kr[t++] = null;
			var a = Kr[t];
			if (Kr[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && $r(n, i, a);
		}
	}
	function Xr(e, t, n, r) {
		Kr[qr++] = e, Kr[qr++] = t, Kr[qr++] = n, Kr[qr++] = r, Jr |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Zr(e, t, n, r) {
		return Xr(e, t, n, r), ei(e);
	}
	function Qr(e, t) {
		return Xr(e, null, null, t), ei(e);
	}
	function $r(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ze(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ei(e) {
		if (50 < du) throw du = 0, fu = null, Error(s(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var ti = {};
	function ni(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ri(e, t, n, r) {
		return new ni(e, t, n, r);
	}
	function ii(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function ai(e, t) {
		var n = e.alternate;
		return n === null ? (n = ri(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function oi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function si(e, t, n, r, i, a) {
		var o = 0;
		if (r = e, typeof e == "function") ii(e) && (o = 1);
		else if (typeof e == "string") o = Uf(e, n, M.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case D: return e = ri(31, n, t, i), e.elementType = D, e.lanes = a, e;
			case y: return ci(n.children, i, a, t);
			case b:
				o = 8, i |= 24;
				break;
			case x: return e = ri(12, n, t, i | 2), e.elementType = x, e.lanes = a, e;
			case ee: return e = ri(13, n, t, i), e.elementType = ee, e.lanes = a, e;
			case T: return e = ri(19, n, t, i), e.elementType = T, e.lanes = a, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case C:
						o = 10;
						break a;
					case S:
						o = 9;
						break a;
					case w:
						o = 11;
						break a;
					case te:
						o = 14;
						break a;
					case E:
						o = 16, r = null;
						break a;
				}
				o = 29, n = Error(s(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ri(o, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function ci(e, t, n, r) {
		return e = ri(7, e, r, t), e.lanes = n, e;
	}
	function li(e, t, n) {
		return e = ri(6, e, null, t), e.lanes = n, e;
	}
	function ui(e) {
		var t = ri(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function di(e, t, n) {
		return t = ri(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var fi = /* @__PURE__ */ new WeakMap();
	function pi(e, t) {
		if (typeof e == "object" && e) {
			var n = fi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: P(t)
			}, fi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: P(t)
		};
	}
	var mi = [], hi = 0, gi = null, _i = 0, vi = [], yi = 0, bi = null, xi = 1, Si = "";
	function Ci(e, t) {
		mi[hi++] = _i, mi[hi++] = gi, gi = e, _i = t;
	}
	function wi(e, t, n) {
		vi[yi++] = xi, vi[yi++] = Si, vi[yi++] = bi, bi = e;
		var r = xi;
		e = Si;
		var i = 32 - ze(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ze(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, xi = 1 << 32 - ze(t) + i | n << i | r, Si = a + e;
		} else xi = 1 << a | n << i | r, Si = e;
	}
	function Ti(e) {
		e.return !== null && (Ci(e, 1), wi(e, 1, 0));
	}
	function Ei(e) {
		for (; e === gi;) gi = mi[--hi], mi[hi] = null, _i = mi[--hi], mi[hi] = null;
		for (; e === bi;) bi = vi[--yi], vi[yi] = null, Si = vi[--yi], vi[yi] = null, xi = vi[--yi], vi[yi] = null;
	}
	function Di(e, t) {
		vi[yi++] = xi, vi[yi++] = Si, vi[yi++] = bi, xi = t.id, Si = t.overflow, bi = e;
	}
	var Oi = null, ki = null, W = !1, Ai = null, ji = !1, Mi = Error(s(519));
	function Ni(e) {
		throw zi(pi(Error(s(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Mi;
	}
	function Pi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[it] = e, t[at] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < _d.length; n++) Q(_d[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), It(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), Bt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Md(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = U), t = !0) : t = !1, t || Ni(e, !0);
	}
	function Fi(e) {
		for (Oi = e.return; Oi;) switch (Oi.tag) {
			case 5:
			case 31:
			case 13:
				ji = !1;
				return;
			case 27:
			case 3:
				ji = !0;
				return;
			default: Oi = Oi.return;
		}
	}
	function Ii(e) {
		if (e !== Oi) return !1;
		if (!W) return Fi(e), W = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Ud(e.type, e.memoizedProps)), n = !n), n && ki && Ni(e), Fi(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
			ki = uf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
			ki = uf(e);
		} else t === 27 ? (t = ki, Zd(e.type) ? (e = lf, lf = null, ki = e) : ki = t) : ki = Oi ? cf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Li() {
		ki = Oi = null, W = !1;
	}
	function Ri() {
		var e = Ai;
		return e !== null && (Zl === null ? Zl = e : Zl.push.apply(Zl, e), Ai = null), e;
	}
	function zi(e) {
		Ai === null ? Ai = [e] : Ai.push(e);
	}
	var Bi = de(null), Vi = null, Hi = null;
	function Ui(e, t, n) {
		j(Bi, t._currentValue), t._currentValue = n;
	}
	function Wi(e) {
		e._currentValue = Bi.current, A(Bi);
	}
	function Gi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Ki(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var a = i.dependencies;
			if (a !== null) {
				var o = i.child;
				a = a.firstContext;
				a: for (; a !== null;) {
					var c = a;
					a = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						a.lanes |= n, c = a.alternate, c !== null && (c.lanes |= n), Gi(a.return, n, e), r || (o = null);
						break a;
					}
					a = c.next;
				}
			} else if (i.tag === 18) {
				if (o = i.return, o === null) throw Error(s(341));
				o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Gi(o, n, e), o = null;
			} else o = i.child;
			if (o !== null) o.return = i;
			else for (o = i; o !== null;) {
				if (o === e) {
					o = null;
					break;
				}
				if (i = o.sibling, i !== null) {
					i.return = o.return, o = i;
					break;
				}
				o = o.return;
			}
			i = o;
		}
	}
	function qi(e, t, n, r) {
		e = null;
		for (var i = t, a = !1; i !== null;) {
			if (!a) {
				if (i.flags & 524288) a = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var o = i.alternate;
				if (o === null) throw Error(s(387));
				if (o = o.memoizedProps, o !== null) {
					var c = i.type;
					_r(i.pendingProps.value, o.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === me.current) {
				if (o = i.alternate, o === null) throw Error(s(387));
				o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			i = i.return;
		}
		e !== null && Ki(t, e, n, r), t.flags |= 262144;
	}
	function Ji(e) {
		for (e = e.firstContext; e !== null;) {
			if (!_r(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Yi(e) {
		Vi = e, Hi = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Xi(e) {
		return Qi(Vi, e);
	}
	function Zi(e, t) {
		return Vi === null && Yi(e), Qi(e, t);
	}
	function Qi(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Hi === null) {
			if (e === null) throw Error(s(308));
			Hi = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Hi = Hi.next = t;
		return n;
	}
	var $i = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, ea = t.unstable_scheduleCallback, ta = t.unstable_NormalPriority, na = {
		$$typeof: C,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ra() {
		return {
			controller: new $i(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ia(e) {
		e.refCount--, e.refCount === 0 && ea(ta, function() {
			e.controller.abort();
		});
	}
	var aa = null, oa = 0, sa = 0, ca = null;
	function la(e, t) {
		if (aa === null) {
			var n = aa = [];
			oa = 0, sa = dd(), ca = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return oa++, t.then(ua, ua), t;
	}
	function ua() {
		if (--oa === 0 && aa !== null) {
			ca !== null && (ca.status = "fulfilled");
			var e = aa;
			aa = null, sa = 0, ca = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function da(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var fa = O.S;
	O.S = function(e, t) {
		eu = De(), typeof t == "object" && t && typeof t.then == "function" && la(e, t), fa !== null && fa(e, t);
	};
	var pa = de(null);
	function ma() {
		var e = pa.current;
		return e === null ? Rl.pooledCache : e;
	}
	function ha(e, t) {
		t === null ? j(pa, pa.current) : j(pa, t.pool);
	}
	function ga() {
		var e = ma();
		return e === null ? null : {
			parent: na._currentValue,
			pool: e
		};
	}
	var _a = Error(s(460)), va = Error(s(474)), ya = Error(s(542)), ba = { then: function() {} };
	function xa(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Sa(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(U, U), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ea(e), e;
			default:
				if (typeof t.status == "string") t.then(U, U);
				else {
					if (e = Rl, e !== null && 100 < e.shellSuspendCounter) throw Error(s(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Ea(e), e;
				}
				throw wa = t, _a;
		}
	}
	function Ca(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (wa = e, _a) : e;
		}
	}
	var wa = null;
	function Ta() {
		if (wa === null) throw Error(s(459));
		var e = wa;
		return wa = null, e;
	}
	function Ea(e) {
		if (e === _a || e === ya) throw Error(s(483));
	}
	var Da = null, Oa = 0;
	function ka(e) {
		var t = Oa;
		return Oa += 1, Da === null && (Da = []), Sa(Da, e, t);
	}
	function Aa(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function ja(e, t) {
		throw t.$$typeof === g ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Ma(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = ai(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function o(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = li(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === E && Ca(a) === t.type) ? (t = i(t, n.props), Aa(t, n), t.return = e, t) : (t = si(n.type, n.key, n.props, null, e.mode, r), Aa(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = di(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = ci(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = li("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = si(t.type, t.key, t.props, null, e.mode, n), Aa(n, t), n.return = e, n;
					case v: return t = di(t, e.mode, n), t.return = e, t;
					case E: return t = Ca(t), f(e, t, n);
				}
				if (se(t) || ie(t)) return t = ci(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, ka(t), n);
				if (t.$$typeof === C) return f(e, Zi(e, t), n);
				ja(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case _: return n.key === i ? l(e, t, n, r) : null;
					case v: return n.key === i ? u(e, t, n, r) : null;
					case E: return n = Ca(n), p(e, t, n, r);
				}
				if (se(n) || ie(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, ka(n), r);
				if (n.$$typeof === C) return p(e, t, Zi(e, n), r);
				ja(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case E: return r = Ca(r), m(e, t, n, r, i);
				}
				if (se(r) || ie(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, ka(r), i);
				if (r.$$typeof === C) return m(e, t, n, Zi(t, r), i);
				ja(t, r);
			}
			return null;
		}
		function h(i, o, s, c) {
			for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), W && Ci(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
				return W && Ci(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), W && Ci(i, h), l;
		}
		function g(i, o, c, l) {
			if (c == null) throw Error(s(151));
			for (var u = null, d = null, h = o, g = o = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), o = a(y, o, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), W && Ci(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
				return W && Ci(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), W && Ci(i, g), u;
		}
		function b(e, r, a, c) {
			if (typeof a == "object" && a && a.type === y && a.key === null && (a = a.props.children), typeof a == "object" && a) {
				switch (a.$$typeof) {
					case _:
						a: {
							for (var l = a.key; r !== null;) {
								if (r.key === l) {
									if (l = a.type, l === y) {
										if (r.tag === 7) {
											n(e, r.sibling), c = i(r, a.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === E && Ca(l) === r.type) {
										n(e, r.sibling), c = i(r, a.props), Aa(c, a), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							a.type === y ? (c = ci(a.props.children, e.mode, c, a.key), c.return = e, e = c) : (c = si(a.type, a.key, a.props, null, e.mode, c), Aa(c, a), c.return = e, e = c);
						}
						return o(e);
					case v:
						a: {
							for (l = a.key; r !== null;) {
								if (r.key === l) if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
									n(e, r.sibling), c = i(r, a.children || []), c.return = e, e = c;
									break a;
								} else {
									n(e, r);
									break;
								}
								else t(e, r);
								r = r.sibling;
							}
							c = di(a, e.mode, c), c.return = e, e = c;
						}
						return o(e);
					case E: return a = Ca(a), b(e, r, a, c);
				}
				if (se(a)) return h(e, r, a, c);
				if (ie(a)) {
					if (l = ie(a), typeof l != "function") throw Error(s(150));
					return a = l.call(a), g(e, r, a, c);
				}
				if (typeof a.then == "function") return b(e, r, ka(a), c);
				if (a.$$typeof === C) return b(e, r, Zi(e, a), c);
				ja(e, a);
			}
			return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, a), c.return = e, e = c) : (n(e, r), c = li(a, e.mode, c), c.return = e, e = c), o(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Oa = 0;
				var i = b(e, t, n, r);
				return Da = null, i;
			} catch (t) {
				if (t === _a || t === ya) throw t;
				var a = ri(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Na = Ma(!0), Pa = Ma(!1), Fa = !1;
	function Ia(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function La(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Ra(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function za(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, q & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ei(e), $r(e, null, n), t;
		}
		return Xr(e, r, t, n), ei(e);
	}
	function Ba(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Ze(e, n);
		}
	}
	function Va(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
			return;
		}
		e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Ha = !1;
	function Ua() {
		if (Ha) {
			var e = ca;
			if (e !== null) throw e;
		}
	}
	function Wa(e, t, n, r) {
		Ha = !1;
		var i = e.updateQueue;
		Fa = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === sa && (Ha = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (m = g.payload, typeof m == "function") {
									d = m.call(_, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = g.payload, f = typeof m == "function" ? m.call(_, d, f) : m, f == null) break a;
								d = h({}, d, f);
								break a;
							case 2: Fa = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Gl |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Ga(e, t) {
		if (typeof e != "function") throw Error(s(191, e));
		e.call(t);
	}
	function Ka(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Ga(n[e], t);
	}
	var qa = de(null), Ja = de(0);
	function Ya(e, t) {
		e = Ul, j(Ja, e), j(qa, t), Ul = e | t.baseLanes;
	}
	function Xa() {
		j(Ja, Ul), j(qa, qa.current);
	}
	function Za() {
		Ul = Ja.current, A(qa), A(Ja);
	}
	var Qa = de(null), $a = null;
	function eo(e) {
		var t = e.alternate;
		j(ao, ao.current & 1), j(Qa, e), $a === null && (t === null || qa.current !== null || t.memoizedState !== null) && ($a = e);
	}
	function to(e) {
		j(ao, ao.current), j(Qa, e), $a === null && ($a = e);
	}
	function no(e) {
		e.tag === 22 ? (j(ao, ao.current), j(Qa, e), $a === null && ($a = e)) : ro(e);
	}
	function ro() {
		j(ao, ao.current), j(Qa, Qa.current);
	}
	function io(e) {
		A(Qa), $a === e && ($a = null), A(ao);
	}
	var ao = de(0);
	function oo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || af(n) || of(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var so = 0, G = null, K = null, co = null, lo = !1, uo = !1, fo = !1, po = 0, mo = 0, ho = null, go = 0;
	function _o() {
		throw Error(s(321));
	}
	function vo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!_r(e[n], t[n])) return !1;
		return !0;
	}
	function yo(e, t, n, r, i, a) {
		return so = a, G = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, O.H = e === null || e.memoizedState === null ? Is : Ls, fo = !1, a = n(r, i), fo = !1, uo && (a = xo(t, n, r, i)), bo(e), a;
	}
	function bo(e) {
		O.H = Fs;
		var t = K !== null && K.next !== null;
		if (so = 0, co = K = G = null, lo = !1, mo = 0, ho = null, t) throw Error(s(300));
		e === null || ec || (e = e.dependencies, e !== null && Ji(e) && (ec = !0));
	}
	function xo(e, t, n, r) {
		G = e;
		var i = 0;
		do {
			if (uo && (ho = null), mo = 0, uo = !1, 25 <= i) throw Error(s(301));
			if (i += 1, co = K = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			O.H = Rs, a = t(n, r);
		} while (uo);
		return a;
	}
	function So() {
		var e = O.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ko(t) : t, e = e.useState()[0], (K === null ? null : K.memoizedState) !== e && (G.flags |= 1024), t;
	}
	function Co() {
		var e = po !== 0;
		return po = 0, e;
	}
	function wo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function To(e) {
		if (lo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			lo = !1;
		}
		so = 0, co = K = G = null, uo = !1, mo = po = 0, ho = null;
	}
	function Eo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return co === null ? G.memoizedState = co = e : co = co.next = e, co;
	}
	function Do() {
		if (K === null) {
			var e = G.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = K.next;
		var t = co === null ? G.memoizedState : co.next;
		if (t !== null) co = t, K = e;
		else {
			if (e === null) throw G.alternate === null ? Error(s(467)) : Error(s(310));
			K = e, e = {
				memoizedState: K.memoizedState,
				baseState: K.baseState,
				baseQueue: K.baseQueue,
				queue: K.queue,
				next: null
			}, co === null ? G.memoizedState = co = e : co = co.next = e;
		}
		return co;
	}
	function Oo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ko(e) {
		var t = mo;
		return mo += 1, ho === null && (ho = []), e = Sa(ho, e, t), t = G, (co === null ? t.memoizedState : co.next) === null && (t = t.alternate, O.H = t === null || t.memoizedState === null ? Is : Ls), e;
	}
	function Ao(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ko(e);
			if (e.$$typeof === C) return Xi(e);
		}
		throw Error(s(438, String(e)));
	}
	function jo(e) {
		var t = null, n = G.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = G.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Oo(), G.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ne;
		return t.index++, n;
	}
	function Mo(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function No(e) {
		return Po(Do(), K, e);
	}
	function Po(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(s(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, a = r.pending;
		if (a !== null) {
			if (i !== null) {
				var o = i.next;
				i.next = a.next, a.next = o;
			}
			t.baseQueue = i = a, r.pending = null;
		}
		if (a = e.baseState, i === null) e.memoizedState = a;
		else {
			t = i.next;
			var c = o = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (so & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === sa && (d = !0);
					else if ((so & p) === p) {
						u = u.next, p === sa && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, o = a) : l = l.next = f, G.lanes |= p, Gl |= p;
					f = u.action, fo && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, o = a) : l = l.next = p, G.lanes |= f, Gl |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? o = a : l.next = c, !_r(a, e.memoizedState) && (ec = !0, d && (n = ca, n !== null))) throw n;
			e.memoizedState = a, e.baseState = o, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Fo(e) {
		var t = Do(), n = t.queue;
		if (n === null) throw Error(s(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var o = i = i.next;
			do
				a = e(a, o.action), o = o.next;
			while (o !== i);
			_r(a, t.memoizedState) || (ec = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function Io(e, t, n) {
		var r = G, i = Do(), a = W;
		if (a) {
			if (n === void 0) throw Error(s(407));
			n = n();
		} else n = t();
		var o = !_r((K || i).memoizedState, n);
		if (o && (i.memoizedState = n, ec = !0), i = i.queue, ss(zo.bind(null, r, i, e), [e]), i.getSnapshot !== t || o || co !== null && co.memoizedState.tag & 1) {
			if (r.flags |= 2048, ns(9, { destroy: void 0 }, Ro.bind(null, r, i, n, t), null), Rl === null) throw Error(s(349));
			a || so & 127 || Lo(r, t, n);
		}
		return n;
	}
	function Lo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = G.updateQueue, t === null ? (t = Oo(), G.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Ro(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Bo(t) && Vo(e);
	}
	function zo(e, t, n) {
		return n(function() {
			Bo(t) && Vo(e);
		});
	}
	function Bo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !_r(e, n);
		} catch {
			return !0;
		}
	}
	function Vo(e) {
		var t = Qr(e, 2);
		t !== null && hu(t, e, 2);
	}
	function Ho(e) {
		var t = Eo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), fo) {
				Re(!0);
				try {
					n();
				} finally {
					Re(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Mo,
			lastRenderedState: e
		}, t;
	}
	function Uo(e, t, n, r) {
		return e.baseState = n, Po(e, K, typeof r == "function" ? r : Mo);
	}
	function Wo(e, t, n, r, i) {
		if (Ms(e)) throw Error(s(485));
		if (e = t.action, e !== null) {
			var a = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					a.listeners.push(e);
				}
			};
			O.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, Go(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function Go(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = O.T, o = {};
			O.T = o;
			try {
				var s = n(i, r), c = O.S;
				c !== null && c(o, s), Ko(e, t, s);
			} catch (n) {
				Jo(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), O.T = a;
			}
		} else try {
			a = n(i, r), Ko(e, t, a);
		} catch (n) {
			Jo(e, t, n);
		}
	}
	function Ko(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			qo(e, t, n);
		}, function(n) {
			return Jo(e, t, n);
		}) : qo(e, t, n);
	}
	function qo(e, t, n) {
		t.status = "fulfilled", t.value = n, Yo(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Go(e, n)));
	}
	function Jo(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Yo(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Yo(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Xo(e, t) {
		return t;
	}
	function Zo(e, t) {
		if (W) {
			var n = Rl.formState;
			if (n !== null) {
				a: {
					var r = G;
					if (W) {
						if (ki) {
							b: {
								for (var i = ki, a = ji; i.nodeType !== 8;) {
									if (!a) {
										i = null;
										break b;
									}
									if (i = cf(i.nextSibling), i === null) {
										i = null;
										break b;
									}
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								ki = cf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Ni(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Eo(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Xo,
			lastRenderedState: t
		}, n.queue = r, n = ks.bind(null, G, r), r.dispatch = n, r = Ho(!1), a = js.bind(null, G, !1, r.queue), r = Eo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Wo.bind(null, G, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Qo(e) {
		return $o(Do(), K, e);
	}
	function $o(e, t, n) {
		if (t = Po(e, t, Xo)[0], e = No(Mo)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ko(t);
		} catch (e) {
			throw e === _a ? ya : e;
		}
		else r = t;
		t = Do();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (G.flags |= 2048, ns(9, { destroy: void 0 }, es.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function es(e, t) {
		e.action = t;
	}
	function ts(e) {
		var t = Do(), n = K;
		if (n !== null) return $o(t, n, e);
		Do(), t = t.memoizedState, n = Do();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function ns(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = G.updateQueue, t === null && (t = Oo(), G.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function rs() {
		return Do().memoizedState;
	}
	function is(e, t, n, r) {
		var i = Eo();
		G.flags |= e, i.memoizedState = ns(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function as(e, t, n, r) {
		var i = Do();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		K !== null && r !== null && vo(r, K.memoizedState.deps) ? i.memoizedState = ns(t, a, n, r) : (G.flags |= e, i.memoizedState = ns(1 | t, a, n, r));
	}
	function os(e, t) {
		is(8390656, 8, e, t);
	}
	function ss(e, t) {
		as(2048, 8, e, t);
	}
	function cs(e) {
		G.flags |= 4;
		var t = G.updateQueue;
		if (t === null) t = Oo(), G.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function ls(e) {
		var t = Do().memoizedState;
		return cs({
			ref: t,
			nextImpl: e
		}), function() {
			if (q & 2) throw Error(s(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function us(e, t) {
		return as(4, 2, e, t);
	}
	function ds(e, t) {
		return as(4, 4, e, t);
	}
	function fs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ps(e, t, n) {
		n = n == null ? null : n.concat([e]), as(4, 4, fs.bind(null, t, e), n);
	}
	function ms() {}
	function hs(e, t) {
		var n = Do();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && vo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function gs(e, t) {
		var n = Do();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && vo(t, r[1])) return r[0];
		if (r = e(), fo) {
			Re(!0);
			try {
				e();
			} finally {
				Re(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function _s(e, t, n) {
		return n === void 0 || so & 1073741824 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = mu(), G.lanes |= e, Gl |= e, n);
	}
	function vs(e, t, n, r) {
		return _r(n, t) ? n : qa.current === null ? !(so & 42) || so & 1073741824 && !(Y & 261930) ? (ec = !0, e.memoizedState = n) : (e = mu(), G.lanes |= e, Gl |= e, t) : (e = _s(e, n, r), _r(e, t) || (ec = !0), e);
	}
	function ys(e, t, n, r, i) {
		var a = k.p;
		k.p = a !== 0 && 8 > a ? a : 8;
		var o = O.T, s = {};
		O.T = s, js(e, !1, t, n);
		try {
			var c = i(), l = O.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? As(e, t, da(c, r), pu(e)) : As(e, t, r, pu(e));
		} catch (n) {
			As(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, pu());
		} finally {
			k.p = a, o !== null && s.types !== null && (o.types = s.types), O.T = o;
		}
	}
	function bs() {}
	function xs(e, t, n, r) {
		if (e.tag !== 5) throw Error(s(476));
		var i = Ss(e).queue;
		ys(e, i, t, ce, n === null ? bs : function() {
			return Cs(e), n(r);
		});
	}
	function Ss(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ce,
			baseState: ce,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Mo,
				lastRenderedState: ce
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Mo,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Cs(e) {
		var t = Ss(e);
		t.next === null && (t = e.alternate.memoizedState), As(e, t.next.queue, {}, pu());
	}
	function ws() {
		return Xi(Qf);
	}
	function Ts() {
		return Do().memoizedState;
	}
	function Es() {
		return Do().memoizedState;
	}
	function Ds(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = pu();
					e = Ra(n);
					var r = za(t, e, n);
					r !== null && (hu(r, t, n), Ba(r, t, n)), t = { cache: ra() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Os(e, t, n) {
		var r = pu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ms(e) ? Ns(t, n) : (n = Zr(e, t, n, r), n !== null && (hu(n, e, r), Ps(n, t, r)));
	}
	function ks(e, t, n) {
		As(e, t, n, pu());
	}
	function As(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Ms(e)) Ns(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, _r(s, o)) return Xr(e, t, i, 0), Rl === null && Yr(), !1;
			} catch {}
			if (n = Zr(e, t, i, r), n !== null) return hu(n, e, r), Ps(n, t, r), !0;
		}
		return !1;
	}
	function js(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: dd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ms(e)) {
			if (t) throw Error(s(479));
		} else t = Zr(e, n, r, 2), t !== null && hu(t, e, 2);
	}
	function Ms(e) {
		var t = e.alternate;
		return e === G || t !== null && t === G;
	}
	function Ns(e, t) {
		uo = lo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Ps(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Ze(e, n);
		}
	}
	var Fs = {
		readContext: Xi,
		use: Ao,
		useCallback: _o,
		useContext: _o,
		useEffect: _o,
		useImperativeHandle: _o,
		useLayoutEffect: _o,
		useInsertionEffect: _o,
		useMemo: _o,
		useReducer: _o,
		useRef: _o,
		useState: _o,
		useDebugValue: _o,
		useDeferredValue: _o,
		useTransition: _o,
		useSyncExternalStore: _o,
		useId: _o,
		useHostTransitionStatus: _o,
		useFormState: _o,
		useActionState: _o,
		useOptimistic: _o,
		useMemoCache: _o,
		useCacheRefresh: _o
	};
	Fs.useEffectEvent = _o;
	var Is = {
		readContext: Xi,
		use: Ao,
		useCallback: function(e, t) {
			return Eo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Xi,
		useEffect: os,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), is(4194308, 4, fs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return is(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			is(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Eo();
			t = t === void 0 ? null : t;
			var r = e();
			if (fo) {
				Re(!0);
				try {
					e();
				} finally {
					Re(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Eo();
			if (n !== void 0) {
				var i = n(t);
				if (fo) {
					Re(!0);
					try {
						n(t);
					} finally {
						Re(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Os.bind(null, G, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Eo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ho(e);
			var t = e.queue, n = ks.bind(null, G, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: ms,
		useDeferredValue: function(e, t) {
			return _s(Eo(), e, t);
		},
		useTransition: function() {
			var e = Ho(!1);
			return e = ys.bind(null, G, e.queue, !0, !1), Eo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = G, i = Eo();
			if (W) {
				if (n === void 0) throw Error(s(407));
				n = n();
			} else {
				if (n = t(), Rl === null) throw Error(s(349));
				Y & 127 || Lo(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, os(zo.bind(null, r, a, e), [e]), r.flags |= 2048, ns(9, { destroy: void 0 }, Ro.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = Eo(), t = Rl.identifierPrefix;
			if (W) {
				var n = Si, r = xi;
				n = (r & ~(1 << 32 - ze(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = po++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = go++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: ws,
		useFormState: Zo,
		useActionState: Zo,
		useOptimistic: function(e) {
			var t = Eo();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = js.bind(null, G, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: jo,
		useCacheRefresh: function() {
			return Eo().memoizedState = Ds.bind(null, G);
		},
		useEffectEvent: function(e) {
			var t = Eo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (q & 2) throw Error(s(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Ls = {
		readContext: Xi,
		use: Ao,
		useCallback: hs,
		useContext: Xi,
		useEffect: ss,
		useImperativeHandle: ps,
		useInsertionEffect: us,
		useLayoutEffect: ds,
		useMemo: gs,
		useReducer: No,
		useRef: rs,
		useState: function() {
			return No(Mo);
		},
		useDebugValue: ms,
		useDeferredValue: function(e, t) {
			return vs(Do(), K.memoizedState, e, t);
		},
		useTransition: function() {
			var e = No(Mo)[0], t = Do().memoizedState;
			return [typeof e == "boolean" ? e : ko(e), t];
		},
		useSyncExternalStore: Io,
		useId: Ts,
		useHostTransitionStatus: ws,
		useFormState: Qo,
		useActionState: Qo,
		useOptimistic: function(e, t) {
			return Uo(Do(), K, e, t);
		},
		useMemoCache: jo,
		useCacheRefresh: Es
	};
	Ls.useEffectEvent = ls;
	var Rs = {
		readContext: Xi,
		use: Ao,
		useCallback: hs,
		useContext: Xi,
		useEffect: ss,
		useImperativeHandle: ps,
		useInsertionEffect: us,
		useLayoutEffect: ds,
		useMemo: gs,
		useReducer: Fo,
		useRef: rs,
		useState: function() {
			return Fo(Mo);
		},
		useDebugValue: ms,
		useDeferredValue: function(e, t) {
			var n = Do();
			return K === null ? _s(n, e, t) : vs(n, K.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Fo(Mo)[0], t = Do().memoizedState;
			return [typeof e == "boolean" ? e : ko(e), t];
		},
		useSyncExternalStore: Io,
		useId: Ts,
		useHostTransitionStatus: ws,
		useFormState: ts,
		useActionState: ts,
		useOptimistic: function(e, t) {
			var n = Do();
			return K === null ? (n.baseState = e, [e, n.queue.dispatch]) : Uo(n, K, e, t);
		},
		useMemoCache: jo,
		useCacheRefresh: Es
	};
	Rs.useEffectEvent = ls;
	function zs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Bs = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = pu(), i = Ra(r);
			i.payload = t, n != null && (i.callback = n), t = za(e, i, r), t !== null && (hu(t, e, r), Ba(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = pu(), i = Ra(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = za(e, i, r), t !== null && (hu(t, e, r), Ba(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = pu(), r = Ra(n);
			r.tag = 2, t != null && (r.callback = t), t = za(e, r, n), t !== null && (hu(t, e, n), Ba(t, e, n));
		}
	};
	function Vs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !vr(n, r) || !vr(i, a) : !0;
	}
	function Hs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Bs.enqueueReplaceState(t, t.state, null);
	}
	function Us(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Ws(e) {
		Gr(e);
	}
	function Gs(e) {
		console.error(e);
	}
	function Ks(e) {
		Gr(e);
	}
	function qs(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Js(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ys(e, t, n) {
		return n = Ra(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			qs(e, t);
		}, n;
	}
	function Xs(e) {
		return e = Ra(e), e.tag = 3, e;
	}
	function Zs(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Js(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Js(t, n, r), typeof i != "function" && (ru === null ? ru = new Set([this]) : ru.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Qs(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && qi(t, n, i, !0), n = Qa.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return $a === null ? Du() : n.alternate === null && Wl === 0 && (Wl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === ba ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Gu(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === ba ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Gu(e, r, i)), !1;
				}
				throw Error(s(435, n.tag));
			}
			return Gu(e, r, i), Du(), !1;
		}
		if (W) return t = Qa.current, t === null ? (r !== Mi && (t = Error(s(423), { cause: r }), zi(pi(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = pi(r, n), i = Ys(e.stateNode, r, i), Va(e, i), Wl !== 4 && (Wl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== Mi && (e = Error(s(422), { cause: r }), zi(pi(e, n)))), !1;
		var a = Error(s(520), { cause: r });
		if (a = pi(a, n), Xl === null ? Xl = [a] : Xl.push(a), Wl !== 4 && (Wl = 2), t === null) return !0;
		r = pi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Ys(n.stateNode, r, e), Va(n, e), !1;
				case 1: if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (ru === null || !ru.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Xs(i), Zs(i, e, n, r), Va(n, i), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var $s = Error(s(461)), ec = !1;
	function tc(e, t, n, r) {
		t.child = e === null ? Pa(t, null, n, r) : Na(t, e.child, n, r);
	}
	function nc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Yi(t), r = yo(e, t, n, o, a, i), s = Co(), e !== null && !ec ? (wo(e, t, i), Ec(e, t, i)) : (W && s && Ti(t), t.flags |= 1, tc(e, t, r, i), t.child);
	}
	function rc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ii(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, ic(e, t, a, r, i)) : (e = si(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Dc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? vr : n, n(o, r) && e.ref === t.ref) return Ec(e, t, i);
		}
		return t.flags |= 1, e = ai(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function ic(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (vr(a, r) && e.ref === t.ref) if (ec = !1, t.pendingProps = r = a, Dc(e, i)) e.flags & 131072 && (ec = !0);
			else return t.lanes = e.lanes, Ec(e, t, i);
		}
		return fc(e, t, n, r, i);
	}
	function ac(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return sc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ha(t, a === null ? null : a.cachePool), a === null ? Xa() : Ya(t, a), no(t);
			else return r = t.lanes = 536870912, sc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ha(t, null), Xa(), ro(t)) : (ha(t, a.cachePool), Ya(t, a), ro(t), t.memoizedState = null);
		return tc(e, t, i, n), t.child;
	}
	function oc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function sc(e, t, n, r, i) {
		var a = ma();
		return a = a === null ? null : {
			parent: na._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ha(t, null), Xa(), no(t), e !== null && qi(e, t, r, !0), t.childLanes = i, null;
	}
	function cc(e, t) {
		return t = xc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function lc(e, t, n) {
		return Na(t, e.child, null, n), e = cc(t, t.pendingProps), e.flags |= 2, io(t), t.memoizedState = null, e;
	}
	function uc(e, t, n) {
		var r = t.pendingProps, i = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (W) {
				if (r.mode === "hidden") return e = cc(t, r), t.lanes = 536870912, oc(null, e);
				if (to(t), (e = ki) ? (e = rf(e, ji), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bi === null ? null : {
						id: xi,
						overflow: Si
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ui(e), n.return = t, t.child = n, Oi = t, ki = null)) : e = null, e === null) throw Ni(t);
				return t.lanes = 536870912, null;
			}
			return cc(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var o = a.dehydrated;
			if (to(t), i) if (t.flags & 256) t.flags &= -257, t = lc(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(s(558));
			else if (ec || qi(e, t, n, !1), i = (n & e.childLanes) !== 0, ec || i) {
				if (r = Rl, r !== null && (o = Qe(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, Qr(e, o), hu(r, e, o), $s;
				Du(), t = lc(e, t, n);
			} else e = a.treeContext, ki = cf(o.nextSibling), Oi = t, W = !0, Ai = null, ji = !1, e !== null && Di(t, e), t = cc(t, r), t.flags |= 4096;
			return t;
		}
		return e = ai(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function dc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(s(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function fc(e, t, n, r, i) {
		return Yi(t), n = yo(e, t, n, r, void 0, i), r = Co(), e !== null && !ec ? (wo(e, t, i), Ec(e, t, i)) : (W && r && Ti(t), t.flags |= 1, tc(e, t, n, i), t.child);
	}
	function pc(e, t, n, r, i, a) {
		return Yi(t), t.updateQueue = null, n = xo(t, r, n, i), bo(e), r = Co(), e !== null && !ec ? (wo(e, t, a), Ec(e, t, a)) : (W && r && Ti(t), t.flags |= 1, tc(e, t, n, a), t.child);
	}
	function mc(e, t, n, r, i) {
		if (Yi(t), t.stateNode === null) {
			var a = ti, o = n.contextType;
			typeof o == "object" && o && (a = Xi(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Bs, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Ia(t), o = n.contextType, a.context = typeof o == "object" && o ? Xi(o) : ti, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (zs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Bs.enqueueReplaceState(a, a.state, null), Wa(t, r, a, i), Ua(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Us(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = ti, typeof u == "object" && u && (o = Xi(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Hs(t, a, r, o), Fa = !1;
			var f = t.memoizedState;
			a.state = f, Wa(t, r, a, i), Ua(), l = t.memoizedState, s || f !== l || Fa ? (typeof d == "function" && (zs(t, n, d, r), l = t.memoizedState), (c = Fa || Vs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, La(e, t), o = t.memoizedProps, u = Us(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ti, typeof l == "object" && l && (c = Xi(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Hs(t, a, r, c), Fa = !1, f = t.memoizedState, a.state = f, Wa(t, r, a, i), Ua();
			var p = t.memoizedState;
			o !== d || f !== p || Fa || e !== null && e.dependencies !== null && Ji(e.dependencies) ? (typeof s == "function" && (zs(t, n, s, r), p = t.memoizedState), (u = Fa || Vs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ji(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, dc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Na(t, e.child, null, i), t.child = Na(t, null, n, i)) : tc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Ec(e, t, i), e;
	}
	function hc(e, t, n, r) {
		return Li(), t.flags |= 256, tc(e, t, n, r), t.child;
	}
	var gc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function _c(e) {
		return {
			baseLanes: e,
			cachePool: ga()
		};
	}
	function vc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Jl), e;
	}
	function yc(e, t, n) {
		var r = t.pendingProps, i = !1, a = (t.flags & 128) != 0, o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : (ao.current & 2) != 0), o && (i = !0, t.flags &= -129), o = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (W) {
				if (i ? eo(t) : ro(t), (e = ki) ? (e = rf(e, ji), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bi === null ? null : {
						id: xi,
						overflow: Si
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ui(e), n.return = t, t.child = n, Oi = t, ki = null)) : e = null, e === null) throw Ni(t);
				return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, i ? (ro(t), i = t.mode, c = xc({
				mode: "hidden",
				children: c
			}, i), r = ci(r, i, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = _c(n), r.childLanes = vc(e, o, n), t.memoizedState = gc, oc(null, r)) : (eo(t), bc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (a) t.flags & 256 ? (eo(t), t.flags &= -257, t = Sc(e, t, n)) : t.memoizedState === null ? (ro(t), c = r.fallback, i = t.mode, r = xc({
				mode: "visible",
				children: r.children
			}, i), c = ci(c, i, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Na(t, e.child, null, n), r = t.child, r.memoizedState = _c(n), r.childLanes = vc(e, o, n), t.memoizedState = gc, t = oc(null, r)) : (ro(t), t.child = e.child, t.flags |= 128, t = null);
			else if (eo(t), of(c)) {
				if (o = c.nextSibling && c.nextSibling.dataset, o) var u = o.dgst;
				o = u, r = Error(s(419)), r.stack = "", r.digest = o, zi({
					value: r,
					source: null,
					stack: null
				}), t = Sc(e, t, n);
			} else if (ec || qi(e, t, n, !1), o = (n & e.childLanes) !== 0, ec || o) {
				if (o = Rl, o !== null && (r = Qe(o, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, Qr(e, r), hu(o, e, r), $s;
				af(c) || Du(), t = Sc(e, t, n);
			} else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, ki = cf(c.nextSibling), Oi = t, W = !0, Ai = null, ji = !1, e !== null && Di(t, e), t = bc(t, r.children), t.flags |= 4096);
			return t;
		}
		return i ? (ro(t), c = r.fallback, i = t.mode, l = e.child, u = l.sibling, r = ai(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ci(c, i, n, null), c.flags |= 2) : c = ai(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, oc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = _c(n) : (i = c.cachePool, i === null ? i = ga() : (l = na._currentValue, i = i.parent === l ? i : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: i
		}), r.memoizedState = c, r.childLanes = vc(e, o, n), t.memoizedState = gc, oc(e.child, r)) : (eo(t), n = e.child, e = n.sibling, n = ai(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function bc(e, t) {
		return t = xc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function xc(e, t) {
		return e = ri(22, e, null, t), e.lanes = 0, e;
	}
	function Sc(e, t, n) {
		return Na(t, e.child, null, n), e = bc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Cc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Gi(e.return, t, n);
	}
	function wc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Tc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = ao.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, j(ao, o), tc(e, t, r, n), r = W ? _i : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Cc(e, n, t);
			else if (e.tag === 19) Cc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && oo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), wc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && oo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				wc(t, !0, n, null, a, r);
				break;
			case "together":
				wc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Ec(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Gl |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (qi(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(s(153));
		if (t.child !== null) {
			for (e = t.child, n = ai(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ai(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Dc(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && Ji(e))) : !0;
	}
	function Oc(e, t, n) {
		switch (t.tag) {
			case 3:
				he(t, t.stateNode.containerInfo), Ui(t, na, e.memoizedState.cache), Li();
				break;
			case 27:
			case 5:
				_e(t);
				break;
			case 4:
				he(t, t.stateNode.containerInfo);
				break;
			case 10:
				Ui(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, to(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (eo(t), e = Ec(e, t, n), e === null ? null : e.sibling) : yc(e, t, n) : (eo(t), t.flags |= 128, null);
				eo(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (qi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Tc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), j(ao, ao.current), r) break;
				return null;
			case 22: return t.lanes = 0, ac(e, t, n, t.pendingProps);
			case 24: Ui(t, na, e.memoizedState.cache);
		}
		return Ec(e, t, n);
	}
	function kc(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) ec = !0;
		else {
			if (!Dc(e, n) && !(t.flags & 128)) return ec = !1, Oc(e, t, n);
			ec = !!(e.flags & 131072);
		}
		else ec = !1, W && t.flags & 1048576 && wi(t, _i, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Ca(t.elementType), t.type = e, typeof e == "function") ii(e) ? (r = Us(e, r), t.tag = 1, t = mc(null, t, e, r, n)) : (t.tag = 0, t = fc(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === w) {
								t.tag = 11, t = nc(null, t, e, r, n);
								break a;
							} else if (i === te) {
								t.tag = 14, t = rc(null, t, e, r, n);
								break a;
							}
						}
						throw t = oe(e) || e, Error(s(306, t, ""));
					}
				}
				return t;
			case 0: return fc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = Us(r, t.pendingProps), mc(e, t, r, i, n);
			case 3:
				a: {
					if (he(t, t.stateNode.containerInfo), e === null) throw Error(s(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, La(e, t), Wa(t, r, null, n);
					var o = t.memoizedState;
					if (r = o.cache, Ui(t, na, r), r !== a.cache && Ki(t, [na], n, !0), Ua(), r = o.element, a.isDehydrated) if (a = {
						element: r,
						isDehydrated: !1,
						cache: o.cache
					}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
						t = hc(e, t, r, n);
						break a;
					} else if (r !== i) {
						i = pi(Error(s(424)), t), zi(i), t = hc(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (ki = cf(e.firstChild), Oi = t, W = !0, Ai = null, ji = !0, n = Pa(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (Li(), r === i) {
							t = Ec(e, t, n);
							break a;
						}
						tc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return dc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : W || (n = t.type, e = t.pendingProps, r = Bd(pe.current).createElement(n), r[it] = t, r[at] = e, Pd(r, n, e), V(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return _e(t), e === null && W && (r = t.stateNode = ff(t.type, t.pendingProps, pe.current), Oi = t, ji = !0, i = ki, Zd(t.type) ? (lf = i, ki = cf(r.firstChild)) : ki = i), tc(e, t, t.pendingProps.children, n), dc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && W && ((i = r = ki) && (r = tf(r, t.type, t.pendingProps, ji), r === null ? i = !1 : (t.stateNode = r, Oi = t, ki = cf(r.firstChild), ji = !1, i = !0)), i || Ni(t)), _e(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, Ud(i, a) ? r = null : o !== null && Ud(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = yo(e, t, So, null, null, n), Qf._currentValue = i), dc(e, t), tc(e, t, r, n), t.child;
			case 6: return e === null && W && ((e = n = ki) && (n = nf(n, t.pendingProps, ji), n === null ? e = !1 : (t.stateNode = n, Oi = t, ki = null, e = !0)), e || Ni(t)), null;
			case 13: return yc(e, t, n);
			case 4: return he(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Na(t, null, r, n) : tc(e, t, r, n), t.child;
			case 11: return nc(e, t, t.type, t.pendingProps, n);
			case 7: return tc(e, t, t.pendingProps, n), t.child;
			case 8: return tc(e, t, t.pendingProps.children, n), t.child;
			case 12: return tc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Ui(t, t.type, r.value), tc(e, t, r.children, n), t.child;
			case 9: return i = t.type._context, r = t.pendingProps.children, Yi(t), i = Xi(i), r = r(i), t.flags |= 1, tc(e, t, r, n), t.child;
			case 14: return rc(e, t, t.type, t.pendingProps, n);
			case 15: return ic(e, t, t.type, t.pendingProps, n);
			case 19: return Tc(e, t, n);
			case 31: return uc(e, t, n);
			case 22: return ac(e, t, n, t.pendingProps);
			case 24: return Yi(t), r = Xi(na), e === null ? (i = ma(), i === null && (i = Rl, a = ra(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, Ia(t), Ui(t, na, i)) : ((e.lanes & n) !== 0 && (La(e, t), Wa(t, null, null, n), Ua()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, Ui(t, na, r), r !== i.cache && Ki(t, [na], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Ui(t, na, r))), tc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(s(156, t.tag));
	}
	function Ac(e) {
		e.flags |= 4;
	}
	function jc(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (wu()) e.flags |= 8192;
			else throw wa = ba, va;
		} else e.flags &= -16777217;
	}
	function Mc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) if (wu()) e.flags |= 8192;
		else throw wa = ba, va;
	}
	function Nc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Ke(), e.lanes |= t, Yl |= t);
	}
	function Pc(e, t) {
		if (!W) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function Fc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Ic(e, t, n) {
		var r = t.pendingProps;
		switch (Ei(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Fc(t), null;
			case 1: return Fc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Wi(na), ge(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ii(t) ? Ac(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ri())), Fc(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (Ac(t), a === null ? (Fc(t), jc(t, i, null, r, n)) : (Fc(t), Mc(t, a))) : a ? a === e.memoizedState ? (Fc(t), t.flags &= -16777217) : (Ac(t), Fc(t), Mc(t, a)) : (e = e.memoizedProps, e !== r && Ac(t), Fc(t), jc(t, i, e, r, n)), null;
			case 27:
				if (ve(t), n = pe.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ac(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return Fc(t), null;
					}
					e = M.current, Ii(t) ? Pi(t, e) : (e = ff(i, r, n), t.stateNode = e, Ac(t));
				}
				return Fc(t), null;
			case 5:
				if (ve(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ac(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return Fc(t), null;
					}
					if (a = M.current, Ii(t)) Pi(t, a);
					else {
						var o = Bd(pe.current);
						switch (a) {
							case 1:
								a = o.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									a = o.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									a = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									a = o.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
									break;
								case "select":
									a = typeof r.is == "string" ? o.createElement("select", { is: r.is }) : o.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
									break;
								default: a = typeof r.is == "string" ? o.createElement(i, { is: r.is }) : o.createElement(i);
							}
						}
						a[it] = t, a[at] = r;
						a: for (o = t.child; o !== null;) {
							if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
							else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
								o.child.return = o, o = o.child;
								continue;
							}
							if (o === t) break a;
							for (; o.sibling === null;) {
								if (o.return === null || o.return === t) break a;
								o = o.return;
							}
							o.sibling.return = o.return, o = o.sibling;
						}
						t.stateNode = a;
						a: switch (Pd(a, i, r), i) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && Ac(t);
					}
				}
				return Fc(t), jc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Ac(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
					if (e = pe.current, Ii(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, i = Oi, i !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[it] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Md(e.nodeValue, n)), e || Ni(t, !0);
					} else e = Bd(e).createTextNode(r), e[it] = t, t.stateNode = e;
				}
				return Fc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ii(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(s(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(557));
							e[it] = t;
						} else Li(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Fc(t), e = !1;
					} else n = Ri(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (io(t), t) : (io(t), null);
					if (t.flags & 128) throw Error(s(558));
				}
				return Fc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = Ii(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(s(318));
							if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(s(317));
							i[it] = t;
						} else Li(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Fc(t), i = !1;
					} else i = Ri(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (io(t), t) : (io(t), null);
				}
				return io(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Nc(t, t.updateQueue), Fc(t), null);
			case 4: return ge(), e === null && Sd(t.stateNode.containerInfo), Fc(t), null;
			case 10: return Wi(t.type), Fc(t), null;
			case 19:
				if (A(ao), r = t.memoizedState, r === null) return Fc(t), null;
				if (i = (t.flags & 128) != 0, a = r.rendering, a === null) if (i) Pc(r, !1);
				else {
					if (Wl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (a = oo(e), a !== null) {
							for (t.flags |= 128, Pc(r, !1), e = a.updateQueue, t.updateQueue = e, Nc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) oi(n, e), n = n.sibling;
							return j(ao, ao.current & 1 | 2), W && Ci(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && De() > tu && (t.flags |= 128, i = !0, Pc(r, !1), t.lanes = 4194304);
				}
				else {
					if (!i) if (e = oo(a), e !== null) {
						if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Nc(t, e), Pc(r, !0), r.tail === null && r.tailMode === "hidden" && !a.alternate && !W) return Fc(t), null;
					} else 2 * De() - r.renderingStartTime > tu && n !== 536870912 && (t.flags |= 128, i = !0, Pc(r, !1), t.lanes = 4194304);
					r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
				}
				return r.tail === null ? (Fc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = De(), e.sibling = null, n = ao.current, j(ao, i ? n & 1 | 2 : n & 1), W && Ci(t, r.treeForkCount), e);
			case 22:
			case 23: return io(t), Za(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Fc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fc(t), n = t.updateQueue, n !== null && Nc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && A(pa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Wi(na), Fc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(s(156, t.tag));
	}
	function Lc(e, t) {
		switch (Ei(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Wi(na), ge(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ve(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (io(t), t.alternate === null) throw Error(s(340));
					Li();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (io(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(s(340));
					Li();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return A(ao), null;
			case 4: return ge(), null;
			case 10: return Wi(t.type), null;
			case 22:
			case 23: return io(t), Za(), e !== null && A(pa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Wi(na), null;
			case 25: return null;
			default: return null;
		}
	}
	function Rc(e, t) {
		switch (Ei(t), t.tag) {
			case 3:
				Wi(na), ge();
				break;
			case 26:
			case 27:
			case 5:
				ve(t);
				break;
			case 4:
				ge();
				break;
			case 31:
				t.memoizedState !== null && io(t);
				break;
			case 13:
				io(t);
				break;
			case 19:
				A(ao);
				break;
			case 10:
				Wi(t.type);
				break;
			case 22:
			case 23:
				io(t), Za(), e !== null && A(pa);
				break;
			case 24: Wi(na);
		}
	}
	function zc(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Bc(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Vc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Ka(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function Hc(e, t, n) {
		n.props = Us(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Uc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Wc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) if (typeof r == "function") try {
			r();
		} catch (n) {
			Z(e, t, n);
		} finally {
			e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
		}
		else if (typeof n == "function") try {
			n(null);
		} catch (n) {
			Z(e, t, n);
		}
		else n.current = null;
	}
	function Gc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Kc(e, t, n) {
		try {
			var r = e.stateNode;
			Fd(r, e.type, n, t), r[at] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function qc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
	}
	function Jc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || qc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Yc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = U));
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Yc(e, t, n), e = e.sibling; e !== null;) Yc(e, t, n), e = e.sibling;
	}
	function Xc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (Xc(e, t, n), e = e.sibling; e !== null;) Xc(e, t, n), e = e.sibling;
	}
	function Zc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Pd(t, r, n), t[it] = e, t[at] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var Qc = !1, $c = !1, el = !1, tl = typeof WeakSet == "function" ? WeakSet : Set, nl = null;
	function rl(e, t) {
		if (e = e.containerInfo, Rd = sp, e = Sr(e), Cr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var i = r.anchorOffset, a = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, a.nodeType;
					} catch {
						n = null;
						break a;
					}
					var o = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || i !== 0 && f.nodeType !== 3 || (c = o + i), f !== a || r !== 0 && f.nodeType !== 3 || (l = o + r), f.nodeType === 3 && (o += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === i && (c = o), p === a && ++d === r && (l = o), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (zd = {
			focusedElem: e,
			selectionRange: n
		}, sp = !1, nl = t; nl !== null;) if (t = nl, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, nl = e;
		else for (; nl !== null;) {
			switch (t = nl, a = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && a !== null) {
						e = void 0, n = t, i = a.memoizedProps, a = a.memoizedState, r = n.stateNode;
						try {
							var h = Us(n.type, i);
							e = r.getSnapshotBeforeUpdate(h, a), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Z(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) ef(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								ef(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(s(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, nl = e;
				break;
			}
			nl = t.return;
		}
	}
	function il(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				yl(e, n), r & 4 && zc(5, n);
				break;
			case 1:
				if (yl(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					Z(n, n.return, e);
				}
				else {
					var i = Us(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				r & 64 && Vc(n), r & 512 && Uc(n, n.return);
				break;
			case 3:
				if (yl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Ka(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Zc(n);
			case 26:
			case 5:
				yl(e, n), t === null && r & 4 && Gc(n), r & 512 && Uc(n, n.return);
				break;
			case 12:
				yl(e, n);
				break;
			case 31:
				yl(e, n), r & 4 && ul(e, n);
				break;
			case 13:
				yl(e, n), r & 4 && dl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Ju.bind(null, n), sf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Qc, !r) {
					t = t !== null && t.memoizedState !== null || $c, i = Qc;
					var a = $c;
					Qc = r, ($c = t) && !a ? xl(e, n, (n.subtreeFlags & 8772) != 0) : yl(e, n), Qc = i, $c = a;
				}
				break;
			case 30: break;
			default: yl(e, n);
		}
	}
	function al(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, al(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ft(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var ol = null, sl = !1;
	function cl(e, t, n) {
		for (n = n.child; n !== null;) ll(e, t, n), n = n.sibling;
	}
	function ll(e, t, n) {
		if (Le && typeof Le.onCommitFiberUnmount == "function") try {
			Le.onCommitFiberUnmount(Ie, n);
		} catch {}
		switch (n.tag) {
			case 26:
				$c || Wc(n, t), cl(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				$c || Wc(n, t);
				var r = ol, i = sl;
				Zd(n.type) && (ol = n.stateNode, sl = !1), cl(e, t, n), pf(n.stateNode), ol = r, sl = i;
				break;
			case 5: $c || Wc(n, t);
			case 6:
				if (r = ol, i = sl, ol = null, cl(e, t, n), ol = r, sl = i, ol !== null) if (sl) try {
					(ol.nodeType === 9 ? ol.body : ol.nodeName === "HTML" ? ol.ownerDocument.body : ol).removeChild(n.stateNode);
				} catch (e) {
					Z(n, t, e);
				}
				else try {
					ol.removeChild(n.stateNode);
				} catch (e) {
					Z(n, t, e);
				}
				break;
			case 18:
				ol !== null && (sl ? (e = ol, Qd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(ol, n.stateNode));
				break;
			case 4:
				r = ol, i = sl, ol = n.stateNode.containerInfo, sl = !0, cl(e, t, n), ol = r, sl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Bc(2, n, t), $c || Bc(4, n, t), cl(e, t, n);
				break;
			case 1:
				$c || (Wc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Hc(n, t, r)), cl(e, t, n);
				break;
			case 21:
				cl(e, t, n);
				break;
			case 22:
				$c = (r = $c) || n.memoizedState !== null, cl(e, t, n), $c = r;
				break;
			default: cl(e, t, n);
		}
	}
	function ul(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function dl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function fl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new tl()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new tl()), t;
			default: throw Error(s(435, e.tag));
		}
	}
	function pl(e, t) {
		var n = fl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Yu.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function ml(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r], a = e, o = t, c = o;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Zd(c.type)) {
							ol = c.stateNode, sl = !1;
							break a;
						}
						break;
					case 5:
						ol = c.stateNode, sl = !1;
						break a;
					case 3:
					case 4:
						ol = c.stateNode.containerInfo, sl = !0;
						break a;
				}
				c = c.return;
			}
			if (ol === null) throw Error(s(160));
			ll(a, o, i), ol = null, sl = !1, a = i.alternate, a !== null && (a.return = null), i.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) gl(t, e), t = t.sibling;
	}
	var hl = null;
	function gl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				ml(t, e), _l(e), r & 4 && (Bc(3, e, e.return), zc(3, e), Bc(5, e, e.return));
				break;
			case 1:
				ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), r & 64 && Qc && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var i = hl;
				if (ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), r & 4) {
					var a = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, i = i.ownerDocument || i;
							b: switch (r) {
								case "title":
									a = i.getElementsByTagName("title")[0], (!a || a[dt] || a[it] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(r), i.head.insertBefore(a, i.querySelector("head > title"))), Pd(a, r, n), a[it] = e, V(a), r = a;
									break a;
								case "link":
									var o = Vf("link", "href", i).get(r + (n.href || ""));
									if (o) {
										for (var c = 0; c < o.length; c++) if (a = o[c], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
											o.splice(c, 1);
											break b;
										}
									}
									a = i.createElement(r), Pd(a, r, n), i.head.appendChild(a);
									break;
								case "meta":
									if (o = Vf("meta", "content", i).get(r + (n.content || ""))) {
										for (c = 0; c < o.length; c++) if (a = o[c], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
											o.splice(c, 1);
											break b;
										}
									}
									a = i.createElement(r), Pd(a, r, n), i.head.appendChild(a);
									break;
								default: throw Error(s(468, r));
							}
							a[it] = e, V(a), r = a;
						}
						e.stateNode = r;
					} else Hf(i, e.type, e.stateNode);
					else e.stateNode = If(i, r, e.memoizedProps);
					else a === r ? r === null && e.stateNode !== null && Kc(e, e.memoizedProps, n.memoizedProps) : (a === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : a.count--, r === null ? Hf(i, e.type, e.stateNode) : If(i, r, e.memoizedProps));
				}
				break;
			case 27:
				ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), n !== null && r & 4 && Kc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), e.flags & 32) {
					i = e.stateNode;
					try {
						Vt(i, "");
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (i = e.memoizedProps, Kc(e, i, n === null ? i : n.memoizedProps)), r & 1024 && (el = !0);
				break;
			case 6:
				if (ml(t, e), _l(e), r & 4) {
					if (e.stateNode === null) throw Error(s(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bf = null, i = hl, hl = gf(t.containerInfo), ml(t, e), hl = i, _l(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				el && (el = !1, vl(e));
				break;
			case 4:
				r = hl, hl = gf(e.stateNode.containerInfo), ml(t, e), _l(e), hl = r;
				break;
			case 12:
				ml(t, e), _l(e);
				break;
			case 31:
				ml(t, e), _l(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, pl(e, r)));
				break;
			case 13:
				ml(t, e), _l(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && ($l = De()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, pl(e, r)));
				break;
			case 22:
				i = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = Qc, d = $c;
				if (Qc = u || i, $c = d || l, ml(t, e), $c = d, Qc = u, _l(e), r & 8192) a: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (n === null || l || Qc || $c || bl(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (a = l.stateNode, i) o = a.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Z(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = i ? "" : l.memoizedProps;
							} catch (e) {
								Z(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								i ? $d(m, !0) : $d(l.stateNode, !1);
							} catch (e) {
								Z(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, pl(e, n))));
				break;
			case 19:
				ml(t, e), _l(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, pl(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: ml(t, e), _l(e);
		}
	}
	function _l(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (qc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(s(160));
				switch (n.tag) {
					case 27:
						var i = n.stateNode;
						Xc(e, Jc(e), i);
						break;
					case 5:
						var a = n.stateNode;
						n.flags & 32 && (Vt(a, ""), n.flags &= -33), Xc(e, Jc(e), a);
						break;
					case 3:
					case 4:
						var o = n.stateNode.containerInfo;
						Yc(e, Jc(e), o);
						break;
					default: throw Error(s(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function vl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			vl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function yl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) il(e, t.alternate, t), t = t.sibling;
	}
	function bl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Bc(4, t, t.return), bl(t);
					break;
				case 1:
					Wc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Hc(t, t.return, n), bl(t);
					break;
				case 27: pf(t.stateNode);
				case 26:
				case 5:
					Wc(t, t.return), bl(t);
					break;
				case 22:
					t.memoizedState === null && bl(t);
					break;
				case 30:
					bl(t);
					break;
				default: bl(t);
			}
			e = e.sibling;
		}
	}
	function xl(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					xl(i, a, n), zc(4, a);
					break;
				case 1:
					if (xl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Ga(c[i], s);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					n && o & 64 && Vc(a), Uc(a, a.return);
					break;
				case 27: Zc(a);
				case 26:
				case 5:
					xl(i, a, n), n && r === null && o & 4 && Gc(a), Uc(a, a.return);
					break;
				case 12:
					xl(i, a, n);
					break;
				case 31:
					xl(i, a, n), n && o & 4 && ul(i, a);
					break;
				case 13:
					xl(i, a, n), n && o & 4 && dl(i, a);
					break;
				case 22:
					a.memoizedState === null && xl(i, a, n), Uc(a, a.return);
					break;
				case 30: break;
				default: xl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Sl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ia(n));
	}
	function Cl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ia(e));
	}
	function wl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Tl(e, t, n, r), t = t.sibling;
	}
	function Tl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				wl(e, t, n, r), i & 2048 && zc(9, t);
				break;
			case 1:
				wl(e, t, n, r);
				break;
			case 3:
				wl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ia(e)));
				break;
			case 12:
				if (i & 2048) {
					wl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else wl(e, t, n, r);
				break;
			case 31:
				wl(e, t, n, r);
				break;
			case 13:
				wl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? wl(e, t, n, r) : (a._visibility |= 2, El(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? wl(e, t, n, r) : Dl(e, t), i & 2048 && Sl(o, t);
				break;
			case 24:
				wl(e, t, n, r), i & 2048 && Cl(t.alternate, t);
				break;
			default: wl(e, t, n, r);
		}
	}
	function El(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					El(a, o, s, c, i), zc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, El(a, o, s, c, i)) : u._visibility & 2 ? El(a, o, s, c, i) : Dl(a, o), i && l & 2048 && Sl(o.alternate, o);
					break;
				case 24:
					El(a, o, s, c, i), i && l & 2048 && Cl(o.alternate, o);
					break;
				default: El(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Dl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Dl(n, r), i & 2048 && Sl(r.alternate, r);
					break;
				case 24:
					Dl(n, r), i & 2048 && Cl(r.alternate, r);
					break;
				default: Dl(n, r);
			}
			t = t.sibling;
		}
	}
	var Ol = 8192;
	function kl(e, t, n) {
		if (e.subtreeFlags & Ol) for (e = e.child; e !== null;) Al(e, t, n), e = e.sibling;
	}
	function Al(e, t, n) {
		switch (e.tag) {
			case 26:
				kl(e, t, n), e.flags & Ol && e.memoizedState !== null && Gf(n, hl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				kl(e, t, n);
				break;
			case 3:
			case 4:
				var r = hl;
				hl = gf(e.stateNode.containerInfo), kl(e, t, n), hl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ol, Ol = 16777216, kl(e, t, n), Ol = r) : kl(e, t, n));
				break;
			default: kl(e, t, n);
		}
	}
	function jl(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ml(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				nl = r, Fl(r, e);
			}
			jl(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Nl(e), e = e.sibling;
	}
	function Nl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ml(e), e.flags & 2048 && Bc(9, e, e.return);
				break;
			case 3:
				Ml(e);
				break;
			case 12:
				Ml(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Pl(e)) : Ml(e);
				break;
			default: Ml(e);
		}
	}
	function Pl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				nl = r, Fl(r, e);
			}
			jl(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Bc(8, t, t.return), Pl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Pl(t));
					break;
				default: Pl(t);
			}
			e = e.sibling;
		}
	}
	function Fl(e, t) {
		for (; nl !== null;) {
			var n = nl;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Bc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ia(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, nl = r;
			else a: for (n = e; nl !== null;) {
				r = nl;
				var i = r.sibling, a = r.return;
				if (al(r), r === n) {
					nl = null;
					break a;
				}
				if (i !== null) {
					i.return = a, nl = i;
					break a;
				}
				nl = a;
			}
		}
	}
	var Il = {
		getCacheForType: function(e) {
			var t = Xi(na), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Xi(na).controller.signal;
		}
	}, Ll = typeof WeakMap == "function" ? WeakMap : Map, q = 0, Rl = null, J = null, Y = 0, X = 0, zl = null, Bl = !1, Vl = !1, Hl = !1, Ul = 0, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = 0, Yl = 0, Xl = null, Zl = null, Ql = !1, $l = 0, eu = 0, tu = Infinity, nu = null, ru = null, iu = 0, au = null, ou = null, su = 0, cu = 0, lu = null, uu = null, du = 0, fu = null;
	function pu() {
		return q & 2 && Y !== 0 ? Y & -Y : O.T === null ? tt() : dd();
	}
	function mu() {
		if (Jl === 0) if (!(Y & 536870912) || W) {
			var e = L;
			L <<= 1, !(L & 3932160) && (L = 262144), Jl = e;
		} else Jl = 536870912;
		return e = Qa.current, e !== null && (e.flags |= 32), Jl;
	}
	function hu(e, t, n) {
		(e === Rl && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (Su(e, 0), yu(e, Y, Jl, !1)), Je(e, n), (!(q & 2) || e !== Rl) && (e === Rl && (!(q & 2) && (Kl |= n), Wl === 4 && yu(e, Y, Jl, !1)), rd(e));
	}
	function gu(e, t, n) {
		if (q & 6) throw Error(s(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || z(e, t), i = r ? Au(e, t) : Ou(e, t, !0), a = r;
		do {
			if (i === 0) {
				Vl && !r && yu(e, t, 0, !1);
				break;
			} else {
				if (n = e.current.alternate, a && !vu(n)) {
					i = Ou(e, t, !1), a = !1;
					continue;
				}
				if (i === 2) {
					if (a = t, e.errorRecoveryDisabledLanes & a) var o = 0;
					else o = e.pendingLanes & -536870913, o = o === 0 ? o & 536870912 ? 536870912 : 0 : o;
					if (o !== 0) {
						t = o;
						a: {
							var c = e;
							i = Xl;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Su(c, o).flags |= 256), o = Ou(c, o, !1), o !== 2) {
								if (Hl && !l) {
									c.errorRecoveryDisabledLanes |= a, Kl |= a, i = 4;
									break a;
								}
								a = Zl, Zl = i, a !== null && (Zl === null ? Zl = a : Zl.push.apply(Zl, a));
							}
							i = o;
						}
						if (a = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					Su(e, 0), yu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, a = i, a) {
						case 0:
						case 1: throw Error(s(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							yu(r, t, Jl, !Bl);
							break a;
						case 2:
							Zl = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(s(329));
					}
					if ((t & 62914560) === t && (i = $l + 300 - De(), 10 < i)) {
						if (yu(r, t, Jl, !Bl), R(r, 0, !0) !== 0) break a;
						su = t, r.timeoutHandle = Kd(_u.bind(null, r, n, Zl, nu, Ql, t, Jl, Kl, Yl, Bl, a, "Throttled", -0, 0), i);
						break a;
					}
					_u(r, n, Zl, nu, Ql, t, Jl, Kl, Yl, Bl, a, null, -0, 0);
				}
			}
			break;
		} while (1);
		rd(e);
	}
	function _u(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: U
			}, Al(t, a, d);
			var m = (a & 62914560) === a ? $l - De() : (a & 4194048) === a ? eu - De() : 0;
			if (m = qf(d, m), m !== null) {
				su = a, e.cancelPendingCommit = m(Lu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), yu(e, a, o, !l);
				return;
			}
		}
		Lu(e, t, a, n, r, i, o, s, c);
	}
	function vu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!_r(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function yu(e, t, n, r) {
		t &= ~ql, t &= ~Kl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - ze(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Xe(e, n, t);
	}
	function bu() {
		return q & 6 ? !0 : (id(0, !1), !1);
	}
	function xu() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, Hi = Vi = null, To(e), Da = null, Oa = 0, e = J;
			for (; e !== null;) Rc(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function Su(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, qd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), su = 0, xu(), Rl = e, J = n = ai(e.current, null), Y = t, X = 0, zl = null, Bl = !1, Vl = z(e, t), Hl = !1, Yl = Jl = ql = Kl = Gl = Wl = 0, Zl = Xl = null, Ql = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - ze(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Ul = t, Yr(), n;
	}
	function Cu(e, t) {
		G = null, O.H = Fs, t === _a || t === ya ? (t = Ta(), X = 3) : t === va ? (t = Ta(), X = 4) : X = t === $s ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, zl = t, J === null && (Wl = 1, qs(e, pi(t, e.current)));
	}
	function wu() {
		var e = Qa.current;
		return e === null ? !0 : (Y & 4194048) === Y ? $a === null : (Y & 62914560) === Y || Y & 536870912 ? e === $a : !1;
	}
	function Tu() {
		var e = O.H;
		return O.H = Fs, e === null ? Fs : e;
	}
	function Eu() {
		var e = O.A;
		return O.A = Il, e;
	}
	function Du() {
		Wl = 4, Bl || (Y & 4194048) !== Y && Qa.current !== null || (Vl = !0), !(Gl & 134217727) && !(Kl & 134217727) || Rl === null || yu(Rl, Y, Jl, !1);
	}
	function Ou(e, t, n) {
		var r = q;
		q |= 2;
		var i = Tu(), a = Eu();
		(Rl !== e || Y !== t) && (nu = null, Su(e, t)), t = !1;
		var o = Wl;
		a: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = zl;
					switch (X) {
						case 8:
							xu(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							Qa.current === null && (t = !0);
							var l = X;
							if (X = 0, zl = null, Pu(e, s, c, l), n && Vl) {
								o = 0;
								break a;
							}
							break;
						default: l = X, X = 0, zl = null, Pu(e, s, c, l);
					}
				}
				ku(), o = Wl;
				break;
			} catch (t) {
				Cu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Hi = Vi = null, q = r, O.H = i, O.A = a, J === null && (Rl = null, Y = 0, Yr()), o;
	}
	function ku() {
		for (; J !== null;) Mu(J);
	}
	function Au(e, t) {
		var n = q;
		q |= 2;
		var r = Tu(), i = Eu();
		Rl !== e || Y !== t ? (nu = null, tu = De() + 500, Su(e, t)) : Vl = z(e, t);
		a: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var a = zl;
					b: switch (X) {
						case 1:
							X = 0, zl = null, Pu(e, t, a, 1);
							break;
						case 2:
						case 9:
							if (xa(a)) {
								X = 0, zl = null, Nu(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || Rl !== e || (X = 7), rd(e);
							}, a.then(t, t);
							break a;
						case 3:
							X = 7;
							break a;
						case 4:
							X = 5;
							break a;
						case 7:
							xa(a) ? (X = 0, zl = null, Nu(t)) : (X = 0, zl = null, Pu(e, t, a, 7));
							break;
						case 5:
							var o = null;
							switch (J.tag) {
								case 26: o = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (o ? Wf(o) : c.stateNode.complete) {
										X = 0, zl = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, Fu(u));
										}
										break b;
									}
							}
							X = 0, zl = null, Pu(e, t, a, 5);
							break;
						case 6:
							X = 0, zl = null, Pu(e, t, a, 6);
							break;
						case 8:
							xu(), Wl = 6;
							break a;
						default: throw Error(s(462));
					}
				}
				ju();
				break;
			} catch (t) {
				Cu(e, t);
			}
		while (1);
		return Hi = Vi = null, O.H = r, O.A = i, q = n, J === null ? (Rl = null, Y = 0, Yr(), Wl) : 0;
	}
	function ju() {
		for (; J !== null && !Te();) Mu(J);
	}
	function Mu(e) {
		var t = kc(e.alternate, e, Ul);
		e.memoizedProps = e.pendingProps, t === null ? Fu(e) : J = t;
	}
	function Nu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = pc(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = pc(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5: To(t);
			default: Rc(n, t), t = J = oi(t, Ul), t = kc(n, t, Ul);
		}
		e.memoizedProps = e.pendingProps, t === null ? Fu(e) : J = t;
	}
	function Pu(e, t, n, r) {
		Hi = Vi = null, To(t), Da = null, Oa = 0;
		var i = t.return;
		try {
			if (Qs(e, i, t, n, Y)) {
				Wl = 1, qs(e, pi(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			Wl = 1, qs(e, pi(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (W || r === 1 ? e = !0 : Vl || Y & 536870912 ? e = !1 : (Bl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Qa.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Iu(t, e)) : Fu(t);
	}
	function Fu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Iu(t, Bl);
				return;
			}
			e = t.return;
			var n = Ic(t.alternate, t, Ul);
			if (n !== null) {
				J = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		Wl === 0 && (Wl = 5);
	}
	function Iu(e, t) {
		do {
			var n = Lc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		Wl = 6, J = null;
	}
	function Lu(e, t, n, r, i, a, o, c, l) {
		e.cancelPendingCommit = null;
		do
			Hu();
		while (iu !== 0);
		if (q & 6) throw Error(s(327));
		if (t !== null) {
			if (t === e.current) throw Error(s(177));
			if (a = t.lanes | t.childLanes, a |= Jr, Ye(e, n, a, o, c, l), e === Rl && (J = Rl = null, Y = 0), ou = t, au = e, su = n, cu = a, lu = i, uu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Xu(je, function() {
				return Uu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = O.T, O.T = null, i = k.p, k.p = 2, o = q, q |= 4;
				try {
					rl(e, t, n);
				} finally {
					q = o, k.p = i, O.T = r;
				}
			}
			iu = 1, Ru(), zu(), Bu();
		}
	}
	function Ru() {
		if (iu === 1) {
			iu = 0;
			var e = au, t = ou, n = (t.flags & 13878) != 0;
			if (t.subtreeFlags & 13878 || n) {
				n = O.T, O.T = null;
				var r = k.p;
				k.p = 2;
				var i = q;
				q |= 4;
				try {
					gl(t, e);
					var a = zd, o = Sr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && xr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Cr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = br(s, h), v = br(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					sp = !!Rd, zd = Rd = null;
				} finally {
					q = i, k.p = r, O.T = n;
				}
			}
			e.current = t, iu = 2;
		}
	}
	function zu() {
		if (iu === 2) {
			iu = 0;
			var e = au, t = ou, n = (t.flags & 8772) != 0;
			if (t.subtreeFlags & 8772 || n) {
				n = O.T, O.T = null;
				var r = k.p;
				k.p = 2;
				var i = q;
				q |= 4;
				try {
					il(e, t.alternate, t);
				} finally {
					q = i, k.p = r, O.T = n;
				}
			}
			iu = 3;
		}
	}
	function Bu() {
		if (iu === 4 || iu === 3) {
			iu = 0, Ee();
			var e = au, t = ou, n = su, r = uu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? iu = 5 : (iu = 0, ou = au = null, Vu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (ru = null), et(n), t = t.stateNode, Le && typeof Le.onCommitFiberRoot == "function") try {
				Le.onCommitFiberRoot(Ie, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = O.T, i = k.p, k.p = 2, O.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					O.T = t, k.p = i;
				}
			}
			su & 3 && Hu(), rd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === fu ? du++ : (du = 0, fu = e) : du = 0, id(0, !1);
		}
	}
	function Vu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ia(t)));
	}
	function Hu() {
		return Ru(), zu(), Bu(), Uu();
	}
	function Uu() {
		if (iu !== 5) return !1;
		var e = au, t = cu;
		cu = 0;
		var n = et(su), r = O.T, i = k.p;
		try {
			k.p = 32 > n ? 32 : n, O.T = null, n = lu, lu = null;
			var a = au, o = su;
			if (iu = 0, ou = au = null, su = 0, q & 6) throw Error(s(331));
			var c = q;
			if (q |= 4, Nl(a.current), Tl(a, a.current, o, n), q = c, id(0, !1), Le && typeof Le.onPostCommitFiberRoot == "function") try {
				Le.onPostCommitFiberRoot(Ie, a);
			} catch {}
			return !0;
		} finally {
			k.p = i, O.T = r, Vu(e, t);
		}
	}
	function Wu(e, t, n) {
		t = pi(n, t), t = Ys(e.stateNode, t, 2), e = za(e, t, 2), e !== null && (Je(e, 2), rd(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) Wu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Wu(t, e, n);
				break;
			} else if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ru === null || !ru.has(r))) {
					e = pi(n, e), n = Xs(2), r = za(t, n, 2), r !== null && (Zs(n, r, t, e), Je(r, 2), rd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Gu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Ll();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Hl = !0, i.add(n), e = Ku.bind(null, e, t, n), t.then(e, e));
	}
	function Ku(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Rl === e && (Y & n) === n && (Wl === 4 || Wl === 3 && (Y & 62914560) === Y && 300 > De() - $l ? !(q & 2) && Su(e, 0) : ql |= n, Yl === Y && (Yl = 0)), rd(e);
	}
	function qu(e, t) {
		t === 0 && (t = Ke()), e = Qr(e, t), e !== null && (Je(e, t), rd(e));
	}
	function Ju(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), qu(e, n);
	}
	function Yu(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(s(314));
		}
		r !== null && r.delete(t), qu(e, n);
	}
	function Xu(e, t) {
		return I(e, t);
	}
	var Zu = null, Qu = null, $u = !1, ed = !1, td = !1, nd = 0;
	function rd(e) {
		e !== Qu && e.next === null && (Qu === null ? Zu = Qu = e : Qu = Qu.next = e), ed = !0, $u || ($u = !0, ud());
	}
	function id(e, t) {
		if (!td && ed) {
			td = !0;
			do
				for (var n = !1, r = Zu; r !== null;) {
					if (!t) if (e !== 0) {
						var i = r.pendingLanes;
						if (i === 0) var a = 0;
						else {
							var o = r.suspendedLanes, s = r.pingedLanes;
							a = (1 << 31 - ze(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
						}
						a !== 0 && (n = !0, ld(r, a));
					} else a = Y, a = R(r, r === Rl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || z(r, a) || (n = !0, ld(r, a));
					r = r.next;
				}
			while (n);
			td = !1;
		}
	}
	function ad() {
		od();
	}
	function od() {
		ed = $u = !1;
		var e = 0;
		nd !== 0 && Gd() && (e = nd);
		for (var t = De(), n = null, r = Zu; r !== null;) {
			var i = r.next, a = sd(r, t);
			a === 0 ? (r.next = null, n === null ? Zu = i : n.next = i, i === null && (Qu = n)) : (n = r, (e !== 0 || a & 3) && (ed = !0)), r = i;
		}
		iu !== 0 && iu !== 5 || id(e, !1), nd !== 0 && (nd = 0);
	}
	function sd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ze(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = B(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Rl, n = Y, n = R(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && we(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || z(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && we(r), et(n)) {
				case 2:
				case 8:
					n = Ae;
					break;
				case 32:
					n = je;
					break;
				case 268435456:
					n = Ne;
					break;
				default: n = je;
			}
			return r = cd.bind(null, e), n = I(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && we(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function cd(e, t) {
		if (iu !== 0 && iu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Hu() && e.callbackNode !== n) return null;
		var r = Y;
		return r = R(e, e === Rl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (gu(e, r, t), sd(e, De()), e.callbackNode != null && e.callbackNode === n ? cd.bind(null, e) : null);
	}
	function ld(e, t) {
		if (Hu()) return null;
		gu(e, t, !0);
	}
	function ud() {
		Yd(function() {
			q & 6 ? I(ke, ad) : od();
		});
	}
	function dd() {
		if (nd === 0) {
			var e = sa;
			e === 0 && (e = Ue, Ue <<= 1, !(Ue & 261888) && (Ue = 256)), nd = e;
		}
		return nd;
	}
	function fd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Jt("" + e);
	}
	function pd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function md(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = fd((i[at] || null).action), o = r.submitter;
			o && (t = (t = o[at] || null) ? fd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new gn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (nd !== 0) {
								var e = o ? pd(i, o) : new FormData(i);
								xs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? pd(i, o) : new FormData(i), xs(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var hd = 0; hd < Ur.length; hd++) {
		var gd = Ur[hd];
		Wr(gd.toLowerCase(), "on" + (gd[0].toUpperCase() + gd.slice(1)));
	}
	Wr(Fr, "onAnimationEnd"), Wr(Ir, "onAnimationIteration"), Wr(Lr, "onAnimationStart"), Wr("dblclick", "onDoubleClick"), Wr("focusin", "onFocus"), Wr("focusout", "onBlur"), Wr(Rr, "onTransitionRun"), Wr(zr, "onTransitionStart"), Wr(Br, "onTransitionCancel"), Wr(Vr, "onTransitionEnd"), bt("onMouseEnter", ["mouseout", "mouseover"]), bt("onMouseLeave", ["mouseout", "mouseover"]), bt("onPointerEnter", ["pointerout", "pointerover"]), bt("onPointerLeave", ["pointerout", "pointerover"]), yt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), yt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), yt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), yt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), yt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), yt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var _d = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), vd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_d));
	function yd(e, t) {
		t = (t & 4) != 0;
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Gr(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Gr(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[st];
		n === void 0 && (n = t[st] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Cd(t, e, 2, !1), n.add(r));
	}
	function bd(e, t, n) {
		var r = 0;
		t && (r |= 4), Cd(n, e, r, t);
	}
	var xd = "_reactListening" + Math.random().toString(36).slice(2);
	function Sd(e) {
		if (!e[xd]) {
			e[xd] = !0, _t.forEach(function(t) {
				t !== "selectionchange" && (vd.has(t) || bd(t, !1, e), bd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[xd] || (t[xd] = !0, bd("selectionchange", !1, t));
		}
	}
	function Cd(e, t, n, r) {
		switch (mp(t)) {
			case 2:
				var i = cp;
				break;
			case 8:
				i = lp;
				break;
			default: i = up;
		}
		n = i.bind(null, t, n, e), i = void 0, !an || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function wd(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = pt(s), o === null) return;
					if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
						r = a = o;
						continue a;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		tn(function() {
			var r = a, i = Xt(n), o = [];
			a: {
				var s = Hr.get(e);
				if (s !== void 0) {
					var c = gn, u = e;
					switch (e) {
						case "keypress": if (dn(n) === 0) break a;
						case "keydown":
						case "keyup":
							c = Pn;
							break;
						case "focusin":
							u = "focus", c = Tn;
							break;
						case "focusout":
							u = "blur", c = Tn;
							break;
						case "beforeblur":
						case "afterblur":
							c = Tn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							c = Cn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							c = wn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							c = In;
							break;
						case Fr:
						case Ir:
						case Lr:
							c = En;
							break;
						case Vr:
							c = Ln;
							break;
						case "scroll":
						case "scrollend":
							c = vn;
							break;
						case "wheel":
							c = Rn;
							break;
						case "copy":
						case "cut":
						case "paste":
							c = Dn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							c = Fn;
							break;
						case "toggle":
						case "beforetoggle": c = zn;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = nn(m, p), g != null && d.push(Td(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (s = new c(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (s = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", s && n !== Yt && (u = n.relatedTarget || n.fromElement) && (pt(u) || u[ot])) break a;
					if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (u = n.relatedTarget || n.toElement, c = r, u = u ? pt(u) : null, u !== null && (f = l(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (c = null, u = r), c !== u)) {
						if (d = Cn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Fn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? s : ht(c), h = u == null ? s : ht(u), s = new d(g, m + "leave", c, n, i), s.target = f, s.relatedTarget = h, g = null, pt(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, c && u) b: {
							for (d = Dd, p = c, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						c !== null && Od(o, s, c, d, !1), u !== null && f !== null && Od(o, f, u, d, !0);
					}
				}
				a: {
					if (s = r ? ht(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var v = ar;
					else if ($n(s)) if (or) v = hr;
					else {
						v = pr;
						var y = fr;
					}
					else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && Gt(r.elementType) && (v = ar) : v = mr;
					if (v &&= v(e, r)) {
						er(o, v, n, i);
						break a;
					}
					y && y(e, s, r), e === "focusout" && r && s.type === "number" && r.memoizedProps.value != null && Lt(s, "number", s.value);
				}
				switch (y = r ? ht(r) : window, e) {
					case "focusin":
						($n(y) || y.contentEditable === "true") && (Tr = y, Er = r, Dr = null);
						break;
					case "focusout":
						Dr = Er = Tr = null;
						break;
					case "mousedown":
						Or = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Or = !1, kr(o, n, i);
						break;
					case "selectionchange": if (wr) break;
					case "keydown":
					case "keyup": kr(o, n, i);
				}
				var b;
				if (Vn) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else Yn ? qn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (Wn && n.locale !== "ko" && (Yn || x !== "onCompositionStart" ? x === "onCompositionEnd" && Yn && (b = un()) : (sn = i, cn = "value" in sn ? sn.value : sn.textContent, Yn = !0)), y = Ed(r, x), 0 < y.length && (x = new On(x, e, null, n, i), o.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = Jn(n), b !== null && (x.data = b)))), (b = Un ? Xn(e, n) : Zn(e, n)) && (x = Ed(r, "onBeforeInput"), 0 < x.length && (y = new On("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: y,
					listeners: x
				}), y.data = b)), md(o, e, r, n, i);
			}
			yd(o, t);
		});
	}
	function Td(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Ed(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = nn(e, n), i != null && r.unshift(Td(e, i, a)), i = nn(e, t), i != null && r.push(Td(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Dd(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Od(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = nn(n, a), l != null && o.unshift(Td(n, l, c))) : i || (l = nn(n, a), l != null && o.push(Td(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var kd = /\r\n?/g, Ad = /\u0000|\uFFFD/g;
	function jd(e) {
		return (typeof e == "string" ? e : "" + e).replace(kd, "\n").replace(Ad, "");
	}
	function Md(e, t) {
		return t = jd(t), jd(e) === t;
	}
	function $(e, t, n, r, i, a) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Vt(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Vt(e, "" + r);
				break;
			case "className":
				Tt(e, "class", r);
				break;
			case "tabIndex":
				Tt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Tt(e, n, r);
				break;
			case "style":
				Wt(e, r, a);
				break;
			case "data": if (t !== "object") {
				Tt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href")) {
					e.removeAttribute(n);
					break;
				}
				if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Jt("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else typeof a == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", i.name, i, null), $(e, t, "formEncType", i.formEncType, i, null), $(e, t, "formMethod", i.formMethod, i, null), $(e, t, "formTarget", i.formTarget, i, null)) : ($(e, t, "encType", i.encType, i, null), $(e, t, "method", i.method, i, null), $(e, t, "target", i.target, i, null)));
				if (r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Jt("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = U);
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(s(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = Jt("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), wt(e, "popover", r);
				break;
			case "xlinkActuate":
				Et(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Et(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Et(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Et(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Et(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Et(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Et(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Et(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Et(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				wt(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Kt.get(n) || n, wt(e, n, r));
		}
	}
	function Nd(e, t, n, r, i, a) {
		switch (n) {
			case "style":
				Wt(e, r, a);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(s(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(s(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? Vt(e, r) : (typeof r == "number" || typeof r == "bigint") && Vt(e, "" + r);
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = U);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!vt.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), a = e[at] || null, a = a == null ? null : a[n], typeof a == "function" && e.removeEventListener(t, a, i), typeof r == "function")) {
					typeof a != "function" && a !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : wt(e, n, r);
			}
		}
	}
	function Pd(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, i = !1, a;
				for (a in n) if (n.hasOwnProperty(a)) {
					var o = n[a];
					if (o != null) switch (a) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(s(137, t));
						default: $(e, t, a, o, n, null);
					}
				}
				i && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = a = o = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							o = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							a = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(s(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				It(e, a, c, l, u, o, i, !1);
				return;
			case "select":
				for (i in Q("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (c = n[i], c != null)) switch (i) {
					case "value":
						a = c;
						break;
					case "defaultValue":
						o = c;
						break;
					case "multiple": r = c;
					default: $(e, t, i, c, n, null);
				}
				t = a, n = o, e.multiple = !!r, t == null ? n != null && Rt(e, !!r, n, !0) : Rt(e, !!r, t, !1);
				return;
			case "textarea":
				for (o in Q("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (c = n[o], c != null)) switch (o) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						i = c;
						break;
					case "children":
						a = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(s(91));
						break;
					default: $(e, t, o, c, n, null);
				}
				Bt(e, r, i, a);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: $(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < _d.length; r++) Q(_d[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(s(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (Gt(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Nd(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
	}
	function Fd(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var i = null, a = null, o = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							a = m;
							break;
						case "name":
							i = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							o = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(s(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				Ft(e, o, c, l, u, d, a, i);
				return;
			case "select":
				for (a in m = o = c = p = null, n) if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(a) || $(e, t, a, null, r, l);
				}
				for (i in r) if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						c = a;
						break;
					case "multiple": o = a;
					default: a !== l && $(e, t, i, a, r, l);
				}
				t = c, n = o, r = m, p == null ? !!r != !!n && (t == null ? Rt(e, !!n, n ? [] : "", !1) : Rt(e, !!n, t, !0)) : Rt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: $(e, t, c, null, r, i);
				}
				for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
					case "value":
						p = i;
						break;
					case "defaultValue":
						m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(s(91));
						break;
					default: i !== a && $(e, t, o, i, r, a);
				}
				zt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: $(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: $(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(s(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (Gt(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Nd(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Nd(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function Id(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Ld() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && Id(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && Id(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Rd = null, zd = null;
	function Bd(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Vd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Hd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Ud(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Wd = null;
	function Gd() {
		var e = window.event;
		return e && e.type === "popstate" ? e === Wd ? !1 : (Wd = e, !0) : (Wd = null, !1);
	}
	var Kd = typeof setTimeout == "function" ? setTimeout : void 0, qd = typeof clearTimeout == "function" ? clearTimeout : void 0, Jd = typeof Promise == "function" ? Promise : void 0, Yd = typeof queueMicrotask == "function" ? queueMicrotask : Jd === void 0 ? Kd : function(e) {
		return Jd.resolve(null).then(e).catch(Xd);
	};
	function Xd(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Zd(e) {
		return e === "head";
	}
	function Qd(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$" || n === "/&") {
				if (r === 0) {
					e.removeChild(i), Np(t);
					return;
				}
				r--;
			} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
			else if (n === "html") pf(e.ownerDocument.documentElement);
			else if (n === "head") {
				n = e.ownerDocument.head, pf(n);
				for (var a = n.firstChild; a;) {
					var o = a.nextSibling, s = a.nodeName;
					a[dt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
				}
			} else n === "body" && pf(e.ownerDocument.body);
			n = i;
		} while (n);
		Np(t);
	}
	function $d(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) if (n = r.data, n === "/$") {
				if (e === 0) break;
				e--;
			} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			n = r;
		} while (n);
	}
	function ef(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					ef(n), ft(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function tf(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) if (t === "input" && e.type === "hidden") {
				var a = i.name == null ? null : "" + i.name;
				if (i.type === "hidden" && e.getAttribute("name") === a) return e;
			} else return e;
			else if (!e[dt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = cf(e.nextSibling), e === null) break;
		}
		return null;
	}
	function nf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function rf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function af(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function of(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function sf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function cf(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var lf = null;
	function uf(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return cf(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function df(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function ff(e, t, n) {
		switch (t = Bd(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(s(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(s(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(s(454));
				return e;
			default: throw Error(s(451));
		}
	}
	function pf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		ft(e);
	}
	var mf = /* @__PURE__ */ new Map(), hf = /* @__PURE__ */ new Set();
	function gf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var _f = k.d;
	k.d = {
		f: vf,
		r: yf,
		D: Sf,
		C: Cf,
		L: wf,
		m: Tf,
		X: Df,
		S: Ef,
		M: Of
	};
	function vf() {
		var e = _f.f(), t = bu();
		return e || t;
	}
	function yf(e) {
		var t = mt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Cs(t) : _f.r(e);
	}
	var bf = typeof document > "u" ? null : document;
	function xf(e, t, n) {
		var r = bf;
		if (r && typeof t == "string" && t) {
			var i = Pt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), hf.has(i) || (hf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Pd(t, "link", e), V(t), r.head.appendChild(t)));
		}
	}
	function Sf(e) {
		_f.D(e), xf("dns-prefetch", e, null);
	}
	function Cf(e, t) {
		_f.C(e, t), xf("preconnect", e, t);
	}
	function wf(e, t, n) {
		_f.L(e, t, n);
		var r = bf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Pt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Pt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Pt(n.imageSizes) + "\"]")) : i += "[href=\"" + Pt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Af(e);
					break;
				case "script": a = Pf(e);
			}
			mf.has(a) || (e = h({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), mf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Pd(t, "link", e), V(t), r.head.appendChild(t)));
		}
	}
	function Tf(e, t) {
		_f.m(e, t);
		var n = bf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Pt(r) + "\"][href=\"" + Pt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Pf(e);
			}
			if (!mf.has(a) && (e = h({
				rel: "modulepreload",
				href: e
			}, t), mf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Ff(a))) return;
				}
				r = n.createElement("link"), Pd(r, "link", e), V(r), n.head.appendChild(r);
			}
		}
	}
	function Ef(e, t, n) {
		_f.S(e, t, n);
		var r = bf;
		if (r && e) {
			var i = gt(r).hoistableStyles, a = Af(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(jf(a))) s.loading = 5;
				else {
					e = h({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = mf.get(a)) && Rf(e, n);
					var c = o = r.createElement("link");
					V(c), Pd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Lf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Df(e, t) {
		_f.X(e, t);
		var n = bf;
		if (n && e) {
			var r = gt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), V(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Of(e, t) {
		_f.M(e, t);
		var n = bf;
		if (n && e) {
			var r = gt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), V(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t, n, r) {
		var i = (i = pe.current) ? gf(i) : null;
		if (!i) throw Error(s(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = gt(i).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Af(n.href);
					var a = gt(i).hoistableStyles, o = a.get(e);
					if (o || (i = i.ownerDocument || i, o = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, a.set(e, o), (a = i.querySelector(jf(e))) && !a._p && (o.instance = a, o.state.loading = 5), mf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, mf.set(e, n), a || Nf(i, e, n, o.state))), t && r === null) throw Error(s(528, ""));
					return o;
				}
				if (t && r !== null) throw Error(s(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = gt(i).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(s(444, e));
		}
	}
	function Af(e) {
		return "href=\"" + Pt(e) + "\"";
	}
	function jf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Mf(e) {
		return h({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Nf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Pd(t, "link", n), V(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + Pt(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Pt(n.href) + "\"]");
				if (r) return t.instance = r, V(r), r;
				var i = h({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), V(r), Pd(r, "style", i), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = Af(n.href);
				var a = e.querySelector(jf(i));
				if (a) return t.state.loading |= 4, t.instance = a, V(a), a;
				r = Mf(n), (i = mf.get(i)) && Rf(r, i), a = (e.ownerDocument || e).createElement("link"), V(a);
				var o = a;
				return o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Pd(a, "link", r), t.state.loading |= 4, Lf(a, n.precedence, e), t.instance = a;
			case "script": return a = Pf(n.src), (i = e.querySelector(Ff(a))) ? (t.instance = i, V(i), i) : (r = n, (i = mf.get(a)) && (r = h({}, n), zf(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), V(i), Pd(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(s(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
		return t.instance;
	}
	function Lf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Rf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function zf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Bf = null;
	function Vf(e, t, n) {
		if (Bf === null) {
			var r = /* @__PURE__ */ new Map(), i = Bf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Bf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[dt] || a[it] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Hf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Uf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Wf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Gf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Af(r.href), a = t.querySelector(jf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, V(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement("link"), V(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Pd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var Kf = 0;
	function qf(e, t) {
		return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Ld());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > Kf ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function Jf() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) Xf(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var Yf = null;
	function Xf(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = /* @__PURE__ */ new Map(), t.forEach(Zf, e), Yf = null, Jf.call(e));
	}
	function Zf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Yf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Yf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var Qf = {
		$$typeof: C,
		Provider: null,
		Consumer: null,
		_currentValue: ce,
		_currentValue2: ce,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = qe(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = qe(0), this.hiddenUpdates = qe(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ri(3, null, null, t), e.current = a, a.stateNode = e, t = ra(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Ia(a), e;
	}
	function tp(e) {
		return e ? (e = ti, e) : ti;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ra(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = za(e, r, t), n !== null && (hu(n, e, t), Ba(n, e, t));
	}
	function rp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ip(e, t) {
		rp(e, t), (e = e.alternate) && rp(e, t);
	}
	function ap(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Qr(e, 67108864);
			t !== null && hu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = pu();
			t = $e(t);
			var n = Qr(e, t);
			n !== null && hu(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = O.T;
		O.T = null;
		var a = k.p;
		try {
			k.p = 2, up(e, t, n, r);
		} finally {
			k.p = a, O.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = O.T;
		O.T = null;
		var a = k.p;
		try {
			k.p = 8, up(e, t, n, r);
		} finally {
			k.p = a, O.T = i;
		}
	}
	function up(e, t, n, r) {
		if (sp) {
			var i = dp(r);
			if (i === null) wd(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = mt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Ge(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ze(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									rd(a), !(q & 6) && (tu = De() + 500, id(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Qr(a, 2), s !== null && hu(s, a, 2), bu(), ip(a, 2);
					}
					if (a = dp(r), a === null && wd(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else wd(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = Xt(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = pt(e), e !== null) {
			var t = l(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = u(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = d(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return fp = e, null;
	}
	function mp(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Oe()) {
				case ke: return 2;
				case Ae: return 8;
				case je:
				case Me: return 32;
				case Ne: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hp = !1, gp = null, _p = null, vp = null, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = [], Sp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Cp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				gp = null;
				break;
			case "dragenter":
			case "dragleave":
				_p = null;
				break;
			case "mouseover":
			case "mouseout":
				vp = null;
				break;
			case "pointerover":
			case "pointerout":
				yp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": bp.delete(t.pointerId);
		}
	}
	function wp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = mt(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Tp(e, t, n, r, i) {
		switch (t) {
			case "focusin": return gp = wp(gp, e, t, n, r, i), !0;
			case "dragenter": return _p = wp(_p, e, t, n, r, i), !0;
			case "mouseover": return vp = wp(vp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ep(e) {
		var t = pt(e.target);
		if (t !== null) {
			var n = l(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = u(n), t !== null) {
						e.blockedOn = t, nt(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = d(n), t !== null) {
						e.blockedOn = t, nt(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Dp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = dp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Yt = r, n.target.dispatchEvent(r), Yt = null;
			} else return t = mt(n), t !== null && ap(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Op(e, t, n) {
		Dp(e) && n.delete(t);
	}
	function kp() {
		hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
	}
	function Ap(e, n) {
		e.blockedOn === n && (e.blockedOn = null, hp || (hp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)));
	}
	var jp = null;
	function Mp(e) {
		jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			jp === e && (jp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (pp(r || n) === null) continue;
					break;
				}
				var a = mt(n);
				a !== null && (e.splice(t, 3), t -= 3, xs(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Np(e) {
		function t(t) {
			return Ap(t, e);
		}
		gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
		for (var n = 0; n < xp.length; n++) {
			var r = xp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[at] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[at] || null) s = o.formAction;
					else if (pp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
			}
		}
	}
	function Pp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Fp(e) {
		this._internalRoot = e;
	}
	Ip.prototype.render = Fp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(s(409));
		var n = t.current;
		np(n, pu(), e, t, null, null);
	}, Ip.prototype.unmount = Fp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			np(e.current, 2, null, e, null, null), bu(), t[ot] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = tt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
			xp.splice(n, 0, e), n === 0 && Ep(e);
		}
	};
	var Lp = r.version;
	if (Lp !== "19.2.6") throw Error(s(527, Lp, "19.2.6"));
	k.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
		return e = p(t), e = e === null ? null : m(e), e = e === null ? null : e.stateNode, e;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.6",
		rendererPackageName: "react-dom",
		currentDispatcherRef: O,
		reconcilerVersion: "19.2.6"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!zp.isDisabled && zp.supportsFiber) try {
			Ie = zp.inject(Rp), Le = zp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!c(e)) throw Error(s(299));
		var n = !1, r = "", i = Ws, a = Gs, o = Ks;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, i, a, o, Pp), e[ot] = t.current, Sd(e), new Fp(t);
	};
})), c = (/* @__PURE__ */ e(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = s();
})))(), l = i();
function u(e) {
	let t = (typeof window > "u" ? void 0 : window.__PAPER_WAR_ASSET_BASE__)?.replace(/\/$/, "") ?? "/assets";
	return e.startsWith(`${t}/`) ? e : `${t}/${e.replace(/^\/?assets\//, "").replace(/^\//, "")}`;
}
//#endregion
//#region app/game/data.ts
var d = 1.4, f = 1600 * d, p = 900 * d, m = 1.35, h = .82, g = 1.25, _ = [
	"swordShield",
	"spearShield",
	"greatsword",
	"archer",
	"skirmisher",
	"strategist",
	"warDrum",
	"ballista",
	"lassoCavalry",
	"horseArcher",
	"cavalry",
	"warElephant",
	"heroInfantry",
	"heroArcher",
	"heroCavalry"
], v = {
	swordShield: {
		key: "swordShield",
		baseType: "swordShield",
		name: "盾剑步兵",
		subtitle: "稳固的正面防线",
		image: "/assets/tokens/sword-shield.png",
		cost: 300,
		soldiers: 24,
		health: 112,
		armor: 48,
		shield: 55,
		accuracy: 68,
		evasion: 8,
		meleeDamage: 20,
		armorPierce: 6,
		attackInterval: 1.12,
		reach: 27,
		speed: 42,
		morale: 80,
		mass: 1.2,
		stability: 115,
		collisionRadius: 10,
		chargeDamage: 12,
		ai: "保持队形推进，优先保护弓兵；受到箭火时主动朝威胁转向。",
		traits: [
			{
				name: "盾牌防护",
				effect: "正面 120° 内受到远程伤害降低 55%，受到近战伤害降低 22%",
				trigger: "攻击从士兵正面命中时自动生效"
			},
			{
				name: "步兵冲锋",
				effect: "首次接触时获得 12 点基础冲锋伤害，并按质量与相对速度追加冲击伤害",
				trigger: "连续移动 3 秒且体力不低于 55% 后首次接敌"
			},
			{
				name: "坚守士气",
				effect: "基础士气 80；阵亡、骑兵碾压与包夹会降低士气，休息与战胜敌人可恢复"
			}
		]
	},
	spearShield: {
		key: "spearShield",
		baseType: "spearShield",
		name: "盾枪步兵",
		subtitle: "专门阻止骑兵与巨兽冲锋",
		image: "/assets/tokens/spear-shield.png",
		cost: 320,
		soldiers: 24,
		health: 102,
		armor: 40,
		shield: 48,
		accuracy: 63,
		evasion: 6,
		meleeDamage: 20,
		armorPierce: 9,
		attackInterval: 1.32,
		reach: 42,
		speed: 38,
		morale: 76,
		mass: 1.25,
		stability: 135,
		collisionRadius: 10,
		chargeDamage: 8,
		passiveSkill: {
			key: "spearWall",
			name: "枪阵",
			effect: "对骑兵和战象伤害提高至 2.2 倍；正面承受大型单位冲撞时，将其冲击力与冲锋伤害降至 35%，自身稳定提高至 2.6 倍，并造成 24 点反冲伤害",
			trigger: "敌方骑兵或战象进入 190 距离且本队速度低于 8 时自动架枪"
		},
		ai: "优先拦截骑兵与战象；大型单位进入 190 距离且本队速度低于 8 时自动结成枪阵。",
		traits: [
			{
				name: "盾牌防护",
				effect: "正面 120° 内受到远程伤害降低 48%，受到近战伤害降低 22%",
				trigger: "攻击从士兵正面命中时自动生效"
			},
			{
				name: "反骑长枪",
				effect: "普通状态对骑兵和战象伤害提高至 1.9 倍；枪阵生效时提高至 2.2 倍",
				trigger: "攻击骑兵或战象时自动生效"
			},
			{
				name: "步兵冲锋",
				effect: "首次接触时获得 8 点基础冲锋伤害，并按质量与相对速度追加冲击伤害",
				trigger: "连续移动 3 秒且体力不低于 55% 后首次接敌"
			}
		]
	},
	greatsword: {
		key: "greatsword",
		baseType: "greatsword",
		name: "双手剑步兵",
		subtitle: "撕开重甲的突击队",
		image: "/assets/tokens/greatsword.png",
		cost: 420,
		soldiers: 18,
		health: 106,
		armor: 34,
		shield: 0,
		accuracy: 74,
		evasion: 10,
		meleeDamage: 36,
		armorPierce: 22,
		attackInterval: 1.42,
		reach: 34,
		speed: 46,
		morale: 72,
		mass: 1.3,
		stability: 85,
		collisionRadius: 10,
		chargeDamage: 19,
		heroSkill: {
			name: "突击冲锋",
			cooldown: 40,
			duration: 4,
			effect: "全军团移动速度提高 50%；首次接触仍结算 19 点基础冲锋伤害，并按质量与相对速度追加冲击伤害",
			trigger: "目标进入约 4 秒路程时自动使用"
		},
		passiveSkill: {
			key: "lastStandFrenzy",
			name: "背水狂暴",
			effect: "兵团攻击速度提高 30%，触发时所有幸存者立即恢复完整体力",
			trigger: "兵团存活人数降至一半或更少时触发，每场战斗一次"
		},
		ai: "优先攻击盾牌步兵和已经交战的敌军，尝试从侧面接近。",
		traits: [
			{
				name: "破甲巨刃",
				effect: "每次近战攻击拥有 22 点穿甲，并从目标护甲中直接扣除后再计算减伤"
			},
			{
				name: "侧翼斩击",
				effect: "从目标侧后方命中时，最终近战伤害提高 25%",
				trigger: "攻击方向与目标正面夹角超过 120°"
			},
			{
				name: "突击冲锋",
				effect: "发动后 4 秒内移动速度提高 50%；首次接触时获得 19 点基础冲锋伤害，并按质量与相对速度追加冲击伤害；冷却 40 秒",
				trigger: "目标进入约 4 秒路程时自动发动；连续移动 3 秒且体力不低于 55% 后首次接敌可造成冲击"
			},
			{
				name: "无遮防护",
				effect: "没有盾牌，无法获得正面远程或近战盾牌减伤"
			}
		]
	},
	archer: {
		key: "archer",
		baseType: "archer",
		name: "弓兵",
		subtitle: "停稳后齐射的远程火力",
		image: "/assets/tokens/archer.png",
		cost: 380,
		soldiers: 20,
		health: 74,
		armor: 15,
		shield: 0,
		accuracy: 56,
		evasion: 12,
		meleeDamage: 10,
		armorPierce: 2,
		attackInterval: 1.55,
		reach: 24,
		speed: 40,
		morale: 60,
		mass: .85,
		stability: 45,
		collisionRadius: 9,
		chargeDamage: 4,
		rangedDamage: 23,
		range: 340,
		reload: 2.25,
		projectileSpeed: 285,
		ammo: 40,
		ai: "每名弓兵携带 40 支箭；必须全队停稳后才会装填和射击，近战敌人逼近时停止射击并撤离，无法脱离或箭矢耗尽时改用近战武器。",
		traits: [
			{
				name: "个人箭袋",
				effect: "每名弓兵携带 40 支箭；发射时独立消耗个人弹药"
			},
			{
				name: "高地射击",
				effect: "本方独占高地且目标不在同一高地时，有效射程提高 30%"
			},
			{
				name: "定点齐射",
				effect: "只有军团和射手都停稳时才会装填和放箭；移动与撤退期间完全停止远程攻击"
			},
			{
				name: "撤离近敌",
				effect: "近战敌人逼近时停止射击并拉开距离；无法脱离或个人弹药耗尽时改用较弱近战武器"
			},
			{
				name: "无遮防护",
				effect: "没有盾牌，无法获得正面远程或近战盾牌减伤"
			}
		]
	},
	skirmisher: {
		key: "skirmisher",
		baseType: "skirmisher",
		name: "标枪散兵",
		subtitle: "中程重投、游击撤退与骑兵冲锋压制",
		image: "/assets/tokens/skirmisher.png",
		cost: 440,
		soldiers: 16,
		health: 78,
		armor: 12,
		shield: 0,
		accuracy: 64,
		evasion: 18,
		meleeDamage: 14,
		armorPierce: 20,
		attackInterval: 1.25,
		reach: 30,
		speed: 50,
		morale: 58,
		mass: .8,
		stability: 42,
		collisionRadius: 9,
		chargeDamage: 5,
		rangedDamage: 48,
		range: 240,
		reload: 3.1,
		projectileSpeed: 240,
		ammo: 5,
		ai: "保持在标枪射程边缘，优先向正在蓄势或冲锋的骑兵齐射；近敌逼迫时边撤边投，弹药耗尽后才使用短矛近战。",
		traits: [
			{
				name: "重型标枪",
				effect: `全队同时投掷，命中产生 110 点冲击力；对骑兵与战象的远程伤害提高至 ${m} 倍，每名散兵携带 5 支`,
				trigger: "远程命中骑兵、骑射手或战象时自动生效"
			},
			{
				name: "断马齐射",
				effect: "标枪命中正在蓄势或冲锋的骑兵时，打断该军团当前一轮冲锋并迫使其重新拉开距离",
				trigger: "远程命中处于冲锋状态的骑兵或骑射手时自动生效"
			},
			{
				name: "行进投掷",
				effect: "移动和后撤时仍可投掷，但命中率降低 8 个百分点；停稳后不受此惩罚"
			},
			{
				name: "轻装游击",
				effect: "移速与闪避高于弓兵，但生命、护甲、稳定和弹药量都很低"
			}
		]
	},
	strategist: {
		key: "strategist",
		baseType: "strategist",
		name: "军师",
		subtitle: "军师与二十名精锐亲卫统筹全军",
		image: "/assets/tokens/strategist.png",
		guardImage: "/assets/tokens/sword-shield.png",
		cost: 250,
		soldiers: 21,
		health: 158,
		armor: 66,
		shield: 62,
		accuracy: 55,
		evasion: 14,
		meleeDamage: 10,
		armorPierce: 2,
		attackInterval: 1.6,
		reach: 27,
		speed: 30,
		morale: 100,
		mass: 1.55,
		stability: 175,
		collisionRadius: 11,
		chargeDamage: 0,
		heroRetinue: 20,
		commanderHealthMultiplier: .38,
		commanderDamageMultiplier: 0,
		passiveSkill: {
			key: "grandStrategy",
			name: "全军统筹",
			effect: "军师存活时先把盾枪、突击兵与远程分层部署，再识别安全集火、局部合击、短距离绕后与溃军追歼窗口；两支远程同时命中或两支近战共同压住目标时，军令可瓦解其士气并迫使受创军团彻底溃败。玩家指令始终优先，完成 5 秒后军师重新接管。不会提高伤害、命中或防御。",
			trigger: "军师存活且战斗已经开始时持续生效"
		},
		ai: "默认部署在全军最后方，由二十名亲卫在前方护卫；主动跟随主阵线并与敌军保持安全距离。军师阵亡后所有军团立即恢复各自默认 AI。",
		traits: [
			{
				name: "最高军令",
				effect: "除玩家外拥有最高指挥权；自动部署时让盾枪在前、突击兵居中、远程与军师在后，并按沿途火力、截击风险、机动时间和放弃当前任务的代价决定集火、合击、短途绕后或追歼。"
			},
			{
				name: "玩家优先",
				effect: "玩家发布的移动或攻击指令不会被覆盖；指令完成后等待 5 秒，军师才重新接管该军团。"
			},
			{
				name: "亲卫盾牌",
				effect: "亲卫正面 120° 内受到远程伤害降低 62%，受到近战伤害降低 22%",
				trigger: "攻击从亲卫正面命中时自动生效"
			},
			{
				name: "亲卫护主",
				effect: "军师本人仅有约 60 生命且攻击力为 0，受到伤害时由最近亲卫承担 70%；二十名亲卫保留步兵主帅亲卫的生命、护甲、盾牌与稳定，但近战伤害、命中、穿甲和攻击速度大幅降低，也没有“剑术”和“背水狂暴”。"
			}
		]
	},
	warDrum: {
		key: "warDrum",
		baseType: "warDrum",
		name: "战鼓队",
		subtitle: "维持阵线、提高命中并协助友军重整",
		image: "/assets/tokens/war-drum.png",
		cost: 520,
		soldiers: 10,
		health: 82,
		armor: 20,
		shield: 0,
		accuracy: 55,
		evasion: 8,
		meleeDamage: 13,
		armorPierce: 3,
		attackInterval: 1.45,
		reach: 24,
		speed: 52,
		morale: 82,
		mass: .9,
		stability: 65,
		collisionRadius: 9,
		chargeDamage: 4,
		passiveSkill: {
			key: "warDrumAura",
			name: "行阵鼓点",
			effect: "半径 420 内每名友军独立获得命中 +6、攻击 +2、破甲 +2，战斗中也会缓慢恢复体力，士气损失降低 18%；多队战鼓不会叠加",
			trigger: "战鼓队尚未溃败且范围内存在友军时持续生效"
		},
		ai: "在主阵线后方保持安全距离，利用扩大后的乐曲范围覆盖多个友军；敌军接近时提前快速撤离，成为最后一支友军时停止撤退并投入近战。",
		traits: [
			{
				name: "重整战鼓",
				effect: "每场战斗一次，使范围内一支暂时溃逃但尚未败退的友军恢复 30% 士气并进入短暂重整；不治疗、不复活",
				trigger: "范围内出现可重整友军时自动发动"
			},
			{
				name: "非战斗单位",
				effect: "人数、伤害、闪避与稳定均较低；被骑兵或远程火力切入后很难自保"
			},
			{
				name: "鼓点不可叠加",
				effect: "同一军团无论同时处于多少支战鼓队范围内，都只获得一层增益"
			}
		]
	},
	ballista: {
		key: "ballista",
		baseType: "ballista",
		name: "弩炮",
		subtitle: "部署后钉死阵地的超远程穿甲火力",
		image: "/assets/tokens/ballista.png",
		cost: 760,
		soldiers: 3,
		health: 52,
		armor: 8,
		shield: 0,
		accuracy: 68,
		evasion: 2,
		meleeDamage: 0,
		armorPierce: 42,
		attackInterval: 4.6,
		reach: 0,
		speed: 0,
		morale: 46,
		mass: 2.8,
		stability: 24,
		collisionRadius: 18,
		chargeDamage: 0,
		rangedDamage: 168,
		range: 680,
		reload: 4.6,
		projectileSpeed: 520,
		ammo: 12,
		ai: "部署阶段可选择位置与朝向；战斗开始后炮架固定，优先射击可见的骑兵、战象和密集高价值目标。36 枚重弩耗尽后原地装填 16 秒恢复全组弹药；近战敌人贴身或射线被地物遮挡时都不会移动或改用近战武器。",
		traits: [
			{
				name: "固定炮架",
				effect: "仅部署阶段可移动和转向；开战后不能接受移动、阵型或军师机动指令。"
			},
			{
				name: "超远重弩",
				effect: "有效射程 680，每名炮组携带 12 枚重弩；齐射伤害和破甲极高，重弩命中后还能贯穿身后一名敌兵。"
			},
			{
				name: "整备补矢",
				effect: "全组 36 枚重弩耗尽后仍固定在原地，花费 16 秒重新填装 12 枚/人；整备期间不能射击。"
			},
			{
				name: "零近战能力",
				effect: "近战伤害、冲锋伤害与攻击距离均为 0；敌军接触后仍留在原地，只能等待友军掩护。"
			},
			{
				name: "脆弱炮组",
				effect: "仅 3 人、低生命、低护甲、低士气与极低稳定；骑兵突击或远程反制都十分致命。"
			}
		]
	},
	lassoCavalry: {
		key: "lassoCavalry",
		baseType: "lassoCavalry",
		name: "套索骑兵",
		subtitle: "掳走孤兵、送入友军刀下",
		image: "/assets/tokens/lasso-cavalry.png",
		cost: 680,
		soldiers: 8,
		health: 142,
		armor: 30,
		shield: 0,
		accuracy: 74,
		evasion: 23,
		meleeDamage: 28,
		armorPierce: 8,
		attackInterval: 1.18,
		reach: 28,
		speed: 86,
		morale: 78,
		mass: 1.8,
		stability: 112,
		collisionRadius: 15,
		chargeDamage: 10,
		ammo: 6,
		ai: "每名骑兵携带 6 根套索，并预留距离自己最近的不同敌兵。进入射程后各自套取、各自反向拖离，不带动整团撤退；附近有友方近战兵团时把目标押送过去，没有接应时只攻击自己已经拖离阵型的目标。一次流程结束后整备 5 秒再使用下一根；拖拽骑兵时双方都会因重量而减速。套索耗尽前不会冲入敌阵近战。",
		traits: [
			{
				name: "掠阵套索",
				effect: "在 230 距离内各自套住最近的普通敌兵，使其无法正常移动与攻击；每个目标只允许一根有效套索，不能套取战象或弩炮",
				trigger: "最近的未受控目标进入有效距离时自动生效"
			},
			{
				name: "反向掠阵",
				effect: "命中后仅持绳骑兵朝敌方阵型的反方向加速脱离，其他骑兵继续各自追猎；每人只拖拽自己的目标"
			},
			{
				name: "连续押送",
				effect: "附近有友方近战兵团时把各自目标拖向其阵线；每次命中消耗一根套索，完整流程结束后整备 5 秒再寻找下一批目标"
			},
			{
				name: "拒绝接战",
				effect: "有友军时把目标送去补刀；没有友军时只攻击已经被自己拖离阵型的目标。全团 48 根套索耗尽前不会冲入敌阵普通近战"
			},
			{
				name: "轻装捕手",
				effect: "拥有 86 移速和较高闪避，但只有 8 人、无盾且不享受冲击骑兵的重骑冲锋加成；套中骑兵时持绳者与目标都会因重量降速，被反骑兵或持续远程集火仍会迅速减员"
			}
		]
	},
	horseArcher: {
		key: "horseArcher",
		baseType: "horseArcher",
		name: "骑射手",
		subtitle: "高速环射与远程骚扰",
		image: "/assets/tokens/horse-archer.png",
		cost: 620,
		soldiers: 12,
		health: 112,
		armor: 22,
		shield: 0,
		accuracy: 64,
		evasion: 18,
		meleeDamage: 15,
		armorPierce: 4,
		attackInterval: 1.42,
		reach: 27,
		speed: 78,
		morale: 74,
		mass: 1.9,
		stability: 105,
		collisionRadius: 15,
		chargeDamage: 14,
		rangedDamage: 26,
		range: 310,
		reload: 2.35,
		projectileSpeed: 295,
		ammo: 40,
		ai: "有弹药时保持 235—305 距离环射，对有盾目标优先绕向侧后方；移动蓄势后接触敌人会造成轻骑冲撞，全团弹药耗尽后改用冲击骑兵的凿穿、脱离与再冲锋逻辑。",
		traits: [
			{
				name: "骑射环游",
				effect: "在 235—305 距离绕目标持续移动并射击；环绕路线受阻时自动反向",
				trigger: "拥有弹药、视线且战场空间允许时自动生效"
			},
			{
				name: "背盾迂回",
				effect: "目标拥有盾牌时，根据其当前朝向选择更快的环绕方向，尽量停留在目标背后射击，避开正面 120° 盾牌减伤区",
				trigger: "拥有弹药且当前射击目标拥有盾牌时自动生效"
			},
			{
				name: "马上射术",
				effect: "全体存活骑射手都能在移动中装填并同时放箭，移动射击命中率只降低 6 个百分点"
			},
			{
				name: "个人箭袋",
				effect: "每名骑射手携带 40 支箭；全团弹药耗尽后改用 15 点近战伤害的短刀，并切换为冲击骑兵的循环冲锋 AI"
			},
			{
				name: "轻骑冲撞",
				effect: "连续移动 3 秒且体力不低于 55% 后蓄势；接触敌兵时按 1.9 质量×双方相对速度结算冲击力，达到敌兵实时稳定值即可击倒"
			},
			{
				name: "轻骑体魄",
				effect: "拥有 200 点体力与 78 移速，适合长时间骚扰；冲锋伤害没有冲击骑兵的额外加值，正面破阵能力较弱"
			}
		]
	},
	cavalry: {
		key: "cavalry",
		baseType: "cavalry",
		name: "冲击骑兵",
		subtitle: "高速侧击与循环冲锋",
		image: "/assets/tokens/cavalry.png",
		cost: 560,
		soldiers: 10,
		health: 172,
		armor: 44,
		shield: 18,
		accuracy: 67,
		evasion: 15,
		meleeDamage: 29,
		armorPierce: 11,
		attackInterval: 1.24,
		reach: 31,
		speed: 84,
		morale: 84,
		mass: 2.6,
		stability: 170,
		collisionRadius: 16,
		chargeDamage: 52,
		ai: "优先攻击弓兵、双手剑等非反骑兵单位，主动避开盾枪兵；至少四分之三骑兵打出冲击后才脱离，冲击足够时先凿穿阵线。",
		traits: [
			{
				name: "骑兵盾牌",
				effect: "正面 120° 内受到远程伤害降低 18%，受到近战伤害降低 22%",
				trigger: "攻击从骑兵正面命中时自动生效"
			},
			{
				name: "集体循环冲锋",
				effect: "至少 3/4 的存活骑兵完成冲锋命中后，军团才会拉开并准备下一轮冲锋"
			},
			{
				name: "凿穿阵线",
				effect: "冲击力达到目标稳定并造成击倒或击杀时，优先穿过敌阵再掉头"
			},
			{
				name: "重骑冲锋",
				effect: "冲锋伤害获得额外 60×速度比例，并叠加 52 点兵种冲锋值和冲击伤害",
				trigger: "连续移动 3 秒且体力不低于 55% 后接触敌人"
			}
		]
	},
	warElephant: {
		key: "warElephant",
		baseType: "warElephant",
		name: "战象",
		subtitle: "碾碎阵线的巨兽单位",
		image: "/assets/tokens/war-elephant.png",
		cost: 1150,
		soldiers: 4,
		health: 1050,
		armor: 58,
		shield: 0,
		accuracy: 72,
		evasion: 2,
		meleeDamage: 220,
		armorPierce: 42,
		attackInterval: 1.85,
		reach: 50,
		speed: 48,
		morale: 96,
		mass: 9.5,
		stability: 430,
		collisionRadius: 31,
		chargeDamage: 300,
		ai: "优先冲击密集的无枪阵步兵和弓兵；凭高质量连续碾过多人并扰乱士气，但会主动降低对已架枪盾枪兵的目标优先级。",
		traits: [
			{
				name: "巨兽冲撞",
				effect: "质量 9.5；一次冲锋最多连续撞击 4 名不同敌人，每次都按相对速度独立计算冲击、伤害与击倒",
				trigger: "连续移动 3 秒且体力不低于 55% 后接触敌人"
			},
			{
				name: "象鼻横扫",
				effect: "近战命中后，对主目标 64 距离内最多 2 名敌人各造成本次基础伤害的 30%"
			},
			{
				name: "巨兽践踏",
				effect: "移动碾过敌兵时额外造成 48 点基础伤害；同一次接触不会逐帧重复触发，脱离后再次碾过可重新触发",
				trigger: "战象实际移动并与敌兵发生穿越接触时自动生效，无需冲锋蓄势"
			},
			{
				name: "恐惧巨兽",
				effect: "成功冲撞造成的士气打击额外增加 8 点；自身高士气但仍会因严重伤亡溃逃"
			},
			{
				name: "庞大目标",
				effect: "4 头/队，每头 1050 生命且稳定极高，但碰撞体积大、闪避低；盾枪对其伤害与正面枪阵效果完整生效"
			}
		]
	},
	heroInfantry: {
		key: "heroInfantry",
		baseType: "swordShield",
		name: "步兵主帅亲卫",
		subtitle: "主帅与二十名不动摇的精锐",
		image: "/assets/tokens/hero-infantry.png",
		cost: 980,
		soldiers: 21,
		health: 158,
		armor: 66,
		shield: 62,
		accuracy: 82,
		evasion: 14,
		meleeDamage: 38,
		armorPierce: 16,
		attackInterval: .98,
		reach: 31,
		speed: 45,
		morale: 100,
		mass: 1.55,
		stability: 175,
		collisionRadius: 11,
		chargeDamage: 25,
		heroRetinue: 20,
		commanderHealthMultiplier: 3.2,
		commanderDamageMultiplier: 1.8,
		heroSkill: {
			name: "剑术",
			cooldown: 30,
			duration: 10,
			effect: "命中率固定为 100%，穿甲提高 50%",
			trigger: "首次贴近可攻击的敌军时自动使用"
		},
		passiveSkill: {
			key: "lastStandFrenzy",
			name: "背水狂暴",
			effect: "兵团攻击速度提高 30%，触发时所有幸存者立即恢复完整体力",
			trigger: "兵团存活人数降至一半或更少时触发，每场战斗一次"
		},
		ai: "主帅带领二十名精锐亲卫接战；亲卫紧随主帅且永不溃逃，半数伤亡后背水狂暴。",
		traits: [
			{
				name: "精制盾牌",
				effect: "正面 120° 内受到远程伤害降低 62%，受到近战伤害降低 22%",
				trigger: "攻击从士兵正面命中时自动生效"
			},
			{
				name: "亲卫护主",
				effect: "主帅受到伤害时，70% 转移给最近的存活亲卫，主帅只承受剩余 30%",
				trigger: "主帅受击且仍有存活亲卫时自动生效"
			},
			{
				name: "不动摇",
				effect: "主帅与亲卫士气固定为最大值，不会因士气溃逃"
			}
		]
	},
	heroArcher: {
		key: "heroArcher",
		baseType: "archer",
		name: "弓兵主帅亲卫",
		subtitle: "主帅与十六名精锐射手",
		image: "/assets/tokens/hero-archer.png",
		cost: 1080,
		soldiers: 17,
		health: 112,
		armor: 34,
		shield: 0,
		accuracy: 78,
		evasion: 18,
		meleeDamage: 19,
		armorPierce: 7,
		attackInterval: 1.18,
		reach: 26,
		speed: 44,
		morale: 100,
		mass: 1,
		stability: 75,
		collisionRadius: 10,
		chargeDamage: 8,
		rangedDamage: 32,
		range: 385,
		reload: 1.8,
		projectileSpeed: 315,
		ammo: 40,
		heroRetinue: 16,
		commanderHealthMultiplier: 2.8,
		commanderDamageMultiplier: 1.7,
		heroSkill: {
			name: "极速射击",
			cooldown: 40,
			duration: 15,
			effect: "远程与近战攻击速度翻倍，穿甲提高 50%",
			trigger: "进入有效射程并取得视线时自动使用"
		},
		passiveSkill: {
			key: "lastStandFrenzy",
			name: "背水狂暴",
			effect: "兵团攻击速度提高 30%，触发时所有幸存者立即恢复完整体力",
			trigger: "兵团存活人数降至一半或更少时触发，每场战斗一次"
		},
		ai: "主帅带领十六名精锐射手停稳后集中射击；移动与撤退时不装填、不放箭，亲卫不会远离主帅，近身时使用精锐短兵器。",
		traits: [
			{
				name: "亲卫护主",
				effect: "主帅受到伤害时，70% 转移给最近的存活亲卫，主帅只承受剩余 30%",
				trigger: "主帅受击且仍有存活亲卫时自动生效"
			},
			{
				name: "精锐箭袋",
				effect: "每名射手携带 40 支箭；每支箭使用本军团实时远程伤害与穿甲"
			},
			{
				name: "定点齐射",
				effect: "作为步行弓兵，只有全队停稳后才能装填和放箭；移动期间完全停止远程攻击"
			},
			{
				name: "不动摇",
				effect: "主帅与亲卫士气固定为最大值，不会因士气溃逃"
			},
			{
				name: "无遮防护",
				effect: "没有盾牌，无法获得正面远程或近战盾牌减伤"
			}
		]
	},
	heroCavalry: {
		key: "heroCavalry",
		baseType: "cavalry",
		name: "骑兵主帅亲卫",
		subtitle: "主帅与十名精锐重骑",
		image: "/assets/tokens/hero-cavalry.png",
		cost: 1260,
		soldiers: 11,
		health: 224,
		armor: 60,
		shield: 24,
		accuracy: 80,
		evasion: 20,
		meleeDamage: 43,
		armorPierce: 18,
		attackInterval: 1.02,
		reach: 35,
		speed: 88,
		morale: 100,
		mass: 3.1,
		stability: 225,
		collisionRadius: 17,
		chargeDamage: 72,
		heroRetinue: 10,
		commanderHealthMultiplier: 3,
		commanderDamageMultiplier: 1.85,
		heroSkill: {
			name: "骑术",
			cooldown: 30,
			duration: 5,
			effect: "全军团移动速度提高 60%",
			trigger: "目标进入约 4 秒路程时自动使用"
		},
		passiveSkill: {
			key: "lastStandFrenzy",
			name: "背水狂暴",
			effect: "兵团攻击速度提高 30%，触发时所有幸存者立即恢复完整体力",
			trigger: "兵团存活人数降至一半或更少时触发，每场战斗一次"
		},
		ai: "主帅带领十名精锐重骑共同冲锋；亲卫紧随主帅，达到参战门槛后优先凿穿敌阵。",
		traits: [
			{
				name: "重骑盾牌",
				effect: "正面 120° 内受到远程伤害降低 24%，受到近战伤害降低 22%",
				trigger: "攻击从骑兵正面命中时自动生效"
			},
			{
				name: "亲卫护主",
				effect: "主帅受到伤害时，70% 转移给最近的存活亲卫，主帅只承受剩余 30%",
				trigger: "主帅受击且仍有存活亲卫时自动生效"
			},
			{
				name: "不动摇",
				effect: "主帅与亲卫士气固定为最大值，不会因士气溃逃"
			},
			{
				name: "精锐重骑冲锋",
				effect: "冲锋伤害获得额外 60×速度比例，并叠加 72 点兵种冲锋值和冲击伤害",
				trigger: "连续移动 3 秒且体力不低于 55% 后接触敌人"
			}
		]
	}
};
function y(e, t, n, r) {
	return {
		x: e * d,
		y: t * d,
		width: n * d,
		height: r * d
	};
}
function b(e, t, n, r) {
	return {
		x: e * d,
		y: t * d,
		radiusX: n * d,
		radiusY: r * d
	};
}
function x(e) {
	return e.map((e) => ({
		x: e.x * d,
		y: e.y * d
	}));
}
function S(e, t, n, r, i, a, o, s, c, l) {
	return {
		...y(a, o, s, c),
		name: e,
		kind: t,
		collisionShape: n,
		blocksProjectiles: r,
		image: i,
		sprite: l
	};
}
var C = {
	playerDeployment: y(80, 630, 1440, 220),
	enemyDeployment: y(80, 50, 1440, 220)
}, w = {
	hill: {
		key: "hill",
		name: "纸丘阵地",
		subtitle: "抢占中部高坡，让弓兵俯射",
		image: "/assets/maps/hill.webp",
		...C,
		obstacles: [],
		hill: b(800, 450, 555, 155),
		notes: [
			"上坡逐渐减速 · 下坡逐渐加速",
			"高地弓兵射程 +30%",
			"只有一高一低时才计算高打低攻防加成"
		]
	},
	river: {
		key: "river",
		name: "墨河古桥",
		subtitle: "中央石桥正面争夺，右侧浅滩可绕行",
		image: "/assets/terrain/river-neutral-v3.webp",
		...C,
		obstacles: [],
		terrain: [
			{
				id: "river-water",
				name: "墨河深水",
				kind: "water",
				shape: {
					type: "polygon",
					points: x([
						{
							x: 0,
							y: 300
						},
						{
							x: 150,
							y: 322
						},
						{
							x: 320,
							y: 310
						},
						{
							x: 480,
							y: 338
						},
						{
							x: 650,
							y: 320
						},
						{
							x: 800,
							y: 345
						},
						{
							x: 960,
							y: 328
						},
						{
							x: 1130,
							y: 346
						},
						{
							x: 1290,
							y: 320
						},
						{
							x: 1450,
							y: 300
						},
						{
							x: 1600,
							y: 315
						},
						{
							x: 1600,
							y: 565
						},
						{
							x: 1450,
							y: 548
						},
						{
							x: 1300,
							y: 575
						},
						{
							x: 1130,
							y: 552
						},
						{
							x: 960,
							y: 570
						},
						{
							x: 800,
							y: 548
						},
						{
							x: 640,
							y: 568
						},
						{
							x: 490,
							y: 548
						},
						{
							x: 320,
							y: 572
						},
						{
							x: 150,
							y: 550
						},
						{
							x: 0,
							y: 570
						}
					])
				},
				image: "/assets/terrain/river-water-v2.webp"
			},
			{
				id: "river-ford",
				name: "东侧浅滩",
				kind: "ford",
				shape: {
					type: "polygon",
					points: x([
						{
							x: 1220,
							y: 275
						},
						{
							x: 1550,
							y: 270
						},
						{
							x: 1600,
							y: 285
						},
						{
							x: 1600,
							y: 600
						},
						{
							x: 1540,
							y: 610
						},
						{
							x: 1220,
							y: 605
						}
					])
				},
				image: "/assets/terrain/river-ford-v2.webp"
			},
			{
				id: "river-stone-bridge",
				name: "中央石桥",
				kind: "bridge",
				shape: {
					type: "rect",
					bounds: y(700, 285, 200, 305)
				},
				image: "/assets/terrain/river-stone-bridge-v3.webp"
			}
		],
		notes: [
			"深水完全阻挡",
			"浅滩步兵移速 -45% · 骑兵约 -57%",
			"石桥保持正常移速但形成瓶颈"
		]
	},
	village: {
		key: "village",
		name: "旧村岔路",
		subtitle: "房屋阻挡移动与箭矢，巷道适合伏击",
		image: "/assets/maps/village-clear.png",
		...C,
		obstacles: [
			S("黄草顶纸屋", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 490, 258, 125, 113, {
				x: 97,
				y: 163,
				width: 510,
				height: 462
			}),
			S("红瓦窄楼", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 973, 258, 88, 134, {
				x: 722,
				y: 28,
				width: 395,
				height: 603
			}),
			S("黑瓦工坊", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 492, 534, 135, 107, {
				x: 61,
				y: 717,
				width: 582,
				height: 461
			}),
			S("石墙谷仓", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 950, 541, 130, 108, {
				x: 696,
				y: 758,
				width: 493,
				height: 408
			}),
			S("松树纸片", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 325, 285, 55, 95, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			S("阔叶树纸片", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1225, 300, 75, 83, {
				x: 378,
				y: 121,
				width: 374,
				height: 413
			}),
			S("白桦树纸片", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 320, 520, 60, 98, {
				x: 804,
				y: 95,
				width: 268,
				height: 439
			}),
			S("小树林纸片", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1210, 520, 100, 98, {
				x: 1120,
				y: 162,
				width: 380,
				height: 372
			}),
			S("木栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 390, 430, 100, 32, {
				x: 23,
				y: 698,
				width: 311,
				height: 183
			}),
			S("编枝长栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 1080, 430, 125, 35, {
				x: 381,
				y: 700,
				width: 407,
				height: 171
			}),
			S("尖桩栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 650, 405, 75, 48, {
				x: 816,
				y: 663,
				width: 248,
				height: 220
			}),
			S("矮编枝栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 845, 480, 115, 35, {
				x: 1103,
				y: 684,
				width: 403,
				height: 193
			})
		],
		hill: b(800, 135, 430, 115),
		notes: [
			"纸屋与树木阻挡单位和箭矢",
			"栅栏阻挡单位但不会挡箭",
			"北侧坡地同样区分上坡、下坡与高打低"
		]
	},
	pinePass: {
		key: "pinePass",
		name: "松林隘口",
		subtitle: "中央缓坡适合争夺，两翼松林迫使军团收拢",
		image: "/assets/maps/pine-pass.png",
		...C,
		obstacles: [
			S("西北松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 145, 280, 72, 112, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			S("西侧松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 245, 410, 68, 108, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			S("西南松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 120, 525, 76, 118, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			S("东北松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1375, 280, 72, 112, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			S("东侧松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1275, 410, 68, 108, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			S("东南松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1400, 525, 76, 118, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			})
		],
		hill: b(800, 450, 310, 170),
		notes: [
			"中央缓坡上坡慢、下坡快",
			"两翼松树阻挡单位与箭矢",
			"中路宽阔但高地会形成远程优势"
		]
	},
	doubleBridge: {
		key: "doubleBridge",
		name: "双桥河湾",
		subtitle: "窄木桥、宽石桥与中央浅滩形成三条争夺线",
		image: "/assets/maps/double-bridge.png",
		...C,
		obstacles: [],
		water: y(0, 310, 1600, 255),
		bridges: [y(445, 295, 105, 285), y(1065, 295, 150, 285)],
		ford: y(700, 310, 210, 255),
		notes: [
			"两座桥保持正常移速，宽度与画面一致",
			"中央浅滩步兵移速 -45% · 骑兵约 -57%",
			"深水阻挡移动，迫使军团分路"
		]
	},
	ruinField: {
		key: "ruinField",
		name: "废墟围场",
		subtitle: "断墙、旧栏与稀疏树丛把中央战场切成数个缺口",
		image: "/assets/maps/ruin-field.png",
		...C,
		obstacles: [
			S("西侧旧栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 390, 350, 150, 34, {
				x: 381,
				y: 700,
				width: 407,
				height: 171
			}),
			S("北侧断栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 670, 300, 115, 38, {
				x: 816,
				y: 663,
				width: 248,
				height: 220
			}),
			S("东侧旧栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 1010, 350, 160, 34, {
				x: 381,
				y: 700,
				width: 407,
				height: 171
			}),
			S("南侧矮栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 720, 555, 150, 34, {
				x: 1103,
				y: 684,
				width: 403,
				height: 193
			}),
			S("废弃工坊", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 485, 455, 116, 92, {
				x: 61,
				y: 717,
				width: 582,
				height: 461
			}),
			S("旧石谷仓", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 990, 470, 112, 92, {
				x: 696,
				y: 758,
				width: 493,
				height: 408
			}),
			S("西侧白桦", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 315, 470, 58, 96, {
				x: 804,
				y: 95,
				width: 268,
				height: 439
			}),
			S("东侧树丛", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1230, 430, 92, 94, {
				x: 1120,
				y: 162,
				width: 380,
				height: 372
			})
		],
		notes: [
			"房屋与树木阻挡单位和箭矢",
			"旧栏只阻挡单位，不会挡箭",
			"中央共有四个缺口，可分兵包抄或集中突破"
		]
	},
	openPlain: {
		key: "openPlain",
		name: "风痕平原",
		subtitle: "没有遮挡与地形惩罚，只比拼阵型、机动与正面战力",
		image: "/assets/terrain/open-plain-v3.png",
		...C,
		obstacles: [],
		notes: [
			"全图无障碍，可自由展开大型阵型",
			"没有高地、深水或减速区域",
			"适合测试兵种强度与纯正面交锋"
		]
	},
	reedMarsh: {
		key: "reedMarsh",
		name: "芦泽汊口",
		subtitle: "三片浅沼切开中央平地，骑兵可绕行或冒险强渡",
		image: "/assets/terrain/reed-marsh-ground-v3.png",
		...C,
		obstacles: [],
		terrain: [
			{
				id: "reed-marsh-west",
				name: "西侧浅沼",
				kind: "marsh",
				shape: {
					type: "polygon",
					points: x([
						{
							x: 90,
							y: 350
						},
						{
							x: 120,
							y: 315
						},
						{
							x: 180,
							y: 292
						},
						{
							x: 255,
							y: 286
						},
						{
							x: 335,
							y: 298
						},
						{
							x: 410,
							y: 318
						},
						{
							x: 490,
							y: 350
						},
						{
							x: 545,
							y: 390
						},
						{
							x: 550,
							y: 425
						},
						{
							x: 525,
							y: 465
						},
						{
							x: 470,
							y: 495
						},
						{
							x: 395,
							y: 515
						},
						{
							x: 310,
							y: 510
						},
						{
							x: 235,
							y: 495
						},
						{
							x: 170,
							y: 470
						},
						{
							x: 120,
							y: 435
						},
						{
							x: 92,
							y: 395
						}
					])
				},
				image: "/assets/terrain/reed-marsh-wetland-v4.png",
				imageMode: "world",
				imageOpacity: .78
			},
			{
				id: "reed-marsh-center",
				name: "中央浅沼",
				kind: "marsh",
				shape: {
					type: "polygon",
					points: x([
						{
							x: 600,
							y: 440
						},
						{
							x: 620,
							y: 400
						},
						{
							x: 660,
							y: 365
						},
						{
							x: 720,
							y: 340
						},
						{
							x: 790,
							y: 328
						},
						{
							x: 860,
							y: 334
						},
						{
							x: 930,
							y: 355
						},
						{
							x: 995,
							y: 385
						},
						{
							x: 1035,
							y: 425
						},
						{
							x: 1025,
							y: 470
						},
						{
							x: 990,
							y: 515
						},
						{
							x: 945,
							y: 550
						},
						{
							x: 875,
							y: 575
						},
						{
							x: 800,
							y: 570
						},
						{
							x: 730,
							y: 550
						},
						{
							x: 675,
							y: 520
						},
						{
							x: 635,
							y: 485
						}
					])
				},
				image: "/assets/terrain/reed-marsh-wetland-v4.png",
				imageMode: "world",
				imageOpacity: .78
			},
			{
				id: "reed-marsh-east",
				name: "东侧浅沼",
				kind: "marsh",
				shape: {
					type: "polygon",
					points: x([
						{
							x: 1070,
							y: 355
						},
						{
							x: 1095,
							y: 315
						},
						{
							x: 1140,
							y: 286
						},
						{
							x: 1210,
							y: 278
						},
						{
							x: 1290,
							y: 290
						},
						{
							x: 1370,
							y: 310
						},
						{
							x: 1440,
							y: 340
						},
						{
							x: 1490,
							y: 375
						},
						{
							x: 1520,
							y: 415
						},
						{
							x: 1510,
							y: 455
						},
						{
							x: 1475,
							y: 485
						},
						{
							x: 1415,
							y: 505
						},
						{
							x: 1340,
							y: 512
						},
						{
							x: 1265,
							y: 500
						},
						{
							x: 1195,
							y: 475
						},
						{
							x: 1140,
							y: 445
						},
						{
							x: 1095,
							y: 405
						}
					])
				},
				image: "/assets/terrain/reed-marsh-wetland-v4.png",
				imageMode: "world",
				imageOpacity: .78
			}
		],
		notes: [
			"浅沼不会阻挡移动，但会破坏冲锋节奏",
			"步兵移速 -38% · 骑兵约 -55%",
			"三片浅沼之间保留可供大型单位穿行的干燥通道"
		]
	}
}, ee = {
	swordShield: 0,
	spearShield: 0,
	greatsword: 0,
	archer: 0,
	skirmisher: 0,
	strategist: 0,
	warDrum: 0,
	ballista: 0,
	lassoCavalry: 0,
	horseArcher: 0,
	cavalry: 0,
	warElephant: 0,
	heroInfantry: 0,
	heroArcher: 0,
	heroCavalry: 0
}, T = [
	1200,
	1450,
	1700,
	2e3,
	2300,
	2600,
	3e3,
	3500
], te = {
	damage: {
		name: "磨亮兵刃",
		summary: "伤害 +15%",
		cost: 250
	},
	health: {
		name: "加厚纸板",
		summary: "生命 +15%",
		cost: 250
	},
	morale: {
		name: "写下誓言",
		summary: "士气 +20",
		cost: 250
	},
	speed: {
		name: "裁短底边",
		summary: "移速与攻速 +10%",
		cost: 250
	}
};
function E(e, t = crypto.randomUUID()) {
	return {
		id: t,
		type: e,
		upgrades: {}
	};
}
function D(e, t) {
	return _.flatMap((n) => Array.from({ length: e[n] }, (e, r) => E(n, `${t}-${n}-${r}`)));
}
function ne(e) {
	return e.reduce((e, t) => e + v[t.type].cost, 0);
}
function re(e, t, n) {
	let r = [], i = e, a = n || 1, o = () => (a = a * 1664525 + 1013904223 >>> 0, a / 4294967296), s = e >= 2200 ? [
		"heroInfantry",
		"heroArcher",
		"heroCavalry"
	] : [], c = t === "river" ? [
		"spearShield",
		"swordShield",
		"archer",
		"skirmisher",
		"greatsword",
		"cavalry",
		"lassoCavalry",
		"horseArcher",
		"warDrum",
		"ballista",
		...s
	] : t === "hill" ? [
		"archer",
		"ballista",
		"horseArcher",
		"skirmisher",
		"swordShield",
		"spearShield",
		"greatsword",
		"cavalry",
		"lassoCavalry",
		"warDrum",
		...s
	] : [
		"swordShield",
		"greatsword",
		"spearShield",
		"archer",
		"ballista",
		"skirmisher",
		"cavalry",
		"lassoCavalry",
		"horseArcher",
		"warDrum",
		...s
	];
	for (e >= 2600 && t !== "river" && c.push("warElephant"); i >= 300 && r.length < 14;) {
		let e = c.filter((e) => v[e].cost <= i && (e !== "warDrum" || !r.some((e) => e.type === "warDrum")));
		if (!e.length) break;
		let t = e[Math.floor(o() * e.length)];
		r.push(E(t, `enemy-${n}-${r.length}`)), i -= v[t].cost;
	}
	if (!r.some((e) => ["swordShield", "spearShield"].includes(v[e.type].baseType))) {
		let e = r.findIndex((e) => e.type !== "swordShield");
		e >= 0 && (r[e] = E("swordShield", `enemy-${n}-front`));
	}
	return r;
}
//#endregion
//#region app/game/terrain.ts
function ie(e, t, n, r) {
	return {
		id: e,
		name: t,
		kind: n,
		shape: {
			type: "rect",
			bounds: r
		}
	};
}
function ae(e) {
	if (e.terrain?.length) return e.terrain;
	let t = [];
	e.water && t.push(ie(`${e.key}-water`, "深水", "water", e.water)), e.bridge && t.push(ie(`${e.key}-bridge`, "桥面", "bridge", e.bridge));
	for (let [n, r] of (e.bridges ?? []).entries()) t.push(ie(`${e.key}-bridge-${n}`, "桥面", "bridge", r));
	e.ford && t.push(ie(`${e.key}-ford`, "浅滩", "ford", e.ford));
	for (let [n, r] of (e.fords ?? []).entries()) t.push(ie(`${e.key}-ford-${n}`, "浅滩", "ford", r));
	return t;
}
function oe(e, t, n) {
	let r = (e.y - t.y) * (n.x - t.x) - (e.x - t.x) * (n.y - t.y);
	if (Math.abs(r) > .001) return !1;
	let i = (e.x - t.x) * (n.x - t.x) + (e.y - t.y) * (n.y - t.y);
	return i < 0 ? !1 : i <= (n.x - t.x) ** 2 + (n.y - t.y) ** 2;
}
function se(e, t) {
	if (t.type === "rect") return e.x >= t.bounds.x && e.x <= t.bounds.x + t.bounds.width && e.y >= t.bounds.y && e.y <= t.bounds.y + t.bounds.height;
	let n = !1, r = t.points;
	for (let t = 0, i = r.length - 1; t < r.length; i = t++) {
		let a = r[i], o = r[t];
		if (oe(e, a, o)) return !0;
		a.y > e.y != o.y > e.y && e.x < (o.x - a.x) * (e.y - a.y) / (o.y - a.y) + a.x && (n = !n);
	}
	return n;
}
function O(e, t, n) {
	let r = n.x - t.x, i = n.y - t.y, a = r * r + i * i, o = a > 0 ? Math.max(0, Math.min(1, ((e.x - t.x) * r + (e.y - t.y) * i) / a)) : 0;
	return Math.hypot(e.x - (t.x + r * o), e.y - (t.y + i * o));
}
function k(e) {
	if (e.type === "rect") {
		let { x: t, y: n, width: r, height: i } = e.bounds, a = [
			{
				x: t,
				y: n
			},
			{
				x: t + r,
				y: n
			},
			{
				x: t + r,
				y: n + i
			},
			{
				x: t,
				y: n + i
			}
		];
		return a.map((e, t) => [e, a[(t + 1) % a.length]]);
	}
	return e.points.map((t, n) => [t, e.points[(n + 1) % e.points.length]]);
}
function ce(e, t, n) {
	return se(e, n) ? !0 : t <= 0 ? !1 : k(n).some(([n, r]) => O(e, n, r) <= t);
}
function le(e, t, n) {
	return se(e, n) ? t <= 0 ? !0 : k(n).every(([n, r]) => O(e, n, r) >= t) : !1;
}
function ue(e, t, n) {
	if (e.terrain?.length) return e.terrain.some((e) => e.kind === t && n(e.shape));
	if (t === "water") return !!(e.water && n({
		type: "rect",
		bounds: e.water
	}));
	if (t === "marsh") return !1;
	let r = t === "bridge" ? e.bridge : e.ford;
	return r && n({
		type: "rect",
		bounds: r
	}) ? !0 : !!(t === "bridge" ? e.bridges : e.fords)?.some((e) => n({
		type: "rect",
		bounds: e
	}));
}
function de(e, t, n) {
	return ue(e, t, (e) => se(n, e));
}
function A(e, t, n, r) {
	return ue(e, t, (e) => ce(n, r, e));
}
function j(e, t, n, r) {
	return ue(e, t, (e) => le(n, r, e));
}
function M(e) {
	if (e.type === "rect") return e.bounds;
	let t = e.points.map((e) => e.x), n = e.points.map((e) => e.y), r = Math.min(...t), i = Math.min(...n);
	return {
		x: r,
		y: i,
		width: Math.max(...t) - r,
		height: Math.max(...n) - i
	};
}
function fe(e) {
	return {
		...e,
		shape: e.shape.type === "rect" ? {
			type: "rect",
			bounds: { ...e.shape.bounds }
		} : {
			type: "polygon",
			points: e.shape.points.map((e) => ({ ...e }))
		}
	};
}
//#endregion
//#region app/game/engine.ts
var pe = [
	{
		key: "line",
		name: "横列",
		summary: "均衡展开",
		effect: "标准间距与速度，没有额外加成或惩罚。"
	},
	{
		key: "shieldWall",
		name: "盾墙",
		summary: "抗冲击，慢速",
		effect: "仅有盾单位可用；间距缩小 18%，稳定提高 30%，移动速度降低 25%。盾牌仍只保护正面 120°。"
	},
	{
		key: "loose",
		name: "松散",
		summary: "防箭，怕冲锋",
		effect: "士兵间距扩大 65%，敌方远程命中率降低 15 个百分点；稳定降低 15%。"
	},
	{
		key: "column",
		name: "纵列",
		summary: "快速穿行",
		effect: "军团缩为三列，移动速度提高 10%；密集纵深使敌方远程命中率提高 8 个百分点。"
	},
	{
		key: "square",
		name: "方阵",
		summary: "全向抗冲",
		effect: "军团收成方形，稳定提高 35%；移动速度降低 30%，敌方远程命中率提高 8 个百分点。"
	},
	{
		key: "wedge",
		name: "楔形",
		summary: "骑兵破阵",
		effect: "军团排成尖楔，移动速度提高 5%、稳定降低 10%；骑兵冲击力额外提高 20%。"
	}
];
function me(e, t) {
	return t !== "shieldWall" || v[e].shield > 0;
}
function he(e) {
	return e === "shieldWall" ? .75 : e === "loose" ? 1 : e === "column" ? 1.1 : e === "square" ? .7 : e === "wedge" ? 1.05 : 1;
}
function ge(e) {
	return e === "shieldWall" ? 1.3 : e === "loose" ? .85 : e === "square" ? 1.35 : e === "wedge" ? .9 : 1;
}
function _e(e) {
	return e === "loose" ? -15 : e === "column" || e === "square" ? 8 : 0;
}
function ve(e, t) {
	return t === "wedge" && B(e) ? 1.2 : 1;
}
var ye = .65, be = .75, N = 480, xe = Math.PI * 2, Se = .78, Ce = .5;
function P(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function F(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function I(e, t) {
	return Math.atan2(t.y - e.y, t.x - e.x);
}
function we(e) {
	return {
		x: e.x + Math.cos(e.facing) * 75,
		y: e.y + Math.sin(e.facing) * 75
	};
}
function Te(e) {
	for (; e > Math.PI;) e -= xe;
	for (; e < -Math.PI;) e += xe;
	return e;
}
function Ee(e, t) {
	return e.x >= t.x && e.x <= t.x + t.width && e.y >= t.y && e.y <= t.y + t.height;
}
function De(e, t) {
	let n = (e.x - t.x) / t.radiusX, r = (e.y - t.y) / t.radiusY;
	return n * n + r * r <= 1;
}
function Oe(e, t, n = 0) {
	if (t.collisionShape === "ellipse") {
		let r = t.x + t.width / 2, i = t.y + t.height / 2, a = t.width / 2 + n, o = t.height / 2 + n, s = (e.x - r) / a, c = (e.y - i) / o;
		return s * s + c * c < 1;
	}
	return e.x > t.x - n && e.x < t.x + t.width + n && e.y > t.y - n && e.y < t.y + t.height + n;
}
function ke(e, t, n, r = 0) {
	let i = Math.ceil(F(e, t) / 22);
	for (let a = 0; a <= i; a += 1) {
		let o = a / Math.max(1, i);
		if (Oe({
			x: e.x + (t.x - e.x) * o,
			y: e.y + (t.y - e.y) * o
		}, n, r)) return !0;
	}
	return !1;
}
function Ae(e, t, n, r = 0) {
	let i = Math.ceil(F(t, n) / 16);
	for (let a = 0; a <= i; a += 1) {
		let o = a / Math.max(1, i);
		if (!L(e, {
			x: t.x + (n.x - t.x) * o,
			y: t.y + (n.y - t.y) * o
		}, r)) return !1;
	}
	return !0;
}
function je(e, t, n, r = 0) {
	if (Ae(e, t, n, r)) return [{ ...n }];
	let i = Math.floor((f - r * 2) / 42) + 1, a = Math.floor((p - r * 2) / 42) + 1, o = (e, t) => `${e},${t}`, s = (e, t) => ({
		x: P(r + e * 42, r, f - r),
		y: P(r + t * 42, r, p - r)
	}), c = /* @__PURE__ */ new Map(), l = (t, n) => {
		if (t < 0 || n < 0 || t >= i || n >= a) return !1;
		let l = o(t, n), u = c.get(l);
		if (u !== void 0) return u;
		let d = L(e, s(t, n), r);
		return c.set(l, d), d;
	}, u = (t) => {
		let n = [];
		for (let e = 0; e < a; e += 1) for (let r = 0; r < i; r += 1) {
			if (!l(r, e)) continue;
			let i = s(r, e), a = (i.x - t.x) ** 2 + (i.y - t.y) ** 2;
			n.push({
				column: r,
				row: e,
				point: i,
				distance: a
			});
		}
		return n.sort((e, t) => e.distance - t.distance), n.slice(0, 32).find((n) => Ae(e, t, n.point, r));
	}, d = u(t), m = u(n);
	if (!d || !m) return [];
	let h = o(d.column, d.row), g = o(m.column, m.row), _ = new Set([h]), v = /* @__PURE__ */ new Map(), y = new Map([[h, d.point], [g, m.point]]), b = new Map([[h, 0]]), x = new Map([[h, F(d.point, m.point)]]), S = [
		[-1, -1],
		[0, -1],
		[1, -1],
		[-1, 0],
		[1, 0],
		[-1, 1],
		[0, 1],
		[1, 1]
	];
	for (; _.size;) {
		let i = "", a = Infinity;
		for (let e of _) {
			let t = x.get(e) ?? Infinity;
			t < a && (i = e, a = t);
		}
		if (!i) break;
		if (i === g) {
			let a = [], o = i;
			for (; o;) {
				let e = y.get(o);
				e && a.push(e), o = v.get(o);
			}
			a.reverse(), a.length && F(a[0], t) < 42 && a.shift(), a.length && Ae(e, a[a.length - 1], n, r) && a.push({ ...n });
			let s = [], c = { ...t }, l = 0;
			for (; l < a.length;) {
				let t = -1;
				for (let n = a.length - 1; n >= l; --n) if (Ae(e, c, a[n], r)) {
					t = n;
					break;
				}
				if (t < 0) return [];
				s.push(a[t]), c = a[t], l = t + 1;
			}
			return s;
		}
		_.delete(i);
		let [c, u] = i.split(",").map(Number), d = y.get(i) ?? s(c, u);
		for (let [e, t] of S) {
			let n = c + e, r = u + t;
			if (!l(n, r) || e !== 0 && t !== 0 && (!l(c + e, u) || !l(c, u + t))) continue;
			let a = o(n, r), f = s(n, r);
			y.set(a, f);
			let p = (b.get(i) ?? Infinity) + F(d, f);
			p >= (b.get(a) ?? Infinity) || (v.set(a, i), b.set(a, p), x.set(a, p + F(f, m.point)), _.add(a));
		}
	}
	return [];
}
function Me(e, t, n) {
	let r = Math.max(0, t - n);
	return e * (1 - r / (r + 100));
}
function Ne(e, t, n) {
	return !t || e <= 0 ? 1 : n === "ranged" ? 1 - e / 100 : .78;
}
function Pe(e, t, n = 0) {
	return P(e - t + n, 25, 95);
}
function Fe(e, t, n = !1) {
	let r = R(e), i = R(t);
	return r === "spearShield" && Xe(t) ? n ? 2.2 : 1.9 : r === "greatsword" && i === "swordShield" ? 1.15 : r === "cavalry" && z(t) ? 1.12 : 1;
}
function Ie(e, t) {
	return Math.max(0, e * t);
}
function Le(e, t, n = !1, r = 0, i = "line") {
	let a = v[e], o = .7 + P(t, 0, 1) * .3, s = n && R(e) === "spearShield" ? 2.6 : 1, c = 1 + P(r, 0, 4) * .08;
	return a.stability * o * s * c * ge(i);
}
function Re(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function ze(e, t, n, r) {
	let i = e.x - n.x, a = e.y - n.y, o = t.x - e.x - (r.x - n.x), s = t.y - e.y - (r.y - n.y), c = o * o + s * s, l = c > 1e-4 ? P(-(i * o + a * s) / c, 0, 1) : 0;
	return Math.hypot(i + o * l, a + s * l);
}
function Be(e, t) {
	if (!e.hill) return 0;
	let n = (t.x - e.hill.x) / e.hill.radiusX, r = (t.y - e.hill.y) / e.hill.radiusY;
	return P(1 - Math.hypot(n, r), 0, 1);
}
function Ve(e, t, n) {
	let r = F(t, n);
	if (!e.hill || r < .01) return 1;
	let i = P((Be(e, n) - Be(e, t)) / r * 180, -1, 1);
	return i > 0 ? 1 - i * .3 : 1 + -i * .2;
}
function He(e, t, n) {
	let r = Be(e, t), i = Be(e, n);
	return r > .08 && i > .08 ? 0 : P((r - i - .08) / .55, 0, 1);
}
function Ue(e, t) {
	let n = v[e], r = Ie(n.mass, t), i = P(t / Math.max(1, n.speed), 0, 1.35);
	return n.chargeDamage * i + r * .12 + (Ke(e) ? 60 * i : 0);
}
function L(e, t, n = 0) {
	if (t.x < n || t.x > 2240 - n || t.y < n || t.y > 1260 - n) return !1;
	for (let r of e.obstacles) if (Oe(t, r, n)) return !1;
	return !(A(e, "water", t, n) && !(j(e, "bridge", t, n) || j(e, "ford", t, n)));
}
function We(e, t, n) {
	let r = e.upgrades[t] ?? 0;
	return r ? t === "morale" ? n + r * 20 : n * (1 + r * (t === "speed" ? .1 : .15)) : n;
}
function Ge(e) {
	let t = v[e.type], n = e.statMultiplier;
	return {
		health: We(e.item, "health", t.health) * n,
		damage: We(e.item, "damage", t.meleeDamage) * n,
		speed: We(e.item, "speed", t.speed) * n,
		attackInterval: t.attackInterval / ((1 + (e.item.upgrades.speed ?? 0) * .1) * n),
		morale: We(e.item, "morale", t.morale) * n
	};
}
function R(e) {
	return v[e].baseType;
}
function z(e) {
	return R(e) === "archer" || e === "ballista" || e === "horseArcher" || e === "skirmisher";
}
function B(e) {
	return R(e) === "cavalry" || e === "horseArcher" || e === "lassoCavalry";
}
function Ke(e) {
	return R(e) === "cavalry";
}
function qe(e) {
	return e.type === "horseArcher" && (e.mode === "环射" || e.mode === "绕后射击" || e.mode === "边退边射");
}
function Je(e) {
	return Ke(e.type) || e.type === "horseArcher" && e.ammo <= 0 && !qe(e);
}
function Ye(e) {
	return e === "warElephant";
}
function Xe(e) {
	return B(e) || Ye(e);
}
function Ze(e) {
	return v[e].heroRetinue !== void 0;
}
function Qe(e) {
	return P(e.stamina / Math.max(1, e.maxStamina), 0, 1);
}
function $e(e) {
	return .62 + Qe(e) * .38;
}
function et(e) {
	return .72 + Qe(e) * .28;
}
function tt(e) {
	return Qe(e) >= .55;
}
var nt = class {
	constructor(e) {
		this.state = e;
	}
	next() {
		return this.state = this.state * 1664525 + 1013904223 >>> 0, this.state / 4294967296;
	}
	between(e, t) {
		return e + (t - e) * this.next();
	}
};
function rt(e) {
	let t = e >>> 0;
	return t ^= t >>> 16, t = Math.imul(t, 2146121005), t ^= t >>> 15, t = Math.imul(t, 2221713035), t ^= t >>> 16, t & 1;
}
var it = 1, at = 1, ot = 1, st = 1, ct = 1;
function lt(e, t, n = "line") {
	return n === "shieldWall" ? Math.min(B(e) ? 6 : 10, t) : n === "column" ? Math.min(3, t) : n === "square" ? Math.min(Math.ceil(Math.sqrt(t)), t) : Ye(e) ? Math.min(2, t) : B(e) ? Math.min(5, t) : Math.min(8, t);
}
function ut(e, t) {
	let n = v[e.type];
	if (n.heroRetinue !== void 0 && t === 0) return {
		x: e.x,
		y: e.y
	};
	let r = n.heroRetinue === void 0 ? t : t - 1, i = e.formation === "shieldWall" ? .82 : e.formation === "loose" ? 1.65 : e.formation === "square" ? .9 : e.formation === "wedge" ? .95 : 1, a = (n.collisionRadius * 2 + (B(e.type) ? 4 : 2)) * i, o = r % e.columns, s = Math.floor(r / e.columns), c = e.columns;
	e.formation === "wedge" && (s = Math.floor((Math.sqrt(8 * r + 1) - 1) / 2), o = r - s * (s + 1) / 2, c = s + 1), n.heroRetinue !== void 0 && (s += 1);
	let l = (o - (c - 1) / 2) * a, u = s * a, d = Math.cos(e.facing), f = Math.sin(e.facing), p = -f, m = d, h = e.type === "strategist" ? 1 : -1;
	return {
		x: e.x + p * l + d * u * h,
		y: e.y + m * l + f * u * h
	};
}
function dt(e, t) {
	let n = e.map((e) => e.x), r = e.map((e) => e.y);
	return {
		x: Math.min(...n) - t,
		y: Math.min(...r) - t,
		width: Math.max(...n) - Math.min(...n) + t * 2,
		height: Math.max(...r) - Math.min(...r) + t * 2
	};
}
function ft(e, t) {
	return !(e.x + e.width <= t.x || e.x >= t.x + t.width || e.y + e.height <= t.y || e.y >= t.y + t.height);
}
function pt(e) {
	return (B(e.type) ? [305 * d, 1295 * d] : [
		305 * d,
		790 * d,
		1295 * d
	]).reduce((t, n) => Math.abs(n - e.x) < Math.abs(t - e.x) ? n : t);
}
function mt(e, t, n, r) {
	let i = [], a = e.some((e) => e.type === "strategist"), o = a ? [...e].sort((e, t) => {
		let n = (e) => {
			let t = R(e.type);
			return t === "swordShield" || t === "spearShield" ? 0 : e.type === "strategist" || e.type === "warDrum" ? 2 : z(e.type) ? 3 : 1;
		};
		return n(e) - n(t);
	}) : e, s = Array.from({ length: Math.floor(n.width / 10) + 1 }, (e, t) => n.x + t * 10), c = Array.from({ length: Math.floor(n.height / 8) + 1 }, (e, t) => r === "player" ? n.y + t * 8 : n.y + n.height - t * 8);
	for (let e of o) {
		let r = v[e.type].collisionRadius, o = e.type === "strategist" || a && (z(e.type) || e.type === "warDrum") ? [...c].reverse() : c, l;
		for (let a of o) {
			for (let o of s) {
				let s = {
					...e,
					x: o,
					y: a
				}, c = e.soldiers.map((e, t) => ut(s, t));
				if (!c.every((e) => Ee(e, n) && L(t, e, r))) continue;
				let u = dt(c, r + 2);
				if (!i.some((e) => ft(u, e))) {
					l = {
						x: o,
						y: a,
						slots: c,
						bounds: u
					};
					break;
				}
			}
			if (l) break;
		}
		l && (e.x = l.x, e.y = l.y, e.soldiers.forEach((e, t) => {
			e.x = l.slots[t].x, e.y = l.slots[t].y;
		}), e.routeLane = pt(e), i.push(l.bounds));
	}
}
function ht(e, t, n, r) {
	let i = t === "player" ? 1 : 100003, a = t === "player" ? n.playerDeployment : n.enemyDeployment, o = t === "player" ? -Math.PI / 2 : Math.PI / 2, s = Math.min(6, Math.max(1, Math.ceil(e.length / 2))), c = e.map((e, n) => {
		let c = v[e.type], l = Math.floor(n / s), u = n % s, f = a.x + (u + 1) / (s + 1) * a.width + (l % 2 ? 24 : 0), p = t === "player" ? a.y + 52 + l * 94 : a.y + a.height - 52 - l * 94, m = t === "enemy" ? r : 1, h = We(e, "morale", c.morale) * m, g = {
			id: `${t}-${e.id}`,
			item: e,
			type: e.type,
			team: t,
			x: f,
			y: p,
			facing: o,
			desiredFacing: o,
			columns: lt(e.type, c.soldiers),
			formation: "line",
			soldiers: [],
			morale: h,
			maxMorale: h,
			mode: "部署",
			orderedTargetId: void 0,
			moveOrder: void 0,
			moveOrderArrived: !1,
			orderSource: void 0,
			playerOrderCompletedAt: -1,
			playerFormationControlUntil: 0,
			brace: !1,
			ammo: (c.ammo ?? 0) * c.soldiers,
			shotTimer: .4 + n * .13,
			lassoTargetSoldierId: void 0,
			lassoTargetRegimentId: void 0,
			lassoSupportRegimentId: void 0,
			lassoRetreatX: void 0,
			lassoRetreatY: void 0,
			lassoStartedAt: -100,
			lassoCooldownUntil: 0,
			lassoCaptures: 0,
			chargeDistance: 0,
			retreatTimer: 0,
			kills: 0,
			casualties: 0,
			damageDealt: 0,
			damageByTarget: {},
			killsByTarget: {},
			lossesBySource: {},
			warDrumCoveredSoldierSeconds: 0,
			warDrumPeakCoveredSoldiers: 0,
			warDrumSupportedRegimentIds: {},
			warDrumStaminaRestored: 0,
			warDrumMoralePreserved: 0,
			warDrumAccuracyHits: 0,
			warDrumAccuracyDamage: 0,
			warDrumAccuracyKills: 0,
			warDrumSupportPoint: void 0,
			warDrumSupportRecheckAt: 0,
			strategistSafePoint: void 0,
			strategistSafeRecheckAt: 0,
			strategistOrdersIssued: 0,
			strategistFormationChanges: 0,
			strategistCommandedRegimentIds: {},
			strategistCommandSeconds: 0,
			strategistEstimatedBenefit: 0,
			strategistEstimatedRisk: 0,
			strategistRejectedDecisions: 0,
			strategistLastRejectedReason: void 0,
			strategistCommandText: void 0,
			strategistCommandKind: void 0,
			strategistCommandPhase: void 0,
			strategistWaypoint: void 0,
			strategistCommandStartedAt: 0,
			strategistCommandConfirmedAt: -1,
			strategistDecisionBenefit: 0,
			strategistDecisionRisk: 0,
			strategistDecisionNetValue: 0,
			strategistDecisionReason: void 0,
			strategistRejectedDecisionKey: void 0,
			strategistRejectedDecisionAt: -100,
			strategistFlanksOrdered: 0,
			strategistFlanksCompleted: 0,
			strategistRearHits: 0,
			strategistFocusFireHits: 0,
			strategistMoralePressure: 0,
			strategistFocusFireMoralePressure: 0,
			strategistMeleeMoralePressure: 0,
			strategistRoutedRegiments: 0,
			strategistPursuitOrders: 0,
			strategistPursuitKills: 0,
			strategistSuppressionUntil: 0,
			pendingStrategistTakeover: !1,
			knockdowns: 0,
			chargeImpacts: 0,
			speedNow: 0,
			statMultiplier: m,
			routeLane: 790 * d,
			chargeCycles: 0,
			heroFrenzy: !1,
			frenzyNoticeUntil: 0,
			skillActiveUntil: 0,
			skillReadyAt: 0,
			skillUses: 0,
			chargeParticipantIds: [],
			chargeResolved: !1,
			breakthroughUntil: 0,
			lastChargeImpact: -100,
			routedAt: -1,
			rallyProgress: 0,
			rallyUntil: 0,
			routCount: 0,
			lastDamageAt: -100,
			lastChargeShockAt: -100,
			casualtyRoutTriggered: !1,
			shattered: !1,
			withdrawn: !1,
			rallyProtectionUntil: 0,
			path: [],
			pathTargetX: f,
			pathTargetY: p,
			stuckTime: 0,
			orbitDirection: (n + (t === "player" ? 0 : 1)) % 2 ? -1 : 1,
			orbitBlockedTime: 0
		}, _ = We(e, "health", c.health) * m;
		return g.soldiers = Array.from({ length: c.soldiers }, (n, r) => {
			let a = ut(g, r), s = Ze(e.type) && r === 0, l = _ * (s ? c.commanderHealthMultiplier ?? 1 : 1), u = B(e.type) ? 200 : Ye(e.type) ? 160 : 100;
			return {
				id: i++,
				regimentId: g.id,
				team: t,
				x: a.x,
				y: a.y,
				previousX: a.x,
				previousY: a.y,
				facing: o,
				hp: l,
				maxHp: l,
				alive: !0,
				routed: !1,
				attackTimer: r % 6 * .08,
				attackPulse: 0,
				hitPulse: 0,
				hitAngle: o,
				movingTime: 0,
				impactReadyUntil: 0,
				impactSpeed: 0,
				chargeHitIds: [],
				knockedUntil: 0,
				knockdownStarted: 0,
				knockbackX: 0,
				knockbackY: 0,
				velocityX: 0,
				velocityY: 0,
				ammo: c.ammo ?? 0,
				stamina: u,
				maxStamina: u,
				lastAttackAt: -100,
				isCommander: s,
				attackAttempts: 0,
				shotsFired: 0,
				lassoedByRegimentId: void 0,
				lassoedBySoldierId: void 0,
				lassoedUntil: 0,
				lassoTargetSoldierId: void 0,
				lassoPursuitSoldierId: void 0,
				lassoTargetRegimentId: void 0,
				lassoStartedAt: -100,
				lassoCooldownUntil: 0,
				lassoRetreatX: void 0,
				lassoRetreatY: void 0,
				lassoPhase: void 0,
				lassoLastTargetSoldierId: void 0,
				path: [],
				pathTargetX: a.x,
				pathTargetY: a.y,
				stuckTime: 0,
				avoidDirection: r % 2 ? 1 : -1,
				pathRetryAt: 0,
				deathTime: 0,
				kills: 0
			};
		}), g;
	});
	return mt(c, n, a, t), c;
}
var gt = class {
	constructor(e) {
		this.projectiles = [], this.impacts = [], this.damageEffects = [], this.notices = [], this.battleEvents = [], this.phase = "deployment", this.elapsed = 0, this.speed = 1, this.paused = !1, this.inspect = !1, this.accumulator = 0, this.ended = !1, this.elephantTrampleContacts = /* @__PURE__ */ new Set(), this.warDrumCoverageAccumulator = 0, this.strategistPlanAt = {
			player: 0,
			enemy: 0
		}, this.strategistObjective = {
			player: { until: 0 },
			enemy: { until: 0 }
		}, this.strategistFormationLockUntil = {}, this.strategistPressureAt = {}, this.strategistWasActive = {
			player: !1,
			enemy: !1
		}, this.options = e, this.stepSequence = rt(e.seed);
		let t = w[e.mapKey];
		this.map = {
			...t,
			playerDeployment: { ...t.playerDeployment },
			enemyDeployment: { ...t.enemyDeployment },
			obstacles: t.obstacles.map((e) => ({
				...e,
				sprite: { ...e.sprite }
			})),
			terrain: t.terrain?.map(fe),
			water: t.water ? { ...t.water } : void 0,
			bridge: t.bridge ? { ...t.bridge } : void 0,
			bridges: t.bridges?.map((e) => ({ ...e })),
			ford: t.ford ? { ...t.ford } : void 0,
			fords: t.fords?.map((e) => ({ ...e })),
			hill: t.hill ? { ...t.hill } : void 0,
			notes: [...t.notes]
		}, this.random = new nt(e.seed), this.regiments = [...ht(e.playerArmy, "player", this.map, 1), ...ht(e.enemyArmy, "enemy", this.map, e.enemyStatMultiplier ?? 1)];
	}
	get soldiers() {
		return this.regiments.flatMap((e) => e.soldiers);
	}
	startBattle() {
		if (this.phase === "deployment") {
			this.phase = "battle", this.selectedObstacleName = void 0;
			for (let e of this.regiments) e.mode = "推进";
		}
	}
	formatBattleEvent(e) {
		let t = e.sourceType ? v[e.sourceType].name : "", n = e.targetType ? v[e.targetType].name : "", r = Math.max(1, e.count), i = e.kind === "charge" ? `${t}：冲锋击倒 ×${r}` : e.kind === "chargeHit" ? `${t}：冲锋命中 ×${r}` : e.kind === "brace" ? `${t}：枪阵反击 ×${r}` : e.kind === "rearShot" ? `${t}：背后射击 ×${r}` : e.kind === "flank" ? `${t}：侧后突袭 ×${r}` : e.kind === "rout" ? `${t}：军团溃逃` : e.kind === "strategyOrder" ? "军师令：全军协同" : e.kind === "strategyExecution" ? "军令落实：战术机动完成" : e.kind === "commandLost" ? "军师阵亡 · 全军失去统筹" : `战鼓重整！${n}恢复 30% 士气`, a = t && n ? `${t} → ${n}` : t || n, o = e.kind === "rally" ? `${t}及时救回${n}，获得 8 秒重整保护` : e.kind === "strategyOrder" ? "军师正在重新分配目标与阵型" : e.kind === "strategyExecution" ? "受令军团已抵达战术位置并转入攻击" : e.kind === "commandLost" ? "军师指令全部解除，各军团恢复默认 AI" : e.kind === "rout" ? `${t}士气归零，正在脱离战场` : `${a}${e.damage > 0 ? ` · 造成 ${Math.round(e.damage)} 伤害` : ""}`;
		e.headline = i, e.detail = o;
	}
	recordBattleEvent(e) {
		let t = e.kind === "rout" || e.kind === "rally" || e.kind === "strategyOrder" || e.kind === "strategyExecution" || e.kind === "commandLost" ? 0 : .9, n = t > 0 ? [...this.battleEvents].reverse().find((n) => n.kind === e.kind && n.sourceRegimentId === e.sourceRegiment?.id && n.targetRegimentId === e.targetRegiment?.id && this.elapsed - n.time <= t) : void 0, r = n ?? {
			id: ct++,
			time: this.elapsed,
			team: e.team,
			kind: e.kind,
			headline: "",
			detail: "",
			sourceRegimentId: e.sourceRegiment?.id,
			sourceType: e.sourceRegiment?.type,
			targetRegimentId: e.targetRegiment?.id,
			targetType: e.targetRegiment?.type,
			count: 0,
			damage: 0,
			x: e.x,
			y: e.y
		};
		if (r.time = this.elapsed, r.count += e.count ?? 1, r.damage += e.damage ?? 0, r.x = e.x, r.y = e.y, this.formatBattleEvent(r), e.headline && (r.headline = e.headline), e.detail && (r.detail = e.detail), n || (this.battleEvents.push(r), this.battleEvents.length > 160 && this.battleEvents.shift()), e.prominent) {
			let e = this.notices.find((e) => e.eventId === r.id);
			e ? (e.text = r.headline, e.ttl = e.maxTtl) : this.notices.push({
				id: st++,
				eventId: r.id,
				team: r.team,
				text: r.headline,
				ttl: 3.2,
				maxTtl: 3.2
			});
		}
		return r;
	}
	getBattleEvents() {
		return this.battleEvents.slice(-10).map((e) => ({ ...e }));
	}
	update(e) {
		if (this.paused || this.phase !== "battle" || this.ended) return;
		this.accumulator += Math.min(e, .05) * this.speed;
		let t = 1 / 30, n = 0;
		for (; this.accumulator >= t && n < 5;) this.step(t), this.accumulator -= t, n += 1;
	}
	step(e) {
		this.elapsed += e;
		for (let t = this.impacts.length - 1; t >= 0; --t) this.impacts[t].ttl -= e, this.impacts[t].ttl <= 0 && this.impacts.splice(t, 1);
		for (let t = this.damageEffects.length - 1; t >= 0; --t) this.damageEffects[t].ttl -= e, this.damageEffects[t].ttl <= 0 && this.damageEffects.splice(t, 1);
		for (let t = this.notices.length - 1; t >= 0; --t) this.notices[t].ttl -= e, this.notices[t].ttl <= 0 && this.notices.splice(t, 1);
		for (let t of this.soldiers) t.previousX = t.x, t.previousY = t.y, t.attackPulse = Math.max(0, t.attackPulse - e * 3.4), t.hitPulse = Math.max(0, t.hitPulse - e * 2.6), this.updateKnockdown(t, e);
		this.updateStrategistAuthority(e), this.updateStrategistPlans();
		let t = this.stepSequence % 2 == 0 ? this.regiments : [...this.regiments].reverse();
		this.stepSequence += 1;
		for (let n of t) this.updateRegiment(n, e);
		this.updateWarDrumCoverage(e);
		for (let t of this.regiments) this.updateStamina(t, e);
		this.resolveElephantTrampleContacts(), this.resolveChargeContacts(), this.resolveSoldierCollisions();
		for (let t of this.regiments) this.recenterFormation(t, e);
		this.updateProjectiles(e), this.updateMorale(e), this.checkEnd();
	}
	updateStamina(e, t) {
		let n = B(e.type) && e.mode === "重整" && e.speedNow <= 1;
		for (let r of this.survivingSoldiers(e)) {
			let i = Math.hypot(r.velocityX, r.velocityY), a = this.elapsed - r.lastAttackAt < 1.4, o = this.supportingWarDrum(e, r);
			if (i > 8 && !n) {
				let n = B(e.type) ? 3.1 : 2.35;
				r.stamina = Math.max(0, r.stamina - n * Ce * t);
			} else if (a && !n) r.stamina = Math.max(0, r.stamina - 1.1 * Ce * t);
			else {
				let n = (B(e.type) ? Ze(e.type) ? 11.5 : 10 : Ze(e.type) ? 6.2 : 5.1) * 2 * t, i = Math.min(r.maxStamina, r.stamina + n);
				r.stamina = Math.min(r.maxStamina, r.stamina + n * (o ? g : 1)), o && (o.warDrumStaminaRestored += Math.max(0, r.stamina - i));
			}
			if (o) {
				let e = r.stamina;
				r.stamina = Math.min(r.maxStamina, r.stamina + 4 * t), o.warDrumStaminaRestored += r.stamina - e;
			}
			tt(r) || (r.movingTime = 0, r.impactReadyUntil = 0, r.impactSpeed = 0, r.chargeHitIds = []);
		}
	}
	updateKnockdown(e, t) {
		if (e.knockedUntil <= this.elapsed) {
			e.knockbackX = 0, e.knockbackY = 0;
			return;
		}
		let n = this.regiments.find((t) => t.id === e.regimentId);
		if (!n) return;
		let r = v[n.type].collisionRadius, i = {
			x: e.x + e.knockbackX * t,
			y: e.y + e.knockbackY * t
		};
		L(this.map, i, r) ? (e.x = i.x, e.y = i.y, e.velocityX = e.knockbackX, e.velocityY = e.knockbackY) : (e.knockbackX = 0, e.knockbackY = 0, e.velocityX = 0, e.velocityY = 0);
		let a = Math.max(0, 1 - t * 3.8);
		e.knockbackX *= a, e.knockbackY *= a;
	}
	activeRegiments(e) {
		return this.regiments.filter((t) => t.team === e && !t.withdrawn && t.morale > 0 && t.soldiers.some((e) => e.alive && !e.routed));
	}
	routedRegiments(e) {
		return this.regiments.filter((t) => t.team === e && !t.withdrawn && (t.mode === "溃逃" || t.mode === "败退") && t.soldiers.some((e) => e.alive));
	}
	survivingSoldiers(e) {
		return e.withdrawn ? [] : e.soldiers.filter((e) => e.alive);
	}
	livingSoldiers(e) {
		return e.soldiers.filter((e) => e.alive && !e.routed);
	}
	activeWarDrums(e) {
		return this.regiments.filter((t) => t.type === "warDrum" && t.team === e && !t.withdrawn && t.morale > 0 && t.mode !== "溃逃" && t.mode !== "败退" && this.livingSoldiers(t).length > 0);
	}
	activeStrategist(e) {
		return this.regiments.find((t) => t.type === "strategist" && t.team === e && !t.withdrawn && t.soldiers.some((e) => e.isCommander && e.alive));
	}
	clearStrategistCommand(e) {
		e.strategistCommandText = void 0, e.strategistCommandKind = void 0, e.strategistCommandPhase = void 0, e.strategistWaypoint = void 0, e.strategistCommandStartedAt = 0, e.strategistCommandConfirmedAt = -1, e.strategistDecisionBenefit = 0, e.strategistDecisionRisk = 0, e.strategistDecisionNetValue = 0, e.strategistDecisionReason = void 0;
	}
	clearStrategistOrders(e) {
		for (let t of this.regiments) t.team === e && (t.orderSource === "strategist" && (t.orderedTargetId = void 0, t.targetId = void 0, t.moveOrder = void 0, t.moveOrderArrived = !1, t.orderSource = void 0, this.clearStrategistCommand(t)), t.orderSource === "player" && (t.playerOrderCompletedAt = -1), t.pendingStrategistTakeover = !1);
	}
	updateStrategistAuthority(e) {
		for (let t of ["player", "enemy"]) {
			let n = this.activeStrategist(t);
			if (!n) {
				if (this.strategistWasActive[t]) {
					let e = this.regiments.find((e) => e.type === "strategist" && e.team === t);
					e && this.recordBattleEvent({
						kind: "commandLost",
						team: t,
						sourceRegiment: e,
						x: e.x,
						y: e.y,
						prominent: !0
					}), this.clearStrategistOrders(t);
				}
				this.strategistWasActive[t] = !1;
				continue;
			}
			if (this.strategistWasActive[t] = !0, n.strategistCommandSeconds += e, t === "player") for (let e of this.regiments) e.team !== "player" || e.orderSource !== "player" || (e.moveOrder ? e.moveOrderArrived && e.playerOrderCompletedAt < 0 && (e.playerOrderCompletedAt = this.elapsed) : e.orderedTargetId && !this.regiments.some((t) => t.id === e.orderedTargetId && this.survivingSoldiers(t).length > 0) && e.playerOrderCompletedAt < 0 && (e.playerOrderCompletedAt = this.elapsed), !(e.playerOrderCompletedAt < 0 || this.elapsed - e.playerOrderCompletedAt < 5) && (e.moveOrder = void 0, e.moveOrderArrived = !1, e.orderedTargetId = void 0, e.targetId = void 0, e.orderSource = void 0, this.clearStrategistCommand(e), e.playerOrderCompletedAt = -1, e.pendingStrategistTakeover = !0, this.strategistPlanAt.player = this.elapsed));
		}
	}
	strategistFormationFor(e, t) {
		let n = R(e.type);
		if (B(e.type)) return t.some((e) => B(e.type)) ? "line" : "wedge";
		if (n === "spearShield") {
			let n = t.filter((e) => Xe(e.type)).reduce((t, n) => Math.min(t, this.regimentDistance(e, n)), Infinity);
			return e.formation === "square" && n < 500 || n < 320 ? "square" : "line";
		}
		if (n === "swordShield") {
			let n = t.filter((e) => Xe(e.type)).reduce((t, n) => Math.min(t, this.regimentDistance(e, n)), Infinity);
			return e.formation === "shieldWall" && n < 470 || n < 300 ? "shieldWall" : "line";
		}
		if (z(e.type)) {
			if (t.filter((e) => Xe(e.type)).reduce((t, n) => Math.min(t, this.regimentDistance(e, n)), Infinity) < 650) return "line";
			let n = t.filter((e) => z(e.type)).reduce((t, n) => Math.min(t, this.regimentDistance(e, n)), Infinity);
			return e.formation === "loose" && n < 680 || n < 520 ? "loose" : "line";
		}
		return "line";
	}
	applyStrategistFormation(e, t, n) {
		let r = t.mode === "接战" || t.mode === "枪阵" || t.mode === "凿穿" || t.mode === "追击" || t.mode === "侧翼机动" || t.mode === "射击";
		if (t.formation === n || r || this.elapsed < (this.strategistFormationLockUntil[t.id] ?? 0) || !me(t.type, n)) return !1;
		t.formation = n, t.columns = lt(t.type, t.soldiers.length, n), t.path = [];
		for (let e of this.survivingSoldiers(t)) e.path = [], e.stuckTime = 0;
		return this.strategistFormationLockUntil[t.id] = this.elapsed + 12, e.strategistFormationChanges += 1, !0;
	}
	evaluateStrategistFormation(e, t, n) {
		let r = n.reduce((t, n) => Math.min(t, this.regimentDistance(e, n)), Infinity), i = n.filter((e) => Xe(e.type)).reduce((t, n) => Math.min(t, this.regimentDistance(e, n)), Infinity), a = n.filter((e) => z(e.type)).reduce((t, n) => Math.min(t, this.regimentDistance(e, n)), Infinity), o = 0;
		o = t === "square" ? i < 340 ? 190 : 20 : t === "shieldWall" ? i < 320 ? 155 : a < 520 ? 105 : 20 : t === "loose" ? a < 560 ? 135 : 20 : t === "wedge" ? i === Infinity || i > 520 ? 115 : 35 : (e.formation === "square" || e.formation === "shieldWall") && i > 500 ? 95 : e.formation === "loose" && a > 680 ? 65 : 30;
		let s = 28;
		return r < 230 && (s += 140), t === "loose" && i < 480 && (s += 130), t === "wedge" && n.some((t) => R(t.type) === "spearShield" && this.regimentDistance(e, t) < 430) && (s += 150), {
			benefit: o,
			risk: s,
			netValue: o - s,
			reason: `换阵收益${Math.round(o)} / 风险${Math.round(s)}`
		};
	}
	strategistCommandTextFor(e, t, n, r) {
		let i = pe.find((t) => t.key === e.formation)?.name ?? e.formation, a = v[t.type].name, o;
		if (n === "flank") o = r === "moving" ? `等待正面缠住 · 迂回${a}侧后` : `夹击窗口成立 · 从背后突击${a}`;
		else if (n === "intercept") o = `保护后排 · ${i}截击${a}`;
		else if (n === "focusFire") {
			let t = this.activeRegiments(e.team).filter((e) => z(e.type) && !B(e.type) && this.livingSoldiers(e).length > 0).length;
			o = r === "moving" ? `评估侧射路线 · 移动至${a}侧面` : t >= 2 ? `抓住暴露目标 · 集中射击${a}` : `标记重点目标 · 射击${a}`;
		} else o = n === "pursuit" ? `封锁退路 · 追歼${a}` : `主攻目标 · 正面牵制${a}`;
		return e.strategistDecisionReason ? `${o} · ${e.strategistDecisionReason}` : o;
	}
	strategistFlankWaypoint(e, t, n = this.activeRegiments(e.team === "player" ? "enemy" : "player")) {
		let r = Math.cos(t.facing), i = Math.sin(t.facing), a = -i, o = r, s = e.orbitDirection >= 0 ? 1 : -1, c;
		for (let l of [s, -s]) {
			let s = this.nearestWalkableOrderPoint(e, {
				x: t.x - r * 140 + a * 70 * l,
				y: t.y - i * 140 + o * 70 * l
			});
			if (!s) continue;
			let u = n.filter((e) => R(e.type) === "spearShield").reduce((e, t) => Math.min(e, F(t, s)), Infinity), d = n.filter((e) => B(e.type)).reduce((e, t) => Math.min(e, F(t, s)), Infinity);
			if (B(e.type) && (u < 250 || d < 170)) continue;
			let f = F(e, s) - Math.min(u, 420) * .24 - Math.min(d, 320) * .18;
			(!c || f < c.score) && (c = {
				point: s,
				score: f
			});
		}
		return c?.point;
	}
	strategistFlankTargetFor(e, t, n) {
		let r = R(e.type) === "greatsword";
		if (!B(e.type) && !r || e.mode === "接战" || e.mode === "凿穿" || e.mode === "追击") return;
		let i;
		for (let a of t) {
			if (B(e.type) && R(a.type) === "spearShield" || B(a.type) || !n.find((t) => {
				if (t.id === e.id || B(t.type) || z(t.type) || t.type === "strategist" || t.type === "warDrum") return !1;
				let n = Math.abs(Te(I(a, t) - a.facing));
				return this.regimentDistance(t, a) < 175 && n < Math.PI / 2 && (t.mode === "接战" || t.mode === "追击" || a.mode === "接战");
			})) continue;
			let o = this.strategistFlankWaypoint(e, a, t);
			if (!o || F(e, o) > (r ? 180 : 240)) continue;
			let s = a.type === "strategist" || a.type === "warDrum" ? 260 : r && v[a.type].shield > 0 ? 230 : v[a.type].shield > 0 ? 180 : a.type === "greatsword" ? 130 : 70, c = F(e, o) - s - (1 - this.livingSoldiers(a).length / a.soldiers.length) * 90;
			(!i || c < i.score) && (i = {
				target: a,
				waypoint: o,
				score: c
			});
		}
		return i;
	}
	strategistFocusTargetFor(e, t) {
		if (!e.length) return;
		let n, r = Infinity;
		for (let i of t) {
			let a = e.filter((e) => t.reduce((t, n) => Math.min(t, this.regimentDistance(e, n)), Infinity) > (t.some((t) => B(t.type) && this.regimentDistance(e, t) <= 310) ? 310 : 215) && this.regimentDistance(e, i) <= this.effectiveRange(e) + 35 && this.hasLineOfSight(e, i));
			if (a.length < Math.min(2, e.length)) continue;
			let o = a.reduce((e, t) => e + this.regimentDistance(t, i), 0) / a.length, s = z(i.type) && !B(i.type) ? 260 : i.type === "greatsword" ? 220 : Xe(i.type) ? 120 : i.type === "strategist" || i.type === "warDrum" ? 180 : v[i.type].shield === 0 ? 90 : 0, c = o + v[i.type].shield * 2.2 - s - (i.item.upgrades.damage ?? 0) * 110 + this.livingSoldiers(i).length / i.soldiers.length * 80;
			c < r && (n = i, r = c);
		}
		return n;
	}
	strategistMainTargetFor(e, t, n) {
		let r = t.filter((e) => !z(e.type) && !B(e.type) && e.type !== "strategist" && e.type !== "warDrum"), i = r.length ? r : t.filter((e) => B(e.type) && e.type !== "strategist" && e.type !== "warDrum");
		if (!i.length || !n.length) return;
		let a = this.strategistObjective[e], o = this.elapsed < a.until ? n.find((e) => e.id === a.targetId) : void 0;
		if (o) return o;
		let s, c = Infinity, l = Math.min(...n.map((e) => Math.min(...i.map((t) => this.regimentDistance(t, e)))));
		for (let e of n) {
			let t = i.map((t) => this.regimentDistance(t, e)), a = Math.min(...t);
			if (a > 620 || a > l + 140) continue;
			let o = t.filter((e) => e < 190).length, u = n.filter((t) => t.id !== e.id && this.regimentDistance(t, e) < 260).length, d = this.livingSoldiers(e).length / Math.max(1, e.soldiers.length), f = e.type === "strategist" || e.type === "warDrum" ? 80 : e.type === "greatsword" ? 90 : 0, p = r.length === 0 && R(e.type) === "spearShield" ? 260 : 0, m = a + u * 75 + d * 100 - o * 130 - v[e.type].cost * .08 - f + p;
			m < c && (s = e, c = m);
		}
		return this.strategistObjective[e] = {
			targetId: s?.id,
			until: s ? this.elapsed + 10 : this.elapsed + 1.5
		}, s;
	}
	evaluateStrategistDecision(e, t, n, r, i, a) {
		let o = Ge(e), s = v[e.type], c = v[t.type], l = this.regimentDistance(e, t), u = a ?? t;
		if (n === "focusFire" && !a) {
			let n = this.effectiveRange(e) * .88;
			if (l <= n) u = e;
			else {
				let r = I(t, e);
				u = this.nearestWalkableOrderPoint(e, {
					x: t.x + Math.cos(r) * n,
					y: t.y + Math.sin(r) * n
				}) ?? e;
			}
		}
		let d = F(e, u), f = d / Math.max(18, o.speed * he(e.formation)), p = Array.from({ length: 6 }, (t, n) => {
			let r = n / 5;
			return {
				x: e.x + (u.x - e.x) * r,
				y: e.y + (u.y - e.y) * r
			};
		}), m = 0, h = 0;
		for (let t of i) {
			let n = v[t.type];
			if (z(t.type) && t.ammo > 0) {
				let r = p.filter((e) => F(e, t) <= this.effectiveRange(t) && Ae(this.map, t, e, 2)).length;
				if (r > 0) {
					let i = r / p.length, a = n.rangedDamage ?? n.meleeDamage, o = Pe(n.accuracy, s.evasion, 0) / 100, c = Me(a * t.statMultiplier, s.armor * e.statMultiplier, n.armorPierce * t.statMultiplier), l = 1 / Math.max(.8, n.reload ?? 2.25);
					m += this.livingSoldiers(t).length * c * o * l * f * i * .18;
				}
			}
			let r = p.reduce((e, n) => Math.min(e, F(n, t)), Infinity);
			B(e.type) && R(t.type) === "spearShield" && r < 270 ? h += (270 - r) * .9 : z(e.type) && B(t.type) && r < 300 ? h += (300 - r) * .85 : !z(t.type) && r < 145 && (h += (145 - r) * .45);
		}
		let g = f * (B(e.type) ? 5 : 3), _ = m + h + g, y = i.find((t) => t.id === e.targetId), b = 0, x = 0;
		if (y && y.id !== t.id) {
			let t = this.regimentDistance(e, y);
			e.mode === "接战" || e.mode === "枪阵" ? b += 220 : e.mode === "射击" ? b += 150 : t < 190 && (b += 90), x = v[y.type].cost * (this.livingSoldiers(y).length / Math.max(1, y.soldiers.length)) * .1;
		}
		!z(e.type) && !B(e.type) && r.some((t) => (z(t.type) || t.type === "strategist") && F(e, t) < 230 && F(u, t) > F(e, t) + 150) && (b += 65), n === "focusFire" && d > 45 && e.mode === "射击" && (b += f * 24);
		let S = this.livingSoldiers(t).length / Math.max(1, t.soldiers.length), C = c.cost * (.35 + S * .65), w = Fe(e.type, t.type, e.brace), ee = r.filter((e) => this.regimentDistance(e, t) < 230).length, T = i.filter((e) => e.id !== t.id && this.regimentDistance(e, t) < 230).length, te = Math.abs(Te(I(t, u) - t.facing)) > Math.PI / 3, E = C * .22 * w;
		n === "advance" ? (E += Math.max(0, ee - T) * 48, E += (1 - S) * 90, ee > 0 && (E += 55)) : n === "focusFire" ? (E += c.shield === 0 ? 95 : 25, te && (E += c.shield * 1.8), (z(t.type) || t.type === "greatsword") && (E += 75)) : n === "flank" ? (E += c.shield * 2.1, E += ee > 0 ? 145 : -90, B(e.type) && (E += 70)) : n === "pursuit" ? (E = c.cost * (this.survivingSoldiers(t).length / Math.max(1, t.soldiers.length)) * .55, b += i.length * 32) : n === "intercept" && (E += Xe(t.type) ? 130 : 45);
		let D = E - _ - b - x, ne = _ + b + x, re = m >= h && m > 20 ? "沿途远程暴露" : h > 20 ? "途中截击风险" : b > 80 ? "放弃当前任务代价" : `${f.toFixed(1)}秒机动`;
		return {
			benefit: E,
			routeRisk: _,
			opportunityCost: b,
			baselineValue: x,
			netValue: D,
			travelSeconds: f,
			reason: `收益${Math.round(E)} / 风险${Math.round(ne)} · ${re}`
		};
	}
	strategistFiringWaypoint(e, t, n, r) {
		if (!z(e.type) || B(e.type) || v[t.type].shield <= 0) return;
		let i = this.effectiveRange(e) * .78, a = Math.cos(t.facing), o = Math.sin(t.facing), s = -o, c = a, l = [1, -1].map((n) => this.nearestWalkableOrderPoint(e, {
			x: t.x + s * i * n - a * i * .18,
			y: t.y + c * i * n - o * i * .18
		})).filter((e) => !!e).filter((t) => F(e, t) < 620).map((i) => ({
			point: i,
			evaluation: this.evaluateStrategistDecision(e, t, "focusFire", n, r, i)
		})).sort((e, t) => t.evaluation.netValue - e.evaluation.netValue)[0];
		if (!l) return;
		let u = this.evaluateStrategistDecision(e, t, "focusFire", n, r);
		return l.evaluation.netValue >= u.netValue + 25 && l.evaluation.routeRisk < l.evaluation.benefit * .75 ? l.point : void 0;
	}
	strategistPursuitTargetFor(e, t, n) {
		let r = R(e.type) === "greatsword" || e.type === "skirmisher";
		if (!B(e.type) && !r) return;
		let i = [...n].filter((t) => this.regimentDistance(e, t) < (B(e.type) ? 650 : 380) && !this.activeRegiments(e.team).some((n) => n.id !== e.id && n.orderSource === "strategist" && n.strategistCommandKind === "pursuit" && n.orderedTargetId === t.id)).sort((t, n) => {
			let r = (t) => this.regimentDistance(e, t) + this.survivingSoldiers(t).length * 5 - v[t.type].cost * .16;
			return r(t) - r(n);
		})[0];
		if (!i) return;
		let a = this.regimentDistance(e, i), o = t.reduce((t, n) => Math.min(t, this.regimentDistance(e, n)), Infinity);
		if (!(e.mode === "接战" && a > 300 || o < (B(e.type) ? 160 : 240) || !B(e.type) && a > 340)) return i;
	}
	releaseStrategistOrder(e) {
		e.orderSource === "strategist" && (e.orderedTargetId = void 0, e.moveOrder = void 0, e.moveOrderArrived = !1, e.orderSource = void 0, e.path = [], this.clearStrategistCommand(e));
	}
	updateStrategistPlans() {
		for (let e of ["player", "enemy"]) {
			let t = this.activeStrategist(e);
			if (!t || this.elapsed < this.strategistPlanAt[e]) continue;
			this.strategistPlanAt[e] = this.elapsed + be;
			let n = e === "player" ? "enemy" : "player", r = this.activeRegiments(n), i = this.routedRegiments(n);
			if (!r.length && !i.length) continue;
			let a = [...r, ...i], o = this.activeRegiments(e).filter((e) => e.id !== t.id), s = 0, c = 0, l = [], u = [], d = o.filter((e) => z(e.type) && !B(e.type) && e.orderSource !== "player"), f = this.strategistMainTargetFor(e, o, r), p = this.strategistFocusTargetFor(d, r), m = o.some((e) => !z(e.type) && !B(e.type) && e.type !== "strategist" && e.type !== "warDrum"), h = new Set(f ? o.filter((e) => {
				if (z(e.type) || B(e.type) && m || e.type === "strategist" || e.type === "warDrum" || e.orderSource === "player") return !1;
				let t = r.find((t) => t.id === e.targetId);
				return !(t && t.id !== f.id && (e.mode === "接战" || e.mode === "枪阵") && this.regimentDistance(e, t) < 180) && this.regimentDistance(e, f) < 520;
			}).sort((e, t) => {
				let n = (e) => R(e.type) === "greatsword" ? 100 : 0;
				return this.regimentDistance(e, f) + n(e) - this.regimentDistance(t, f) - n(t);
			}).slice(0, 2).map((e) => e.id) : []);
			for (let e of o) {
				if (e.orderSource === "player") continue;
				let n = this.strategistFormationFor(e, r);
				if (this.elapsed >= e.playerFormationControlUntil) {
					let i = this.evaluateStrategistFormation(e, n, r);
					if (i.netValue >= 25 && this.applyStrategistFormation(t, e, n) && (c += 1, t.strategistEstimatedBenefit += i.benefit, t.strategistEstimatedRisk += i.risk, u.length < 2)) {
						let t = pe.find((e) => e.key === n)?.name ?? n;
						u.push(`${v[e.type].name}改${t}（${i.reason}）`);
					}
				}
				if (e.type === "warDrum") continue;
				let m = r.find((t) => e.orderSource === "strategist" && e.strategistCommandKind === "flank" && t.id === e.orderedTargetId && (e.strategistCommandConfirmedAt < 0 || this.elapsed - e.strategistCommandConfirmedAt < 2.5) && this.elapsed - e.strategistCommandStartedAt < 14), g = B(e.type) || R(e.type) === "greatsword", _ = m || !g ? void 0 : this.strategistFlankTargetFor(e, r, o), y = a.find((t) => e.orderSource === "strategist" && e.strategistCommandKind !== "flank" && t.id === e.orderedTargetId && this.elapsed - e.strategistCommandStartedAt < 6), b = y || m ? void 0 : this.strategistPursuitTargetFor(e, r, i), x = h.has(e.id) ? f : void 0, S = m ?? y ?? b ?? _?.target ?? x ?? (d.includes(e) ? p : void 0);
				if (!S) {
					this.releaseStrategistOrder(e);
					continue;
				}
				let C = m ? "flank" : y ? e.strategistCommandKind ?? "focusFire" : b ? "pursuit" : _ ? "flank" : x ? "advance" : "focusFire", w = C === "focusFire" && e.orderSource === "strategist" && e.orderedTargetId === S.id && e.strategistCommandKind === "focusFire", ee = C === "flank" ? e.strategistWaypoint ?? _?.waypoint ?? this.strategistFlankWaypoint(e, S, r) : C === "focusFire" ? w ? e.strategistCommandPhase === "moving" ? e.strategistWaypoint : void 0 : this.strategistFiringWaypoint(e, S, o, r) : void 0, T = this.evaluateStrategistDecision(e, S, C, o, r, ee), te = e.orderSource === "strategist" && e.orderedTargetId === S.id && e.strategistCommandKind === C;
				if (T.netValue < (te ? -20 : 25)) {
					let n = `${C}:${S.id}`;
					(e.strategistRejectedDecisionKey !== n || this.elapsed - e.strategistRejectedDecisionAt >= 6) && (t.strategistRejectedDecisions += 1, t.strategistLastRejectedReason = `${v[e.type].name}放弃${v[S.type].name}：${T.reason}`, e.strategistRejectedDecisionKey = n, e.strategistRejectedDecisionAt = this.elapsed), this.releaseStrategistOrder(e);
					continue;
				}
				e.strategistRejectedDecisionKey = void 0, e.strategistDecisionBenefit = T.benefit, e.strategistDecisionRisk = T.routeRisk + T.opportunityCost + T.baselineValue, e.strategistDecisionNetValue = T.netValue, e.strategistDecisionReason = T.reason;
				let E = e.orderSource !== "strategist" || e.orderedTargetId !== S.id, D = E || e.strategistCommandKind !== C;
				if (E && (e.moveOrder = void 0, e.moveOrderArrived = !1, e.orderedTargetId = S.id, e.targetId = S.id, e.orderSource = "strategist", e.playerOrderCompletedAt = -1, e.path = []), D && (e.strategistCommandKind = C, e.strategistCommandStartedAt = this.elapsed, e.strategistCommandConfirmedAt = -1, e.strategistWaypoint = void 0, e.strategistCommandPhase = "executing", C === "flank" ? ee && (e.strategistCommandPhase = "moving", e.strategistWaypoint = ee, t.strategistFlanksOrdered += 1) : C === "focusFire" && ee ? (e.strategistCommandPhase = "moving", e.strategistWaypoint = ee) : C === "pursuit" && (t.strategistPursuitOrders += 1), t.strategistOrdersIssued += 1, t.strategistCommandedRegimentIds[e.id] = !0, t.strategistEstimatedBenefit += T.benefit, t.strategistEstimatedRisk += T.routeRisk + T.opportunityCost + T.baselineValue, e.pendingStrategistTakeover = !1, s += 1, l.length < 2)) {
					let t = C === "flank" ? "牵制后包抄" : C === "pursuit" ? "追歼溃军" : C === "advance" ? "乘势围歼" : "集火";
					l.push(`${v[e.type].name}${t}${v[S.type].name}（${T.reason}）`);
				}
				e.strategistCommandText = this.strategistCommandTextFor(e, S, C, e.strategistCommandPhase ?? "executing");
			}
			if (s > 0 || c > 0) {
				let n = s > 0 && t.strategistOrdersIssued === s, r = s > 0 ? `军师令：抓住战术窗口 ×${s}` : `军师令：调整阵型 ×${c}`, i = [s > 0 ? `${s} 队收到具体战术任务` : "", c > 0 ? `${c} 队调整阵型` : ""].filter(Boolean).join(" · ");
				this.recordBattleEvent({
					kind: "strategyOrder",
					team: e,
					sourceRegiment: t,
					count: Math.max(s, c),
					x: t.x,
					y: t.y,
					headline: r,
					detail: `${i}；${[...l, ...u].join("；") || "全军保持协同"}。军师不提高伤害、命中或防御`,
					prominent: n
				});
			}
		}
	}
	supportingWarDrum(e, t) {
		return this.activeWarDrums(e.team).filter((n) => n.id !== e.id && F(n, t) <= 420).sort((e, n) => F(e, t) - F(n, t))[0];
	}
	hasWarDrumSupport(e, t) {
		return t ? !!(t.alive && !t.routed && this.supportingWarDrum(e, t)) : this.livingSoldiers(e).some((t) => !!this.supportingWarDrum(e, t));
	}
	updateWarDrumCoverage(e) {
		if (this.warDrumCoverageAccumulator += e, this.warDrumCoverageAccumulator < .25) return;
		let t = this.warDrumCoverageAccumulator;
		this.warDrumCoverageAccumulator = 0;
		let n = {
			player: this.activeWarDrums("player"),
			enemy: this.activeWarDrums("enemy")
		};
		if (!n.player.length && !n.enemy.length) return;
		let r = /* @__PURE__ */ new Map();
		for (let e of this.regiments) {
			if (e.type === "warDrum" || e.withdrawn) continue;
			let i = n[e.team];
			if (i.length) for (let n of this.livingSoldiers(e)) {
				let a = i.filter((t) => t.id !== e.id && F(t, n) <= 420).sort((e, t) => F(e, n) - F(t, n))[0];
				a && (a.warDrumCoveredSoldierSeconds += t, a.warDrumSupportedRegimentIds[e.id] = !0, r.set(a.id, (r.get(a.id) ?? 0) + 1));
			}
		}
		for (let e of n.player.concat(n.enemy)) e.warDrumPeakCoveredSoldiers = Math.max(e.warDrumPeakCoveredSoldiers, r.get(e.id) ?? 0);
	}
	warDrumSupportCoverage(e) {
		let t = this.livingSoldiers(e);
		return t.length ? t.filter((t) => this.hasWarDrumSupport(e, t)).length / t.length : 0;
	}
	warDrumDamageBonus(e, t) {
		return 2 * (t ? +!!this.hasWarDrumSupport(e, t) : this.warDrumSupportCoverage(e));
	}
	warDrumArmorPierceBonus(e, t) {
		return 2 * (t ? +!!this.hasWarDrumSupport(e, t) : this.warDrumSupportCoverage(e));
	}
	recordWarDrumAccuracyDamage(e, t, n) {
		if (!e?.warDrumAccuracyHit || !e.warDrumId || t <= 0) return;
		let r = this.regiments.find((t) => t.id === e.warDrumId && t.type === "warDrum");
		r && (e.hitCounted ||= (r.warDrumAccuracyHits += 1, !0), r.warDrumAccuracyDamage += t, n && (r.warDrumAccuracyKills += 1));
	}
	warDrumMoraleLossMultiplier(e, t) {
		let n = t ? +!!this.hasWarDrumSupport(e, t) : this.warDrumSupportCoverage(e);
		return 1 - (1 - h) * n;
	}
	tryWarDrumRally(e) {
		if (e.type !== "warDrum" || e.skillUses > 0 || e.morale <= 0 || !this.livingSoldiers(e).length) return;
		let t = this.regiments.filter((t) => t.id !== e.id && t.team === e.team && !t.withdrawn && !t.shattered && (t.mode === "溃逃" || t.morale <= 0 && t.casualtyRoutTriggered) && this.survivingSoldiers(t).length > 0 && this.survivingSoldiers(t).some((t) => F(t, e) <= 420)).sort((t, n) => F(t, e) - F(n, e))[0];
		if (t) {
			e.skillUses = 1, t.morale = Math.max(t.morale, t.maxMorale * .3), t.routedAt = -1, t.rallyProgress = 0, t.rallyUntil = this.elapsed + 2.2, t.rallyProtectionUntil = this.elapsed + 8, t.mode = "重整", t.speedNow = 0, this.recordBattleEvent({
				kind: "rally",
				team: e.team,
				sourceRegiment: e,
				targetRegiment: t,
				x: t.x,
				y: t.y,
				prominent: !0
			});
			for (let e of this.survivingSoldiers(t)) e.routed = !1, e.movingTime = 0, e.impactReadyUntil = 0, e.impactSpeed = 0, e.chargeHitIds = [], e.velocityX = 0, e.velocityY = 0, e.path = [], e.stuckTime = 0;
		}
	}
	preRoutMoraleFloor(e, t) {
		if (Ze(e.type) && t > 0) return e.maxMorale;
		if (e.strategistSuppressionUntil > this.elapsed || e.shattered || e.casualtyRoutTriggered || t <= 0) return 0;
		let n = 1 - t / e.soldiers.length;
		return e.maxMorale * P((.74 - n) * .65, 0, .36);
	}
	heroSkillActive(e) {
		return !!(v[e.type].heroSkill && e.skillActiveUntil > this.elapsed);
	}
	heroAttackIntervalMultiplier(e) {
		return (e.type === "heroArcher" && this.heroSkillActive(e) ? .5 : 1) * (e.heroFrenzy ? 1 / 1.3 : 1);
	}
	heroMovementMultiplier(e) {
		return this.heroSkillActive(e) ? e.type === "heroCavalry" ? 1.6 : e.type === "greatsword" ? 1.5 : 1 : 1;
	}
	tryActivateHeroSkill(e, t, n, r) {
		let i = v[e.type], a = i.heroSkill;
		!a || this.heroSkillActive(e) || this.elapsed < e.skillReadyAt || (e.type === "heroCavalry" || e.type === "greatsword" ? r <= Ge(e).speed * 4 : e.type === "heroArcher" ? r <= this.effectiveRange(e) && this.hasLineOfSight(e, t) : n <= i.reach + v[t.type].collisionRadius + 28) && (e.skillActiveUntil = this.elapsed + a.duration, e.skillReadyAt = this.elapsed + a.cooldown, e.skillUses += 1, e.type === "heroArcher" && (e.shotTimer *= .5));
	}
	tryActivateCasualtyFrenzy(e) {
		if (e.heroFrenzy || v[e.type].passiveSkill?.key !== "lastStandFrenzy") return;
		let t = e.soldiers.filter((e) => e.alive);
		if (!(!t.length || t.length / e.soldiers.length > .5)) {
			e.heroFrenzy = !0, e.frenzyNoticeUntil = this.elapsed + 2.2;
			for (let e of t) e.stamina = e.maxStamina;
		}
	}
	updateRegiment(e, t) {
		let n = this.survivingSoldiers(e);
		if (!n.length) {
			e.speedNow = 0;
			return;
		}
		if (this.tryActivateCasualtyFrenzy(e), e.type === "warDrum" && this.tryWarDrumRally(e), z(e.type) && (e.ammo = n.reduce((e, t) => e + t.ammo, 0)), Ze(e.type)) {
			e.morale = e.maxMorale;
			for (let e of n) e.routed = !1;
		}
		if (e.morale = Math.max(e.morale, this.preRoutMoraleFloor(e, n.length)), e.morale <= 0 && e.rallyProtectionUntil > this.elapsed && !e.shattered && (e.morale = e.maxMorale * .22), e.morale <= 0 || n.some((e) => e.routed)) {
			this.updateRouting(e, n, t);
			return;
		}
		if (e.rallyUntil > this.elapsed) {
			e.mode = "重整", e.speedNow = 0, e.morale = Math.min(e.maxMorale, e.morale + t * 2.2);
			let n = this.pickTarget(e);
			n && (e.targetId = n.id, this.updateSoldiers(e, n, t));
			return;
		}
		if (e.moveOrder && e.type !== "ballista") {
			this.updateMoveOrder(e, n, t);
			return;
		}
		if (e.type === "strategist" && e.orderSource !== "player" && this.activeStrategist(e.team)?.id === e.id) {
			this.updateStrategist(e, t);
			return;
		}
		if (e.type !== "ballista" && e.orderSource === "strategist" && this.updateStrategistManeuver(e, n, t)) return;
		let r = this.pickTarget(e);
		if (!r) {
			e.speedNow = 0;
			return;
		}
		let i = this.regimentDistance(e, r);
		if (e.targetId = r.id, !(r.mode === "溃逃" || r.mode === "败退" ? this.survivingSoldiers(r) : this.livingSoldiers(r)).length) return;
		let a = this.targetPointFor(e, r), o = F(e, a);
		if (e.desiredFacing = I(e, a), this.tryActivateHeroSkill(e, r, i, o), (r.mode === "溃逃" || r.mode === "败退") && !z(e.type)) {
			let n = v[e.type].reach + 22, i = e.orderSource === "strategist" && e.strategistCommandKind === "pursuit" ? this.nearestWalkableOrderPoint(e, {
				x: r.x + Math.cos(r.facing) * 135,
				y: r.y + Math.sin(r.facing) * 135
			}) ?? a : a;
			e.mode = "追击", e.brace = !1, o > n ? this.moveRegiment(e, i, t, 1.25) : e.speedNow = 0;
		} else if (e.type === "horseArcher") this.updateHorseArcher(e, r, t);
		else if (e.type === "skirmisher") this.updateSkirmisher(e, r, t);
		else if (e.type === "ballista") {
			this.updateBallista(e, r, t);
			return;
		} else if (z(e.type)) this.updateArcher(e, r, t);
		else if (e.type === "warDrum") this.updateWarDrum(e, r, t);
		else if (e.type === "lassoCavalry") {
			this.updateLassoCavalry(e, r, t);
			return;
		} else if (Ke(e.type)) this.updateCavalry(e, r, o, t);
		else {
			let n = v[e.type].reach + 22, s = e.mode === "接战" && i < 260;
			e.brace = e.type === "spearShield" && Xe(r.type) && o < 190 && e.speedNow < 8, e.mode = e.brace ? "枪阵" : i <= n + 18 || s ? "接战" : "推进", o > n ? this.moveRegiment(e, a, t) : (e.speedNow = 0, e.facing += Te(e.desiredFacing - e.facing) * Math.min(1, t * 4));
		}
		this.updateSoldiers(e, r, t);
	}
	updateStrategistManeuver(e, t, n) {
		let r = e.strategistCommandKind, i = r === "flank", a = r === "focusFire" && e.strategistCommandPhase === "moving" && !!e.strategistWaypoint;
		if (!i && !a) return !1;
		let o = this.activeStrategist(e.team), s = e.team === "player" ? "enemy" : "player", c = this.regiments.find((t) => t.id === e.orderedTargetId && t.team === s && this.survivingSoldiers(t).length > 0);
		if (!o || !c) return this.clearStrategistCommand(e), e.orderedTargetId = void 0, e.orderSource = void 0, !1;
		if (e.strategistCommandPhase !== "moving" || !e.strategistWaypoint) return !1;
		let l = this.closestThreat(e), u = a && l && B(l.type) ? 280 : a ? 170 : 150;
		if (l && l.id !== c.id && this.regimentDistance(e, l) < u) return this.releaseStrategistOrder(e), e.targetId = l.id, !1;
		if (i) {
			let t = this.strategistFlankWaypoint(e, c);
			t && F(t, e.strategistWaypoint) > 60 && (e.strategistWaypoint = t);
		}
		let d = e.strategistWaypoint, f = F(e, d) <= 85;
		return this.elapsed - e.strategistCommandStartedAt >= (i ? 6.5 : 8) && !f ? (this.releaseStrategistOrder(e), !1) : f ? (e.strategistCommandPhase = "executing", e.strategistWaypoint = void 0, e.path = [], i && (e.chargeResolved = !1, e.chargeDistance = 0, e.chargeParticipantIds = [], e.breakthroughUntil = 0, e.breakthroughX = void 0, e.breakthroughY = void 0, e.retreatTimer = 0), e.strategistCommandText = this.strategistCommandTextFor(e, c, r, "executing"), !1) : (e.mode = "侧翼机动", e.brace = !1, e.targetId = c.id, e.desiredFacing = I(e, d), this.moveRegiment(e, d, n), this.updateSoldiers(e, void 0, n, !1), t.length > 0);
	}
	updateMoveOrder(e, t, n) {
		let r = e.moveOrder;
		if (!r) return;
		let i = v[e.type], a = F(e, r);
		e.orderedTargetId = void 0, e.targetId = void 0, e.brace = !1, e.moveOrderArrived || (e.mode = "移动", e.desiredFacing = I(e, r), a > Math.max(18, i.collisionRadius * 1.4) ? this.moveRegiment(e, r, n) : (e.x = r.x, e.y = r.y, e.speedNow = 0, e.moveOrderArrived = !0));
		let o = this.closestThreat(e), s = o ? this.regimentDistance(e, o) : Infinity;
		if (o) {
			let t = this.targetPointFor(e, o);
			this.tryActivateHeroSkill(e, o, s, F(e, t));
		}
		if (e.moveOrderArrived) {
			let t = o ? i.reach + v[o.type].collisionRadius + 18 : 0;
			e.brace = !!(o && R(e.type) === "spearShield" && B(o.type) && s < 190 && e.speedNow < 8), e.mode = e.brace ? "枪阵" : s <= t ? "接战" : "坚守", e.speedNow = 0, o && z(e.type) && e.ammo > 0 && s <= this.effectiveRange(e) && this.hasLineOfSight(e, o) && (e.mode = "射击", e.desiredFacing = I(e, this.targetPointFor(e, o)), e.facing += Te(e.desiredFacing - e.facing) * Math.min(1, n * 5), e.shotTimer -= n, e.shotTimer <= 0 && this.fireVolley(e, o) > 0 && (e.shotTimer = (i.reload ?? 2.25) * this.heroAttackIntervalMultiplier(e)));
		}
		this.updateSoldiers(e, o, n, e.moveOrderArrived), e.moveOrderArrived && t.filter((t, n) => F(t, ut(e, n)) <= i.collisionRadius * 3).length < Math.ceil(t.length * .75) && (e.mode = "移动");
	}
	updateRouting(e, t, n) {
		if (e.routedAt < 0) {
			e.routedAt = this.elapsed, e.rallyProgress = 0, e.routCount += 1, this.recordBattleEvent({
				kind: "rout",
				team: e.team,
				sourceRegiment: e,
				x: e.x,
				y: e.y,
				prominent: !0
			}), e.targetId = void 0, e.orderedTargetId = void 0, e.moveOrder = void 0, e.moveOrderArrived = !1, this.restoreMoraleForVictory(e.team === "player" ? "enemy" : "player");
			for (let e of t) e.path = [], e.stuckTime = 0;
		}
		e.mode = e.shattered ? "败退" : "溃逃", e.brace = !1, e.morale = 0;
		for (let e of t) e.routed = !0, e.movingTime = 0, e.impactReadyUntil = 0, e.impactSpeed = 0, e.chargeHitIds = [];
		let r = this.activeRegiments(e.team === "player" ? "enemy" : "player").reduce((t, n) => Math.min(t, F(e, n)), Infinity), i = {
			x: e.shattered ? P(e.x, 50, f - 50) : P(e.routeLane, 50, f - 50),
			y: e.team === "player" ? p - 44 : 44
		};
		if (this.moveRegiment(e, i, n, Se), this.moveRoutingSoldiers(e, t, n), e.shattered && Math.abs(e.y - i.y) < 10) {
			e.withdrawn = !0, e.speedNow = 0;
			return;
		}
		if (e.shattered || (this.elapsed - e.routedAt >= 3.5 && r > 260 ? e.rallyProgress += n : e.rallyProgress = Math.max(0, e.rallyProgress - n * .45), e.rallyProgress < 4.5)) return;
		let a = t.length / e.soldiers.length;
		e.morale = e.maxMorale * P(.54 + a * .18, .58, .72), e.routedAt = -1, e.rallyProgress = 0, e.rallyUntil = this.elapsed + 1.8, e.rallyProtectionUntil = this.elapsed + 12, e.mode = "重整", e.speedNow = 0;
		for (let e of t) e.routed = !1, e.movingTime = 0, e.impactReadyUntil = 0, e.impactSpeed = 0, e.chargeHitIds = [], e.velocityX = 0, e.velocityY = 0, e.path = [], e.stuckTime = 0;
	}
	restoreMoraleForVictory(e) {
		for (let t of this.regiments) t.team !== e || t.morale <= 0 || !this.survivingSoldiers(t).length || (t.morale = Math.min(t.maxMorale, t.morale + 8));
	}
	moveRoutingSoldiers(e, t, n) {
		let r = v[e.type];
		for (let i = 0; i < t.length; i += 1) {
			let a = t[i];
			if (a.knockedUntil > this.elapsed) continue;
			let o = ut(e, i), s = this.localWaypointFor(a, o, r.collisionRadius), c = I(a, s), l = {
				x: a.x + Math.cos(c) * 24,
				y: a.y + Math.sin(c) * 24
			}, u = F(a, o), d = u > 260 ? 2.8 : u > 160 ? 2.15 : u > 90 ? 1.45 : 1, f = Ge(e).speed * this.terrainSpeed(a, e.type, l) * Se * d, p = Math.min(F(a, s), f * n), m = {
				x: a.x + Math.cos(c) * p,
				y: a.y + Math.sin(c) * p
			}, h = {
				x: a.x,
				y: a.y
			};
			L(this.map, m, r.collisionRadius) && (a.x = m.x, a.y = m.y);
			let g = F(h, a);
			u > r.collisionRadius * 2 && g < .08 ? a.stuckTime += n : a.stuckTime = Math.max(0, a.stuckTime - n * 2.5);
			let _ = a.stuckTime > .55 && this.nudgeStuckSoldier(a, o, r.collisionRadius);
			a.velocityX = _ ? 0 : (a.x - h.x) / Math.max(n, .001), a.velocityY = _ ? 0 : (a.y - h.y) / Math.max(n, .001), a.facing = e.facing;
		}
	}
	targetableSoldiers(e) {
		return e.mode === "溃逃" || e.mode === "败退" ? this.survivingSoldiers(e) : this.livingSoldiers(e);
	}
	closestSoldierPair(e, t) {
		let n = this.livingSoldiers(e), r = this.targetableSoldiers(t), i, a, o = Infinity;
		for (let e of n) for (let t of r) {
			let n = F(e, t);
			n >= o || (i = e, a = t, o = n);
		}
		return {
			sourceSoldier: i,
			targetSoldier: a,
			distance: i && a ? o : F(e, t)
		};
	}
	regimentDistance(e, t) {
		return this.closestSoldierPair(e, t).distance;
	}
	targetPointFor(e, t) {
		return this.closestSoldierPair(e, t).targetSoldier ?? t;
	}
	pickTarget(e) {
		let t = e.team === "player" ? "enemy" : "player", n = e.orderedTargetId ? this.regiments.find((n) => n.id === e.orderedTargetId && n.team === t && this.survivingSoldiers(n).length > 0) : void 0;
		if (n) {
			if (e.orderSource === "player") return e.playerOrderCompletedAt = -1, n;
			if (e.orderSource === "strategist") {
				if (e.strategistCommandKind === "pursuit") return n;
				e.targetId = n.id;
			} else return n;
		}
		if (e.orderSource === "player" && e.playerOrderCompletedAt >= 0 && this.activeStrategist(e.team)) return;
		n || (e.orderedTargetId = void 0, e.orderSource === "strategist" ? (e.orderSource = void 0, this.clearStrategistCommand(e)) : e.orderSource === "player" && (e.orderSource = void 0, e.playerOrderCompletedAt = -1));
		let r = this.activeRegiments(t), i = r.length ? r : this.routedRegiments(t);
		if (!i.length) return;
		let a = new Map(i.map((t) => [t.id, this.regimentDistance(e, t)])), o = i.reduce((e, t) => a.get(t.id) < a.get(e.id) ? t : e), s = a.get(o.id), c = i.find((t) => t.id === e.targetId), l = c ? a.get(c.id) : Infinity, u = z(e.type) && !(e.type === "horseArcher" && e.ammo <= 0);
		if (u && s < (B(o.type) ? 285 : 205)) return e.type === "horseArcher" && c && l <= s + 48 ? c : o;
		let d = c ? v[e.type].reach + v[c.type].collisionRadius + 24 : 0, f = !!c && Xe(e.type) && R(c.type) === "spearShield" && l > d && i.some((e) => R(e.type) !== "spearShield");
		if (c && !f && l < 520 && l <= s + 90 && (!u || this.hasLineOfSight(e, c))) return c;
		let p = i[0], m = Infinity;
		for (let t of i) {
			let n = a.get(t.id), r = n;
			if (R(e.type) === "spearShield" && Xe(t.type) && (r -= 260), B(e.type) && (R(t.type) === "spearShield" ? r += t.brace ? 720 : 480 : (r -= 180, z(t.type) && (r -= 220))), Ye(e.type) && (r -= Math.min(24, this.livingSoldiers(t).length) * 7, R(t.type) === "spearShield" ? r += t.brace ? 620 : 310 : z(t.type) ? r -= 210 : r -= 90), R(e.type) === "greatsword" && R(t.type) === "swordShield" && (r -= 130), e.type === "skirmisher" && Xe(t.type) && (r -= 180), e.type === "ballista") {
				Ye(t.type) ? r -= 360 : B(t.type) ? r -= 300 : t.type === "greatsword" && (r -= 120);
				let e = this.activeRegiments(t.team).flatMap((e) => this.livingSoldiers(e)).filter((e) => F(e, t) <= 90).length;
				r -= Math.min(9, e) * 20;
			}
			B(e.type) && t.type === "warDrum" && (r -= 240), t.type === "strategist" && (r -= B(e.type) ? 360 : 180), u && (t.type === "greatsword" && (r -= 90), t.type === "warDrum" && (r -= 70), v[t.type].shield === 0 && (r -= 45), n <= this.effectiveRange(e) && (this.hasLineOfSight(e, t) ? r -= 260 : r += 220)), r < m && (p = t, m = r);
		}
		return p;
	}
	closestThreat(e, t) {
		let n = this.activeRegiments(e.team === "player" ? "enemy" : "player"), r = n.reduce((t, n) => t ? this.regimentDistance(e, n) < this.regimentDistance(e, t) ? n : t : n, void 0), i = t ? n.find((e) => e.id === t.id) : void 0;
		return r && i && this.regimentDistance(e, i) <= this.regimentDistance(e, r) + 48 ? i : r;
	}
	escapePoint(e, t, n, r = [t]) {
		let i = I(t, e), a = v[e.type].collisionRadius, o = [
			i,
			i + Math.PI / 3,
			i - Math.PI / 3,
			i + Math.PI / 2,
			i - Math.PI / 2
		].map((t) => ({
			x: P(e.x + Math.cos(t) * n, a + 4, f - a - 4),
			y: P(e.y + Math.sin(t) * n, a + 4, p - a - 4)
		}));
		return o.filter((e) => L(this.map, e, a)).sort((e, t) => Math.min(...r.map((e) => F(t, e))) - Math.min(...r.map((t) => F(e, t))))[0] ?? o[0];
	}
	updateArcher(e, t, n) {
		let r = v[e.type], i = this.effectiveRange(e), a = this.closestThreat(e) ?? t, o = this.regimentDistance(e, a), s = B(a.type) ? 220 : 155, c = o < s ? a : t, l = this.targetPointFor(e, c), u = this.regimentDistance(e, c), d = e.speedNow <= 1, f = this.escapePoint(e, this.targetPointFor(e, a), B(a.type) ? 340 : 265), p = o > 55 && (Ae(this.map, e, f, r.collisionRadius) || e.stuckTime < .38);
		if (e.brace = !1, e.ammo <= 0 || o < s && !p) {
			e.mode = "弓兵近战", e.desiredFacing = I(e, l);
			let t = r.reach + v[c.type].collisionRadius;
			F(e, l) > t ? this.moveRegiment(e, l, n, 1.04) : e.speedNow = 0;
			return;
		}
		if (o < s) {
			e.mode = "拉开距离", this.moveRegiment(e, f, n, 1.32), e.desiredFacing = I(e, l), e.facing += Te(e.desiredFacing - e.facing) * Math.min(1, n * 8);
			return;
		}
		if (u <= i && this.hasLineOfSight(e, t)) {
			if (e.mode = "射击", e.speedNow = 0, e.facing += Te(e.desiredFacing - e.facing) * Math.min(1, n * 5), !d) {
				e.shotTimer = Math.max(e.shotTimer, .12);
				return;
			}
			e.shotTimer -= n, e.shotTimer <= 0 && e.ammo > 0 && this.fireVolley(e, t) > 0 && (e.shotTimer = (r.reload ?? 2.25) * this.heroAttackIntervalMultiplier(e));
			return;
		}
		e.mode = "推进", this.moveRegiment(e, l, n);
	}
	updateBallista(e, t, n) {
		let r = v.ballista, i = this.targetPointFor(e, t), a = this.regimentDistance(e, t);
		if (e.brace = !1, e.speedNow = 0, e.moveOrder = void 0, e.moveOrderArrived = !1, e.path = [], e.desiredFacing = I(e, i), e.facing += Te(e.desiredFacing - e.facing) * Math.min(1, n * 3), e.ammo <= 0) {
			if (e.shotTimer <= 0 && (e.shotTimer = 16), e.mode = "重装弩矢", e.shotTimer -= n, e.shotTimer <= 0) {
				let t = r.ammo ?? 12;
				e.ammo = t * e.soldiers.length;
				for (let n of e.soldiers) n.ammo = t;
				e.shotTimer = .35;
			}
			return;
		}
		if (a > this.effectiveRange(e) || !this.hasLineOfSight(e, t)) {
			e.mode = "待机瞄准";
			return;
		}
		e.mode = "弩炮射击", e.shotTimer -= n, e.shotTimer <= 0 && this.fireVolley(e, t) > 0 && (e.shotTimer = e.ammo <= 0 ? 16 : r.reload ?? 4.6);
	}
	updateSkirmisher(e, t, n) {
		let r = v[e.type], i = this.closestThreat(e) ?? t, a = this.regimentDistance(e, i), o = a < 115 ? i : t, s = this.targetPointFor(e, o);
		if (e.brace = !1, e.desiredFacing = I(e, s), e.ammo <= 0) {
			e.mode = "弓兵近战";
			let t = r.reach + v[o.type].collisionRadius;
			this.regimentDistance(e, o) > t ? this.moveRegiment(e, s, n, 1.08) : e.speedNow = 0;
			return;
		}
		let c = this.effectiveRange(e);
		if (a < 105) {
			let t = this.escapePoint(e, this.targetPointFor(e, i), 245);
			e.mode = "游击投掷", this.moveRegiment(e, t, n, 1.28);
		} else this.regimentDistance(e, o) > c * .9 || !this.hasLineOfSight(e, o) ? (e.mode = "推进", this.moveRegiment(e, s, n, 1.08)) : (e.mode = "游击投掷", e.speedNow = 0);
		e.facing += Te(e.desiredFacing - e.facing) * Math.min(1, n * 8), e.shotTimer -= n, this.regimentDistance(e, o) <= c && this.hasLineOfSight(e, o) && e.shotTimer <= 0 && this.fireVolley(e, o, e.speedNow > 1 ? -8 : 0, 1, r.soldiers, !0) > 0 && (e.shotTimer = r.reload ?? 3.1);
	}
	warDrumSupportPosition(e, t, n) {
		let r = t.flatMap((e) => this.livingSoldiers(e));
		if (!r.length) return;
		let i = n.flatMap((e) => this.livingSoldiers(e)), a = t.map((e) => ({
			x: e.x,
			y: e.y
		})), o = {
			x: a.reduce((e, t) => e + t.x, 0) / a.length,
			y: a.reduce((e, t) => e + t.y, 0) / a.length
		}, s = [
			{
				x: e.x,
				y: e.y
			},
			o,
			...a
		];
		for (let e = 0; e < a.length; e += 1) for (let t = e + 1; t < a.length; t += 1) s.push({
			x: (a[e].x + a[t].x) / 2,
			y: (a[e].y + a[t].y) / 2
		});
		let c = [], l = (e) => {
			c.push({
				x: P(e.x, v.warDrum.collisionRadius + 4, f - v.warDrum.collisionRadius - 4),
				y: P(e.y, v.warDrum.collisionRadius + 4, p - v.warDrum.collisionRadius - 4)
			});
		};
		for (let e of s) {
			if (l(e), !i.length) continue;
			let t = I(i.reduce((t, n) => F(e, n) < F(e, t) ? n : t), e);
			for (let n of [
				180,
				260,
				340
			]) l({
				x: e.x + Math.cos(t) * n,
				y: e.y + Math.sin(t) * n
			});
		}
		return [...new Map(c.map((e) => [`${Math.round(e.x)}:${Math.round(e.y)}`, e])).values()].filter((e) => L(this.map, e, v.warDrum.collisionRadius)).map((e) => {
			let t = i.length ? i.reduce((t, n) => Math.min(t, F(e, n)), Infinity) : Infinity;
			return {
				point: e,
				coveredSoldiers: r.filter((t) => F(e, t) <= 420).length,
				safety: t
			};
		}).filter((e) => e.safety >= 240).sort((t, n) => t.coveredSoldiers === n.coveredSoldiers ? Number.isFinite(t.safety) && Number.isFinite(n.safety) && Math.abs(t.safety - n.safety) > 1 ? n.safety - t.safety : F(e, t.point) - F(e, n.point) : n.coveredSoldiers - t.coveredSoldiers)[0];
	}
	updateStrategist(e, t) {
		let n = this.activeRegiments(e.team === "player" ? "enemy" : "player");
		if (!n.length) {
			e.mode = "军师指挥", e.speedNow = 0, this.updateSoldiers(e, void 0, t, !1);
			return;
		}
		let r = n.reduce((t, n) => this.regimentDistance(e, n) < this.regimentDistance(e, t) ? n : t), i = this.regimentDistance(e, r);
		e.brace = !1, e.mode = "军师指挥", e.targetId = r.id, e.desiredFacing = I(e, this.targetPointFor(e, r));
		let a = this.activeRegiments(e.team).filter((t) => t.id !== e.id && t.type !== "strategist" && t.type !== "warDrum");
		if (i < N || !a.length) {
			e.strategistSafePoint = void 0;
			let n = this.escapePoint(e, this.targetPointFor(e, r), 380);
			Ae(this.map, e, n, v.strategist.collisionRadius) ? this.moveRegiment(e, n, t) : e.speedNow = 0, this.updateSoldiers(e, r, t);
			return;
		}
		if (!e.strategistSafePoint || this.elapsed >= e.strategistSafeRecheckAt) {
			let t = a.reduce((e, t) => ({
				x: e.x + t.x / a.length,
				y: e.y + t.y / a.length
			}), {
				x: 0,
				y: 0
			}), r = I(n.reduce((e, t) => ({
				x: e.x + t.x / n.length,
				y: e.y + t.y / n.length
			}), {
				x: 0,
				y: 0
			}), t);
			e.strategistSafePoint = this.nearestWalkableOrderPoint(e, {
				x: t.x + Math.cos(r) * 320,
				y: t.y + Math.sin(r) * 320
			}), e.strategistSafeRecheckAt = this.elapsed + .4;
		}
		e.strategistSafePoint && F(e, e.strategistSafePoint) > 45 ? this.moveRegiment(e, e.strategistSafePoint, t) : e.speedNow = 0, this.updateSoldiers(e, r, t);
	}
	updateWarDrum(e, t, n) {
		let r = v[e.type], i = this.closestThreat(e) ?? t, a = this.regimentDistance(e, i), o = this.activeRegiments(e.team).filter((t) => t.id !== e.id && t.type !== "warDrum"), s = this.activeRegiments(e.team === "player" ? "enemy" : "player");
		if (e.brace = !1, e.desiredFacing = I(e, this.targetPointFor(e, i)), !o.length) {
			let i = this.targetPointFor(e, t), a = r.reach + v[t.type].collisionRadius;
			e.mode = this.regimentDistance(e, t) <= a ? "接战" : "推进", e.mode === "推进" ? this.moveRegiment(e, i, n) : e.speedNow = 0;
			return;
		}
		let c;
		if (a >= 240) if (!e.warDrumSupportPoint || this.elapsed >= e.warDrumSupportRecheckAt) {
			let t = this.warDrumSupportPosition(e, o, s);
			e.warDrumSupportPoint = t?.point, e.warDrumSupportRecheckAt = this.elapsed + .3, c = t;
		} else c = { point: e.warDrumSupportPoint };
		else e.warDrumSupportPoint = void 0;
		if (!c) {
			let t = this.escapePoint(e, this.targetPointFor(e, i), 300);
			Ae(this.map, e, t, r.collisionRadius) ? (e.mode = "战鼓支援", this.moveRegiment(e, t, n, 1.35)) : (e.mode = "接战", e.speedNow = 0);
			return;
		}
		e.mode = "战鼓支援", F(e, c.point) > 58 ? this.moveRegiment(e, c.point, n) : e.speedNow = 0;
	}
	updateHorseArcher(e, t, n) {
		let r = v[e.type];
		if (e.ammo <= 0) {
			if (qe(e)) {
				e.path = [], e.pathTargetX = e.x, e.pathTargetY = e.y, e.orbitBlockedTime = 0, e.chargeDistance = 0, e.chargeParticipantIds = [], e.chargeResolved = !1, e.breakthroughUntil = 0, e.breakthroughX = void 0, e.breakthroughY = void 0;
				for (let t of this.livingSoldiers(e)) t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [];
			}
			let r = this.targetPointFor(e, t);
			this.updateCavalry(e, t, F(e, r), n);
			return;
		}
		let i = this.effectiveRange(e), a = this.closestThreat(e, t) ?? t, o = this.targetPointFor(e, a), s = this.regimentDistance(e, a), c = this.activeRegiments(e.team === "player" ? "enemy" : "player").filter((t) => this.regimentDistance(e, t) < 420), l = c.some((t, n) => c.some((r, i) => i > n && Math.abs(Te(I(e, t) - I(e, r))) > Math.PI * .55)), u = s < 185 ? a : t, d = this.targetPointFor(e, u), m = this.regimentDistance(e, u), h = this.escapePoint(e, o, 330, c.length > 1 ? c : [a]), g = L(this.map, h, r.collisionRadius) && Ae(this.map, e, h, r.collisionRadius);
		if (e.brace = !1, s < 92 && !g) {
			e.mode = "弓兵近战", e.desiredFacing = I(e, d);
			let t = r.reach + v[u.type].collisionRadius;
			F(e, d) > t ? this.moveRegiment(e, d, n, 1.08) : e.speedNow = 0;
			return;
		}
		let _ = h, y = -8;
		if (s >= 150 && !l) {
			let t = {
				x: u.x,
				y: u.y
			}, n = F(e, t), i = I(t, e), a = (t) => {
				let a = i + t * Math.PI / 2, o = P(270 - n, -125, 125);
				return {
					x: P(e.x + Math.cos(a) * 220 + Math.cos(i) * o, r.collisionRadius + 4, f - r.collisionRadius - 4),
					y: P(e.y + Math.sin(a) * 220 + Math.sin(i) * o, r.collisionRadius + 4, p - r.collisionRadius - 4)
				};
			}, o = e.orbitDirection === 1 ? -1 : 1, s = [e.orbitDirection, o].map((e) => ({
				direction: e,
				point: a(e)
			})).filter((t) => L(this.map, t.point, r.collisionRadius) && Ae(this.map, e, t.point, r.collisionRadius)), c = v[u.type].shield > 0, l = s[0];
			l && (l.direction !== e.orbitDirection && (e.orbitDirection = l.direction, e.path = []), _ = l.point), e.mode = c ? "绕后射击" : "环射", y = -6;
		} else e.mode = "边退边射";
		let b = {
			x: e.x,
			y: e.y
		};
		this.moveRegiment(e, _, n, 1.18);
		let x = F(b, e), S = x > .12 ? y : 0;
		x < .12 ? (e.orbitBlockedTime += n, e.orbitBlockedTime > .38 && (e.orbitDirection = e.orbitDirection === 1 ? -1 : 1, e.orbitBlockedTime = 0, e.path = [])) : e.orbitBlockedTime = Math.max(0, e.orbitBlockedTime - n * 2), e.desiredFacing = I(e, d), e.facing += Te(e.desiredFacing - e.facing) * Math.min(1, n * 8), e.shotTimer -= n, m <= i && this.hasLineOfSight(e, u) && e.shotTimer <= 0 && this.fireVolley(e, u, S, 1, 8, !0) > 0 && (e.shotTimer = r.reload ?? 1.9);
	}
	lassoTargetAllowed(e) {
		return e.type !== "warElephant" && e.type !== "ballista";
	}
	activeLassoSourceFor(e) {
		if (!e.lassoedByRegimentId || e.lassoedBySoldierId === void 0 || e.lassoedUntil <= this.elapsed) return;
		let t = this.regiments.find((t) => t.id === e.lassoedByRegimentId), n = this.soldiers.find((t) => t.id === e.lassoedBySoldierId);
		if (!(!t || t.type !== "lassoCavalry" || t.withdrawn || t.mode === "溃逃" || t.mode === "败退" || !n || !n.alive || n.routed || n.regimentId !== t.id || n.lassoTargetSoldierId !== e.id)) return {
			regiment: t,
			rider: n
		};
	}
	releaseLassoRider(e) {
		let t = e.lassoTargetSoldierId !== void 0, n = e.lassoTargetSoldierId ? this.soldiers.find((t) => t.id === e.lassoTargetSoldierId) : void 0;
		n?.lassoedBySoldierId === e.id && (n.lassoedByRegimentId = void 0, n.lassoedBySoldierId = void 0, n.lassoedUntil = 0), e.lassoTargetSoldierId && (e.lassoLastTargetSoldierId = e.lassoTargetSoldierId), e.lassoTargetSoldierId = void 0, e.lassoPursuitSoldierId = void 0, e.lassoTargetRegimentId = void 0, e.lassoRetreatX = void 0, e.lassoRetreatY = void 0, e.lassoPhase = void 0, t && (e.lassoCooldownUntil = Math.max(e.lassoCooldownUntil, this.elapsed + 5));
	}
	syncLassoRegiment(e) {
		let t = this.livingSoldiers(e).map((e) => ({
			rider: e,
			target: e.lassoTargetSoldierId ? this.soldiers.find((t) => t.id === e.lassoTargetSoldierId) : void 0
		})).filter((e) => e.target && this.activeLassoSourceFor(e.target)?.rider.id === e.rider.id);
		e.lassoTargetSoldierId = t[0]?.target?.id, e.lassoTargetRegimentId = t[0]?.target?.regimentId, e.lassoStartedAt = t.length ? Math.min(...t.map((e) => e.rider.lassoStartedAt)) : -100, e.lassoRetreatX = t[0]?.rider.lassoRetreatX, e.lassoRetreatY = t[0]?.rider.lassoRetreatY;
		let n = this.livingSoldiers(e).filter((e) => e.ammo > 0 && !e.lassoTargetSoldierId && e.lassoCooldownUntil > this.elapsed);
		return e.lassoCooldownUntil = n.length ? Math.min(...n.map((e) => e.lassoCooldownUntil)) : 0, t;
	}
	releaseLasso(e) {
		for (let t of e.soldiers) this.releaseLassoRider(t);
		e.lassoTargetSoldierId = void 0, e.lassoTargetRegimentId = void 0, e.lassoSupportRegimentId = void 0, e.lassoRetreatX = void 0, e.lassoRetreatY = void 0, e.lassoCooldownUntil = 0;
	}
	nearestLassoSupport(e, t) {
		return this.activeRegiments(e.team).filter((t) => t.id !== e.id && !z(t.type) && !B(t.type) && t.type !== "strategist" && t.type !== "warDrum" && t.type !== "ballista").map((e) => {
			let n = this.livingSoldiers(e).reduce((e, n) => !e || F(n, t) < F(e, t) ? n : e, void 0);
			return {
				regiment: e,
				soldier: n,
				distance: n ? F(n, t) : Infinity
			};
		}).filter((e) => e.soldier).sort((e, t) => e.distance - t.distance).find((e) => e.distance <= 520);
	}
	moveLassoedSoldier(e, t, n, r, i) {
		let a = F(t, n);
		if (a <= 1) {
			t.velocityX = 0, t.velocityY = 0;
			return;
		}
		let o = I(t, n), s = Math.min(a, r * i), c = {
			x: t.x + Math.cos(o) * s,
			y: t.y + Math.sin(o) * s
		}, l = {
			x: t.x,
			y: t.y
		}, u = v[e.type].collisionRadius;
		if (L(this.map, c, u)) t.x = c.x, t.y = c.y;
		else {
			let e = {
				x: c.x,
				y: t.y
			}, n = {
				x: t.x,
				y: c.y
			};
			L(this.map, e, u) ? t.x = e.x : L(this.map, n, u) && (t.y = n.y);
		}
		t.velocityX = (t.x - l.x) / Math.max(i, .001), t.velocityY = (t.y - l.y) / Math.max(i, .001), t.path = [], t.stuckTime = 0, t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [];
	}
	moveLassoRider(e, t, n, r, i) {
		let a = F(t, n);
		if (a <= 1) {
			t.velocityX = 0, t.velocityY = 0;
			return;
		}
		let o = I(t, n), s = Ge(e).speed * $e(t) * this.terrainSpeed(t, e.type, n) * r, c = Math.min(a, s * i), l = {
			x: t.x + Math.cos(o) * c,
			y: t.y + Math.sin(o) * c
		}, u = {
			x: t.x,
			y: t.y
		}, d = v[e.type].collisionRadius;
		if (L(this.map, l, d)) t.x = l.x, t.y = l.y;
		else {
			let e = {
				x: l.x,
				y: t.y
			}, n = {
				x: t.x,
				y: l.y
			};
			L(this.map, e, d) ? t.x = e.x : L(this.map, n, d) && (t.y = n.y);
		}
		t.velocityX = (t.x - u.x) / Math.max(i, .001), t.velocityY = (t.y - u.y) / Math.max(i, .001), t.facing = o, t.path = [], t.stuckTime = 0, t.movingTime += i, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [];
	}
	lassoRetreatPoint(e, t, n) {
		let r = I(n, t), i = v[e.type].collisionRadius, a = [
			r,
			r + Math.PI / 3,
			r - Math.PI / 3,
			r + Math.PI / 2,
			r - Math.PI / 2
		].map((e) => ({
			x: P(t.x + Math.cos(e) * 260, i + 4, f - i - 4),
			y: P(t.y + Math.sin(e) * 260, i + 4, p - i - 4)
		}));
		return a.filter((e) => L(this.map, e, i)).sort((e, t) => F(t, n) - F(e, n))[0] ?? a[0];
	}
	updateLassoCavalry(e, t, n) {
		let r = this.livingSoldiers(e);
		if (!r.length) {
			this.releaseLasso(e);
			return;
		}
		e.ammo = r.reduce((e, t) => e + t.ammo, 0);
		for (let e of r) {
			if (!e.lassoTargetSoldierId) continue;
			let t = this.soldiers.find((t) => t.id === e.lassoTargetSoldierId), n = t ? this.activeLassoSourceFor(t) : void 0;
			(!t || !t.alive || t.routed || !n || n.rider.id !== e.id || F(e, t) > 360) && this.releaseLassoRider(e);
		}
		let i = e.team === "player" ? "enemy" : "player", a = this.activeRegiments(i).filter((e) => this.lassoTargetAllowed(e)).flatMap((e) => this.livingSoldiers(e).filter((e) => e.knockedUntil <= this.elapsed)), o = /* @__PURE__ */ new Map();
		for (let e of this.regiments) if (e.type === "lassoCavalry") for (let t of this.livingSoldiers(e)) t.lassoTargetSoldierId ? o.set(t.lassoTargetSoldierId, t.id) : t.lassoPursuitSoldierId && o.set(t.lassoPursuitSoldierId, t.id);
		for (let t of r) {
			if (t.lassoTargetSoldierId || t.ammo <= 0 || this.activeLassoSourceFor(t)) continue;
			if (t.lassoCooldownUntil > this.elapsed) {
				t.lassoPursuitSoldierId &&= (o.delete(t.lassoPursuitSoldierId), void 0);
				continue;
			}
			let n = t.lassoPursuitSoldierId ? a.find((e) => e.id === t.lassoPursuitSoldierId) : void 0;
			!n && t.lassoPursuitSoldierId && (o.delete(t.lassoPursuitSoldierId), t.lassoPursuitSoldierId = void 0), n && o.get(n.id) !== t.id && (n = void 0, t.lassoPursuitSoldierId = void 0);
			let r = a.some((e) => e.id !== t.lassoLastTargetSoldierId && !o.has(e.id) && !this.activeLassoSourceFor(e));
			if (n && (this.activeLassoSourceFor(n) || r && n.id === t.lassoLastTargetSoldierId) && (o.delete(n.id), n = void 0, t.lassoPursuitSoldierId = void 0), n || (n = a.filter((e) => !o.has(e.id) && !this.activeLassoSourceFor(e) && (!r || e.id !== t.lassoLastTargetSoldierId)).sort((e, n) => F(t, e) - F(t, n))[0], n && (t.lassoPursuitSoldierId = n.id, o.set(n.id, t.id))), !n || F(t, n) > 230 || n.knockedUntil > this.elapsed) continue;
			n.lassoTargetSoldierId && this.releaseLassoRider(n);
			let i = this.regiments.find((e) => e.id === n.regimentId);
			if (!i) {
				o.delete(n.id), t.lassoPursuitSoldierId = void 0;
				continue;
			}
			let s = this.lassoRetreatPoint(e, t, i);
			t.lassoPursuitSoldierId = void 0, t.lassoTargetSoldierId = n.id, t.lassoTargetRegimentId = i.id, t.lassoStartedAt = this.elapsed, t.lassoRetreatX = s.x, t.lassoRetreatY = s.y, t.lassoPhase = "retreat", n.lassoedByRegimentId = e.id, n.lassoedBySoldierId = t.id, n.lassoedUntil = this.elapsed + 10, n.path = [], t.ammo = Math.max(0, t.ammo - 1), e.ammo = Math.max(0, e.ammo - 1), e.lassoCaptures += 1;
		}
		let s = this.syncLassoRegiment(e), c = r.some((e) => e.ammo > 0), l = r.some((e) => e.lassoPursuitSoldierId);
		if (!s.length && !l && !c) {
			let r = this.targetPointFor(e, t), i = this.regimentDistance(e, t);
			e.mode = i <= v[e.type].reach + 22 ? "接战" : "推进", e.desiredFacing = I(e, r), i > v[e.type].reach + 18 ? this.moveRegiment(e, r, n) : e.speedNow = 0, this.updateSoldiers(e, t, n, !0);
			return;
		}
		let u = Ge(e);
		for (let i of r) {
			if (i.lassoTargetSoldierId) {
				let t = this.soldiers.find((e) => e.id === i.lassoTargetSoldierId), r = t ? this.regiments.find((e) => e.id === t.regimentId) : void 0;
				if (!t || !r) continue;
				let a = B(r.type) ? ye : 1;
				if (i.lassoPhase === "retreat") {
					let o = this.livingSoldiers(r).filter((e) => e.id !== t.id).reduce((e, n) => Math.min(e, F(n, t)), Infinity), s = {
						x: i.lassoRetreatX ?? i.x,
						y: i.lassoRetreatY ?? i.y
					}, c = this.elapsed - i.lassoStartedAt;
					if (c >= 2.6 || c >= 1.25 && (o >= 140 || F(i, s) <= 34)) i.lassoPhase = this.nearestLassoSupport(e, t)?.soldier ? "delivery" : "execution";
					else {
						this.moveLassoRider(e, i, s, 1.34 * a, n), this.moveLassoedSoldier(r, t, i, 104 * a, n);
						continue;
					}
				}
				if (i.lassoPhase === "delivery") {
					let o = this.nearestLassoSupport(e, t);
					if (!o?.soldier) i.lassoPhase = "execution";
					else {
						this.moveLassoRider(e, i, o.soldier, 1.08 * a, n), this.moveLassoedSoldier(r, t, o.soldier, 76 * a, n), F(t, o.soldier) <= 44 && this.releaseLassoRider(i);
						continue;
					}
				}
				if (i.lassoPhase === "execution") {
					this.moveLassoedSoldier(r, t, i, 44 * a, n);
					let o = v[e.type].reach + v[r.type].collisionRadius;
					F(i, t) <= o && i.attackTimer <= 0 && (i.facing = I(i, t), this.meleeAttack(e, i, r, t), i.attackTimer = u.attackInterval * this.random.between(.82, 1.15), i.stamina = Math.max(0, i.stamina - 4.5 * Ce), i.lastAttackAt = this.elapsed, t.alive || this.releaseLassoRider(i));
				}
				continue;
			}
			if (i.lassoPursuitSoldierId && i.ammo > 0) {
				let t = this.soldiers.find((e) => e.id === i.lassoPursuitSoldierId);
				t && this.moveLassoRider(e, i, t, 1.08, n);
			} else if (i.ammo > 0) {
				let r = this.lassoRetreatPoint(e, i, t);
				this.moveLassoRider(e, i, r, 1.2, n);
			}
		}
		s = this.syncLassoRegiment(e);
		let d = r.filter((e) => e.ammo > 0 && !e.lassoTargetSoldierId).every((e) => e.lassoCooldownUntil > this.elapsed);
		e.mode = s.some((e) => e.rider.lassoPhase === "retreat") ? "套索脱离" : s.some((e) => e.rider.lassoPhase === "delivery") ? "套索押送" : s.some((e) => e.rider.lassoPhase === "execution") ? "套索围杀" : d ? "套索整备" : "套索追猎", e.lassoSupportRegimentId = s.map((t) => this.nearestLassoSupport(e, t.target)).find((e) => e)?.regiment.id, e.speedNow = r.reduce((e, t) => Math.max(e, Math.hypot(t.velocityX, t.velocityY)), 0), this.updateSoldiers(e, t, n, !1);
	}
	updateCavalry(e, t, n, r) {
		let i = v[e.type], a = this.targetPointFor(e, t), o = this.regimentDistance(e, t), s = e.type === "horseArcher" && e.ammo <= 0, c = s ? this.closestThreat(e) ?? t : t, l = this.targetPointFor(e, c), u = this.regimentDistance(e, c), d = s ? 250 : 280;
		if (this.resolveCavalryChargeIfReady(e), e.chargeResolved && e.breakthroughUntil > this.elapsed && e.breakthroughX !== void 0 && e.breakthroughY !== void 0) {
			let t = {
				x: e.breakthroughX,
				y: e.breakthroughY
			};
			e.mode = "凿穿", this.moveRegiment(e, t, r, 1.18), F(e, t) < 48 && (e.breakthroughUntil = 0, e.retreatTimer = Math.max(e.retreatTimer, 1.2));
			return;
		}
		if (e.chargeResolved) {
			if (e.breakthroughUntil = 0, u < 480 || e.retreatTimer > 0) {
				e.retreatTimer = Math.max(0, e.retreatTimer - r), e.mode = "拉开距离", this.moveRegiment(e, this.escapePoint(e, l, 600), r, 1.38);
				return;
			}
			e.chargeResolved = !1, e.chargeParticipantIds = [], e.breakthroughX = void 0, e.breakthroughY = void 0, e.retreatTimer = 0, e.chargeDistance = 0;
			for (let t of this.livingSoldiers(e)) t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [];
		}
		let m = this.livingSoldiers(e), h = m.length ? m.reduce((e, t) => e + Qe(t), 0) / m.length : 1, g = e.type === "horseArcher" ? .7 : .62;
		if (!e.chargeResolved && e.chargeParticipantIds.length === 0 && e.chargeDistance < 1 && h < g) {
			let t = e.mode === "拉开距离" && u < 480;
			u < (e.mode === "重整" ? d : 480) || t ? (e.mode = "拉开距离", this.moveRegiment(e, this.escapePoint(e, l, 600), r, 1.38)) : (e.mode = "重整", e.speedNow = 0);
			return;
		}
		if (e.chargeParticipantIds.length > 0 && o < 210) {
			let t = I(e, a), n = {
				x: P(a.x + Math.cos(t) * 155, i.collisionRadius + 4, f - i.collisionRadius - 4),
				y: P(a.y + Math.sin(t) * 155, i.collisionRadius + 4, p - i.collisionRadius - 4)
			};
			e.mode = "接战", this.moveRegiment(e, L(this.map, n, i.collisionRadius) ? n : a, r, 1.12);
			return;
		}
		if (e.retreatTimer > 0) {
			e.retreatTimer = Math.max(0, e.retreatTimer - r), e.mode = "拉开距离", this.moveRegiment(e, this.escapePoint(e, l, 600), r, 1.38);
			return;
		}
		e.retreatTimer = 0, e.mode = o < 50 ? "接战" : "推进", n >= 40 || o < 50 ? this.moveRegiment(e, a, r, 1.08) : e.speedNow = 0;
	}
	terrainSpeed(e, t, n) {
		let r = 1, i = de(this.map, "ford", e);
		i && (r *= .55), B(t) && i && (r *= .78);
		let a = de(this.map, "marsh", e);
		return a && (r *= .62), B(t) && a && (r *= .72), n && (r *= Ve(this.map, e, n)), r;
	}
	waypointFor(e, t) {
		let n = v[e.type].collisionRadius;
		if (!L(this.map, t, n) && A(this.map, "water", t, n) && (t = this.nearestWalkablePoint(t, n) ?? t), Ae(this.map, e, t, n)) return e.path = [], t;
		let r = Math.hypot(t.x - e.pathTargetX, t.y - e.pathTargetY) > 140;
		for ((!e.path.length || r) && (e.path = je(this.map, e, t, n), e.pathTargetX = t.x, e.pathTargetY = t.y); e.path.length > 1 && F(e, e.path[0]) < 30;) e.path.shift();
		return e.path[0] ?? t;
	}
	moveRegiment(e, t, n, r = 1) {
		let i = Ge(e), a = this.waypointFor(e, t), o = {
			x: e.x,
			y: e.y
		}, s = I(e, a), c = {
			x: e.x + Math.cos(s) * 24,
			y: e.y + Math.sin(s) * 24
		}, l = this.terrainSpeed(e, e.type, c), u = this.livingSoldiers(e), d = .62 + (u.length ? u.reduce((e, t) => e + Qe(t), 0) / u.length : 1) * .38, f = i.speed * r * he(e.formation) * l * d * this.heroMovementMultiplier(e), p = Math.min(F(e, a), f * n), m = {
			x: e.x + Math.cos(s) * p,
			y: e.y + Math.sin(s) * p
		};
		if (L(this.map, m, v[e.type].collisionRadius)) e.x = m.x, e.y = m.y, e.speedNow = f, B(e.type) && (e.mode === "推进" || e.mode === "侧翼机动") && (e.chargeDistance += p);
		else {
			let t = v[e.type].collisionRadius, n = {
				x: m.x,
				y: e.y
			}, r = {
				x: e.x,
				y: m.y
			};
			L(this.map, n, t) ? (e.x = n.x, e.speedNow = f * .7) : L(this.map, r, t) ? (e.y = r.y, e.speedNow = f * .7) : e.speedNow = 0;
		}
		let h = F(o, e), g = F(o, t), _ = F(e, t);
		_ > 45 && (h < .08 || _ >= g - .02) ? e.stuckTime += n : e.stuckTime = Math.max(0, e.stuckTime - n * 2), e.stuckTime > .55 && (e.path = [], e.stuckTime = 0), e.facing += Te(s - e.facing) * Math.min(1, n * 3.3);
	}
	localWaypointFor(e, t, n) {
		if (!L(this.map, t, n) && A(this.map, "water", t, n) && (t = this.nearestWalkablePoint(t, n) ?? t), Ae(this.map, e, t, n)) return e.path = [], t;
		let r = Math.hypot(t.x - e.pathTargetX, t.y - e.pathTargetY) > 48;
		for ((!e.path.length && e.stuckTime > .24 && this.elapsed >= e.pathRetryAt || e.path.length && r) && (e.path = je(this.map, e, t, n), e.pathTargetX = t.x, e.pathTargetY = t.y, e.pathRetryAt = this.elapsed + .65); e.path.length > 1 && F(e, e.path[0]) < n + 14;) e.path.shift();
		if (e.path[0] && Ae(this.map, e, e.path[0], n)) return e.path[0];
		e.path = [];
		let i = this.map.obstacles.find((r) => ke(e, t, r, n));
		if (!i) return t;
		let a = n + 10 + e.id % 3 * n * .55, o = i.x - a, s = i.x + i.width + a, c = i.y - a, l = i.y + i.height + a;
		return [
			{
				x: o,
				y: c
			},
			{
				x: s,
				y: c
			},
			{
				x: o,
				y: l
			},
			{
				x: s,
				y: l
			},
			{
				x: o,
				y: i.y + i.height / 2
			},
			{
				x: s,
				y: i.y + i.height / 2
			},
			{
				x: i.x + i.width / 2,
				y: c
			},
			{
				x: i.x + i.width / 2,
				y: l
			}
		].filter((t) => L(this.map, t, n) && Ae(this.map, e, t, n)).sort((n, r) => F(e, n) + F(n, t) - F(e, r) - F(r, t))[0] ?? t;
	}
	walkableGuardPoint(e, t, n, r) {
		if (L(this.map, n, r)) return n;
		let i = I(t, n), a = P(F(t, n), 48, 118), o = [
			0,
			.38,
			-.38,
			.76,
			-.76,
			1.18,
			-1.18,
			Math.PI
		];
		return [
			a,
			72,
			96,
			118
		].flatMap((e) => o.map((n) => ({
			x: P(t.x + Math.cos(i + n) * e, r, 2240 - r),
			y: P(t.y + Math.sin(i + n) * e, r, 1260 - r)
		}))).filter((e) => L(this.map, e, r)).sort((t, i) => {
			let a = Ae(this.map, e, t, r), o = Ae(this.map, e, i, r);
			return F(t, n) + F(e, t) * .12 + (a ? 0 : 180) - F(i, n) - F(e, i) * .12 - (o ? 0 : 180);
		})[0] ?? {
			x: t.x,
			y: t.y
		};
	}
	nudgeStuckSoldier(e, t, n) {
		let r = I(e, t), i = e.avoidDirection, a = [
			r + i * Math.PI / 2,
			r - i * Math.PI / 2,
			r + i * Math.PI * .72,
			r - i * Math.PI * .72,
			r + Math.PI
		].flatMap((t) => [n * 2.4, n * 3.4].map((n) => ({
			x: e.x + Math.cos(t) * n,
			y: e.y + Math.sin(t) * n
		}))).filter((t) => L(this.map, t, n) && Ae(this.map, e, t, n)).map((r) => {
			let i = this.soldiers.reduce((t, i) => !i.alive || i.id === e.id ? t : t + +(F(r, i) < n * 2.5), 0);
			return {
				point: r,
				score: F(r, t) + i * 34
			};
		}).sort((e, t) => e.score - t.score)[0]?.point;
		return a ? (e.x = a.x, e.y = a.y, e.path = [], e.pathTargetX = t.x, e.pathTargetY = t.y, e.pathRetryAt = this.elapsed + .35, e.stuckTime = -.2, e.avoidDirection *= -1, !0) : !1;
	}
	assignSoldierTargets(e, t) {
		let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
		for (let i of e) {
			let e, a = Infinity;
			for (let n of t) {
				let t = r.get(n.id) ?? 0, o = i.targetSoldierId === n.id ? 28 : 0, s = F(i, n) + t * 62 - o;
				s >= a || (e = n, a = s);
			}
			e && (n.set(i.id, e), i.targetSoldierId = e.id, r.set(e.id, (r.get(e.id) ?? 0) + 1));
		}
		return n;
	}
	updateSoldiers(e, t, n, r = !0) {
		let i = v[e.type], a = Ge(e), o = t ? t.mode === "溃逃" || t.mode === "败退" ? this.survivingSoldiers(t) : this.livingSoldiers(t) : [], s = this.livingSoldiers(e), c = s.find((e) => e.isCommander), l = e.mode === "拉开距离" || e.mode === "边退边射", u = this.assignSoldierTargets(s, o), d = s.reduce((e, t) => ({
			x: e.x + t.x / Math.max(1, s.length),
			y: e.y + t.y / Math.max(1, s.length)
		}), {
			x: 0,
			y: 0
		});
		for (let f = 0; f < s.length; f += 1) {
			let p = s[f];
			if (p.attackTimer = Math.max(0, p.attackTimer - n), p.knockedUntil > this.elapsed) {
				p.movingTime = 0, p.impactReadyUntil = 0, p.chargeHitIds = [];
				continue;
			}
			if (this.activeLassoSourceFor(p)) {
				p.movingTime = 0, p.impactReadyUntil = 0, p.impactSpeed = 0, p.chargeHitIds = [], p.path = [];
				continue;
			}
			if (e.type === "lassoCavalry" && (p.lassoTargetSoldierId || p.lassoPursuitSoldierId)) {
				p.path = [], p.stuckTime = 0;
				continue;
			}
			let m = ut(e, f), h = F(p, m), g = F(p, d), _ = s.length > 3 && g > 230, y = !z(e.type) && e.type !== "lassoCavalry" ? this.soldiers.filter((t) => t.alive && !t.routed && t.team !== e.team && !!this.activeLassoSourceFor(t)).map((e) => ({
				soldier: e,
				regiment: this.regiments.find((t) => t.id === e.regimentId),
				distance: F(p, e)
			})).filter((e) => e.regiment && e.distance <= i.reach + v[e.regiment.type].collisionRadius + 24).sort((e, t) => e.distance - t.distance)[0] : void 0, b = y?.soldier ?? u.get(p.id) ?? this.nearestSoldier(p, o), x = y?.regiment ?? t, S = b ? F(p, b) : Infinity, C = z(e.type) && (e.mode === "弓兵近战" || p.ammo <= 0), w = l && !(C && e.type !== "horseArcher"), ee = i.reach + (b && x ? v[x.type].collisionRadius : 0), T = !(e.type === "strategist" && p.isCommander);
			if (r && T && x && b && !_ && S <= ee && e.mode !== "重整" && !w && (!z(e.type) || C || S < 42)) {
				p.facing = I(p, b), p.attackTimer <= 0 && (this.meleeAttack(e, p, x, b), p.attackTimer = a.attackInterval * this.heroAttackIntervalMultiplier(e) * this.random.between(.82, 1.15), p.stamina = Math.max(0, p.stamina - 4.5 * Ce), p.lastAttackAt = this.elapsed), p.path = [], p.stuckTime = Math.max(0, p.stuckTime - n * 3), p.velocityX = 0, p.velocityY = 0;
				continue;
			}
			let te = s.reduce((e, t) => t.id !== p.id && F(p, t) < 118 ? e + 1 : e, 0), E = o.reduce((e, t) => F(p, t) < 132 ? e + 1 : e, 0), D = s.length > 3 && g > 215, ne = te < Math.min(2, s.length - 1) || D, re = !!b && S < 145 && (b.hp / b.maxHp < .3 || b.hp <= a.damage * 1.45), ie = Math.max(0, E - te - 1), ae = (e.mode === "接战" || e.mode === "凿穿" || e.mode === "弓兵近战" || e.mode === "追击" ? 82 : 25) + (re ? 105 : 0) - S * .22 - ie * 52, oe = h * .28 + (ne ? 58 : 0) + ie * 46, se = r && B(e.type) && !e.chargeResolved && (e.mode === "推进" || e.mode === "接战") && (h < 190 || re), O = T && r && !w && !_ && b && S < (B(e.type) ? 260 : 220) && (e.mode === "接战" || e.mode === "凿穿" || e.mode === "弓兵近战" || e.mode === "追击" || se) && (re || se || !D && ae >= oe), k = s.reduce((e, t) => t.id === p.id || e && F(p, e) <= F(p, t) ? e : t, void 0), ce = c && !p.isCommander ? {
				x: c.x + (m.x - e.x) * .72,
				y: c.y + (m.y - e.y) * .72
			} : void 0, le = c && ce ? this.walkableGuardPoint(p, c, ce, i.collisionRadius) : void 0, ue = c ? F(p, c) : 0, de = !!le && (ue > 145 || ue > 105 && !!(b && F(b, c) > 210)), A = le || (D ? {
				x: d.x * .68 + m.x * .32,
				y: d.y * .68 + m.y * .32
			} : ne && k && F(p, k) > 95 ? {
				x: k.x * .58 + m.x * .42,
				y: k.y * .58 + m.y * .42
			} : m), j = O && !de ? b : A, M = Math.max(h, F(p, A)), fe = O ? 1.48 : e.type === "strategist" && p.isCommander && M > 30 ? 4 : _ ? 4.2 : M > 260 ? 3 : M > 170 ? 2.3 : M > 105 ? 1.65 : M > 65 ? 1.25 : 1, pe = this.localWaypointFor(p, j, i.collisionRadius), me = I(p, pe), he = {
				x: p.x + Math.cos(me) * 24,
				y: p.y + Math.sin(me) * 24
			}, ge = Math.min(F(p, pe), a.speed * $e(p) * this.heroMovementMultiplier(e) * this.terrainSpeed(p, e.type, he) * fe * n), _e = {
				x: p.x + Math.cos(me) * ge,
				y: p.y + Math.sin(me) * ge
			}, ve = {
				x: p.x,
				y: p.y
			};
			if (L(this.map, _e, i.collisionRadius)) p.x = _e.x, p.y = _e.y;
			else {
				let e = {
					x: _e.x,
					y: p.y
				}, t = {
					x: p.x,
					y: _e.y
				};
				L(this.map, e, i.collisionRadius) ? p.x = e.x : L(this.map, t, i.collisionRadius) && (p.y = t.y);
			}
			let ye = F(ve, j), be = F(p, j), N = F(ve, p);
			be > i.collisionRadius * 1.8 && (N < .08 || be >= ye - .02) ? p.stuckTime += n : p.stuckTime = Math.max(0, p.stuckTime - n * 2.5);
			let xe = p.stuckTime > .55 && this.nudgeStuckSoldier(p, j, i.collisionRadius), Se = xe ? 0 : F(ve, p) / Math.max(n, .001);
			p.velocityX = xe ? 0 : (p.x - ve.x) / Math.max(n, .001), p.velocityY = xe ? 0 : (p.y - ve.y) / Math.max(n, .001), (!z(e.type) || B(e.type)) && tt(p) && (e.mode === "推进" || e.mode === "移动" || e.mode === "侧翼机动" || B(e.type) && !e.chargeResolved && (e.mode === "接战" || e.mode === "凿穿" || e.ammo > 0 && qe(e))) && Se > 8 ? ((Ye(e.type) || e.type === "horseArcher" && e.ammo > 0) && p.movingTime <= 0 && p.impactReadyUntil <= this.elapsed && (p.chargeHitIds = []), p.movingTime += n, p.impactSpeed = Math.max(p.impactSpeed, Se), p.movingTime >= 3 && (p.impactReadyUntil = this.elapsed + 1.25)) : p.impactReadyUntil <= this.elapsed && (p.movingTime = 0, p.impactSpeed = 0, p.chargeHitIds = []), p.facing = e.facing;
		}
	}
	nearestSoldier(e, t) {
		let n, r = Infinity;
		for (let i of t) {
			let t = (e.x - i.x) ** 2 + (e.y - i.y) ** 2;
			t < r && (n = i, r = t);
		}
		return n;
	}
	registerStrategistRearHit(e, t, n) {
		if (e.orderSource !== "strategist" || e.strategistCommandKind !== "flank" || e.orderedTargetId !== t.id) return;
		let r = this.activeStrategist(e.team);
		r && (r.strategistRearHits += 1, !(e.strategistCommandConfirmedAt >= 0) && (e.strategistCommandConfirmedAt = this.elapsed, e.strategistCommandText = `合击得手 · 背后突击${v[t.type].name}`, r.strategistFlanksCompleted += 1, this.recordBattleEvent({
			kind: "strategyExecution",
			team: e.team,
			sourceRegiment: e,
			targetRegiment: t,
			count: 1,
			x: n.x,
			y: n.y,
			headline: `军令落实：前后夹击${v[t.type].name}`,
			detail: `${v[e.type].name}在正面友军牵制后完成迂回，并从背后命中`,
			prominent: !0
		})));
	}
	registerStrategistFocusFireHit(e, t, n) {
		if (e.orderSource !== "strategist" || e.strategistCommandKind !== "focusFire" || e.orderedTargetId !== t.id) return;
		let r = this.activeRegiments(e.team).filter((e) => z(e.type) && !B(e.type) && e.orderSource === "strategist" && e.strategistCommandKind === "focusFire" && e.orderedTargetId === t.id), i = this.activeRegiments(e.team).filter((e) => z(e.type) && !B(e.type) && this.livingSoldiers(e).length > 0), a = Math.min(2, i.length);
		if (a === 0 || r.length < a) return;
		let o = this.activeStrategist(e.team);
		if (!o) return;
		let s = r.length >= 2, c = Math.min(s ? 14 : 3.5, t.morale);
		if (c <= 0) return;
		t.morale = Math.max(0, t.morale - c), t.strategistSuppressionUntil = this.elapsed + 1.5;
		let l = 1 - this.survivingSoldiers(t).length / Math.max(1, t.soldiers.length);
		if (!t.shattered && t.morale <= 0 && l >= .08 && (t.shattered = !0, t.casualtyRoutTriggered = !0, o.strategistRoutedRegiments += 1), o.strategistFocusFireHits += 1, o.strategistMoralePressure += c, o.strategistFocusFireMoralePressure += c, !r.some((e) => e.strategistCommandConfirmedAt >= 0)) {
			for (let e of r) e.strategistCommandConfirmedAt = this.elapsed;
			this.recordBattleEvent({
				kind: "strategyExecution",
				team: e.team,
				sourceRegiment: e,
				targetRegiment: t,
				count: r.length,
				x: n.x,
				y: n.y,
				headline: s ? `军令落实：集中射击压制${v[t.type].name}` : `军令落实：重点射击${v[t.type].name}`,
				detail: s ? `${r.length} 支远程军团同时命中同一目标，持续削弱其士气` : "弓兵持续命中军师指定的重点目标，逐步施加士气压力",
				prominent: !0
			});
		}
	}
	registerStrategistMeleePressure(e, t) {
		if (e.orderSource !== "strategist" || e.orderedTargetId !== t.id || z(e.type)) return;
		let n = this.activeRegiments(e.team).filter((e) => !z(e.type) && e.orderSource === "strategist" && e.orderedTargetId === t.id && this.regimentDistance(e, t) < 210);
		if (n.length < 2) return;
		let r = `${e.team}:${t.id}`;
		if (this.elapsed < (this.strategistPressureAt[r] ?? 0)) return;
		let i = n.map((e) => I(t, e)), a = i.some((e, t) => i.some((n, r) => r > t && Math.abs(Te(e - n)) > Math.PI * .52)), o = Math.min(a ? 14 : 7, t.morale);
		if (o <= 0) return;
		t.morale = Math.max(0, t.morale - o), t.strategistSuppressionUntil = this.elapsed + 1.5;
		let s = 1 - this.survivingSoldiers(t).length / Math.max(1, t.soldiers.length);
		if (!t.shattered && a && t.morale <= 0 && s >= .1) {
			t.shattered = !0, t.casualtyRoutTriggered = !0;
			let n = this.activeStrategist(e.team);
			n && (n.strategistRoutedRegiments += 1);
		}
		this.strategistPressureAt[r] = this.elapsed + .5;
		let c = this.activeStrategist(e.team);
		c && (c.strategistMoralePressure += o, c.strategistMeleeMoralePressure += o);
	}
	meleeAttack(e, t, n, r) {
		if (e.type === "strategist" && t.isCommander) return;
		t.attackPulse = 1, t.attackAttempts += 1;
		let i = v[e.type], a = v[n.type], o = Ge(e);
		if ((!z(e.type) || B(e.type)) && tt(t) && t.movingTime >= 3 && t.impactReadyUntil >= this.elapsed && t.chargeHitIds.length === 0 && (this.triggerChargeImpact(e, t, n, r), !r.alive)) return;
		let s = I(r, t), c = Math.abs(Te(s - r.facing)), l = c < Math.PI / 3, u = c > Math.PI * 2 / 3, d = e.type === "heroInfantry" && this.heroSkillActive(e), f = (e.type === "heroInfantry" || e.type === "heroArcher") && this.heroSkillActive(e), p = this.supportingWarDrum(e, t), m = d ? 100 : Pe(i.accuracy * e.statMultiplier * et(t) + (t.isCommander ? 12 : 0), a.evasion * n.statMultiplier, u ? 12 : 0), h = d ? 100 : Pe(i.accuracy * e.statMultiplier * et(t) + (t.isCommander ? 12 : 0), a.evasion * n.statMultiplier, (u ? 12 : 0) + (p ? 6 : 0)), g = this.random.next() * 100;
		if (g > h) return;
		let _ = p && g > m ? {
			warDrumId: p.id,
			warDrumAccuracyHit: !0
		} : void 0, y = Me((o.damage + this.warDrumDamageBonus(e, t)) * et(t) * (t.isCommander ? i.commanderDamageMultiplier ?? 1 : 1), a.armor * n.statMultiplier, i.armorPierce * e.statMultiplier * (f ? 1.5 : 1) + this.warDrumArmorPierceBonus(e, t)) * Fe(e.type, n.type, e.brace);
		if (y *= Ne(a.shield, l, "melee"), u && R(e.type) === "greatsword" && (y *= 1.25), y *= this.elevationDamageMultiplier(e, n), this.applyDamage(n, r, y, e, t, void 0, "melee", !1, _), this.registerStrategistMeleePressure(e, n), u && (this.registerStrategistRearHit(e, n, r), this.recordBattleEvent({
			kind: "flank",
			team: e.team,
			sourceRegiment: e,
			targetRegiment: n,
			count: 1,
			damage: y,
			x: r.x,
			y: r.y,
			prominent: !0
		})), Ye(e.type)) {
			let n = this.regiments.filter((t) => t.team !== e.team).flatMap((e) => this.survivingSoldiers(e).map((t) => ({
				regiment: e,
				soldier: t
			}))).filter((e) => e.soldier.id !== r.id && F(r, e.soldier) <= 64).sort((e, t) => F(r, e.soldier) - F(r, t.soldier)).slice(0, 2);
			for (let r of n) this.applyDamage(r.regiment, r.soldier, y * .3, e, t, I(t, r.soldier), "melee");
		}
	}
	triggerChargeImpact(e, t, n, r) {
		if (e.type === "strategist" && t.isCommander) return !1;
		let i = Ye(e.type), a = Je(e);
		if (t.chargeHitIds.includes(r.id) || !i && t.chargeHitIds.length > 0 || i && t.chargeHitIds.length >= 4) return !1;
		let o = v[e.type], s = t.chargeHitIds.length === 0;
		t.chargeHitIds.push(r.id);
		let c = Re({
			x: t.velocityX,
			y: t.velocityY
		}, {
			x: r.velocityX,
			y: r.velocityY
		}), l = Ie(o.mass * (t.isCommander ? 1.2 : 1), c) * ve(e.type, e.formation);
		return s && (t.stamina = Math.max(0, t.stamina - (Ke(e.type) ? 25 : 18) * Ce)), !a && !i && (t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0), this.applyChargeImpact(e, t, n, r, l, c), i && t.chargeHitIds.length >= 4 && (t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0), !0;
	}
	applyChargeImpact(e, t, n, r, i, a) {
		let o = v[e.type], s = v[n.type], c = I(t, r), l = Math.abs(Te(I(r, t) - r.facing)), u = l > Math.PI * 2 / 3, d = R(n.type) === "spearShield" && n.brace && Xe(e.type) && l < Math.PI / 3, f = i * (d ? .35 : 1);
		e.chargeImpacts += 1;
		let p = Ue(e.type, a) * e.statMultiplier * (d ? .35 : 1);
		p = Me(p, s.armor * n.statMultiplier, o.armorPierce * .5), p *= this.elevationDamageMultiplier(e, n), this.applyDamage(n, r, p, e, t, c, "charge"), l > Math.PI * 2 / 3 && (this.registerStrategistRearHit(e, n, r), this.recordBattleEvent({
			kind: "flank",
			team: e.team,
			sourceRegiment: e,
			targetRegiment: n,
			count: 1,
			damage: p,
			x: r.x,
			y: r.y,
			prominent: !0
		})), d && (this.applyDamage(e, t, 24 * n.statMultiplier, n, r, c + Math.PI, "brace"), this.recordBattleEvent({
			kind: "brace",
			team: n.team,
			sourceRegiment: n,
			targetRegiment: e,
			count: 1,
			damage: 24 * n.statMultiplier,
			x: t.x,
			y: t.y,
			prominent: !0
		}));
		let m = s.collisionRadius * 2 + 10, h = this.survivingSoldiers(n).filter((e) => e.id !== r.id && e.knockedUntil <= this.elapsed && F(e, r) <= m).length, g = Le(n.type, Qe(r), d, h, n.formation) * n.statMultiplier, _ = r.alive && f >= g;
		if (_) {
			e.knockdowns += 1;
			let t = P(1.05 + (f / Math.max(1, g) - 1) * .75, 1.05, 2.8), n = P((f - g) * 2.4, 45, 180);
			r.knockedUntil = this.elapsed + t, r.knockdownStarted = this.elapsed, r.knockbackX = Math.cos(c) * n, r.knockbackY = Math.sin(c) * n, r.movingTime = 0, r.impactReadyUntil = 0, r.impactSpeed = 0, r.chargeHitIds = [];
		}
		if (this.recordBattleEvent({
			kind: _ ? "charge" : "chargeHit",
			team: e.team,
			sourceRegiment: e,
			targetRegiment: n,
			count: 1,
			damage: p,
			x: r.x,
			y: r.y,
			prominent: !0
		}), Je(e) && this.registerCavalryChargeImpact(e, t, r, f, g, _, d, c), this.elapsed - n.lastChargeShockAt > .65) {
			let t = f * .018 + (Ye(e.type) ? 9.5 : Ke(e.type) ? 4 : 1.5) + (u ? 14 : 0) + (_ ? 2 : 0);
			n.morale = Math.max(0, n.morale - t), n.lastChargeShockAt = this.elapsed;
		}
		this.impacts.push({
			id: at++,
			x: r.x,
			y: r.y,
			angle: c,
			force: f,
			stability: g,
			ttl: _ ? .62 : .42,
			maxTtl: _ ? .62 : .42,
			knockdown: _
		});
	}
	registerCavalryChargeImpact(e, t, n, r, i, a, o, s) {
		if (e.chargeParticipantIds.includes(t.id) || e.chargeParticipantIds.push(t.id), !o && r >= i && (a || !n.alive)) {
			let t = v[e.type].collisionRadius, r = [
				0,
				.28,
				-.28
			].map((e) => ({
				x: P(n.x + Math.cos(s + e) * 210, t + 4, f - t - 4),
				y: P(n.y + Math.sin(s + e) * 210, t + 4, p - t - 4)
			})).find((e) => L(this.map, e, t));
			r && (e.breakthroughX = r.x, e.breakthroughY = r.y);
		}
		this.resolveCavalryChargeIfReady(e);
	}
	resolveCavalryChargeIfReady(e) {
		let t = this.livingSoldiers(e).length, n = Math.max(1, Math.ceil(t * .75));
		e.chargeResolved || e.chargeParticipantIds.length < n || (e.chargeResolved = !0, e.chargeCycles += 1, e.lastChargeImpact = this.elapsed, e.chargeDistance = 0, e.breakthroughX !== void 0 && e.breakthroughY !== void 0 ? (e.breakthroughUntil = this.elapsed + 2.4, e.retreatTimer = 0) : (e.breakthroughUntil = 0, e.retreatTimer = Math.max(e.retreatTimer, 1.35)));
	}
	applyDamage(e, t, n, r, i, a, o = "melee", s = !1, c) {
		if (!t.alive) return;
		if (t.isCommander && Ze(e.type) && !s) {
			let s = e.soldiers.filter((e) => e.alive && !e.routed && !e.isCommander).sort((e, n) => F(t, e) - F(t, n))[0];
			s && (this.applyDamage(e, s, n * .7, r, i, a, o, !0, c), n *= .3);
		}
		let l = t.routed;
		r && (n *= this.elevationDefenseMultiplier(r, e));
		let u = Math.max(0, Math.min(t.hp, n));
		if (u <= 0) return;
		r && (r.damageDealt += u, r.damageByTarget[e.id] = (r.damageByTarget[e.id] ?? 0) + u), t.hitPulse = 1, t.hitAngle = a ?? (i ? I(i, t) : t.facing);
		let d = this.supportingWarDrum(e, t), f = d ? h : 1;
		t.hp -= u, e.lastDamageAt = this.elapsed;
		let p = o === "melee" && !z(e.type) && (e.mode === "接战" || e.mode === "枪阵"), m = u * .012 * (p ? .45 : 1);
		if (!Ze(e.type)) {
			let t = e.morale, n = Math.max(0, t - m);
			e.morale = Math.max(0, t - m * f), d && (d.warDrumMoralePreserved += Math.max(0, e.morale - n));
		}
		l && r && r.morale > 0 && (r.morale = Math.min(r.maxMorale, r.morale + .45));
		let g = t.hp <= 0;
		this.recordWarDrumAccuracyDamage(c, u, g);
		let _ = o === "charge" || o === "brace" ? 1.2 : 1, y = [...this.damageEffects].reverse().find((t) => t.kind === o && t.sourceRegimentId === r?.id && t.targetRegimentId === e.id && t.maxTtl - t.ttl <= .38);
		if (y ? (y.damage += u, y.hits += 1, y.kills += +!!g, y.x = (y.x * (y.hits - 1) + t.x) / y.hits, y.y = (y.y * (y.hits - 1) + t.y) / y.hits, y.ttl = Math.max(y.ttl, _ * .72)) : this.damageEffects.push({
			id: ot++,
			x: t.x,
			y: t.y,
			damage: u,
			kind: o,
			sourceTeam: r?.team,
			sourceType: r?.type,
			sourceRegimentId: r?.id,
			targetRegimentId: e.id,
			hits: 1,
			kills: +!!g,
			ttl: _,
			maxTtl: _
		}), !g) return;
		t.alive = !1, t.routed = !1, t.deathTime = this.elapsed, t.knockedUntil = 0, t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [], t.knockbackX = 0, t.knockbackY = 0, t.velocityX = 0, t.velocityY = 0, t.path = [], t.stuckTime = 0, e.casualties += 1, this.tryActivateCasualtyFrenzy(e);
		let b = 3.2 + e.maxMorale / Math.max(1, e.soldiers.length) * .55;
		if (!Ze(e.type)) {
			let t = e.morale, n = b * (p ? .8 : 1), r = Math.max(0, t - n);
			e.morale = Math.max(0, t - n * f), d && (d.warDrumMoralePreserved += Math.max(0, e.morale - r));
		}
		if (r && (r.kills += 1, r.killsByTarget[e.id] = (r.killsByTarget[e.id] ?? 0) + 1, e.lossesBySource[r.id] = (e.lossesBySource[r.id] ?? 0) + 1, r.morale > 0 && (r.morale = Math.min(r.maxMorale, r.morale + .9)), r.orderSource === "strategist" && r.strategistCommandKind === "pursuit" && r.orderedTargetId === e.id)) {
			let n = this.activeStrategist(r.team);
			n && (n.strategistPursuitKills += 1, r.strategistCommandConfirmedAt < 0 && (r.strategistCommandConfirmedAt = this.elapsed, this.recordBattleEvent({
				kind: "strategyExecution",
				team: r.team,
				sourceRegiment: r,
				targetRegiment: e,
				count: 1,
				x: t.x,
				y: t.y,
				headline: `军令落实：追歼${v[e.type].name}`,
				detail: `${v[r.type].name}封锁退路，开始消灭溃逃士兵`,
				prominent: !0
			})));
		}
		i && (i.kills += 1);
	}
	ballistaPierceTarget(e, t) {
		let n = I(e, t), r = F(e, t), i = e.team === "player" ? "enemy" : "player";
		return this.soldiers.filter((e) => e.alive && e.team === i).map((t) => {
			let r = t.x - e.x, i = t.y - e.y;
			return {
				candidate: t,
				forward: r * Math.cos(n) + i * Math.sin(n),
				lateral: Math.abs(-r * Math.sin(n) + i * Math.cos(n))
			};
		}).filter(({ candidate: e, forward: n, lateral: i }) => e.id !== t.id && n > r + 8 && n <= r + 130 && i <= 20).sort((e, t) => e.forward - t.forward)[0]?.candidate;
	}
	fireVolley(e, t, n = 0, r = 1, i = 8, a = !0) {
		let o = this.livingSoldiers(e).filter((e) => e.ammo > 0), s = this.visibleTargetSoldiers(e, t).map((e) => ({
			soldier: e,
			distance: o.reduce((t, n) => Math.min(t, F(n, e)), Infinity)
		})), c = s.reduce((e, t) => Math.min(e, t.distance), Infinity), l = s.filter((e) => e.distance <= c + 82).map((e) => e.soldier);
		if (!o.length || !l.length) return 0;
		let u = a ? o.length : Math.min(i, Math.max(3, Math.ceil(o.length / 3))), d = v[e.type], f = this.elevationModifier(e, t), p = [...o], h = 0;
		for (let i = 0; i < u && p.length; i += 1) {
			let i = Math.floor(this.random.next() * p.length), [a] = p.splice(i, 1), o = [...l].sort((e, t) => F(a, e) - F(a, t)).slice(0, Math.min(3, l.length)), s = o[Math.floor(this.random.next() * o.length)];
			a.attackPulse = 1, a.attackAttempts += 1, a.shotsFired += 1, --a.ammo, a.stamina = Math.max(0, a.stamina - 1.8 * Ce), a.lastAttackAt = this.elapsed, e.ammo = Math.max(0, e.ammo - 1), h += 1;
			let c = I(a, s), u = d.projectileSpeed ?? 285, g = F(a, s) / u, _ = e.type === "skirmisher" && Xe(t.type) ? m : 1, y = this.supportingWarDrum(e, a), b = d.accuracy * e.statMultiplier * et(a) + (a.isCommander ? 12 : 0), x = v[t.type].evasion * t.statMultiplier, S = f + n + _e(t.formation), C = Pe(b, x, S), w = Pe(b, x, S + (y ? 6 : 0)), ee = this.random.next() * 100, T = ee <= w, te = e.type === "ballista" && T ? this.ballistaPierceTarget(a, s) : void 0;
			this.projectiles.push({
				id: it++,
				team: e.team,
				sourceRegimentId: e.id,
				targetSoldierId: s.id,
				x: a.x,
				y: a.y,
				vx: Math.cos(c) * u,
				vy: Math.sin(c) * u,
				ttl: g,
				damage: (We(e.item, "damage", d.rangedDamage ?? 23) * e.statMultiplier + this.warDrumDamageBonus(e, a)) * et(a) * (a.isCommander ? d.commanderDamageMultiplier ?? 1 : 1) * r * _ * this.elevationDamageMultiplier(e, t),
				armorPierce: d.armorPierce * e.statMultiplier * (e.type === "heroArcher" && this.heroSkillActive(e) ? 1.5 : 1) + this.warDrumArmorPierceBonus(e, a),
				impactForce: e.type === "skirmisher" ? 110 : e.type === "ballista" ? 230 : 0,
				hit: T,
				pierceTargetSoldierId: te?.id,
				warDrumId: y?.id,
				warDrumAccuracyHit: !!y && ee > C && ee <= w,
				kind: e.type === "skirmisher" ? "javelin" : e.type === "ballista" ? "bolt" : "arrow"
			});
		}
		return h;
	}
	updateProjectiles(e) {
		for (let t = this.projectiles.length - 1; t >= 0; --t) {
			let n = this.projectiles[t];
			if (n.x += n.vx * e, n.y += n.vy * e, n.ttl -= e, n.ttl > 0) continue;
			let r = this.soldiers.find((e) => e.id === n.targetSoldierId);
			if (r && r.alive && n.hit) {
				let e = this.regiments.find((e) => e.id === r.regimentId), t = this.regiments.find((e) => e.id === n.sourceRegimentId);
				if (e) {
					let i = v[e.type], a = Math.atan2(n.vy, n.vx), o = (n.kind === "javelin" || n.kind === "bolt") && B(e.type) && !e.chargeResolved && (e.mode === "推进" || e.mode === "接战" || e.mode === "凿穿" || e.mode === "移动") && this.livingSoldiers(e).some((e) => e.movingTime >= 3 && e.impactReadyUntil >= this.elapsed), s = Math.abs(Te(a + Math.PI - r.facing)) < Math.PI / 3, c = Math.abs(Te(a + Math.PI - r.facing)) > Math.PI * 2 / 3, l = Me(n.damage, i.armor * e.statMultiplier, n.armorPierce);
					if (l *= Ne(i.shield, s, "ranged"), this.applyDamage(e, r, l, t, void 0, a, "ranged", !1, n.warDrumAccuracyHit && n.warDrumId ? {
						warDrumId: n.warDrumId,
						warDrumAccuracyHit: !0
					} : void 0), t && this.registerStrategistFocusFireHit(t, e, r), t && c && this.recordBattleEvent({
						kind: "rearShot",
						team: t.team,
						sourceRegiment: t,
						targetRegiment: e,
						count: 1,
						damage: l,
						x: r.x,
						y: r.y,
						prominent: !0
					}), o) {
						e.chargeResolved = !0, e.chargeDistance = 0, e.chargeParticipantIds = [], e.breakthroughUntil = 0, e.breakthroughX = void 0, e.breakthroughY = void 0, e.retreatTimer = Math.max(e.retreatTimer, 1.4), e.mode = "拉开距离", e.speedNow = 0, e.moveOrder = void 0, e.moveOrderArrived = !1, e.path = [];
						for (let t of this.livingSoldiers(e)) t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [], t.velocityX = 0, t.velocityY = 0;
					}
					if ((n.kind === "javelin" || n.kind === "bolt") && r.alive) {
						let o = i.collisionRadius * 2 + 10, s = this.survivingSoldiers(e).filter((e) => e.id !== r.id && e.knockedUntil <= this.elapsed && F(e, r) <= o).length, c = Le(e.type, Qe(r), e.type === "spearShield" && e.brace, s, e.formation) * e.statMultiplier, l = n.impactForce >= c;
						if (l) {
							t && (t.knockdowns += 1);
							let e = n.impactForce / Math.max(1, c);
							r.knockedUntil = this.elapsed + P(.8 + (e - 1) * .55, .8, 1.65), r.knockdownStarted = this.elapsed;
							let i = P((n.impactForce - c) * 1.35, 32, 105);
							r.knockbackX = Math.cos(a) * i, r.knockbackY = Math.sin(a) * i, r.movingTime = 0, r.impactReadyUntil = 0, r.impactSpeed = 0, r.chargeHitIds = [];
						}
						this.impacts.push({
							id: at++,
							x: r.x,
							y: r.y,
							angle: a,
							force: n.impactForce,
							stability: c,
							ttl: l ? .52 : .34,
							maxTtl: l ? .52 : .34,
							knockdown: l
						});
					}
					if (n.kind === "bolt" && n.pierceTargetSoldierId) {
						let e = this.soldiers.find((e) => e.id === n.pierceTargetSoldierId), r = e ? this.regiments.find((t) => t.id === e.regimentId) : void 0;
						if (e && e.alive && r) {
							let i = v[r.type], o = Math.abs(Te(a + Math.PI - e.facing)) < Math.PI / 3, s = Me(n.damage * .72, i.armor * r.statMultiplier, n.armorPierce);
							if (s *= Ne(i.shield, o, "ranged"), this.applyDamage(r, e, s, t, void 0, a, "ranged"), e.alive) {
								let o = i.collisionRadius * 2 + 10, s = this.survivingSoldiers(r).filter((t) => t.id !== e.id && t.knockedUntil <= this.elapsed && F(t, e) <= o).length, c = Le(r.type, Qe(e), r.type === "spearShield" && r.brace, s, r.formation) * r.statMultiplier;
								n.impactForce * .78 >= c && (t && (t.knockdowns += 1), e.knockedUntil = this.elapsed + .9, e.knockdownStarted = this.elapsed, e.knockbackX = Math.cos(a) * 105, e.knockbackY = Math.sin(a) * 105, e.movingTime = 0, e.impactReadyUntil = 0, e.impactSpeed = 0, e.chargeHitIds = []), B(r.type) && !r.chargeResolved && (r.chargeResolved = !0, r.chargeDistance = 0, r.chargeParticipantIds = [], r.breakthroughUntil = 0, r.retreatTimer = Math.max(r.retreatTimer, 1.4), r.mode = "拉开距离");
							}
						}
					}
				}
			}
			this.projectiles.splice(t, 1);
		}
	}
	updateMorale(e) {
		for (let t of this.regiments) {
			let n = this.survivingSoldiers(t).length, r = t.soldiers.length;
			if (!n || t.morale <= 0) continue;
			if (Ze(t.type)) {
				t.morale = t.maxMorale, t.casualtyRoutTriggered = !1, t.shattered = !1;
				continue;
			}
			let i = 1 - n / r;
			if (n / r <= .1) {
				t.shattered = !0, t.morale = 0;
				continue;
			}
			if (i >= .75 && !t.casualtyRoutTriggered) {
				t.casualtyRoutTriggered = !0, t.morale = 0;
				continue;
			}
			let a = this.activeRegiments(t.team === "player" ? "enemy" : "player").filter((e) => F(t, e) < 125), o = a.filter((e) => e.targetId === t.id && (e.mode === "接战" || e.mode === "追击")).map((e) => I(t, e)), s = this.warDrumMoraleLossMultiplier(t), c = o.some((e) => Math.abs(Te(e - t.facing)) > Math.PI * .58);
			o.some((e, t) => o.some((n, r) => r > t && Math.abs(Te(e - n)) > Math.PI * .58)) ? t.morale -= e * 2.4 * s : c && (t.morale -= e * 1.1 * s), i > .6 && (t.morale -= e * i * .8 * s), !a.length && t.speedNow < 8 && this.elapsed - t.lastDamageAt > 4 && (t.morale = Math.min(t.maxMorale, t.morale + e * 2)), t.rallyProtectionUntil > this.elapsed && (t.morale = Math.max(t.morale, t.maxMorale * .22)), t.morale = Math.max(t.morale, this.preRoutMoraleFloor(t, n)), t.morale = Math.max(0, t.morale);
		}
	}
	resolveElephantTrampleContacts() {
		let e = new Map(this.regiments.map((e) => [e.id, e])), t = this.soldiers.filter((t) => {
			let n = e.get(t.regimentId);
			return !!(n && Ye(n.type) && t.alive && !t.routed && t.knockedUntil <= this.elapsed && Math.hypot(t.velocityX, t.velocityY) > 8);
		}), n = this.soldiers.filter((e) => e.alive && !e.routed), r = /* @__PURE__ */ new Set();
		for (let i of t) {
			let t = e.get(i.regimentId), a = v[t.type];
			for (let o of n) {
				if (o.team === i.team) continue;
				let n = e.get(o.regimentId);
				if (!n) continue;
				let s = (a.collisionRadius + v[n.type].collisionRadius) * 1.05;
				if (ze({
					x: i.previousX,
					y: i.previousY
				}, i, {
					x: o.previousX,
					y: o.previousY
				}, o) > s) continue;
				let c = `${i.id}:${o.id}`;
				if (r.add(c), this.elephantTrampleContacts.has(c)) continue;
				let l = Me(48 * t.statMultiplier * et(i), v[n.type].armor * n.statMultiplier, a.armorPierce * t.statMultiplier * .35) * this.elevationDamageMultiplier(t, n);
				i.attackPulse = 1, i.attackAttempts += 1, i.lastAttackAt = this.elapsed, this.applyDamage(n, o, l, t, i, I(i, o), "charge");
			}
		}
		this.elephantTrampleContacts = r;
	}
	resolveChargeContacts() {
		let e = new Map(this.regiments.map((e) => [e.id, e])), t = this.soldiers.filter((t) => {
			let n = e.get(t.regimentId);
			return !!(n && (B(n.type) || Ye(n.type)) && !(n.type === "horseArcher" && n.ammo <= 0 && qe(n)) && !n.chargeResolved && t.alive && !t.routed && t.knockedUntil <= this.elapsed && tt(t) && t.movingTime >= 3 && t.impactReadyUntil >= this.elapsed && t.chargeHitIds.length < (Ye(n.type) ? 4 : 1));
		}), n = this.soldiers.filter((e) => e.alive && !e.routed), r = [];
		for (let i of t) {
			let t = e.get(i.regimentId), a = v[t.type].collisionRadius;
			for (let o of n) {
				if (o.team === i.team) continue;
				let n = e.get(o.regimentId);
				if (!n) continue;
				let s = (a + v[n.type].collisionRadius) * 1.05;
				ze({
					x: i.previousX,
					y: i.previousY
				}, i, {
					x: o.previousX,
					y: o.previousY
				}, o) > s || r.push({
					attackerRegiment: t,
					attacker: i,
					defenderRegiment: n,
					defender: o
				});
			}
		}
		for (let e of r) e.defender.alive && (e.attacker.attackPulse = 1, e.attacker.attackAttempts += 1, e.attacker.lastAttackAt = this.elapsed, this.triggerChargeImpact(e.attackerRegiment, e.attacker, e.defenderRegiment, e.defender));
	}
	resolveSoldierCollisions() {
		let e = this.soldiers.filter((e) => e.alive && !e.routed && e.knockedUntil <= this.elapsed), t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = `${Math.floor(n.x / 40)},${Math.floor(n.y / 40)}`, r = t.get(e);
			r ? r.push(n) : t.set(e, [n]);
		}
		for (let n of e) {
			let e = Math.floor(n.x / 40), r = Math.floor(n.y / 40), i = v[this.regiments.find((e) => e.id === n.regimentId).type].collisionRadius;
			for (let a = -1; a <= 1; a += 1) for (let o = -1; o <= 1; o += 1) {
				let s = t.get(`${e + a},${r + o}`) ?? [];
				for (let e of s) {
					if (e.id <= n.id) continue;
					let t = v[this.regiments.find((t) => t.id === e.regimentId).type].collisionRadius, r = e.x - n.x, a = e.y - n.y, o = Math.hypot(r, a);
					if (o < .01) {
						let t = (n.id * 37 + e.id * 17) % 360 * (Math.PI / 180);
						r = Math.cos(t), a = Math.sin(t), o = 1;
					}
					let s = n.regimentId === e.regimentId, c = n.team === e.team, l = (i + t) * (s ? .76 : c ? .86 : 1);
					if (o >= l) continue;
					let u = (l - o) * .5, d = r / o, f = a / o, p = {
						x: n.x - d * u,
						y: n.y - f * u
					}, m = {
						x: e.x + d * u,
						y: e.y + f * u
					};
					L(this.map, p, i) && (n.x = p.x, n.y = p.y), L(this.map, m, t) && (e.x = m.x, e.y = m.y);
				}
			}
		}
	}
	recenterFormation(e, t) {
		if (e.type === "strategist") return;
		let n = this.survivingSoldiers(e);
		if (n.length < 2 || e.withdrawn) return;
		let r = n.reduce((e, t) => ({
			x: e.x + t.x / n.length,
			y: e.y + t.y / n.length
		}), {
			x: 0,
			y: 0
		}), i = n.reduce((t, r, i) => {
			let a = ut(e, i);
			return {
				x: t.x + a.x / n.length,
				y: t.y + a.y / n.length
			};
		}, {
			x: 0,
			y: 0
		}), a = r.x - i.x, o = r.y - i.y, s = Math.hypot(a, o), c = B(e.type) ? 165 : 125;
		if (s <= c) return;
		let l = Math.min(s - c, Ge(e).speed * t * 1.35), u = {
			x: e.x + a / s * l,
			y: e.y + o / s * l
		}, d = v[e.type].collisionRadius;
		if (L(this.map, u, d)) {
			e.x = u.x, e.y = u.y, e.path = [];
			return;
		}
		let f = {
			x: u.x,
			y: e.y
		}, p = {
			x: e.x,
			y: u.y
		};
		L(this.map, f, d) ? (e.x = f.x, e.path = []) : L(this.map, p, d) && (e.y = p.y, e.path = []);
	}
	isOnHill(e) {
		return !!(this.map.hill && De(e, this.map.hill));
	}
	highGroundAdvantage(e, t) {
		return He(this.map, e, t);
	}
	elevationDamageMultiplier(e, t) {
		return 1 + this.highGroundAdvantage(e, t) * .12;
	}
	elevationDefenseMultiplier(e, t) {
		return 1 - this.highGroundAdvantage(t, e) * .12;
	}
	elevationModifier(e, t) {
		return Math.round(this.highGroundAdvantage(e, t) * 15);
	}
	effectiveRange(e) {
		let t = v[e.type].range ?? 0;
		return !z(e.type) || !this.map.hill ? t : this.isOnHill(e) ? t * 1.3 : t;
	}
	terrainStatus(e) {
		if (de(this.map, "bridge", e)) return {
			name: "桥面",
			detail: "正常移速 · 狭窄通道会压缩阵型",
			tone: "neutral"
		};
		if (de(this.map, "ford", e)) return {
			name: "浅滩减速",
			detail: B(e.type) ? "骑兵当前移速约 -57%" : "当前移速 -45%",
			tone: "penalty"
		};
		if (de(this.map, "marsh", e)) return {
			name: "浅沼减速",
			detail: B(e.type) ? "骑兵当前移速约 -55%" : "当前移速 -38%",
			tone: "penalty"
		};
		if (this.isOnHill(e)) {
			let t = {
				x: e.x + Math.cos(e.facing) * 24,
				y: e.y + Math.sin(e.facing) * 24
			}, n = Ve(this.map, e, t), r = Math.round(Math.abs(n - 1) * 100), i = n < .98 ? `上坡移速 -${r}%` : n > 1.02 ? `下坡移速 +${r}%` : "沿等高线移动";
			return {
				name: n < .98 ? "正在上坡" : n > 1.02 ? "正在下坡" : "高地",
				detail: z(e.type) ? `${i} · 射程 +30% · 仅对低地目标获得攻防加成` : `${i} · 仅对低地目标获得攻防加成`,
				tone: n < .98 ? "penalty" : "advantage"
			};
		}
		return {
			name: "平地",
			detail: "无地形修正",
			tone: "neutral"
		};
	}
	hasLineOfSight(e, t) {
		let n = [this.closestSoldierPair(e, t).sourceSoldier, ...this.livingSoldiers(e).filter((e, t) => t % 6 == 0)].filter((e) => !!e);
		return [...this.targetableSoldiers(t)].sort((t, n) => F(e, t) - F(e, n)).some((e) => n.some((t) => !this.map.obstacles.some((n) => n.blocksProjectiles && ke(t, e, n))));
	}
	visibleTargetSoldiers(e, t) {
		let n = this.livingSoldiers(e), r = this.targetableSoldiers(t);
		if (!n.length || !r.length) return [];
		let i = Math.max(1, Math.floor(n.length / 4)), a = n.filter((e, t) => t % i === 0);
		return r.filter((e) => a.some((t) => !this.map.obstacles.some((n) => n.blocksProjectiles && ke(t, e, n))));
	}
	checkEnd() {
		let e = this.regiments.some((e) => e.team === "player" && this.survivingSoldiers(e).length), t = this.regiments.some((e) => e.team === "enemy" && this.survivingSoldiers(e).length);
		if (e && t && this.elapsed < 360) return;
		this.ended = !0, this.phase = "ended";
		let n = this.remainingValue("player"), r = this.remainingValue("enemy"), i = e && !t ? "player" : t && !e ? "enemy" : n === r ? "draw" : n > r ? "player" : "enemy";
		this.options.onEnd?.({
			winner: i,
			playerRemaining: n,
			enemyRemaining: r,
			duration: this.elapsed,
			playerKills: this.regiments.filter((e) => e.team === "player").reduce((e, t) => e + t.kills, 0),
			enemyKills: this.regiments.filter((e) => e.team === "enemy").reduce((e, t) => e + t.kills, 0),
			events: this.battleEvents.map((e) => ({ ...e })),
			regiments: this.regiments.map((e) => {
				let t = e.soldiers.filter((e) => e.alive).length, n = Object.entries(e.damageByTarget).map(([t, n]) => {
					let r = this.regiments.find((e) => e.id === t);
					if (r) return {
						regimentId: t,
						team: r.team,
						type: r.type,
						damage: Math.round(n),
						kills: e.killsByTarget[t] ?? 0
					};
				}).filter((e) => !!e).sort((e, t) => t.damage - e.damage), r = Object.entries(e.lossesBySource).map(([e, t]) => {
					let n = this.regiments.find((t) => t.id === e);
					if (n) return {
						regimentId: e,
						team: n.team,
						type: n.type,
						kills: t
					};
				}).filter((e) => !!e).sort((e, t) => t.kills - e.kills);
				return {
					id: e.id,
					team: e.team,
					type: e.type,
					initialSoldiers: e.soldiers.length,
					survivors: t,
					casualties: e.soldiers.length - t,
					damageDealt: Math.round(e.damageDealt),
					kills: e.kills,
					knockdowns: e.knockdowns,
					chargeImpacts: e.chargeImpacts,
					chargeCycles: e.chargeCycles,
					attackAttempts: e.soldiers.reduce((e, t) => e + t.attackAttempts, 0),
					shotsFired: e.soldiers.reduce((e, t) => e + t.shotsFired, 0),
					damageTargets: n,
					lossSources: r,
					warDrumEffect: e.type === "warDrum" ? {
						coveredSoldierSeconds: Math.round(e.warDrumCoveredSoldierSeconds * 10) / 10,
						averageCoveredSoldiers: Math.round(e.warDrumCoveredSoldierSeconds / Math.max(.1, this.elapsed) * 10) / 10,
						peakCoveredSoldiers: e.warDrumPeakCoveredSoldiers,
						supportedRegiments: Object.keys(e.warDrumSupportedRegimentIds).length,
						accuracyHits: e.warDrumAccuracyHits,
						accuracyDamage: Math.round(e.warDrumAccuracyDamage),
						accuracyKills: e.warDrumAccuracyKills,
						staminaRestored: Math.round(e.warDrumStaminaRestored * 10) / 10,
						moralePreserved: Math.round(e.warDrumMoralePreserved * 10) / 10,
						rallies: e.skillUses
					} : void 0,
					strategistEffect: e.type === "strategist" ? {
						ordersIssued: e.strategistOrdersIssued,
						formationChanges: e.strategistFormationChanges,
						commandedRegiments: Object.keys(e.strategistCommandedRegimentIds).length,
						commandSeconds: Math.round(e.strategistCommandSeconds * 10) / 10,
						estimatedBenefit: Math.round(e.strategistEstimatedBenefit * 10) / 10,
						estimatedRisk: Math.round(e.strategistEstimatedRisk * 10) / 10,
						rejectedDecisions: e.strategistRejectedDecisions,
						lastRejectedReason: e.strategistLastRejectedReason,
						flankOrders: e.strategistFlanksOrdered,
						flankCompletions: e.strategistFlanksCompleted,
						rearHits: e.strategistRearHits,
						focusFireHits: e.strategistFocusFireHits,
						focusFireMoralePressure: Math.round(e.strategistFocusFireMoralePressure * 10) / 10,
						meleeMoralePressure: Math.round(e.strategistMeleeMoralePressure * 10) / 10,
						moralePressure: Math.round(e.strategistMoralePressure * 10) / 10,
						routedRegiments: e.strategistRoutedRegiments,
						pursuitOrders: e.strategistPursuitOrders,
						pursuitKills: e.strategistPursuitKills
					} : void 0
				};
			})
		});
	}
	remainingValue(e) {
		return Math.round(this.regiments.filter((t) => t.team === e).reduce((e, t) => {
			let n = this.survivingSoldiers(t).length;
			return e + v[t.type].cost * (n / t.soldiers.length);
		}, 0));
	}
	getBattleOverview() {
		let e = (e) => this.regiments.filter((t) => t.team === e).reduce((e, t) => e + v[t.type].cost, 0), t = (e) => Math.round(this.regiments.filter((t) => t.team === e && !t.withdrawn).reduce((e, t) => {
			let n = v[t.type].cost / t.soldiers.length;
			return e + t.soldiers.reduce((e, t) => e + (t.alive ? n * P(t.hp / Math.max(1, t.maxHp), 0, 1) : 0), 0);
		}, 0));
		return {
			player: t("player"),
			enemy: t("enemy"),
			playerInitial: e("player"),
			enemyInitial: e("enemy")
		};
	}
	getSelection() {
		let e = this.regiments.find((e) => e.id === this.selectedId);
		if (!e) return;
		let t = v[e.type], n = this.survivingSoldiers(e), r = this.regiments.find((t) => t.id === e.targetId), i = this.terrainStatus(e), a = {
			x: e.x + Math.cos(e.facing) * 24,
			y: e.y + Math.sin(e.facing) * 24
		}, o = Ge(e).speed * this.terrainSpeed(e, e.type, a) * this.heroMovementMultiplier(e), s = (e) => e.length ? e.reduce((t, n) => ({
			x: t.x + n.velocityX / e.length,
			y: t.y + n.velocityY / e.length
		}), {
			x: 0,
			y: 0
		}) : {
			x: 0,
			y: 0
		}, c = s(n), l = r ? s(this.survivingSoldiers(r)) : {
			x: 0,
			y: 0
		}, u = r ? Re(c, l) : o, d = n.length ? n.reduce((e, t) => e + Qe(t), 0) / n.length : 0, f = d >= .8 ? "精力充沛" : d >= .6 ? "尚有余力" : d >= .4 ? "疲惫" : d >= .2 ? "非常疲惫" : "精疲力尽", p = .72 + d * .28, m = this.warDrumSupportCoverage(e), h = 6 * m, g = this.heroSkillActive(e), _ = e.type === "heroInfantry" && g, y = (e.type === "heroInfantry" || e.type === "heroArcher") && g, b = (We(e.item, "damage", t.meleeDamage) * e.statMultiplier + 2 * m) * p, x = (t.rangedDamage ? We(e.item, "damage", t.rangedDamage) * e.statMultiplier + 2 * m : 0) * p, S = t.armorPierce * e.statMultiplier * (y ? 1.5 : 1) + 2 * m, C = r ? u : u * (.62 + d * .38), w = Math.ceil(n.length / Math.max(1, e.columns)), ee = Math.min(4, Math.max(0, w - 1));
		return {
			regiment: e,
			definition: t,
			alive: n.length,
			max: e.soldiers.length,
			averageHp: n.length ? n.reduce((e, t) => e + t.hp / t.maxHp, 0) / n.length : 0,
			averageStamina: d,
			fatigueName: f,
			effectiveRange: this.effectiveRange(e),
			hitChance: _ ? 100 : Math.round(r ? Pe(t.accuracy * e.statMultiplier * p, v[r.type].evasion * r.statMultiplier, this.elevationModifier(e, r) + (z(e.type) ? _e(r.formation) : 0) - (e.type === "horseArcher" && e.speedNow > 1 ? 6 : 0) + h) : t.accuracy * e.statMultiplier * p + h),
			supportAccuracyBonus: h,
			supportCoverage: m,
			targetName: r ? v[r.type].name : "尚未锁定",
			orderedTarget: !!e.orderedTargetId && e.orderedTargetId === e.targetId,
			orderSource: e.orderSource,
			commanderAlive: n.some((e) => e.isCommander),
			guardCount: n.filter((e) => !e.isCommander).length,
			terrainName: i.name,
			terrainDetail: i.detail,
			terrainTone: i.tone,
			impactReady: n.filter((e) => tt(e) && e.impactReadyUntil > this.elapsed).length,
			impactRelativeSpeed: C,
			impactForce: Ie(t.mass, C) * ve(e.type, e.formation),
			impactDamage: e.type === "strategist" ? 0 : Ue(e.type, C),
			effectiveStability: Le(e.type, d, e.brace, ee, e.formation) * e.statMultiplier,
			rallyProtectionRemaining: Math.max(0, e.rallyProtectionUntil - this.elapsed),
			effectiveMeleeDamage: b,
			effectiveRangedDamage: x,
			effectiveArmorPierce: S,
			skillActiveRemaining: Math.max(0, e.skillActiveUntil - this.elapsed),
			skillCooldownRemaining: Math.max(0, e.skillReadyAt - this.elapsed)
		};
	}
	issueAttackOrder(e, t) {
		if (this.phase !== "battle") return !1;
		let n = this.regiments.find((t) => t.id === e), r = this.regiments.find((e) => e.id === t);
		return !n || !r || n.team !== "player" || r.team === n.team || !this.survivingSoldiers(r).length ? !1 : (n.moveOrder = void 0, n.moveOrderArrived = !1, n.orderedTargetId = r.id, n.targetId = r.id, n.orderSource = "player", this.clearStrategistCommand(n), n.playerOrderCompletedAt = -1, n.pendingStrategistTakeover = !1, n.path = [], !0);
	}
	nearestWalkableOrderPoint(e, t) {
		let n = v[e.type].collisionRadius;
		return this.nearestWalkablePoint(t, n);
	}
	nearestWalkablePoint(e, t) {
		let n = {
			x: P(e.x, t + 4, f - t - 4),
			y: P(e.y, t + 4, p - t - 4)
		};
		if (L(this.map, n, t)) return n;
		for (let r = 24; r <= 240; r += 24) {
			let i = Array.from({ length: 24 }, (e, i) => {
				let a = i / 24 * Math.PI * 2;
				return {
					x: P(n.x + Math.cos(a) * r, t + 4, f - t - 4),
					y: P(n.y + Math.sin(a) * r, t + 4, p - t - 4)
				};
			}).filter((e) => L(this.map, e, t)).sort((t, n) => F(t, e) - F(n, e));
			if (i[0]) return i[0];
		}
	}
	issueMoveOrder(e, t) {
		if (this.phase !== "battle") return !1;
		let n = this.regiments.find((t) => t.id === e);
		if (!n || n.team !== "player" || n.withdrawn || !this.survivingSoldiers(n).length || n.mode === "溃逃" || n.mode === "败退" || n.type === "ballista") return !1;
		let r = this.nearestWalkableOrderPoint(n, t);
		if (!r) return !1;
		n.moveOrder = r, n.moveOrderArrived = !1, n.orderedTargetId = void 0, n.targetId = void 0, n.orderSource = "player", this.clearStrategistCommand(n), n.playerOrderCompletedAt = -1, n.pendingStrategistTakeover = !1, n.chargeResolved = !1, n.chargeParticipantIds = [], n.breakthroughUntil = 0, n.breakthroughX = void 0, n.breakthroughY = void 0, n.retreatTimer = 0, n.path = [], n.pathTargetX = r.x, n.pathTargetY = r.y, n.stuckTime = 0;
		for (let e of this.survivingSoldiers(n)) e.path = [], e.stuckTime = 0, e.pathRetryAt = 0;
		return !0;
	}
	setFormation(e, t) {
		if (this.phase === "ended") return !1;
		let n = this.regiments.find((t) => t.id === e);
		if (!n || this.phase === "battle" && n.team !== "player" || this.phase === "battle" && n.type === "ballista" || !me(n.type, t)) return !1;
		let r = n.formation, i = n.columns;
		if (n.formation = t, n.columns = lt(n.type, n.soldiers.length, t), this.phase === "deployment") {
			let e = n.team === "player" ? this.map.playerDeployment : this.map.enemyDeployment, t = v[n.type].collisionRadius, a = [{
				x: n.x,
				y: n.y
			}, ...Array.from({ length: Math.floor(e.width / 16) + 1 }, (t, n) => e.x + n * 16).flatMap((t) => Array.from({ length: Math.floor(e.height / 16) + 1 }, (n, r) => ({
				x: t,
				y: e.y + r * 16
			})))].sort((e, t) => F(e, n) - F(t, n)).reduce((r, i) => {
				if (r) return r;
				let a = {
					...n,
					...i
				}, o = n.soldiers.map((e, t) => ut(a, t));
				return o.every((n) => Ee(n, e) && L(this.map, n, t)) ? {
					anchor: i,
					slots: o
				} : void 0;
			}, void 0);
			if (!a) return n.formation = r, n.columns = i, !1;
			n.x = a.anchor.x, n.y = a.anchor.y, n.soldiers.forEach((e, t) => {
				let r = a.slots[t];
				e.x = r.x, e.y = r.y, e.facing = n.facing;
			});
		}
		n.path = [];
		for (let e of this.survivingSoldiers(n)) e.path = [], e.stuckTime = 0;
		return n.playerFormationControlUntil = this.elapsed + 5, !0;
	}
	regimentAt(e, t) {
		let n, r = Infinity;
		for (let i of this.regiments) if (!i.withdrawn && !(t && i.team !== t)) for (let t of i.soldiers) {
			if (!t.alive) continue;
			let a = F(e, t);
			a < 28 && a < r && (n = i, r = a);
		}
		return n;
	}
	obstacleAt(e) {
		for (let t = this.map.obstacles.length - 1; t >= 0; --t) {
			let n = this.map.obstacles[t];
			if (Oe(e, n)) return n;
		}
	}
	moveObstacle(e, t) {
		if (this.phase !== "deployment" || !this.options.allowEnemyDeployment) return !1;
		let n = {
			...e,
			x: P(t.x - e.width / 2, 0, f - e.width),
			y: P(t.y - e.height / 2, 0, p - e.height)
		};
		if (this.map.obstacles.some((t) => t !== e && ft(n, t))) return !1;
		for (let e of this.regiments) {
			let t = v[e.type].collisionRadius;
			if (e.soldiers.some((e) => e.alive && Oe(e, n, t))) return !1;
		}
		e.x = n.x, e.y = n.y;
		for (let e of this.regiments) e.path = [];
		return !0;
	}
	formationBounds(e) {
		let t = e.soldiers.filter((e) => e.alive);
		if (!t.length || e.withdrawn) return {
			x: e.x - 16,
			y: e.y - 16,
			width: 32,
			height: 32
		};
		let n = t.map((e) => e.x), r = t.map((e) => e.y);
		return {
			x: Math.min(...n) - 16,
			y: Math.min(...r) - 16,
			width: Math.max(...n) - Math.min(...n) + 32,
			height: Math.max(...r) - Math.min(...r) + 32
		};
	}
	canDeploy(e, t) {
		let n = e.team === "player" ? this.map.playerDeployment : this.map.enemyDeployment;
		if (!Ee(t, n)) return !1;
		let r = t.x - e.x, i = t.y - e.y, a = v[e.type].collisionRadius;
		return !!e.soldiers.every((e) => {
			let t = {
				x: e.x + r,
				y: e.y + i
			};
			return Ee(t, n) && L(this.map, t, a);
		});
	}
	moveFormation(e, t) {
		if (!this.canDeploy(e, t)) return !1;
		let n = t.x - e.x, r = t.y - e.y;
		e.x = t.x, e.y = t.y;
		for (let t of e.soldiers) t.x += n, t.y += r;
		return !0;
	}
	rotateFormation(e, t) {
		e.facing = t, e.desiredFacing = t, e.soldiers.forEach((n, r) => {
			let i = ut(e, r);
			n.x = i.x, n.y = i.y, n.facing = t;
		});
	}
};
//#endregion
//#region app/game/battlefieldInput.ts
function V(e) {
	e.preventDefault(), e.stopPropagation();
}
function _t(e) {
	return e === 1 || e === 2;
}
function vt(e, t, n) {
	return e === "touch" && t !== void 0 && n === t;
}
var yt = class {
	constructor() {
		this.points = /* @__PURE__ */ new Map(), this.consumed = !1;
	}
	geometry() {
		let [e, t] = [...this.points.values()];
		if (!(!e || !t)) return {
			center: {
				x: (e.x + t.x) / 2,
				y: (e.y + t.y) / 2
			},
			distance: Math.max(1, Math.hypot(e.x - t.x, e.y - t.y))
		};
	}
	start(e, t) {
		return this.points.set(e, t), this.points.size >= 2 && (this.consumed = !0, this.previous = this.geometry()), this.consumed;
	}
	move(e, t) {
		if (!this.points.has(e)) return;
		this.points.set(e, t);
		let n = this.geometry(), r = this.previous;
		if (this.previous = n, !(!n || !r)) return {
			from: r.center,
			to: n.center,
			zoomFactor: n.distance / r.distance
		};
	}
	get suppressAction() {
		return this.consumed;
	}
	end(e) {
		let t = this.consumed;
		return this.points.delete(e), this.previous = this.geometry(), this.points.size || (this.consumed = !1), t;
	}
	reset() {
		this.points.clear(), this.previous = void 0, this.consumed = !1;
	}
};
//#endregion
//#region app/game/terrainCanvas.ts
function bt(e, t) {
	if (e.beginPath(), t.type === "rect") {
		e.rect(t.bounds.x, t.bounds.y, t.bounds.width, t.bounds.height);
		return;
	}
	let [n, ...r] = t.points;
	if (n) {
		e.moveTo(n.x, n.y);
		for (let t of r) e.lineTo(t.x, t.y);
		e.closePath();
	}
}
function xt(e, t, n) {
	if (t.terrain?.length) for (let r of t.terrain) {
		let t = M(r.shape), i = r.image ? n[r.image] : void 0;
		e.save(), bt(e, r.shape), e.clip(), i && (e.globalAlpha = r.imageOpacity ?? 1, r.imageMode === "world" ? e.drawImage(i, 0, 0, f, p) : e.drawImage(i, t.x, t.y, t.width, t.height)), e.restore();
	}
}
//#endregion
//#region node_modules/react/cjs/react-jsx-runtime.production.js
var St = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), H = (/* @__PURE__ */ e(((e, t) => {
	t.exports = St();
})))(), Ct = .62, wt = 3.2, Tt = 1.6;
function Et(e) {
	return new Promise((t, n) => {
		let r = new Image(), i = window.setTimeout(() => a(/* @__PURE__ */ Error(`Image load timed out: ${e}`)), 2e4), a = (e) => {
			window.clearTimeout(i), r.onload = null, r.onerror = null, e ? n(e) : t(r);
		};
		r.onload = () => a(), r.onerror = () => a(/* @__PURE__ */ Error(`Image load failed: ${e}`)), r.src = e;
	});
}
function Dt(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function Ot(e, t, n, r, i, a) {
	e.beginPath(), e.roundRect(t, n, r, i, a);
}
var kt = (0, l.forwardRef)(function({ scenarioKey: e, mapKey: t, playerArmy: n, enemyArmy: r, seed: i, allowEnemyDeployment: a, enemyStatMultiplier: o, onSelection: s, onOverview: c, onEvents: d, onEnd: m, onAssetsReady: h }, g) {
	let _ = (0, l.useRef)(null), y = (0, l.useRef)(void 0), b = (0, l.useRef)({
		x: f / 2,
		y: p / 2,
		zoom: 1
	}), x = (0, l.useRef)({}), [S, C] = (0, l.useState)([]), [ee, T] = (0, l.useState)(0), te = (0, l.useRef)(void 0), E = (0, l.useRef)(/* @__PURE__ */ new Set()), D = (0, l.useRef)({
		onSelection: s,
		onOverview: c,
		onEvents: d,
		onEnd: m,
		onAssetsReady: h
	}), ne = (0, l.useRef)({
		mapKey: t,
		playerArmy: n,
		enemyArmy: r,
		seed: i,
		allowEnemyDeployment: a,
		enemyStatMultiplier: o
	});
	return D.current = {
		onSelection: s,
		onOverview: c,
		onEvents: d,
		onEnd: m,
		onAssetsReady: h
	}, ne.current = {
		mapKey: t,
		playerArmy: n,
		enemyArmy: r,
		seed: i,
		allowEnemyDeployment: a,
		enemyStatMultiplier: o
	}, (0, l.useImperativeHandle)(g, () => ({
		startBattle() {
			y.current?.startBattle();
		},
		clearSelection() {
			let e = y.current;
			e && (e.selectedId = void 0, e.selectedObstacleName = void 0, D.current.onSelection(void 0));
		},
		togglePause() {
			let e = y.current;
			return e ? (e.paused = !e.paused, e.paused) : !1;
		},
		setSpeed(e) {
			y.current && (y.current.speed = e);
		},
		zoomBy(e) {
			let t = b.current;
			t.zoom = Math.max(Ct, Math.min(wt, t.zoom * e));
		},
		resetCamera() {
			b.current = {
				x: f / 2,
				y: p / 2,
				zoom: 1
			};
		},
		toggleInspect() {
			let e = y.current;
			return e ? (e.inspect = !e.inspect, e.inspect) : !1;
		},
		setFormation(e) {
			let t = y.current;
			if (!t?.selectedId) return !1;
			let n = t.setFormation(t.selectedId, e);
			return n && D.current.onSelection(t.getSelection()), n;
		},
		getEngine() {
			return y.current;
		}
	}), []), (0, l.useEffect)(() => {
		let e = ne.current, t = new gt({
			mapKey: e.mapKey,
			playerArmy: e.playerArmy,
			enemyArmy: e.enemyArmy,
			seed: e.seed,
			allowEnemyDeployment: e.allowEnemyDeployment,
			enemyStatMultiplier: e.enemyStatMultiplier,
			onEnd: (e) => D.current.onEnd(e)
		});
		y.current = t, b.current = {
			x: f / 2,
			y: p / 2,
			zoom: 1
		}, D.current.onSelection(void 0), D.current.onOverview(t.getBattleOverview()), D.current.onEvents([]);
	}, [e]), (0, l.useEffect)(() => {
		let e = ne.current, t = [...new Set([
			w[e.mapKey].image,
			...[...e.playerArmy, ...e.enemyArmy].flatMap(({ type: e }) => {
				let t = v[e];
				return [t.image, t.guardImage ?? v[t.baseType].image];
			}),
			...w[e.mapKey].obstacles.map((e) => e.image),
			...ae(w[e.mapKey]).flatMap((e) => e.image ? [e.image] : []),
			u("tokens/arrow.png"),
			u("tokens/javelin.png")
		])], n = !1;
		return D.current.onAssetsReady(!1), Promise.allSettled(t.map(async (e) => {
			let t = await Et(e);
			return n || (x.current[e] = t), [e, t];
		})).then((e) => {
			if (n) return;
			let r = t.filter((t, n) => e[n].status === "rejected");
			C(r), D.current.onAssetsReady(r.length === 0);
		}), () => {
			n = !0;
		};
	}, [e, ee]), (0, l.useEffect)(() => {
		let e = _.current;
		if (!e) return;
		let t = e.getContext("2d");
		if (!t) return;
		let n = 0, r = performance.now(), i = 0, a = 1, o = 1, s = 1, c = 0, l = !1, d = new yt(), m = () => {
			let n = e.getBoundingClientRect(), r = Math.min(2, window.devicePixelRatio || 1);
			a = Math.max(1, n.width), o = Math.max(1, n.height);
			let i = Math.round(a * r), c = Math.round(o * r);
			(e.width !== i || e.height !== c) && (e.width = i, e.height = c), t.setTransform(r, 0, 0, r, 0, 0), s = Math.min(a / f, o / p), l ||= (a <= 620 && (b.current.zoom = Math.max(b.current.zoom, Tt)), !0);
		}, h = new ResizeObserver(() => {
			c ||= requestAnimationFrame(() => {
				c = 0, m();
			});
		});
		h.observe(e), m();
		let g = (t, n) => {
			let r = e.getBoundingClientRect(), i = b.current, c = s * i.zoom;
			return {
				x: i.x + (t - r.left - a / 2) / c,
				y: i.y + (n - r.top - o / 2) / c
			};
		}, S = (e) => {
			let t = E.current, n = b.current, r = 440 * e / n.zoom;
			(t.has("w") || t.has("arrowup")) && (n.y -= r), (t.has("s") || t.has("arrowdown")) && (n.y += r), (t.has("a") || t.has("arrowleft")) && (n.x -= r), (t.has("d") || t.has("arrowright")) && (n.x += r), n.x = Math.max(0, Math.min(f, n.x)), n.y = Math.max(0, Math.min(p, n.y));
		}, C = (e, n) => {
			t.save(), t.lineWidth = 3, t.setLineDash([12, 8]);
			for (let e of ae(n)) t.fillStyle = e.kind === "water" ? "rgba(39, 116, 171, .18)" : e.kind === "bridge" ? "rgba(229, 187, 89, .24)" : e.kind === "marsh" ? "rgba(129, 126, 66, .24)" : "rgba(118, 197, 211, .24)", t.strokeStyle = e.kind === "water" ? "rgba(30, 83, 123, .82)" : e.kind === "bridge" ? "#89621d" : e.kind === "marsh" ? "#6f6a36" : "#3e7881", bt(t, e.shape), t.fill(), t.stroke();
			n.hill && (t.beginPath(), t.ellipse(n.hill.x, n.hill.y, n.hill.radiusX, n.hill.radiusY, 0, 0, Math.PI * 2), t.fillStyle = "rgba(186, 142, 43, .11)", t.strokeStyle = "#946f21", t.fill(), t.stroke()), t.restore();
			let r = e.regiments.find((t) => t.id === e.selectedId);
			if (r) {
				let n = e.formationBounds(r);
				t.save(), t.strokeStyle = r.team === "player" ? "#225eaa" : "#a3362a", t.lineWidth = 3, t.setLineDash([9, 7]), t.strokeRect(n.x, n.y, n.width, n.height), t.restore();
			}
		}, w = (e) => {
			t.save(), t.textAlign = "center", t.font = "700 24px \"KaiTi\", \"STKaiti\", serif", e.hill && (t.fillStyle = "rgba(205, 158, 45, .07)", t.strokeStyle = "rgba(133, 93, 27, .42)", t.lineWidth = 2, t.setLineDash([18, 13]), t.beginPath(), t.ellipse(e.hill.x, e.hill.y, e.hill.radiusX, e.hill.radiusY, 0, 0, Math.PI * 2), t.fill(), t.stroke(), t.setLineDash([]), t.fillStyle = "rgba(103, 70, 20, .82)", t.fillText("坡地 · 上坡慢 / 下坡快 · 高打低 ↑", e.hill.x, e.hill.y - e.hill.radiusY + 34));
			for (let n of ae(e).filter((e) => e.kind === "ford" || e.kind === "marsh")) {
				let e = M(n.shape);
				t.fillStyle = n.kind === "marsh" ? "rgba(118, 113, 55, .08)" : "rgba(41, 132, 158, .08)", bt(t, n.shape), t.fill(), t.fillStyle = n.kind === "marsh" ? "rgba(91, 83, 37, .82)" : "rgba(34, 91, 107, .82)", t.fillText(n.kind === "marsh" ? "浅沼 · 移速 ↓" : "浅滩 · 移速 ↓", e.x + e.width / 2, e.y + 38);
			}
			t.restore();
		}, ee = (e, n) => {
			for (let r of n.obstacles) {
				let n = x.current[r.image];
				n && t.drawImage(n, r.sprite.x, r.sprite.y, r.sprite.width, r.sprite.height, r.x, r.y, r.width, r.height);
				let i = e.phase === "deployment" && e.selectedObstacleName === r.name;
				(e.inspect || i) && (t.save(), t.strokeStyle = i ? "#e9a526" : "rgba(126, 50, 34, .88)", t.fillStyle = i ? "#9a6414" : "rgba(126, 50, 34, .78)", t.lineWidth = i ? 5 : 3, t.setLineDash([12, 8]), r.collisionShape === "ellipse" ? (t.beginPath(), t.ellipse(r.x + r.width / 2, r.y + r.height / 2, r.width / 2, r.height / 2, 0, 0, Math.PI * 2), t.stroke()) : t.strokeRect(r.x, r.y, r.width, r.height), t.setLineDash([]), t.font = "700 18px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.fillText(r.name, r.x + r.width / 2, r.y - 9), t.restore());
			}
		}, T = (e) => {
			if (e.phase !== "deployment") return;
			let n = e.map;
			t.save(), t.fillStyle = "rgba(41, 100, 172, .08)", t.strokeStyle = "rgba(41, 100, 172, .65)", t.lineWidth = 3, t.setLineDash([16, 10]), t.fillRect(n.playerDeployment.x, n.playerDeployment.y, n.playerDeployment.width, n.playerDeployment.height), t.strokeRect(n.playerDeployment.x, n.playerDeployment.y, n.playerDeployment.width, n.playerDeployment.height), t.fillStyle = "rgba(176, 53, 42, .07)", t.strokeStyle = "rgba(176, 53, 42, .62)", t.fillRect(n.enemyDeployment.x, n.enemyDeployment.y, n.enemyDeployment.width, n.enemyDeployment.height), t.strokeRect(n.enemyDeployment.x, n.enemyDeployment.y, n.enemyDeployment.width, n.enemyDeployment.height), t.restore();
		}, re = (e) => {
			let n = x.current[u("tokens/arrow.png")], r = x.current[u("tokens/javelin.png")];
			for (let i of e.projectiles) {
				t.save(), t.translate(i.x, i.y), t.rotate(Math.atan2(i.vy, i.vx)), e.inspect && (t.strokeStyle = i.team === "player" ? "rgba(36, 101, 172, .45)" : "rgba(181, 66, 50, .45)", t.lineWidth = 2, t.beginPath(), t.moveTo(-38, 0), t.lineTo(-11, 0), t.stroke());
				let a = i.kind === "javelin" ? r : n;
				if (a) {
					let e = i.kind === "javelin" ? 34 : i.kind === "bolt" ? 48 : 26, n = i.kind === "javelin" ? 8 : i.kind === "bolt" ? 7 : 5;
					t.drawImage(a, -e / 2, -n / 2, e, n);
				} else t.strokeStyle = "#26211d", t.lineWidth = 2, t.beginPath(), t.moveTo(-10, 0), t.lineTo(10, 0), t.stroke();
				t.restore();
			}
		}, ie = (e) => {
			for (let n of e.regiments) if (!(n.type !== "lassoCavalry" || n.withdrawn)) for (let r of n.soldiers) {
				if (!r.alive || r.routed || !r.lassoTargetSoldierId) continue;
				let i = e.soldiers.find((e) => e.id === r.lassoTargetSoldierId && e.alive);
				if (!i || i.lassoedByRegimentId !== n.id || i.lassoedBySoldierId !== r.id || i.lassoedUntil <= e.elapsed) continue;
				let a = (r.x + i.x) / 2, o = (r.y + i.y) / 2 - 12;
				t.save(), t.beginPath(), t.moveTo(r.x, r.y), t.quadraticCurveTo(a, o, i.x, i.y), t.strokeStyle = "rgba(37, 27, 17, .88)", t.lineWidth = 4, t.stroke(), t.strokeStyle = "rgba(196, 142, 70, .96)", t.lineWidth = 2, t.stroke(), t.strokeStyle = n.team === "player" ? "rgba(36, 101, 172, .9)" : "rgba(181, 66, 50, .9)", t.lineWidth = 3, t.setLineDash([6, 4]), t.beginPath(), t.ellipse(i.x, i.y, 25, 17, 0, 0, Math.PI * 2), t.stroke(), t.restore();
			}
		}, oe = (e) => {
			for (let n of e.impacts) {
				let r = Math.max(0, n.ttl / n.maxTtl), i = 12 + Math.min(72, n.force * .28) * (1 - r);
				t.save(), t.translate(n.x, n.y), t.rotate(n.angle), t.strokeStyle = n.knockdown ? `rgba(154, 48, 35, ${r * .9})` : `rgba(73, 55, 35, ${r * .7})`, t.lineWidth = n.knockdown ? 4 : 2.5;
				for (let e of [
					-.42,
					-.18,
					.18,
					.42
				]) t.save(), t.rotate(e), t.beginPath(), t.moveTo(-i * .2, 0), t.lineTo(i, 0), t.stroke(), t.restore();
				e.inspect && (t.rotate(-n.angle), t.fillStyle = `rgba(87, 55, 31, ${r})`, t.font = "800 18px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.fillText(`冲击 ${Math.round(n.force)} / 稳定 ${Math.round(n.stability)}`, 0, -22)), t.restore();
			}
		}, se = (e) => {
			let n = a <= 900, r = 1 / Math.max(.01, s * b.current.zoom), i = e.damageEffects.filter((e) => e.kills > 0 || e.damage >= 10).slice(n ? -3 : -6);
			for (let e of i) {
				let i = Math.max(0, e.ttl / e.maxTtl), a = 1 - i, o = e.kind === "charge" || e.kind === "brace", s = n ? o ? 17 : 14 : o ? 28 : 22, c = e.x + (e.id % 3 - 1) * 12 * r, l = e.y - (38 + a * 54) * r, u = `${e.kind === "ranged" ? "➶ " : e.kind === "charge" ? "»» " : e.kind === "melee" ? "⚔ " : ""}−${Math.max(1, Math.round(e.damage))}${e.kills ? ` · 击杀×${e.kills}` : ""}`;
				t.save(), t.globalAlpha = Math.min(1, i * 1.8), t.font = `900 ${(s + (e.kills ? 3 : 0)) * r}px "KaiTi", "STKaiti", serif`, t.textAlign = "center", t.textBaseline = "middle", t.lineJoin = "round", t.lineWidth = (n ? 3 : o ? 8 : 6) * r, t.strokeStyle = "rgba(255, 248, 218, .98)", t.strokeText(u, c, l), t.fillStyle = e.sourceTeam === "player" ? "#1763b0" : "#b73529", t.fillText(u, c, l), t.restore();
			}
		}, O = (e) => {
			let n = a <= 900, r = n && a > o, i = e.notices.slice(n ? -1 : -2);
			for (let e = 0; e < i.length; e += 1) {
				let o = i[e], s = Math.max(0, o.ttl / o.maxTtl), c = Math.max(1, Math.min(n ? 340 : 520, r ? a * .46 : a - 28)), l = n ? 32 : 50, u = r ? 12 : (a - c) / 2, d = n && !r ? 64 : 18 + e * 54;
				t.save(), t.globalAlpha = Math.min(1, s * 2.2), t.fillStyle = "rgba(255, 244, 194, .94)", t.strokeStyle = o.team === "player" ? "#286aa4" : "#a64232", t.lineWidth = 3, Ot(t, u, d, c, l, 8), t.fill(), t.stroke(), t.fillStyle = "#604316", t.font = `900 ${n ? 14 : 22}px "KaiTi", "STKaiti", serif`, t.textAlign = "center", t.textBaseline = "middle", t.fillText(o.text, u + c / 2, d + l / 2, c - 16), t.restore();
			}
		}, k = (e) => {
			for (let n of e.regiments) {
				if (n.withdrawn || !n.soldiers.filter((e) => e.alive).length) continue;
				let r = n.morale / n.maxMorale, i = v[n.type].heroSkill, a = "", o = "#8b5f24";
				if (i && n.skillActiveUntil > e.elapsed ? (a = `${i.name}！${Math.ceil(n.skillActiveUntil - e.elapsed)} 秒`, o = "#9a5b13") : n.heroFrenzy && n.frenzyNoticeUntil > e.elapsed ? (a = "狂暴", o = "#a52f24") : n.mode === "败退" ? (a = "全军败退！", o = "#76261f") : n.mode === "溃逃" ? (a = n.rallyProgress > 0 ? `溃逃 · 重整 ${Math.round(n.rallyProgress / 4.5 * 100)}%` : "溃逃！", o = "#a22f28") : n.mode === "重整" ? (a = "重整旗鼓", o = "#397245") : n.orderSource === "strategist" && n.strategistCommandKind ? (a = n.strategistCommandKind === "flank" ? n.strategistCommandPhase === "moving" ? "军令 · 侧翼机动" : "军令 · 侧后突击" : n.strategistCommandKind === "intercept" ? "军令 · 截击" : n.strategistCommandKind === "focusFire" ? "军令 · 集火" : "军令 · 协同推进", o = "#6a4b19") : r <= .3 ? (a = "濒临溃败", o = "#a22f28") : r <= .55 && (a = "动摇"), !a) continue;
				let s = e.formationBounds(n), c = n.x, l = s.y - 27;
				t.save(), t.font = "900 20px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "middle", t.lineWidth = 5, t.lineJoin = "round", t.strokeStyle = "rgba(255, 247, 218, .94)", t.strokeText(a, c, l), t.fillStyle = o, t.fillText(a, c, l), t.restore();
			}
		}, ce = (e) => {
			for (let n of e.regiments) {
				if (n.withdrawn) continue;
				let r = n.soldiers.filter((e) => e.alive);
				if (!r.length) continue;
				let i = r.reduce((e, t) => e + t.stamina / t.maxStamina, 0) / r.length, a = e.formationBounds(n), o = n.x - 62 / 2, s = a.y - 14;
				t.save(), t.fillStyle = "rgba(48, 40, 29, .55)", Ot(t, o, s, 62, 6, 3), t.fill(), t.fillStyle = i > .6 ? "#79a94f" : i > .3 ? "#d59a39" : "#b64a36", Ot(t, o, s, 62 * Math.max(0, i), 6, 3), t.fill(), t.strokeStyle = "rgba(255, 246, 214, .82)", t.lineWidth = 1, Ot(t, o, s, 62, 6, 3), t.stroke(), t.restore();
			}
		}, le = (e) => {
			let n = e.getSelection(), r = [...e.soldiers].sort((e, t) => e.y - t.y);
			for (let n of r) {
				let r = e.regiments.find((e) => e.id === n.regimentId);
				if (!r || r.withdrawn) continue;
				let i = v[r.type], a = n.isCommander ? i.image : i.guardImage ?? v[i.baseType].image, o = x.current[a], s = i.baseType === "cavalry" || i.baseType === "horseArcher" || i.baseType === "lassoCavalry", c = i.baseType === "warElephant", l = i.baseType === "ballista", u = n.isCommander ? 1.28 : 1, d = (c ? 64 : l ? 34 : s ? 35 : 22) * u, f = (c ? 72 : l ? 48 : s ? 43 : 36) * u, p = r.id === e.selectedId, m = r.team === "player" ? "#2465ac" : "#b54232", h = n.attackPulse > 0 ? Math.sin((1 - n.attackPulse) * Math.PI) * 9 : 0, g = n.hitPulse > 0 ? Math.sin((1 - n.hitPulse) * Math.PI * 5) * 3.5 : 0;
				if (t.save(), t.translate(n.x + Math.cos(n.facing) * h + Math.cos(n.hitAngle + Math.PI / 2) * g, n.y + Math.sin(n.facing) * h + Math.sin(n.hitAngle + Math.PI / 2) * g), n.hitPulse > 0) {
					t.save(), t.rotate(n.hitAngle), t.strokeStyle = `rgba(177, 49, 38, ${.25 + n.hitPulse * .7})`, t.lineWidth = 2.5;
					for (let e of [
						-.38,
						0,
						.38
					]) t.rotate(e), t.beginPath(), t.moveTo(5, 0), t.lineTo(13 + n.hitPulse * 5, 0), t.stroke(), t.rotate(-e);
					t.restore();
				}
				if (t.rotate(n.facing + Math.PI / 2), !n.alive) {
					let r = Math.min(1, (e.elapsed - n.deathTime) / .42), i = d + (f - d) * r, a = f + (11 - f) * r;
					t.rotate(Math.PI / 2 * r), t.globalAlpha = .86 - r * .44, o && t.drawImage(o, -i / 2, -a / 2, i, a), t.restore();
					continue;
				}
				if (n.knockedUntil > e.elapsed) {
					let r = e.elapsed - n.knockdownStarted, i = n.knockedUntil - e.elapsed, a = Math.min(1, r / .22);
					i < .38 && (a *= Math.max(0, i / .38));
					let s = d + (f - d) * a, c = f + (10 - f) * a;
					t.rotate(Math.PI / 2 * a), t.globalAlpha = .9, o && t.drawImage(o, -s / 2, -c / 2, s, c), t.restore();
					continue;
				}
				if (t.fillStyle = "rgba(30, 24, 17, .18)", t.beginPath(), t.ellipse(2, f / 2 - 1, d * .48, 4, 0, 0, Math.PI * 2), t.fill(), p && (t.strokeStyle = "#f4bd3e", t.lineWidth = 4, Ot(t, -d / 2 - 3, -f / 2 - 3, d + 6, f + 6, 4), t.stroke()), t.strokeStyle = m, t.lineWidth = 2.5, Ot(t, -d / 2, -f / 2, d, f, 3), t.stroke(), o ? t.drawImage(o, -d / 2, -f / 2, d, f) : (t.fillStyle = "#f3ead1", t.fillRect(-d / 2, -f / 2, d, f)), n.hitPulse > 0 && (t.fillStyle = `rgba(188, 48, 38, ${n.hitPulse * .35})`, Ot(t, -d / 2, -f / 2, d, f, 3), t.fill()), e.hasWarDrumSupport(r, n)) {
					let r = 7 + Math.sin(e.elapsed * 5 + n.id) * .7;
					t.save(), t.rotate(-(n.facing + Math.PI / 2)), t.translate(d / 2 + 6, -f / 2 - 8), t.fillStyle = "rgba(255, 235, 154, .96)", t.strokeStyle = "#79551a", t.lineWidth = 1.5, t.beginPath(), t.arc(0, 0, r, 0, Math.PI * 2), t.fill(), t.stroke(), t.fillStyle = "#674315", t.font = "900 8px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "middle", t.fillText("鼓", 0, .5), t.restore();
				}
				if (n.isCommander && (t.fillStyle = "#f2bd3b", t.strokeStyle = "#6f421b", t.lineWidth = 1.5, t.beginPath(), t.arc(0, -f / 2 - 8, 7, 0, Math.PI * 2), t.fill(), t.stroke(), t.fillStyle = "#5d3518", t.font = "900 8px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "middle", t.fillText("帅", 0, -f / 2 - 8)), n.hp < n.maxHp * .94 || p) {
					let e = Math.max(0, n.hp / n.maxHp);
					t.fillStyle = "rgba(43, 36, 29, .35)", t.fillRect(-d / 2, -f / 2 - 6, d, 3), t.fillStyle = e > .45 ? "#4e9a53" : "#be4839", t.fillRect(-d / 2, -f / 2 - 6, d * e, 3);
				}
				t.restore();
			}
			if (n) {
				let { regiment: r, definition: i } = n;
				if (t.save(), n.terrainName !== "平地") {
					let i = e.formationBounds(r), a = `${n.terrainName} · ${n.terrainDetail}`;
					t.font = "700 19px \"KaiTi\", \"STKaiti\", serif";
					let o = Math.min(500, t.measureText(a).width + 24), s = r.x - o / 2, c = i.y - 42;
					t.fillStyle = n.terrainTone === "penalty" ? "rgba(216, 237, 240, .94)" : "rgba(255, 241, 190, .94)", t.strokeStyle = n.terrainTone === "penalty" ? "#3e7881" : "#946f21", t.lineWidth = 2, t.setLineDash([]), Ot(t, s, c, o, 30, 6), t.fill(), t.stroke(), t.fillStyle = "#3c3024", t.textAlign = "center", t.textBaseline = "middle", t.fillText(a, r.x, c + 15, o - 14);
				}
				let a = r.type === "warDrum" ? 420 : 0, o = a || n.effectiveRange;
				(i.range || a) && (t.strokeStyle = a ? "rgba(151, 105, 25, .82)" : "rgba(37, 83, 128, .68)", t.fillStyle = a ? "rgba(226, 177, 61, .12)" : "rgba(80, 145, 194, .08)", t.lineWidth = 3, t.setLineDash([12, 8]), t.beginPath(), t.arc(r.x, r.y, o, 0, Math.PI * 2), t.fill(), t.stroke(), a && (t.setLineDash([]), t.font = "800 20px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "bottom", t.lineWidth = 5, t.strokeStyle = "rgba(255, 247, 218, .94)", t.strokeText(`战鼓光环 ${a}`, r.x, r.y - a - 10), t.fillStyle = "#855d18", t.fillText(`战鼓光环 ${a}`, r.x, r.y - a - 10)));
				let s = e.regiments.find((e) => e.id === r.targetId);
				if (r.moveOrder) {
					let e = r.moveOrder;
					t.strokeStyle = "#2d73b7", t.lineWidth = 4, t.setLineDash([14, 9]), t.beginPath(), t.moveTo(r.x, r.y), t.lineTo(e.x, e.y), t.stroke(), t.setLineDash([]), t.beginPath(), t.arc(e.x, e.y, 28, 0, Math.PI * 2), t.stroke(), t.globalAlpha = .52;
					let n = {
						...r,
						x: e.x,
						y: e.y
					}, a = r.soldiers.filter((e) => e.alive);
					for (let e = 0; e < a.length; e += 1) {
						let r = ut(n, e), a = i.collisionRadius * .58;
						t.strokeRect(r.x - a, r.y - a, a * 2, a * 2);
					}
					t.globalAlpha = 1, t.fillStyle = "#235b91", t.font = "900 18px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "bottom", t.fillText(r.moveOrderArrived ? "坚守地点" : "移动到此", e.x, e.y - 36);
				}
				if (s && r.orderedTargetId === s.id && (t.strokeStyle = "#d07b24", t.lineWidth = 4, t.setLineDash([14, 9]), t.beginPath(), t.moveTo(r.x, r.y), t.lineTo(s.x, s.y), t.stroke(), t.setLineDash([]), t.beginPath(), t.arc(s.x, s.y, 34, 0, Math.PI * 2), t.stroke(), t.fillStyle = "#8f3d24", t.font = "900 18px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "bottom", t.fillText("攻击目标", s.x, s.y - 38)), e.phase === "deployment") {
					let e = we(r);
					t.strokeStyle = "#f0a728", t.fillStyle = "#fff2b9", t.lineWidth = 4, t.setLineDash([]), t.beginPath(), t.moveTo(r.x, r.y), t.lineTo(e.x, e.y), t.stroke(), t.beginPath(), t.arc(e.x, e.y, 12, 0, Math.PI * 2), t.fill(), t.stroke();
				}
				t.restore();
			}
		}, ue = (c) => {
			let l = Math.min(.05, (c - r) / 1e3);
			r = c;
			let u = y.current;
			u && (S(l), u.update(l)), t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, e.width, e.height);
			let d = e.width / a;
			if (t.setTransform(d, 0, 0, d, 0, 0), t.fillStyle = "#c8b78f", t.fillRect(0, 0, a, o), u) {
				let e = b.current, n = s * e.zoom;
				t.save(), t.translate(a / 2, o / 2), t.scale(n, n), t.translate(-e.x, -e.y);
				let r = x.current[u.map.image];
				r ? t.drawImage(r, 0, 0, f, p) : (t.fillStyle = "#f3ead2", t.fillRect(0, 0, f, p)), xt(t, u.map, x.current), w(u.map), ee(u, u.map), T(u), u.inspect && C(u, u.map), re(u), ie(u), le(u), ce(u), oe(u), se(u), k(u), t.restore(), O(u), c - i > 160 && (D.current.onSelection(u.getSelection()), D.current.onOverview(u.getBattleOverview()), D.current.onEvents(u.getBattleEvents()), i = c);
			}
			n = requestAnimationFrame(ue);
		}, de = (t) => {
			let n = y.current;
			if (!n) return;
			try {
				e.setPointerCapture(t.pointerId);
			} catch {}
			if (t.pointerType === "touch" && (V(t), d.start(t.pointerId, {
				x: t.clientX,
				y: t.clientY
			}))) {
				te.current = void 0;
				return;
			}
			let r = g(t.clientX, t.clientY), i = n.regiments.find((e) => e.id === n.selectedId);
			if (t.button === 2 && n.phase === "battle") {
				if (V(t), i?.team === "player") {
					let e = n.regimentAt(r, "enemy");
					e?.team === "enemy" && n.issueAttackOrder(i.id, e.id) ? n.selectedId = i.id : n.issueMoveOrder(i.id, r), D.current.onSelection(n.getSelection());
				}
				return;
			}
			if (t.pointerType === "touch" && n.phase === "battle") {
				V(t), te.current = {
					type: "touch-camera",
					lastX: t.clientX,
					lastY: t.clientY,
					startX: t.clientX,
					startY: t.clientY,
					moved: !1
				};
				return;
			}
			if (_t(t.button)) {
				V(t), te.current = {
					type: "camera",
					lastX: t.clientX,
					lastY: t.clientY
				};
				return;
			}
			let a = n.phase === "deployment" && !ne.current.allowEnemyDeployment ? "player" : void 0;
			if (n.phase === "deployment" && i && (!a || i.team === a) && Dt(r, we(i)) < (t.pointerType === "touch" ? 22 / s : 28) / b.current.zoom) {
				te.current = {
					type: "rotate",
					regiment: i,
					lastX: t.clientX,
					lastY: t.clientY
				};
				return;
			}
			if (n.phase === "deployment" && ne.current.allowEnemyDeployment) {
				let e = n.obstacleAt(r);
				if (e) {
					n.selectedId = void 0, n.selectedObstacleName = e.name, D.current.onSelection(void 0), te.current = {
						type: "obstacle",
						obstacle: e,
						lastX: t.clientX,
						lastY: t.clientY
					};
					return;
				}
			}
			let o = n.regimentAt(r, a);
			if (!o) {
				if (t.pointerType === "touch") {
					V(t), te.current = {
						type: "touch-camera",
						lastX: t.clientX,
						lastY: t.clientY,
						startX: t.clientX,
						startY: t.clientY,
						moved: !1
					};
					return;
				}
				n.selectedId = void 0, n.selectedObstacleName = void 0, D.current.onSelection(void 0);
				return;
			}
			if (n.phase === "battle" && i?.team === "player" && o.team === "enemy" && n.issueAttackOrder(i.id, o.id)) {
				n.selectedId = i.id, D.current.onSelection(n.getSelection());
				return;
			}
			n.selectedObstacleName = void 0, n.selectedId = o.id, D.current.onSelection(n.getSelection()), n.phase === "deployment" && (te.current = {
				type: "formation",
				regiment: o,
				wasSelected: i?.id === o.id,
				startX: t.clientX,
				startY: t.clientY,
				moved: !1,
				lastX: t.clientX,
				lastY: t.clientY
			});
		}, A = (e) => {
			if (e.pointerType === "touch") {
				let t = d.move(e.pointerId, {
					x: e.clientX,
					y: e.clientY
				});
				if (d.suppressAction) {
					if (V(e), t) {
						let e = g(t.from.x, t.from.y), n = b.current;
						n.zoom = Math.max(Ct, Math.min(wt, n.zoom * t.zoomFactor));
						let r = g(t.to.x, t.to.y);
						n.x = Math.max(0, Math.min(f, n.x + e.x - r.x)), n.y = Math.max(0, Math.min(p, n.y + e.y - r.y));
					}
					return;
				}
			}
			let t = y.current, n = te.current;
			if (!t || !n) return;
			if (n.type === "camera" || n.type === "touch-camera") {
				if (V(e), n.type === "touch-camera" && !n.moved && (n.moved = Math.hypot(e.clientX - (n.startX ?? e.clientX), e.clientY - (n.startY ?? e.clientY)) >= 8, !n.moved)) return;
				let t = b.current, r = s * t.zoom;
				t.x -= (e.clientX - n.lastX) / r, t.y -= (e.clientY - n.lastY) / r, t.x = Math.max(0, Math.min(f, t.x)), t.y = Math.max(0, Math.min(p, t.y)), n.lastX = e.clientX, n.lastY = e.clientY;
				return;
			}
			let r = g(e.clientX, e.clientY);
			if (n.type === "obstacle") {
				n.obstacle && t.moveObstacle(n.obstacle, r);
				return;
			}
			if (n.regiment) {
				if (n.type === "formation") {
					if (e.pointerType === "touch" && !n.moved && (n.moved = Math.hypot(e.clientX - n.startX, e.clientY - n.startY) >= 8, !n.moved)) return;
					t.moveFormation(n.regiment, r);
				} else t.rotateFormation(n.regiment, Math.atan2(r.y - n.regiment.y, r.x - n.regiment.x));
				D.current.onSelection(t.getSelection());
			}
		}, j = (e) => {
			if (e.pointerType === "touch" && d.end(e.pointerId)) {
				V(e), te.current = void 0;
				return;
			}
			let t = te.current;
			if (e.pointerType === "touch" && e.type === "pointerup" && t?.type === "formation" && t.wasSelected && !t.moved) {
				let e = y.current;
				e && (e.selectedId = void 0, D.current.onSelection(void 0));
			}
			if ((t?.type === "camera" || t?.type === "touch-camera") && V(e), e.type === "pointerup" && t?.type === "touch-camera" && !t.moved) {
				let t = y.current;
				if (t) {
					let n = g(e.clientX, e.clientY), r = t.regiments.find((e) => e.id === t.selectedId), i = t.phase === "deployment" && !ne.current.allowEnemyDeployment ? "player" : void 0, a = t.regimentAt(n, i);
					vt(e.pointerType, r?.id, a?.id) ? (t.selectedId = void 0, t.selectedObstacleName = void 0) : t.phase === "battle" && r?.team === "player" && a?.team === "enemy" && t.issueAttackOrder(r.id, a.id) ? t.selectedId = r.id : a ? t.selectedId = a.id : t.phase === "battle" && r?.team === "player" ? t.issueMoveOrder(r.id, n) : (t.selectedId = void 0, t.selectedObstacleName = void 0), D.current.onSelection(t.getSelection());
				}
			}
			te.current = void 0;
		}, fe = (e) => {
			V(e);
			let t = b.current;
			t.zoom = Math.max(Ct, Math.min(wt, t.zoom * Math.exp(-e.deltaY * .0012)));
		}, pe = (e) => {
			_t(e.button) && V(e);
		}, me = (e) => {
			V(e);
		}, he = (e) => {
			let t = e.key.toLowerCase();
			E.current.add(t), e.code === "Space" && (e.preventDefault(), y.current?.phase === "battle" && (y.current.paused = !y.current.paused)), t === "i" && y.current && (y.current.inspect = !y.current.inspect);
		}, ge = (e) => {
			E.current.delete(e.key.toLowerCase());
		}, _e = () => {
			d.reset(), te.current = void 0, E.current.clear();
		};
		return e.addEventListener("pointerdown", de), e.addEventListener("pointermove", A), e.addEventListener("pointerup", j), e.addEventListener("pointercancel", j), e.addEventListener("lostpointercapture", j), e.addEventListener("wheel", fe, { passive: !1 }), e.addEventListener("mousedown", pe), e.addEventListener("auxclick", pe), e.addEventListener("contextmenu", me), window.addEventListener("keydown", he), window.addEventListener("keyup", ge), window.addEventListener("blur", _e), n = requestAnimationFrame(ue), () => {
			cancelAnimationFrame(n), c && cancelAnimationFrame(c), h.disconnect(), e.removeEventListener("pointerdown", de), e.removeEventListener("pointermove", A), e.removeEventListener("pointerup", j), e.removeEventListener("pointercancel", j), e.removeEventListener("lostpointercapture", j), e.removeEventListener("wheel", fe), e.removeEventListener("mousedown", pe), e.removeEventListener("auxclick", pe), e.removeEventListener("contextmenu", me), window.removeEventListener("keydown", he), window.removeEventListener("keyup", ge), window.removeEventListener("blur", _e);
		};
	}, [e]), /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)("canvas", {
		ref: _,
		className: "battle-canvas",
		"aria-label": "纸上军阵战场",
		onPointerDown: (e) => e.currentTarget.focus(),
		tabIndex: 0
	}), S.length > 0 && /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "battle-asset-error",
		role: "alert",
		children: [
			/* @__PURE__ */ (0, H.jsxs)("strong", { children: [
				"有 ",
				S.length,
				" 张战场图片未能载入"
			] }),
			/* @__PURE__ */ (0, H.jsx)("span", { children: "请检查网络后重试。" }),
			/* @__PURE__ */ (0, H.jsx)("button", {
				className: "paper-button",
				onClick: () => T((e) => e + 1),
				children: "重新载入图片"
			})
		]
	})] });
});
//#endregion
//#region app/game/battleAnalysis.ts
function At(e) {
	return Math.round(e).toLocaleString("zh-CN");
}
function jt(e, t) {
	let n = [...e.lossSources].sort((e, t) => t.kills - e.kills)[0];
	if (!n) return;
	let r = t.regiments.find((e) => e.id === n.regimentId);
	return {
		...n,
		name: v[r?.type ?? n.type].name
	};
}
function Mt(e, t) {
	if (e.strategistEffect) {
		let t = e.strategistEffect;
		return `全军指挥：军师不直接提高伤害、命中或防御；可直接归因的额外效果为集中射击压制 ${At(t.focusFireMoralePressure)} 点士气、多军团合击压制 ${At(t.meleeMoralePressure)} 点士气，合计 ${At(t.moralePressure)} 点。持续统筹 ${t.commandSeconds} 秒，向 ${t.commandedRegiments} 支军团下达 ${t.ordersIssued} 次军令，并放弃 ${t.rejectedDecisions} 个风险高于收益的行动${t.lastRejectedReason ? `（最近：${t.lastRejectedReason}）` : ""}；完成 ${t.flankCompletions}/${t.flankOrders} 次有效侧后合击、${t.rearHits} 次背后命中，迫使 ${t.routedRegiments} 支敌军彻底溃败，并在 ${t.pursuitOrders} 次追歼中消灭 ${t.pursuitKills} 名溃兵。`;
	}
	if (e.warDrumEffect) {
		let t = e.warDrumEffect;
		return `战鼓支援：命中 +6 促成 ${t.accuracyHits} 次本会落空的真实命中，这些命中实际额外造成 ${At(t.accuracyDamage)} 伤害、${t.accuracyKills} 次击杀。平均覆盖 ${t.averageCoveredSoldiers} 人、峰值覆盖 ${t.peakCoveredSoldiers} 人，额外恢复 ${At(t.staminaRestored)} 体力${t.rallies ? `，并完成 ${t.rallies} 次重整救援` : ""}。`;
	}
	let n = t.regiments.filter((t) => t.team === e.team), r = Math.max(0, ...n.map((e) => e.damageDealt)), i = Math.max(0, ...n.map((e) => e.kills));
	if (e.damageDealt === r && e.damageDealt > 0) return `全军输出核心：造成 ${At(e.damageDealt)} 伤害，斩获 ${e.kills} 人。`;
	if (e.kills === i && e.kills > 0) return `斩获最多：击杀 ${e.kills} 人，造成 ${At(e.damageDealt)} 伤害。`;
	if (e.knockdowns >= 4) return `破阵表现：完成 ${e.knockdowns} 次击倒、${e.chargeImpacts} 次冲锋接触。`;
	if (e.chargeCycles > 0) return `完成 ${e.chargeCycles} 轮完整冲锋，共命中 ${e.chargeImpacts} 次。`;
	if (e.shotsFired >= e.initialSoldiers * 4) return `持续火力：全场发射 ${e.shotsFired} 枚投射物，取得 ${e.kills} 次击杀。`;
	let a = jt(e, t);
	return a ? `主要承压：${a.kills} 人被${a.name}击杀。` : `完成 ${e.attackAttempts} 次攻击尝试，造成 ${At(e.damageDealt)} 伤害。`;
}
function Nt(e) {
	let t = e.regiments.filter((e) => e.team === "player"), n = e.regiments.filter((e) => e.team === "enemy"), r = t.reduce((e, t) => e + t.damageDealt, 0), i = t.find((e) => e.type === "strategist" && e.strategistEffect), a = t.filter((e) => e.type === "warDrum" && e.warDrumEffect), o = t.filter((e) => e.type !== "strategist"), s = [...o.length ? o : t].sort((e, t) => t.damageDealt - e.damageDealt)[0], c = [...n].sort((e, t) => t.kills * 4 + t.knockdowns * 2 + t.damageDealt / 100 - (e.kills * 4 + e.knockdowns * 2 + e.damageDealt / 100))[0], l = t.filter((e) => !!v[e.type].range).sort((e, t) => t.casualties / Math.max(1, t.initialSoldiers) - e.casualties / Math.max(1, e.initialSoldiers))[0] ?? [...t].sort((e, t) => t.casualties / Math.max(1, t.initialSoldiers) - e.casualties / Math.max(1, e.initialSoldiers))[0], u = [];
	if (i?.strategistEffect) {
		let e = i.strategistEffect;
		u.push({
			title: "军师指挥",
			tone: "positive",
			detail: `军师不直接提高伤害、命中或防御；集中射击额外压制 ${At(e.focusFireMoralePressure)} 点士气，多军团合击额外压制 ${At(e.meleeMoralePressure)} 点士气，合计 ${At(e.moralePressure)} 点。下达 ${e.ordersIssued} 次军令，完成 ${e.flankCompletions}/${e.flankOrders} 次有效侧后合击、${e.rearHits} 次背后命中，迫使 ${e.routedRegiments} 支敌军彻底溃败，追歼消灭 ${e.pursuitKills} 名溃兵，并统筹 ${e.commandedRegiments} 支军团。`
		});
	} else if (s) {
		let e = Math.round(s.damageDealt / Math.max(1, r) * 100);
		u.push({
			title: "我方亮点",
			tone: "positive",
			detail: `${v[s.type].name}造成 ${At(s.damageDealt)} 伤害、斩获 ${s.kills} 人，占我方总输出 ${e}%。`
		});
	}
	if (a.length) {
		let e = a.flatMap((e) => e.warDrumEffect ? [e.warDrumEffect] : []), t = e.reduce((e, t) => e + t.accuracyHits, 0), n = e.reduce((e, t) => e + t.accuracyDamage, 0), r = e.reduce((e, t) => e + t.accuracyKills, 0);
		u.push({
			title: "战鼓增益",
			tone: "positive",
			detail: `命中 +6 共促成 ${t} 次本会落空的真实命中，实际额外造成 ${At(n)} 伤害、${r} 次击杀。`
		});
	}
	if (c && u.push({
		title: "最大威胁",
		tone: "danger",
		detail: `敌方${v[c.type].name}击杀 ${c.kills} 人并完成 ${c.knockdowns} 次击倒，应优先牵制或避开其正面。`
	}), l) {
		let t = jt(l, e), n = v[l.type].range ? `仅发射 ${l.shotsFired} 枚投射物` : `完成 ${l.attackAttempts} 次攻击尝试`;
		u.push({
			title: "下次调整",
			tone: "warning",
			detail: `${v[l.type].name}伤亡 ${l.casualties}/${l.initialSoldiers}，${n}${t ? `，其中 ${t.kills} 人被${t.name}击杀` : ""}；建议调整站位与保护方向。`
		});
	}
	let d = [
		{
			title: "阵线观察",
			tone: "warning",
			detail: `我方共击杀 ${e.playerKills} 人，敌方共击杀 ${e.enemyKills} 人；重试时优先保护伤亡最高的军团。`
		},
		{
			title: "战斗节奏",
			tone: "warning",
			detail: `本场用时 ${Math.round(e.duration)} 秒，可在接战前重新检查朝向、阵型与远程射界。`
		},
		{
			title: "兵力交换",
			tone: "warning",
			detail: `战后剩余价值：我方 ${e.playerRemaining}，敌方 ${e.enemyRemaining}。`
		}
	];
	for (let e of d) {
		if (u.length >= 3) break;
		u.push(e);
	}
	return u.slice(0, 3);
}
//#endregion
//#region app/game/PaperWarGame.tsx
var Pt = [
	{
		key: "all",
		label: "全部",
		units: _
	},
	{
		key: "infantry",
		label: "步兵",
		units: [
			"swordShield",
			"spearShield",
			"greatsword"
		]
	},
	{
		key: "ranged",
		label: "远程",
		units: [
			"archer",
			"skirmisher",
			"ballista"
		]
	},
	{
		key: "mounted",
		label: "骑兵与战象",
		units: [
			"cavalry",
			"horseArcher",
			"lassoCavalry",
			"warElephant"
		]
	},
	{
		key: "support",
		label: "支援",
		units: ["warDrum", "strategist"]
	},
	{
		key: "heroes",
		label: "主帅",
		units: [
			"heroInfantry",
			"heroArcher",
			"heroCavalry"
		]
	}
];
function Ft({ value: e, onChange: t }) {
	return /* @__PURE__ */ (0, H.jsx)("nav", {
		className: "unit-group-picker",
		"aria-label": "兵种分类",
		children: Pt.map((n) => /* @__PURE__ */ (0, H.jsx)("button", {
			"aria-pressed": e === n.key,
			onClick: () => t(n.key),
			children: n.label
		}, n.key))
	});
}
function It({ type: e, onClose: t }) {
	let n = (0, l.useRef)(null);
	return (0, l.useEffect)(() => {
		let e = n.current;
		e?.showModal();
		let t = document.body.style.overflow;
		return document.body.style.overflow = "hidden", () => {
			e?.close(), document.body.style.overflow = t;
		};
	}, []), /* @__PURE__ */ (0, H.jsxs)("dialog", {
		ref: n,
		className: "unit-details-dialog",
		"aria-label": `${v[e].name}详情`,
		onCancel: t,
		children: [/* @__PURE__ */ (0, H.jsxs)("header", { children: [/* @__PURE__ */ (0, H.jsx)("strong", { children: "兵种详情" }), /* @__PURE__ */ (0, H.jsx)("button", {
			autoFocus: !0,
			onClick: t,
			"aria-label": "关闭兵种详情",
			children: "关闭 ×"
		})] }), /* @__PURE__ */ (0, H.jsx)(Yt, {
			type: e,
			fullDetails: !0
		})]
	});
}
function Lt(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.onload = () => t(r), r.onerror = n, r.src = e;
	});
}
function Rt({ mapKey: e }) {
	let t = (0, l.useRef)(null);
	return (0, l.useEffect)(() => {
		let n = w[e], r = [...new Set([n.image, ...ae(n).flatMap((e) => e.image ? [e.image] : [])])], i = !1;
		return Promise.all(r.map(async (e) => [e, await Lt(e)])).then((e) => {
			if (i || !t.current) return;
			let r = t.current.getContext("2d");
			if (!r) return;
			let a = Object.fromEntries(e);
			r.clearRect(0, 0, t.current.width, t.current.height), r.save(), r.scale(t.current.width / f, t.current.height / p), r.drawImage(a[n.image], 0, 0, f, p), xt(r, n, a), r.restore();
		}).catch(() => {}), () => {
			i = !0;
		};
	}, [e]), /* @__PURE__ */ (0, H.jsx)("canvas", {
		ref: t,
		width: 800,
		height: 450,
		"aria-hidden": "true"
	});
}
function zt({ overview: e }) {
	let t = e.player + e.enemy, n = t > 0 ? e.player / t * 100 : 50, r = 100 - n, i = e.playerInitial ? Math.round(e.player / e.playerInitial * 100) : 0, a = e.enemyInitial ? Math.round(e.enemy / e.enemyInitial * 100) : 0;
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "battle-power",
		"aria-label": `总军力：蓝方 ${e.player}，红方 ${e.enemy}`,
		children: [/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "battle-power__labels",
			children: [
				/* @__PURE__ */ (0, H.jsxs)("strong", {
					className: "battle-power__player",
					children: [
						"蓝方 ",
						e.player.toLocaleString("zh-CN"),
						/* @__PURE__ */ (0, H.jsxs)("small", { children: [i, "%"] })
					]
				}),
				/* @__PURE__ */ (0, H.jsx)("span", { children: "总军力" }),
				/* @__PURE__ */ (0, H.jsxs)("strong", {
					className: "battle-power__enemy",
					children: [
						/* @__PURE__ */ (0, H.jsxs)("small", { children: [a, "%"] }),
						"红方 ",
						e.enemy.toLocaleString("zh-CN")
					]
				})
			]
		}), /* @__PURE__ */ (0, H.jsxs)("div", {
			className: "battle-power__track",
			children: [/* @__PURE__ */ (0, H.jsx)("i", { style: { width: `${n}%` } }), /* @__PURE__ */ (0, H.jsx)("b", { style: { width: `${r}%` } })]
		})]
	});
}
var Bt = [
	"hill",
	"river",
	"pinePass",
	"village",
	"doubleBridge",
	"ruinField",
	"hill",
	"village"
], Vt = {
	swordShield: 2,
	spearShield: 1,
	greatsword: 1,
	archer: 1,
	skirmisher: 0,
	strategist: 0,
	warDrum: 0,
	ballista: 0,
	lassoCavalry: 0,
	horseArcher: 0,
	cavalry: 1,
	warElephant: 0,
	heroInfantry: 0,
	heroArcher: 0,
	heroCavalry: 0
}, Ht = {
	swordShield: 2,
	spearShield: 1,
	greatsword: 0,
	archer: 1,
	skirmisher: 0,
	strategist: 0,
	warDrum: 0,
	ballista: 0,
	lassoCavalry: 0,
	horseArcher: 0,
	cavalry: 1,
	warElephant: 0,
	heroInfantry: 0,
	heroArcher: 0,
	heroCavalry: 0
};
function Ut(e) {
	return `${Math.floor(e / 60)}:${Math.floor(e % 60).toString().padStart(2, "0")}`;
}
function Wt(e) {
	return { ...e };
}
function Gt(e) {
	return _.reduce((t, n) => t + e[n] * v[n].cost, 0);
}
function Kt({ player: e, enemy: t }) {
	let n = e + t, r = n > 0 ? e / n * 100 : 50, i = 100 - r, a = Math.abs(e - t), o = a === 0 ? n === 0 ? "双方尚未配置军团" : "双方军力相同" : `${e > t ? "玩家" : "电脑"}领先 ${a.toLocaleString("zh-CN")}`;
	return /* @__PURE__ */ (0, H.jsxs)("section", {
		className: "setup-power",
		"aria-label": `军力对比：玩家 ${e}，电脑 ${t}`,
		children: [
			/* @__PURE__ */ (0, H.jsxs)("header", { children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("p", {
				className: "eyebrow",
				children: "实时统计 · 按兵种费用计算"
			}), /* @__PURE__ */ (0, H.jsx)("h2", { children: "军力对比" })] }), /* @__PURE__ */ (0, H.jsx)("span", { children: o })] }),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "setup-power__labels",
				children: [/* @__PURE__ */ (0, H.jsxs)("strong", {
					className: "setup-power__player",
					children: ["玩家 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.toLocaleString("zh-CN") })]
				}), /* @__PURE__ */ (0, H.jsxs)("strong", {
					className: "setup-power__enemy",
					children: ["电脑 ", /* @__PURE__ */ (0, H.jsx)("b", { children: t.toLocaleString("zh-CN") })]
				})]
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "setup-power__track",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, H.jsx)("i", { style: { width: `${r}%` } }), /* @__PURE__ */ (0, H.jsx)("b", { style: { width: `${i}%` } })]
			})
		]
	});
}
function qt({ type: e, id: t }) {
	let n = v[e], r = [
		n.heroSkill?.name,
		n.passiveSkill?.name,
		...n.traits.map((e) => e.name)
	].filter(Boolean);
	return /* @__PURE__ */ (0, H.jsxs)("aside", {
		className: "unit-config-tooltip",
		id: t,
		role: "tooltip",
		children: [
			/* @__PURE__ */ (0, H.jsxs)("header", { children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("b", { children: n.name }), /* @__PURE__ */ (0, H.jsx)("small", { children: n.subtitle })] }), /* @__PURE__ */ (0, H.jsxs)("strong", { children: [n.cost, " 军力/队"] })] }),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "unit-config-tooltip__stats",
				children: [
					/* @__PURE__ */ (0, H.jsxs)("span", { children: ["兵力 ", /* @__PURE__ */ (0, H.jsx)("b", { children: n.soldiers })] }),
					/* @__PURE__ */ (0, H.jsxs)("span", { children: ["生命 ", /* @__PURE__ */ (0, H.jsx)("b", { children: n.health })] }),
					/* @__PURE__ */ (0, H.jsxs)("span", { children: ["护甲 ", /* @__PURE__ */ (0, H.jsx)("b", { children: n.armor })] }),
					/* @__PURE__ */ (0, H.jsxs)("span", { children: ["近伤 ", /* @__PURE__ */ (0, H.jsx)("b", { children: n.meleeDamage })] }),
					/* @__PURE__ */ (0, H.jsxs)("span", { children: ["穿甲 ", /* @__PURE__ */ (0, H.jsx)("b", { children: n.armorPierce })] }),
					/* @__PURE__ */ (0, H.jsxs)("span", { children: ["速度 ", /* @__PURE__ */ (0, H.jsx)("b", { children: n.speed })] }),
					n.rangedDamage ? /* @__PURE__ */ (0, H.jsxs)("span", { children: ["远伤 ", /* @__PURE__ */ (0, H.jsx)("b", { children: n.rangedDamage })] }) : null,
					n.range ? /* @__PURE__ */ (0, H.jsxs)("span", { children: ["射程 ", /* @__PURE__ */ (0, H.jsx)("b", { children: n.range })] }) : null
				]
			}),
			/* @__PURE__ */ (0, H.jsx)("p", { children: n.ai }),
			/* @__PURE__ */ (0, H.jsxs)("small", { children: ["技能：", r.join(" · ")] })
		]
	});
}
function Jt({ label: e, value: t, tone: n, help: r }) {
	let [i, a] = (0, l.useState)(!1);
	return /* @__PURE__ */ (0, H.jsxs)("span", {
		className: `stat-pill ${n ? `stat-pill--${n}` : ""} ${r ? "stat-help" : ""} ${i ? "is-help-open" : ""}`,
		tabIndex: r ? 0 : void 0,
		role: r ? "button" : void 0,
		"aria-expanded": r ? i : void 0,
		onClick: r ? () => a(!i) : void 0,
		onKeyDown: r ? (e) => {
			(e.key === "Enter" || e.key === " ") && (e.preventDefault(), a(!i));
		} : void 0,
		children: [
			/* @__PURE__ */ (0, H.jsx)("small", { children: e }),
			/* @__PURE__ */ (0, H.jsx)("strong", { children: t }),
			r ? /* @__PURE__ */ (0, H.jsx)("span", {
				className: "stat-tooltip",
				role: "tooltip",
				children: r
			}) : null
		]
	});
}
function U({ label: e, value: t, help: n }) {
	let [r, i] = (0, l.useState)(!1);
	return /* @__PURE__ */ (0, H.jsxs)("span", {
		className: `stat-help ${r ? "is-help-open" : ""}`,
		tabIndex: 0,
		role: "button",
		"aria-expanded": r,
		onClick: () => i(!r),
		onKeyDown: (e) => {
			(e.key === "Enter" || e.key === " ") && (e.preventDefault(), i(!r));
		},
		children: [
			e,
			" ",
			/* @__PURE__ */ (0, H.jsx)("b", { children: t }),
			/* @__PURE__ */ (0, H.jsx)("span", {
				className: "stat-tooltip",
				role: "tooltip",
				children: n
			})
		]
	});
}
function Yt({ type: e, action: t, disabled: n, actionLabel: r, compact: i = !1, fullDetails: a = !1 }) {
	let o = v[e], [s, c] = (0, l.useState)(!1);
	return /* @__PURE__ */ (0, H.jsxs)("article", {
		className: `unit-card ${i ? "unit-card--compact" : ""}`,
		children: [
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "unit-card__head",
				children: [/* @__PURE__ */ (0, H.jsx)("img", {
					src: o.image,
					alt: ""
				}), /* @__PURE__ */ (0, H.jsxs)("div", { children: [
					/* @__PURE__ */ (0, H.jsx)("p", {
						className: "eyebrow",
						children: o.subtitle
					}),
					/* @__PURE__ */ (0, H.jsx)("h3", { children: o.name }),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "unit-cost",
						children: [/* @__PURE__ */ (0, H.jsxs)("span", { children: [o.soldiers, " 人"] }), /* @__PURE__ */ (0, H.jsx)("b", { children: o.cost })]
					})
				] })]
			}),
			!i && /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [!a && /* @__PURE__ */ (0, H.jsx)("button", {
				className: "unit-card__details-toggle",
				"aria-expanded": s,
				onClick: () => c(!s),
				children: s ? "收起详情" : "属性与技能"
			}), /* @__PURE__ */ (0, H.jsxs)("div", {
				className: `unit-card__details ${s || a ? "is-open" : ""}`,
				children: [
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "stat-grid",
						children: [
							/* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "生命",
								value: o.health,
								help: "每名普通士兵的基础生命。降到 0 时该士兵阵亡；主帅会再乘专属生命倍率。"
							}),
							/* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "护甲",
								value: o.armor,
								help: "有效护甲=max(0，护甲−敌方穿甲)；减伤后伤害=原始伤害×100÷(有效护甲+100)。"
							}),
							/* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "命中",
								value: `${o.accuracy}%`,
								help: "最终命中=clamp(命中×属性倍率×体力倍率−目标闪避+侧击/高地/战鼓修正，25%，95%)。每名士兵按自身是否位于战鼓范围内独立结算，且多支战鼓不可叠加。"
							}),
							/* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "近伤",
								value: o.meleeDamage,
								help: "近战原始伤害=近伤×强化×体力×兵种克制×高地；之后再结算护甲、穿甲和正面盾牌。"
							}),
							/* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "穿甲",
								value: o.armorPierce,
								help: "近战与箭矢都会先用此数值削减目标护甲：有效护甲=max(0，目标护甲−穿甲)。"
							}),
							/* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "速度",
								value: o.speed,
								help: "基础每秒移动距离；会受到体力、上坡、浅滩、追击与技能倍率影响。"
							}),
							/* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "士气",
								value: o.morale,
								help: "军团士气上限。主要随阵亡下降，骑兵冲击与包夹会额外打击；战胜敌军和休息会恢复。"
							}),
							/* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "碰撞",
								value: o.collisionRadius,
								help: "士兵纸牌的物理半径；用于地形寻路、单位分离和冲锋接触判定。"
							}),
							/* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "稳定",
								value: o.stability,
								help: "抵抗冲撞与击倒的基础值。实时稳定还会受体力、架枪和身边同阵士兵支撑影响。"
							}),
							o.shield > 0 ? /* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "盾牌",
								value: `远${o.shield}% · 近22%`,
								help: `攻击从正面 120° 内命中时生效：远程伤害降低 ${o.shield}%，近战伤害降低 22%。侧面和背面攻击不享受盾牌减伤。`
							}) : null,
							o.range ? /* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "射程",
								value: o.range,
								tone: "blue",
								help: "基础有效射程；站在本方独占的高地时提高 30%。超出射程不会发动远程攻击。"
							}) : null,
							o.rangedDamage ? /* @__PURE__ */ (0, H.jsx)(Jt, {
								label: "远伤",
								value: o.rangedDamage,
								tone: "blue",
								help: "每枚命中投射物的基础伤害；会乘强化、体力、高地、兵种克制与主帅倍率，再结算目标护甲和正面盾牌。"
							}) : null
						]
					}),
					o.heroSkill ? /* @__PURE__ */ (0, H.jsxs)("div", {
						className: "hero-skill-card",
						children: [
							/* @__PURE__ */ (0, H.jsx)("b", { children: o.heroSkill.name }),
							/* @__PURE__ */ (0, H.jsxs)("span", { children: [
								o.heroSkill.effect,
								" · 持续 ",
								o.heroSkill.duration,
								" 秒 · CD",
								" ",
								o.heroSkill.cooldown,
								" 秒"
							] }),
							/* @__PURE__ */ (0, H.jsx)("small", { children: o.heroSkill.trigger })
						]
					}) : null,
					o.passiveSkill ? /* @__PURE__ */ (0, H.jsxs)("div", {
						className: "hero-skill-card",
						children: [
							/* @__PURE__ */ (0, H.jsxs)("b", { children: ["被动 · ", o.passiveSkill.name] }),
							/* @__PURE__ */ (0, H.jsx)("span", { children: o.passiveSkill.effect }),
							/* @__PURE__ */ (0, H.jsx)("small", { children: o.passiveSkill.trigger })
						]
					}) : null,
					/* @__PURE__ */ (0, H.jsxs)("p", {
						className: "ai-copy",
						children: [/* @__PURE__ */ (0, H.jsx)("span", { children: "AI" }), o.ai]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "unit-trait-skills",
						children: [/* @__PURE__ */ (0, H.jsx)("p", { children: "固有技能" }), o.traits.map((e) => /* @__PURE__ */ (0, H.jsxs)("article", { children: [
							/* @__PURE__ */ (0, H.jsxs)("b", { children: ["被动 · ", e.name] }),
							/* @__PURE__ */ (0, H.jsx)("span", { children: e.effect }),
							e.trigger ? /* @__PURE__ */ (0, H.jsx)("small", { children: e.trigger }) : null
						] }, e.name))]
					})
				]
			})] }),
			t ? /* @__PURE__ */ (0, H.jsx)("button", {
				className: "paper-button paper-button--small",
				onClick: t,
				disabled: n,
				children: r ?? `购买 · ${o.cost}`
			}) : null
		]
	});
}
function Xt({ army: e, selectedId: t, onSelect: n, onRemove: r }) {
	return e.length ? /* @__PURE__ */ (0, H.jsx)("div", {
		className: "formation-strip",
		children: e.map((e, i) => {
			let a = v[e.type], o = Object.values(e.upgrades).reduce((e, t) => e + (t ?? 0), 0);
			return /* @__PURE__ */ (0, H.jsxs)("div", {
				className: "formation-entry",
				children: [/* @__PURE__ */ (0, H.jsxs)("button", {
					className: `formation-chip ${e.id === t ? "is-selected" : ""}`,
					onClick: () => n(e.id),
					children: [/* @__PURE__ */ (0, H.jsx)("img", {
						src: a.image,
						alt: ""
					}), /* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsxs)("b", { children: [
						i + 1,
						". ",
						a.name
					] }), /* @__PURE__ */ (0, H.jsxs)("small", { children: [
						a.soldiers,
						" 人 · 强化 ",
						o,
						"/3"
					] })] })]
				}), r ? /* @__PURE__ */ (0, H.jsx)("button", {
					className: "formation-remove",
					"aria-label": `移除${a.name}`,
					onClick: (t) => {
						t.stopPropagation(), r(e);
					},
					children: "×"
				}) : null]
			}, e.id);
		})
	}) : /* @__PURE__ */ (0, H.jsx)("div", {
		className: "empty-note",
		children: "还没有军团。先从上面的兵种卡购买纸片兵牌。"
	});
}
function Zt({ events: e }) {
	let t = [...e].reverse().slice(0, 6);
	return /* @__PURE__ */ (0, H.jsxs)("section", {
		className: "battle-event-feed",
		"aria-live": "polite",
		children: [/* @__PURE__ */ (0, H.jsxs)("header", { children: [/* @__PURE__ */ (0, H.jsx)("span", { children: "实时战报" }), /* @__PURE__ */ (0, H.jsx)("small", { children: t.length ? "关键事件自动合并" : "等待接战" })] }), t.length ? /* @__PURE__ */ (0, H.jsx)("div", { children: t.map((e) => /* @__PURE__ */ (0, H.jsxs)("article", {
			className: `battle-event battle-event--${e.team} battle-event--${e.kind}`,
			children: [/* @__PURE__ */ (0, H.jsxs)("time", { children: [
				Math.floor(e.time / 60),
				":",
				Math.floor(e.time % 60).toString().padStart(2, "0")
			] }), /* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("b", { children: e.headline }), /* @__PURE__ */ (0, H.jsx)("small", { children: e.detail })] })]
		}, e.id)) }) : /* @__PURE__ */ (0, H.jsx)("p", { children: "冲锋、枪阵反击、背后射击、侧后突袭与溃逃会记录在这里。" })]
	});
}
function Qt({ selection: e, events: t, onFormationChange: n, onDeselect: r }) {
	let [i, a] = (0, l.useState)(!1);
	if (!e) return /* @__PURE__ */ (0, H.jsxs)("aside", {
		className: `selection-panel selection-panel--empty ${t.length ? "selection-panel--has-events" : ""}`,
		children: [
			/* @__PURE__ */ (0, H.jsxs)("details", {
				className: "mobile-battle-events",
				children: [/* @__PURE__ */ (0, H.jsxs)("summary", { children: ["战报 · ", t.length ? t[t.length - 1].headline : "等待接战"] }), /* @__PURE__ */ (0, H.jsx)(Zt, { events: t })]
			}),
			/* @__PURE__ */ (0, H.jsx)("div", {
				className: "desktop-battle-events",
				children: /* @__PURE__ */ (0, H.jsx)(Zt, { events: t })
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "selection-empty-copy",
				children: [
					/* @__PURE__ */ (0, H.jsx)("span", {
						className: "selection-panel__pin",
						children: "检视"
					}),
					/* @__PURE__ */ (0, H.jsx)("h3", { children: "点击一名士兵" }),
					/* @__PURE__ */ (0, H.jsx)("p", { children: "选择军团后，这里会实时显示生命、士气、命中、AI 状态与当前目标。" })
				]
			})
		]
	});
	let { regiment: o, definition: s } = e, c = pe.find((e) => e.key === o.formation), u = s.passiveSkill?.key === "spearWall" ? o.brace : s.passiveSkill?.key === "lastStandFrenzy" ? o.heroFrenzy : s.passiveSkill?.key === "warDrumAura" ? o.morale > 0 && e.alive > 0 : s.passiveSkill?.key === "grandStrategy" ? e.commanderAlive : !1;
	return /* @__PURE__ */ (0, H.jsxs)("aside", {
		className: "selection-panel",
		children: [
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "selection-panel__topline",
				children: [/* @__PURE__ */ (0, H.jsxs)("span", {
					className: "selection-panel__pin",
					children: [
						o.team === "player" ? "我方" : "敌军",
						" · ",
						o.mode
					]
				}), /* @__PURE__ */ (0, H.jsx)("button", {
					type: "button",
					className: "selection-panel__close",
					onClick: r,
					"aria-label": "取消选择",
					children: "取消选择 ×"
				})]
			}),
			/* @__PURE__ */ (0, H.jsx)("div", {
				className: "desktop-battle-events",
				children: /* @__PURE__ */ (0, H.jsx)(Zt, { events: t })
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "selection-title",
				children: [/* @__PURE__ */ (0, H.jsx)("img", {
					src: s.image,
					alt: ""
				}), /* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("h3", { children: s.name }), /* @__PURE__ */ (0, H.jsxs)("p", { children: [
					e.alive,
					"/",
					e.max,
					" 人 · 击杀 ",
					o.kills
				] })] })]
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "meter-row",
				children: [/* @__PURE__ */ (0, H.jsxs)("label", { children: ["平均生命", /* @__PURE__ */ (0, H.jsxs)("span", { children: [Math.round(e.averageHp * 100), "%"] })] }), /* @__PURE__ */ (0, H.jsx)("div", {
					className: "meter",
					children: /* @__PURE__ */ (0, H.jsx)("i", { style: { width: `${e.averageHp * 100}%` } })
				})]
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "meter-row meter-row--morale",
				children: [/* @__PURE__ */ (0, H.jsxs)("label", { children: ["士气", /* @__PURE__ */ (0, H.jsxs)("span", { children: [
					Math.max(0, Math.round(o.morale)),
					"/",
					Math.round(o.maxMorale)
				] })] }), /* @__PURE__ */ (0, H.jsx)("div", {
					className: "meter",
					children: /* @__PURE__ */ (0, H.jsx)("i", { style: { width: `${Math.max(0, o.morale / o.maxMorale * 100)}%` } })
				})]
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "meter-row meter-row--stamina",
				children: [/* @__PURE__ */ (0, H.jsxs)("label", { children: [
					"体力 · ",
					e.fatigueName,
					/* @__PURE__ */ (0, H.jsxs)("span", { children: [Math.round(e.averageStamina * 100), "%"] })
				] }), /* @__PURE__ */ (0, H.jsx)("div", {
					className: "meter",
					children: /* @__PURE__ */ (0, H.jsx)("i", { style: { width: `${e.averageStamina * 100}%` } })
				})]
			}),
			/* @__PURE__ */ (0, H.jsx)("button", {
				type: "button",
				className: "selection-details-toggle",
				onClick: () => a((e) => !e),
				"aria-expanded": i,
				children: i ? "收起属性" : "阵型、属性与指令"
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: `selection-details ${i ? "is-open" : ""}`,
				children: [
					o.team === "player" ? /* @__PURE__ */ (0, H.jsxs)("section", {
						className: "formation-controls",
						children: [
							/* @__PURE__ */ (0, H.jsxs)("header", { children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "军团阵型" }), /* @__PURE__ */ (0, H.jsx)("strong", { children: c.name })] }), /* @__PURE__ */ (0, H.jsx)("span", { children: c.summary })] }),
							/* @__PURE__ */ (0, H.jsx)("div", { children: pe.map((e) => {
								let t = me(o.type, e.key);
								return /* @__PURE__ */ (0, H.jsx)("button", {
									className: o.formation === e.key ? "is-active" : "",
									disabled: !t,
									onClick: () => n(e.key),
									title: t ? e.effect : "该兵种没有盾牌，不能组成盾墙",
									children: e.name
								}, e.key);
							}) }),
							/* @__PURE__ */ (0, H.jsx)("p", { children: c.effect })
						]
					}) : null,
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "selection-stats",
						children: [
							/* @__PURE__ */ (0, H.jsx)(U, {
								label: "护甲",
								value: s.armor,
								help: "有效护甲=max(0，护甲×属性倍率−敌方穿甲)；实际伤害=原始伤害×100÷(有效护甲+100)。"
							}),
							/* @__PURE__ */ (0, H.jsx)(U, {
								label: "当前命中",
								value: `${e.hitChance}%`,
								help: "当前命中已计入目标闪避、体力、敌我属性倍率、高地、战鼓和目标阵型。普通结果限制在 25%—95%。"
							}),
							e.supportAccuracyBonus > 0 ? /* @__PURE__ */ (0, H.jsx)(U, {
								label: "战鼓增益",
								value: `${Math.round(e.supportCoverage * 100)}% 兵员受益`,
								help: "光环内每名士兵独立获得命中 +6、攻击 +2、破甲 +2，并在战斗中每秒恢复 4 点体力。多支战鼓不会叠加。"
							}) : null,
							/* @__PURE__ */ (0, H.jsx)(U, {
								label: o.type === "strategist" ? "亲卫近伤" : "当前近伤",
								value: Math.round(e.effectiveMeleeDamage),
								help: o.type === "strategist" ? "这是二十名亲卫的近战伤害；军师本人攻击力为 0，也不会发动步兵主帅的剑术。" : "当前每次近战的原始伤害，已计入伤害强化、敌我属性倍率与平均体力；命中后还会结算克制、护甲、盾牌和高地。"
							}),
							/* @__PURE__ */ (0, H.jsx)(U, {
								label: "当前穿甲",
								value: e.effectiveArmorPierce.toFixed(1),
								help: "命中时直接从目标护甲中扣除。步兵英雄剑术与弓兵英雄极速射击期间，最终穿甲提高 50%；远程投射物使用发射时的实际穿甲。"
							}),
							s.rangedDamage ? /* @__PURE__ */ (0, H.jsx)(U, {
								label: "当前远伤",
								value: Math.round(e.effectiveRangedDamage),
								help: "每枚命中投射物的当前原始伤害，已计入强化、属性倍率与体力；落地时再结算当前穿甲、目标护甲和正面盾牌。"
							}) : null,
							/* @__PURE__ */ (0, H.jsx)(U, {
								label: "碰撞半径",
								value: s.collisionRadius,
								help: "纸牌实际参与地形、士兵分离与冲锋触碰判定的半径。冲锋使用整段移动轨迹检测，快速交叉也会触发。"
							}),
							/* @__PURE__ */ (0, H.jsx)(U, {
								label: "当前速度",
								value: Math.round(o.speedNow),
								help: "当前军团中心速度，已经计入体力、坡度、浅滩、阵型、AI 移动倍率和英雄技能。盾墙与方阵更慢，纵列与楔形更快。"
							}),
							/* @__PURE__ */ (0, H.jsx)(U, {
								label: "质量",
								value: s.mass.toFixed(2),
								help: "冲击力=质量×双方相对速度。双方迎面冲锋时相对速度更高，同向追击时显著降低。"
							}),
							/* @__PURE__ */ (0, H.jsx)(U, {
								label: "当前稳定",
								value: Math.round(e.effectiveStability),
								help: "当前稳定=基础稳定×体力倍率×架枪倍率×队友支撑×当前阵型倍率。枪兵正面架枪提高至约 2.6 倍；盾墙、方阵更稳，松散阵和楔形更容易被冲散。"
							}),
							s.shield > 0 ? /* @__PURE__ */ (0, H.jsx)(U, {
								label: "盾牌减伤",
								value: `远${s.shield}% · 近22%`,
								help: `仅在攻击从正面 120° 内命中时生效。远程伤害乘 ${(1 - s.shield / 100).toFixed(2)}，近战伤害乘 0.78；侧面和背面攻击不减伤。`
							}) : null,
							s.range ? /* @__PURE__ */ (0, H.jsx)(U, {
								label: "有效射程",
								value: Math.round(e.effectiveRange),
								help: "基础射程加当前地形修正。处于高地且目标不在同一高地时，远程兵种有效射程提高 30%。"
							}) : null,
							s.key === "warDrum" ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
								/* @__PURE__ */ (0, H.jsx)(U, {
									label: "乐曲范围",
									value: 420,
									help: "以战鼓队中心为圆心的实时影响半径。选中战鼓队时，战场上的金色虚线圆会显示这条精确边界。"
								}),
								/* @__PURE__ */ (0, H.jsx)(U, {
									label: "重整战鼓",
									value: o.skillUses > 0 ? "本场已发动" : "待命",
									help: "每场自动发动一次：范围内尚未永久败退的友军溃逃时，立即恢复 30% 士气、停止逃跑并获得 8 秒重整保护。触发时战场顶部会显示醒目提示。"
								}),
								/* @__PURE__ */ (0, H.jsx)(U, {
									label: "命中提升",
									value: "+6",
									help: "每名位于范围内的友军独立提高近战与远程命中率；同军团位于范围外的士兵不会获得效果。"
								}),
								/* @__PURE__ */ (0, H.jsx)(U, {
									label: "攻击 / 破甲",
									value: "+2 / +2",
									help: "每名位于范围内的友军近战和远程攻击提高 2 点，破甲提高 2 点。"
								}),
								/* @__PURE__ */ (0, H.jsx)(U, {
									label: "士气减损",
									value: `-${Math.round((1 - h) * 100)}%`,
									help: "范围内友军受到伤害、阵亡冲击、侧击和包围时的士气损失按此比例降低。"
								}),
								/* @__PURE__ */ (0, H.jsx)(U, {
									label: "持续回体",
									value: "+4/秒",
									help: `范围内友军无需脱战也会持续缓慢恢复体力；停下休息时仍额外获得 ${Math.round((g - 1) * 100)}% 恢复速度。`
								})
							] }) : null,
							s.ammo ? /* @__PURE__ */ (0, H.jsx)(U, {
								label: s.key === "skirmisher" ? "剩余标枪" : s.key === "lassoCavalry" ? "剩余套索" : s.key === "ballista" ? "剩余重弩" : "剩余箭矢",
								value: `${o.ammo}/${s.ammo * s.soldiers}`,
								help: s.key === "skirmisher" ? "每名散兵独立携带 5 支标枪。全团标枪耗尽后才会改用短矛近战。" : s.key === "lassoCavalry" ? "每名骑兵独立携带 6 根套索。成功命中消耗一根，完整流程结束后有 5 秒冷却；全团套索耗尽后才会近战。" : s.key === "ballista" ? "每名炮组携带 12 枚重弩。耗尽后弩炮不会移动或进入近战。" : "每名射手独立携带 40 支箭。个人弹药耗尽或无法脱离近敌时会改用较弱近战武器。"
							}) : null,
							s.key === "lassoCavalry" ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)(U, {
								label: "套索状态",
								value: o.lassoTargetSoldierId ? o.mode === "套索脱离" ? `${o.soldiers.filter((e) => e.alive && e.lassoTargetSoldierId).length} 人反向拖离` : o.mode === "套索押送" ? `${o.soldiers.filter((e) => e.alive && e.lassoTargetSoldierId).length} 人押送友军` : o.mode === "套索围杀" ? `${o.soldiers.filter((e) => e.alive && e.lassoTargetSoldierId).length} 人各自围杀` : "寻找目标" : o.mode === "套索整备" ? "整备中" : "寻找目标",
								help: "每名骑兵预留并追踪最近的不同目标。命中者单独反向拖离；有近战友军时押送，没有友军时只攻击自己已经拖出的目标。"
							}), /* @__PURE__ */ (0, H.jsx)(U, {
								label: "本场捕获",
								value: o.lassoCaptures,
								help: "套索成功套住敌方个体的总次数。套索超距、持续时间结束或牵引者溃败后会断开；持绳者随后独立整备 5 秒。"
							})] }) : null,
							!s.range || s.baseType === "horseArcher" ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
								/* @__PURE__ */ (0, H.jsx)(U, {
									label: "相对速度",
									value: Math.round(e.impactRelativeSpeed),
									help: "相对速度=攻击者速度向量−目标速度向量的长度；迎面更高，同向更低。"
								}),
								/* @__PURE__ */ (0, H.jsx)(U, {
									label: "当前冲击力",
									value: Math.round(e.impactForce),
									help: "冲击力=质量×相对速度；达到被撞士兵的实时稳定值时会击倒并冲散。枪兵正面架枪会同时削弱骑兵或战象的冲击力并大幅提高稳定。"
								}),
								/* @__PURE__ */ (0, H.jsx)(U, {
									label: "冲锋伤害",
									value: Math.round(e.impactDamage),
									help: "冲锋伤害=兵种冲锋值×速度比例+冲击力×0.12；冲击骑兵再获得 60×速度比例，最后结算护甲与高地。"
								}),
								/* @__PURE__ */ (0, H.jsx)(U, {
									label: "蓄势完成",
									value: `${e.impactReady}/${e.alive}`,
									help: "连续移动满 3 秒且体力不低于 55%即可蓄势；所有骑兵与战象在移动期间触碰敌人都会立即结算冲撞。"
								})
							] }) : null,
							s.baseType === "cavalry" || s.baseType === "horseArcher" ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)(U, {
								label: "本轮冲击",
								value: `${o.chargeParticipantIds.length}/${Math.max(1, Math.ceil(e.alive * .75))}`,
								help: "冲击骑兵以及弹药耗尽的骑射手，至少需要 3/4 存活成员打出冲撞，才会凿穿或拉开重整。"
							}), /* @__PURE__ */ (0, H.jsx)(U, {
								label: "完成冲锋",
								value: o.chargeCycles,
								help: "已完成的集体冲锋轮数；脱离、恢复体力并重新蓄势后可再次冲锋。"
							})] }) : null
						]
					}),
					s.heroSkill ? /* @__PURE__ */ (0, H.jsxs)("div", {
						className: `hero-skill-status ${e.skillActiveRemaining > 0 ? "is-active" : ""}`,
						children: [
							/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "自动技能" }), /* @__PURE__ */ (0, H.jsx)("strong", { children: s.heroSkill.name })] }),
							/* @__PURE__ */ (0, H.jsx)("b", { children: e.skillActiveRemaining > 0 ? `生效 ${Math.ceil(e.skillActiveRemaining)} 秒` : e.skillCooldownRemaining > 0 ? `冷却 ${Math.ceil(e.skillCooldownRemaining)} 秒` : "就绪" }),
							/* @__PURE__ */ (0, H.jsx)("span", { children: s.heroSkill.effect }),
							/* @__PURE__ */ (0, H.jsx)("em", { children: s.heroSkill.trigger })
						]
					}) : null,
					s.passiveSkill ? /* @__PURE__ */ (0, H.jsxs)("div", {
						className: `hero-skill-status ${u ? "is-active" : ""}`,
						children: [
							/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "自动被动" }), /* @__PURE__ */ (0, H.jsx)("strong", { children: s.passiveSkill.name })] }),
							/* @__PURE__ */ (0, H.jsx)("b", { children: u ? "生效中" : s.passiveSkill.key === "lastStandFrenzy" ? "等待半数触发" : s.passiveSkill.key === "warDrumAura" ? "等待友军进入范围" : s.passiveSkill.key === "grandStrategy" ? "等待战斗开始" : "等待架枪" }),
							/* @__PURE__ */ (0, H.jsx)("span", { children: s.passiveSkill.effect }),
							/* @__PURE__ */ (0, H.jsx)("em", { children: s.passiveSkill.trigger })
						]
					}) : null,
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "selection-trait-skills",
						children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "固有技能" }), s.traits.map((e) => /* @__PURE__ */ (0, H.jsxs)("article", { children: [
							/* @__PURE__ */ (0, H.jsx)("b", { children: e.name }),
							/* @__PURE__ */ (0, H.jsx)("span", { children: e.effect }),
							e.trigger ? /* @__PURE__ */ (0, H.jsx)("em", { children: e.trigger }) : null
						] }, e.name))]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: `terrain-effect terrain-effect--${e.terrainTone}`,
						children: [
							/* @__PURE__ */ (0, H.jsx)("small", { children: "当前地形" }),
							/* @__PURE__ */ (0, H.jsx)("strong", { children: e.terrainName }),
							/* @__PURE__ */ (0, H.jsx)("span", { children: e.terrainDetail })
						]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "target-note",
						children: [
							/* @__PURE__ */ (0, H.jsx)("small", { children: o.moveOrder ? "当前命令" : "当前目标" }),
							/* @__PURE__ */ (0, H.jsx)("strong", { children: o.moveOrder ? `${o.moveOrderArrived ? "坚守" : "移动"} · ${Math.round(o.moveOrder.x)}, ${Math.round(o.moveOrder.y)}` : e.orderSource === "strategist" && o.strategistCommandText ? `军师令 · ${o.strategistCommandText}` : `${e.orderedTarget ? "玩家锁定 · " : ""}${e.targetName}` }),
							o.team === "player" && o.mode !== "部署" ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)("em", {
								className: "desktop-only",
								children: "右键地面移动并坚守；右键敌军或左键敌军可锁定攻击目标"
							}), /* @__PURE__ */ (0, H.jsx)("em", {
								className: "touch-only",
								children: "点地面移动并坚守；点敌军可锁定攻击目标"
							})] }) : null,
							o.mode === "溃逃" ? /* @__PURE__ */ (0, H.jsxs)("em", { children: [
								"正在溃逃 · 重整进度",
								" ",
								Math.round(o.rallyProgress / 4.5 * 100),
								"%"
							] }) : null,
							o.mode === "败退" ? /* @__PURE__ */ (0, H.jsx)("em", { children: "仅余 10% · 正在永久退出战场" }) : null,
							o.mode === "重整" ? /* @__PURE__ */ (0, H.jsx)("em", { children: "幸存者正在重整旗鼓" }) : null,
							e.orderSource === "strategist" && o.strategistCommandText ? /* @__PURE__ */ (0, H.jsxs)("em", { children: ["执行状态：", o.strategistCommandPhase === "moving" ? "正在前往战术阵位" : "已进入战术执行阶段"] }) : null,
							e.rallyProtectionRemaining > 0 ? /* @__PURE__ */ (0, H.jsxs)("em", { children: [
								"重整保护 ",
								Math.ceil(e.rallyProtectionRemaining),
								" 秒"
							] }) : null,
							o.brace ? /* @__PURE__ */ (0, H.jsx)("em", { children: "枪阵已架好" }) : null,
							!s.range && e.impactReady > 0 ? /* @__PURE__ */ (0, H.jsxs)("em", { children: [e.impactReady, " 人已蓄满冲击"] }) : null,
							s.heroRetinue === void 0 ? null : /* @__PURE__ */ (0, H.jsxs)("em", { children: [
								"主帅",
								e.commanderAlive ? "健在" : "阵亡",
								" · 亲卫",
								" ",
								e.guardCount,
								"/",
								s.heroRetinue
							] }),
							/* @__PURE__ */ (0, H.jsx)("em", { children: s.heroRetinue === void 0 ? "阵亡 75% 时溃败 · 仅余 10% 时永久退场" : "主帅与亲卫永不因士气溃逃" })
						]
					}),
					/* @__PURE__ */ (0, H.jsxs)("p", {
						className: "ai-copy",
						children: [/* @__PURE__ */ (0, H.jsx)("span", { children: "AI" }), s.ai]
					})
				]
			})
		]
	});
}
function $t({ team: e, regiments: t, result: n }) {
	let r = t.reduce((e, t) => e + t.damageDealt, 0), i = t.reduce((e, t) => e + t.kills, 0);
	return /* @__PURE__ */ (0, H.jsxs)("section", {
		className: `regiment-ledger regiment-ledger--${e}`,
		children: [/* @__PURE__ */ (0, H.jsxs)("header", {
			className: "regiment-ledger__heading",
			children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("p", {
				className: "eyebrow",
				children: e === "player" ? "蓝方" : "红方"
			}), /* @__PURE__ */ (0, H.jsx)("h2", { children: e === "player" ? "我方军团战报" : "敌方军团战报" })] }), /* @__PURE__ */ (0, H.jsxs)("span", { children: [
				"总伤害 ",
				r.toLocaleString("zh-CN"),
				" · 击杀",
				" ",
				i.toLocaleString("zh-CN")
			] })]
		}), /* @__PURE__ */ (0, H.jsx)("div", {
			className: "regiment-ledger__list",
			children: t.map((e, t) => {
				let r = v[e.type], i = n.events.filter((t) => t.sourceRegimentId === e.id || t.targetRegimentId === e.id);
				return /* @__PURE__ */ (0, H.jsxs)("details", {
					className: "regiment-report",
					children: [/* @__PURE__ */ (0, H.jsxs)("summary", { children: [
						/* @__PURE__ */ (0, H.jsxs)("div", {
							className: "regiment-result-unit",
							children: [/* @__PURE__ */ (0, H.jsx)("img", {
								src: r.image,
								alt: ""
							}), /* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsxs)("b", { children: [
								t + 1,
								". ",
								r.name
							] }), /* @__PURE__ */ (0, H.jsxs)("small", { children: [
								"幸存 ",
								e.survivors,
								"/",
								e.initialSoldiers,
								" · 伤亡 ",
								e.casualties
							] })] })]
						}),
						/* @__PURE__ */ (0, H.jsx)("div", {
							className: "regiment-report__summary-stats",
							children: e.strategistEffect ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "集中射击压制" }), /* @__PURE__ */ (0, H.jsxs)("b", { children: [e.strategistEffect.focusFireMoralePressure, " 士气"] })] }),
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "多军团合击压制" }), /* @__PURE__ */ (0, H.jsxs)("b", { children: [e.strategistEffect.meleeMoralePressure, " 士气"] })] }),
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "迫使彻底溃败" }), /* @__PURE__ */ (0, H.jsxs)("b", { children: [e.strategistEffect.routedRegiments, " 支"] })] }),
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "追歼战果" }), /* @__PURE__ */ (0, H.jsxs)("b", { children: [e.strategistEffect.pursuitKills, " 人"] })] })
							] }) : e.warDrumEffect ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "命中 +6 促成" }), /* @__PURE__ */ (0, H.jsxs)("b", { children: [e.warDrumEffect.accuracyHits, " 次命中"] })] }),
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "命中率额外伤害" }), /* @__PURE__ */ (0, H.jsx)("b", { children: e.warDrumEffect.accuracyDamage })] }),
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "命中率额外击杀" }), /* @__PURE__ */ (0, H.jsxs)("b", { children: [e.warDrumEffect.accuracyKills, " 人"] })] })
							] }) : /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "伤害" }), /* @__PURE__ */ (0, H.jsx)("b", { children: e.damageDealt.toLocaleString("zh-CN") })] }),
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "击杀" }), /* @__PURE__ */ (0, H.jsx)("b", { children: e.kills })] }),
								/* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("small", { children: "击倒" }), /* @__PURE__ */ (0, H.jsx)("b", { children: e.knockdowns })] })
							] })
						}),
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "regiment-report__toggle",
							children: "展开完整战术细节"
						})
					] }), /* @__PURE__ */ (0, H.jsxs)("div", {
						className: "regiment-report__body",
						children: [
							/* @__PURE__ */ (0, H.jsxs)("p", {
								className: "regiment-report__spotlight",
								children: [/* @__PURE__ */ (0, H.jsx)("b", { children: "本队表现" }), Mt(e, n)]
							}),
							/* @__PURE__ */ (0, H.jsx)("div", {
								className: "regiment-report__metrics",
								children: e.strategistEffect ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["指挥时间 ", /* @__PURE__ */ (0, H.jsxs)("b", { children: [e.strategistEffect.commandSeconds, " 秒"] })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["协调军令 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.strategistEffect.ordersIssued })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["阵型调整 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.strategistEffect.formationChanges })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["受指挥军团 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.strategistEffect.commandedRegiments })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"放弃低收益行动",
										" ",
										/* @__PURE__ */ (0, H.jsx)("b", { children: e.strategistEffect.rejectedDecisions })
									] }),
									e.strategistEffect.lastRejectedReason ? /* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"最近放弃原因",
										" ",
										/* @__PURE__ */ (0, H.jsx)("b", { children: e.strategistEffect.lastRejectedReason })
									] }) : null,
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"有效侧后合击",
										" ",
										/* @__PURE__ */ (0, H.jsxs)("b", { children: [
											e.strategistEffect.flankCompletions,
											"/",
											e.strategistEffect.flankOrders
										] })
									] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["背后命中 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.strategistEffect.rearHits })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"集中射击",
										" ",
										/* @__PURE__ */ (0, H.jsxs)("b", { children: [e.strategistEffect.focusFireHits, " 次"] })
									] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"集中射击额外士气压制",
										" ",
										/* @__PURE__ */ (0, H.jsx)("b", { children: e.strategistEffect.focusFireMoralePressure })
									] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"多军团合击额外士气压制",
										" ",
										/* @__PURE__ */ (0, H.jsx)("b", { children: e.strategistEffect.meleeMoralePressure })
									] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"总额外士气压制",
										" ",
										/* @__PURE__ */ (0, H.jsx)("b", { children: e.strategistEffect.moralePressure })
									] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"迫使彻底溃败",
										" ",
										/* @__PURE__ */ (0, H.jsxs)("b", { children: [e.strategistEffect.routedRegiments, " 支"] })
									] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"追歼溃兵",
										" ",
										/* @__PURE__ */ (0, H.jsxs)("b", { children: [
											e.strategistEffect.pursuitKills,
											"/",
											e.strategistEffect.pursuitOrders
										] })
									] })
								] }) : e.warDrumEffect ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"+6 命中促成的额外命中",
										" ",
										/* @__PURE__ */ (0, H.jsx)("b", { children: e.warDrumEffect.accuracyHits })
									] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"这些命中实际造成伤害",
										" ",
										/* @__PURE__ */ (0, H.jsx)("b", { children: e.warDrumEffect.accuracyDamage })
									] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: [
										"这些命中实际造成击杀",
										" ",
										/* @__PURE__ */ (0, H.jsx)("b", { children: e.warDrumEffect.accuracyKills })
									] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["兵员覆盖秒 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.warDrumEffect.coveredSoldierSeconds })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["受益军团 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.warDrumEffect.supportedRegiments })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["额外恢复体力 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.warDrumEffect.staminaRestored })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["减免受击士气损失 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.warDrumEffect.moralePreserved })] })
								] }) : /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["冲锋命中 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.chargeImpacts })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["完整冲锋 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.chargeCycles })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["攻击尝试 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.attackAttempts })] }),
									/* @__PURE__ */ (0, H.jsxs)("span", { children: ["发射投射物 ", /* @__PURE__ */ (0, H.jsx)("b", { children: e.shotsFired })] })
								] })
							}),
							/* @__PURE__ */ (0, H.jsxs)("div", {
								className: "regiment-report__columns",
								children: [/* @__PURE__ */ (0, H.jsxs)("section", { children: [/* @__PURE__ */ (0, H.jsx)("h4", { children: "伤害与击杀去向" }), e.damageTargets.length ? e.damageTargets.map((e) => /* @__PURE__ */ (0, H.jsxs)("p", { children: [/* @__PURE__ */ (0, H.jsx)("b", { children: v[e.type].name }), /* @__PURE__ */ (0, H.jsxs)("span", { children: [
									e.damage.toLocaleString("zh-CN"),
									" 伤害 · 击杀 ",
									e.kills
								] })] }, e.regimentId)) : /* @__PURE__ */ (0, H.jsx)("p", {
									className: "is-empty",
									children: "没有形成有效伤害。"
								})] }), /* @__PURE__ */ (0, H.jsxs)("section", { children: [/* @__PURE__ */ (0, H.jsx)("h4", { children: "本队阵亡来源" }), e.lossSources.length ? e.lossSources.map((e) => /* @__PURE__ */ (0, H.jsxs)("p", { children: [/* @__PURE__ */ (0, H.jsx)("b", { children: v[e.type].name }), /* @__PURE__ */ (0, H.jsxs)("span", { children: [
									"造成 ",
									e.kills,
									" 人阵亡"
								] })] }, e.regimentId)) : /* @__PURE__ */ (0, H.jsx)("p", {
									className: "is-empty",
									children: "没有已记录的敌方击杀来源。"
								})] })]
							}),
							/* @__PURE__ */ (0, H.jsxs)("section", {
								className: "regiment-report__timeline",
								children: [/* @__PURE__ */ (0, H.jsx)("h4", { children: "关键行动时间线" }), i.length ? i.map((e) => /* @__PURE__ */ (0, H.jsxs)("p", { children: [/* @__PURE__ */ (0, H.jsxs)("time", { children: [
									Math.floor(e.time / 60),
									":",
									Math.floor(e.time % 60).toString().padStart(2, "0")
								] }), /* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("b", { children: e.headline }), /* @__PURE__ */ (0, H.jsx)("small", { children: e.detail })] })] }, e.id)) : /* @__PURE__ */ (0, H.jsx)("p", {
									className: "is-empty",
									children: "本队没有触发冲锋、枪阵反击、背后射击、侧后突袭或溃逃等关键事件。"
								})]
							})
						]
					})]
				}, e.id);
			})
		})]
	});
}
function en() {
	let [e, t] = (0, l.useState)("menu"), [n, r] = (0, l.useState)("campaign"), [i, a] = (0, l.useState)(0), [o, s] = (0, l.useState)(1200), [c, d] = (0, l.useState)([]), [f, p] = (0, l.useState)(73421), [m, h] = (0, l.useState)(), [g, y] = (0, l.useState)("river"), [b, x] = (0, l.useState)(), [S, C] = (0, l.useState)(), [ie, ae] = (0, l.useState)("all"), [oe, se] = (0, l.useState)("recruit"), [O, k] = (0, l.useState)("player"), [ce, le] = (0, l.useState)(!1), [ue, de] = (0, l.useState)(() => Wt(Vt)), [A, j] = (0, l.useState)(() => Wt(Ht)), [M, fe] = (0, l.useState)(), [pe, me] = (0, l.useState)(!1), [he, ge] = (0, l.useState)(), [_e, ve] = (0, l.useState)(), [ye, be] = (0, l.useState)([]), [N, xe] = (0, l.useState)(), [Se, Ce] = (0, l.useState)(!1), [P, F] = (0, l.useState)(1), [I, we] = (0, l.useState)(!1), [Te, Ee] = (0, l.useState)(), De = (0, l.useRef)(null);
	(0, l.useEffect)(() => {
		try {
			let e = localStorage.getItem("paper-war-campaign");
			e && Ee(JSON.parse(e));
		} catch {
			localStorage.removeItem("paper-war-campaign");
		}
	}, []), (0, l.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [e]), (0, l.useEffect)(() => {
		if (e !== "battlefield") return;
		let t = document.body.style.overflow;
		return document.body.style.overflow = "hidden", () => {
			document.body.style.overflow = t;
		};
	}, [e]), (0, l.useEffect)(() => {
		if (n !== "campaign" || e === "menu" || !c.length) return;
		let t = {
			stage: i,
			coins: o,
			army: c,
			campaignSeed: f
		};
		localStorage.setItem("paper-war-campaign", JSON.stringify(t)), Ee(t);
	}, [
		n,
		e,
		i,
		o,
		c,
		f
	]);
	let Oe = c.find((e) => e.id === m), ke = (0, l.useMemo)(() => ne(c), [c]), Ae = (0, l.useMemo)(() => N ? Nt(N) : [], [N]), je = (0, l.useMemo)(() => Gt(ue), [ue]), Me = (0, l.useMemo)(() => Gt(A), [A]), Ne = b, Pe = _.filter((e) => Pt.find((e) => e.key === ie).units.includes(e)), Fe = () => {
		se("recruit"), ae("all");
		let e = Math.floor(Date.now() % 1e6);
		r("campaign"), a(0), s(1200), d([]), p(e), h(void 0), t("builder"), localStorage.removeItem("paper-war-campaign");
	}, Ie = () => {
		Te && (r("campaign"), a(Te.stage), s(Te.coins), d(Te.army), p(Te.campaignSeed), t("builder"));
	}, Le = (e) => {
		let t = v[e];
		if (o < t.cost || c.length >= 16) return;
		let n = E(e);
		s((e) => e - t.cost), d((e) => [...e, n]), h(n.id);
	}, Re = (e) => {
		i > 0 || (d((t) => t.filter((t) => t.id !== e.id)), s((t) => t + v[e.type].cost), m === e.id && h(void 0));
	}, ze = (e) => {
		if (!Oe) return;
		let t = Object.values(Oe.upgrades).reduce((e, t) => e + (t ?? 0), 0), n = te[e];
		t >= 3 || o < n.cost || (s((e) => e - n.cost), d((t) => t.map((t) => t.id === Oe.id ? {
			...t,
			upgrades: {
				...t.upgrades,
				[e]: (t.upgrades[e] ?? 0) + 1
			}
		} : t)));
	}, Be = () => {
		if (!c.length) return;
		le(!1);
		let e = Bt[i], n = f + i * 9173;
		r("campaign"), fe({
			key: `campaign-${i}-${n}-${c.length}`,
			mapKey: e,
			playerArmy: c,
			enemyArmy: re(T[i], e, n),
			seed: n,
			enemyStatMultiplier: i === 7 ? 1.15 : 1
		}), me(!1), Ce(!1), F(1), we(!1), ge(void 0), ve(void 0), be([]), t("battlefield");
	}, Ve = (e) => _.reduce((t, n) => t + e[n], 0), He = (e, t, n) => {
		(e === "player" ? de : j)((e) => {
			let r = Wt(e);
			return n > 0 && Ve(e) >= 16 || n > 0 && t === "strategist" && e.strategist >= 1 ? e : (r[t] = Math.max(0, Math.min(16, r[t] + n)), r);
		});
	}, Ue = (e) => {
		(e === "player" ? de : j)(Wt(ee));
	}, L = () => {
		if (le(!1), !Ve(ue) || !Ve(A)) return;
		let e = Math.floor(Date.now() % 1e6);
		r("sandbox"), fe({
			key: `sandbox-${e}`,
			mapKey: g,
			playerArmy: D(ue, `sandbox-player-${e}`),
			enemyArmy: D(A, `sandbox-enemy-${e}`),
			seed: e,
			enemyStatMultiplier: 1
		}), me(!1), Ce(!1), F(1), we(!1), ge(void 0), ve(void 0), be([]), t("battlefield");
	}, We = (0, l.useCallback)((e) => {
		xe(e), t("result");
	}, []), Ge = (0, l.useCallback)((e) => {
		ge(e);
	}, []), R = (0, l.useCallback)((e) => {
		ve(e);
	}, []), z = (0, l.useCallback)((e) => {
		be(e);
	}, []), B = () => {
		De.current?.startBattle(), me(!0);
	}, Ke = () => {
		Ce(De.current?.togglePause() ?? !1);
	}, qe = (e) => {
		F(e), De.current?.setSpeed(e);
	}, Je = (e) => {
		De.current?.zoomBy(e);
	};
	return /* @__PURE__ */ (0, H.jsxs)("main", {
		className: "game-shell",
		children: [
			e === "menu" ? /* @__PURE__ */ (0, H.jsxs)("section", {
				className: "menu-screen",
				children: [
					/* @__PURE__ */ (0, H.jsx)("img", {
						className: "menu-screen__background",
						src: u("concepts/formation.webp"),
						alt: ""
					}),
					/* @__PURE__ */ (0, H.jsx)("div", { className: "menu-wash" }),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "menu-card",
						children: [
							/* @__PURE__ */ (0, H.jsx)("p", {
								className: "eyebrow",
								children: "一个写在旧本子上的自动战争游戏"
							}),
							/* @__PURE__ */ (0, H.jsx)("h1", { children: "纸上军阵" }),
							/* @__PURE__ */ (0, H.jsx)("p", {
								className: "menu-card__lead",
								children: "买下纸片兵牌，拖到本子上排好队形，然后松开双手看他们自己打。 地形、朝向、碰撞、命中与每一支箭都会真实参与计算。"
							}),
							/* @__PURE__ */ (0, H.jsxs)("div", {
								className: "menu-actions",
								children: [
									/* @__PURE__ */ (0, H.jsx)("button", {
										className: "paper-button paper-button--primary",
										onClick: Fe,
										children: "开始八关闯关"
									}),
									Te ? /* @__PURE__ */ (0, H.jsxs)("button", {
										className: "paper-button",
										onClick: Ie,
										children: [
											"继续第 ",
											Te.stage + 1,
											" 关"
										]
									}) : null,
									/* @__PURE__ */ (0, H.jsx)("button", {
										className: "paper-button",
										onClick: () => {
											r("sandbox"), t("sandbox");
										},
										children: "打开沙盒"
									})
								]
							}),
							/* @__PURE__ */ (0, H.jsxs)("div", {
								className: "menu-features",
								children: [
									/* @__PURE__ */ (0, H.jsx)("span", { children: "十一类基础兵种" }),
									/* @__PURE__ */ (0, H.jsx)("span", { children: "八张地形图" }),
									/* @__PURE__ */ (0, H.jsx)("span", { children: "纯自动战斗" }),
									/* @__PURE__ */ (0, H.jsx)("span", { children: "实时弹道检视" })
								]
							})
						]
					})
				]
			}) : null,
			e === "builder" ? /* @__PURE__ */ (0, H.jsxs)("section", {
				className: `paper-page builder-screen builder-screen--${oe}`,
				children: [
					/* @__PURE__ */ (0, H.jsxs)("header", {
						className: "page-header",
						children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [
							/* @__PURE__ */ (0, H.jsx)("button", {
								className: "text-button",
								onClick: () => t("menu"),
								children: "← 返回封面"
							}),
							/* @__PURE__ */ (0, H.jsx)("p", {
								className: "eyebrow",
								children: "闯关模式 · 每战自动补满人数"
							}),
							/* @__PURE__ */ (0, H.jsxs)("h1", { children: [
								"第 ",
								i + 1,
								" / 8 战 · 组建军阵"
							] })
						] }), /* @__PURE__ */ (0, H.jsxs)("div", {
							className: "budget-note",
							children: [
								/* @__PURE__ */ (0, H.jsx)("small", { children: "可用经费" }),
								/* @__PURE__ */ (0, H.jsx)("strong", { children: o }),
								/* @__PURE__ */ (0, H.jsxs)("span", { children: ["军团价值 ", ke] })
							]
						})]
					}),
					/* @__PURE__ */ (0, H.jsx)("div", {
						className: "chapter-line",
						children: T.map((e, t) => /* @__PURE__ */ (0, H.jsx)("span", {
							className: t < i ? "is-done" : t === i ? "is-current" : "",
							children: t + 1
						}, e))
					}),
					/* @__PURE__ */ (0, H.jsxs)("nav", {
						className: "mobile-setup-tabs",
						"aria-label": "军队管理",
						children: [/* @__PURE__ */ (0, H.jsx)("button", {
							"aria-pressed": oe === "recruit",
							onClick: () => se("recruit"),
							children: "招募兵种"
						}), /* @__PURE__ */ (0, H.jsxs)("button", {
							"aria-pressed": oe === "roster",
							onClick: () => se("roster"),
							children: [
								"我的军队 · ",
								c.length,
								"/16"
							]
						})]
					}),
					/* @__PURE__ */ (0, H.jsx)("div", {
						className: "recruit-filters",
						children: /* @__PURE__ */ (0, H.jsx)(Ft, {
							value: ie,
							onChange: ae
						})
					}),
					/* @__PURE__ */ (0, H.jsx)("div", {
						className: "unit-catalogue",
						children: Pe.filter((e) => e !== "strategist").map((e) => /* @__PURE__ */ (0, H.jsx)(Yt, {
							type: e,
							action: () => Le(e),
							disabled: o < v[e].cost || c.length >= 16
						}, e))
					}),
					/* @__PURE__ */ (0, H.jsxs)("section", {
						className: "roster-section",
						children: [
							/* @__PURE__ */ (0, H.jsxs)("div", {
								className: "section-heading",
								children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("p", {
									className: "eyebrow",
									children: "你的纸片军团"
								}), /* @__PURE__ */ (0, H.jsx)("h2", { children: "选择一队进行强化" })] }), /* @__PURE__ */ (0, H.jsxs)("span", { children: [c.length, "/16 个军团"] })]
							}),
							/* @__PURE__ */ (0, H.jsx)(Xt, {
								army: c,
								selectedId: m,
								onSelect: h,
								onRemove: i === 0 ? Re : void 0
							}),
							/* @__PURE__ */ (0, H.jsx)("div", {
								className: "upgrade-row",
								children: Object.keys(te).map((e) => {
									let t = te[e], n = Oe ? Object.values(Oe.upgrades).reduce((e, t) => e + (t ?? 0), 0) : 0;
									return /* @__PURE__ */ (0, H.jsxs)("button", {
										className: "upgrade-card",
										disabled: !Oe || o < t.cost || n >= 3,
										onClick: () => ze(e),
										children: [
											/* @__PURE__ */ (0, H.jsx)("b", { children: t.name }),
											/* @__PURE__ */ (0, H.jsx)("span", { children: t.summary }),
											/* @__PURE__ */ (0, H.jsx)("small", { children: t.cost })
										]
									}, e);
								})
							})
						]
					}),
					/* @__PURE__ */ (0, H.jsxs)("footer", {
						className: "sticky-action",
						children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [
							/* @__PURE__ */ (0, H.jsxs)("b", { children: ["下一战：", w[Bt[i]].name] }),
							/* @__PURE__ */ (0, H.jsxs)("span", {
								className: "mobile-budget",
								children: [
									"经费 ",
									o,
									" · 已编入 ",
									c.length,
									"/16 队"
								]
							}),
							/* @__PURE__ */ (0, H.jsxs)("span", { children: [
								"敌军预算 ",
								T[i],
								i === 7 ? " · 首领属性 +15%" : ""
							] })
						] }), /* @__PURE__ */ (0, H.jsx)("button", {
							className: "paper-button paper-button--primary",
							disabled: !c.length,
							onClick: Be,
							children: "进入布阵"
						})]
					})
				]
			}) : null,
			e === "sandbox" ? /* @__PURE__ */ (0, H.jsxs)("section", {
				className: `paper-page sandbox-screen sandbox-screen--${O}`,
				children: [
					/* @__PURE__ */ (0, H.jsxs)("header", {
						className: "page-header",
						children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [
							/* @__PURE__ */ (0, H.jsx)("button", {
								className: "text-button",
								onClick: () => t("menu"),
								children: "← 返回封面"
							}),
							/* @__PURE__ */ (0, H.jsx)("p", {
								className: "eyebrow",
								children: "沙盒模式 · 经费 ∞ · 双方都可拖动"
							}),
							/* @__PURE__ */ (0, H.jsx)("h1", { children: "自由配置遭遇战" })
						] }), /* @__PURE__ */ (0, H.jsxs)("div", {
							className: "budget-note budget-note--infinite",
							children: [
								/* @__PURE__ */ (0, H.jsx)("small", { children: "经费" }),
								/* @__PURE__ */ (0, H.jsx)("strong", { children: "∞" }),
								/* @__PURE__ */ (0, H.jsx)("span", { children: "每方最多 16 个军团" })
							]
						})]
					}),
					/* @__PURE__ */ (0, H.jsxs)("label", {
						className: "mobile-map-select",
						children: [
							"战场",
							/* @__PURE__ */ (0, H.jsx)("select", {
								value: g,
								onChange: (e) => y(e.target.value),
								children: Object.keys(w).map((e) => /* @__PURE__ */ (0, H.jsx)("option", {
									value: e,
									children: w[e].name
								}, e))
							}),
							/* @__PURE__ */ (0, H.jsx)("small", { children: w[g].subtitle })
						]
					}),
					/* @__PURE__ */ (0, H.jsx)("div", {
						className: "map-picker",
						children: Object.keys(w).map((e) => /* @__PURE__ */ (0, H.jsxs)("button", {
							className: `map-card ${g === e ? "is-selected" : ""}`,
							onClick: () => y(e),
							children: [/* @__PURE__ */ (0, H.jsx)(Rt, { mapKey: e }), /* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("b", { children: w[e].name }), /* @__PURE__ */ (0, H.jsx)("small", { children: w[e].subtitle })] })]
						}, e))
					}),
					/* @__PURE__ */ (0, H.jsxs)("nav", {
						className: "mobile-setup-tabs",
						"aria-label": "选择配置阵营",
						children: [/* @__PURE__ */ (0, H.jsxs)("button", {
							"aria-pressed": O === "player",
							onClick: () => k("player"),
							children: [
								"蓝方 · ",
								Ve(ue),
								"/16"
							]
						}), /* @__PURE__ */ (0, H.jsxs)("button", {
							"aria-pressed": O === "enemy",
							onClick: () => k("enemy"),
							children: [
								"红方 · ",
								Ve(A),
								"/16"
							]
						})]
					}),
					/* @__PURE__ */ (0, H.jsx)(Ft, {
						value: ie,
						onChange: ae
					}),
					/* @__PURE__ */ (0, H.jsx)("div", {
						className: "sandbox-columns",
						children: ["player", "enemy"].map((e) => {
							let t = e === "player" ? ue : A;
							return /* @__PURE__ */ (0, H.jsxs)("section", {
								className: `army-config army-config--${e}`,
								children: [/* @__PURE__ */ (0, H.jsxs)("div", {
									className: "section-heading",
									children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("p", {
										className: "eyebrow",
										children: e === "player" ? "蓝方" : "红方"
									}), /* @__PURE__ */ (0, H.jsx)("h2", { children: e === "player" ? "玩家军队" : "电脑军队" })] }), /* @__PURE__ */ (0, H.jsxs)("div", {
										className: "army-config__actions",
										children: [/* @__PURE__ */ (0, H.jsxs)("span", { children: [Ve(t), "/16"] }), /* @__PURE__ */ (0, H.jsx)("button", {
											className: "reset-army-button",
											disabled: !Ve(t),
											onClick: () => Ue(e),
											children: "清空全部"
										})]
									})]
								}), Pe.map((n) => /* @__PURE__ */ (0, H.jsxs)("div", {
									className: `count-row ${Ne === `${e}-${n}` ? "is-details-open" : ""}`,
									onPointerEnter: (t) => {
										t.pointerType === "mouse" && x(`${e}-${n}`);
									},
									onPointerLeave: (t) => {
										t.pointerType === "mouse" && x((t) => t === `${e}-${n}` ? void 0 : t);
									},
									children: [
										/* @__PURE__ */ (0, H.jsx)("img", {
											src: v[n].image,
											alt: ""
										}),
										/* @__PURE__ */ (0, H.jsxs)("button", {
											className: "unit-info-button",
											onClick: () => C(n),
											"aria-label": `查看${v[n].name}详情`,
											"aria-haspopup": "dialog",
											children: [/* @__PURE__ */ (0, H.jsx)("b", { children: v[n].name }), /* @__PURE__ */ (0, H.jsxs)("small", { children: [
												v[n].soldiers,
												" 人/队 · ",
												v[n].cost,
												" 军力"
											] })]
										}),
										/* @__PURE__ */ (0, H.jsx)("button", {
											"aria-label": `减少一队${v[n].name}`,
											disabled: t[n] === 0,
											onClick: () => He(e, n, -1),
											children: "−"
										}),
										/* @__PURE__ */ (0, H.jsx)("strong", { children: t[n] }),
										/* @__PURE__ */ (0, H.jsx)("button", {
											"aria-label": `增加一队${v[n].name}`,
											disabled: Ve(t) >= 16 || n === "strategist" && t.strategist >= 1,
											onClick: () => He(e, n, 1),
											children: "+"
										}),
										/* @__PURE__ */ (0, H.jsx)(qt, {
											type: n,
											id: `unit-config-${e}-${n}`
										})
									]
								}, n))]
							}, e);
						})
					}),
					/* @__PURE__ */ (0, H.jsx)(Kt, {
						player: je,
						enemy: Me
					}),
					/* @__PURE__ */ (0, H.jsxs)("footer", {
						className: "sticky-action",
						children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [
							/* @__PURE__ */ (0, H.jsx)("b", { children: w[g].name }),
							/* @__PURE__ */ (0, H.jsxs)("span", {
								className: "mobile-budget",
								children: [
									"蓝方 ",
									je,
									" · 红方 ",
									Me,
									" 军力"
								]
							}),
							/* @__PURE__ */ (0, H.jsx)("span", { children: w[g].notes.join(" · ") })
						] }), /* @__PURE__ */ (0, H.jsx)("button", {
							className: "paper-button paper-button--primary",
							disabled: !Ve(ue) || !Ve(A),
							onClick: L,
							children: "进入双方布阵"
						})]
					})
				]
			}) : null,
			e === "battlefield" && M ? /* @__PURE__ */ (0, H.jsxs)("section", {
				className: "battle-screen",
				children: [
					/* @__PURE__ */ (0, H.jsxs)("header", {
						className: "battle-toolbar",
						children: [
							/* @__PURE__ */ (0, H.jsxs)("div", {
								className: "battle-title",
								children: [/* @__PURE__ */ (0, H.jsx)("button", {
									className: "icon-button",
									onClick: () => {
										me(!1), Ce(!1), ge(void 0), ve(void 0), be([]), t("menu");
									},
									"aria-label": "返回主页",
									title: "返回主页",
									children: "←"
								}), /* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("p", {
									className: "eyebrow",
									children: pe ? "自动战斗中" : "战前布阵"
								}), /* @__PURE__ */ (0, H.jsx)("h1", { children: w[M.mapKey].name })] })]
							}),
							_e ? /* @__PURE__ */ (0, H.jsx)(zt, { overview: _e }) : null,
							/* @__PURE__ */ (0, H.jsxs)("div", {
								className: "toolbar-actions",
								children: [
									/* @__PURE__ */ (0, H.jsxs)("button", {
										className: I ? "is-active" : "",
										onClick: () => {
											we(De.current?.toggleInspect() ?? !1);
										},
										title: "显示地形区域、纸片障碍边界、选中军团包围盒、冲击力和弓箭弹道",
										children: [I ? "关闭检视" : "检视", /* @__PURE__ */ (0, H.jsx)("span", {
											className: "desktop-only",
											children: " I"
										})]
									}),
									/* @__PURE__ */ (0, H.jsx)("button", {
										className: "touch-only",
										onClick: () => Je(.8),
										"aria-label": "缩小战场",
										children: "−"
									}),
									/* @__PURE__ */ (0, H.jsx)("button", {
										className: "touch-only",
										onClick: () => Je(1.25),
										"aria-label": "放大战场",
										children: "+"
									}),
									/* @__PURE__ */ (0, H.jsx)("button", {
										className: "touch-only",
										onClick: () => De.current?.resetCamera(),
										"aria-label": "全图视野",
										children: "全图"
									}),
									pe ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
										/* @__PURE__ */ (0, H.jsxs)("button", {
											className: Se ? "is-active" : "",
											onClick: Ke,
											children: [Se ? "继续" : "暂停", /* @__PURE__ */ (0, H.jsx)("span", {
												className: "desktop-only",
												children: " Space"
											})]
										}),
										/* @__PURE__ */ (0, H.jsxs)("button", {
											className: "touch-only speed-cycle",
											onClick: () => qe(P === 3 ? 1 : P + 1),
											"aria-label": `当前${P}倍速，点击切换`,
											children: [P, "×"]
										}),
										[
											1,
											2,
											3
										].map((e) => /* @__PURE__ */ (0, H.jsxs)("button", {
											className: `desktop-only ${P === e ? "is-active" : ""}`,
											onClick: () => qe(e),
											children: [e, "×"]
										}, e))
									] }) : /* @__PURE__ */ (0, H.jsx)("button", {
										className: "start-battle-button",
										onClick: B,
										disabled: !ce,
										children: ce ? "开战" : "载入中"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "battle-layout",
						children: [/* @__PURE__ */ (0, H.jsxs)("div", {
							className: "canvas-wrap",
							children: [/* @__PURE__ */ (0, H.jsx)(kt, {
								ref: De,
								scenarioKey: M.key,
								mapKey: M.mapKey,
								playerArmy: M.playerArmy,
								enemyArmy: M.enemyArmy,
								seed: M.seed,
								allowEnemyDeployment: n === "sandbox",
								enemyStatMultiplier: M.enemyStatMultiplier,
								onSelection: Ge,
								onOverview: R,
								onEvents: z,
								onEnd: We,
								onAssetsReady: le
							}, M.key), /* @__PURE__ */ (0, H.jsxs)("details", {
								className: "camera-hint",
								children: [/* @__PURE__ */ (0, H.jsx)("summary", { children: "操作说明" }), /* @__PURE__ */ (0, H.jsxs)("div", { children: [
									pe ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
										/* @__PURE__ */ (0, H.jsx)("span", {
											className: "desktop-only",
											children: "左键选军团 · 右键地面移动 · 右键敌军攻击"
										}),
										/* @__PURE__ */ (0, H.jsx)("span", {
											className: "touch-only",
											children: "点己方军团，再点地面移动或点敌军攻击"
										}),
										/* @__PURE__ */ (0, H.jsx)("span", {
											className: "touch-only",
											children: "再点已选军团或点“取消选择”即可取消"
										}),
										/* @__PURE__ */ (0, H.jsx)("span", {
											className: "touch-only",
											children: "拖空白处平移 · 双指缩放 · 点“全图”复位"
										})
									] }) : /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
										/* @__PURE__ */ (0, H.jsx)("span", { children: "拖动兵牌布阵 · 可重叠" }),
										n === "sandbox" ? /* @__PURE__ */ (0, H.jsx)("span", { children: "拖动纸片障碍调整地图" }) : null,
										/* @__PURE__ */ (0, H.jsx)("span", { children: "拖黄色圆点调朝向" }),
										/* @__PURE__ */ (0, H.jsx)("span", {
											className: "touch-only",
											children: "拖空白处平移 · 双指缩放 · 点“全图”复位"
										})
									] }),
									/* @__PURE__ */ (0, H.jsx)("span", {
										className: "desktop-only",
										children: "WASD / 中键移动镜头"
									}),
									/* @__PURE__ */ (0, H.jsx)("span", {
										className: "desktop-only",
										children: "滚轮缩放"
									}),
									/* @__PURE__ */ (0, H.jsx)("span", {
										className: "touch-only",
										children: "横屏可获得更宽的战场视野"
									})
								] })]
							})]
						}), /* @__PURE__ */ (0, H.jsx)(Qt, {
							selection: he,
							events: ye,
							onFormationChange: (e) => {
								De.current?.setFormation(e);
							},
							onDeselect: () => {
								De.current?.clearSelection();
							}
						}, he?.regiment.id ?? "no-selection")]
					}),
					/* @__PURE__ */ (0, H.jsxs)("footer", {
						className: "terrain-notes",
						children: [w[M.mapKey].notes.map((e) => /* @__PURE__ */ (0, H.jsx)("span", { children: e }, e)), /* @__PURE__ */ (0, H.jsx)("b", { children: "移动命令会持续坚守目的地；阵型会实际改变速度、稳定、远程命中与骑兵冲击。" })]
					})
				]
			}) : null,
			e === "result" && N ? /* @__PURE__ */ (0, H.jsxs)("section", {
				className: "result-screen",
				children: [/* @__PURE__ */ (0, H.jsx)("img", {
					className: "result-screen__background",
					src: M?.mapKey === "river" ? u("concepts/river-battle.webp") : u("concepts/village-battle.webp"),
					alt: ""
				}), /* @__PURE__ */ (0, H.jsxs)("div", {
					className: "result-card",
					children: [
						/* @__PURE__ */ (0, H.jsxs)("div", {
							className: "result-heading",
							children: [
								/* @__PURE__ */ (0, H.jsx)("p", {
									className: "eyebrow",
									children: N.winner === "player" ? "蓝方守住了这一页" : N.winner === "enemy" ? "红方占领了这一页" : "墨水未干，胜负难分"
								}),
								/* @__PURE__ */ (0, H.jsx)("h1", { children: N.winner === "player" ? "胜利" : N.winner === "enemy" ? "战败" : "平局" }),
								/* @__PURE__ */ (0, H.jsx)("span", { children: "逐兵团战报 · 所有数值均来自本场实际交战" })
							]
						}),
						/* @__PURE__ */ (0, H.jsxs)("div", {
							className: "result-stats",
							children: [
								/* @__PURE__ */ (0, H.jsx)(Jt, {
									label: "用时",
									value: Ut(N.duration)
								}),
								/* @__PURE__ */ (0, H.jsx)(Jt, {
									label: "我方剩余价值",
									value: N.playerRemaining,
									tone: "blue"
								}),
								/* @__PURE__ */ (0, H.jsx)(Jt, {
									label: "敌方剩余价值",
									value: N.enemyRemaining,
									tone: "red"
								}),
								/* @__PURE__ */ (0, H.jsx)(Jt, {
									label: "我方击杀",
									value: N.playerKills,
									tone: "blue"
								}),
								/* @__PURE__ */ (0, H.jsx)(Jt, {
									label: "敌方击杀",
									value: N.enemyKills,
									tone: "red"
								})
							]
						}),
						/* @__PURE__ */ (0, H.jsxs)("section", {
							className: "tactical-diagnostics",
							children: [/* @__PURE__ */ (0, H.jsxs)("header", { children: [/* @__PURE__ */ (0, H.jsx)("p", {
								className: "eyebrow",
								children: "自动战术复盘"
							}), /* @__PURE__ */ (0, H.jsx)("h2", { children: "这场战斗最值得记住的三件事" })] }), /* @__PURE__ */ (0, H.jsx)("div", { children: Ae.map((e) => /* @__PURE__ */ (0, H.jsxs)("article", {
								className: `tactical-diagnostic tactical-diagnostic--${e.tone}`,
								children: [/* @__PURE__ */ (0, H.jsx)("b", { children: e.title }), /* @__PURE__ */ (0, H.jsx)("p", { children: e.detail })]
							}, e.title)) })]
						}),
						/* @__PURE__ */ (0, H.jsxs)("div", {
							className: "battle-ledgers",
							children: [/* @__PURE__ */ (0, H.jsx)($t, {
								team: "player",
								result: N,
								regiments: N.regiments.filter((e) => e.team === "player")
							}), /* @__PURE__ */ (0, H.jsx)($t, {
								team: "enemy",
								result: N,
								regiments: N.regiments.filter((e) => e.team === "enemy")
							})]
						}),
						n === "campaign" && N.winner === "player" && i < 7 ? /* @__PURE__ */ (0, H.jsxs)("div", {
							className: "reward-note",
							children: [/* @__PURE__ */ (0, H.jsx)("b", { children: "战后补给" }), /* @__PURE__ */ (0, H.jsx)("span", { children: "全部军团自动补满，并获得 400 经费。" })]
						}) : null,
						/* @__PURE__ */ (0, H.jsxs)("div", {
							className: "menu-actions result-actions",
							children: [n === "campaign" ? N.winner === "player" ? /* @__PURE__ */ (0, H.jsx)("button", {
								className: "paper-button paper-button--primary",
								onClick: () => {
									if (N) {
										if (N.winner !== "player") {
											Fe();
											return;
										}
										if (i >= 7) {
											localStorage.removeItem("paper-war-campaign"), Ee(void 0), t("menu");
											return;
										}
										a((e) => e + 1), s((e) => e + 400), h(c[0]?.id), t("builder");
									}
								},
								children: i >= 7 ? "完成这一局" : "领取奖励并继续"
							}) : /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)("button", {
								className: "paper-button paper-button--primary",
								onClick: () => {
									M && (le(!1), fe({
										...M,
										key: `${M.key}-retry-${Date.now()}`
									}), me(!1), Ce(!1), F(1), we(!1), ge(void 0), ve(void 0), be([]), xe(void 0), t("battlefield"));
								},
								children: "调整布阵重试本关"
							}), /* @__PURE__ */ (0, H.jsx)("button", {
								className: "paper-button",
								onClick: Fe,
								children: "放弃进度并重新开局"
							})] }) : /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)("button", {
								className: "paper-button paper-button--primary",
								onClick: L,
								children: "同配置重赛"
							}), /* @__PURE__ */ (0, H.jsx)("button", {
								className: "paper-button",
								onClick: () => t("sandbox"),
								children: "修改配置"
							})] }), /* @__PURE__ */ (0, H.jsx)("button", {
								className: "paper-button",
								onClick: () => t("menu"),
								children: "返回封面"
							})]
						})
					]
				})]
			}) : null,
			S && /* @__PURE__ */ (0, H.jsx)(It, {
				type: S,
				onClose: () => C(void 0)
			})
		]
	});
}
//#endregion
//#region github-pages/main.tsx
for (let e of Object.values(v)) e.image = u(e.image), e.guardImage &&= u(e.guardImage);
for (let e of Object.values(w)) {
	e.image = u(e.image);
	for (let t of e.obstacles) t.image = u(t.image);
	for (let t of e.terrain ?? []) t.image &&= u(t.image);
}
var tn = document.getElementById("root");
if (!tn) throw Error("Missing GitHub Pages root element");
(0, c.createRoot)(tn).render(/* @__PURE__ */ (0, H.jsx)(en, {}));
//#endregion
