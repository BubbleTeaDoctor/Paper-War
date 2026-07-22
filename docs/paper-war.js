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
		if (h = !1, b(e), !m) if (n(c) !== null) m = !0, S || (S = !0, T());
		else {
			var t = n(l);
			t !== null && ae(x, t.startTime - e);
		}
	}
	var S = !1, C = -1, w = 5, ee = -1;
	function te() {
		return g ? !0 : !(e.unstable_now() - ee < w);
	}
	function ne() {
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
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && te());) {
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
								u !== null && ae(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? T() : S = !1;
			}
		}
	}
	var T;
	if (typeof y == "function") T = function() {
		y(ne);
	};
	else if (typeof MessageChannel < "u") {
		var re = new MessageChannel(), ie = re.port2;
		re.port1.onmessage = ne, T = function() {
			ie.postMessage(null);
		};
	} else T = function() {
		_(ne, 0);
	};
	function ae(t, n) {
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, ae(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, T()))), r;
	}, e.unstable_shouldYield = te, e.unstable_wrapCallback = function(e) {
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
	function te(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ne(e, t) {
		return te(e.type, t, e.props);
	}
	function T(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function re(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var ie = /\/+/g;
	function ae(e, t) {
		return typeof e == "object" && e && e.key != null ? re("" + e.key) : t.toString(36);
	}
	function E(e) {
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
	function oe(e, r, i, a, o) {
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
				case d: return c = e._init, oe(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ae(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(ie, "$&/") + "/"), oe(o, r, i, "", function(e) {
			return e;
		})) : o != null && (T(o) && (o = ne(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ie, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ae(a, u), c += oe(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ae(a, u++), c += oe(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return oe(E(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function se(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return oe(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ce(e) {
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
	var D = typeof reportError == "function" ? reportError : function(e) {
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
	}, O = {
		map: se,
		forEach: function(e, t, n) {
			se(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return se(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return se(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!T(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = O, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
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
		return te(e.type, i, r);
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
		return te(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = T, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ce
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
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, D);
		} catch (e) {
			D(e);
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
	var h = Object.assign, g = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), C = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), te = Symbol.for("react.suspense_list"), ne = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), re = Symbol.for("react.activity"), ie = Symbol.for("react.memo_cache_sentinel"), ae = Symbol.iterator;
	function E(e) {
		return typeof e != "object" || !e ? null : (e = ae && e[ae] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var oe = Symbol.for("react.client.reference");
	function se(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === oe ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case ee: return "Suspense";
			case te: return "SuspenseList";
			case re: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case C: return e.displayName || "Context";
			case S: return (e._context.displayName || "Context") + ".Consumer";
			case w:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case ne: return t = e.displayName || null, t === null ? se(e.type) || "Memo" : t;
			case T:
				t = e._payload, e = e._init;
				try {
					return se(e(t));
				} catch {}
		}
		return null;
	}
	var ce = Array.isArray, D = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, O = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, le = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ue = [], k = -1;
	function A(e) {
		return { current: e };
	}
	function j(e) {
		0 > k || (e.current = ue[k], ue[k] = null, k--);
	}
	function M(e, t) {
		k++, ue[k] = e.current, e.current = t;
	}
	var de = A(null), fe = A(null), pe = A(null), me = A(null);
	function he(e, t) {
		switch (M(pe, t), M(fe, e), M(de, null), t.nodeType) {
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
		j(de), M(de, e);
	}
	function ge() {
		j(de), j(fe), j(pe);
	}
	function _e(e) {
		e.memoizedState !== null && M(me, e);
		var t = de.current, n = Hd(t, e.type);
		t !== n && (M(fe, e), M(de, n));
	}
	function ve(e) {
		fe.current === e && (j(de), j(fe)), me.current === e && (j(me), Qf._currentValue = le);
	}
	var ye, be;
	function xe(e) {
		if (ye === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ye = t && t[1] || "", be = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + ye + e + be;
	}
	var N = !1;
	function P(e, t) {
		if (!e || N) return "";
		N = !0;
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
			N = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? xe(n) : "";
	}
	function F(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return xe(e.type);
			case 16: return xe("Lazy");
			case 13: return e.child !== t && t !== null ? xe("Suspense Fallback") : xe("Suspense");
			case 19: return xe("SuspenseList");
			case 0:
			case 15: return P(e.type, !1);
			case 11: return P(e.type.render, !1);
			case 1: return P(e.type, !0);
			case 31: return xe("Activity");
			default: return "";
		}
	}
	function Se(e) {
		try {
			var t = "", n = null;
			do
				t += F(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ce = Object.prototype.hasOwnProperty, we = t.unstable_scheduleCallback, Te = t.unstable_cancelCallback, Ee = t.unstable_shouldYield, De = t.unstable_requestPaint, I = t.unstable_now, Oe = t.unstable_getCurrentPriorityLevel, ke = t.unstable_ImmediatePriority, Ae = t.unstable_UserBlockingPriority, je = t.unstable_NormalPriority, Me = t.unstable_LowPriority, Ne = t.unstable_IdlePriority, Pe = t.log, Fe = t.unstable_setDisableYieldValue, Ie = null, Le = null;
	function Re(e) {
		if (typeof Pe == "function" && Fe(e), Le && typeof Le.setStrictMode == "function") try {
			Le.setStrictMode(Ie, e);
		} catch {}
	}
	var ze = Math.clz32 ? Math.clz32 : Ve, Be = Math.log, L = Math.LN2;
	function Ve(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Be(e) / L | 0) | 0;
	}
	var He = 256, Ue = 262144, We = 4194304;
	function R(e) {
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
	function Ge(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = R(n))) : i = R(o) : i = R(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = R(n))) : i = R(o)) : i = R(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Ke(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function qe(e, t) {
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
	function Je() {
		var e = We;
		return We <<= 1, !(We & 62914560) && (We = 4194304), e;
	}
	function Ye(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Xe(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Ze(e, t, n, r, i, a) {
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
		r !== 0 && Qe(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Qe(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ze(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function $e(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ze(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function et(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : tt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function tt(e) {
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
	function nt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function rt() {
		var e = O.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function it(e, t) {
		var n = O.p;
		try {
			return O.p = e, t();
		} finally {
			O.p = n;
		}
	}
	var at = Math.random().toString(36).slice(2), ot = "__reactFiber$" + at, st = "__reactProps$" + at, ct = "__reactContainer$" + at, lt = "__reactEvents$" + at, ut = "__reactListeners$" + at, dt = "__reactHandles$" + at, ft = "__reactResources$" + at, pt = "__reactMarker$" + at;
	function mt(e) {
		delete e[ot], delete e[st], delete e[lt], delete e[ut], delete e[dt];
	}
	function ht(e) {
		var t = e[ot];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[ct] || n[ot]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = df(e); e !== null;) {
					if (n = e[ot]) return n;
					e = df(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function gt(e) {
		if (e = e[ot] || e[ct]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function _t(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(s(33));
	}
	function vt(e) {
		var t = e[ft];
		return t ||= e[ft] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function yt(e) {
		e[pt] = !0;
	}
	var bt = /* @__PURE__ */ new Set(), z = {};
	function xt(e, t) {
		St(e, t), St(e + "Capture", t);
	}
	function St(e, t) {
		for (z[e] = t, e = 0; e < t.length; e++) bt.add(t[e]);
	}
	var Ct = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), wt = {}, Tt = {};
	function Et(e) {
		return Ce.call(Tt, e) ? !0 : Ce.call(wt, e) ? !1 : Ct.test(e) ? Tt[e] = !0 : (wt[e] = !0, !1);
	}
	function Dt(e, t, n) {
		if (Et(t)) if (n === null) e.removeAttribute(t);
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
	function Ot(e, t, n) {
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
	function kt(e, t, n, r) {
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
	function At(e) {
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
	function jt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Mt(e, t, n) {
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
	function Nt(e) {
		if (!e._valueTracker) {
			var t = jt(e) ? "checked" : "value";
			e._valueTracker = Mt(e, t, "" + e[t]);
		}
	}
	function Pt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = jt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function Ft(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var It = /[\n"\\]/g;
	function Lt(e) {
		return e.replace(It, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Rt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + At(t)) : e.value !== "" + At(t) && (e.value = "" + At(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : B(e, o, At(n)) : B(e, o, At(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + At(s) : e.removeAttribute("name");
	}
	function zt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Nt(e);
				return;
			}
			n = n == null ? "" : "" + At(n), t = t == null ? n : "" + At(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Nt(e);
	}
	function B(e, t, n) {
		t === "number" && Ft(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Bt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + At(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Vt(e, t, n) {
		if (t != null && (t = "" + At(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + At(n);
	}
	function Ht(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(s(92));
				if (ce(r)) {
					if (1 < r.length) throw Error(s(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = At(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Nt(e);
	}
	function Ut(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Wt = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Gt(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Wt.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Kt(e, t, n) {
		if (t != null && typeof t != "object") throw Error(s(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && Gt(e, i, r);
		} else for (var a in t) t.hasOwnProperty(a) && Gt(e, a, t[a]);
	}
	function qt(e) {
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
	var Jt = new Map([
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
	]), Yt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Xt(e) {
		return Yt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Zt() {}
	var Qt = null;
	function $t(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var en = null, tn = null;
	function nn(e) {
		var t = gt(e);
		if (t && (e = t.stateNode)) {
			var n = e[st] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Rt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Lt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[st] || null;
								if (!i) throw Error(s(90));
								Rt(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Pt(r);
					}
					break a;
				case "textarea":
					Vt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Bt(e, !!n.multiple, t, !1);
			}
		}
	}
	var rn = !1;
	function an(e, t, n) {
		if (rn) return e(t, n);
		rn = !0;
		try {
			return e(t);
		} finally {
			if (rn = !1, (en !== null || tn !== null) && (bu(), en && (t = en, e = tn, tn = en = null, nn(t), e))) for (t = 0; t < e.length; t++) nn(e[t]);
		}
	}
	function on(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[st] || null;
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
	var sn = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), cn = !1;
	if (sn) try {
		var ln = {};
		Object.defineProperty(ln, "passive", { get: function() {
			cn = !0;
		} }), window.addEventListener("test", ln, ln), window.removeEventListener("test", ln, ln);
	} catch {
		cn = !1;
	}
	var un = null, dn = null, fn = null;
	function pn() {
		if (fn) return fn;
		var e, t = dn, n = t.length, r, i = "value" in un ? un.value : un.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return fn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function mn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function hn() {
		return !0;
	}
	function gn() {
		return !1;
	}
	function _n(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? hn : gn, this.isPropagationStopped = gn, this;
		}
		return h(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = hn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = hn);
			},
			persist: function() {},
			isPersistent: hn
		}), t;
	}
	var vn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, yn = _n(vn), bn = h({}, vn, {
		view: 0,
		detail: 0
	}), xn = _n(bn), Sn, Cn, wn, Tn = h({}, bn, {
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
		getModifierState: In,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== wn && (wn && e.type === "mousemove" ? (Sn = e.screenX - wn.screenX, Cn = e.screenY - wn.screenY) : Cn = Sn = 0, wn = e), Sn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Cn;
		}
	}), En = _n(Tn), Dn = _n(h({}, Tn, { dataTransfer: 0 })), On = _n(h({}, bn, { relatedTarget: 0 })), kn = _n(h({}, vn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), An = _n(h({}, vn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), jn = _n(h({}, vn, { data: 0 })), Mn = {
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
	}, Nn = {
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
	}, Pn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Fn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Pn[e]) ? !!t[e] : !1;
	}
	function In() {
		return Fn;
	}
	var Ln = _n(h({}, bn, {
		key: function(e) {
			if (e.key) {
				var t = Mn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = mn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Nn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: In,
		charCode: function(e) {
			return e.type === "keypress" ? mn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? mn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Rn = _n(h({}, Tn, {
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
	})), zn = _n(h({}, bn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: In
	})), Bn = _n(h({}, vn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Vn = _n(h({}, Tn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Hn = _n(h({}, vn, {
		newState: 0,
		oldState: 0
	})), Un = [
		9,
		13,
		27,
		32
	], Wn = sn && "CompositionEvent" in window, Gn = null;
	sn && "documentMode" in document && (Gn = document.documentMode);
	var Kn = sn && "TextEvent" in window && !Gn, qn = sn && (!Wn || Gn && 8 < Gn && 11 >= Gn), Jn = " ", Yn = !1;
	function Xn(e, t) {
		switch (e) {
			case "keyup": return Un.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Zn(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Qn = !1;
	function $n(e, t) {
		switch (e) {
			case "compositionend": return Zn(t);
			case "keypress": return t.which === 32 ? (Yn = !0, Jn) : null;
			case "textInput": return e = t.data, e === Jn && Yn ? null : e;
			default: return null;
		}
	}
	function er(e, t) {
		if (Qn) return e === "compositionend" || !Wn && Xn(e, t) ? (e = pn(), fn = dn = un = null, Qn = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return qn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var tr = {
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
	function nr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!tr[e.type] : t === "textarea";
	}
	function rr(e, t, n, r) {
		en ? tn ? tn.push(r) : tn = [r] : en = r, t = Ed(t, "onChange"), 0 < t.length && (n = new yn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var ir = null, ar = null;
	function or(e) {
		yd(e, 0);
	}
	function sr(e) {
		if (Pt(_t(e))) return e;
	}
	function cr(e, t) {
		if (e === "change") return t;
	}
	var lr = !1;
	if (sn) {
		var ur;
		if (sn) {
			var dr = "oninput" in document;
			if (!dr) {
				var fr = document.createElement("div");
				fr.setAttribute("oninput", "return;"), dr = typeof fr.oninput == "function";
			}
			ur = dr;
		} else ur = !1;
		lr = ur && (!document.documentMode || 9 < document.documentMode);
	}
	function pr() {
		ir && (ir.detachEvent("onpropertychange", mr), ar = ir = null);
	}
	function mr(e) {
		if (e.propertyName === "value" && sr(ar)) {
			var t = [];
			rr(t, ar, e, $t(e)), an(or, t);
		}
	}
	function hr(e, t, n) {
		e === "focusin" ? (pr(), ir = t, ar = n, ir.attachEvent("onpropertychange", mr)) : e === "focusout" && pr();
	}
	function gr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return sr(ar);
	}
	function _r(e, t) {
		if (e === "click") return sr(t);
	}
	function vr(e, t) {
		if (e === "input" || e === "change") return sr(t);
	}
	function yr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var br = typeof Object.is == "function" ? Object.is : yr;
	function xr(e, t) {
		if (br(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ce.call(t, i) || !br(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Sr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Cr(e, t) {
		var n = Sr(e);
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
			n = Sr(n);
		}
	}
	function wr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? wr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Tr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Ft(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Ft(e.document);
		}
		return t;
	}
	function Er(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Dr = sn && "documentMode" in document && 11 >= document.documentMode, Or = null, kr = null, Ar = null, jr = !1;
	function Mr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		jr || Or == null || Or !== Ft(r) || (r = Or, "selectionStart" in r && Er(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Ar && xr(Ar, r) || (Ar = r, r = Ed(kr, "onSelect"), 0 < r.length && (t = new yn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Or)));
	}
	function Nr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Pr = {
		animationend: Nr("Animation", "AnimationEnd"),
		animationiteration: Nr("Animation", "AnimationIteration"),
		animationstart: Nr("Animation", "AnimationStart"),
		transitionrun: Nr("Transition", "TransitionRun"),
		transitionstart: Nr("Transition", "TransitionStart"),
		transitioncancel: Nr("Transition", "TransitionCancel"),
		transitionend: Nr("Transition", "TransitionEnd")
	}, Fr = {}, Ir = {};
	sn && (Ir = document.createElement("div").style, "AnimationEvent" in window || (delete Pr.animationend.animation, delete Pr.animationiteration.animation, delete Pr.animationstart.animation), "TransitionEvent" in window || delete Pr.transitionend.transition);
	function Lr(e) {
		if (Fr[e]) return Fr[e];
		if (!Pr[e]) return e;
		var t = Pr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Ir) return Fr[e] = t[n];
		return e;
	}
	var Rr = Lr("animationend"), zr = Lr("animationiteration"), Br = Lr("animationstart"), Vr = Lr("transitionrun"), Hr = Lr("transitionstart"), Ur = Lr("transitioncancel"), Wr = Lr("transitionend"), Gr = /* @__PURE__ */ new Map(), Kr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Kr.push("scrollEnd");
	function qr(e, t) {
		Gr.set(e, t), xt(t, [e]);
	}
	var Jr = typeof reportError == "function" ? reportError : function(e) {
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
	}, Yr = [], Xr = 0, Zr = 0;
	function Qr() {
		for (var e = Xr, t = Zr = Xr = 0; t < e;) {
			var n = Yr[t];
			Yr[t++] = null;
			var r = Yr[t];
			Yr[t++] = null;
			var i = Yr[t];
			Yr[t++] = null;
			var a = Yr[t];
			if (Yr[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && ni(n, i, a);
		}
	}
	function $r(e, t, n, r) {
		Yr[Xr++] = e, Yr[Xr++] = t, Yr[Xr++] = n, Yr[Xr++] = r, Zr |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function ei(e, t, n, r) {
		return $r(e, t, n, r), ri(e);
	}
	function ti(e, t) {
		return $r(e, null, null, t), ri(e);
	}
	function ni(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ze(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ri(e) {
		if (50 < du) throw du = 0, fu = null, Error(s(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var ii = {};
	function ai(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function oi(e, t, n, r) {
		return new ai(e, t, n, r);
	}
	function si(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function ci(e, t) {
		var n = e.alternate;
		return n === null ? (n = oi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function li(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function ui(e, t, n, r, i, a) {
		var o = 0;
		if (r = e, typeof e == "function") si(e) && (o = 1);
		else if (typeof e == "string") o = Uf(e, n, de.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case re: return e = oi(31, n, t, i), e.elementType = re, e.lanes = a, e;
			case y: return di(n.children, i, a, t);
			case b:
				o = 8, i |= 24;
				break;
			case x: return e = oi(12, n, t, i | 2), e.elementType = x, e.lanes = a, e;
			case ee: return e = oi(13, n, t, i), e.elementType = ee, e.lanes = a, e;
			case te: return e = oi(19, n, t, i), e.elementType = te, e.lanes = a, e;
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
					case ne:
						o = 14;
						break a;
					case T:
						o = 16, r = null;
						break a;
				}
				o = 29, n = Error(s(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = oi(o, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function di(e, t, n, r) {
		return e = oi(7, e, r, t), e.lanes = n, e;
	}
	function fi(e, t, n) {
		return e = oi(6, e, null, t), e.lanes = n, e;
	}
	function pi(e) {
		var t = oi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function mi(e, t, n) {
		return t = oi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var hi = /* @__PURE__ */ new WeakMap();
	function gi(e, t) {
		if (typeof e == "object" && e) {
			var n = hi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Se(t)
			}, hi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Se(t)
		};
	}
	var _i = [], vi = 0, yi = null, bi = 0, xi = [], Si = 0, Ci = null, wi = 1, Ti = "";
	function Ei(e, t) {
		_i[vi++] = bi, _i[vi++] = yi, yi = e, bi = t;
	}
	function Di(e, t, n) {
		xi[Si++] = wi, xi[Si++] = Ti, xi[Si++] = Ci, Ci = e;
		var r = wi;
		e = Ti;
		var i = 32 - ze(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ze(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, wi = 1 << 32 - ze(t) + i | n << i | r, Ti = a + e;
		} else wi = 1 << a | n << i | r, Ti = e;
	}
	function Oi(e) {
		e.return !== null && (Ei(e, 1), Di(e, 1, 0));
	}
	function ki(e) {
		for (; e === yi;) yi = _i[--vi], _i[vi] = null, bi = _i[--vi], _i[vi] = null;
		for (; e === Ci;) Ci = xi[--Si], xi[Si] = null, Ti = xi[--Si], xi[Si] = null, wi = xi[--Si], xi[Si] = null;
	}
	function Ai(e, t) {
		xi[Si++] = wi, xi[Si++] = Ti, xi[Si++] = Ci, wi = t.id, Ti = t.overflow, Ci = e;
	}
	var ji = null, V = null, H = !1, Mi = null, Ni = !1, Pi = Error(s(519));
	function Fi(e) {
		throw Vi(gi(Error(s(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Pi;
	}
	function Ii(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[ot] = e, t[st] = r, n) {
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
				Q("invalid", t), zt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), Ht(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Md(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = Zt), t = !0) : t = !1, t || Fi(e, !0);
	}
	function Li(e) {
		for (ji = e.return; ji;) switch (ji.tag) {
			case 5:
			case 31:
			case 13:
				Ni = !1;
				return;
			case 27:
			case 3:
				Ni = !0;
				return;
			default: ji = ji.return;
		}
	}
	function Ri(e) {
		if (e !== ji) return !1;
		if (!H) return Li(e), H = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Ud(e.type, e.memoizedProps)), n = !n), n && V && Fi(e), Li(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
			V = uf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
			V = uf(e);
		} else t === 27 ? (t = V, Zd(e.type) ? (e = lf, lf = null, V = e) : V = t) : V = ji ? cf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function zi() {
		V = ji = null, H = !1;
	}
	function Bi() {
		var e = Mi;
		return e !== null && (Zl === null ? Zl = e : Zl.push.apply(Zl, e), Mi = null), e;
	}
	function Vi(e) {
		Mi === null ? Mi = [e] : Mi.push(e);
	}
	var Hi = A(null), Ui = null, Wi = null;
	function Gi(e, t, n) {
		M(Hi, t._currentValue), t._currentValue = n;
	}
	function Ki(e) {
		e._currentValue = Hi.current, j(Hi);
	}
	function qi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Ji(e, t, n, r) {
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
						a.lanes |= n, c = a.alternate, c !== null && (c.lanes |= n), qi(a.return, n, e), r || (o = null);
						break a;
					}
					a = c.next;
				}
			} else if (i.tag === 18) {
				if (o = i.return, o === null) throw Error(s(341));
				o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), qi(o, n, e), o = null;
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
	function Yi(e, t, n, r) {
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
					br(i.pendingProps.value, o.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === me.current) {
				if (o = i.alternate, o === null) throw Error(s(387));
				o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			i = i.return;
		}
		e !== null && Ji(t, e, n, r), t.flags |= 262144;
	}
	function Xi(e) {
		for (e = e.firstContext; e !== null;) {
			if (!br(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Zi(e) {
		Ui = e, Wi = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Qi(e) {
		return ea(Ui, e);
	}
	function $i(e, t) {
		return Ui === null && Zi(e), ea(e, t);
	}
	function ea(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Wi === null) {
			if (e === null) throw Error(s(308));
			Wi = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Wi = Wi.next = t;
		return n;
	}
	var ta = typeof AbortController < "u" ? AbortController : function() {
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
	}, na = t.unstable_scheduleCallback, ra = t.unstable_NormalPriority, ia = {
		$$typeof: C,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function aa() {
		return {
			controller: new ta(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function oa(e) {
		e.refCount--, e.refCount === 0 && na(ra, function() {
			e.controller.abort();
		});
	}
	var sa = null, ca = 0, la = 0, ua = null;
	function da(e, t) {
		if (sa === null) {
			var n = sa = [];
			ca = 0, la = dd(), ua = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return ca++, t.then(fa, fa), t;
	}
	function fa() {
		if (--ca === 0 && sa !== null) {
			ua !== null && (ua.status = "fulfilled");
			var e = sa;
			sa = null, la = 0, ua = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function pa(e, t) {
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
	var ma = D.S;
	D.S = function(e, t) {
		eu = I(), typeof t == "object" && t && typeof t.then == "function" && da(e, t), ma !== null && ma(e, t);
	};
	var ha = A(null);
	function ga() {
		var e = ha.current;
		return e === null ? q.pooledCache : e;
	}
	function _a(e, t) {
		t === null ? M(ha, ha.current) : M(ha, t.pool);
	}
	function va() {
		var e = ga();
		return e === null ? null : {
			parent: ia._currentValue,
			pool: e
		};
	}
	var ya = Error(s(460)), ba = Error(s(474)), xa = Error(s(542)), Sa = { then: function() {} };
	function Ca(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function wa(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Zt, Zt), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Oa(e), e;
			default:
				if (typeof t.status == "string") t.then(Zt, Zt);
				else {
					if (e = q, e !== null && 100 < e.shellSuspendCounter) throw Error(s(482));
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
					case "rejected": throw e = t.reason, Oa(e), e;
				}
				throw Ea = t, ya;
		}
	}
	function Ta(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Ea = e, ya) : e;
		}
	}
	var Ea = null;
	function Da() {
		if (Ea === null) throw Error(s(459));
		var e = Ea;
		return Ea = null, e;
	}
	function Oa(e) {
		if (e === ya || e === xa) throw Error(s(483));
	}
	var ka = null, Aa = 0;
	function ja(e) {
		var t = Aa;
		return Aa += 1, ka === null && (ka = []), wa(ka, e, t);
	}
	function Ma(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Na(e, t) {
		throw t.$$typeof === g ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Pa(e) {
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
			return e = ci(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function o(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = fi(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === T && Ta(a) === t.type) ? (t = i(t, n.props), Ma(t, n), t.return = e, t) : (t = ui(n.type, n.key, n.props, null, e.mode, r), Ma(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = mi(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = di(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = fi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = ui(t.type, t.key, t.props, null, e.mode, n), Ma(n, t), n.return = e, n;
					case v: return t = mi(t, e.mode, n), t.return = e, t;
					case T: return t = Ta(t), f(e, t, n);
				}
				if (ce(t) || E(t)) return t = di(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, ja(t), n);
				if (t.$$typeof === C) return f(e, $i(e, t), n);
				Na(e, t);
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
					case T: return n = Ta(n), p(e, t, n, r);
				}
				if (ce(n) || E(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, ja(n), r);
				if (n.$$typeof === C) return p(e, t, $i(e, n), r);
				Na(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case T: return r = Ta(r), m(e, t, n, r, i);
				}
				if (ce(r) || E(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, ja(r), i);
				if (r.$$typeof === C) return m(e, t, n, $i(t, r), i);
				Na(t, r);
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
			if (h === s.length) return n(i, d), H && Ei(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
				return H && Ei(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), H && Ei(i, h), l;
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
			if (v.done) return n(i, h), H && Ei(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
				return H && Ei(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), H && Ei(i, g), u;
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
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === T && Ta(l) === r.type) {
										n(e, r.sibling), c = i(r, a.props), Ma(c, a), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							a.type === y ? (c = di(a.props.children, e.mode, c, a.key), c.return = e, e = c) : (c = ui(a.type, a.key, a.props, null, e.mode, c), Ma(c, a), c.return = e, e = c);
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
							c = mi(a, e.mode, c), c.return = e, e = c;
						}
						return o(e);
					case T: return a = Ta(a), b(e, r, a, c);
				}
				if (ce(a)) return h(e, r, a, c);
				if (E(a)) {
					if (l = E(a), typeof l != "function") throw Error(s(150));
					return a = l.call(a), g(e, r, a, c);
				}
				if (typeof a.then == "function") return b(e, r, ja(a), c);
				if (a.$$typeof === C) return b(e, r, $i(e, a), c);
				Na(e, a);
			}
			return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, a), c.return = e, e = c) : (n(e, r), c = fi(a, e.mode, c), c.return = e, e = c), o(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Aa = 0;
				var i = b(e, t, n, r);
				return ka = null, i;
			} catch (t) {
				if (t === ya || t === xa) throw t;
				var a = oi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Fa = Pa(!0), Ia = Pa(!1), La = !1;
	function Ra(e) {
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
	function za(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Ba(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Va(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ri(e), ni(e, null, n), t;
		}
		return $r(e, r, t, n), ri(e);
	}
	function Ha(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, $e(e, n);
		}
	}
	function Ua(e, t) {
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
	var Wa = !1;
	function Ga() {
		if (Wa) {
			var e = ua;
			if (e !== null) throw e;
		}
	}
	function Ka(e, t, n, r) {
		Wa = !1;
		var i = e.updateQueue;
		La = !1;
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
					f !== 0 && f === la && (Wa = !0), u !== null && (u = u.next = {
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
							case 2: La = !0;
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
	function qa(e, t) {
		if (typeof e != "function") throw Error(s(191, e));
		e.call(t);
	}
	function Ja(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) qa(n[e], t);
	}
	var Ya = A(null), Xa = A(0);
	function Za(e, t) {
		e = Ul, M(Xa, e), M(Ya, t), Ul = e | t.baseLanes;
	}
	function Qa() {
		M(Xa, Ul), M(Ya, Ya.current);
	}
	function $a() {
		Ul = Xa.current, j(Ya), j(Xa);
	}
	var eo = A(null), to = null;
	function no(e) {
		var t = e.alternate;
		M(so, so.current & 1), M(eo, e), to === null && (t === null || Ya.current !== null || t.memoizedState !== null) && (to = e);
	}
	function ro(e) {
		M(so, so.current), M(eo, e), to === null && (to = e);
	}
	function io(e) {
		e.tag === 22 ? (M(so, so.current), M(eo, e), to === null && (to = e)) : ao(e);
	}
	function ao() {
		M(so, so.current), M(eo, eo.current);
	}
	function oo(e) {
		j(eo), to === e && (to = null), j(so);
	}
	var so = A(0);
	function co(e) {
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
	var lo = 0, U = null, W = null, uo = null, fo = !1, po = !1, mo = !1, ho = 0, go = 0, _o = null, vo = 0;
	function yo() {
		throw Error(s(321));
	}
	function bo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!br(e[n], t[n])) return !1;
		return !0;
	}
	function xo(e, t, n, r, i, a) {
		return lo = a, U = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? Rs : zs, mo = !1, a = n(r, i), mo = !1, po && (a = Co(t, n, r, i)), So(e), a;
	}
	function So(e) {
		D.H = Ls;
		var t = W !== null && W.next !== null;
		if (lo = 0, uo = W = U = null, fo = !1, go = 0, _o = null, t) throw Error(s(300));
		e === null || nc || (e = e.dependencies, e !== null && Xi(e) && (nc = !0));
	}
	function Co(e, t, n, r) {
		U = e;
		var i = 0;
		do {
			if (po && (_o = null), go = 0, po = !1, 25 <= i) throw Error(s(301));
			if (i += 1, uo = W = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			D.H = Bs, a = t(n, r);
		} while (po);
		return a;
	}
	function wo() {
		var e = D.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? jo(t) : t, e = e.useState()[0], (W === null ? null : W.memoizedState) !== e && (U.flags |= 1024), t;
	}
	function To() {
		var e = ho !== 0;
		return ho = 0, e;
	}
	function Eo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Do(e) {
		if (fo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			fo = !1;
		}
		lo = 0, uo = W = U = null, po = !1, go = ho = 0, _o = null;
	}
	function Oo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return uo === null ? U.memoizedState = uo = e : uo = uo.next = e, uo;
	}
	function ko() {
		if (W === null) {
			var e = U.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = W.next;
		var t = uo === null ? U.memoizedState : uo.next;
		if (t !== null) uo = t, W = e;
		else {
			if (e === null) throw U.alternate === null ? Error(s(467)) : Error(s(310));
			W = e, e = {
				memoizedState: W.memoizedState,
				baseState: W.baseState,
				baseQueue: W.baseQueue,
				queue: W.queue,
				next: null
			}, uo === null ? U.memoizedState = uo = e : uo = uo.next = e;
		}
		return uo;
	}
	function Ao() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function jo(e) {
		var t = go;
		return go += 1, _o === null && (_o = []), e = wa(_o, e, t), t = U, (uo === null ? t.memoizedState : uo.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? Rs : zs), e;
	}
	function Mo(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return jo(e);
			if (e.$$typeof === C) return Qi(e);
		}
		throw Error(s(438, String(e)));
	}
	function No(e) {
		var t = null, n = U.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = U.alternate;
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
		}, n === null && (n = Ao(), U.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ie;
		return t.index++, n;
	}
	function Po(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Fo(e) {
		return Io(ko(), W, e);
	}
	function Io(e, t, n) {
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
				if (f === u.lane ? (lo & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === la && (d = !0);
					else if ((lo & p) === p) {
						u = u.next, p === la && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, o = a) : l = l.next = f, U.lanes |= p, Gl |= p;
					f = u.action, mo && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, o = a) : l = l.next = p, U.lanes |= f, Gl |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? o = a : l.next = c, !br(a, e.memoizedState) && (nc = !0, d && (n = ua, n !== null))) throw n;
			e.memoizedState = a, e.baseState = o, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Lo(e) {
		var t = ko(), n = t.queue;
		if (n === null) throw Error(s(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var o = i = i.next;
			do
				a = e(a, o.action), o = o.next;
			while (o !== i);
			br(a, t.memoizedState) || (nc = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function Ro(e, t, n) {
		var r = U, i = ko(), a = H;
		if (a) {
			if (n === void 0) throw Error(s(407));
			n = n();
		} else n = t();
		var o = !br((W || i).memoizedState, n);
		if (o && (i.memoizedState = n, nc = !0), i = i.queue, ls(Vo.bind(null, r, i, e), [e]), i.getSnapshot !== t || o || uo !== null && uo.memoizedState.tag & 1) {
			if (r.flags |= 2048, is(9, { destroy: void 0 }, Bo.bind(null, r, i, n, t), null), q === null) throw Error(s(349));
			a || lo & 127 || zo(r, t, n);
		}
		return n;
	}
	function zo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = U.updateQueue, t === null ? (t = Ao(), U.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Bo(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Ho(t) && Uo(e);
	}
	function Vo(e, t, n) {
		return n(function() {
			Ho(t) && Uo(e);
		});
	}
	function Ho(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !br(e, n);
		} catch {
			return !0;
		}
	}
	function Uo(e) {
		var t = ti(e, 2);
		t !== null && hu(t, e, 2);
	}
	function Wo(e) {
		var t = Oo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), mo) {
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
			lastRenderedReducer: Po,
			lastRenderedState: e
		}, t;
	}
	function Go(e, t, n, r) {
		return e.baseState = n, Io(e, W, typeof r == "function" ? r : Po);
	}
	function Ko(e, t, n, r, i) {
		if (Ps(e)) throw Error(s(485));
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
			D.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, qo(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function qo(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = D.T, o = {};
			D.T = o;
			try {
				var s = n(i, r), c = D.S;
				c !== null && c(o, s), Jo(e, t, s);
			} catch (n) {
				Xo(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), D.T = a;
			}
		} else try {
			a = n(i, r), Jo(e, t, a);
		} catch (n) {
			Xo(e, t, n);
		}
	}
	function Jo(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Yo(e, t, n);
		}, function(n) {
			return Xo(e, t, n);
		}) : Yo(e, t, n);
	}
	function Yo(e, t, n) {
		t.status = "fulfilled", t.value = n, Zo(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, qo(e, n)));
	}
	function Xo(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Zo(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Zo(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Qo(e, t) {
		return t;
	}
	function $o(e, t) {
		if (H) {
			var n = q.formState;
			if (n !== null) {
				a: {
					var r = U;
					if (H) {
						if (V) {
							b: {
								for (var i = V, a = Ni; i.nodeType !== 8;) {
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
								V = cf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Fi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Oo(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Qo,
			lastRenderedState: t
		}, n.queue = r, n = js.bind(null, U, r), r.dispatch = n, r = Wo(!1), a = Ns.bind(null, U, !1, r.queue), r = Oo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Ko.bind(null, U, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function es(e) {
		return ts(ko(), W, e);
	}
	function ts(e, t, n) {
		if (t = Io(e, t, Qo)[0], e = Fo(Po)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = jo(t);
		} catch (e) {
			throw e === ya ? xa : e;
		}
		else r = t;
		t = ko();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (U.flags |= 2048, is(9, { destroy: void 0 }, ns.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function ns(e, t) {
		e.action = t;
	}
	function rs(e) {
		var t = ko(), n = W;
		if (n !== null) return ts(t, n, e);
		ko(), t = t.memoizedState, n = ko();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function is(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = U.updateQueue, t === null && (t = Ao(), U.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function as() {
		return ko().memoizedState;
	}
	function os(e, t, n, r) {
		var i = Oo();
		U.flags |= e, i.memoizedState = is(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ss(e, t, n, r) {
		var i = ko();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		W !== null && r !== null && bo(r, W.memoizedState.deps) ? i.memoizedState = is(t, a, n, r) : (U.flags |= e, i.memoizedState = is(1 | t, a, n, r));
	}
	function cs(e, t) {
		os(8390656, 8, e, t);
	}
	function ls(e, t) {
		ss(2048, 8, e, t);
	}
	function us(e) {
		U.flags |= 4;
		var t = U.updateQueue;
		if (t === null) t = Ao(), U.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function ds(e) {
		var t = ko().memoizedState;
		return us({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(s(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function fs(e, t) {
		return ss(4, 2, e, t);
	}
	function ps(e, t) {
		return ss(4, 4, e, t);
	}
	function ms(e, t) {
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
	function hs(e, t, n) {
		n = n == null ? null : n.concat([e]), ss(4, 4, ms.bind(null, t, e), n);
	}
	function gs() {}
	function _s(e, t) {
		var n = ko();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && bo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function vs(e, t) {
		var n = ko();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && bo(t, r[1])) return r[0];
		if (r = e(), mo) {
			Re(!0);
			try {
				e();
			} finally {
				Re(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function ys(e, t, n) {
		return n === void 0 || lo & 1073741824 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = mu(), U.lanes |= e, Gl |= e, n);
	}
	function bs(e, t, n, r) {
		return br(n, t) ? n : Ya.current === null ? !(lo & 42) || lo & 1073741824 && !(Y & 261930) ? (nc = !0, e.memoizedState = n) : (e = mu(), U.lanes |= e, Gl |= e, t) : (e = ys(e, n, r), br(e, t) || (nc = !0), e);
	}
	function xs(e, t, n, r, i) {
		var a = O.p;
		O.p = a !== 0 && 8 > a ? a : 8;
		var o = D.T, s = {};
		D.T = s, Ns(e, !1, t, n);
		try {
			var c = i(), l = D.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Ms(e, t, pa(c, r), pu(e)) : Ms(e, t, r, pu(e));
		} catch (n) {
			Ms(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, pu());
		} finally {
			O.p = a, o !== null && s.types !== null && (o.types = s.types), D.T = o;
		}
	}
	function Ss() {}
	function Cs(e, t, n, r) {
		if (e.tag !== 5) throw Error(s(476));
		var i = ws(e).queue;
		xs(e, i, t, le, n === null ? Ss : function() {
			return Ts(e), n(r);
		});
	}
	function ws(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: le,
			baseState: le,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Po,
				lastRenderedState: le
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
				lastRenderedReducer: Po,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Ts(e) {
		var t = ws(e);
		t.next === null && (t = e.alternate.memoizedState), Ms(e, t.next.queue, {}, pu());
	}
	function Es() {
		return Qi(Qf);
	}
	function Ds() {
		return ko().memoizedState;
	}
	function Os() {
		return ko().memoizedState;
	}
	function ks(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = pu();
					e = Ba(n);
					var r = Va(t, e, n);
					r !== null && (hu(r, t, n), Ha(r, t, n)), t = { cache: aa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function As(e, t, n) {
		var r = pu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ps(e) ? Fs(t, n) : (n = ei(e, t, n, r), n !== null && (hu(n, e, r), Is(n, t, r)));
	}
	function js(e, t, n) {
		Ms(e, t, n, pu());
	}
	function Ms(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Ps(e)) Fs(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, br(s, o)) return $r(e, t, i, 0), q === null && Qr(), !1;
			} catch {}
			if (n = ei(e, t, i, r), n !== null) return hu(n, e, r), Is(n, t, r), !0;
		}
		return !1;
	}
	function Ns(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: dd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ps(e)) {
			if (t) throw Error(s(479));
		} else t = ei(e, n, r, 2), t !== null && hu(t, e, 2);
	}
	function Ps(e) {
		var t = e.alternate;
		return e === U || t !== null && t === U;
	}
	function Fs(e, t) {
		po = fo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Is(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, $e(e, n);
		}
	}
	var Ls = {
		readContext: Qi,
		use: Mo,
		useCallback: yo,
		useContext: yo,
		useEffect: yo,
		useImperativeHandle: yo,
		useLayoutEffect: yo,
		useInsertionEffect: yo,
		useMemo: yo,
		useReducer: yo,
		useRef: yo,
		useState: yo,
		useDebugValue: yo,
		useDeferredValue: yo,
		useTransition: yo,
		useSyncExternalStore: yo,
		useId: yo,
		useHostTransitionStatus: yo,
		useFormState: yo,
		useActionState: yo,
		useOptimistic: yo,
		useMemoCache: yo,
		useCacheRefresh: yo
	};
	Ls.useEffectEvent = yo;
	var Rs = {
		readContext: Qi,
		use: Mo,
		useCallback: function(e, t) {
			return Oo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Qi,
		useEffect: cs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), os(4194308, 4, ms.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return os(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			os(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Oo();
			t = t === void 0 ? null : t;
			var r = e();
			if (mo) {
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
			var r = Oo();
			if (n !== void 0) {
				var i = n(t);
				if (mo) {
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
			}, r.queue = e, e = e.dispatch = As.bind(null, U, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Oo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Wo(e);
			var t = e.queue, n = js.bind(null, U, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: gs,
		useDeferredValue: function(e, t) {
			return ys(Oo(), e, t);
		},
		useTransition: function() {
			var e = Wo(!1);
			return e = xs.bind(null, U, e.queue, !0, !1), Oo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = U, i = Oo();
			if (H) {
				if (n === void 0) throw Error(s(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(s(349));
				Y & 127 || zo(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, cs(Vo.bind(null, r, a, e), [e]), r.flags |= 2048, is(9, { destroy: void 0 }, Bo.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = Oo(), t = q.identifierPrefix;
			if (H) {
				var n = Ti, r = wi;
				n = (r & ~(1 << 32 - ze(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = ho++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = vo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Es,
		useFormState: $o,
		useActionState: $o,
		useOptimistic: function(e) {
			var t = Oo();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Ns.bind(null, U, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: No,
		useCacheRefresh: function() {
			return Oo().memoizedState = ks.bind(null, U);
		},
		useEffectEvent: function(e) {
			var t = Oo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(s(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, zs = {
		readContext: Qi,
		use: Mo,
		useCallback: _s,
		useContext: Qi,
		useEffect: ls,
		useImperativeHandle: hs,
		useInsertionEffect: fs,
		useLayoutEffect: ps,
		useMemo: vs,
		useReducer: Fo,
		useRef: as,
		useState: function() {
			return Fo(Po);
		},
		useDebugValue: gs,
		useDeferredValue: function(e, t) {
			return bs(ko(), W.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Fo(Po)[0], t = ko().memoizedState;
			return [typeof e == "boolean" ? e : jo(e), t];
		},
		useSyncExternalStore: Ro,
		useId: Ds,
		useHostTransitionStatus: Es,
		useFormState: es,
		useActionState: es,
		useOptimistic: function(e, t) {
			return Go(ko(), W, e, t);
		},
		useMemoCache: No,
		useCacheRefresh: Os
	};
	zs.useEffectEvent = ds;
	var Bs = {
		readContext: Qi,
		use: Mo,
		useCallback: _s,
		useContext: Qi,
		useEffect: ls,
		useImperativeHandle: hs,
		useInsertionEffect: fs,
		useLayoutEffect: ps,
		useMemo: vs,
		useReducer: Lo,
		useRef: as,
		useState: function() {
			return Lo(Po);
		},
		useDebugValue: gs,
		useDeferredValue: function(e, t) {
			var n = ko();
			return W === null ? ys(n, e, t) : bs(n, W.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Lo(Po)[0], t = ko().memoizedState;
			return [typeof e == "boolean" ? e : jo(e), t];
		},
		useSyncExternalStore: Ro,
		useId: Ds,
		useHostTransitionStatus: Es,
		useFormState: rs,
		useActionState: rs,
		useOptimistic: function(e, t) {
			var n = ko();
			return W === null ? (n.baseState = e, [e, n.queue.dispatch]) : Go(n, W, e, t);
		},
		useMemoCache: No,
		useCacheRefresh: Os
	};
	Bs.useEffectEvent = ds;
	function Vs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Hs = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = pu(), i = Ba(r);
			i.payload = t, n != null && (i.callback = n), t = Va(e, i, r), t !== null && (hu(t, e, r), Ha(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = pu(), i = Ba(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Va(e, i, r), t !== null && (hu(t, e, r), Ha(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = pu(), r = Ba(n);
			r.tag = 2, t != null && (r.callback = t), t = Va(e, r, n), t !== null && (hu(t, e, n), Ha(t, e, n));
		}
	};
	function Us(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !xr(n, r) || !xr(i, a) : !0;
	}
	function Ws(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Hs.enqueueReplaceState(t, t.state, null);
	}
	function Gs(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Ks(e) {
		Jr(e);
	}
	function qs(e) {
		console.error(e);
	}
	function Js(e) {
		Jr(e);
	}
	function Ys(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Xs(e, t, n) {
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
	function Zs(e, t, n) {
		return n = Ba(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ys(e, t);
		}, n;
	}
	function Qs(e) {
		return e = Ba(e), e.tag = 3, e;
	}
	function $s(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Xs(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Xs(t, n, r), typeof i != "function" && (ru === null ? ru = new Set([this]) : ru.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function ec(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Yi(t, n, i, !0), n = eo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return to === null ? Du() : n.alternate === null && Wl === 0 && (Wl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Sa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Gu(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === Sa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Gu(e, r, i)), !1;
				}
				throw Error(s(435, n.tag));
			}
			return Gu(e, r, i), Du(), !1;
		}
		if (H) return t = eo.current, t === null ? (r !== Pi && (t = Error(s(423), { cause: r }), Vi(gi(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = gi(r, n), i = Zs(e.stateNode, r, i), Ua(e, i), Wl !== 4 && (Wl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== Pi && (e = Error(s(422), { cause: r }), Vi(gi(e, n)))), !1;
		var a = Error(s(520), { cause: r });
		if (a = gi(a, n), Xl === null ? Xl = [a] : Xl.push(a), Wl !== 4 && (Wl = 2), t === null) return !0;
		r = gi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Zs(n.stateNode, r, e), Ua(n, e), !1;
				case 1: if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (ru === null || !ru.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Qs(i), $s(i, e, n, r), Ua(n, i), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var tc = Error(s(461)), nc = !1;
	function rc(e, t, n, r) {
		t.child = e === null ? Ia(t, null, n, r) : Fa(t, e.child, n, r);
	}
	function ic(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Zi(t), r = xo(e, t, n, o, a, i), s = To(), e !== null && !nc ? (Eo(e, t, i), Oc(e, t, i)) : (H && s && Oi(t), t.flags |= 1, rc(e, t, r, i), t.child);
	}
	function ac(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !si(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, oc(e, t, a, r, i)) : (e = ui(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !kc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? xr : n, n(o, r) && e.ref === t.ref) return Oc(e, t, i);
		}
		return t.flags |= 1, e = ci(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function oc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (xr(a, r) && e.ref === t.ref) if (nc = !1, t.pendingProps = r = a, kc(e, i)) e.flags & 131072 && (nc = !0);
			else return t.lanes = e.lanes, Oc(e, t, i);
		}
		return mc(e, t, n, r, i);
	}
	function sc(e, t, n, r) {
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
				return lc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && _a(t, a === null ? null : a.cachePool), a === null ? Qa() : Za(t, a), io(t);
			else return r = t.lanes = 536870912, lc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && _a(t, null), Qa(), ao(t)) : (_a(t, a.cachePool), Za(t, a), ao(t), t.memoizedState = null);
		return rc(e, t, i, n), t.child;
	}
	function cc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function lc(e, t, n, r, i) {
		var a = ga();
		return a = a === null ? null : {
			parent: ia._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && _a(t, null), Qa(), io(t), e !== null && Yi(e, t, r, !0), t.childLanes = i, null;
	}
	function uc(e, t) {
		return t = Cc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function dc(e, t, n) {
		return Fa(t, e.child, null, n), e = uc(t, t.pendingProps), e.flags |= 2, oo(t), t.memoizedState = null, e;
	}
	function fc(e, t, n) {
		var r = t.pendingProps, i = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (H) {
				if (r.mode === "hidden") return e = uc(t, r), t.lanes = 536870912, cc(null, e);
				if (ro(t), (e = V) ? (e = rf(e, Ni), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ci === null ? null : {
						id: wi,
						overflow: Ti
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = pi(e), n.return = t, t.child = n, ji = t, V = null)) : e = null, e === null) throw Fi(t);
				return t.lanes = 536870912, null;
			}
			return uc(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var o = a.dehydrated;
			if (ro(t), i) if (t.flags & 256) t.flags &= -257, t = dc(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(s(558));
			else if (nc || Yi(e, t, n, !1), i = (n & e.childLanes) !== 0, nc || i) {
				if (r = q, r !== null && (o = et(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, ti(e, o), hu(r, e, o), tc;
				Du(), t = dc(e, t, n);
			} else e = a.treeContext, V = cf(o.nextSibling), ji = t, H = !0, Mi = null, Ni = !1, e !== null && Ai(t, e), t = uc(t, r), t.flags |= 4096;
			return t;
		}
		return e = ci(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function pc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(s(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function mc(e, t, n, r, i) {
		return Zi(t), n = xo(e, t, n, r, void 0, i), r = To(), e !== null && !nc ? (Eo(e, t, i), Oc(e, t, i)) : (H && r && Oi(t), t.flags |= 1, rc(e, t, n, i), t.child);
	}
	function hc(e, t, n, r, i, a) {
		return Zi(t), t.updateQueue = null, n = Co(t, r, n, i), So(e), r = To(), e !== null && !nc ? (Eo(e, t, a), Oc(e, t, a)) : (H && r && Oi(t), t.flags |= 1, rc(e, t, n, a), t.child);
	}
	function gc(e, t, n, r, i) {
		if (Zi(t), t.stateNode === null) {
			var a = ii, o = n.contextType;
			typeof o == "object" && o && (a = Qi(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Hs, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Ra(t), o = n.contextType, a.context = typeof o == "object" && o ? Qi(o) : ii, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Vs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Hs.enqueueReplaceState(a, a.state, null), Ka(t, r, a, i), Ga(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Gs(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = ii, typeof u == "object" && u && (o = Qi(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Ws(t, a, r, o), La = !1;
			var f = t.memoizedState;
			a.state = f, Ka(t, r, a, i), Ga(), l = t.memoizedState, s || f !== l || La ? (typeof d == "function" && (Vs(t, n, d, r), l = t.memoizedState), (c = La || Us(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, za(e, t), o = t.memoizedProps, u = Gs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ii, typeof l == "object" && l && (c = Qi(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Ws(t, a, r, c), La = !1, f = t.memoizedState, a.state = f, Ka(t, r, a, i), Ga();
			var p = t.memoizedState;
			o !== d || f !== p || La || e !== null && e.dependencies !== null && Xi(e.dependencies) ? (typeof s == "function" && (Vs(t, n, s, r), p = t.memoizedState), (u = La || Us(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Xi(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, pc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Fa(t, e.child, null, i), t.child = Fa(t, null, n, i)) : rc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Oc(e, t, i), e;
	}
	function _c(e, t, n, r) {
		return zi(), t.flags |= 256, rc(e, t, n, r), t.child;
	}
	var vc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function yc(e) {
		return {
			baseLanes: e,
			cachePool: va()
		};
	}
	function bc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Jl), e;
	}
	function xc(e, t, n) {
		var r = t.pendingProps, i = !1, a = (t.flags & 128) != 0, o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : (so.current & 2) != 0), o && (i = !0, t.flags &= -129), o = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (H) {
				if (i ? no(t) : ao(t), (e = V) ? (e = rf(e, Ni), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ci === null ? null : {
						id: wi,
						overflow: Ti
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = pi(e), n.return = t, t.child = n, ji = t, V = null)) : e = null, e === null) throw Fi(t);
				return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, i ? (ao(t), i = t.mode, c = Cc({
				mode: "hidden",
				children: c
			}, i), r = di(r, i, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = yc(n), r.childLanes = bc(e, o, n), t.memoizedState = vc, cc(null, r)) : (no(t), Sc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (a) t.flags & 256 ? (no(t), t.flags &= -257, t = wc(e, t, n)) : t.memoizedState === null ? (ao(t), c = r.fallback, i = t.mode, r = Cc({
				mode: "visible",
				children: r.children
			}, i), c = di(c, i, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Fa(t, e.child, null, n), r = t.child, r.memoizedState = yc(n), r.childLanes = bc(e, o, n), t.memoizedState = vc, t = cc(null, r)) : (ao(t), t.child = e.child, t.flags |= 128, t = null);
			else if (no(t), of(c)) {
				if (o = c.nextSibling && c.nextSibling.dataset, o) var u = o.dgst;
				o = u, r = Error(s(419)), r.stack = "", r.digest = o, Vi({
					value: r,
					source: null,
					stack: null
				}), t = wc(e, t, n);
			} else if (nc || Yi(e, t, n, !1), o = (n & e.childLanes) !== 0, nc || o) {
				if (o = q, o !== null && (r = et(o, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, ti(e, r), hu(o, e, r), tc;
				af(c) || Du(), t = wc(e, t, n);
			} else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, V = cf(c.nextSibling), ji = t, H = !0, Mi = null, Ni = !1, e !== null && Ai(t, e), t = Sc(t, r.children), t.flags |= 4096);
			return t;
		}
		return i ? (ao(t), c = r.fallback, i = t.mode, l = e.child, u = l.sibling, r = ci(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = di(c, i, n, null), c.flags |= 2) : c = ci(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, cc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = yc(n) : (i = c.cachePool, i === null ? i = va() : (l = ia._currentValue, i = i.parent === l ? i : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: i
		}), r.memoizedState = c, r.childLanes = bc(e, o, n), t.memoizedState = vc, cc(e.child, r)) : (no(t), n = e.child, e = n.sibling, n = ci(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Sc(e, t) {
		return t = Cc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Cc(e, t) {
		return e = oi(22, e, null, t), e.lanes = 0, e;
	}
	function wc(e, t, n) {
		return Fa(t, e.child, null, n), e = Sc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Tc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), qi(e.return, t, n);
	}
	function Ec(e, t, n, r, i, a) {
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
	function Dc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = so.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, M(so, o), rc(e, t, r, n), r = H ? bi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Tc(e, n, t);
			else if (e.tag === 19) Tc(e, n, t);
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
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && co(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Ec(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && co(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Ec(t, !0, n, null, a, r);
				break;
			case "together":
				Ec(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Oc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Gl |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (Yi(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(s(153));
		if (t.child !== null) {
			for (e = t.child, n = ci(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ci(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function kc(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && Xi(e))) : !0;
	}
	function Ac(e, t, n) {
		switch (t.tag) {
			case 3:
				he(t, t.stateNode.containerInfo), Gi(t, ia, e.memoizedState.cache), zi();
				break;
			case 27:
			case 5:
				_e(t);
				break;
			case 4:
				he(t, t.stateNode.containerInfo);
				break;
			case 10:
				Gi(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, ro(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (no(t), e = Oc(e, t, n), e === null ? null : e.sibling) : xc(e, t, n) : (no(t), t.flags |= 128, null);
				no(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (Yi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Dc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), M(so, so.current), r) break;
				return null;
			case 22: return t.lanes = 0, sc(e, t, n, t.pendingProps);
			case 24: Gi(t, ia, e.memoizedState.cache);
		}
		return Oc(e, t, n);
	}
	function jc(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) nc = !0;
		else {
			if (!kc(e, n) && !(t.flags & 128)) return nc = !1, Ac(e, t, n);
			nc = !!(e.flags & 131072);
		}
		else nc = !1, H && t.flags & 1048576 && Di(t, bi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Ta(t.elementType), t.type = e, typeof e == "function") si(e) ? (r = Gs(e, r), t.tag = 1, t = gc(null, t, e, r, n)) : (t.tag = 0, t = mc(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === w) {
								t.tag = 11, t = ic(null, t, e, r, n);
								break a;
							} else if (i === ne) {
								t.tag = 14, t = ac(null, t, e, r, n);
								break a;
							}
						}
						throw t = se(e) || e, Error(s(306, t, ""));
					}
				}
				return t;
			case 0: return mc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = Gs(r, t.pendingProps), gc(e, t, r, i, n);
			case 3:
				a: {
					if (he(t, t.stateNode.containerInfo), e === null) throw Error(s(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, za(e, t), Ka(t, r, null, n);
					var o = t.memoizedState;
					if (r = o.cache, Gi(t, ia, r), r !== a.cache && Ji(t, [ia], n, !0), Ga(), r = o.element, a.isDehydrated) if (a = {
						element: r,
						isDehydrated: !1,
						cache: o.cache
					}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
						t = _c(e, t, r, n);
						break a;
					} else if (r !== i) {
						i = gi(Error(s(424)), t), Vi(i), t = _c(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (V = cf(e.firstChild), ji = t, H = !0, Mi = null, Ni = !0, n = Ia(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (zi(), r === i) {
							t = Oc(e, t, n);
							break a;
						}
						rc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return pc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : H || (n = t.type, e = t.pendingProps, r = Bd(pe.current).createElement(n), r[ot] = t, r[st] = e, Pd(r, n, e), yt(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return _e(t), e === null && H && (r = t.stateNode = ff(t.type, t.pendingProps, pe.current), ji = t, Ni = !0, i = V, Zd(t.type) ? (lf = i, V = cf(r.firstChild)) : V = i), rc(e, t, t.pendingProps.children, n), pc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && H && ((i = r = V) && (r = tf(r, t.type, t.pendingProps, Ni), r === null ? i = !1 : (t.stateNode = r, ji = t, V = cf(r.firstChild), Ni = !1, i = !0)), i || Fi(t)), _e(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, Ud(i, a) ? r = null : o !== null && Ud(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = xo(e, t, wo, null, null, n), Qf._currentValue = i), pc(e, t), rc(e, t, r, n), t.child;
			case 6: return e === null && H && ((e = n = V) && (n = nf(n, t.pendingProps, Ni), n === null ? e = !1 : (t.stateNode = n, ji = t, V = null, e = !0)), e || Fi(t)), null;
			case 13: return xc(e, t, n);
			case 4: return he(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Fa(t, null, r, n) : rc(e, t, r, n), t.child;
			case 11: return ic(e, t, t.type, t.pendingProps, n);
			case 7: return rc(e, t, t.pendingProps, n), t.child;
			case 8: return rc(e, t, t.pendingProps.children, n), t.child;
			case 12: return rc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Gi(t, t.type, r.value), rc(e, t, r.children, n), t.child;
			case 9: return i = t.type._context, r = t.pendingProps.children, Zi(t), i = Qi(i), r = r(i), t.flags |= 1, rc(e, t, r, n), t.child;
			case 14: return ac(e, t, t.type, t.pendingProps, n);
			case 15: return oc(e, t, t.type, t.pendingProps, n);
			case 19: return Dc(e, t, n);
			case 31: return fc(e, t, n);
			case 22: return sc(e, t, n, t.pendingProps);
			case 24: return Zi(t), r = Qi(ia), e === null ? (i = ga(), i === null && (i = q, a = aa(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, Ra(t), Gi(t, ia, i)) : ((e.lanes & n) !== 0 && (za(e, t), Ka(t, null, null, n), Ga()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, Gi(t, ia, r), r !== i.cache && Ji(t, [ia], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Gi(t, ia, r))), rc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(s(156, t.tag));
	}
	function Mc(e) {
		e.flags |= 4;
	}
	function Nc(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (wu()) e.flags |= 8192;
			else throw Ea = Sa, ba;
		} else e.flags &= -16777217;
	}
	function Pc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) if (wu()) e.flags |= 8192;
		else throw Ea = Sa, ba;
	}
	function Fc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Je(), e.lanes |= t, Yl |= t);
	}
	function Ic(e, t) {
		if (!H) switch (e.tailMode) {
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
	function G(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Lc(e, t, n) {
		var r = t.pendingProps;
		switch (ki(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return G(t), null;
			case 1: return G(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Ki(ia), ge(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ri(t) ? Mc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Bi())), G(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (Mc(t), a === null ? (G(t), Nc(t, i, null, r, n)) : (G(t), Pc(t, a))) : a ? a === e.memoizedState ? (G(t), t.flags &= -16777217) : (Mc(t), G(t), Pc(t, a)) : (e = e.memoizedProps, e !== r && Mc(t), G(t), Nc(t, i, e, r, n)), null;
			case 27:
				if (ve(t), n = pe.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Mc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return G(t), null;
					}
					e = de.current, Ri(t) ? Ii(t, e) : (e = ff(i, r, n), t.stateNode = e, Mc(t));
				}
				return G(t), null;
			case 5:
				if (ve(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Mc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return G(t), null;
					}
					if (a = de.current, Ri(t)) Ii(t, a);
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
						a[ot] = t, a[st] = r;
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
						r && Mc(t);
					}
				}
				return G(t), Nc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Mc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
					if (e = pe.current, Ri(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, i = ji, i !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[ot] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Md(e.nodeValue, n)), e || Fi(t, !0);
					} else e = Bd(e).createTextNode(r), e[ot] = t, t.stateNode = e;
				}
				return G(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ri(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(s(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(557));
							e[ot] = t;
						} else zi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						G(t), e = !1;
					} else n = Bi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (oo(t), t) : (oo(t), null);
					if (t.flags & 128) throw Error(s(558));
				}
				return G(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = Ri(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(s(318));
							if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(s(317));
							i[ot] = t;
						} else zi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						G(t), i = !1;
					} else i = Bi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (oo(t), t) : (oo(t), null);
				}
				return oo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Fc(t, t.updateQueue), G(t), null);
			case 4: return ge(), e === null && Sd(t.stateNode.containerInfo), G(t), null;
			case 10: return Ki(t.type), G(t), null;
			case 19:
				if (j(so), r = t.memoizedState, r === null) return G(t), null;
				if (i = (t.flags & 128) != 0, a = r.rendering, a === null) if (i) Ic(r, !1);
				else {
					if (Wl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (a = co(e), a !== null) {
							for (t.flags |= 128, Ic(r, !1), e = a.updateQueue, t.updateQueue = e, Fc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) li(n, e), n = n.sibling;
							return M(so, so.current & 1 | 2), H && Ei(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && I() > tu && (t.flags |= 128, i = !0, Ic(r, !1), t.lanes = 4194304);
				}
				else {
					if (!i) if (e = co(a), e !== null) {
						if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Fc(t, e), Ic(r, !0), r.tail === null && r.tailMode === "hidden" && !a.alternate && !H) return G(t), null;
					} else 2 * I() - r.renderingStartTime > tu && n !== 536870912 && (t.flags |= 128, i = !0, Ic(r, !1), t.lanes = 4194304);
					r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
				}
				return r.tail === null ? (G(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = I(), e.sibling = null, n = so.current, M(so, i ? n & 1 | 2 : n & 1), H && Ei(t, r.treeForkCount), e);
			case 22:
			case 23: return oo(t), $a(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (G(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : G(t), n = t.updateQueue, n !== null && Fc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && j(ha), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Ki(ia), G(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(s(156, t.tag));
	}
	function Rc(e, t) {
		switch (ki(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Ki(ia), ge(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ve(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (oo(t), t.alternate === null) throw Error(s(340));
					zi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (oo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(s(340));
					zi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return j(so), null;
			case 4: return ge(), null;
			case 10: return Ki(t.type), null;
			case 22:
			case 23: return oo(t), $a(), e !== null && j(ha), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Ki(ia), null;
			case 25: return null;
			default: return null;
		}
	}
	function zc(e, t) {
		switch (ki(t), t.tag) {
			case 3:
				Ki(ia), ge();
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
				t.memoizedState !== null && oo(t);
				break;
			case 13:
				oo(t);
				break;
			case 19:
				j(so);
				break;
			case 10:
				Ki(t.type);
				break;
			case 22:
			case 23:
				oo(t), $a(), e !== null && j(ha);
				break;
			case 24: Ki(ia);
		}
	}
	function Bc(e, t) {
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
	function Vc(e, t, n) {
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
	function Hc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Ja(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function Uc(e, t, n) {
		n.props = Gs(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Wc(e, t) {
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
	function Gc(e, t) {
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
	function Kc(e) {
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
	function qc(e, t, n) {
		try {
			var r = e.stateNode;
			Fd(r, e.type, n, t), r[st] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Jc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
	}
	function Yc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Jc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Xc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Zt));
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Xc(e, t, n), e = e.sibling; e !== null;) Xc(e, t, n), e = e.sibling;
	}
	function Zc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (Zc(e, t, n), e = e.sibling; e !== null;) Zc(e, t, n), e = e.sibling;
	}
	function Qc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Pd(t, r, n), t[ot] = e, t[st] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var $c = !1, el = !1, tl = !1, nl = typeof WeakSet == "function" ? WeakSet : Set, rl = null;
	function il(e, t) {
		if (e = e.containerInfo, Rd = sp, e = Tr(e), Er(e)) {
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
		}, sp = !1, rl = t; rl !== null;) if (t = rl, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, rl = e;
		else for (; rl !== null;) {
			switch (t = rl, a = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && a !== null) {
						e = void 0, n = t, i = a.memoizedProps, a = a.memoizedState, r = n.stateNode;
						try {
							var h = Gs(n.type, i);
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
				e.return = t.return, rl = e;
				break;
			}
			rl = t.return;
		}
	}
	function al(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				bl(e, n), r & 4 && Bc(5, n);
				break;
			case 1:
				if (bl(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					Z(n, n.return, e);
				}
				else {
					var i = Gs(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				r & 64 && Hc(n), r & 512 && Wc(n, n.return);
				break;
			case 3:
				if (bl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Ja(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Qc(n);
			case 26:
			case 5:
				bl(e, n), t === null && r & 4 && Kc(n), r & 512 && Wc(n, n.return);
				break;
			case 12:
				bl(e, n);
				break;
			case 31:
				bl(e, n), r & 4 && dl(e, n);
				break;
			case 13:
				bl(e, n), r & 4 && fl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Ju.bind(null, n), sf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || $c, !r) {
					t = t !== null && t.memoizedState !== null || el, i = $c;
					var a = el;
					$c = r, (el = t) && !a ? Sl(e, n, (n.subtreeFlags & 8772) != 0) : bl(e, n), $c = i, el = a;
				}
				break;
			case 30: break;
			default: bl(e, n);
		}
	}
	function ol(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, ol(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && mt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var sl = null, cl = !1;
	function ll(e, t, n) {
		for (n = n.child; n !== null;) ul(e, t, n), n = n.sibling;
	}
	function ul(e, t, n) {
		if (Le && typeof Le.onCommitFiberUnmount == "function") try {
			Le.onCommitFiberUnmount(Ie, n);
		} catch {}
		switch (n.tag) {
			case 26:
				el || Gc(n, t), ll(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				el || Gc(n, t);
				var r = sl, i = cl;
				Zd(n.type) && (sl = n.stateNode, cl = !1), ll(e, t, n), pf(n.stateNode), sl = r, cl = i;
				break;
			case 5: el || Gc(n, t);
			case 6:
				if (r = sl, i = cl, sl = null, ll(e, t, n), sl = r, cl = i, sl !== null) if (cl) try {
					(sl.nodeType === 9 ? sl.body : sl.nodeName === "HTML" ? sl.ownerDocument.body : sl).removeChild(n.stateNode);
				} catch (e) {
					Z(n, t, e);
				}
				else try {
					sl.removeChild(n.stateNode);
				} catch (e) {
					Z(n, t, e);
				}
				break;
			case 18:
				sl !== null && (cl ? (e = sl, Qd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(sl, n.stateNode));
				break;
			case 4:
				r = sl, i = cl, sl = n.stateNode.containerInfo, cl = !0, ll(e, t, n), sl = r, cl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Vc(2, n, t), el || Vc(4, n, t), ll(e, t, n);
				break;
			case 1:
				el || (Gc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Uc(n, t, r)), ll(e, t, n);
				break;
			case 21:
				ll(e, t, n);
				break;
			case 22:
				el = (r = el) || n.memoizedState !== null, ll(e, t, n), el = r;
				break;
			default: ll(e, t, n);
		}
	}
	function dl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function fl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function pl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new nl()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new nl()), t;
			default: throw Error(s(435, e.tag));
		}
	}
	function ml(e, t) {
		var n = pl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Yu.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function hl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r], a = e, o = t, c = o;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Zd(c.type)) {
							sl = c.stateNode, cl = !1;
							break a;
						}
						break;
					case 5:
						sl = c.stateNode, cl = !1;
						break a;
					case 3:
					case 4:
						sl = c.stateNode.containerInfo, cl = !0;
						break a;
				}
				c = c.return;
			}
			if (sl === null) throw Error(s(160));
			ul(a, o, i), sl = null, cl = !1, a = i.alternate, a !== null && (a.return = null), i.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) _l(t, e), t = t.sibling;
	}
	var gl = null;
	function _l(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				hl(t, e), vl(e), r & 4 && (Vc(3, e, e.return), Bc(3, e), Vc(5, e, e.return));
				break;
			case 1:
				hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), r & 64 && $c && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var i = gl;
				if (hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), r & 4) {
					var a = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, i = i.ownerDocument || i;
							b: switch (r) {
								case "title":
									a = i.getElementsByTagName("title")[0], (!a || a[pt] || a[ot] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(r), i.head.insertBefore(a, i.querySelector("head > title"))), Pd(a, r, n), a[ot] = e, yt(a), r = a;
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
							a[ot] = e, yt(a), r = a;
						}
						e.stateNode = r;
					} else Hf(i, e.type, e.stateNode);
					else e.stateNode = If(i, r, e.memoizedProps);
					else a === r ? r === null && e.stateNode !== null && qc(e, e.memoizedProps, n.memoizedProps) : (a === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : a.count--, r === null ? Hf(i, e.type, e.stateNode) : If(i, r, e.memoizedProps));
				}
				break;
			case 27:
				hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), n !== null && r & 4 && qc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), e.flags & 32) {
					i = e.stateNode;
					try {
						Ut(i, "");
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (i = e.memoizedProps, qc(e, i, n === null ? i : n.memoizedProps)), r & 1024 && (tl = !0);
				break;
			case 6:
				if (hl(t, e), vl(e), r & 4) {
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
				if (Bf = null, i = gl, gl = gf(t.containerInfo), hl(t, e), gl = i, vl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				tl && (tl = !1, yl(e));
				break;
			case 4:
				r = gl, gl = gf(e.stateNode.containerInfo), hl(t, e), vl(e), gl = r;
				break;
			case 12:
				hl(t, e), vl(e);
				break;
			case 31:
				hl(t, e), vl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ml(e, r)));
				break;
			case 13:
				hl(t, e), vl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && ($l = I()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ml(e, r)));
				break;
			case 22:
				i = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = $c, d = el;
				if ($c = u || i, el = d || l, hl(t, e), el = d, $c = u, vl(e), r & 8192) a: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (n === null || l || $c || el || xl(e)), n = null, t = e;;) {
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
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, ml(e, n))));
				break;
			case 19:
				hl(t, e), vl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ml(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: hl(t, e), vl(e);
		}
	}
	function vl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Jc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(s(160));
				switch (n.tag) {
					case 27:
						var i = n.stateNode;
						Zc(e, Yc(e), i);
						break;
					case 5:
						var a = n.stateNode;
						n.flags & 32 && (Ut(a, ""), n.flags &= -33), Zc(e, Yc(e), a);
						break;
					case 3:
					case 4:
						var o = n.stateNode.containerInfo;
						Xc(e, Yc(e), o);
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
	function yl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			yl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function bl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) al(e, t.alternate, t), t = t.sibling;
	}
	function xl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Vc(4, t, t.return), xl(t);
					break;
				case 1:
					Gc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Uc(t, t.return, n), xl(t);
					break;
				case 27: pf(t.stateNode);
				case 26:
				case 5:
					Gc(t, t.return), xl(t);
					break;
				case 22:
					t.memoizedState === null && xl(t);
					break;
				case 30:
					xl(t);
					break;
				default: xl(t);
			}
			e = e.sibling;
		}
	}
	function Sl(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Sl(i, a, n), Bc(4, a);
					break;
				case 1:
					if (Sl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) qa(c[i], s);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					n && o & 64 && Hc(a), Wc(a, a.return);
					break;
				case 27: Qc(a);
				case 26:
				case 5:
					Sl(i, a, n), n && r === null && o & 4 && Kc(a), Wc(a, a.return);
					break;
				case 12:
					Sl(i, a, n);
					break;
				case 31:
					Sl(i, a, n), n && o & 4 && dl(i, a);
					break;
				case 13:
					Sl(i, a, n), n && o & 4 && fl(i, a);
					break;
				case 22:
					a.memoizedState === null && Sl(i, a, n), Wc(a, a.return);
					break;
				case 30: break;
				default: Sl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Cl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && oa(n));
	}
	function wl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && oa(e));
	}
	function Tl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) El(e, t, n, r), t = t.sibling;
	}
	function El(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Tl(e, t, n, r), i & 2048 && Bc(9, t);
				break;
			case 1:
				Tl(e, t, n, r);
				break;
			case 3:
				Tl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && oa(e)));
				break;
			case 12:
				if (i & 2048) {
					Tl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Tl(e, t, n, r);
				break;
			case 31:
				Tl(e, t, n, r);
				break;
			case 13:
				Tl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? Tl(e, t, n, r) : (a._visibility |= 2, Dl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? Tl(e, t, n, r) : Ol(e, t), i & 2048 && Cl(o, t);
				break;
			case 24:
				Tl(e, t, n, r), i & 2048 && wl(t.alternate, t);
				break;
			default: Tl(e, t, n, r);
		}
	}
	function Dl(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Dl(a, o, s, c, i), Bc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Dl(a, o, s, c, i)) : u._visibility & 2 ? Dl(a, o, s, c, i) : Ol(a, o), i && l & 2048 && Cl(o.alternate, o);
					break;
				case 24:
					Dl(a, o, s, c, i), i && l & 2048 && wl(o.alternate, o);
					break;
				default: Dl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Ol(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Ol(n, r), i & 2048 && Cl(r.alternate, r);
					break;
				case 24:
					Ol(n, r), i & 2048 && wl(r.alternate, r);
					break;
				default: Ol(n, r);
			}
			t = t.sibling;
		}
	}
	var kl = 8192;
	function Al(e, t, n) {
		if (e.subtreeFlags & kl) for (e = e.child; e !== null;) jl(e, t, n), e = e.sibling;
	}
	function jl(e, t, n) {
		switch (e.tag) {
			case 26:
				Al(e, t, n), e.flags & kl && e.memoizedState !== null && Gf(n, gl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Al(e, t, n);
				break;
			case 3:
			case 4:
				var r = gl;
				gl = gf(e.stateNode.containerInfo), Al(e, t, n), gl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = kl, kl = 16777216, Al(e, t, n), kl = r) : Al(e, t, n));
				break;
			default: Al(e, t, n);
		}
	}
	function Ml(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Nl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				rl = r, Il(r, e);
			}
			Ml(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Pl(e), e = e.sibling;
	}
	function Pl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Nl(e), e.flags & 2048 && Vc(9, e, e.return);
				break;
			case 3:
				Nl(e);
				break;
			case 12:
				Nl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Fl(e)) : Nl(e);
				break;
			default: Nl(e);
		}
	}
	function Fl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				rl = r, Il(r, e);
			}
			Ml(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Vc(8, t, t.return), Fl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Fl(t));
					break;
				default: Fl(t);
			}
			e = e.sibling;
		}
	}
	function Il(e, t) {
		for (; rl !== null;) {
			var n = rl;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Vc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: oa(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, rl = r;
			else a: for (n = e; rl !== null;) {
				r = rl;
				var i = r.sibling, a = r.return;
				if (ol(r), r === n) {
					rl = null;
					break a;
				}
				if (i !== null) {
					i.return = a, rl = i;
					break a;
				}
				rl = a;
			}
		}
	}
	var Ll = {
		getCacheForType: function(e) {
			var t = Qi(ia), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Qi(ia).controller.signal;
		}
	}, Rl = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, zl = null, Bl = !1, Vl = !1, Hl = !1, Ul = 0, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = 0, Yl = 0, Xl = null, Zl = null, Ql = !1, $l = 0, eu = 0, tu = Infinity, nu = null, ru = null, iu = 0, au = null, ou = null, su = 0, cu = 0, lu = null, uu = null, du = 0, fu = null;
	function pu() {
		return K & 2 && Y !== 0 ? Y & -Y : D.T === null ? rt() : dd();
	}
	function mu() {
		if (Jl === 0) if (!(Y & 536870912) || H) {
			var e = Ue;
			Ue <<= 1, !(Ue & 3932160) && (Ue = 262144), Jl = e;
		} else Jl = 536870912;
		return e = eo.current, e !== null && (e.flags |= 32), Jl;
	}
	function hu(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (Su(e, 0), yu(e, Y, Jl, !1)), Xe(e, n), (!(K & 2) || e !== q) && (e === q && (!(K & 2) && (Kl |= n), Wl === 4 && yu(e, Y, Jl, !1)), rd(e));
	}
	function gu(e, t, n) {
		if (K & 6) throw Error(s(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || Ke(e, t), i = r ? Au(e, t) : Ou(e, t, !0), a = r;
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
					if ((t & 62914560) === t && (i = $l + 300 - I(), 10 < i)) {
						if (yu(r, t, Jl, !Bl), Ge(r, 0, !0) !== 0) break a;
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
				unsuspend: Zt
			}, jl(t, a, d);
			var m = (a & 62914560) === a ? $l - I() : (a & 4194048) === a ? eu - I() : 0;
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
					if (!br(a(), i)) return !1;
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
		n !== 0 && Qe(e, n, t);
	}
	function bu() {
		return K & 6 ? !0 : (id(0, !1), !1);
	}
	function xu() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, Wi = Ui = null, Do(e), ka = null, Aa = 0, e = J;
			for (; e !== null;) zc(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function Su(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, qd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), su = 0, xu(), q = e, J = n = ci(e.current, null), Y = t, X = 0, zl = null, Bl = !1, Vl = Ke(e, t), Hl = !1, Yl = Jl = ql = Kl = Gl = Wl = 0, Zl = Xl = null, Ql = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - ze(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Ul = t, Qr(), n;
	}
	function Cu(e, t) {
		U = null, D.H = Ls, t === ya || t === xa ? (t = Da(), X = 3) : t === ba ? (t = Da(), X = 4) : X = t === tc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, zl = t, J === null && (Wl = 1, Ys(e, gi(t, e.current)));
	}
	function wu() {
		var e = eo.current;
		return e === null ? !0 : (Y & 4194048) === Y ? to === null : (Y & 62914560) === Y || Y & 536870912 ? e === to : !1;
	}
	function Tu() {
		var e = D.H;
		return D.H = Ls, e === null ? Ls : e;
	}
	function Eu() {
		var e = D.A;
		return D.A = Ll, e;
	}
	function Du() {
		Wl = 4, Bl || (Y & 4194048) !== Y && eo.current !== null || (Vl = !0), !(Gl & 134217727) && !(Kl & 134217727) || q === null || yu(q, Y, Jl, !1);
	}
	function Ou(e, t, n) {
		var r = K;
		K |= 2;
		var i = Tu(), a = Eu();
		(q !== e || Y !== t) && (nu = null, Su(e, t)), t = !1;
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
							eo.current === null && (t = !0);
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
		return t && e.shellSuspendCounter++, Wi = Ui = null, K = r, D.H = i, D.A = a, J === null && (q = null, Y = 0, Qr()), o;
	}
	function ku() {
		for (; J !== null;) Mu(J);
	}
	function Au(e, t) {
		var n = K;
		K |= 2;
		var r = Tu(), i = Eu();
		q !== e || Y !== t ? (nu = null, tu = I() + 500, Su(e, t)) : Vl = Ke(e, t);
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
							if (Ca(a)) {
								X = 0, zl = null, Nu(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || q !== e || (X = 7), rd(e);
							}, a.then(t, t);
							break a;
						case 3:
							X = 7;
							break a;
						case 4:
							X = 5;
							break a;
						case 7:
							Ca(a) ? (X = 0, zl = null, Nu(t)) : (X = 0, zl = null, Pu(e, t, a, 7));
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
		return Wi = Ui = null, D.H = r, D.A = i, K = n, J === null ? (q = null, Y = 0, Qr(), Wl) : 0;
	}
	function ju() {
		for (; J !== null && !Ee();) Mu(J);
	}
	function Mu(e) {
		var t = jc(e.alternate, e, Ul);
		e.memoizedProps = e.pendingProps, t === null ? Fu(e) : J = t;
	}
	function Nu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = hc(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = hc(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5: Do(t);
			default: zc(n, t), t = J = li(t, Ul), t = jc(n, t, Ul);
		}
		e.memoizedProps = e.pendingProps, t === null ? Fu(e) : J = t;
	}
	function Pu(e, t, n, r) {
		Wi = Ui = null, Do(t), ka = null, Aa = 0;
		var i = t.return;
		try {
			if (ec(e, i, t, n, Y)) {
				Wl = 1, Ys(e, gi(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			Wl = 1, Ys(e, gi(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (H || r === 1 ? e = !0 : Vl || Y & 536870912 ? e = !1 : (Bl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = eo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Iu(t, e)) : Fu(t);
	}
	function Fu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Iu(t, Bl);
				return;
			}
			e = t.return;
			var n = Lc(t.alternate, t, Ul);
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
			var n = Rc(e.alternate, e);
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
		if (K & 6) throw Error(s(327));
		if (t !== null) {
			if (t === e.current) throw Error(s(177));
			if (a = t.lanes | t.childLanes, a |= Zr, Ze(e, n, a, o, c, l), e === q && (J = q = null, Y = 0), ou = t, au = e, su = n, cu = a, lu = i, uu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Xu(je, function() {
				return Uu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = D.T, D.T = null, i = O.p, O.p = 2, o = K, K |= 4;
				try {
					il(e, t, n);
				} finally {
					K = o, O.p = i, D.T = r;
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
				n = D.T, D.T = null;
				var r = O.p;
				O.p = 2;
				var i = K;
				K |= 4;
				try {
					_l(t, e);
					var a = zd, o = Tr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && wr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Er(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Cr(s, h), v = Cr(s, g);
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
					K = i, O.p = r, D.T = n;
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
				n = D.T, D.T = null;
				var r = O.p;
				O.p = 2;
				var i = K;
				K |= 4;
				try {
					al(e, t.alternate, t);
				} finally {
					K = i, O.p = r, D.T = n;
				}
			}
			iu = 3;
		}
	}
	function Bu() {
		if (iu === 4 || iu === 3) {
			iu = 0, De();
			var e = au, t = ou, n = su, r = uu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? iu = 5 : (iu = 0, ou = au = null, Vu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (ru = null), nt(n), t = t.stateNode, Le && typeof Le.onCommitFiberRoot == "function") try {
				Le.onCommitFiberRoot(Ie, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = D.T, i = O.p, O.p = 2, D.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					D.T = t, O.p = i;
				}
			}
			su & 3 && Hu(), rd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === fu ? du++ : (du = 0, fu = e) : du = 0, id(0, !1);
		}
	}
	function Vu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, oa(t)));
	}
	function Hu() {
		return Ru(), zu(), Bu(), Uu();
	}
	function Uu() {
		if (iu !== 5) return !1;
		var e = au, t = cu;
		cu = 0;
		var n = nt(su), r = D.T, i = O.p;
		try {
			O.p = 32 > n ? 32 : n, D.T = null, n = lu, lu = null;
			var a = au, o = su;
			if (iu = 0, ou = au = null, su = 0, K & 6) throw Error(s(331));
			var c = K;
			if (K |= 4, Pl(a.current), El(a, a.current, o, n), K = c, id(0, !1), Le && typeof Le.onPostCommitFiberRoot == "function") try {
				Le.onPostCommitFiberRoot(Ie, a);
			} catch {}
			return !0;
		} finally {
			O.p = i, D.T = r, Vu(e, t);
		}
	}
	function Wu(e, t, n) {
		t = gi(n, t), t = Zs(e.stateNode, t, 2), e = Va(e, t, 2), e !== null && (Xe(e, 2), rd(e));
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
					e = gi(n, e), n = Qs(2), r = Va(t, n, 2), r !== null && ($s(n, r, t, e), Xe(r, 2), rd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Gu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Rl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Hl = !0, i.add(n), e = Ku.bind(null, e, t, n), t.then(e, e));
	}
	function Ku(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (Wl === 4 || Wl === 3 && (Y & 62914560) === Y && 300 > I() - $l ? !(K & 2) && Su(e, 0) : ql |= n, Yl === Y && (Yl = 0)), rd(e);
	}
	function qu(e, t) {
		t === 0 && (t = Je()), e = ti(e, t), e !== null && (Xe(e, t), rd(e));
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
		return we(e, t);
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
					} else a = Y, a = Ge(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Ke(r, a) || (n = !0, ld(r, a));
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
		for (var t = I(), n = null, r = Zu; r !== null;) {
			var i = r.next, a = sd(r, t);
			a === 0 ? (r.next = null, n === null ? Zu = i : n.next = i, i === null && (Qu = n)) : (n = r, (e !== 0 || a & 3) && (ed = !0)), r = i;
		}
		iu !== 0 && iu !== 5 || id(e, !1), nd !== 0 && (nd = 0);
	}
	function sd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ze(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = qe(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = Ge(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Te(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Ke(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Te(r), nt(n)) {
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
			return r = cd.bind(null, e), n = we(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Te(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function cd(e, t) {
		if (iu !== 0 && iu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Hu() && e.callbackNode !== n) return null;
		var r = Y;
		return r = Ge(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (gu(e, r, t), sd(e, I()), e.callbackNode != null && e.callbackNode === n ? cd.bind(null, e) : null);
	}
	function ld(e, t) {
		if (Hu()) return null;
		gu(e, t, !0);
	}
	function ud() {
		Yd(function() {
			K & 6 ? we(ke, ad) : od();
		});
	}
	function dd() {
		if (nd === 0) {
			var e = la;
			e === 0 && (e = He, He <<= 1, !(He & 261888) && (He = 256)), nd = e;
		}
		return nd;
	}
	function fd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Xt("" + e);
	}
	function pd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function md(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = fd((i[st] || null).action), o = r.submitter;
			o && (t = (t = o[st] || null) ? fd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new yn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (nd !== 0) {
								var e = o ? pd(i, o) : new FormData(i);
								Cs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? pd(i, o) : new FormData(i), Cs(n, {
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
	for (var hd = 0; hd < Kr.length; hd++) {
		var gd = Kr[hd];
		qr(gd.toLowerCase(), "on" + (gd[0].toUpperCase() + gd.slice(1)));
	}
	qr(Rr, "onAnimationEnd"), qr(zr, "onAnimationIteration"), qr(Br, "onAnimationStart"), qr("dblclick", "onDoubleClick"), qr("focusin", "onFocus"), qr("focusout", "onBlur"), qr(Vr, "onTransitionRun"), qr(Hr, "onTransitionStart"), qr(Ur, "onTransitionCancel"), qr(Wr, "onTransitionEnd"), St("onMouseEnter", ["mouseout", "mouseover"]), St("onMouseLeave", ["mouseout", "mouseover"]), St("onPointerEnter", ["pointerout", "pointerover"]), St("onPointerLeave", ["pointerout", "pointerover"]), xt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), xt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), xt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), xt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), xt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), xt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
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
						Jr(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Jr(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[lt];
		n === void 0 && (n = t[lt] = /* @__PURE__ */ new Set());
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
			e[xd] = !0, bt.forEach(function(t) {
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
		n = i.bind(null, t, n, e), i = void 0, !cn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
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
					if (o = ht(s), o === null) return;
					if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
						r = a = o;
						continue a;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		an(function() {
			var r = a, i = $t(n), o = [];
			a: {
				var s = Gr.get(e);
				if (s !== void 0) {
					var c = yn, u = e;
					switch (e) {
						case "keypress": if (mn(n) === 0) break a;
						case "keydown":
						case "keyup":
							c = Ln;
							break;
						case "focusin":
							u = "focus", c = On;
							break;
						case "focusout":
							u = "blur", c = On;
							break;
						case "beforeblur":
						case "afterblur":
							c = On;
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
							c = En;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							c = Dn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							c = zn;
							break;
						case Rr:
						case zr:
						case Br:
							c = kn;
							break;
						case Wr:
							c = Bn;
							break;
						case "scroll":
						case "scrollend":
							c = xn;
							break;
						case "wheel":
							c = Vn;
							break;
						case "copy":
						case "cut":
						case "paste":
							c = An;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							c = Rn;
							break;
						case "toggle":
						case "beforetoggle": c = Hn;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = on(m, p), g != null && d.push(Td(m, g, h))), f) break;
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
					if (s = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", s && n !== Qt && (u = n.relatedTarget || n.fromElement) && (ht(u) || u[ct])) break a;
					if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (u = n.relatedTarget || n.toElement, c = r, u = u ? ht(u) : null, u !== null && (f = l(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (c = null, u = r), c !== u)) {
						if (d = En, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Rn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? s : _t(c), h = u == null ? s : _t(u), s = new d(g, m + "leave", c, n, i), s.target = f, s.relatedTarget = h, g = null, ht(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, c && u) b: {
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
					if (s = r ? _t(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var v = cr;
					else if (nr(s)) if (lr) v = vr;
					else {
						v = gr;
						var y = hr;
					}
					else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && qt(r.elementType) && (v = cr) : v = _r;
					if (v &&= v(e, r)) {
						rr(o, v, n, i);
						break a;
					}
					y && y(e, s, r), e === "focusout" && r && s.type === "number" && r.memoizedProps.value != null && B(s, "number", s.value);
				}
				switch (y = r ? _t(r) : window, e) {
					case "focusin":
						(nr(y) || y.contentEditable === "true") && (Or = y, kr = r, Ar = null);
						break;
					case "focusout":
						Ar = kr = Or = null;
						break;
					case "mousedown":
						jr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						jr = !1, Mr(o, n, i);
						break;
					case "selectionchange": if (Dr) break;
					case "keydown":
					case "keyup": Mr(o, n, i);
				}
				var b;
				if (Wn) b: {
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
				else Qn ? Xn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (qn && n.locale !== "ko" && (Qn || x !== "onCompositionStart" ? x === "onCompositionEnd" && Qn && (b = pn()) : (un = i, dn = "value" in un ? un.value : un.textContent, Qn = !0)), y = Ed(r, x), 0 < y.length && (x = new jn(x, e, null, n, i), o.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = Zn(n), b !== null && (x.data = b)))), (b = Kn ? $n(e, n) : er(e, n)) && (x = Ed(r, "onBeforeInput"), 0 < x.length && (y = new jn("onBeforeInput", "beforeinput", null, n, i), o.push({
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
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = on(e, n), i != null && r.unshift(Td(e, i, a)), i = on(e, t), i != null && r.push(Td(e, i, a))), e.tag === 3) return r;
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
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = on(n, a), l != null && o.unshift(Td(n, l, c))) : i || (l = on(n, a), l != null && o.push(Td(n, l, c)))), n = n.return;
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
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Ut(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Ut(e, "" + r);
				break;
			case "className":
				Ot(e, "class", r);
				break;
			case "tabIndex":
				Ot(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Ot(e, n, r);
				break;
			case "style":
				Kt(e, r, a);
				break;
			case "data": if (t !== "object") {
				Ot(e, "data", r);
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
				r = Xt("" + r), e.setAttribute(n, r);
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
				r = Xt("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Zt);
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
				n = Xt("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				Q("beforetoggle", e), Q("toggle", e), Dt(e, "popover", r);
				break;
			case "xlinkActuate":
				kt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				kt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				kt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				kt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				kt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				kt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				kt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				kt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				kt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Dt(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Jt.get(n) || n, Dt(e, n, r));
		}
	}
	function Nd(e, t, n, r, i, a) {
		switch (n) {
			case "style":
				Kt(e, r, a);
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
				typeof r == "string" ? Ut(e, r) : (typeof r == "number" || typeof r == "bigint") && Ut(e, "" + r);
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = Zt);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!z.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), a = e[st] || null, a = a == null ? null : a[n], typeof a == "function" && e.removeEventListener(t, a, i), typeof r == "function")) {
					typeof a != "function" && a !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Dt(e, n, r);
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
				zt(e, a, c, l, u, o, i, !1);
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
				t = a, n = o, e.multiple = !!r, t == null ? n != null && Bt(e, !!r, n, !0) : Bt(e, !!r, t, !1);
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
				Ht(e, r, i, a);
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
			default: if (qt(t)) {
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
				Rt(e, o, c, l, u, d, a, i);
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
				t = c, n = o, r = m, p == null ? !!r != !!n && (t == null ? Bt(e, !!n, n ? [] : "", !1) : Bt(e, !!n, t, !0)) : Bt(e, !!n, p, !1);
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
				Vt(e, p, m);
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
			default: if (qt(t)) {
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
					a[pt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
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
					ef(n), mt(n);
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
			else if (!e[pt]) switch (t) {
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
		mt(e);
	}
	var mf = /* @__PURE__ */ new Map(), hf = /* @__PURE__ */ new Set();
	function gf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var _f = O.d;
	O.d = {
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
		var t = gt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Ts(t) : _f.r(e);
	}
	var bf = typeof document > "u" ? null : document;
	function xf(e, t, n) {
		var r = bf;
		if (r && typeof t == "string" && t) {
			var i = Lt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), hf.has(i) || (hf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Pd(t, "link", e), yt(t), r.head.appendChild(t)));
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
			var i = "link[rel=\"preload\"][as=\"" + Lt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Lt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Lt(n.imageSizes) + "\"]")) : i += "[href=\"" + Lt(e) + "\"]";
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
			}, n), mf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Pd(t, "link", e), yt(t), r.head.appendChild(t)));
		}
	}
	function Tf(e, t) {
		_f.m(e, t);
		var n = bf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Lt(r) + "\"][href=\"" + Lt(e) + "\"]", a = i;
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
				r = n.createElement("link"), Pd(r, "link", e), yt(r), n.head.appendChild(r);
			}
		}
	}
	function Ef(e, t, n) {
		_f.S(e, t, n);
		var r = bf;
		if (r && e) {
			var i = vt(r).hoistableStyles, a = Af(e);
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
					yt(c), Pd(c, "link", e), c._p = new Promise(function(e, t) {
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
			var r = vt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), yt(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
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
			var r = vt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), yt(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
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
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = vt(i).hoistableStyles, r = n.get(t), r || (r = {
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
					var a = vt(i).hoistableStyles, o = a.get(e);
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
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = vt(i).hoistableScripts, r = n.get(t), r || (r = {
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
		return "href=\"" + Lt(e) + "\"";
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
		}), Pd(t, "link", n), yt(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + Lt(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Lt(n.href) + "\"]");
				if (r) return t.instance = r, yt(r), r;
				var i = h({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), yt(r), Pd(r, "style", i), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = Af(n.href);
				var a = e.querySelector(jf(i));
				if (a) return t.state.loading |= 4, t.instance = a, yt(a), a;
				r = Mf(n), (i = mf.get(i)) && Rf(r, i), a = (e.ownerDocument || e).createElement("link"), yt(a);
				var o = a;
				return o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Pd(a, "link", r), t.state.loading |= 4, Lf(a, n.precedence, e), t.instance = a;
			case "script": return a = Pf(n.src), (i = e.querySelector(Ff(a))) ? (t.instance = i, yt(i), i) : (r = n, (i = mf.get(a)) && (r = h({}, n), zf(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), yt(i), Pd(i, "link", r), e.head.appendChild(i), t.instance = i);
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
			if (!(a[pt] || a[ot] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, yt(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement("link"), yt(a);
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
		_currentValue: le,
		_currentValue2: le,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ye(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ye(0), this.hiddenUpdates = Ye(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = oi(3, null, null, t), e.current = a, a.stateNode = e, t = aa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Ra(a), e;
	}
	function tp(e) {
		return e ? (e = ii, e) : ii;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ba(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Va(e, r, t), n !== null && (hu(n, e, t), Ha(n, e, t));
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
			var t = ti(e, 67108864);
			t !== null && hu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = pu();
			t = tt(t);
			var n = ti(e, t);
			n !== null && hu(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 2, up(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 8, up(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function up(e, t, n, r) {
		if (sp) {
			var i = dp(r);
			if (i === null) wd(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = gt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = R(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ze(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									rd(a), !(K & 6) && (tu = I() + 500, id(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = ti(a, 2), s !== null && hu(s, a, 2), bu(), ip(a, 2);
					}
					if (a = dp(r), a === null && wd(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else wd(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = $t(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = ht(e), e !== null) {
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
		}, t !== null && (t = gt(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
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
		var t = ht(e.target);
		if (t !== null) {
			var n = l(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = u(n), t !== null) {
						e.blockedOn = t, it(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = d(n), t !== null) {
						e.blockedOn = t, it(e.priority, function() {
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
				Qt = r, n.target.dispatchEvent(r), Qt = null;
			} else return t = gt(n), t !== null && ap(t), e.blockedOn = n, !1;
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
				var a = gt(n);
				a !== null && (e.splice(t, 3), t -= 3, Cs(a, {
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
			var i = n[r], a = n[r + 1], o = i[st] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[st] || null) s = o.formAction;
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
			np(e.current, 2, null, e, null, null), bu(), t[ct] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = rt();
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
	O.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
		return e = p(t), e = e === null ? null : m(e), e = e === null ? null : e.stateNode, e;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.6",
		rendererPackageName: "react-dom",
		currentDispatcherRef: D,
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
		var n = !1, r = "", i = Ks, a = qs, o = Js;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, i, a, o, Pp), e[ct] = t.current, Sd(e), new Fp(t);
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
	return `${(typeof window > "u" ? void 0 : window.__PAPER_WAR_ASSET_BASE__)?.replace(/\/$/, "") ?? "/assets"}/${e.replace(/^\/?assets\//, "").replace(/^\//, "")}`;
}
//#endregion
//#region app/game/data.ts
var d = 1.4, f = 1600 * d, p = 900 * d, m = 1.35, h = .82, g = 1.25, _ = [
	"swordShield",
	"spearShield",
	"greatsword",
	"archer",
	"skirmisher",
	"warDrum",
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
		speed: 41,
		morale: 72,
		mass: 1.3,
		stability: 85,
		collisionRadius: 10,
		chargeDamage: 19,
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
				effect: "首次接触时获得 19 点基础冲锋伤害，并按质量与相对速度追加冲击伤害",
				trigger: "连续移动 3 秒且体力不低于 55% 后首次接敌"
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
		health: 580,
		armor: 58,
		shield: 0,
		accuracy: 72,
		evasion: 2,
		meleeDamage: 96,
		armorPierce: 42,
		attackInterval: 1.85,
		reach: 50,
		speed: 48,
		morale: 96,
		mass: 9.5,
		stability: 430,
		collisionRadius: 31,
		chargeDamage: 130,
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
				name: "恐惧巨兽",
				effect: "成功冲撞造成的士气打击额外增加 8 点；自身高士气但仍会因严重伤亡溃逃"
			},
			{
				name: "庞大目标",
				effect: "4 头/队，生命与稳定极高，但碰撞体积大、闪避低；盾枪对其伤害与正面枪阵效果完整生效"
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
	warDrum: 0,
	horseArcher: 0,
	cavalry: 0,
	warElephant: 0,
	heroInfantry: 0,
	heroArcher: 0,
	heroCavalry: 0
}, te = [
	1200,
	1450,
	1700,
	2e3,
	2300,
	2600,
	3e3,
	3500
], ne = {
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
function T(e, t = crypto.randomUUID()) {
	return {
		id: t,
		type: e,
		upgrades: {}
	};
}
function re(e, t) {
	return _.flatMap((n) => Array.from({ length: e[n] }, (e, r) => T(n, `${t}-${n}-${r}`)));
}
function ie(e) {
	return e.reduce((e, t) => e + v[t.type].cost, 0);
}
function ae(e, t, n) {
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
		"horseArcher",
		"warDrum",
		...s
	] : t === "hill" ? [
		"archer",
		"horseArcher",
		"skirmisher",
		"swordShield",
		"spearShield",
		"greatsword",
		"cavalry",
		"warDrum",
		...s
	] : [
		"swordShield",
		"greatsword",
		"spearShield",
		"archer",
		"skirmisher",
		"cavalry",
		"horseArcher",
		"warDrum",
		...s
	];
	for (e >= 2600 && t !== "river" && c.push("warElephant"); i >= 300 && r.length < 14;) {
		let e = c.filter((e) => v[e].cost <= i && (e !== "warDrum" || !r.some((e) => e.type === "warDrum")));
		if (!e.length) break;
		let t = e[Math.floor(o() * e.length)];
		r.push(T(t, `enemy-${n}-${r.length}`)), i -= v[t].cost;
	}
	if (!r.some((e) => ["swordShield", "spearShield"].includes(v[e.type].baseType))) {
		let e = r.findIndex((e) => e.type !== "swordShield");
		e >= 0 && (r[e] = T("swordShield", `enemy-${n}-front`));
	}
	return r;
}
//#endregion
//#region app/game/terrain.ts
function E(e, t, n, r) {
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
function oe(e) {
	if (e.terrain?.length) return e.terrain;
	let t = [];
	e.water && t.push(E(`${e.key}-water`, "深水", "water", e.water)), e.bridge && t.push(E(`${e.key}-bridge`, "桥面", "bridge", e.bridge));
	for (let [n, r] of (e.bridges ?? []).entries()) t.push(E(`${e.key}-bridge-${n}`, "桥面", "bridge", r));
	e.ford && t.push(E(`${e.key}-ford`, "浅滩", "ford", e.ford));
	for (let [n, r] of (e.fords ?? []).entries()) t.push(E(`${e.key}-ford-${n}`, "浅滩", "ford", r));
	return t;
}
function se(e, t, n) {
	let r = (e.y - t.y) * (n.x - t.x) - (e.x - t.x) * (n.y - t.y);
	if (Math.abs(r) > .001) return !1;
	let i = (e.x - t.x) * (n.x - t.x) + (e.y - t.y) * (n.y - t.y);
	return i < 0 ? !1 : i <= (n.x - t.x) ** 2 + (n.y - t.y) ** 2;
}
function ce(e, t) {
	if (t.type === "rect") return e.x >= t.bounds.x && e.x <= t.bounds.x + t.bounds.width && e.y >= t.bounds.y && e.y <= t.bounds.y + t.bounds.height;
	let n = !1, r = t.points;
	for (let t = 0, i = r.length - 1; t < r.length; i = t++) {
		let a = r[i], o = r[t];
		if (se(e, a, o)) return !0;
		a.y > e.y != o.y > e.y && e.x < (o.x - a.x) * (e.y - a.y) / (o.y - a.y) + a.x && (n = !n);
	}
	return n;
}
function D(e, t, n) {
	let r = n.x - t.x, i = n.y - t.y, a = r * r + i * i, o = a > 0 ? Math.max(0, Math.min(1, ((e.x - t.x) * r + (e.y - t.y) * i) / a)) : 0;
	return Math.hypot(e.x - (t.x + r * o), e.y - (t.y + i * o));
}
function O(e) {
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
function le(e, t, n) {
	return ce(e, n) ? !0 : t <= 0 ? !1 : O(n).some(([n, r]) => D(e, n, r) <= t);
}
function ue(e, t, n) {
	return ce(e, n) ? t <= 0 ? !0 : O(n).every(([n, r]) => D(e, n, r) >= t) : !1;
}
function k(e, t, n) {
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
function A(e, t, n) {
	return k(e, t, (e) => ce(n, e));
}
function j(e, t, n, r) {
	return k(e, t, (e) => le(n, r, e));
}
function M(e, t, n, r) {
	return k(e, t, (e) => ue(n, r, e));
}
function de(e) {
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
	return t === "wedge" && R(e) ? 1.2 : 1;
}
var ye = Math.PI * 2, be = .78, xe = .5;
function N(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function P(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function F(e, t) {
	return Math.atan2(t.y - e.y, t.x - e.x);
}
function Se(e) {
	return {
		x: e.x + Math.cos(e.facing) * 75,
		y: e.y + Math.sin(e.facing) * 75
	};
}
function Ce(e) {
	for (; e > Math.PI;) e -= ye;
	for (; e < -Math.PI;) e += ye;
	return e;
}
function we(e, t) {
	return e.x >= t.x && e.x <= t.x + t.width && e.y >= t.y && e.y <= t.y + t.height;
}
function Te(e, t) {
	let n = (e.x - t.x) / t.radiusX, r = (e.y - t.y) / t.radiusY;
	return n * n + r * r <= 1;
}
function Ee(e, t, n = 0) {
	if (t.collisionShape === "ellipse") {
		let r = t.x + t.width / 2, i = t.y + t.height / 2, a = t.width / 2 + n, o = t.height / 2 + n, s = (e.x - r) / a, c = (e.y - i) / o;
		return s * s + c * c < 1;
	}
	return e.x > t.x - n && e.x < t.x + t.width + n && e.y > t.y - n && e.y < t.y + t.height + n;
}
function De(e, t, n, r = 0) {
	let i = Math.ceil(P(e, t) / 22);
	for (let a = 0; a <= i; a += 1) {
		let o = a / Math.max(1, i);
		if (Ee({
			x: e.x + (t.x - e.x) * o,
			y: e.y + (t.y - e.y) * o
		}, n, r)) return !0;
	}
	return !1;
}
function I(e, t, n, r = 0) {
	let i = Math.ceil(P(t, n) / 16);
	for (let a = 0; a <= i; a += 1) {
		let o = a / Math.max(1, i);
		if (!L(e, {
			x: t.x + (n.x - t.x) * o,
			y: t.y + (n.y - t.y) * o
		}, r)) return !1;
	}
	return !0;
}
function Oe(e, t, n, r = 0) {
	if (I(e, t, n, r)) return [{ ...n }];
	let i = Math.floor((f - r * 2) / 42) + 1, a = Math.floor((p - r * 2) / 42) + 1, o = (e, t) => `${e},${t}`, s = (e, t) => ({
		x: N(r + e * 42, r, f - r),
		y: N(r + t * 42, r, p - r)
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
		return n.sort((e, t) => e.distance - t.distance), n.slice(0, 32).find((n) => I(e, t, n.point, r));
	}, d = u(t), m = u(n);
	if (!d || !m) return [];
	let h = o(d.column, d.row), g = o(m.column, m.row), _ = new Set([h]), v = /* @__PURE__ */ new Map(), y = new Map([[h, d.point], [g, m.point]]), b = new Map([[h, 0]]), x = new Map([[h, P(d.point, m.point)]]), S = [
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
			a.reverse(), a.length && P(a[0], t) < 42 && a.shift(), a.length && I(e, a[a.length - 1], n, r) && a.push({ ...n });
			let s = [], c = { ...t }, l = 0;
			for (; l < a.length;) {
				let t = -1;
				for (let n = a.length - 1; n >= l; --n) if (I(e, c, a[n], r)) {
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
			let p = (b.get(i) ?? Infinity) + P(d, f);
			p >= (b.get(a) ?? Infinity) || (v.set(a, i), b.set(a, p), x.set(a, p + P(f, m.point)), _.add(a));
		}
	}
	return [];
}
function ke(e, t, n) {
	let r = Math.max(0, t - n);
	return e * (1 - r / (r + 100));
}
function Ae(e, t, n) {
	return !t || e <= 0 ? 1 : n === "ranged" ? 1 - e / 100 : .78;
}
function je(e, t, n = 0) {
	return N(e - t + n, 25, 95);
}
function Me(e, t, n = !1) {
	let r = Ue(e), i = Ue(t);
	return r === "spearShield" && Ye(t) ? n ? 2.2 : 1.9 : r === "greatsword" && i === "swordShield" ? 1.15 : r === "cavalry" && We(t) ? 1.12 : 1;
}
function Ne(e, t) {
	return Math.max(0, e * t);
}
function Pe(e, t, n = !1, r = 0, i = "line") {
	let a = v[e], o = .7 + N(t, 0, 1) * .3, s = n && Ue(e) === "spearShield" ? 2.6 : 1, c = 1 + N(r, 0, 4) * .08;
	return a.stability * o * s * c * ge(i);
}
function Fe(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function Ie(e, t, n, r) {
	let i = e.x - n.x, a = e.y - n.y, o = t.x - e.x - (r.x - n.x), s = t.y - e.y - (r.y - n.y), c = o * o + s * s, l = c > 1e-4 ? N(-(i * o + a * s) / c, 0, 1) : 0;
	return Math.hypot(i + o * l, a + s * l);
}
function Le(e, t) {
	if (!e.hill) return 0;
	let n = (t.x - e.hill.x) / e.hill.radiusX, r = (t.y - e.hill.y) / e.hill.radiusY;
	return N(1 - Math.hypot(n, r), 0, 1);
}
function Re(e, t, n) {
	let r = P(t, n);
	if (!e.hill || r < .01) return 1;
	let i = N((Le(e, n) - Le(e, t)) / r * 180, -1, 1);
	return i > 0 ? 1 - i * .3 : 1 + -i * .2;
}
function ze(e, t, n) {
	let r = Le(e, t), i = Le(e, n);
	return r > .08 && i > .08 ? 0 : N((r - i - .08) / .55, 0, 1);
}
function Be(e, t) {
	let n = v[e], r = Ne(n.mass, t), i = N(t / Math.max(1, n.speed), 0, 1.35);
	return n.chargeDamage * i + r * .12 + (Ge(e) ? 60 * i : 0);
}
function L(e, t, n = 0) {
	if (t.x < n || t.x > 2240 - n || t.y < n || t.y > 1260 - n) return !1;
	for (let r of e.obstacles) if (Ee(t, r, n)) return !1;
	return !(j(e, "water", t, n) && !(M(e, "bridge", t, n) || M(e, "ford", t, n)));
}
function Ve(e, t, n) {
	let r = e.upgrades[t] ?? 0;
	return r ? t === "morale" ? n + r * 20 : n * (1 + r * (t === "speed" ? .1 : .15)) : n;
}
function He(e) {
	let t = v[e.type], n = e.statMultiplier;
	return {
		health: Ve(e.item, "health", t.health) * n,
		damage: Ve(e.item, "damage", t.meleeDamage) * n,
		speed: Ve(e.item, "speed", t.speed) * n,
		attackInterval: t.attackInterval / ((1 + (e.item.upgrades.speed ?? 0) * .1) * n),
		morale: Ve(e.item, "morale", t.morale) * n
	};
}
function Ue(e) {
	return v[e].baseType;
}
function We(e) {
	return Ue(e) === "archer" || e === "horseArcher" || e === "skirmisher";
}
function R(e) {
	return Ue(e) === "cavalry" || e === "horseArcher";
}
function Ge(e) {
	return Ue(e) === "cavalry";
}
function Ke(e) {
	return e.type === "horseArcher" && (e.mode === "环射" || e.mode === "绕后射击" || e.mode === "边退边射");
}
function qe(e) {
	return Ge(e.type) || e.type === "horseArcher" && e.ammo <= 0 && !Ke(e);
}
function Je(e) {
	return e === "warElephant";
}
function Ye(e) {
	return R(e) || Je(e);
}
function Xe(e) {
	return v[e].heroRetinue !== void 0;
}
function Ze(e) {
	return N(e.stamina / Math.max(1, e.maxStamina), 0, 1);
}
function Qe(e) {
	return .62 + Ze(e) * .38;
}
function $e(e) {
	return .72 + Ze(e) * .28;
}
function et(e) {
	return Ze(e) >= .55;
}
var tt = class {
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
function nt(e) {
	let t = e >>> 0;
	return t ^= t >>> 16, t = Math.imul(t, 2146121005), t ^= t >>> 15, t = Math.imul(t, 2221713035), t ^= t >>> 16, t & 1;
}
var rt = 1, it = 1, at = 1, ot = 1;
function st(e, t, n = "line") {
	return n === "shieldWall" ? Math.min(R(e) ? 6 : 10, t) : n === "column" ? Math.min(3, t) : n === "square" ? Math.min(Math.ceil(Math.sqrt(t)), t) : Je(e) ? Math.min(2, t) : R(e) ? Math.min(5, t) : Math.min(8, t);
}
function ct(e, t) {
	let n = v[e.type];
	if (n.heroRetinue !== void 0 && t === 0) return {
		x: e.x,
		y: e.y
	};
	let r = n.heroRetinue === void 0 ? t : t - 1, i = e.formation === "shieldWall" ? .82 : e.formation === "loose" ? 1.65 : e.formation === "square" ? .9 : e.formation === "wedge" ? .95 : 1, a = (n.collisionRadius * 2 + (R(e.type) ? 4 : 2)) * i, o = r % e.columns, s = Math.floor(r / e.columns), c = e.columns;
	e.formation === "wedge" && (s = Math.floor((Math.sqrt(8 * r + 1) - 1) / 2), o = r - s * (s + 1) / 2, c = s + 1), n.heroRetinue !== void 0 && (s += 1);
	let l = (o - (c - 1) / 2) * a, u = s * a, d = Math.cos(e.facing), f = Math.sin(e.facing), p = -f, m = d;
	return {
		x: e.x + p * l - d * u,
		y: e.y + m * l - f * u
	};
}
function lt(e, t) {
	let n = e.map((e) => e.x), r = e.map((e) => e.y);
	return {
		x: Math.min(...n) - t,
		y: Math.min(...r) - t,
		width: Math.max(...n) - Math.min(...n) + t * 2,
		height: Math.max(...r) - Math.min(...r) + t * 2
	};
}
function ut(e, t) {
	return !(e.x + e.width <= t.x || e.x >= t.x + t.width || e.y + e.height <= t.y || e.y >= t.y + t.height);
}
function dt(e) {
	return (R(e.type) ? [305 * d, 1295 * d] : [
		305 * d,
		790 * d,
		1295 * d
	]).reduce((t, n) => Math.abs(n - e.x) < Math.abs(t - e.x) ? n : t);
}
function ft(e, t, n, r) {
	let i = [], a = Array.from({ length: Math.floor(n.width / 10) + 1 }, (e, t) => n.x + t * 10), o = Array.from({ length: Math.floor(n.height / 8) + 1 }, (e, t) => r === "player" ? n.y + t * 8 : n.y + n.height - t * 8);
	for (let r of e) {
		let e = v[r.type].collisionRadius, s;
		for (let c of o) {
			for (let o of a) {
				let a = {
					...r,
					x: o,
					y: c
				}, l = r.soldiers.map((e, t) => ct(a, t));
				if (!l.every((r) => we(r, n) && L(t, r, e))) continue;
				let u = lt(l, e + 2);
				if (!i.some((e) => ut(u, e))) {
					s = {
						x: o,
						y: c,
						slots: l,
						bounds: u
					};
					break;
				}
			}
			if (s) break;
		}
		s && (r.x = s.x, r.y = s.y, r.soldiers.forEach((e, t) => {
			e.x = s.slots[t].x, e.y = s.slots[t].y;
		}), r.routeLane = dt(r), i.push(s.bounds));
	}
}
function pt(e, t, n, r) {
	let i = t === "player" ? 1 : 100003, a = t === "player" ? n.playerDeployment : n.enemyDeployment, o = t === "player" ? -Math.PI / 2 : Math.PI / 2, s = Math.min(6, Math.max(1, Math.ceil(e.length / 2))), c = e.map((e, n) => {
		let c = v[e.type], l = Math.floor(n / s), u = n % s, f = a.x + (u + 1) / (s + 1) * a.width + (l % 2 ? 24 : 0), p = t === "player" ? a.y + 52 + l * 94 : a.y + a.height - 52 - l * 94, m = t === "enemy" ? r : 1, h = Ve(e, "morale", c.morale) * m, g = {
			id: `${t}-${e.id}`,
			item: e,
			type: e.type,
			team: t,
			x: f,
			y: p,
			facing: o,
			desiredFacing: o,
			columns: st(e.type, c.soldiers),
			formation: "line",
			soldiers: [],
			morale: h,
			maxMorale: h,
			mode: "部署",
			orderedTargetId: void 0,
			moveOrder: void 0,
			moveOrderArrived: !1,
			brace: !1,
			ammo: (c.ammo ?? 0) * c.soldiers,
			shotTimer: .4 + n * .13,
			chargeDistance: 0,
			retreatTimer: 0,
			kills: 0,
			casualties: 0,
			damageDealt: 0,
			knockdowns: 0,
			chargeImpacts: 0,
			speedNow: 0,
			statMultiplier: m,
			routeLane: 790 * d,
			chargeCycles: 0,
			heroFrenzy: !1,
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
		}, _ = Ve(e, "health", c.health) * m;
		return g.soldiers = Array.from({ length: c.soldiers }, (n, r) => {
			let a = ct(g, r), s = Xe(e.type) && r === 0, l = _ * (s ? c.commanderHealthMultiplier ?? 1 : 1), u = R(e.type) ? 200 : Je(e.type) ? 160 : 100;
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
	return ft(c, n, a, t), c;
}
var mt = class {
	constructor(e) {
		this.projectiles = [], this.impacts = [], this.damageEffects = [], this.notices = [], this.phase = "deployment", this.elapsed = 0, this.speed = 1, this.paused = !1, this.inspect = !1, this.accumulator = 0, this.ended = !1, this.options = e, this.stepSequence = nt(e.seed);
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
		}, this.random = new tt(e.seed), this.regiments = [...pt(e.playerArmy, "player", this.map, 1), ...pt(e.enemyArmy, "enemy", this.map, e.enemyStatMultiplier ?? 1)];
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
		let t = this.stepSequence % 2 == 0 ? this.regiments : [...this.regiments].reverse();
		this.stepSequence += 1;
		for (let n of t) this.updateRegiment(n, e);
		for (let t of this.regiments) this.updateStamina(t, e);
		this.resolveChargeContacts(), this.resolveSoldierCollisions();
		for (let t of this.regiments) this.recenterFormation(t, e);
		this.updateProjectiles(e), this.updateMorale(e), this.checkEnd();
	}
	updateStamina(e, t) {
		for (let n of this.survivingSoldiers(e)) {
			let r = Math.hypot(n.velocityX, n.velocityY), i = this.elapsed - n.lastAttackAt < 1.4, a = this.hasWarDrumSupport(e, n);
			if (r > 8) {
				let r = R(e.type) ? 3.1 : 2.35;
				n.stamina = Math.max(0, n.stamina - r * xe * t);
			} else if (i) n.stamina = Math.max(0, n.stamina - 1.1 * xe * t);
			else {
				let r = R(e.type) ? Xe(e.type) ? 11.5 : 10 : Xe(e.type) ? 6.2 : 5.1;
				n.stamina = Math.min(n.maxStamina, n.stamina + r * 2 * this.warDrumStaminaRecoveryMultiplier(e, n) * t);
			}
			a && (n.stamina = Math.min(n.maxStamina, n.stamina + 4 * t)), et(n) || (n.movingTime = 0, n.impactReadyUntil = 0, n.impactSpeed = 0, n.chargeHitIds = []);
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
	hasWarDrumSupport(e, t) {
		let n = t ? [t] : this.livingSoldiers(e);
		return this.activeWarDrums(e.team).some((t) => t.id !== e.id && n.some((e) => e.alive && !e.routed && P(t, e) <= 420));
	}
	warDrumSupportCoverage(e) {
		let t = this.livingSoldiers(e);
		return t.length ? t.filter((t) => this.hasWarDrumSupport(e, t)).length / t.length : 0;
	}
	warDrumAccuracyBonus(e, t) {
		return 6 * (t ? +!!this.hasWarDrumSupport(e, t) : this.warDrumSupportCoverage(e));
	}
	warDrumDamageBonus(e, t) {
		return 2 * (t ? +!!this.hasWarDrumSupport(e, t) : this.warDrumSupportCoverage(e));
	}
	warDrumArmorPierceBonus(e, t) {
		return 2 * (t ? +!!this.hasWarDrumSupport(e, t) : this.warDrumSupportCoverage(e));
	}
	warDrumMoraleLossMultiplier(e, t) {
		let n = t ? +!!this.hasWarDrumSupport(e, t) : this.warDrumSupportCoverage(e);
		return 1 - (1 - h) * n;
	}
	warDrumStaminaRecoveryMultiplier(e, t) {
		return this.hasWarDrumSupport(e, t) ? g : 1;
	}
	tryWarDrumRally(e) {
		if (e.type !== "warDrum" || e.skillUses > 0 || e.morale <= 0 || !this.livingSoldiers(e).length) return;
		let t = this.regiments.filter((t) => t.id !== e.id && t.team === e.team && !t.withdrawn && !t.shattered && (t.mode === "溃逃" || t.morale <= 0 && t.casualtyRoutTriggered) && this.survivingSoldiers(t).length > 0 && this.survivingSoldiers(t).some((t) => P(t, e) <= 420)).sort((t, n) => P(t, e) - P(n, e))[0];
		if (t) {
			e.skillUses = 1, t.morale = Math.max(t.morale, t.maxMorale * .3), t.routedAt = -1, t.rallyProgress = 0, t.rallyUntil = this.elapsed + 2.2, t.rallyProtectionUntil = this.elapsed + 8, t.mode = "重整", t.speedNow = 0, this.notices.push({
				id: ot++,
				team: e.team,
				text: `${e.team === "player" ? "我方" : "敌军"}战鼓重整！${v[t.type].name}恢复 30% 士气`,
				ttl: 3.6,
				maxTtl: 3.6
			});
			for (let e of this.survivingSoldiers(t)) e.routed = !1, e.movingTime = 0, e.impactReadyUntil = 0, e.impactSpeed = 0, e.chargeHitIds = [], e.velocityX = 0, e.velocityY = 0, e.path = [], e.stuckTime = 0;
		}
	}
	preRoutMoraleFloor(e, t) {
		if (Xe(e.type) && t > 0) return e.maxMorale;
		if (e.shattered || e.casualtyRoutTriggered || t <= 0) return 0;
		let n = 1 - t / e.soldiers.length;
		return e.maxMorale * N((.74 - n) * .65, 0, .36);
	}
	heroSkillActive(e) {
		return !!(v[e.type].heroSkill && e.skillActiveUntil > this.elapsed);
	}
	heroAttackIntervalMultiplier(e) {
		return (e.type === "heroArcher" && this.heroSkillActive(e) ? .5 : 1) * (e.heroFrenzy ? 1 / 1.3 : 1);
	}
	heroMovementMultiplier(e) {
		return e.type === "heroCavalry" && this.heroSkillActive(e) ? 1.6 : 1;
	}
	tryActivateHeroSkill(e, t, n, r) {
		let i = v[e.type], a = i.heroSkill;
		!a || this.heroSkillActive(e) || this.elapsed < e.skillReadyAt || (e.type === "heroCavalry" ? r <= He(e).speed * 4 : e.type === "heroArcher" ? r <= this.effectiveRange(e) && this.hasLineOfSight(e, t) : n <= i.reach + v[t.type].collisionRadius + 28) && (e.skillActiveUntil = this.elapsed + a.duration, e.skillReadyAt = this.elapsed + a.cooldown, e.skillUses += 1, e.type === "heroArcher" && (e.shotTimer *= .5));
	}
	tryActivateCasualtyFrenzy(e) {
		if (e.heroFrenzy || v[e.type].passiveSkill?.key !== "lastStandFrenzy") return;
		let t = e.soldiers.filter((e) => e.alive);
		if (!(!t.length || t.length / e.soldiers.length > .5)) {
			e.heroFrenzy = !0;
			for (let e of t) e.stamina = e.maxStamina;
		}
	}
	updateRegiment(e, t) {
		let n = this.survivingSoldiers(e);
		if (!n.length) {
			e.speedNow = 0;
			return;
		}
		if (this.tryActivateCasualtyFrenzy(e), e.type === "warDrum" && this.tryWarDrumRally(e), We(e.type) && (e.ammo = n.reduce((e, t) => e + t.ammo, 0)), Xe(e.type)) {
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
		if (e.moveOrder) {
			this.updateMoveOrder(e, n, t);
			return;
		}
		let r = this.pickTarget(e);
		if (!r) {
			e.speedNow = 0;
			return;
		}
		let i = this.regimentDistance(e, r);
		if (e.targetId = r.id, !(r.mode === "溃逃" || r.mode === "败退" ? this.survivingSoldiers(r) : this.livingSoldiers(r)).length) return;
		let a = this.targetPointFor(e, r), o = P(e, a);
		if (e.desiredFacing = F(e, a), this.tryActivateHeroSkill(e, r, i, o), (r.mode === "溃逃" || r.mode === "败退") && !We(e.type)) {
			let n = v[e.type].reach + 22;
			e.mode = "追击", e.brace = !1, o > n ? this.moveRegiment(e, a, t, 1.25) : e.speedNow = 0;
		} else if (e.type === "horseArcher") this.updateHorseArcher(e, r, t);
		else if (e.type === "skirmisher") this.updateSkirmisher(e, r, t);
		else if (We(e.type)) this.updateArcher(e, r, t);
		else if (e.type === "warDrum") this.updateWarDrum(e, r, t);
		else if (Ge(e.type)) this.updateCavalry(e, r, o, t);
		else {
			let n = v[e.type].reach + 22, s = e.mode === "接战" && i < 260;
			e.brace = e.type === "spearShield" && Ye(r.type) && o < 190 && e.speedNow < 8, e.mode = e.brace ? "枪阵" : i <= n + 18 || s ? "接战" : "推进", o > n ? this.moveRegiment(e, a, t) : (e.speedNow = 0, e.facing += Ce(e.desiredFacing - e.facing) * Math.min(1, t * 4));
		}
		this.updateSoldiers(e, r, t);
	}
	updateMoveOrder(e, t, n) {
		let r = e.moveOrder;
		if (!r) return;
		let i = v[e.type], a = P(e, r);
		e.orderedTargetId = void 0, e.targetId = void 0, e.brace = !1, e.moveOrderArrived || (e.mode = "移动", e.desiredFacing = F(e, r), a > Math.max(18, i.collisionRadius * 1.4) ? this.moveRegiment(e, r, n) : (e.x = r.x, e.y = r.y, e.speedNow = 0, e.moveOrderArrived = !0));
		let o = this.closestThreat(e), s = o ? this.regimentDistance(e, o) : Infinity;
		if (o) {
			let t = this.targetPointFor(e, o);
			this.tryActivateHeroSkill(e, o, s, P(e, t));
		}
		if (e.moveOrderArrived) {
			let t = o ? i.reach + v[o.type].collisionRadius + 18 : 0;
			e.brace = !!(o && Ue(e.type) === "spearShield" && R(o.type) && s < 190 && e.speedNow < 8), e.mode = e.brace ? "枪阵" : s <= t ? "接战" : "坚守", e.speedNow = 0, o && We(e.type) && e.ammo > 0 && s <= this.effectiveRange(e) && this.hasLineOfSight(e, o) && (e.mode = "射击", e.desiredFacing = F(e, this.targetPointFor(e, o)), e.facing += Ce(e.desiredFacing - e.facing) * Math.min(1, n * 5), e.shotTimer -= n, e.shotTimer <= 0 && this.fireVolley(e, o) > 0 && (e.shotTimer = (i.reload ?? 2.25) * this.heroAttackIntervalMultiplier(e)));
		}
		this.updateSoldiers(e, o, n, e.moveOrderArrived), e.moveOrderArrived && t.filter((t, n) => P(t, ct(e, n)) <= i.collisionRadius * 3).length < Math.ceil(t.length * .75) && (e.mode = "移动");
	}
	updateRouting(e, t, n) {
		if (e.routedAt < 0) {
			e.routedAt = this.elapsed, e.rallyProgress = 0, e.routCount += 1, e.targetId = void 0, e.orderedTargetId = void 0, e.moveOrder = void 0, e.moveOrderArrived = !1, this.restoreMoraleForVictory(e.team === "player" ? "enemy" : "player");
			for (let e of t) e.path = [], e.stuckTime = 0;
		}
		e.mode = e.shattered ? "败退" : "溃逃", e.brace = !1, e.morale = 0;
		for (let e of t) e.routed = !0, e.movingTime = 0, e.impactReadyUntil = 0, e.impactSpeed = 0, e.chargeHitIds = [];
		let r = this.activeRegiments(e.team === "player" ? "enemy" : "player").reduce((t, n) => Math.min(t, P(e, n)), Infinity), i = {
			x: e.shattered ? N(e.x, 50, f - 50) : N(e.routeLane, 50, f - 50),
			y: e.team === "player" ? p - 44 : 44
		};
		if (this.moveRegiment(e, i, n, be), this.moveRoutingSoldiers(e, t, n), e.shattered && Math.abs(e.y - i.y) < 10) {
			e.withdrawn = !0, e.speedNow = 0;
			return;
		}
		if (e.shattered || (this.elapsed - e.routedAt >= 3.5 && r > 260 ? e.rallyProgress += n : e.rallyProgress = Math.max(0, e.rallyProgress - n * .45), e.rallyProgress < 4.5)) return;
		let a = t.length / e.soldiers.length;
		e.morale = e.maxMorale * N(.54 + a * .18, .58, .72), e.routedAt = -1, e.rallyProgress = 0, e.rallyUntil = this.elapsed + 1.8, e.rallyProtectionUntil = this.elapsed + 12, e.mode = "重整", e.speedNow = 0;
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
			let o = ct(e, i), s = this.localWaypointFor(a, o, r.collisionRadius), c = F(a, s), l = {
				x: a.x + Math.cos(c) * 24,
				y: a.y + Math.sin(c) * 24
			}, u = P(a, o), d = u > 260 ? 2.8 : u > 160 ? 2.15 : u > 90 ? 1.45 : 1, f = He(e).speed * this.terrainSpeed(a, e.type, l) * be * d, p = Math.min(P(a, s), f * n), m = {
				x: a.x + Math.cos(c) * p,
				y: a.y + Math.sin(c) * p
			}, h = {
				x: a.x,
				y: a.y
			};
			L(this.map, m, r.collisionRadius) && (a.x = m.x, a.y = m.y);
			let g = P(h, a);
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
			let n = P(e, t);
			n >= o || (i = e, a = t, o = n);
		}
		return {
			sourceSoldier: i,
			targetSoldier: a,
			distance: i && a ? o : P(e, t)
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
		if (n) return n;
		e.orderedTargetId = void 0;
		let r = this.activeRegiments(t), i = r.length ? r : this.routedRegiments(t);
		if (!i.length) return;
		let a = new Map(i.map((t) => [t.id, this.regimentDistance(e, t)])), o = i.reduce((e, t) => a.get(t.id) < a.get(e.id) ? t : e), s = a.get(o.id), c = i.find((t) => t.id === e.targetId), l = c ? a.get(c.id) : Infinity, u = We(e.type) && !(e.type === "horseArcher" && e.ammo <= 0);
		if (u && s < (R(o.type) ? 285 : 205)) return e.type === "horseArcher" && c && l <= s + 48 ? c : o;
		let d = c ? v[e.type].reach + v[c.type].collisionRadius + 24 : 0, f = !!c && Ye(e.type) && Ue(c.type) === "spearShield" && l > d && i.some((e) => Ue(e.type) !== "spearShield");
		if (c && !f && l < 520 && l <= s + 90 && (!u || this.hasLineOfSight(e, c))) return c;
		let p = i[0], m = Infinity;
		for (let t of i) {
			let n = a.get(t.id), r = n;
			Ue(e.type) === "spearShield" && Ye(t.type) && (r -= 260), R(e.type) && (Ue(t.type) === "spearShield" ? r += t.brace ? 720 : 480 : (r -= 180, We(t.type) && (r -= 220))), Je(e.type) && (r -= Math.min(24, this.livingSoldiers(t).length) * 7, Ue(t.type) === "spearShield" ? r += t.brace ? 620 : 310 : We(t.type) ? r -= 210 : r -= 90), Ue(e.type) === "greatsword" && Ue(t.type) === "swordShield" && (r -= 130), e.type === "skirmisher" && Ye(t.type) && (r -= 180), R(e.type) && t.type === "warDrum" && (r -= 240), u && (t.type === "greatsword" && (r -= 90), t.type === "warDrum" && (r -= 70), v[t.type].shield === 0 && (r -= 45), n <= this.effectiveRange(e) && (this.hasLineOfSight(e, t) ? r -= 260 : r += 220)), r < m && (p = t, m = r);
		}
		return p;
	}
	closestThreat(e, t) {
		let n = this.activeRegiments(e.team === "player" ? "enemy" : "player"), r = n.reduce((t, n) => t ? this.regimentDistance(e, n) < this.regimentDistance(e, t) ? n : t : n, void 0), i = t ? n.find((e) => e.id === t.id) : void 0;
		return r && i && this.regimentDistance(e, i) <= this.regimentDistance(e, r) + 48 ? i : r;
	}
	escapePoint(e, t, n, r = [t]) {
		let i = F(t, e), a = v[e.type].collisionRadius, o = [
			i,
			i + Math.PI / 3,
			i - Math.PI / 3,
			i + Math.PI / 2,
			i - Math.PI / 2
		].map((t) => ({
			x: N(e.x + Math.cos(t) * n, a + 4, f - a - 4),
			y: N(e.y + Math.sin(t) * n, a + 4, p - a - 4)
		}));
		return o.filter((e) => L(this.map, e, a)).sort((e, t) => Math.min(...r.map((e) => P(t, e))) - Math.min(...r.map((t) => P(e, t))))[0] ?? o[0];
	}
	updateArcher(e, t, n) {
		let r = v[e.type], i = this.effectiveRange(e), a = this.closestThreat(e) ?? t, o = this.regimentDistance(e, a), s = R(a.type) ? 220 : 155, c = o < s ? a : t, l = this.targetPointFor(e, c), u = this.regimentDistance(e, c), d = e.speedNow <= 1, f = this.escapePoint(e, this.targetPointFor(e, a), R(a.type) ? 340 : 265), p = o > 55 && (I(this.map, e, f, r.collisionRadius) || e.stuckTime < .38);
		if (e.brace = !1, e.ammo <= 0 || o < s && !p) {
			e.mode = "弓兵近战", e.desiredFacing = F(e, l);
			let t = r.reach + v[c.type].collisionRadius;
			P(e, l) > t ? this.moveRegiment(e, l, n, 1.04) : e.speedNow = 0;
			return;
		}
		if (o < s) {
			e.mode = "拉开距离", this.moveRegiment(e, f, n, 1.32), e.desiredFacing = F(e, l), e.facing += Ce(e.desiredFacing - e.facing) * Math.min(1, n * 8);
			return;
		}
		if (u <= i && this.hasLineOfSight(e, t)) {
			if (e.mode = "射击", e.speedNow = 0, e.facing += Ce(e.desiredFacing - e.facing) * Math.min(1, n * 5), !d) {
				e.shotTimer = Math.max(e.shotTimer, .12);
				return;
			}
			e.shotTimer -= n, e.shotTimer <= 0 && e.ammo > 0 && this.fireVolley(e, t) > 0 && (e.shotTimer = (r.reload ?? 2.25) * this.heroAttackIntervalMultiplier(e));
			return;
		}
		e.mode = "推进", this.moveRegiment(e, l, n);
	}
	updateSkirmisher(e, t, n) {
		let r = v[e.type], i = this.closestThreat(e) ?? t, a = this.regimentDistance(e, i), o = a < 115 ? i : t, s = this.targetPointFor(e, o);
		if (e.brace = !1, e.desiredFacing = F(e, s), e.ammo <= 0) {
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
		e.facing += Ce(e.desiredFacing - e.facing) * Math.min(1, n * 8), e.shotTimer -= n, this.regimentDistance(e, o) <= c && this.hasLineOfSight(e, o) && e.shotTimer <= 0 && this.fireVolley(e, o, e.speedNow > 1 ? -8 : 0, 1, r.soldiers, !0) > 0 && (e.shotTimer = r.reload ?? 3.1);
	}
	updateWarDrum(e, t, n) {
		let r = v[e.type], i = this.closestThreat(e) ?? t, a = this.regimentDistance(e, i), o = this.activeRegiments(e.team).filter((t) => t.id !== e.id && t.type !== "warDrum");
		if (e.brace = !1, e.desiredFacing = F(e, this.targetPointFor(e, i)), !o.length) {
			let i = this.targetPointFor(e, t), a = r.reach + v[t.type].collisionRadius;
			e.mode = this.regimentDistance(e, t) <= a ? "接战" : "推进", e.mode === "推进" ? this.moveRegiment(e, i, n) : e.speedNow = 0;
			return;
		}
		if (a < 190) {
			let t = this.escapePoint(e, this.targetPointFor(e, i), 300);
			I(this.map, e, t, r.collisionRadius) ? (e.mode = "战鼓支援", this.moveRegiment(e, t, n, 1.35)) : (e.mode = "接战", e.speedNow = 0);
			return;
		}
		let s = o.reduce((e, n) => this.regimentDistance(n, t) < this.regimentDistance(e, t) ? n : e), c = F(t, s), l = {
			x: N(s.x + Math.cos(c) * 190, r.collisionRadius + 4, f - r.collisionRadius - 4),
			y: N(s.y + Math.sin(c) * 190, r.collisionRadius + 4, p - r.collisionRadius - 4)
		};
		e.mode = "战鼓支援", P(e, l) > 58 ? this.moveRegiment(e, l, n) : e.speedNow = 0;
	}
	updateHorseArcher(e, t, n) {
		let r = v[e.type];
		if (e.ammo <= 0) {
			if (Ke(e)) {
				e.path = [], e.pathTargetX = e.x, e.pathTargetY = e.y, e.orbitBlockedTime = 0, e.chargeDistance = 0, e.chargeParticipantIds = [], e.chargeResolved = !1, e.breakthroughUntil = 0, e.breakthroughX = void 0, e.breakthroughY = void 0;
				for (let t of this.livingSoldiers(e)) t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [];
			}
			let r = this.targetPointFor(e, t);
			this.updateCavalry(e, t, P(e, r), n);
			return;
		}
		let i = this.effectiveRange(e), a = this.closestThreat(e, t) ?? t, o = this.targetPointFor(e, a), s = this.regimentDistance(e, a), c = this.activeRegiments(e.team === "player" ? "enemy" : "player").filter((t) => this.regimentDistance(e, t) < 420), l = c.some((t, n) => c.some((r, i) => i > n && Math.abs(Ce(F(e, t) - F(e, r))) > Math.PI * .55)), u = s < 185 ? a : t, d = this.targetPointFor(e, u), m = this.regimentDistance(e, u), h = this.escapePoint(e, o, 330, c.length > 1 ? c : [a]), g = L(this.map, h, r.collisionRadius) && I(this.map, e, h, r.collisionRadius);
		if (e.brace = !1, s < 92 && !g) {
			e.mode = "弓兵近战", e.desiredFacing = F(e, d);
			let t = r.reach + v[u.type].collisionRadius;
			P(e, d) > t ? this.moveRegiment(e, d, n, 1.08) : e.speedNow = 0;
			return;
		}
		let _ = h, y = -8;
		if (s >= 150 && !l) {
			let t = {
				x: u.x,
				y: u.y
			}, n = P(e, t), i = F(t, e), a = (t) => {
				let a = i + t * Math.PI / 2, o = N(270 - n, -125, 125);
				return {
					x: N(e.x + Math.cos(a) * 220 + Math.cos(i) * o, r.collisionRadius + 4, f - r.collisionRadius - 4),
					y: N(e.y + Math.sin(a) * 220 + Math.sin(i) * o, r.collisionRadius + 4, p - r.collisionRadius - 4)
				};
			}, o = e.orbitDirection === 1 ? -1 : 1, s = [e.orbitDirection, o].map((e) => ({
				direction: e,
				point: a(e)
			})).filter((t) => L(this.map, t.point, r.collisionRadius) && I(this.map, e, t.point, r.collisionRadius)), c = v[u.type].shield > 0, l = s[0];
			l && (l.direction !== e.orbitDirection && (e.orbitDirection = l.direction, e.path = []), _ = l.point), e.mode = c ? "绕后射击" : "环射", y = -6;
		} else e.mode = "边退边射";
		let b = {
			x: e.x,
			y: e.y
		};
		this.moveRegiment(e, _, n, 1.18);
		let x = P(b, e), S = x > .12 ? y : 0;
		x < .12 ? (e.orbitBlockedTime += n, e.orbitBlockedTime > .38 && (e.orbitDirection = e.orbitDirection === 1 ? -1 : 1, e.orbitBlockedTime = 0, e.path = [])) : e.orbitBlockedTime = Math.max(0, e.orbitBlockedTime - n * 2), e.desiredFacing = F(e, d), e.facing += Ce(e.desiredFacing - e.facing) * Math.min(1, n * 8), e.shotTimer -= n, m <= i && this.hasLineOfSight(e, u) && e.shotTimer <= 0 && this.fireVolley(e, u, S, 1, 8, !0) > 0 && (e.shotTimer = r.reload ?? 1.9);
	}
	updateCavalry(e, t, n, r) {
		let i = v[e.type], a = this.targetPointFor(e, t), o = this.regimentDistance(e, t), s = e.type === "horseArcher" && e.ammo <= 0, c = s ? this.closestThreat(e) ?? t : t, l = this.targetPointFor(e, c), u = this.regimentDistance(e, c), d = s ? 420 : 340, m = s ? 250 : 340, h = s ? 520 : 430;
		if (this.resolveCavalryChargeIfReady(e), e.chargeResolved && e.breakthroughUntil > this.elapsed && e.breakthroughX !== void 0 && e.breakthroughY !== void 0) {
			let t = {
				x: e.breakthroughX,
				y: e.breakthroughY
			};
			e.mode = "凿穿", this.moveRegiment(e, t, r, 1.18), P(e, t) < 48 && (e.breakthroughUntil = 0, e.retreatTimer = Math.max(e.retreatTimer, 1.2));
			return;
		}
		if (e.chargeResolved) {
			if (e.breakthroughUntil = 0, u < d || e.retreatTimer > 0) {
				e.retreatTimer = Math.max(0, e.retreatTimer - r), e.mode = "拉开距离", this.moveRegiment(e, this.escapePoint(e, l, h), r, 1.28);
				return;
			}
			e.chargeResolved = !1, e.chargeParticipantIds = [], e.breakthroughX = void 0, e.breakthroughY = void 0, e.retreatTimer = 0, e.chargeDistance = 0;
			for (let t of this.livingSoldiers(e)) t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [];
		}
		let g = this.livingSoldiers(e), _ = g.length ? g.reduce((e, t) => e + Ze(t), 0) / g.length : 1, y = e.type === "horseArcher" ? .7 : .62;
		if (!e.chargeResolved && e.chargeParticipantIds.length === 0 && e.chargeDistance < 1 && _ < y) {
			let t = e.mode === "拉开距离" && u < d;
			u < (e.mode === "重整" ? m : 340) || t ? (e.mode = "拉开距离", this.moveRegiment(e, this.escapePoint(e, l, h), r, 1.28)) : (e.mode = "重整", e.speedNow = 0);
			return;
		}
		if (e.chargeParticipantIds.length > 0 && o < 210) {
			let t = F(e, a), n = {
				x: N(a.x + Math.cos(t) * 155, i.collisionRadius + 4, f - i.collisionRadius - 4),
				y: N(a.y + Math.sin(t) * 155, i.collisionRadius + 4, p - i.collisionRadius - 4)
			};
			e.mode = "接战", this.moveRegiment(e, L(this.map, n, i.collisionRadius) ? n : a, r, 1.12);
			return;
		}
		if (e.retreatTimer > 0) {
			e.retreatTimer = Math.max(0, e.retreatTimer - r), e.mode = "拉开距离", this.moveRegiment(e, this.escapePoint(e, l, h), r, 1.28);
			return;
		}
		e.retreatTimer = 0, e.mode = o < 50 ? "接战" : "推进", n >= 40 || o < 50 ? this.moveRegiment(e, a, r, 1.08) : e.speedNow = 0;
	}
	terrainSpeed(e, t, n) {
		let r = 1, i = A(this.map, "ford", e);
		i && (r *= .55), R(t) && i && (r *= .78);
		let a = A(this.map, "marsh", e);
		return a && (r *= .62), R(t) && a && (r *= .72), n && (r *= Re(this.map, e, n)), r;
	}
	waypointFor(e, t) {
		let n = v[e.type].collisionRadius;
		if (I(this.map, e, t, n)) return e.path = [], t;
		let r = Math.hypot(t.x - e.pathTargetX, t.y - e.pathTargetY) > 140;
		for ((!e.path.length || r) && (e.path = Oe(this.map, e, t, n), e.pathTargetX = t.x, e.pathTargetY = t.y); e.path.length > 1 && P(e, e.path[0]) < 30;) e.path.shift();
		return e.path[0] ?? t;
	}
	moveRegiment(e, t, n, r = 1) {
		let i = He(e), a = this.waypointFor(e, t), o = {
			x: e.x,
			y: e.y
		}, s = F(e, a), c = {
			x: e.x + Math.cos(s) * 24,
			y: e.y + Math.sin(s) * 24
		}, l = this.terrainSpeed(e, e.type, c), u = this.livingSoldiers(e), d = .62 + (u.length ? u.reduce((e, t) => e + Ze(t), 0) / u.length : 1) * .38, f = i.speed * r * he(e.formation) * l * d * this.heroMovementMultiplier(e), p = Math.min(P(e, a), f * n), m = {
			x: e.x + Math.cos(s) * p,
			y: e.y + Math.sin(s) * p
		};
		if (L(this.map, m, v[e.type].collisionRadius)) e.x = m.x, e.y = m.y, e.speedNow = f, R(e.type) && e.mode === "推进" && (e.chargeDistance += p);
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
		let h = P(o, e), g = P(o, t), _ = P(e, t);
		_ > 45 && (h < .08 || _ >= g - .02) ? e.stuckTime += n : e.stuckTime = Math.max(0, e.stuckTime - n * 2), e.stuckTime > .55 && (e.path = [], e.stuckTime = 0), e.facing += Ce(s - e.facing) * Math.min(1, n * 3.3);
	}
	localWaypointFor(e, t, n) {
		if (I(this.map, e, t, n)) return e.path = [], t;
		let r = Math.hypot(t.x - e.pathTargetX, t.y - e.pathTargetY) > 48;
		for ((!e.path.length && e.stuckTime > .24 && this.elapsed >= e.pathRetryAt || e.path.length && r) && (e.path = Oe(this.map, e, t, n), e.pathTargetX = t.x, e.pathTargetY = t.y, e.pathRetryAt = this.elapsed + .65); e.path.length > 1 && P(e, e.path[0]) < n + 14;) e.path.shift();
		if (e.path[0] && I(this.map, e, e.path[0], n)) return e.path[0];
		e.path = [];
		let i = this.map.obstacles.find((r) => De(e, t, r, n));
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
		].filter((t) => L(this.map, t, n) && I(this.map, e, t, n)).sort((n, r) => P(e, n) + P(n, t) - P(e, r) - P(r, t))[0] ?? t;
	}
	walkableGuardPoint(e, t, n, r) {
		if (L(this.map, n, r)) return n;
		let i = F(t, n), a = N(P(t, n), 48, 118), o = [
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
			x: N(t.x + Math.cos(i + n) * e, r, 2240 - r),
			y: N(t.y + Math.sin(i + n) * e, r, 1260 - r)
		}))).filter((e) => L(this.map, e, r)).sort((t, i) => {
			let a = I(this.map, e, t, r), o = I(this.map, e, i, r);
			return P(t, n) + P(e, t) * .12 + (a ? 0 : 180) - P(i, n) - P(e, i) * .12 - (o ? 0 : 180);
		})[0] ?? {
			x: t.x,
			y: t.y
		};
	}
	nudgeStuckSoldier(e, t, n) {
		let r = F(e, t), i = e.avoidDirection, a = [
			r + i * Math.PI / 2,
			r - i * Math.PI / 2,
			r + i * Math.PI * .72,
			r - i * Math.PI * .72,
			r + Math.PI
		].flatMap((t) => [n * 2.4, n * 3.4].map((n) => ({
			x: e.x + Math.cos(t) * n,
			y: e.y + Math.sin(t) * n
		}))).filter((t) => L(this.map, t, n) && I(this.map, e, t, n)).map((r) => {
			let i = this.soldiers.reduce((t, i) => !i.alive || i.id === e.id ? t : t + +(P(r, i) < n * 2.5), 0);
			return {
				point: r,
				score: P(r, t) + i * 34
			};
		}).sort((e, t) => e.score - t.score)[0]?.point;
		return a ? (e.x = a.x, e.y = a.y, e.path = [], e.pathTargetX = t.x, e.pathTargetY = t.y, e.pathRetryAt = this.elapsed + .35, e.stuckTime = -.2, e.avoidDirection *= -1, !0) : !1;
	}
	assignSoldierTargets(e, t) {
		let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
		for (let i of e) {
			let e, a = Infinity;
			for (let n of t) {
				let t = r.get(n.id) ?? 0, o = i.targetSoldierId === n.id ? 28 : 0, s = P(i, n) + t * 62 - o;
				s >= a || (e = n, a = s);
			}
			e && (n.set(i.id, e), i.targetSoldierId = e.id, r.set(e.id, (r.get(e.id) ?? 0) + 1));
		}
		return n;
	}
	updateSoldiers(e, t, n, r = !0) {
		let i = v[e.type], a = He(e), o = t ? t.mode === "溃逃" || t.mode === "败退" ? this.survivingSoldiers(t) : this.livingSoldiers(t) : [], s = this.livingSoldiers(e), c = s.find((e) => e.isCommander), l = e.mode === "拉开距离" || e.mode === "边退边射", u = this.assignSoldierTargets(s, o), d = s.reduce((e, t) => ({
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
			let m = ct(e, f), h = P(p, m), g = P(p, d), _ = s.length > 3 && g > 230, y = u.get(p.id) ?? this.nearestSoldier(p, o), b = y ? P(p, y) : Infinity, x = We(e.type) && (e.mode === "弓兵近战" || p.ammo <= 0), S = l && !(x && e.type !== "horseArcher"), C = i.reach + (y && t ? v[t.type].collisionRadius : 0);
			if (r && t && y && !_ && b <= C && e.mode !== "重整" && !S && (!We(e.type) || x || b < 42)) {
				p.facing = F(p, y), p.attackTimer <= 0 && (this.meleeAttack(e, p, t, y), p.attackTimer = a.attackInterval * this.heroAttackIntervalMultiplier(e) * this.random.between(.82, 1.15), p.stamina = Math.max(0, p.stamina - 4.5 * xe), p.lastAttackAt = this.elapsed), p.path = [], p.stuckTime = Math.max(0, p.stuckTime - n * 3), p.velocityX = 0, p.velocityY = 0;
				continue;
			}
			let w = s.reduce((e, t) => t.id !== p.id && P(p, t) < 118 ? e + 1 : e, 0), ee = o.reduce((e, t) => P(p, t) < 132 ? e + 1 : e, 0), te = s.length > 3 && g > 215, ne = w < Math.min(2, s.length - 1) || te, T = !!y && b < 145 && (y.hp / y.maxHp < .3 || y.hp <= a.damage * 1.45), re = Math.max(0, ee - w - 1), ie = (e.mode === "接战" || e.mode === "凿穿" || e.mode === "弓兵近战" || e.mode === "追击" ? 82 : 25) + (T ? 105 : 0) - b * .22 - re * 52, ae = h * .28 + (ne ? 58 : 0) + re * 46, E = r && R(e.type) && !e.chargeResolved && (e.mode === "推进" || e.mode === "接战") && (h < 190 || T), oe = r && !S && !_ && y && b < (R(e.type) ? 260 : 220) && (e.mode === "接战" || e.mode === "凿穿" || e.mode === "弓兵近战" || e.mode === "追击" || E) && (T || E || !te && ie >= ae), se = s.reduce((e, t) => t.id === p.id || e && P(p, e) <= P(p, t) ? e : t, void 0), ce = c && !p.isCommander ? {
				x: c.x + (m.x - e.x) * .72,
				y: c.y + (m.y - e.y) * .72
			} : void 0, D = c && ce ? this.walkableGuardPoint(p, c, ce, i.collisionRadius) : void 0, O = c ? P(p, c) : 0, le = !!D && (O > 145 || O > 105 && !!(y && P(y, c) > 210)), ue = D || (te ? {
				x: d.x * .68 + m.x * .32,
				y: d.y * .68 + m.y * .32
			} : ne && se && P(p, se) > 95 ? {
				x: se.x * .58 + m.x * .42,
				y: se.y * .58 + m.y * .42
			} : m), k = oe && !le ? y : ue, A = Math.max(h, P(p, ue)), j = oe ? 1.48 : _ ? 4.2 : A > 260 ? 3 : A > 170 ? 2.3 : A > 105 ? 1.65 : A > 65 ? 1.25 : 1, M = this.localWaypointFor(p, k, i.collisionRadius), de = F(p, M), fe = {
				x: p.x + Math.cos(de) * 24,
				y: p.y + Math.sin(de) * 24
			}, pe = Math.min(P(p, M), a.speed * Qe(p) * this.heroMovementMultiplier(e) * this.terrainSpeed(p, e.type, fe) * j * n), me = {
				x: p.x + Math.cos(de) * pe,
				y: p.y + Math.sin(de) * pe
			}, he = {
				x: p.x,
				y: p.y
			};
			if (L(this.map, me, i.collisionRadius)) p.x = me.x, p.y = me.y;
			else {
				let e = {
					x: me.x,
					y: p.y
				}, t = {
					x: p.x,
					y: me.y
				};
				L(this.map, e, i.collisionRadius) ? p.x = e.x : L(this.map, t, i.collisionRadius) && (p.y = t.y);
			}
			let ge = P(he, k), _e = P(p, k), ve = P(he, p);
			_e > i.collisionRadius * 1.8 && (ve < .08 || _e >= ge - .02) ? p.stuckTime += n : p.stuckTime = Math.max(0, p.stuckTime - n * 2.5);
			let ye = p.stuckTime > .55 && this.nudgeStuckSoldier(p, k, i.collisionRadius), be = ye ? 0 : P(he, p) / Math.max(n, .001);
			p.velocityX = ye ? 0 : (p.x - he.x) / Math.max(n, .001), p.velocityY = ye ? 0 : (p.y - he.y) / Math.max(n, .001), (!We(e.type) || R(e.type)) && et(p) && (e.mode === "推进" || e.mode === "移动" || R(e.type) && !e.chargeResolved && (e.mode === "接战" || e.mode === "凿穿" || e.ammo > 0 && Ke(e))) && be > 8 ? ((Je(e.type) || e.type === "horseArcher" && e.ammo > 0) && p.movingTime <= 0 && p.impactReadyUntil <= this.elapsed && (p.chargeHitIds = []), p.movingTime += n, p.impactSpeed = Math.max(p.impactSpeed, be), p.movingTime >= 3 && (p.impactReadyUntil = this.elapsed + 1.25)) : p.impactReadyUntil <= this.elapsed && (p.movingTime = 0, p.impactSpeed = 0, p.chargeHitIds = []), p.facing = e.facing;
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
	meleeAttack(e, t, n, r) {
		t.attackPulse = 1, t.attackAttempts += 1;
		let i = v[e.type], a = v[n.type], o = He(e);
		if ((!We(e.type) || R(e.type)) && et(t) && t.movingTime >= 3 && t.impactReadyUntil >= this.elapsed && t.chargeHitIds.length === 0 && (this.triggerChargeImpact(e, t, n, r), !r.alive)) return;
		let s = F(r, t), c = Math.abs(Ce(s - r.facing)), l = c < Math.PI / 3, u = c > Math.PI * 2 / 3, d = e.type === "heroInfantry" && this.heroSkillActive(e), f = (e.type === "heroInfantry" || e.type === "heroArcher") && this.heroSkillActive(e), p = d ? 100 : je(i.accuracy * e.statMultiplier * $e(t) + (t.isCommander ? 12 : 0), a.evasion * n.statMultiplier, (u ? 12 : 0) + this.warDrumAccuracyBonus(e, t));
		if (this.random.next() * 100 > p) return;
		let m = ke((o.damage + this.warDrumDamageBonus(e, t)) * $e(t) * (t.isCommander ? i.commanderDamageMultiplier ?? 1 : 1), a.armor * n.statMultiplier, i.armorPierce * e.statMultiplier * (f ? 1.5 : 1) + this.warDrumArmorPierceBonus(e, t)) * Me(e.type, n.type, e.brace);
		if (m *= Ae(a.shield, l, "melee"), u && Ue(e.type) === "greatsword" && (m *= 1.25), m *= this.elevationDamageMultiplier(e, n), this.applyDamage(n, r, m, e, t), Je(e.type)) {
			let n = this.regiments.filter((t) => t.team !== e.team).flatMap((e) => this.survivingSoldiers(e).map((t) => ({
				regiment: e,
				soldier: t
			}))).filter((e) => e.soldier.id !== r.id && P(r, e.soldier) <= 64).sort((e, t) => P(r, e.soldier) - P(r, t.soldier)).slice(0, 2);
			for (let r of n) this.applyDamage(r.regiment, r.soldier, m * .3, e, t, F(t, r.soldier), "melee");
		}
	}
	triggerChargeImpact(e, t, n, r) {
		let i = Je(e.type), a = qe(e);
		if (t.chargeHitIds.includes(r.id) || !i && t.chargeHitIds.length > 0 || i && t.chargeHitIds.length >= 4) return !1;
		let o = v[e.type], s = t.chargeHitIds.length === 0;
		t.chargeHitIds.push(r.id);
		let c = Fe({
			x: t.velocityX,
			y: t.velocityY
		}, {
			x: r.velocityX,
			y: r.velocityY
		}), l = Ne(o.mass * (t.isCommander ? 1.2 : 1), c) * ve(e.type, e.formation);
		return s && (t.stamina = Math.max(0, t.stamina - (Ge(e.type) ? 25 : 18) * xe)), !a && !i && (t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0), this.applyChargeImpact(e, t, n, r, l, c), i && t.chargeHitIds.length >= 4 && (t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0), !0;
	}
	applyChargeImpact(e, t, n, r, i, a) {
		let o = v[e.type], s = v[n.type], c = F(t, r), l = Math.abs(Ce(F(r, t) - r.facing)), u = Ue(n.type) === "spearShield" && n.brace && Ye(e.type) && l < Math.PI / 3, d = i * (u ? .35 : 1);
		e.chargeImpacts += 1;
		let f = Be(e.type, a) * e.statMultiplier * (u ? .35 : 1);
		f = ke(f, s.armor * n.statMultiplier, o.armorPierce * .5), f *= this.elevationDamageMultiplier(e, n), this.applyDamage(n, r, f, e, t, c, "charge"), u && this.applyDamage(e, t, 24 * n.statMultiplier, n, r, c + Math.PI, "brace");
		let p = s.collisionRadius * 2 + 10, m = this.survivingSoldiers(n).filter((e) => e.id !== r.id && e.knockedUntil <= this.elapsed && P(e, r) <= p).length, h = Pe(n.type, Ze(r), u, m, n.formation) * n.statMultiplier, g = r.alive && d >= h;
		if (g) {
			e.knockdowns += 1;
			let t = N(1.05 + (d / Math.max(1, h) - 1) * .75, 1.05, 2.8), n = N((d - h) * 2.4, 45, 180);
			r.knockedUntil = this.elapsed + t, r.knockdownStarted = this.elapsed, r.knockbackX = Math.cos(c) * n, r.knockbackY = Math.sin(c) * n, r.movingTime = 0, r.impactReadyUntil = 0, r.impactSpeed = 0, r.chargeHitIds = [];
		}
		if (qe(e) && this.registerCavalryChargeImpact(e, t, r, d, h, g, u, c), this.elapsed - n.lastChargeShockAt > .65) {
			let t = d * .018 + (Je(e.type) ? 9.5 : Ge(e.type) ? 4 : 1.5) + (g ? 2 : 0);
			n.morale = Math.max(0, n.morale - t), n.lastChargeShockAt = this.elapsed;
		}
		this.impacts.push({
			id: it++,
			x: r.x,
			y: r.y,
			angle: c,
			force: d,
			stability: h,
			ttl: g ? .62 : .42,
			maxTtl: g ? .62 : .42,
			knockdown: g
		});
	}
	registerCavalryChargeImpact(e, t, n, r, i, a, o, s) {
		if (e.chargeParticipantIds.includes(t.id) || e.chargeParticipantIds.push(t.id), !o && r >= i && (a || !n.alive)) {
			let t = v[e.type].collisionRadius, r = [
				0,
				.28,
				-.28
			].map((e) => ({
				x: N(n.x + Math.cos(s + e) * 210, t + 4, f - t - 4),
				y: N(n.y + Math.sin(s + e) * 210, t + 4, p - t - 4)
			})).find((e) => L(this.map, e, t));
			r && (e.breakthroughX = r.x, e.breakthroughY = r.y);
		}
		this.resolveCavalryChargeIfReady(e);
	}
	resolveCavalryChargeIfReady(e) {
		let t = this.livingSoldiers(e).length, n = Math.max(1, Math.ceil(t * .75));
		e.chargeResolved || e.chargeParticipantIds.length < n || (e.chargeResolved = !0, e.chargeCycles += 1, e.lastChargeImpact = this.elapsed, e.chargeDistance = 0, e.breakthroughX !== void 0 && e.breakthroughY !== void 0 ? (e.breakthroughUntil = this.elapsed + 2.4, e.retreatTimer = 0) : (e.breakthroughUntil = 0, e.retreatTimer = Math.max(e.retreatTimer, 1.35)));
	}
	applyDamage(e, t, n, r, i, a, o = "melee", s = !1) {
		if (!t.alive) return;
		if (t.isCommander && Xe(e.type) && !s) {
			let s = e.soldiers.filter((e) => e.alive && !e.routed && !e.isCommander).sort((e, n) => P(t, e) - P(t, n))[0];
			s && (this.applyDamage(e, s, n * .7, r, i, a, o, !0), n *= .3);
		}
		let c = t.routed;
		r && (n *= this.elevationDefenseMultiplier(r, e));
		let l = Math.max(0, Math.min(t.hp, n));
		if (l <= 0) return;
		r && (r.damageDealt += l), t.hitPulse = 1, t.hitAngle = a ?? (i ? F(i, t) : t.facing), t.hp -= l, e.lastDamageAt = this.elapsed;
		let u = o === "melee" && !We(e.type) && (e.mode === "接战" || e.mode === "枪阵"), d = l * .012 * (u ? .45 : 1) * this.warDrumMoraleLossMultiplier(e, t);
		Xe(e.type) || (e.morale = Math.max(0, e.morale - d)), c && r && r.morale > 0 && (r.morale = Math.min(r.maxMorale, r.morale + .45));
		let f = t.hp <= 0;
		if (this.damageEffects.push({
			id: at++,
			x: t.x,
			y: t.y,
			damage: l,
			kind: o,
			ttl: o === "charge" ? 1.18 : .92,
			maxTtl: o === "charge" ? 1.18 : .92,
			killed: f
		}), !f) return;
		t.alive = !1, t.routed = !1, t.deathTime = this.elapsed, t.knockedUntil = 0, t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [], t.knockbackX = 0, t.knockbackY = 0, t.velocityX = 0, t.velocityY = 0, t.path = [], t.stuckTime = 0, e.casualties += 1, this.tryActivateCasualtyFrenzy(e);
		let p = 3.2 + e.maxMorale / Math.max(1, e.soldiers.length) * .55;
		Xe(e.type) || (e.morale = Math.max(0, e.morale - p * (u ? .8 : 1) * this.warDrumMoraleLossMultiplier(e, t))), r && (r.kills += 1, r.morale > 0 && (r.morale = Math.min(r.maxMorale, r.morale + .9))), i && (i.kills += 1);
	}
	fireVolley(e, t, n = 0, r = 1, i = 8, a = !1) {
		let o = this.livingSoldiers(e).filter((e) => e.ammo > 0), s = this.visibleTargetSoldiers(e, t).map((e) => ({
			soldier: e,
			distance: o.reduce((t, n) => Math.min(t, P(n, e)), Infinity)
		})), c = s.reduce((e, t) => Math.min(e, t.distance), Infinity), l = s.filter((e) => e.distance <= c + 82).map((e) => e.soldier);
		if (!o.length || !l.length) return 0;
		let u = a ? o.length : Math.min(i, Math.max(3, Math.ceil(o.length / 3))), d = v[e.type], f = this.elevationModifier(e, t), p = [...o], h = 0;
		for (let i = 0; i < u && p.length; i += 1) {
			let i = Math.floor(this.random.next() * p.length), [a] = p.splice(i, 1), o = [...l].sort((e, t) => P(a, e) - P(a, t)).slice(0, Math.min(3, l.length)), s = o[Math.floor(this.random.next() * o.length)];
			a.attackPulse = 1, a.attackAttempts += 1, a.shotsFired += 1, --a.ammo, a.stamina = Math.max(0, a.stamina - 1.8 * xe), a.lastAttackAt = this.elapsed, e.ammo = Math.max(0, e.ammo - 1), h += 1;
			let c = F(a, s), u = d.projectileSpeed ?? 285, g = P(a, s) / u, _ = e.type === "skirmisher" && Ye(t.type) ? m : 1;
			this.projectiles.push({
				id: rt++,
				team: e.team,
				sourceRegimentId: e.id,
				targetSoldierId: s.id,
				x: a.x,
				y: a.y,
				vx: Math.cos(c) * u,
				vy: Math.sin(c) * u,
				ttl: g,
				damage: (Ve(e.item, "damage", d.rangedDamage ?? 23) * e.statMultiplier + this.warDrumDamageBonus(e, a)) * $e(a) * (a.isCommander ? d.commanderDamageMultiplier ?? 1 : 1) * r * _ * this.elevationDamageMultiplier(e, t),
				armorPierce: d.armorPierce * e.statMultiplier * (e.type === "heroArcher" && this.heroSkillActive(e) ? 1.5 : 1) + this.warDrumArmorPierceBonus(e, a),
				impactForce: e.type === "skirmisher" ? 110 : 0,
				hit: this.random.next() * 100 <= je(d.accuracy * e.statMultiplier * $e(a) + (a.isCommander ? 12 : 0), v[t.type].evasion * t.statMultiplier, f + n + this.warDrumAccuracyBonus(e, a) + _e(t.formation)),
				kind: e.type === "skirmisher" ? "javelin" : "arrow"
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
					let i = v[e.type], a = Math.atan2(n.vy, n.vx), o = n.kind === "javelin" && R(e.type) && !e.chargeResolved && (e.mode === "推进" || e.mode === "接战" || e.mode === "凿穿" || e.mode === "移动") && this.livingSoldiers(e).some((e) => e.movingTime >= 3 && e.impactReadyUntil >= this.elapsed), s = Math.abs(Ce(a + Math.PI - r.facing)) < Math.PI / 3, c = ke(n.damage, i.armor * e.statMultiplier, n.armorPierce);
					if (c *= Ae(i.shield, s, "ranged"), this.applyDamage(e, r, c, t, void 0, a, "ranged"), o) {
						e.chargeResolved = !0, e.chargeDistance = 0, e.chargeParticipantIds = [], e.breakthroughUntil = 0, e.breakthroughX = void 0, e.breakthroughY = void 0, e.retreatTimer = Math.max(e.retreatTimer, 1.4), e.mode = "拉开距离", e.speedNow = 0, e.moveOrder = void 0, e.moveOrderArrived = !1, e.path = [];
						for (let t of this.livingSoldiers(e)) t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [], t.velocityX = 0, t.velocityY = 0;
					}
					if (n.kind === "javelin" && r.alive) {
						let o = i.collisionRadius * 2 + 10, s = this.survivingSoldiers(e).filter((e) => e.id !== r.id && e.knockedUntil <= this.elapsed && P(e, r) <= o).length, c = Pe(e.type, Ze(r), e.type === "spearShield" && e.brace, s, e.formation) * e.statMultiplier, l = n.impactForce >= c;
						if (l) {
							t && (t.knockdowns += 1);
							let e = n.impactForce / Math.max(1, c);
							r.knockedUntil = this.elapsed + N(.8 + (e - 1) * .55, .8, 1.65), r.knockdownStarted = this.elapsed;
							let i = N((n.impactForce - c) * 1.35, 32, 105);
							r.knockbackX = Math.cos(a) * i, r.knockbackY = Math.sin(a) * i, r.movingTime = 0, r.impactReadyUntil = 0, r.impactSpeed = 0, r.chargeHitIds = [];
						}
						this.impacts.push({
							id: it++,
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
				}
			}
			this.projectiles.splice(t, 1);
		}
	}
	updateMorale(e) {
		for (let t of this.regiments) {
			let n = this.survivingSoldiers(t).length, r = t.soldiers.length;
			if (!n || t.morale <= 0) continue;
			if (Xe(t.type)) {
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
			let a = this.activeRegiments(t.team === "player" ? "enemy" : "player").filter((e) => P(t, e) < 125), o = a.filter((e) => e.targetId === t.id && (e.mode === "接战" || e.mode === "追击")).map((e) => F(t, e)), s = this.warDrumMoraleLossMultiplier(t), c = o.some((e) => Math.abs(Ce(e - t.facing)) > Math.PI * .58);
			o.some((e, t) => o.some((n, r) => r > t && Math.abs(Ce(e - n)) > Math.PI * .58)) ? t.morale -= e * 2.4 * s : c && (t.morale -= e * 1.1 * s), i > .6 && (t.morale -= e * i * .8 * s), !a.length && t.speedNow < 8 && this.elapsed - t.lastDamageAt > 4 && (t.morale = Math.min(t.maxMorale, t.morale + e * 2)), t.rallyProtectionUntil > this.elapsed && (t.morale = Math.max(t.morale, t.maxMorale * .22)), t.morale = Math.max(t.morale, this.preRoutMoraleFloor(t, n)), t.morale = Math.max(0, t.morale);
		}
	}
	resolveChargeContacts() {
		let e = new Map(this.regiments.map((e) => [e.id, e])), t = this.soldiers.filter((t) => {
			let n = e.get(t.regimentId);
			return !!(n && (R(n.type) || Je(n.type)) && !(n.type === "horseArcher" && n.ammo <= 0 && Ke(n)) && !n.chargeResolved && t.alive && !t.routed && t.knockedUntil <= this.elapsed && et(t) && t.movingTime >= 3 && t.impactReadyUntil >= this.elapsed && t.chargeHitIds.length < (Je(n.type) ? 4 : 1));
		}), n = this.soldiers.filter((e) => e.alive && !e.routed), r = [];
		for (let i of t) {
			let t = e.get(i.regimentId), a = v[t.type].collisionRadius;
			for (let o of n) {
				if (o.team === i.team) continue;
				let n = e.get(o.regimentId);
				if (!n) continue;
				let s = (a + v[n.type].collisionRadius) * 1.05;
				Ie({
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
		let n = this.survivingSoldiers(e);
		if (n.length < 2 || e.withdrawn) return;
		let r = n.reduce((e, t) => ({
			x: e.x + t.x / n.length,
			y: e.y + t.y / n.length
		}), {
			x: 0,
			y: 0
		}), i = n.reduce((t, r, i) => {
			let a = ct(e, i);
			return {
				x: t.x + a.x / n.length,
				y: t.y + a.y / n.length
			};
		}, {
			x: 0,
			y: 0
		}), a = r.x - i.x, o = r.y - i.y, s = Math.hypot(a, o), c = R(e.type) ? 165 : 125;
		if (s <= c) return;
		let l = Math.min(s - c, He(e).speed * t * 1.35), u = {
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
		return !!(this.map.hill && Te(e, this.map.hill));
	}
	highGroundAdvantage(e, t) {
		return ze(this.map, e, t);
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
		return !We(e.type) || !this.map.hill ? t : this.isOnHill(e) ? t * 1.3 : t;
	}
	terrainStatus(e) {
		if (A(this.map, "bridge", e)) return {
			name: "桥面",
			detail: "正常移速 · 狭窄通道会压缩阵型",
			tone: "neutral"
		};
		if (A(this.map, "ford", e)) return {
			name: "浅滩减速",
			detail: R(e.type) ? "骑兵当前移速约 -57%" : "当前移速 -45%",
			tone: "penalty"
		};
		if (A(this.map, "marsh", e)) return {
			name: "浅沼减速",
			detail: R(e.type) ? "骑兵当前移速约 -55%" : "当前移速 -38%",
			tone: "penalty"
		};
		if (this.isOnHill(e)) {
			let t = {
				x: e.x + Math.cos(e.facing) * 24,
				y: e.y + Math.sin(e.facing) * 24
			}, n = Re(this.map, e, t), r = Math.round(Math.abs(n - 1) * 100), i = n < .98 ? `上坡移速 -${r}%` : n > 1.02 ? `下坡移速 +${r}%` : "沿等高线移动";
			return {
				name: n < .98 ? "正在上坡" : n > 1.02 ? "正在下坡" : "高地",
				detail: We(e.type) ? `${i} · 射程 +30% · 仅对低地目标获得攻防加成` : `${i} · 仅对低地目标获得攻防加成`,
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
		return [...this.targetableSoldiers(t)].sort((t, n) => P(e, t) - P(e, n)).some((e) => n.some((t) => !this.map.obstacles.some((n) => n.blocksProjectiles && De(t, e, n))));
	}
	visibleTargetSoldiers(e, t) {
		let n = this.livingSoldiers(e), r = this.targetableSoldiers(t);
		if (!n.length || !r.length) return [];
		let i = Math.max(1, Math.floor(n.length / 4)), a = n.filter((e, t) => t % i === 0);
		return r.filter((e) => a.some((t) => !this.map.obstacles.some((n) => n.blocksProjectiles && De(t, e, n))));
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
			regiments: this.regiments.map((e) => {
				let t = e.soldiers.filter((e) => e.alive).length;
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
					shotsFired: e.soldiers.reduce((e, t) => e + t.shotsFired, 0)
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
			return e + t.soldiers.reduce((e, t) => e + (t.alive ? n * N(t.hp / Math.max(1, t.maxHp), 0, 1) : 0), 0);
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
		}, o = He(e).speed * this.terrainSpeed(e, e.type, a) * this.heroMovementMultiplier(e), s = (e) => e.length ? e.reduce((t, n) => ({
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
		}, u = r ? Fe(c, l) : o, d = n.length ? n.reduce((e, t) => e + Ze(t), 0) / n.length : 0, f = d >= .8 ? "精力充沛" : d >= .6 ? "尚有余力" : d >= .4 ? "疲惫" : d >= .2 ? "非常疲惫" : "精疲力尽", p = .72 + d * .28, m = this.warDrumSupportCoverage(e), h = 6 * m, g = this.heroSkillActive(e), _ = e.type === "heroInfantry" && g, y = (e.type === "heroInfantry" || e.type === "heroArcher") && g, b = (Ve(e.item, "damage", t.meleeDamage) * e.statMultiplier + 2 * m) * p, x = (t.rangedDamage ? Ve(e.item, "damage", t.rangedDamage) * e.statMultiplier + 2 * m : 0) * p, S = t.armorPierce * e.statMultiplier * (y ? 1.5 : 1) + 2 * m, C = r ? u : u * (.62 + d * .38), w = Math.ceil(n.length / Math.max(1, e.columns)), ee = Math.min(4, Math.max(0, w - 1));
		return {
			regiment: e,
			definition: t,
			alive: n.length,
			max: e.soldiers.length,
			averageHp: n.length ? n.reduce((e, t) => e + t.hp / t.maxHp, 0) / n.length : 0,
			averageStamina: d,
			fatigueName: f,
			effectiveRange: this.effectiveRange(e),
			hitChance: _ ? 100 : Math.round(r ? je(t.accuracy * e.statMultiplier * p, v[r.type].evasion * r.statMultiplier, this.elevationModifier(e, r) + (We(e.type) ? _e(r.formation) : 0) - (e.type === "horseArcher" && e.speedNow > 1 ? 6 : 0) + h) : t.accuracy * e.statMultiplier * p + h),
			supportAccuracyBonus: h,
			supportCoverage: m,
			targetName: r ? v[r.type].name : "尚未锁定",
			orderedTarget: !!e.orderedTargetId && e.orderedTargetId === e.targetId,
			commanderAlive: n.some((e) => e.isCommander),
			guardCount: n.filter((e) => !e.isCommander).length,
			terrainName: i.name,
			terrainDetail: i.detail,
			terrainTone: i.tone,
			impactReady: n.filter((e) => et(e) && e.impactReadyUntil > this.elapsed).length,
			impactRelativeSpeed: C,
			impactForce: Ne(t.mass, C) * ve(e.type, e.formation),
			impactDamage: Be(e.type, C),
			effectiveStability: Pe(e.type, d, e.brace, ee, e.formation) * e.statMultiplier,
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
		return !n || !r || n.team !== "player" || r.team === n.team || !this.survivingSoldiers(r).length ? !1 : (n.moveOrder = void 0, n.moveOrderArrived = !1, n.orderedTargetId = r.id, n.targetId = r.id, n.path = [], !0);
	}
	nearestWalkableOrderPoint(e, t) {
		let n = v[e.type].collisionRadius, r = {
			x: N(t.x, n + 4, f - n - 4),
			y: N(t.y, n + 4, p - n - 4)
		};
		if (L(this.map, r, n)) return r;
		for (let e = 24; e <= 240; e += 24) {
			let i = Array.from({ length: 24 }, (t, i) => {
				let a = i / 24 * Math.PI * 2;
				return {
					x: N(r.x + Math.cos(a) * e, n + 4, f - n - 4),
					y: N(r.y + Math.sin(a) * e, n + 4, p - n - 4)
				};
			}).filter((e) => L(this.map, e, n)).sort((e, n) => P(e, t) - P(n, t));
			if (i[0]) return i[0];
		}
	}
	issueMoveOrder(e, t) {
		if (this.phase !== "battle") return !1;
		let n = this.regiments.find((t) => t.id === e);
		if (!n || n.team !== "player" || n.withdrawn || !this.survivingSoldiers(n).length || n.mode === "溃逃" || n.mode === "败退") return !1;
		let r = this.nearestWalkableOrderPoint(n, t);
		if (!r) return !1;
		n.moveOrder = r, n.moveOrderArrived = !1, n.orderedTargetId = void 0, n.targetId = void 0, n.chargeResolved = !1, n.chargeParticipantIds = [], n.breakthroughUntil = 0, n.breakthroughX = void 0, n.breakthroughY = void 0, n.retreatTimer = 0, n.path = [], n.pathTargetX = r.x, n.pathTargetY = r.y, n.stuckTime = 0;
		for (let e of this.survivingSoldiers(n)) e.path = [], e.stuckTime = 0, e.pathRetryAt = 0;
		return !0;
	}
	setFormation(e, t) {
		if (this.phase === "ended") return !1;
		let n = this.regiments.find((t) => t.id === e);
		if (!n || this.phase === "battle" && n.team !== "player" || !me(n.type, t)) return !1;
		let r = n.formation, i = n.columns;
		if (n.formation = t, n.columns = st(n.type, n.soldiers.length, t), this.phase === "deployment") {
			let e = n.team === "player" ? this.map.playerDeployment : this.map.enemyDeployment, t = v[n.type].collisionRadius, a = [{
				x: n.x,
				y: n.y
			}, ...Array.from({ length: Math.floor(e.width / 16) + 1 }, (t, n) => e.x + n * 16).flatMap((t) => Array.from({ length: Math.floor(e.height / 16) + 1 }, (n, r) => ({
				x: t,
				y: e.y + r * 16
			})))].sort((e, t) => P(e, n) - P(t, n)).reduce((r, i) => {
				if (r) return r;
				let a = {
					...n,
					...i
				}, o = n.soldiers.map((e, t) => ct(a, t));
				return o.every((n) => we(n, e) && L(this.map, n, t)) ? {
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
		return !0;
	}
	regimentAt(e, t) {
		let n, r = Infinity;
		for (let i of this.regiments) if (!i.withdrawn && !(t && i.team !== t)) for (let t of i.soldiers) {
			if (!t.alive) continue;
			let a = P(e, t);
			a < 28 && a < r && (n = i, r = a);
		}
		return n;
	}
	obstacleAt(e) {
		for (let t = this.map.obstacles.length - 1; t >= 0; --t) {
			let n = this.map.obstacles[t];
			if (Ee(e, n)) return n;
		}
	}
	moveObstacle(e, t) {
		if (this.phase !== "deployment" || !this.options.allowEnemyDeployment) return !1;
		let n = {
			...e,
			x: N(t.x - e.width / 2, 0, f - e.width),
			y: N(t.y - e.height / 2, 0, p - e.height)
		};
		if (this.map.obstacles.some((t) => t !== e && ut(n, t))) return !1;
		for (let e of this.regiments) {
			let t = v[e.type].collisionRadius;
			if (e.soldiers.some((e) => e.alive && Ee(e, n, t))) return !1;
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
		if (!we(t, n)) return !1;
		let r = t.x - e.x, i = t.y - e.y, a = v[e.type].collisionRadius;
		return !!e.soldiers.every((e) => {
			let t = {
				x: e.x + r,
				y: e.y + i
			};
			return we(t, n) && L(this.map, t, a);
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
			let i = ct(e, r);
			n.x = i.x, n.y = i.y, n.facing = t;
		});
	}
};
//#endregion
//#region app/game/battlefieldInput.ts
function ht(e) {
	e.preventDefault(), e.stopPropagation();
}
function gt(e) {
	return e === 1 || e === 2;
}
function _t(e, t, n) {
	return e === "touch" && t !== void 0 && n === t;
}
//#endregion
//#region app/game/terrainCanvas.ts
function vt(e, t) {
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
function yt(e, t, n) {
	if (t.terrain?.length) for (let r of t.terrain) {
		let t = de(r.shape), i = r.image ? n[r.image] : void 0;
		e.save(), vt(e, r.shape), e.clip(), i && (e.globalAlpha = r.imageOpacity ?? 1, r.imageMode === "world" ? e.drawImage(i, 0, 0, f, p) : e.drawImage(i, t.x, t.y, t.width, t.height)), e.restore();
	}
}
//#endregion
//#region node_modules/react/cjs/react-jsx-runtime.production.js
var bt = /* @__PURE__ */ e(((e) => {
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
})), z = (/* @__PURE__ */ e(((e, t) => {
	t.exports = bt();
})))(), xt = .62, St = 3.2, Ct = 1.6;
function wt(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.onload = () => t(r), r.onerror = n, r.src = e;
	});
}
function Tt(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function Et(e, t, n, r, i, a) {
	e.beginPath(), e.roundRect(t, n, r, i, a);
}
var Dt = (0, l.forwardRef)(function({ scenarioKey: e, mapKey: t, playerArmy: n, enemyArmy: r, seed: i, allowEnemyDeployment: a, enemyStatMultiplier: o, onSelection: s, onOverview: c, onEnd: d }, m) {
	let h = (0, l.useRef)(null), g = (0, l.useRef)(void 0), _ = (0, l.useRef)({
		x: f / 2,
		y: p / 2,
		zoom: 1
	}), y = (0, l.useRef)({}), b = (0, l.useRef)(void 0), x = (0, l.useRef)(/* @__PURE__ */ new Set()), S = (0, l.useRef)({
		onSelection: s,
		onOverview: c,
		onEnd: d
	}), C = (0, l.useRef)({
		mapKey: t,
		playerArmy: n,
		enemyArmy: r,
		seed: i,
		allowEnemyDeployment: a,
		enemyStatMultiplier: o
	});
	return S.current = {
		onSelection: s,
		onOverview: c,
		onEnd: d
	}, C.current = {
		mapKey: t,
		playerArmy: n,
		enemyArmy: r,
		seed: i,
		allowEnemyDeployment: a,
		enemyStatMultiplier: o
	}, (0, l.useImperativeHandle)(m, () => ({
		startBattle() {
			g.current?.startBattle();
		},
		clearSelection() {
			let e = g.current;
			e && (e.selectedId = void 0, e.selectedObstacleName = void 0, S.current.onSelection(void 0));
		},
		togglePause() {
			let e = g.current;
			return e ? (e.paused = !e.paused, e.paused) : !1;
		},
		setSpeed(e) {
			g.current && (g.current.speed = e);
		},
		zoomBy(e) {
			let t = _.current;
			t.zoom = Math.max(xt, Math.min(St, t.zoom * e));
		},
		toggleInspect() {
			let e = g.current;
			return e ? (e.inspect = !e.inspect, e.inspect) : !1;
		},
		setFormation(e) {
			let t = g.current;
			if (!t?.selectedId) return !1;
			let n = t.setFormation(t.selectedId, e);
			return n && S.current.onSelection(t.getSelection()), n;
		},
		getEngine() {
			return g.current;
		}
	}), []), (0, l.useEffect)(() => {
		let e = C.current, t = new mt({
			mapKey: e.mapKey,
			playerArmy: e.playerArmy,
			enemyArmy: e.enemyArmy,
			seed: e.seed,
			allowEnemyDeployment: e.allowEnemyDeployment,
			enemyStatMultiplier: e.enemyStatMultiplier,
			onEnd: (e) => S.current.onEnd(e)
		});
		g.current = t, _.current = {
			x: f / 2,
			y: p / 2,
			zoom: 1
		}, S.current.onSelection(void 0), S.current.onOverview(t.getBattleOverview());
		let n = [...new Set([
			w[e.mapKey].image,
			...Object.values(v).map((e) => e.image),
			...w[e.mapKey].obstacles.map((e) => e.image),
			...oe(w[e.mapKey]).flatMap((e) => e.image ? [e.image] : []),
			u("tokens/arrow.png"),
			u("tokens/javelin.png")
		])], r = !1;
		return Promise.all(n.map(async (e) => [e, await wt(e)])).then((e) => {
			r || (y.current = Object.fromEntries(e));
		}).catch(() => {}), () => {
			r = !0;
		};
	}, [e]), (0, l.useEffect)(() => {
		let e = h.current;
		if (!e) return;
		let t = e.getContext("2d");
		if (!t) return;
		let n = 0, r = performance.now(), i = 0, a = 1, o = 1, s = 1, c = 0, l = !1, d = () => {
			let n = e.getBoundingClientRect(), r = Math.min(2, window.devicePixelRatio || 1);
			a = Math.max(1, n.width), o = Math.max(1, n.height);
			let i = Math.round(a * r), c = Math.round(o * r);
			(e.width !== i || e.height !== c) && (e.width = i, e.height = c), t.setTransform(r, 0, 0, r, 0, 0), s = Math.min(a / f, o / p), l ||= (a <= 620 && (_.current.zoom = Math.max(_.current.zoom, Ct)), !0);
		}, m = new ResizeObserver(() => {
			c ||= requestAnimationFrame(() => {
				c = 0, d();
			});
		});
		m.observe(e), d();
		let w = (t, n) => {
			let r = e.getBoundingClientRect(), i = _.current, c = s * i.zoom;
			return {
				x: i.x + (t - r.left - a / 2) / c,
				y: i.y + (n - r.top - o / 2) / c
			};
		}, ee = (e) => {
			let t = x.current, n = _.current, r = 440 * e / n.zoom;
			(t.has("w") || t.has("arrowup")) && (n.y -= r), (t.has("s") || t.has("arrowdown")) && (n.y += r), (t.has("a") || t.has("arrowleft")) && (n.x -= r), (t.has("d") || t.has("arrowright")) && (n.x += r), n.x = Math.max(0, Math.min(f, n.x)), n.y = Math.max(0, Math.min(p, n.y));
		}, te = (e, n) => {
			t.save(), t.lineWidth = 3, t.setLineDash([12, 8]);
			for (let e of oe(n)) t.fillStyle = e.kind === "water" ? "rgba(39, 116, 171, .18)" : e.kind === "bridge" ? "rgba(229, 187, 89, .24)" : e.kind === "marsh" ? "rgba(129, 126, 66, .24)" : "rgba(118, 197, 211, .24)", t.strokeStyle = e.kind === "water" ? "rgba(30, 83, 123, .82)" : e.kind === "bridge" ? "#89621d" : e.kind === "marsh" ? "#6f6a36" : "#3e7881", vt(t, e.shape), t.fill(), t.stroke();
			n.hill && (t.beginPath(), t.ellipse(n.hill.x, n.hill.y, n.hill.radiusX, n.hill.radiusY, 0, 0, Math.PI * 2), t.fillStyle = "rgba(186, 142, 43, .11)", t.strokeStyle = "#946f21", t.fill(), t.stroke()), t.restore();
			let r = e.regiments.find((t) => t.id === e.selectedId);
			if (r) {
				let n = e.formationBounds(r);
				t.save(), t.strokeStyle = r.team === "player" ? "#225eaa" : "#a3362a", t.lineWidth = 3, t.setLineDash([9, 7]), t.strokeRect(n.x, n.y, n.width, n.height), t.restore();
			}
		}, ne = (e) => {
			t.save(), t.textAlign = "center", t.font = "700 24px \"KaiTi\", \"STKaiti\", serif", e.hill && (t.fillStyle = "rgba(205, 158, 45, .07)", t.strokeStyle = "rgba(133, 93, 27, .42)", t.lineWidth = 2, t.setLineDash([18, 13]), t.beginPath(), t.ellipse(e.hill.x, e.hill.y, e.hill.radiusX, e.hill.radiusY, 0, 0, Math.PI * 2), t.fill(), t.stroke(), t.setLineDash([]), t.fillStyle = "rgba(103, 70, 20, .82)", t.fillText("坡地 · 上坡慢 / 下坡快 · 高打低 ↑", e.hill.x, e.hill.y - e.hill.radiusY + 34));
			for (let n of oe(e).filter((e) => e.kind === "ford" || e.kind === "marsh")) {
				let e = de(n.shape);
				t.fillStyle = n.kind === "marsh" ? "rgba(118, 113, 55, .08)" : "rgba(41, 132, 158, .08)", vt(t, n.shape), t.fill(), t.fillStyle = n.kind === "marsh" ? "rgba(91, 83, 37, .82)" : "rgba(34, 91, 107, .82)", t.fillText(n.kind === "marsh" ? "浅沼 · 移速 ↓" : "浅滩 · 移速 ↓", e.x + e.width / 2, e.y + 38);
			}
			t.restore();
		}, T = (e, n) => {
			for (let r of n.obstacles) {
				let n = y.current[r.image];
				n && t.drawImage(n, r.sprite.x, r.sprite.y, r.sprite.width, r.sprite.height, r.x, r.y, r.width, r.height);
				let i = e.phase === "deployment" && e.selectedObstacleName === r.name;
				(e.inspect || i) && (t.save(), t.strokeStyle = i ? "#e9a526" : "rgba(126, 50, 34, .88)", t.fillStyle = i ? "#9a6414" : "rgba(126, 50, 34, .78)", t.lineWidth = i ? 5 : 3, t.setLineDash([12, 8]), r.collisionShape === "ellipse" ? (t.beginPath(), t.ellipse(r.x + r.width / 2, r.y + r.height / 2, r.width / 2, r.height / 2, 0, 0, Math.PI * 2), t.stroke()) : t.strokeRect(r.x, r.y, r.width, r.height), t.setLineDash([]), t.font = "700 18px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.fillText(r.name, r.x + r.width / 2, r.y - 9), t.restore());
			}
		}, re = (e) => {
			if (e.phase !== "deployment") return;
			let n = e.map;
			t.save(), t.fillStyle = "rgba(41, 100, 172, .08)", t.strokeStyle = "rgba(41, 100, 172, .65)", t.lineWidth = 3, t.setLineDash([16, 10]), t.fillRect(n.playerDeployment.x, n.playerDeployment.y, n.playerDeployment.width, n.playerDeployment.height), t.strokeRect(n.playerDeployment.x, n.playerDeployment.y, n.playerDeployment.width, n.playerDeployment.height), t.fillStyle = "rgba(176, 53, 42, .07)", t.strokeStyle = "rgba(176, 53, 42, .62)", t.fillRect(n.enemyDeployment.x, n.enemyDeployment.y, n.enemyDeployment.width, n.enemyDeployment.height), t.strokeRect(n.enemyDeployment.x, n.enemyDeployment.y, n.enemyDeployment.width, n.enemyDeployment.height), t.restore();
		}, ie = (e) => {
			let n = y.current[u("tokens/arrow.png")], r = y.current[u("tokens/javelin.png")];
			for (let i of e.projectiles) {
				t.save(), t.translate(i.x, i.y), t.rotate(Math.atan2(i.vy, i.vx)), e.inspect && (t.strokeStyle = i.team === "player" ? "rgba(36, 101, 172, .45)" : "rgba(181, 66, 50, .45)", t.lineWidth = 2, t.beginPath(), t.moveTo(-38, 0), t.lineTo(-11, 0), t.stroke());
				let a = i.kind === "javelin" ? r : n;
				if (a) {
					let e = i.kind === "javelin" ? 34 : 26, n = i.kind === "javelin" ? 8 : 5;
					t.drawImage(a, -e / 2, -n / 2, e, n);
				} else t.strokeStyle = "#26211d", t.lineWidth = 2, t.beginPath(), t.moveTo(-10, 0), t.lineTo(10, 0), t.stroke();
				t.restore();
			}
		}, ae = (e) => {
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
		}, E = (e) => {
			let n = {
				melee: {
					label: "",
					color: "#b33b2f",
					size: 20
				},
				ranged: {
					label: "箭",
					color: "#28679f",
					size: 20
				},
				charge: {
					label: "冲锋",
					color: "#c36b16",
					size: 25
				},
				brace: {
					label: "反冲",
					color: "#77528f",
					size: 22
				}
			};
			for (let r of e.damageEffects) {
				let e = Math.max(0, r.ttl / r.maxTtl), i = 1 - e, a = n[r.kind], o = r.x + (r.id % 5 - 2) * 7, s = r.y - 30 - i * 48, c = `${a.label ? `${a.label} ` : ""}-${Math.max(1, Math.round(r.damage))}${r.killed ? " 斩杀" : ""}`;
				t.save(), t.globalAlpha = Math.min(1, e * 1.8), t.font = `900 ${a.size + (r.killed ? 2 : 0)}px "KaiTi", "STKaiti", serif`, t.textAlign = "center", t.textBaseline = "middle", t.lineJoin = "round", t.lineWidth = r.kind === "charge" ? 6 : 5, t.strokeStyle = "rgba(255, 247, 218, .92)", t.strokeText(c, o, s), t.fillStyle = a.color, t.fillText(c, o, s), t.restore();
			}
		}, se = (e) => {
			let n = e.notices.slice(-2);
			for (let e = 0; e < n.length; e += 1) {
				let r = n[e], i = Math.max(0, r.ttl / r.maxTtl), o = Math.max(1, Math.min(520, a - 28)), s = (a - o) / 2, c = 18 + e * 48;
				t.save(), t.globalAlpha = Math.min(1, i * 2.2), t.fillStyle = "rgba(255, 244, 194, .94)", t.strokeStyle = r.team === "player" ? "#286aa4" : "#a64232", t.lineWidth = 3, Et(t, s, c, o, 42, 8), t.fill(), t.stroke(), t.fillStyle = "#604316", t.font = "900 19px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "middle", t.fillText(r.text, a / 2, c + 42 / 2), t.restore();
			}
		}, ce = (e) => {
			for (let n of e.regiments) {
				if (n.withdrawn || !n.soldiers.filter((e) => e.alive).length) continue;
				let r = n.morale / n.maxMorale, i = v[n.type].heroSkill, a = "", o = "#8b5f24";
				if (i && n.skillActiveUntil > e.elapsed ? (a = `${i.name}！${Math.ceil(n.skillActiveUntil - e.elapsed)} 秒`, o = "#9a5b13") : n.heroFrenzy ? (a = "主帅阵亡 · 亲卫狂暴！", o = "#a52f24") : n.mode === "败退" ? (a = "全军败退！", o = "#76261f") : n.mode === "溃逃" ? (a = n.rallyProgress > 0 ? `溃逃 · 重整 ${Math.round(n.rallyProgress / 4.5 * 100)}%` : "溃逃！", o = "#a22f28") : n.mode === "重整" ? (a = "重整旗鼓", o = "#397245") : r <= .3 ? (a = "濒临溃败", o = "#a22f28") : r <= .55 && (a = "动摇"), !a) continue;
				let s = e.formationBounds(n), c = n.x, l = s.y - 27;
				t.save(), t.font = "900 20px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "middle", t.lineWidth = 5, t.lineJoin = "round", t.strokeStyle = "rgba(255, 247, 218, .94)", t.strokeText(a, c, l), t.fillStyle = o, t.fillText(a, c, l), t.restore();
			}
		}, D = (e) => {
			for (let n of e.regiments) {
				if (n.withdrawn) continue;
				let r = n.soldiers.filter((e) => e.alive);
				if (!r.length) continue;
				let i = r.reduce((e, t) => e + t.stamina / t.maxStamina, 0) / r.length, a = e.formationBounds(n), o = n.x - 62 / 2, s = a.y - 14;
				t.save(), t.fillStyle = "rgba(48, 40, 29, .55)", Et(t, o, s, 62, 6, 3), t.fill(), t.fillStyle = i > .6 ? "#79a94f" : i > .3 ? "#d59a39" : "#b64a36", Et(t, o, s, 62 * Math.max(0, i), 6, 3), t.fill(), t.strokeStyle = "rgba(255, 246, 214, .82)", t.lineWidth = 1, Et(t, o, s, 62, 6, 3), t.stroke(), t.restore();
			}
		}, O = (e) => {
			let n = e.getSelection(), r = [...e.soldiers].sort((e, t) => e.y - t.y);
			for (let n of r) {
				let r = e.regiments.find((e) => e.id === n.regimentId);
				if (!r || r.withdrawn) continue;
				let i = v[r.type], a = n.isCommander ? i.image : v[i.baseType].image, o = y.current[a], s = i.baseType === "cavalry" || i.baseType === "horseArcher", c = i.baseType === "warElephant", l = n.isCommander ? 1.28 : 1, u = (c ? 64 : s ? 35 : 22) * l, d = (c ? 72 : s ? 43 : 36) * l, f = r.id === e.selectedId, p = r.team === "player" ? "#2465ac" : "#b54232", m = n.attackPulse > 0 ? Math.sin((1 - n.attackPulse) * Math.PI) * 9 : 0, h = n.hitPulse > 0 ? Math.sin((1 - n.hitPulse) * Math.PI * 5) * 3.5 : 0;
				if (t.save(), t.translate(n.x + Math.cos(n.facing) * m + Math.cos(n.hitAngle + Math.PI / 2) * h, n.y + Math.sin(n.facing) * m + Math.sin(n.hitAngle + Math.PI / 2) * h), n.hitPulse > 0) {
					t.save(), t.rotate(n.hitAngle), t.strokeStyle = `rgba(177, 49, 38, ${.25 + n.hitPulse * .7})`, t.lineWidth = 2.5;
					for (let e of [
						-.38,
						0,
						.38
					]) t.rotate(e), t.beginPath(), t.moveTo(5, 0), t.lineTo(13 + n.hitPulse * 5, 0), t.stroke(), t.rotate(-e);
					t.restore();
				}
				if (t.rotate(n.facing + Math.PI / 2), !n.alive) {
					let r = Math.min(1, (e.elapsed - n.deathTime) / .42), i = u + (d - u) * r, a = d + (11 - d) * r;
					t.rotate(Math.PI / 2 * r), t.globalAlpha = .86 - r * .44, o && t.drawImage(o, -i / 2, -a / 2, i, a), t.restore();
					continue;
				}
				if (n.knockedUntil > e.elapsed) {
					let r = e.elapsed - n.knockdownStarted, i = n.knockedUntil - e.elapsed, a = Math.min(1, r / .22);
					i < .38 && (a *= Math.max(0, i / .38));
					let s = u + (d - u) * a, c = d + (10 - d) * a;
					t.rotate(Math.PI / 2 * a), t.globalAlpha = .9, o && t.drawImage(o, -s / 2, -c / 2, s, c), t.restore();
					continue;
				}
				if (t.fillStyle = "rgba(30, 24, 17, .18)", t.beginPath(), t.ellipse(2, d / 2 - 1, u * .48, 4, 0, 0, Math.PI * 2), t.fill(), f && (t.strokeStyle = "#f4bd3e", t.lineWidth = 4, Et(t, -u / 2 - 3, -d / 2 - 3, u + 6, d + 6, 4), t.stroke()), t.strokeStyle = p, t.lineWidth = 2.5, Et(t, -u / 2, -d / 2, u, d, 3), t.stroke(), o ? t.drawImage(o, -u / 2, -d / 2, u, d) : (t.fillStyle = "#f3ead1", t.fillRect(-u / 2, -d / 2, u, d)), n.hitPulse > 0 && (t.fillStyle = `rgba(188, 48, 38, ${n.hitPulse * .35})`, Et(t, -u / 2, -d / 2, u, d, 3), t.fill()), e.hasWarDrumSupport(r, n)) {
					let r = 7 + Math.sin(e.elapsed * 5 + n.id) * .7;
					t.save(), t.rotate(-(n.facing + Math.PI / 2)), t.translate(u / 2 + 6, -d / 2 - 8), t.fillStyle = "rgba(255, 235, 154, .96)", t.strokeStyle = "#79551a", t.lineWidth = 1.5, t.beginPath(), t.arc(0, 0, r, 0, Math.PI * 2), t.fill(), t.stroke(), t.fillStyle = "#674315", t.font = "900 8px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "middle", t.fillText("鼓", 0, .5), t.restore();
				}
				if (n.isCommander && (t.fillStyle = "#f2bd3b", t.strokeStyle = "#6f421b", t.lineWidth = 1.5, t.beginPath(), t.arc(0, -d / 2 - 8, 7, 0, Math.PI * 2), t.fill(), t.stroke(), t.fillStyle = "#5d3518", t.font = "900 8px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "middle", t.fillText("帅", 0, -d / 2 - 8)), n.hp < n.maxHp * .94 || f) {
					let e = Math.max(0, n.hp / n.maxHp);
					t.fillStyle = "rgba(43, 36, 29, .35)", t.fillRect(-u / 2, -d / 2 - 6, u, 3), t.fillStyle = e > .45 ? "#4e9a53" : "#be4839", t.fillRect(-u / 2, -d / 2 - 6, u * e, 3);
				}
				t.restore();
			}
			if (n) {
				let { regiment: r, definition: i } = n;
				if (t.save(), n.terrainName !== "平地") {
					let i = e.formationBounds(r), a = `${n.terrainName} · ${n.terrainDetail}`;
					t.font = "700 19px \"KaiTi\", \"STKaiti\", serif";
					let o = Math.min(500, t.measureText(a).width + 24), s = r.x - o / 2, c = i.y - 42;
					t.fillStyle = n.terrainTone === "penalty" ? "rgba(216, 237, 240, .94)" : "rgba(255, 241, 190, .94)", t.strokeStyle = n.terrainTone === "penalty" ? "#3e7881" : "#946f21", t.lineWidth = 2, t.setLineDash([]), Et(t, s, c, o, 30, 6), t.fill(), t.stroke(), t.fillStyle = "#3c3024", t.textAlign = "center", t.textBaseline = "middle", t.fillText(a, r.x, c + 15, o - 14);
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
						let r = ct(n, e), a = i.collisionRadius * .58;
						t.strokeRect(r.x - a, r.y - a, a * 2, a * 2);
					}
					t.globalAlpha = 1, t.fillStyle = "#235b91", t.font = "900 18px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "bottom", t.fillText(r.moveOrderArrived ? "坚守地点" : "移动到此", e.x, e.y - 36);
				}
				if (s && r.orderedTargetId === s.id && (t.strokeStyle = "#d07b24", t.lineWidth = 4, t.setLineDash([14, 9]), t.beginPath(), t.moveTo(r.x, r.y), t.lineTo(s.x, s.y), t.stroke(), t.setLineDash([]), t.beginPath(), t.arc(s.x, s.y, 34, 0, Math.PI * 2), t.stroke(), t.fillStyle = "#8f3d24", t.font = "900 18px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "bottom", t.fillText("攻击目标", s.x, s.y - 38)), e.phase === "deployment") {
					let e = Se(r);
					t.strokeStyle = "#f0a728", t.fillStyle = "#fff2b9", t.lineWidth = 4, t.setLineDash([]), t.beginPath(), t.moveTo(r.x, r.y), t.lineTo(e.x, e.y), t.stroke(), t.beginPath(), t.arc(e.x, e.y, 12, 0, Math.PI * 2), t.fill(), t.stroke();
				}
				t.restore();
			}
		}, le = (c) => {
			let l = Math.min(.05, (c - r) / 1e3);
			r = c;
			let u = g.current;
			u && (ee(l), u.update(l)), t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, e.width, e.height);
			let d = e.width / a;
			if (t.setTransform(d, 0, 0, d, 0, 0), t.fillStyle = "#c8b78f", t.fillRect(0, 0, a, o), u) {
				let e = _.current, n = s * e.zoom;
				t.save(), t.translate(a / 2, o / 2), t.scale(n, n), t.translate(-e.x, -e.y);
				let r = y.current[u.map.image];
				r ? t.drawImage(r, 0, 0, f, p) : (t.fillStyle = "#f3ead2", t.fillRect(0, 0, f, p)), yt(t, u.map, y.current), ne(u.map), T(u, u.map), re(u), u.inspect && te(u, u.map), ie(u), O(u), D(u), ae(u), E(u), ce(u), t.restore(), se(u), c - i > 160 && (S.current.onSelection(u.getSelection()), S.current.onOverview(u.getBattleOverview()), i = c);
			}
			n = requestAnimationFrame(le);
		}, ue = (t) => {
			let n = g.current;
			if (!n) return;
			try {
				e.setPointerCapture(t.pointerId);
			} catch {}
			let r = w(t.clientX, t.clientY), i = n.regiments.find((e) => e.id === n.selectedId);
			if (t.button === 2 && n.phase === "battle") {
				if (ht(t), i?.team === "player") {
					let e = n.regimentAt(r, "enemy");
					e?.team === "enemy" && n.issueAttackOrder(i.id, e.id) ? n.selectedId = i.id : n.issueMoveOrder(i.id, r), S.current.onSelection(n.getSelection());
				}
				return;
			}
			if (t.pointerType === "touch" && n.phase === "battle") {
				ht(t), b.current = {
					type: "touch-camera",
					lastX: t.clientX,
					lastY: t.clientY,
					startX: t.clientX,
					startY: t.clientY,
					moved: !1
				};
				return;
			}
			if (gt(t.button)) {
				ht(t), b.current = {
					type: "camera",
					lastX: t.clientX,
					lastY: t.clientY
				};
				return;
			}
			let a = n.phase === "deployment" && !C.current.allowEnemyDeployment ? "player" : void 0;
			if (n.phase === "deployment" && i && (!a || i.team === a) && Tt(r, Se(i)) < 28 / _.current.zoom) {
				b.current = {
					type: "rotate",
					regiment: i,
					lastX: t.clientX,
					lastY: t.clientY
				};
				return;
			}
			if (n.phase === "deployment" && C.current.allowEnemyDeployment) {
				let e = n.obstacleAt(r);
				if (e) {
					n.selectedId = void 0, n.selectedObstacleName = e.name, S.current.onSelection(void 0), b.current = {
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
					ht(t), b.current = {
						type: "touch-camera",
						lastX: t.clientX,
						lastY: t.clientY,
						startX: t.clientX,
						startY: t.clientY,
						moved: !1
					};
					return;
				}
				n.selectedId = void 0, n.selectedObstacleName = void 0, S.current.onSelection(void 0);
				return;
			}
			if (n.phase === "battle" && i?.team === "player" && o.team === "enemy" && n.issueAttackOrder(i.id, o.id)) {
				n.selectedId = i.id, S.current.onSelection(n.getSelection());
				return;
			}
			n.selectedObstacleName = void 0, n.selectedId = o.id, S.current.onSelection(n.getSelection()), n.phase === "deployment" && (b.current = {
				type: "formation",
				regiment: o,
				lastX: t.clientX,
				lastY: t.clientY
			});
		}, k = (e) => {
			let t = g.current, n = b.current;
			if (!t || !n) return;
			if (n.type === "camera" || n.type === "touch-camera") {
				if (ht(e), n.type === "touch-camera" && !n.moved && (n.moved = Math.hypot(e.clientX - (n.startX ?? e.clientX), e.clientY - (n.startY ?? e.clientY)) >= 8, !n.moved)) return;
				let t = _.current, r = s * t.zoom;
				t.x -= (e.clientX - n.lastX) / r, t.y -= (e.clientY - n.lastY) / r, t.x = Math.max(0, Math.min(f, t.x)), t.y = Math.max(0, Math.min(p, t.y)), n.lastX = e.clientX, n.lastY = e.clientY;
				return;
			}
			let r = w(e.clientX, e.clientY);
			if (n.type === "obstacle") {
				n.obstacle && t.moveObstacle(n.obstacle, r);
				return;
			}
			n.regiment && (n.type === "formation" ? t.moveFormation(n.regiment, r) : t.rotateFormation(n.regiment, Math.atan2(r.y - n.regiment.y, r.x - n.regiment.x)), S.current.onSelection(t.getSelection()));
		}, A = (e) => {
			let t = b.current;
			if ((t?.type === "camera" || t?.type === "touch-camera") && ht(e), e.type === "pointerup" && t?.type === "touch-camera" && !t.moved) {
				let t = g.current;
				if (t) {
					let n = w(e.clientX, e.clientY), r = t.regiments.find((e) => e.id === t.selectedId), i = t.phase === "deployment" && !C.current.allowEnemyDeployment ? "player" : void 0, a = t.regimentAt(n, i);
					_t(e.pointerType, r?.id, a?.id) ? (t.selectedId = void 0, t.selectedObstacleName = void 0) : t.phase === "battle" && r?.team === "player" && a?.team === "enemy" && t.issueAttackOrder(r.id, a.id) ? t.selectedId = r.id : a ? t.selectedId = a.id : t.phase === "battle" && r?.team === "player" ? t.issueMoveOrder(r.id, n) : (t.selectedId = void 0, t.selectedObstacleName = void 0), S.current.onSelection(t.getSelection());
				}
			}
			b.current = void 0;
		}, j = (e) => {
			ht(e);
			let t = _.current;
			t.zoom = Math.max(xt, Math.min(St, t.zoom * Math.exp(-e.deltaY * .0012)));
		}, M = (e) => {
			gt(e.button) && ht(e);
		}, fe = (e) => {
			ht(e);
		}, pe = (e) => {
			let t = e.key.toLowerCase();
			x.current.add(t), e.code === "Space" && (e.preventDefault(), g.current?.phase === "battle" && (g.current.paused = !g.current.paused)), t === "i" && g.current && (g.current.inspect = !g.current.inspect);
		}, me = (e) => {
			x.current.delete(e.key.toLowerCase());
		};
		return e.addEventListener("pointerdown", ue), e.addEventListener("pointermove", k), e.addEventListener("pointerup", A), e.addEventListener("pointercancel", A), e.addEventListener("wheel", j, { passive: !1 }), e.addEventListener("mousedown", M), e.addEventListener("auxclick", M), e.addEventListener("contextmenu", fe), window.addEventListener("keydown", pe), window.addEventListener("keyup", me), n = requestAnimationFrame(le), () => {
			cancelAnimationFrame(n), c && cancelAnimationFrame(c), m.disconnect(), e.removeEventListener("pointerdown", ue), e.removeEventListener("pointermove", k), e.removeEventListener("pointerup", A), e.removeEventListener("pointercancel", A), e.removeEventListener("wheel", j), e.removeEventListener("mousedown", M), e.removeEventListener("auxclick", M), e.removeEventListener("contextmenu", fe), window.removeEventListener("keydown", pe), window.removeEventListener("keyup", me);
		};
	}, [e]), /* @__PURE__ */ (0, z.jsx)("canvas", {
		ref: h,
		className: "battle-canvas",
		"aria-label": "纸上军阵战场",
		onPointerDown: (e) => e.currentTarget.focus(),
		tabIndex: 0
	});
});
//#endregion
//#region app/game/PaperWarGame.tsx
function Ot(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.onload = () => t(r), r.onerror = n, r.src = e;
	});
}
function kt({ mapKey: e }) {
	let t = (0, l.useRef)(null);
	return (0, l.useEffect)(() => {
		let n = w[e], r = [...new Set([n.image, ...oe(n).flatMap((e) => e.image ? [e.image] : [])])], i = !1;
		return Promise.all(r.map(async (e) => [e, await Ot(e)])).then((e) => {
			if (i || !t.current) return;
			let r = t.current.getContext("2d");
			if (!r) return;
			let a = Object.fromEntries(e);
			r.clearRect(0, 0, t.current.width, t.current.height), r.save(), r.scale(t.current.width / f, t.current.height / p), r.drawImage(a[n.image], 0, 0, f, p), yt(r, n, a), r.restore();
		}).catch(() => {}), () => {
			i = !0;
		};
	}, [e]), /* @__PURE__ */ (0, z.jsx)("canvas", {
		ref: t,
		width: 800,
		height: 450,
		"aria-hidden": "true"
	});
}
function At({ overview: e }) {
	let t = e.player + e.enemy, n = t > 0 ? e.player / t * 100 : 50, r = 100 - n, i = e.playerInitial ? Math.round(e.player / e.playerInitial * 100) : 0, a = e.enemyInitial ? Math.round(e.enemy / e.enemyInitial * 100) : 0;
	return /* @__PURE__ */ (0, z.jsxs)("div", {
		className: "battle-power",
		"aria-label": `总军力：蓝方 ${e.player}，红方 ${e.enemy}`,
		children: [/* @__PURE__ */ (0, z.jsxs)("div", {
			className: "battle-power__labels",
			children: [
				/* @__PURE__ */ (0, z.jsxs)("strong", {
					className: "battle-power__player",
					children: [
						"蓝方 ",
						e.player.toLocaleString("zh-CN"),
						/* @__PURE__ */ (0, z.jsxs)("small", { children: [i, "%"] })
					]
				}),
				/* @__PURE__ */ (0, z.jsx)("span", { children: "总军力" }),
				/* @__PURE__ */ (0, z.jsxs)("strong", {
					className: "battle-power__enemy",
					children: [
						/* @__PURE__ */ (0, z.jsxs)("small", { children: [a, "%"] }),
						"红方 ",
						e.enemy.toLocaleString("zh-CN")
					]
				})
			]
		}), /* @__PURE__ */ (0, z.jsxs)("div", {
			className: "battle-power__track",
			children: [/* @__PURE__ */ (0, z.jsx)("i", { style: { width: `${n}%` } }), /* @__PURE__ */ (0, z.jsx)("b", { style: { width: `${r}%` } })]
		})]
	});
}
var jt = [
	"hill",
	"river",
	"pinePass",
	"village",
	"doubleBridge",
	"ruinField",
	"hill",
	"village"
], Mt = {
	swordShield: 2,
	spearShield: 1,
	greatsword: 1,
	archer: 1,
	skirmisher: 0,
	warDrum: 0,
	horseArcher: 0,
	cavalry: 1,
	warElephant: 0,
	heroInfantry: 0,
	heroArcher: 0,
	heroCavalry: 0
}, Nt = {
	swordShield: 2,
	spearShield: 1,
	greatsword: 0,
	archer: 1,
	skirmisher: 0,
	warDrum: 0,
	horseArcher: 0,
	cavalry: 1,
	warElephant: 0,
	heroInfantry: 0,
	heroArcher: 0,
	heroCavalry: 0
};
function Pt(e) {
	return `${Math.floor(e / 60)}:${Math.floor(e % 60).toString().padStart(2, "0")}`;
}
function Ft(e) {
	return { ...e };
}
function It(e) {
	return _.reduce((t, n) => t + e[n] * v[n].cost, 0);
}
function Lt({ player: e, enemy: t }) {
	let n = e + t, r = n > 0 ? e / n * 100 : 50, i = 100 - r, a = Math.abs(e - t), o = a === 0 ? n === 0 ? "双方尚未配置军团" : "双方军力相同" : `${e > t ? "玩家" : "电脑"}领先 ${a.toLocaleString("zh-CN")}`;
	return /* @__PURE__ */ (0, z.jsxs)("section", {
		className: "setup-power",
		"aria-label": `军力对比：玩家 ${e}，电脑 ${t}`,
		children: [
			/* @__PURE__ */ (0, z.jsxs)("header", { children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("p", {
				className: "eyebrow",
				children: "实时统计 · 按兵种费用计算"
			}), /* @__PURE__ */ (0, z.jsx)("h2", { children: "军力对比" })] }), /* @__PURE__ */ (0, z.jsx)("span", { children: o })] }),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "setup-power__labels",
				children: [/* @__PURE__ */ (0, z.jsxs)("strong", {
					className: "setup-power__player",
					children: ["玩家 ", /* @__PURE__ */ (0, z.jsx)("b", { children: e.toLocaleString("zh-CN") })]
				}), /* @__PURE__ */ (0, z.jsxs)("strong", {
					className: "setup-power__enemy",
					children: ["电脑 ", /* @__PURE__ */ (0, z.jsx)("b", { children: t.toLocaleString("zh-CN") })]
				})]
			}),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "setup-power__track",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, z.jsx)("i", { style: { width: `${r}%` } }), /* @__PURE__ */ (0, z.jsx)("b", { style: { width: `${i}%` } })]
			})
		]
	});
}
function Rt({ type: e, id: t }) {
	let n = v[e], r = [
		n.heroSkill?.name,
		n.passiveSkill?.name,
		...n.traits.map((e) => e.name)
	].filter(Boolean);
	return /* @__PURE__ */ (0, z.jsxs)("aside", {
		className: "unit-config-tooltip",
		id: t,
		role: "tooltip",
		children: [
			/* @__PURE__ */ (0, z.jsxs)("header", { children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: n.name }), /* @__PURE__ */ (0, z.jsx)("small", { children: n.subtitle })] }), /* @__PURE__ */ (0, z.jsxs)("strong", { children: [n.cost, " 军力/队"] })] }),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "unit-config-tooltip__stats",
				children: [
					/* @__PURE__ */ (0, z.jsxs)("span", { children: ["兵力 ", /* @__PURE__ */ (0, z.jsx)("b", { children: n.soldiers })] }),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: ["生命 ", /* @__PURE__ */ (0, z.jsx)("b", { children: n.health })] }),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: ["护甲 ", /* @__PURE__ */ (0, z.jsx)("b", { children: n.armor })] }),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: ["近伤 ", /* @__PURE__ */ (0, z.jsx)("b", { children: n.meleeDamage })] }),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: ["穿甲 ", /* @__PURE__ */ (0, z.jsx)("b", { children: n.armorPierce })] }),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: ["速度 ", /* @__PURE__ */ (0, z.jsx)("b", { children: n.speed })] }),
					n.rangedDamage ? /* @__PURE__ */ (0, z.jsxs)("span", { children: ["远伤 ", /* @__PURE__ */ (0, z.jsx)("b", { children: n.rangedDamage })] }) : null,
					n.range ? /* @__PURE__ */ (0, z.jsxs)("span", { children: ["射程 ", /* @__PURE__ */ (0, z.jsx)("b", { children: n.range })] }) : null
				]
			}),
			/* @__PURE__ */ (0, z.jsx)("p", { children: n.ai }),
			/* @__PURE__ */ (0, z.jsxs)("small", { children: ["技能：", r.join(" · ")] })
		]
	});
}
function zt({ label: e, value: t, tone: n, help: r }) {
	return /* @__PURE__ */ (0, z.jsxs)("span", {
		className: `stat-pill ${n ? `stat-pill--${n}` : ""} ${r ? "stat-help" : ""}`,
		tabIndex: r ? 0 : void 0,
		children: [
			/* @__PURE__ */ (0, z.jsx)("small", { children: e }),
			/* @__PURE__ */ (0, z.jsx)("strong", { children: t }),
			r ? /* @__PURE__ */ (0, z.jsx)("span", {
				className: "stat-tooltip",
				role: "tooltip",
				children: r
			}) : null
		]
	});
}
function B({ label: e, value: t, help: n }) {
	return /* @__PURE__ */ (0, z.jsxs)("span", {
		className: "stat-help",
		tabIndex: 0,
		children: [
			e,
			" ",
			/* @__PURE__ */ (0, z.jsx)("b", { children: t }),
			/* @__PURE__ */ (0, z.jsx)("span", {
				className: "stat-tooltip",
				role: "tooltip",
				children: n
			})
		]
	});
}
function Bt({ type: e, action: t, disabled: n, actionLabel: r, compact: i = !1 }) {
	let a = v[e];
	return /* @__PURE__ */ (0, z.jsxs)("article", {
		className: `unit-card ${i ? "unit-card--compact" : ""}`,
		children: [
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "unit-card__head",
				children: [/* @__PURE__ */ (0, z.jsx)("img", {
					src: a.image,
					alt: ""
				}), /* @__PURE__ */ (0, z.jsxs)("div", { children: [
					/* @__PURE__ */ (0, z.jsx)("p", {
						className: "eyebrow",
						children: a.subtitle
					}),
					/* @__PURE__ */ (0, z.jsx)("h3", { children: a.name }),
					/* @__PURE__ */ (0, z.jsxs)("div", {
						className: "unit-cost",
						children: [/* @__PURE__ */ (0, z.jsxs)("span", { children: [a.soldiers, " 人"] }), /* @__PURE__ */ (0, z.jsx)("b", { children: a.cost })]
					})
				] })]
			}),
			!i && /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "stat-grid",
					children: [
						/* @__PURE__ */ (0, z.jsx)(zt, {
							label: "生命",
							value: a.health,
							help: "每名普通士兵的基础生命。降到 0 时该士兵阵亡；主帅会再乘专属生命倍率。"
						}),
						/* @__PURE__ */ (0, z.jsx)(zt, {
							label: "护甲",
							value: a.armor,
							help: "有效护甲=max(0，护甲−敌方穿甲)；减伤后伤害=原始伤害×100÷(有效护甲+100)。"
						}),
						/* @__PURE__ */ (0, z.jsx)(zt, {
							label: "命中",
							value: `${a.accuracy}%`,
							help: "最终命中=clamp(命中×属性倍率×体力倍率−目标闪避+侧击/高地/战鼓修正，25%，95%)。每名士兵按自身是否位于战鼓范围内独立结算，且多支战鼓不可叠加。"
						}),
						/* @__PURE__ */ (0, z.jsx)(zt, {
							label: "近伤",
							value: a.meleeDamage,
							help: "近战原始伤害=近伤×强化×体力×兵种克制×高地；之后再结算护甲、穿甲和正面盾牌。"
						}),
						/* @__PURE__ */ (0, z.jsx)(zt, {
							label: "穿甲",
							value: a.armorPierce,
							help: "近战与箭矢都会先用此数值削减目标护甲：有效护甲=max(0，目标护甲−穿甲)。"
						}),
						/* @__PURE__ */ (0, z.jsx)(zt, {
							label: "速度",
							value: a.speed,
							help: "基础每秒移动距离；会受到体力、上坡、浅滩、追击与技能倍率影响。"
						}),
						/* @__PURE__ */ (0, z.jsx)(zt, {
							label: "士气",
							value: a.morale,
							help: "军团士气上限。主要随阵亡下降，骑兵冲击与包夹会额外打击；战胜敌军和休息会恢复。"
						}),
						/* @__PURE__ */ (0, z.jsx)(zt, {
							label: "碰撞",
							value: a.collisionRadius,
							help: "士兵纸牌的物理半径；用于地形寻路、单位分离和冲锋接触判定。"
						}),
						/* @__PURE__ */ (0, z.jsx)(zt, {
							label: "稳定",
							value: a.stability,
							help: "抵抗冲撞与击倒的基础值。实时稳定还会受体力、架枪和身边同阵士兵支撑影响。"
						}),
						a.shield > 0 ? /* @__PURE__ */ (0, z.jsx)(zt, {
							label: "盾牌",
							value: `远${a.shield}% · 近22%`,
							help: `攻击从正面 120° 内命中时生效：远程伤害降低 ${a.shield}%，近战伤害降低 22%。侧面和背面攻击不享受盾牌减伤。`
						}) : null,
						a.range ? /* @__PURE__ */ (0, z.jsx)(zt, {
							label: "射程",
							value: a.range,
							tone: "blue",
							help: "基础有效射程；站在本方独占的高地时提高 30%。超出射程不会发动远程攻击。"
						}) : null,
						a.rangedDamage ? /* @__PURE__ */ (0, z.jsx)(zt, {
							label: "远伤",
							value: a.rangedDamage,
							tone: "blue",
							help: "每枚命中投射物的基础伤害；会乘强化、体力、高地、兵种克制与主帅倍率，再结算目标护甲和正面盾牌。"
						}) : null
					]
				}),
				a.heroSkill ? /* @__PURE__ */ (0, z.jsxs)("div", {
					className: "hero-skill-card",
					children: [
						/* @__PURE__ */ (0, z.jsx)("b", { children: a.heroSkill.name }),
						/* @__PURE__ */ (0, z.jsxs)("span", { children: [
							a.heroSkill.effect,
							" · 持续 ",
							a.heroSkill.duration,
							" 秒 · CD",
							" ",
							a.heroSkill.cooldown,
							" 秒"
						] }),
						/* @__PURE__ */ (0, z.jsx)("small", { children: a.heroSkill.trigger })
					]
				}) : null,
				a.passiveSkill ? /* @__PURE__ */ (0, z.jsxs)("div", {
					className: "hero-skill-card",
					children: [
						/* @__PURE__ */ (0, z.jsxs)("b", { children: ["被动 · ", a.passiveSkill.name] }),
						/* @__PURE__ */ (0, z.jsx)("span", { children: a.passiveSkill.effect }),
						/* @__PURE__ */ (0, z.jsx)("small", { children: a.passiveSkill.trigger })
					]
				}) : null,
				/* @__PURE__ */ (0, z.jsxs)("p", {
					className: "ai-copy",
					children: [/* @__PURE__ */ (0, z.jsx)("span", { children: "AI" }), a.ai]
				}),
				/* @__PURE__ */ (0, z.jsxs)("div", {
					className: "unit-trait-skills",
					children: [/* @__PURE__ */ (0, z.jsx)("p", { children: "固有技能" }), a.traits.map((e) => /* @__PURE__ */ (0, z.jsxs)("article", { children: [
						/* @__PURE__ */ (0, z.jsxs)("b", { children: ["被动 · ", e.name] }),
						/* @__PURE__ */ (0, z.jsx)("span", { children: e.effect }),
						e.trigger ? /* @__PURE__ */ (0, z.jsx)("small", { children: e.trigger }) : null
					] }, e.name))]
				})
			] }),
			t ? /* @__PURE__ */ (0, z.jsx)("button", {
				className: "paper-button paper-button--small",
				onClick: t,
				disabled: n,
				children: r ?? `购买 · ${a.cost}`
			}) : null
		]
	});
}
function Vt({ army: e, selectedId: t, onSelect: n, onRemove: r }) {
	return e.length ? /* @__PURE__ */ (0, z.jsx)("div", {
		className: "formation-strip",
		children: e.map((e, i) => {
			let a = v[e.type], o = Object.values(e.upgrades).reduce((e, t) => e + (t ?? 0), 0);
			return /* @__PURE__ */ (0, z.jsxs)("button", {
				className: `formation-chip ${e.id === t ? "is-selected" : ""}`,
				onClick: () => n(e.id),
				children: [
					/* @__PURE__ */ (0, z.jsx)("img", {
						src: a.image,
						alt: ""
					}),
					/* @__PURE__ */ (0, z.jsxs)("span", { children: [/* @__PURE__ */ (0, z.jsxs)("b", { children: [
						i + 1,
						". ",
						a.name
					] }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [
						a.soldiers,
						" 人 · 强化 ",
						o,
						"/3"
					] })] }),
					r ? /* @__PURE__ */ (0, z.jsx)("i", {
						role: "button",
						tabIndex: 0,
						"aria-label": `移除${a.name}`,
						onClick: (t) => {
							t.stopPropagation(), r(e);
						},
						children: "×"
					}) : null
				]
			}, e.id);
		})
	}) : /* @__PURE__ */ (0, z.jsx)("div", {
		className: "empty-note",
		children: "还没有军团。先从上面的兵种卡购买纸片兵牌。"
	});
}
function Ht({ selection: e, onFormationChange: t, onDeselect: n }) {
	let [r, i] = (0, l.useState)(!1);
	if (!e) return /* @__PURE__ */ (0, z.jsxs)("aside", {
		className: "selection-panel selection-panel--empty",
		children: [
			/* @__PURE__ */ (0, z.jsx)("span", {
				className: "selection-panel__pin",
				children: "检视"
			}),
			/* @__PURE__ */ (0, z.jsx)("h3", { children: "点击一名士兵" }),
			/* @__PURE__ */ (0, z.jsx)("p", { children: "选择军团后，这里会实时显示生命、士气、命中、AI 状态与当前目标。" })
		]
	});
	let { regiment: a, definition: o } = e, s = pe.find((e) => e.key === a.formation), c = o.passiveSkill?.key === "spearWall" ? a.brace : o.passiveSkill?.key === "lastStandFrenzy" ? a.heroFrenzy : o.passiveSkill?.key === "warDrumAura" ? a.morale > 0 && e.alive > 0 : !1;
	return /* @__PURE__ */ (0, z.jsxs)("aside", {
		className: "selection-panel",
		children: [
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "selection-panel__topline",
				children: [/* @__PURE__ */ (0, z.jsxs)("span", {
					className: "selection-panel__pin",
					children: [
						a.team === "player" ? "我方" : "敌军",
						" · ",
						a.mode
					]
				}), /* @__PURE__ */ (0, z.jsx)("button", {
					type: "button",
					className: "selection-panel__close",
					onClick: n,
					"aria-label": "取消选择",
					children: "取消选择 ×"
				})]
			}),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "selection-title",
				children: [/* @__PURE__ */ (0, z.jsx)("img", {
					src: o.image,
					alt: ""
				}), /* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("h3", { children: o.name }), /* @__PURE__ */ (0, z.jsxs)("p", { children: [
					e.alive,
					"/",
					e.max,
					" 人 · 击杀 ",
					a.kills
				] })] })]
			}),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "meter-row",
				children: [/* @__PURE__ */ (0, z.jsxs)("label", { children: ["平均生命", /* @__PURE__ */ (0, z.jsxs)("span", { children: [Math.round(e.averageHp * 100), "%"] })] }), /* @__PURE__ */ (0, z.jsx)("div", {
					className: "meter",
					children: /* @__PURE__ */ (0, z.jsx)("i", { style: { width: `${e.averageHp * 100}%` } })
				})]
			}),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "meter-row meter-row--morale",
				children: [/* @__PURE__ */ (0, z.jsxs)("label", { children: ["士气", /* @__PURE__ */ (0, z.jsxs)("span", { children: [
					Math.max(0, Math.round(a.morale)),
					"/",
					Math.round(a.maxMorale)
				] })] }), /* @__PURE__ */ (0, z.jsx)("div", {
					className: "meter",
					children: /* @__PURE__ */ (0, z.jsx)("i", { style: { width: `${Math.max(0, a.morale / a.maxMorale * 100)}%` } })
				})]
			}),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: "meter-row meter-row--stamina",
				children: [/* @__PURE__ */ (0, z.jsxs)("label", { children: [
					"体力 · ",
					e.fatigueName,
					/* @__PURE__ */ (0, z.jsxs)("span", { children: [Math.round(e.averageStamina * 100), "%"] })
				] }), /* @__PURE__ */ (0, z.jsx)("div", {
					className: "meter",
					children: /* @__PURE__ */ (0, z.jsx)("i", { style: { width: `${e.averageStamina * 100}%` } })
				})]
			}),
			/* @__PURE__ */ (0, z.jsx)("button", {
				type: "button",
				className: "selection-details-toggle",
				onClick: () => i((e) => !e),
				"aria-expanded": r,
				children: r ? "收起属性" : "阵型、属性与指令"
			}),
			/* @__PURE__ */ (0, z.jsxs)("div", {
				className: `selection-details ${r ? "is-open" : ""}`,
				children: [
					a.team === "player" ? /* @__PURE__ */ (0, z.jsxs)("section", {
						className: "formation-controls",
						children: [
							/* @__PURE__ */ (0, z.jsxs)("header", { children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("small", { children: "军团阵型" }), /* @__PURE__ */ (0, z.jsx)("strong", { children: s.name })] }), /* @__PURE__ */ (0, z.jsx)("span", { children: s.summary })] }),
							/* @__PURE__ */ (0, z.jsx)("div", { children: pe.map((e) => {
								let n = me(a.type, e.key);
								return /* @__PURE__ */ (0, z.jsx)("button", {
									className: a.formation === e.key ? "is-active" : "",
									disabled: !n,
									onClick: () => t(e.key),
									title: n ? e.effect : "该兵种没有盾牌，不能组成盾墙",
									children: e.name
								}, e.key);
							}) }),
							/* @__PURE__ */ (0, z.jsx)("p", { children: s.effect })
						]
					}) : null,
					/* @__PURE__ */ (0, z.jsxs)("div", {
						className: "selection-stats",
						children: [
							/* @__PURE__ */ (0, z.jsx)(B, {
								label: "护甲",
								value: o.armor,
								help: "有效护甲=max(0，护甲×属性倍率−敌方穿甲)；实际伤害=原始伤害×100÷(有效护甲+100)。"
							}),
							/* @__PURE__ */ (0, z.jsx)(B, {
								label: "当前命中",
								value: `${e.hitChance}%`,
								help: "当前命中已计入目标闪避、体力、敌我属性倍率、高地、战鼓和目标阵型。战鼓按范围内实际受益士兵比例显示平均修正；普通结果限制在 25%—95%。"
							}),
							e.supportAccuracyBonus > 0 ? /* @__PURE__ */ (0, z.jsx)(B, {
								label: "战鼓增益",
								value: `${Math.round(e.supportCoverage * 100)}% 兵员受益`,
								help: "光环内每名士兵独立获得命中 +6、攻击 +2、破甲 +2，并在战斗中每秒恢复 4 点体力。多支战鼓不会叠加。"
							}) : null,
							/* @__PURE__ */ (0, z.jsx)(B, {
								label: "当前近伤",
								value: Math.round(e.effectiveMeleeDamage),
								help: "当前每次近战的原始伤害，已计入伤害强化、敌我属性倍率与平均体力；命中后还会结算克制、护甲、盾牌和高地。"
							}),
							/* @__PURE__ */ (0, z.jsx)(B, {
								label: "当前穿甲",
								value: e.effectiveArmorPierce.toFixed(1),
								help: "命中时直接从目标护甲中扣除。步兵英雄剑术与弓兵英雄极速射击期间，最终穿甲提高 50%；远程投射物使用发射时的实际穿甲。"
							}),
							o.rangedDamage ? /* @__PURE__ */ (0, z.jsx)(B, {
								label: "当前远伤",
								value: Math.round(e.effectiveRangedDamage),
								help: "每枚命中投射物的当前原始伤害，已计入强化、属性倍率与体力；落地时再结算当前穿甲、目标护甲和正面盾牌。"
							}) : null,
							/* @__PURE__ */ (0, z.jsx)(B, {
								label: "碰撞半径",
								value: o.collisionRadius,
								help: "纸牌实际参与地形、士兵分离与冲锋触碰判定的半径。冲锋使用整段移动轨迹检测，快速交叉也会触发。"
							}),
							/* @__PURE__ */ (0, z.jsx)(B, {
								label: "当前速度",
								value: Math.round(a.speedNow),
								help: "当前军团中心速度，已经计入体力、坡度、浅滩、阵型、AI 移动倍率和英雄技能。盾墙与方阵更慢，纵列与楔形更快。"
							}),
							/* @__PURE__ */ (0, z.jsx)(B, {
								label: "质量",
								value: o.mass.toFixed(2),
								help: "冲击力=质量×双方相对速度。双方迎面冲锋时相对速度更高，同向追击时显著降低。"
							}),
							/* @__PURE__ */ (0, z.jsx)(B, {
								label: "当前稳定",
								value: Math.round(e.effectiveStability),
								help: "当前稳定=基础稳定×体力倍率×架枪倍率×队友支撑×当前阵型倍率。枪兵正面架枪提高至约 2.6 倍；盾墙、方阵更稳，松散阵和楔形更容易被冲散。"
							}),
							o.shield > 0 ? /* @__PURE__ */ (0, z.jsx)(B, {
								label: "盾牌减伤",
								value: `远${o.shield}% · 近22%`,
								help: `仅在攻击从正面 120° 内命中时生效。远程伤害乘 ${(1 - o.shield / 100).toFixed(2)}，近战伤害乘 0.78；侧面和背面攻击不减伤。`
							}) : null,
							o.range ? /* @__PURE__ */ (0, z.jsx)(B, {
								label: "有效射程",
								value: Math.round(e.effectiveRange),
								help: "基础射程加当前地形修正。处于高地且目标不在同一高地时，远程兵种有效射程提高 30%。"
							}) : null,
							o.key === "warDrum" ? /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
								/* @__PURE__ */ (0, z.jsx)(B, {
									label: "乐曲范围",
									value: 420,
									help: "以战鼓队中心为圆心的实时影响半径。选中战鼓队时，战场上的金色虚线圆会显示这条精确边界。"
								}),
								/* @__PURE__ */ (0, z.jsx)(B, {
									label: "重整战鼓",
									value: a.skillUses > 0 ? "本场已发动" : "待命",
									help: "每场自动发动一次：范围内尚未永久败退的友军溃逃时，立即恢复 30% 士气、停止逃跑并获得 8 秒重整保护。触发时战场顶部会显示醒目提示。"
								}),
								/* @__PURE__ */ (0, z.jsx)(B, {
									label: "命中提升",
									value: "+6",
									help: "每名位于范围内的友军独立提高近战与远程命中率；同军团位于范围外的士兵不会获得效果。"
								}),
								/* @__PURE__ */ (0, z.jsx)(B, {
									label: "攻击 / 破甲",
									value: "+2 / +2",
									help: "每名位于范围内的友军近战和远程攻击提高 2 点，破甲提高 2 点。"
								}),
								/* @__PURE__ */ (0, z.jsx)(B, {
									label: "士气减损",
									value: `-${Math.round((1 - h) * 100)}%`,
									help: "范围内友军受到伤害、阵亡冲击、侧击和包围时的士气损失按此比例降低。"
								}),
								/* @__PURE__ */ (0, z.jsx)(B, {
									label: "持续回体",
									value: "+4/秒",
									help: `范围内友军无需脱战也会持续缓慢恢复体力；停下休息时仍额外获得 ${Math.round((g - 1) * 100)}% 恢复速度。`
								})
							] }) : null,
							o.ammo ? /* @__PURE__ */ (0, z.jsx)(B, {
								label: o.key === "skirmisher" ? "剩余标枪" : "剩余箭矢",
								value: `${a.ammo}/${o.ammo * o.soldiers}`,
								help: o.key === "skirmisher" ? "每名散兵独立携带 5 支标枪。全团标枪耗尽后才会改用短矛近战。" : "每名射手独立携带 40 支箭。个人弹药耗尽或无法脱离近敌时会改用较弱近战武器。"
							}) : null,
							!o.range || o.baseType === "horseArcher" ? /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
								/* @__PURE__ */ (0, z.jsx)(B, {
									label: "相对速度",
									value: Math.round(e.impactRelativeSpeed),
									help: "相对速度=攻击者速度向量−目标速度向量的长度；迎面更高，同向更低。"
								}),
								/* @__PURE__ */ (0, z.jsx)(B, {
									label: "当前冲击力",
									value: Math.round(e.impactForce),
									help: "冲击力=质量×相对速度；达到被撞士兵的实时稳定值时会击倒并冲散。枪兵正面架枪会同时削弱骑兵或战象的冲击力并大幅提高稳定。"
								}),
								/* @__PURE__ */ (0, z.jsx)(B, {
									label: "冲锋伤害",
									value: Math.round(e.impactDamage),
									help: "冲锋伤害=兵种冲锋值×速度比例+冲击力×0.12；冲击骑兵再获得 60×速度比例，最后结算护甲与高地。"
								}),
								/* @__PURE__ */ (0, z.jsx)(B, {
									label: "蓄势完成",
									value: `${e.impactReady}/${e.alive}`,
									help: "连续移动满 3 秒且体力不低于 55%即可蓄势；所有骑兵与战象在移动期间触碰敌人都会立即结算冲撞。"
								})
							] }) : null,
							o.baseType === "cavalry" || o.baseType === "horseArcher" ? /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)(B, {
								label: "本轮冲击",
								value: `${a.chargeParticipantIds.length}/${Math.max(1, Math.ceil(e.alive * .75))}`,
								help: "冲击骑兵以及弹药耗尽的骑射手，至少需要 3/4 存活成员打出冲撞，才会凿穿或拉开重整。"
							}), /* @__PURE__ */ (0, z.jsx)(B, {
								label: "完成冲锋",
								value: a.chargeCycles,
								help: "已完成的集体冲锋轮数；脱离、恢复体力并重新蓄势后可再次冲锋。"
							})] }) : null
						]
					}),
					o.heroSkill ? /* @__PURE__ */ (0, z.jsxs)("div", {
						className: `hero-skill-status ${e.skillActiveRemaining > 0 ? "is-active" : ""}`,
						children: [
							/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("small", { children: "自动技能" }), /* @__PURE__ */ (0, z.jsx)("strong", { children: o.heroSkill.name })] }),
							/* @__PURE__ */ (0, z.jsx)("b", { children: e.skillActiveRemaining > 0 ? `生效 ${Math.ceil(e.skillActiveRemaining)} 秒` : e.skillCooldownRemaining > 0 ? `冷却 ${Math.ceil(e.skillCooldownRemaining)} 秒` : "就绪" }),
							/* @__PURE__ */ (0, z.jsx)("span", { children: o.heroSkill.effect }),
							/* @__PURE__ */ (0, z.jsx)("em", { children: o.heroSkill.trigger })
						]
					}) : null,
					o.passiveSkill ? /* @__PURE__ */ (0, z.jsxs)("div", {
						className: `hero-skill-status ${c ? "is-active" : ""}`,
						children: [
							/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("small", { children: "自动被动" }), /* @__PURE__ */ (0, z.jsx)("strong", { children: o.passiveSkill.name })] }),
							/* @__PURE__ */ (0, z.jsx)("b", { children: c ? "生效中" : o.passiveSkill.key === "lastStandFrenzy" ? "等待半数触发" : o.passiveSkill.key === "warDrumAura" ? "等待友军进入范围" : "等待架枪" }),
							/* @__PURE__ */ (0, z.jsx)("span", { children: o.passiveSkill.effect }),
							/* @__PURE__ */ (0, z.jsx)("em", { children: o.passiveSkill.trigger })
						]
					}) : null,
					/* @__PURE__ */ (0, z.jsxs)("div", {
						className: "selection-trait-skills",
						children: [/* @__PURE__ */ (0, z.jsx)("small", { children: "固有技能" }), o.traits.map((e) => /* @__PURE__ */ (0, z.jsxs)("article", { children: [
							/* @__PURE__ */ (0, z.jsx)("b", { children: e.name }),
							/* @__PURE__ */ (0, z.jsx)("span", { children: e.effect }),
							e.trigger ? /* @__PURE__ */ (0, z.jsx)("em", { children: e.trigger }) : null
						] }, e.name))]
					}),
					/* @__PURE__ */ (0, z.jsxs)("div", {
						className: `terrain-effect terrain-effect--${e.terrainTone}`,
						children: [
							/* @__PURE__ */ (0, z.jsx)("small", { children: "当前地形" }),
							/* @__PURE__ */ (0, z.jsx)("strong", { children: e.terrainName }),
							/* @__PURE__ */ (0, z.jsx)("span", { children: e.terrainDetail })
						]
					}),
					/* @__PURE__ */ (0, z.jsxs)("div", {
						className: "target-note",
						children: [
							/* @__PURE__ */ (0, z.jsx)("small", { children: a.moveOrder ? "当前命令" : "当前目标" }),
							/* @__PURE__ */ (0, z.jsx)("strong", { children: a.moveOrder ? `${a.moveOrderArrived ? "坚守" : "移动"} · ${Math.round(a.moveOrder.x)}, ${Math.round(a.moveOrder.y)}` : `${e.orderedTarget ? "手动锁定 · " : ""}${e.targetName}` }),
							a.team === "player" && a.mode !== "部署" ? /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)("em", {
								className: "desktop-only",
								children: "右键地面移动并坚守；右键敌军或左键敌军可锁定攻击目标"
							}), /* @__PURE__ */ (0, z.jsx)("em", {
								className: "touch-only",
								children: "点地面移动并坚守；点敌军可锁定攻击目标"
							})] }) : null,
							a.mode === "溃逃" ? /* @__PURE__ */ (0, z.jsxs)("em", { children: [
								"正在溃逃 · 重整进度",
								" ",
								Math.round(a.rallyProgress / 4.5 * 100),
								"%"
							] }) : null,
							a.mode === "败退" ? /* @__PURE__ */ (0, z.jsx)("em", { children: "仅余 10% · 正在永久退出战场" }) : null,
							a.mode === "重整" ? /* @__PURE__ */ (0, z.jsx)("em", { children: "幸存者正在重整旗鼓" }) : null,
							e.rallyProtectionRemaining > 0 ? /* @__PURE__ */ (0, z.jsxs)("em", { children: [
								"重整保护 ",
								Math.ceil(e.rallyProtectionRemaining),
								" 秒"
							] }) : null,
							a.brace ? /* @__PURE__ */ (0, z.jsx)("em", { children: "枪阵已架好" }) : null,
							!o.range && e.impactReady > 0 ? /* @__PURE__ */ (0, z.jsxs)("em", { children: [e.impactReady, " 人已蓄满冲击"] }) : null,
							o.heroRetinue === void 0 ? null : /* @__PURE__ */ (0, z.jsxs)("em", { children: [
								"主帅",
								e.commanderAlive ? "健在" : "阵亡",
								" · 亲卫",
								" ",
								e.guardCount,
								"/",
								o.heroRetinue
							] }),
							/* @__PURE__ */ (0, z.jsx)("em", { children: o.heroRetinue === void 0 ? "阵亡 75% 时溃败 · 仅余 10% 时永久退场" : "主帅与亲卫永不因士气溃逃" })
						]
					}),
					/* @__PURE__ */ (0, z.jsxs)("p", {
						className: "ai-copy",
						children: [/* @__PURE__ */ (0, z.jsx)("span", { children: "AI" }), o.ai]
					})
				]
			})
		]
	});
}
function Ut({ team: e, regiments: t }) {
	let n = t.reduce((e, t) => e + t.damageDealt, 0), r = t.reduce((e, t) => e + t.kills, 0);
	return /* @__PURE__ */ (0, z.jsxs)("section", {
		className: `regiment-ledger regiment-ledger--${e}`,
		children: [/* @__PURE__ */ (0, z.jsxs)("header", {
			className: "regiment-ledger__heading",
			children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("p", {
				className: "eyebrow",
				children: e === "player" ? "蓝方" : "红方"
			}), /* @__PURE__ */ (0, z.jsx)("h2", { children: e === "player" ? "我方军团战报" : "敌方军团战报" })] }), /* @__PURE__ */ (0, z.jsxs)("span", { children: [
				"总伤害 ",
				n.toLocaleString("zh-CN"),
				" · 击杀",
				" ",
				r.toLocaleString("zh-CN")
			] })]
		}), /* @__PURE__ */ (0, z.jsx)("div", {
			className: "regiment-ledger__scroll",
			children: /* @__PURE__ */ (0, z.jsxs)("table", { children: [/* @__PURE__ */ (0, z.jsx)("thead", { children: /* @__PURE__ */ (0, z.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, z.jsx)("th", { children: "兵团" }),
				/* @__PURE__ */ (0, z.jsx)("th", { children: "造成伤害" }),
				/* @__PURE__ */ (0, z.jsx)("th", { children: "击杀" }),
				/* @__PURE__ */ (0, z.jsx)("th", { children: "击倒" }),
				/* @__PURE__ */ (0, z.jsx)("th", { children: "冲锋命中" }),
				/* @__PURE__ */ (0, z.jsx)("th", { children: "完整冲锋" }),
				/* @__PURE__ */ (0, z.jsx)("th", { children: "攻击尝试" }),
				/* @__PURE__ */ (0, z.jsx)("th", { children: "发箭" })
			] }) }), /* @__PURE__ */ (0, z.jsx)("tbody", { children: t.map((e, t) => {
				let n = v[e.type];
				return /* @__PURE__ */ (0, z.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, z.jsx)("td", { children: /* @__PURE__ */ (0, z.jsxs)("div", {
						className: "regiment-result-unit",
						children: [/* @__PURE__ */ (0, z.jsx)("img", {
							src: n.image,
							alt: ""
						}), /* @__PURE__ */ (0, z.jsxs)("span", { children: [/* @__PURE__ */ (0, z.jsxs)("b", { children: [
							t + 1,
							". ",
							n.name
						] }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [
							"幸存 ",
							e.survivors,
							"/",
							e.initialSoldiers,
							" · 伤亡 ",
							e.casualties
						] })] })]
					}) }),
					/* @__PURE__ */ (0, z.jsx)("td", { children: e.damageDealt.toLocaleString("zh-CN") }),
					/* @__PURE__ */ (0, z.jsx)("td", { children: e.kills }),
					/* @__PURE__ */ (0, z.jsx)("td", { children: e.knockdowns }),
					/* @__PURE__ */ (0, z.jsx)("td", { children: e.chargeImpacts }),
					/* @__PURE__ */ (0, z.jsx)("td", { children: e.chargeCycles }),
					/* @__PURE__ */ (0, z.jsx)("td", { children: e.attackAttempts }),
					/* @__PURE__ */ (0, z.jsx)("td", { children: e.shotsFired })
				] }, e.id);
			}) })] })
		})]
	});
}
function Wt() {
	let [e, t] = (0, l.useState)("menu"), [n, r] = (0, l.useState)("campaign"), [i, a] = (0, l.useState)(0), [o, s] = (0, l.useState)(1200), [c, d] = (0, l.useState)([]), [f, p] = (0, l.useState)(73421), [m, h] = (0, l.useState)(), [g, y] = (0, l.useState)("river"), [b, x] = (0, l.useState)(() => Ft(Mt)), [S, C] = (0, l.useState)(() => Ft(Nt)), [E, oe] = (0, l.useState)(), [se, ce] = (0, l.useState)(!1), [D, O] = (0, l.useState)(), [le, ue] = (0, l.useState)(), [k, A] = (0, l.useState)(), [j, M] = (0, l.useState)(!1), [de, fe] = (0, l.useState)(1), [pe, me] = (0, l.useState)(!1), [he, ge] = (0, l.useState)(), _e = (0, l.useRef)(null);
	(0, l.useEffect)(() => {
		try {
			let e = localStorage.getItem("paper-war-campaign");
			e && ge(JSON.parse(e));
		} catch {
			localStorage.removeItem("paper-war-campaign");
		}
	}, []), (0, l.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [e]), (0, l.useEffect)(() => {
		if (n !== "campaign" || e === "menu" || !c.length) return;
		let t = {
			stage: i,
			coins: o,
			army: c,
			campaignSeed: f
		};
		localStorage.setItem("paper-war-campaign", JSON.stringify(t)), ge(t);
	}, [
		n,
		e,
		i,
		o,
		c,
		f
	]);
	let ve = c.find((e) => e.id === m), ye = (0, l.useMemo)(() => ie(c), [c]), be = (0, l.useMemo)(() => It(b), [b]), xe = (0, l.useMemo)(() => It(S), [S]), N = () => {
		let e = Math.floor(Date.now() % 1e6);
		r("campaign"), a(0), s(1200), d([]), p(e), h(void 0), t("builder"), localStorage.removeItem("paper-war-campaign");
	}, P = () => {
		he && (r("campaign"), a(he.stage), s(he.coins), d(he.army), p(he.campaignSeed), t("builder"));
	}, F = (e) => {
		let t = v[e];
		if (o < t.cost || c.length >= 16) return;
		let n = T(e);
		s((e) => e - t.cost), d((e) => [...e, n]), h(n.id);
	}, Se = (e) => {
		i > 0 || (d((t) => t.filter((t) => t.id !== e.id)), s((t) => t + v[e.type].cost), m === e.id && h(void 0));
	}, Ce = (e) => {
		if (!ve) return;
		let t = Object.values(ve.upgrades).reduce((e, t) => e + (t ?? 0), 0), n = ne[e];
		t >= 3 || o < n.cost || (s((e) => e - n.cost), d((t) => t.map((t) => t.id === ve.id ? {
			...t,
			upgrades: {
				...t.upgrades,
				[e]: (t.upgrades[e] ?? 0) + 1
			}
		} : t)));
	}, we = () => {
		if (!c.length) return;
		let e = jt[i], n = f + i * 9173;
		r("campaign"), oe({
			key: `campaign-${i}-${n}-${c.length}`,
			mapKey: e,
			playerArmy: c,
			enemyArmy: ae(te[i], e, n),
			seed: n,
			enemyStatMultiplier: i === 7 ? 1.15 : 1
		}), ce(!1), M(!1), fe(1), me(!1), O(void 0), ue(void 0), t("battlefield");
	}, Te = (e) => _.reduce((t, n) => t + e[n], 0), Ee = (e, t, n) => {
		(e === "player" ? x : C)((e) => {
			let r = Ft(e);
			return n > 0 && Te(e) >= 16 ? e : (r[t] = Math.max(0, Math.min(16, r[t] + n)), r);
		});
	}, De = (e) => {
		(e === "player" ? x : C)(Ft(ee));
	}, I = () => {
		if (!Te(b) || !Te(S)) return;
		let e = Math.floor(Date.now() % 1e6);
		r("sandbox"), oe({
			key: `sandbox-${e}`,
			mapKey: g,
			playerArmy: re(b, `sandbox-player-${e}`),
			enemyArmy: re(S, `sandbox-enemy-${e}`),
			seed: e,
			enemyStatMultiplier: 1
		}), ce(!1), M(!1), fe(1), me(!1), O(void 0), ue(void 0), t("battlefield");
	}, Oe = (0, l.useCallback)((e) => {
		A(e), t("result");
	}, []), ke = (0, l.useCallback)((e) => {
		O(e);
	}, []), Ae = (0, l.useCallback)((e) => {
		ue(e);
	}, []), je = () => {
		_e.current?.startBattle(), ce(!0);
	}, Me = () => {
		M(_e.current?.togglePause() ?? !1);
	}, Ne = (e) => {
		fe(e), _e.current?.setSpeed(e);
	}, Pe = (e) => {
		_e.current?.zoomBy(e);
	};
	return /* @__PURE__ */ (0, z.jsxs)("main", {
		className: "game-shell",
		children: [
			e === "menu" ? /* @__PURE__ */ (0, z.jsxs)("section", {
				className: "menu-screen",
				children: [
					/* @__PURE__ */ (0, z.jsx)("img", {
						className: "menu-screen__background",
						src: u("concepts/formation.webp"),
						alt: ""
					}),
					/* @__PURE__ */ (0, z.jsx)("div", { className: "menu-wash" }),
					/* @__PURE__ */ (0, z.jsxs)("div", {
						className: "menu-card",
						children: [
							/* @__PURE__ */ (0, z.jsx)("p", {
								className: "eyebrow",
								children: "一个写在旧本子上的自动战争游戏"
							}),
							/* @__PURE__ */ (0, z.jsx)("h1", { children: "纸上军阵" }),
							/* @__PURE__ */ (0, z.jsx)("p", {
								className: "menu-card__lead",
								children: "买下纸片兵牌，拖到本子上排好队形，然后松开双手看他们自己打。 地形、朝向、碰撞、命中与每一支箭都会真实参与计算。"
							}),
							/* @__PURE__ */ (0, z.jsxs)("div", {
								className: "menu-actions",
								children: [
									/* @__PURE__ */ (0, z.jsx)("button", {
										className: "paper-button paper-button--primary",
										onClick: N,
										children: "开始八关闯关"
									}),
									he ? /* @__PURE__ */ (0, z.jsxs)("button", {
										className: "paper-button",
										onClick: P,
										children: [
											"继续第 ",
											he.stage + 1,
											" 关"
										]
									}) : null,
									/* @__PURE__ */ (0, z.jsx)("button", {
										className: "paper-button",
										onClick: () => {
											r("sandbox"), t("sandbox");
										},
										children: "打开沙盒"
									})
								]
							}),
							/* @__PURE__ */ (0, z.jsxs)("div", {
								className: "menu-features",
								children: [
									/* @__PURE__ */ (0, z.jsx)("span", { children: "九类基础兵种" }),
									/* @__PURE__ */ (0, z.jsx)("span", { children: "八张地形图" }),
									/* @__PURE__ */ (0, z.jsx)("span", { children: "纯自动战斗" }),
									/* @__PURE__ */ (0, z.jsx)("span", { children: "实时弹道检视" })
								]
							})
						]
					})
				]
			}) : null,
			e === "builder" ? /* @__PURE__ */ (0, z.jsxs)("section", {
				className: "paper-page builder-screen",
				children: [
					/* @__PURE__ */ (0, z.jsxs)("header", {
						className: "page-header",
						children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [
							/* @__PURE__ */ (0, z.jsx)("button", {
								className: "text-button",
								onClick: () => t("menu"),
								children: "← 返回封面"
							}),
							/* @__PURE__ */ (0, z.jsx)("p", {
								className: "eyebrow",
								children: "闯关模式 · 每战自动补满人数"
							}),
							/* @__PURE__ */ (0, z.jsxs)("h1", { children: [
								"第 ",
								i + 1,
								" / 8 战 · 组建军阵"
							] })
						] }), /* @__PURE__ */ (0, z.jsxs)("div", {
							className: "budget-note",
							children: [
								/* @__PURE__ */ (0, z.jsx)("small", { children: "可用经费" }),
								/* @__PURE__ */ (0, z.jsx)("strong", { children: o }),
								/* @__PURE__ */ (0, z.jsxs)("span", { children: ["军团价值 ", ye] })
							]
						})]
					}),
					/* @__PURE__ */ (0, z.jsx)("div", {
						className: "chapter-line",
						children: te.map((e, t) => /* @__PURE__ */ (0, z.jsx)("span", {
							className: t < i ? "is-done" : t === i ? "is-current" : "",
							children: t + 1
						}, e))
					}),
					/* @__PURE__ */ (0, z.jsx)("div", {
						className: "unit-catalogue",
						children: _.map((e) => /* @__PURE__ */ (0, z.jsx)(Bt, {
							type: e,
							action: () => F(e),
							disabled: o < v[e].cost || c.length >= 16
						}, e))
					}),
					/* @__PURE__ */ (0, z.jsxs)("section", {
						className: "roster-section",
						children: [
							/* @__PURE__ */ (0, z.jsxs)("div", {
								className: "section-heading",
								children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("p", {
									className: "eyebrow",
									children: "你的纸片军团"
								}), /* @__PURE__ */ (0, z.jsx)("h2", { children: "选择一队进行强化" })] }), /* @__PURE__ */ (0, z.jsxs)("span", { children: [c.length, "/16 个军团"] })]
							}),
							/* @__PURE__ */ (0, z.jsx)(Vt, {
								army: c,
								selectedId: m,
								onSelect: h,
								onRemove: i === 0 ? Se : void 0
							}),
							/* @__PURE__ */ (0, z.jsx)("div", {
								className: "upgrade-row",
								children: Object.keys(ne).map((e) => {
									let t = ne[e], n = ve ? Object.values(ve.upgrades).reduce((e, t) => e + (t ?? 0), 0) : 0;
									return /* @__PURE__ */ (0, z.jsxs)("button", {
										className: "upgrade-card",
										disabled: !ve || o < t.cost || n >= 3,
										onClick: () => Ce(e),
										children: [
											/* @__PURE__ */ (0, z.jsx)("b", { children: t.name }),
											/* @__PURE__ */ (0, z.jsx)("span", { children: t.summary }),
											/* @__PURE__ */ (0, z.jsx)("small", { children: t.cost })
										]
									}, e);
								})
							})
						]
					}),
					/* @__PURE__ */ (0, z.jsxs)("footer", {
						className: "sticky-action",
						children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsxs)("b", { children: ["下一战：", w[jt[i]].name] }), /* @__PURE__ */ (0, z.jsxs)("span", { children: [
							"敌军预算 ",
							te[i],
							i === 7 ? " · 首领属性 +15%" : ""
						] })] }), /* @__PURE__ */ (0, z.jsx)("button", {
							className: "paper-button paper-button--primary",
							disabled: !c.length,
							onClick: we,
							children: "进入布阵"
						})]
					})
				]
			}) : null,
			e === "sandbox" ? /* @__PURE__ */ (0, z.jsxs)("section", {
				className: "paper-page sandbox-screen",
				children: [
					/* @__PURE__ */ (0, z.jsxs)("header", {
						className: "page-header",
						children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [
							/* @__PURE__ */ (0, z.jsx)("button", {
								className: "text-button",
								onClick: () => t("menu"),
								children: "← 返回封面"
							}),
							/* @__PURE__ */ (0, z.jsx)("p", {
								className: "eyebrow",
								children: "沙盒模式 · 经费 ∞ · 双方都可拖动"
							}),
							/* @__PURE__ */ (0, z.jsx)("h1", { children: "自由配置遭遇战" })
						] }), /* @__PURE__ */ (0, z.jsxs)("div", {
							className: "budget-note budget-note--infinite",
							children: [
								/* @__PURE__ */ (0, z.jsx)("small", { children: "经费" }),
								/* @__PURE__ */ (0, z.jsx)("strong", { children: "∞" }),
								/* @__PURE__ */ (0, z.jsx)("span", { children: "每方最多 16 个军团" })
							]
						})]
					}),
					/* @__PURE__ */ (0, z.jsx)("div", {
						className: "map-picker",
						children: Object.keys(w).map((e) => /* @__PURE__ */ (0, z.jsxs)("button", {
							className: `map-card ${g === e ? "is-selected" : ""}`,
							onClick: () => y(e),
							children: [/* @__PURE__ */ (0, z.jsx)(kt, { mapKey: e }), /* @__PURE__ */ (0, z.jsxs)("span", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: w[e].name }), /* @__PURE__ */ (0, z.jsx)("small", { children: w[e].subtitle })] })]
						}, e))
					}),
					/* @__PURE__ */ (0, z.jsx)("div", {
						className: "sandbox-columns",
						children: ["player", "enemy"].map((e) => {
							let t = e === "player" ? b : S;
							return /* @__PURE__ */ (0, z.jsxs)("section", {
								className: `army-config army-config--${e}`,
								children: [/* @__PURE__ */ (0, z.jsxs)("div", {
									className: "section-heading",
									children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("p", {
										className: "eyebrow",
										children: e === "player" ? "蓝方" : "红方"
									}), /* @__PURE__ */ (0, z.jsx)("h2", { children: e === "player" ? "玩家军队" : "电脑军队" })] }), /* @__PURE__ */ (0, z.jsxs)("div", {
										className: "army-config__actions",
										children: [/* @__PURE__ */ (0, z.jsxs)("span", { children: [Te(t), "/16"] }), /* @__PURE__ */ (0, z.jsx)("button", {
											className: "reset-army-button",
											disabled: !Te(t),
											onClick: () => De(e),
											children: "清空全部"
										})]
									})]
								}), _.map((n) => /* @__PURE__ */ (0, z.jsxs)("div", {
									className: "count-row",
									tabIndex: 0,
									"aria-describedby": `unit-config-${e}-${n}`,
									children: [
										/* @__PURE__ */ (0, z.jsx)("img", {
											src: v[n].image,
											alt: ""
										}),
										/* @__PURE__ */ (0, z.jsxs)("span", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: v[n].name }), /* @__PURE__ */ (0, z.jsxs)("small", { children: [
											v[n].soldiers,
											" 人/队 · ",
											v[n].cost,
											" 军力"
										] })] }),
										/* @__PURE__ */ (0, z.jsx)("button", {
											"aria-label": `减少一队${v[n].name}`,
											disabled: t[n] === 0,
											onClick: () => Ee(e, n, -1),
											children: "−"
										}),
										/* @__PURE__ */ (0, z.jsx)("strong", { children: t[n] }),
										/* @__PURE__ */ (0, z.jsx)("button", {
											"aria-label": `增加一队${v[n].name}`,
											disabled: Te(t) >= 16,
											onClick: () => Ee(e, n, 1),
											children: "+"
										}),
										/* @__PURE__ */ (0, z.jsx)(Rt, {
											type: n,
											id: `unit-config-${e}-${n}`
										})
									]
								}, n))]
							}, e);
						})
					}),
					/* @__PURE__ */ (0, z.jsx)(Lt, {
						player: be,
						enemy: xe
					}),
					/* @__PURE__ */ (0, z.jsxs)("footer", {
						className: "sticky-action",
						children: [/* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("b", { children: w[g].name }), /* @__PURE__ */ (0, z.jsx)("span", { children: w[g].notes.join(" · ") })] }), /* @__PURE__ */ (0, z.jsx)("button", {
							className: "paper-button paper-button--primary",
							disabled: !Te(b) || !Te(S),
							onClick: I,
							children: "进入双方布阵"
						})]
					})
				]
			}) : null,
			e === "battlefield" && E ? /* @__PURE__ */ (0, z.jsxs)("section", {
				className: "battle-screen",
				children: [
					/* @__PURE__ */ (0, z.jsxs)("header", {
						className: "battle-toolbar",
						children: [
							/* @__PURE__ */ (0, z.jsxs)("div", {
								className: "battle-title",
								children: [/* @__PURE__ */ (0, z.jsx)("button", {
									className: "icon-button",
									onClick: () => {
										ce(!1), M(!1), O(void 0), ue(void 0), t("menu");
									},
									"aria-label": "返回主页",
									title: "返回主页",
									children: "←"
								}), /* @__PURE__ */ (0, z.jsxs)("div", { children: [/* @__PURE__ */ (0, z.jsx)("p", {
									className: "eyebrow",
									children: se ? "自动战斗中" : "战前布阵"
								}), /* @__PURE__ */ (0, z.jsx)("h1", { children: w[E.mapKey].name })] })]
							}),
							le ? /* @__PURE__ */ (0, z.jsx)(At, { overview: le }) : null,
							/* @__PURE__ */ (0, z.jsxs)("div", {
								className: "toolbar-actions",
								children: [
									/* @__PURE__ */ (0, z.jsx)("button", {
										className: pe ? "is-active" : "",
										onClick: () => {
											me(_e.current?.toggleInspect() ?? !1);
										},
										title: "显示地形区域、纸片障碍边界、选中军团包围盒、冲击力和弓箭弹道",
										children: pe ? "关闭检视" : "战术检视 I"
									}),
									/* @__PURE__ */ (0, z.jsx)("button", {
										className: "touch-only",
										onClick: () => Pe(.8),
										"aria-label": "缩小战场",
										children: "−"
									}),
									/* @__PURE__ */ (0, z.jsx)("button", {
										className: "touch-only",
										onClick: () => Pe(1.25),
										"aria-label": "放大战场",
										children: "+"
									}),
									se ? /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)("button", {
										className: j ? "is-active" : "",
										onClick: Me,
										children: j ? "继续" : "暂停 Space"
									}), [
										1,
										2,
										3
									].map((e) => /* @__PURE__ */ (0, z.jsxs)("button", {
										className: de === e ? "is-active" : "",
										onClick: () => Ne(e),
										children: [e, "×"]
									}, e))] }) : /* @__PURE__ */ (0, z.jsx)("button", {
										className: "start-battle-button",
										onClick: je,
										children: "开战"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, z.jsxs)("div", {
						className: "battle-layout",
						children: [/* @__PURE__ */ (0, z.jsxs)("div", {
							className: "canvas-wrap",
							children: [/* @__PURE__ */ (0, z.jsx)(Dt, {
								ref: _e,
								scenarioKey: E.key,
								mapKey: E.mapKey,
								playerArmy: E.playerArmy,
								enemyArmy: E.enemyArmy,
								seed: E.seed,
								allowEnemyDeployment: n === "sandbox",
								enemyStatMultiplier: E.enemyStatMultiplier,
								onSelection: ke,
								onOverview: Ae,
								onEnd: Oe
							}), /* @__PURE__ */ (0, z.jsxs)("div", {
								className: "camera-hint",
								children: [
									se ? /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
										/* @__PURE__ */ (0, z.jsx)("span", {
											className: "desktop-only",
											children: "左键选军团 · 右键地面移动 · 右键敌军攻击"
										}),
										/* @__PURE__ */ (0, z.jsx)("span", {
											className: "touch-only",
											children: "点己方军团，再点地面移动或点敌军攻击"
										}),
										/* @__PURE__ */ (0, z.jsx)("span", {
											className: "touch-only",
											children: "再点已选军团或点“取消选择”即可取消"
										})
									] }) : /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [
										/* @__PURE__ */ (0, z.jsx)("span", { children: "拖动兵牌布阵 · 可重叠" }),
										n === "sandbox" ? /* @__PURE__ */ (0, z.jsx)("span", { children: "拖动纸片障碍调整地图" }) : null,
										/* @__PURE__ */ (0, z.jsx)("span", { children: "拖黄色圆点调朝向" }),
										/* @__PURE__ */ (0, z.jsx)("span", {
											className: "touch-only",
											children: "拖空白处平移 · 用上方 − / + 缩放"
										})
									] }),
									/* @__PURE__ */ (0, z.jsx)("span", {
										className: "desktop-only",
										children: "WASD / 中键移动镜头"
									}),
									/* @__PURE__ */ (0, z.jsx)("span", {
										className: "desktop-only",
										children: "滚轮缩放"
									})
								]
							})]
						}), /* @__PURE__ */ (0, z.jsx)(Ht, {
							selection: D,
							onFormationChange: (e) => {
								_e.current?.setFormation(e);
							},
							onDeselect: () => {
								_e.current?.clearSelection();
							}
						}, D?.regiment.id ?? "no-selection")]
					}),
					/* @__PURE__ */ (0, z.jsxs)("footer", {
						className: "terrain-notes",
						children: [w[E.mapKey].notes.map((e) => /* @__PURE__ */ (0, z.jsx)("span", { children: e }, e)), /* @__PURE__ */ (0, z.jsx)("b", { children: "移动命令会持续坚守目的地；阵型会实际改变速度、稳定、远程命中与骑兵冲击。" })]
					})
				]
			}) : null,
			e === "result" && k ? /* @__PURE__ */ (0, z.jsxs)("section", {
				className: "result-screen",
				children: [/* @__PURE__ */ (0, z.jsx)("img", {
					className: "result-screen__background",
					src: E?.mapKey === "river" ? u("concepts/river-battle.webp") : u("concepts/village-battle.webp"),
					alt: ""
				}), /* @__PURE__ */ (0, z.jsxs)("div", {
					className: "result-card",
					children: [
						/* @__PURE__ */ (0, z.jsxs)("div", {
							className: "result-heading",
							children: [
								/* @__PURE__ */ (0, z.jsx)("p", {
									className: "eyebrow",
									children: k.winner === "player" ? "蓝方守住了这一页" : k.winner === "enemy" ? "红方占领了这一页" : "墨水未干，胜负难分"
								}),
								/* @__PURE__ */ (0, z.jsx)("h1", { children: k.winner === "player" ? "胜利" : k.winner === "enemy" ? "战败" : "平局" }),
								/* @__PURE__ */ (0, z.jsx)("span", { children: "逐兵团战报 · 所有数值均来自本场实际交战" })
							]
						}),
						/* @__PURE__ */ (0, z.jsxs)("div", {
							className: "result-stats",
							children: [
								/* @__PURE__ */ (0, z.jsx)(zt, {
									label: "用时",
									value: Pt(k.duration)
								}),
								/* @__PURE__ */ (0, z.jsx)(zt, {
									label: "我方剩余价值",
									value: k.playerRemaining,
									tone: "blue"
								}),
								/* @__PURE__ */ (0, z.jsx)(zt, {
									label: "敌方剩余价值",
									value: k.enemyRemaining,
									tone: "red"
								}),
								/* @__PURE__ */ (0, z.jsx)(zt, {
									label: "我方击杀",
									value: k.playerKills,
									tone: "blue"
								}),
								/* @__PURE__ */ (0, z.jsx)(zt, {
									label: "敌方击杀",
									value: k.enemyKills,
									tone: "red"
								})
							]
						}),
						/* @__PURE__ */ (0, z.jsxs)("div", {
							className: "battle-ledgers",
							children: [/* @__PURE__ */ (0, z.jsx)(Ut, {
								team: "player",
								regiments: k.regiments.filter((e) => e.team === "player")
							}), /* @__PURE__ */ (0, z.jsx)(Ut, {
								team: "enemy",
								regiments: k.regiments.filter((e) => e.team === "enemy")
							})]
						}),
						n === "campaign" && k.winner === "player" && i < 7 ? /* @__PURE__ */ (0, z.jsxs)("div", {
							className: "reward-note",
							children: [/* @__PURE__ */ (0, z.jsx)("b", { children: "战后补给" }), /* @__PURE__ */ (0, z.jsx)("span", { children: "全部军团自动补满，并获得 400 经费。" })]
						}) : null,
						/* @__PURE__ */ (0, z.jsxs)("div", {
							className: "menu-actions",
							children: [n === "campaign" ? /* @__PURE__ */ (0, z.jsx)("button", {
								className: "paper-button paper-button--primary",
								onClick: () => {
									if (k) {
										if (k.winner !== "player") {
											N();
											return;
										}
										if (i >= 7) {
											localStorage.removeItem("paper-war-campaign"), ge(void 0), t("menu");
											return;
										}
										a((e) => e + 1), s((e) => e + 400), h(c[0]?.id), t("builder");
									}
								},
								children: k.winner === "player" ? i >= 7 ? "完成这一局" : "领取奖励并继续" : "重新开局"
							}) : /* @__PURE__ */ (0, z.jsxs)(z.Fragment, { children: [/* @__PURE__ */ (0, z.jsx)("button", {
								className: "paper-button paper-button--primary",
								onClick: I,
								children: "同配置重赛"
							}), /* @__PURE__ */ (0, z.jsx)("button", {
								className: "paper-button",
								onClick: () => t("sandbox"),
								children: "修改配置"
							})] }), /* @__PURE__ */ (0, z.jsx)("button", {
								className: "paper-button",
								onClick: () => t("menu"),
								children: "返回封面"
							})]
						})
					]
				})]
			}) : null
		]
	});
}
//#endregion
//#region github-pages/main.tsx
for (let e of Object.values(v)) e.image = u(e.image);
for (let e of Object.values(w)) {
	e.image = u(e.image);
	for (let t of e.obstacles) t.image = u(t.image);
	for (let t of e.terrain ?? []) t.image &&= u(t.image);
}
var Gt = document.getElementById("root");
if (!Gt) throw Error("Missing GitHub Pages root element");
(0, c.createRoot)(Gt).render(/* @__PURE__ */ (0, z.jsx)(Wt, {}));
//#endregion
