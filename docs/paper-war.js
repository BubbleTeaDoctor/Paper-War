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
		var ne = new MessageChannel(), D = ne.port2;
		ne.port1.onmessage = te, E = function() {
			D.postMessage(null);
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
})), n = /* @__PURE__ */ e(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t() {
			if (x = !1, ee) {
				var t = e.unstable_now();
				E = t;
				var n = !0;
				try {
					a: {
						y = !1, b && (b = !1, C(T), T = -1), v = !0;
						var a = _;
						try {
							b: {
								for (o(t), g = r(p); g !== null && !(g.expirationTime > t && c());) {
									var u = g.callback;
									if (typeof u == "function") {
										g.callback = null, _ = g.priorityLevel;
										var d = u(g.expirationTime <= t);
										if (t = e.unstable_now(), typeof d == "function") {
											g.callback = d, o(t), n = !0;
											break b;
										}
										g === r(p) && i(p), o(t);
									} else i(p);
									g = r(p);
								}
								if (g !== null) n = !0;
								else {
									var f = r(m);
									f !== null && l(s, f.startTime - t), n = !1;
								}
							}
							break a;
						} finally {
							g = null, _ = a, v = !1;
						}
						n = void 0;
					}
				} finally {
					n ? ne() : ee = !1;
				}
			}
		}
		function n(e, t) {
			var n = e.length;
			e.push(t);
			a: for (; 0 < n;) {
				var r = n - 1 >>> 1, i = e[r];
				if (0 < a(i, t)) e[r] = t, e[n] = i, n = r;
				else break a;
			}
		}
		function r(e) {
			return e.length === 0 ? null : e[0];
		}
		function i(e) {
			if (e.length === 0) return null;
			var t = e[0], n = e.pop();
			if (n !== t) {
				e[0] = n;
				a: for (var r = 0, i = e.length, o = i >>> 1; r < o;) {
					var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
					if (0 > a(c, n)) l < i && 0 > a(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
					else if (l < i && 0 > a(u, n)) e[r] = u, e[l] = n, r = l;
					else break a;
				}
			}
			return t;
		}
		function a(e, t) {
			var n = e.sortIndex - t.sortIndex;
			return n === 0 ? e.id - t.id : n;
		}
		function o(e) {
			for (var t = r(m); t !== null;) {
				if (t.callback === null) i(m);
				else if (t.startTime <= e) i(m), t.sortIndex = t.expirationTime, n(p, t);
				else break;
				t = r(m);
			}
		}
		function s(e) {
			if (b = !1, o(e), !y) if (r(p) !== null) y = !0, ee || (ee = !0, ne());
			else {
				var t = r(m);
				t !== null && l(s, t.startTime - e);
			}
		}
		function c() {
			return x ? !0 : !(e.unstable_now() - E < te);
		}
		function l(t, n) {
			T = S(function() {
				t(e.unstable_now());
			}, n);
		}
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()), e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
			var u = performance;
			e.unstable_now = function() {
				return u.now();
			};
		} else {
			var d = Date, f = d.now();
			e.unstable_now = function() {
				return d.now() - f;
			};
		}
		var p = [], m = [], h = 1, g = null, _ = 3, v = !1, y = !1, b = !1, x = !1, S = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, w = typeof setImmediate < "u" ? setImmediate : null, ee = !1, T = -1, te = 5, E = -1;
		if (typeof w == "function") var ne = function() {
			w(t);
		};
		else if (typeof MessageChannel < "u") {
			var D = new MessageChannel(), re = D.port2;
			D.port1.onmessage = t, ne = function() {
				re.postMessage(null);
			};
		} else ne = function() {
			S(t, 0);
		};
		e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
			e.callback = null;
		}, e.unstable_forceFrameRate = function(e) {
			0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : te = 0 < e ? Math.floor(1e3 / e) : 5;
		}, e.unstable_getCurrentPriorityLevel = function() {
			return _;
		}, e.unstable_next = function(e) {
			switch (_) {
				case 1:
				case 2:
				case 3:
					var t = 3;
					break;
				default: t = _;
			}
			var n = _;
			_ = t;
			try {
				return e();
			} finally {
				_ = n;
			}
		}, e.unstable_requestPaint = function() {
			x = !0;
		}, e.unstable_runWithPriority = function(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 3:
				case 4:
				case 5: break;
				default: e = 3;
			}
			var n = _;
			_ = e;
			try {
				return t();
			} finally {
				_ = n;
			}
		}, e.unstable_scheduleCallback = function(t, i, a) {
			var o = e.unstable_now();
			switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, t) {
				case 1:
					var c = -1;
					break;
				case 2:
					c = 250;
					break;
				case 5:
					c = 1073741823;
					break;
				case 4:
					c = 1e4;
					break;
				default: c = 5e3;
			}
			return c = a + c, t = {
				id: h++,
				callback: i,
				priorityLevel: t,
				startTime: a,
				expirationTime: c,
				sortIndex: -1
			}, a > o ? (t.sortIndex = a, n(m, t), r(p) === null && t === r(m) && (b ? (C(T), T = -1) : b = !0, l(s, a - o))) : (t.sortIndex = c, n(p, t), y || v || (y = !0, ee || (ee = !0, ne()))), t;
		}, e.unstable_shouldYield = c, e.unstable_wrapCallback = function(e) {
			var t = _;
			return function() {
				var n = _;
				_ = t;
				try {
					return e.apply(this, arguments);
				} finally {
					_ = n;
				}
			};
		}, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), r = /* @__PURE__ */ e(((e, r) => {
	process.env.NODE_ENV === "production" ? r.exports = t() : r.exports = n();
})), i = /* @__PURE__ */ e(((e) => {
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
	function ne(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var D = /\/+/g;
	function re(e, t) {
		return typeof e == "object" && e && e.key != null ? ne("" + e.key) : t.toString(36);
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
	function O(e, r, i, a, o) {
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
				case d: return c = e._init, O(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + re(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(D, "$&/") + "/"), O(o, r, i, "", function(e) {
			return e;
		})) : o != null && (E(o) && (o = te(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(D, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + re(a, u), c += O(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + re(a, u++), c += O(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return O(ie(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ae(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return O(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function oe(e) {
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
	var k = typeof reportError == "function" ? reportError : function(e) {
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
	}, A = {
		map: ae,
		forEach: function(e, t, n) {
			ae(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ae(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ae(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!E(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = A, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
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
			_init: oe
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
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, k);
		} catch (e) {
			k(e);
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
})), a = /* @__PURE__ */ e(((e, t) => {
	process.env.NODE_ENV !== "production" && (function() {
		function n(e, t) {
			Object.defineProperty(a.prototype, e, { get: function() {
				console.warn("%s(...) is deprecated in plain JavaScript React classes. %s", t[0], t[1]);
			} });
		}
		function r(e) {
			return typeof e != "object" || !e ? null : (e = ge && e[ge] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function i(e, t) {
			e = (e = e.constructor) && (e.displayName || e.name) || "ReactClass";
			var n = e + "." + t;
			_e[n] || (console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", t, e), _e[n] = !0);
		}
		function a(e, t, n) {
			this.props = e, this.context = t, this.refs = ye, this.updater = n || ve;
		}
		function o() {}
		function s(e, t, n) {
			this.props = e, this.context = t, this.refs = ye, this.updater = n || ve;
		}
		function c() {}
		function l(e) {
			return "" + e;
		}
		function u(e) {
			try {
				l(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var n = t.error, r = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return n.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", r), l(e);
			}
		}
		function d(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === Se ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case A: return "Fragment";
				case ce: return "Profiler";
				case se: return "StrictMode";
				case j: return "Suspense";
				case fe: return "SuspenseList";
				case he: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case k: return "Portal";
				case ue: return e.displayName || "Context";
				case le: return (e._context.displayName || "Context") + ".Consumer";
				case de:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case pe: return t = e.displayName || null, t === null ? d(e.type) || "Memo" : t;
				case me:
					t = e._payload, e = e._init;
					try {
						return d(e(t));
					} catch {}
			}
			return null;
		}
		function f(e) {
			if (e === A) return "<>";
			if (typeof e == "object" && e && e.$$typeof === me) return "<...>";
			try {
				var t = d(e);
				return t ? "<" + t + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function p() {
			var e = N.A;
			return e === null ? null : e.getOwner();
		}
		function m() {
			return Error("react-stack-top-frame");
		}
		function h(e) {
			if (Ce.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function g(e, t) {
			function n() {
				P || (P = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function _() {
			var e = d(this.type);
			return I[e] || (I[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function v(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: oe,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: _
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function y(e, t) {
			return t = v(e.type, t, e.props, e._owner, e._debugStack, e._debugTask), e._store && (t._store.validated = e._store.validated), t;
		}
		function b(e) {
			x(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === me && (e._payload.status === "fulfilled" ? x(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function x(e) {
			return typeof e == "object" && !!e && e.$$typeof === oe;
		}
		function S(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}
		function C(e, t) {
			return typeof e == "object" && e && e.key != null ? (u(e.key), S("" + e.key)) : t.toString(36);
		}
		function w(e) {
			switch (e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
				default: switch (typeof e.status == "string" ? e.then(c, c) : (e.status = "pending", e.then(function(t) {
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
		function ee(e, t, n, i, a) {
			var o = typeof e;
			(o === "undefined" || o === "boolean") && (e = null);
			var s = !1;
			if (e === null) s = !0;
			else switch (o) {
				case "bigint":
				case "string":
				case "number":
					s = !0;
					break;
				case "object": switch (e.$$typeof) {
					case oe:
					case k:
						s = !0;
						break;
					case me: return s = e._init, ee(s(e._payload), t, n, i, a);
				}
			}
			if (s) {
				s = e, a = a(s);
				var c = i === "" ? "." + C(s, 0) : i;
				return xe(a) ? (n = "", c != null && (n = c.replace(Oe, "$&/") + "/"), ee(a, t, n, "", function(e) {
					return e;
				})) : a != null && (x(a) && (a.key != null && (s && s.key === a.key || u(a.key)), n = y(a, n + (a.key == null || s && s.key === a.key ? "" : ("" + a.key).replace(Oe, "$&/") + "/") + c), i !== "" && s != null && x(s) && s.key == null && s._store && !s._store.validated && (n._store.validated = 2), a = n), t.push(a)), 1;
			}
			if (s = 0, c = i === "" ? "." : i + ":", xe(e)) for (var l = 0; l < e.length; l++) i = e[l], o = c + C(i, l), s += ee(i, t, n, o, a);
			else if (l = r(e), typeof l == "function") for (l === e.entries && (De || console.warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), De = !0), e = l.call(e), l = 0; !(i = e.next()).done;) i = i.value, o = c + C(i, l++), s += ee(i, t, n, o, a);
			else if (o === "object") {
				if (typeof e.then == "function") return ee(w(e), t, n, i, a);
				throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
			}
			return s;
		}
		function T(e, t, n) {
			if (e == null) return e;
			var r = [], i = 0;
			return ee(e, r, "", "", function(e) {
				return t.call(n, e, i++);
			}), r;
		}
		function te(e) {
			if (e._status === -1) {
				var t = e._ioInfo;
				t != null && (t.start = t.end = performance.now()), t = e._result;
				var n = t();
				if (n.then(function(t) {
					if (e._status === 0 || e._status === -1) {
						e._status = 1, e._result = t;
						var r = e._ioInfo;
						r != null && (r.end = performance.now()), n.status === void 0 && (n.status = "fulfilled", n.value = t);
					}
				}, function(t) {
					if (e._status === 0 || e._status === -1) {
						e._status = 2, e._result = t;
						var r = e._ioInfo;
						r != null && (r.end = performance.now()), n.status === void 0 && (n.status = "rejected", n.reason = t);
					}
				}), t = e._ioInfo, t != null) {
					t.value = n;
					var r = n.displayName;
					typeof r == "string" && (t.name = r);
				}
				e._status === -1 && (e._status = 0, e._result = n);
			}
			if (e._status === 1) return t = e._result, t === void 0 && console.error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?", t), "default" in t || console.error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))", t), t.default;
			throw e._result;
		}
		function E() {
			var e = N.H;
			return e === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), e;
		}
		function ne() {
			N.asyncTransitions--;
		}
		function D(e) {
			if (je === null) try {
				var n = ("require" + Math.random()).slice(0, 7);
				je = (t && t[n]).call(t, "timers").setImmediate;
			} catch {
				je = function(e) {
					!1 === Ae && (Ae = !0, typeof MessageChannel > "u" && console.error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
					var t = new MessageChannel();
					t.port1.onmessage = e, t.port2.postMessage(void 0);
				};
			}
			return je(e);
		}
		function re(e) {
			return 1 < e.length && typeof AggregateError == "function" ? AggregateError(e) : e[0];
		}
		function ie(e, t) {
			t !== Me - 1 && console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "), Me = t;
		}
		function O(e, t, n) {
			var r = N.actQueue;
			if (r !== null) if (r.length !== 0) try {
				ae(r), D(function() {
					return O(e, t, n);
				});
				return;
			} catch (e) {
				N.thrownErrors.push(e);
			}
			else N.actQueue = null;
			0 < N.thrownErrors.length ? (r = re(N.thrownErrors), N.thrownErrors.length = 0, n(r)) : t(e);
		}
		function ae(e) {
			if (!Pe) {
				Pe = !0;
				var t = 0;
				try {
					for (; t < e.length; t++) {
						var n = e[t];
						do {
							N.didUsePromise = !1;
							var r = n(!1);
							if (r !== null) {
								if (N.didUsePromise) {
									e[t] = n, e.splice(0, t);
									return;
								}
								n = r;
							} else break;
						} while (1);
					}
					e.length = 0;
				} catch (n) {
					e.splice(0, t + 1), N.thrownErrors.push(n);
				} finally {
					Pe = !1;
				}
			}
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var oe = Symbol.for("react.transitional.element"), k = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), se = Symbol.for("react.strict_mode"), ce = Symbol.for("react.profiler"), le = Symbol.for("react.consumer"), ue = Symbol.for("react.context"), de = Symbol.for("react.forward_ref"), j = Symbol.for("react.suspense"), fe = Symbol.for("react.suspense_list"), pe = Symbol.for("react.memo"), me = Symbol.for("react.lazy"), he = Symbol.for("react.activity"), ge = Symbol.iterator, _e = {}, ve = {
			isMounted: function() {
				return !1;
			},
			enqueueForceUpdate: function(e) {
				i(e, "forceUpdate");
			},
			enqueueReplaceState: function(e) {
				i(e, "replaceState");
			},
			enqueueSetState: function(e) {
				i(e, "setState");
			}
		}, M = Object.assign, ye = {};
		Object.freeze(ye), a.prototype.isReactComponent = {}, a.prototype.setState = function(e, t) {
			if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
			this.updater.enqueueSetState(this, e, t, "setState");
		}, a.prototype.forceUpdate = function(e) {
			this.updater.enqueueForceUpdate(this, e, "forceUpdate");
		};
		var be = {
			isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
			replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
		};
		for (Ie in be) be.hasOwnProperty(Ie) && n(Ie, be[Ie]);
		o.prototype = a.prototype, be = s.prototype = new o(), be.constructor = s, M(be, a.prototype), be.isPureReactComponent = !0;
		var xe = Array.isArray, Se = Symbol.for("react.client.reference"), N = {
			H: null,
			A: null,
			T: null,
			S: null,
			actQueue: null,
			asyncTransitions: 0,
			isBatchingLegacy: !1,
			didScheduleLegacyUpdate: !1,
			didUsePromise: !1,
			thrownErrors: [],
			getCurrentStack: null,
			recentlyCreatedOwnerStacks: 0
		}, Ce = Object.prototype.hasOwnProperty, we = console.createTask ? console.createTask : function() {
			return null;
		};
		be = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var P, F, I = {}, Te = be.react_stack_bottom_frame.bind(be, m)(), Ee = we(f(m)), De = !1, Oe = /\/+/g, ke = typeof reportError == "function" ? reportError : function(e) {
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
		}, Ae = !1, je = null, Me = 0, Ne = !1, Pe = !1, Fe = typeof queueMicrotask == "function" ? function(e) {
			queueMicrotask(function() {
				return queueMicrotask(e);
			});
		} : D;
		be = Object.freeze({
			__proto__: null,
			c: function(e) {
				return E().useMemoCache(e);
			}
		});
		var Ie = {
			map: T,
			forEach: function(e, t, n) {
				T(e, function() {
					t.apply(this, arguments);
				}, n);
			},
			count: function(e) {
				var t = 0;
				return T(e, function() {
					t++;
				}), t;
			},
			toArray: function(e) {
				return T(e, function(e) {
					return e;
				}) || [];
			},
			only: function(e) {
				if (!x(e)) throw Error("React.Children.only expected to receive a single React element child.");
				return e;
			}
		};
		e.Activity = he, e.Children = Ie, e.Component = a, e.Fragment = A, e.Profiler = ce, e.PureComponent = s, e.StrictMode = se, e.Suspense = j, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = N, e.__COMPILER_RUNTIME = be, e.act = function(e) {
			var t = N.actQueue, n = Me;
			Me++;
			var r = N.actQueue = t === null ? [] : t, i = !1;
			try {
				var a = e();
			} catch (e) {
				N.thrownErrors.push(e);
			}
			if (0 < N.thrownErrors.length) throw ie(t, n), e = re(N.thrownErrors), N.thrownErrors.length = 0, e;
			if (typeof a == "object" && a && typeof a.then == "function") {
				var o = a;
				return Fe(function() {
					i || Ne || (Ne = !0, console.error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
				}), { then: function(e, a) {
					i = !0, o.then(function(i) {
						if (ie(t, n), n === 0) {
							try {
								ae(r), D(function() {
									return O(i, e, a);
								});
							} catch (e) {
								N.thrownErrors.push(e);
							}
							if (0 < N.thrownErrors.length) {
								var o = re(N.thrownErrors);
								N.thrownErrors.length = 0, a(o);
							}
						} else e(i);
					}, function(e) {
						ie(t, n), 0 < N.thrownErrors.length ? (e = re(N.thrownErrors), N.thrownErrors.length = 0, a(e)) : a(e);
					});
				} };
			}
			var s = a;
			if (ie(t, n), n === 0 && (ae(r), r.length !== 0 && Fe(function() {
				i || Ne || (Ne = !0, console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"));
			}), N.actQueue = null), 0 < N.thrownErrors.length) throw e = re(N.thrownErrors), N.thrownErrors.length = 0, e;
			return { then: function(e, t) {
				i = !0, n === 0 ? (N.actQueue = r, D(function() {
					return O(s, e, t);
				})) : e(s);
			} };
		}, e.cache = function(e) {
			return function() {
				return e.apply(null, arguments);
			};
		}, e.cacheSignal = function() {
			return null;
		}, e.captureOwnerStack = function() {
			var e = N.getCurrentStack;
			return e === null ? null : e();
		}, e.cloneElement = function(e, t, n) {
			if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
			var r = M({}, e.props), i = e.key, a = e._owner;
			if (t != null) {
				var o;
				a: {
					if (Ce.call(t, "ref") && (o = Object.getOwnPropertyDescriptor(t, "ref").get) && o.isReactWarning) {
						o = !1;
						break a;
					}
					o = t.ref !== void 0;
				}
				for (s in o && (a = p()), h(t) && (u(t.key), i = "" + t.key), t) !Ce.call(t, s) || s === "key" || s === "__self" || s === "__source" || s === "ref" && t.ref === void 0 || (r[s] = t[s]);
			}
			var s = arguments.length - 2;
			if (s === 1) r.children = n;
			else if (1 < s) {
				o = Array(s);
				for (var c = 0; c < s; c++) o[c] = arguments[c + 2];
				r.children = o;
			}
			for (r = v(e.type, i, r, a, e._debugStack, e._debugTask), i = 2; i < arguments.length; i++) b(arguments[i]);
			return r;
		}, e.createContext = function(e) {
			return e = {
				$$typeof: ue,
				_currentValue: e,
				_currentValue2: e,
				_threadCount: 0,
				Provider: null,
				Consumer: null
			}, e.Provider = e, e.Consumer = {
				$$typeof: le,
				_context: e
			}, e._currentRenderer = null, e._currentRenderer2 = null, e;
		}, e.createElement = function(e, t, n) {
			for (var r = 2; r < arguments.length; r++) b(arguments[r]);
			r = {};
			var i = null;
			if (t != null) for (c in F || !("__self" in t) || "key" in t || (F = !0, console.warn("Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")), h(t) && (u(t.key), i = "" + t.key), t) Ce.call(t, c) && c !== "key" && c !== "__self" && c !== "__source" && (r[c] = t[c]);
			var a = arguments.length - 2;
			if (a === 1) r.children = n;
			else if (1 < a) {
				for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
				Object.freeze && Object.freeze(o), r.children = o;
			}
			if (e && e.defaultProps) for (c in a = e.defaultProps, a) r[c] === void 0 && (r[c] = a[c]);
			i && g(r, typeof e == "function" ? e.displayName || e.name || "Unknown" : e);
			var c = 1e4 > N.recentlyCreatedOwnerStacks++;
			return v(e, i, r, p(), c ? Error("react-stack-top-frame") : Te, c ? we(f(e)) : Ee);
		}, e.createRef = function() {
			var e = { current: null };
			return Object.seal(e), e;
		}, e.forwardRef = function(e) {
			e != null && e.$$typeof === pe ? console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof e == "function" ? e.length !== 0 && e.length !== 2 && console.error("forwardRef render functions accept exactly two parameters: props and ref. %s", e.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.") : console.error("forwardRef requires a render function but was given %s.", e === null ? "null" : typeof e), e != null && e.defaultProps != null && console.error("forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?");
			var t = {
				$$typeof: de,
				render: e
			}, n;
			return Object.defineProperty(t, "displayName", {
				enumerable: !1,
				configurable: !0,
				get: function() {
					return n;
				},
				set: function(t) {
					n = t, e.name || e.displayName || (Object.defineProperty(e, "name", { value: t }), e.displayName = t);
				}
			}), t;
		}, e.isValidElement = x, e.lazy = function(e) {
			e = {
				_status: -1,
				_result: e
			};
			var t = {
				$$typeof: me,
				_payload: e,
				_init: te
			}, n = {
				name: "lazy",
				start: -1,
				end: -1,
				value: null,
				owner: null,
				debugStack: Error("react-stack-top-frame"),
				debugTask: console.createTask ? console.createTask("lazy()") : null
			};
			return e._ioInfo = n, t._debugInfo = [{ awaited: n }], t;
		}, e.memo = function(e, t) {
			e ?? console.error("memo: The first argument must be a component. Instead received: %s", e === null ? "null" : typeof e), t = {
				$$typeof: pe,
				type: e,
				compare: t === void 0 ? null : t
			};
			var n;
			return Object.defineProperty(t, "displayName", {
				enumerable: !1,
				configurable: !0,
				get: function() {
					return n;
				},
				set: function(t) {
					n = t, e.name || e.displayName || (Object.defineProperty(e, "name", { value: t }), e.displayName = t);
				}
			}), t;
		}, e.startTransition = function(e) {
			var t = N.T, n = {};
			n._updatedFibers = /* @__PURE__ */ new Set(), N.T = n;
			try {
				var r = e(), i = N.S;
				i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && (N.asyncTransitions++, r.then(ne, ne), r.then(c, ke));
			} catch (e) {
				ke(e);
			} finally {
				t === null && n._updatedFibers && (e = n._updatedFibers.size, n._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")), t !== null && n.types !== null && (t.types !== null && t.types !== n.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), t.types = n.types), N.T = t;
			}
		}, e.unstable_useCacheRefresh = function() {
			return E().useCacheRefresh();
		}, e.use = function(e) {
			return E().use(e);
		}, e.useActionState = function(e, t, n) {
			return E().useActionState(e, t, n);
		}, e.useCallback = function(e, t) {
			return E().useCallback(e, t);
		}, e.useContext = function(e) {
			var t = E();
			return e.$$typeof === le && console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"), t.useContext(e);
		}, e.useDebugValue = function(e, t) {
			return E().useDebugValue(e, t);
		}, e.useDeferredValue = function(e, t) {
			return E().useDeferredValue(e, t);
		}, e.useEffect = function(e, t) {
			return e ?? console.warn("React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"), E().useEffect(e, t);
		}, e.useEffectEvent = function(e) {
			return E().useEffectEvent(e);
		}, e.useId = function() {
			return E().useId();
		}, e.useImperativeHandle = function(e, t, n) {
			return E().useImperativeHandle(e, t, n);
		}, e.useInsertionEffect = function(e, t) {
			return e ?? console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"), E().useInsertionEffect(e, t);
		}, e.useLayoutEffect = function(e, t) {
			return e ?? console.warn("React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"), E().useLayoutEffect(e, t);
		}, e.useMemo = function(e, t) {
			return E().useMemo(e, t);
		}, e.useOptimistic = function(e, t) {
			return E().useOptimistic(e, t);
		}, e.useReducer = function(e, t, n) {
			return E().useReducer(e, t, n);
		}, e.useRef = function(e) {
			return E().useRef(e);
		}, e.useState = function(e) {
			return E().useState(e);
		}, e.useSyncExternalStore = function(e, t, n) {
			return E().useSyncExternalStore(e, t, n);
		}, e.useTransition = function() {
			return E().useTransition();
		}, e.version = "19.2.6", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), o = /* @__PURE__ */ e(((e, t) => {
	process.env.NODE_ENV === "production" ? t.exports = i() : t.exports = a();
})), s = /* @__PURE__ */ e(((e) => {
	var t = o();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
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
	}, a = Symbol.for("react.portal");
	function s(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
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
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return s(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = c.T, n = i.p;
		try {
			if (c.T = null, i.p = 2, e) return e();
		} finally {
			c.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") if (typeof t == "object" && t) {
			if (t.as == null || t.as === "script") {
				var n = l(t.as, t.crossOrigin);
				i.d.M(e, {
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		} else t ?? i.d.M(e);
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin);
			i.d.L(e, n, {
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
			i.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0
			});
		} else i.d.m(e);
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return c.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return c.H.useHostTransitionStatus();
	}, e.version = "19.2.6";
})), c = /* @__PURE__ */ e(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t() {}
		function n(e) {
			return "" + e;
		}
		function r(e, t, r) {
			var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			try {
				n(i);
				var a = !1;
			} catch {
				a = !0;
			}
			return a && (console.error("The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", typeof Symbol == "function" && Symbol.toStringTag && i[Symbol.toStringTag] || i.constructor.name || "Object"), n(i)), {
				$$typeof: d,
				key: i == null ? null : "" + i,
				children: e,
				containerInfo: t,
				implementation: r
			};
		}
		function i(e, t) {
			if (e === "font") return "";
			if (typeof t == "string") return t === "use-credentials" ? t : "";
		}
		function a(e) {
			return e === null ? "`null`" : e === void 0 ? "`undefined`" : e === "" ? "an empty string" : "something with type \"" + typeof e + "\"";
		}
		function s(e) {
			return e === null ? "`null`" : e === void 0 ? "`undefined`" : e === "" ? "an empty string" : typeof e == "string" ? JSON.stringify(e) : typeof e == "number" ? "`" + e + "`" : "something with type \"" + typeof e + "\"";
		}
		function c() {
			var e = f.H;
			return e === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), e;
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var l = o(), u = {
			d: {
				f: t,
				r: function() {
					throw Error("Invalid form element. requestFormReset must be passed a form that was rendered by React.");
				},
				D: t,
				C: t,
				L: t,
				m: t,
				X: t,
				S: t,
				M: t
			},
			p: 0,
			findDOMNode: null
		}, d = Symbol.for("react.portal"), f = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, e.createPortal = function(e, t) {
			var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
			if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error("Target container is not a DOM element.");
			return r(e, t, null, n);
		}, e.flushSync = function(e) {
			var t = f.T, n = u.p;
			try {
				if (f.T = null, u.p = 2, e) return e();
			} finally {
				f.T = t, u.p = n, u.d.f() && console.error("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.");
			}
		}, e.preconnect = function(e, t) {
			typeof e == "string" && e ? t != null && typeof t != "object" ? console.error("ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.", s(t)) : t != null && typeof t.crossOrigin != "string" && console.error("ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.", a(t.crossOrigin)) : console.error("ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e)), typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, u.d.C(e, t));
		}, e.prefetchDNS = function(e) {
			if (typeof e != "string" || !e) console.error("ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e));
			else if (1 < arguments.length) {
				var t = arguments[1];
				typeof t == "object" && t.hasOwnProperty("crossOrigin") ? console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", s(t)) : console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", s(t));
			}
			typeof e == "string" && u.d.D(e);
		}, e.preinit = function(e, t) {
			if (typeof e == "string" && e ? typeof t != "object" || !t ? console.error("ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.", s(t)) : t.as !== "style" && t.as !== "script" && console.error("ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are \"style\" and \"script\".", s(t.as)) : console.error("ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e)), typeof e == "string" && t && typeof t.as == "string") {
				var n = t.as, r = i(n, t.crossOrigin), o = typeof t.integrity == "string" ? t.integrity : void 0, c = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
				n === "style" ? u.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
					crossOrigin: r,
					integrity: o,
					fetchPriority: c
				}) : n === "script" && u.d.X(e, {
					crossOrigin: r,
					integrity: o,
					fetchPriority: c,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		}, e.preinitModule = function(e, t) {
			var n = "";
			if (typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), t !== void 0 && typeof t != "object" ? n += " The `options` argument encountered was " + a(t) + "." : t && "as" in t && t.as !== "script" && (n += " The `as` option encountered was " + s(t.as) + "."), n) console.error("ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s", n);
			else switch (n = t && typeof t.as == "string" ? t.as : "script", n) {
				case "script": break;
				default: n = s(n), console.error("ReactDOM.preinitModule(): Currently the only supported \"as\" type for this function is \"script\" but received \"%s\" instead. This warning was generated for `href` \"%s\". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)", n, e);
			}
			typeof e == "string" && (typeof t == "object" && t ? (t.as == null || t.as === "script") && (n = i(t.as, t.crossOrigin), u.d.M(e, {
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			})) : t ?? u.d.M(e));
		}, e.preload = function(e, t) {
			var n = "";
			if (typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), typeof t != "object" || !t ? n += " The `options` argument encountered was " + a(t) + "." : typeof t.as == "string" && t.as || (n += " The `as` option encountered was " + a(t.as) + "."), n && console.error("ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel=\"preload\" as=\"...\" />` tag.%s", n), typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
				n = t.as;
				var r = i(n, t.crossOrigin);
				u.d.L(e, n, {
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
			var n = "";
			typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), t !== void 0 && typeof t != "object" ? n += " The `options` argument encountered was " + a(t) + "." : t && "as" in t && typeof t.as != "string" && (n += " The `as` option encountered was " + a(t.as) + "."), n && console.error("ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel=\"modulepreload\" as=\"...\" />` tag.%s", n), typeof e == "string" && (t ? (n = i(t.as, t.crossOrigin), u.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0
			})) : u.d.m(e));
		}, e.requestFormReset = function(e) {
			u.d.r(e);
		}, e.unstable_batchedUpdates = function(e, t) {
			return e(t);
		}, e.useFormState = function(e, t, n) {
			return c().useFormState(e, t, n);
		}, e.useFormStatus = function() {
			return c().useHostTransitionStatus();
		}, e.version = "19.2.6", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), l = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) {
			if (process.env.NODE_ENV !== "production") throw Error("^_^");
			try {
				__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
			} catch (e) {
				console.error(e);
			}
		}
	}
	process.env.NODE_ENV === "production" ? (n(), t.exports = s()) : t.exports = c();
})), u = /* @__PURE__ */ e(((e) => {
	var t = r(), n = o(), i = l();
	function a(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function s(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function c(e) {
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
		if (c(e) !== e) throw Error(a(188));
	}
	function p(e) {
		var t = e.alternate;
		if (!t) {
			if (t = c(e), t === null) throw Error(a(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var o = i.alternate;
			if (o === null) {
				if (r = i.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === o.child) {
				for (o = i.child; o;) {
					if (o === n) return f(i), e;
					if (o === r) return f(i), t;
					o = o.sibling;
				}
				throw Error(a(188));
			}
			if (n.return !== r.return) n = i, r = o;
			else {
				for (var s = !1, l = i.child; l;) {
					if (l === n) {
						s = !0, n = i, r = o;
						break;
					}
					if (l === r) {
						s = !0, r = i, n = o;
						break;
					}
					l = l.sibling;
				}
				if (!s) {
					for (l = o.child; l;) {
						if (l === n) {
							s = !0, n = o, r = i;
							break;
						}
						if (l === r) {
							s = !0, r = o, n = i;
							break;
						}
						l = l.sibling;
					}
					if (!s) throw Error(a(189));
				}
			}
			if (n.alternate !== r) throw Error(a(190));
		}
		if (n.tag !== 3) throw Error(a(188));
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
	var h = Object.assign, g = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), C = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), T = Symbol.for("react.suspense_list"), te = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), ne = Symbol.for("react.activity"), D = Symbol.for("react.memo_cache_sentinel"), re = Symbol.iterator;
	function ie(e) {
		return typeof e != "object" || !e ? null : (e = re && e[re] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var O = Symbol.for("react.client.reference");
	function ae(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === O ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case ee: return "Suspense";
			case T: return "SuspenseList";
			case ne: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case C: return e.displayName || "Context";
			case S: return (e._context.displayName || "Context") + ".Consumer";
			case w:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case te: return t = e.displayName || null, t === null ? ae(e.type) || "Memo" : t;
			case E:
				t = e._payload, e = e._init;
				try {
					return ae(e(t));
				} catch {}
		}
		return null;
	}
	var oe = Array.isArray, k = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, A = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, se = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ce = [], le = -1;
	function ue(e) {
		return { current: e };
	}
	function de(e) {
		0 > le || (e.current = ce[le], ce[le] = null, le--);
	}
	function j(e, t) {
		le++, ce[le] = e.current, e.current = t;
	}
	var fe = ue(null), pe = ue(null), me = ue(null), he = ue(null);
	function ge(e, t) {
		switch (j(me, t), j(pe, e), j(fe, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Zd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Zd(t), e = Qd(t, e);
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
		de(fe), j(fe, e);
	}
	function _e() {
		de(fe), de(pe), de(me);
	}
	function ve(e) {
		e.memoizedState !== null && j(he, e);
		var t = fe.current, n = Qd(t, e.type);
		t !== n && (j(pe, e), j(fe, n));
	}
	function M(e) {
		pe.current === e && (de(fe), de(pe)), he.current === e && (de(he), op._currentValue = se);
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
	var Se = !1;
	function N(e, t) {
		if (!e || Se) return "";
		Se = !0;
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
			Se = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? xe(n) : "";
	}
	function Ce(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return xe(e.type);
			case 16: return xe("Lazy");
			case 13: return e.child !== t && t !== null ? xe("Suspense Fallback") : xe("Suspense");
			case 19: return xe("SuspenseList");
			case 0:
			case 15: return N(e.type, !1);
			case 11: return N(e.type.render, !1);
			case 1: return N(e.type, !0);
			case 31: return xe("Activity");
			default: return "";
		}
	}
	function we(e) {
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
	var P = Object.prototype.hasOwnProperty, F = t.unstable_scheduleCallback, I = t.unstable_cancelCallback, Te = t.unstable_shouldYield, Ee = t.unstable_requestPaint, De = t.unstable_now, Oe = t.unstable_getCurrentPriorityLevel, ke = t.unstable_ImmediatePriority, Ae = t.unstable_UserBlockingPriority, je = t.unstable_NormalPriority, Me = t.unstable_LowPriority, Ne = t.unstable_IdlePriority, Pe = t.log, Fe = t.unstable_setDisableYieldValue, Ie = null, Le = null;
	function Re(e) {
		if (typeof Pe == "function" && Fe(e), Le && typeof Le.setStrictMode == "function") try {
			Le.setStrictMode(Ie, e);
		} catch {}
	}
	var ze = Math.clz32 ? Math.clz32 : He, Be = Math.log, Ve = Math.LN2;
	function He(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Be(e) / Ve | 0) | 0;
	}
	var Ue = 256, We = 262144, Ge = 4194304;
	function Ke(e) {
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
	function qe(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ke(n))) : i = Ke(o) : i = Ke(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ke(n))) : i = Ke(o)) : i = Ke(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Je(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function Ye(e, t) {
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
	function Xe() {
		var e = Ge;
		return Ge <<= 1, !(Ge & 62914560) && (Ge = 4194304), e;
	}
	function Ze(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Qe(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function $e(e, t, n, r, i, a) {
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
		r !== 0 && et(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function et(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ze(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function tt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ze(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function nt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : rt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function rt(e) {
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
	function it(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function at() {
		var e = A.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Sp(e.type)) : e;
	}
	function ot(e, t) {
		var n = A.p;
		try {
			return A.p = e, t();
		} finally {
			A.p = n;
		}
	}
	var st = Math.random().toString(36).slice(2), ct = "__reactFiber$" + st, lt = "__reactProps$" + st, ut = "__reactContainer$" + st, dt = "__reactEvents$" + st, ft = "__reactListeners$" + st, pt = "__reactHandles$" + st, mt = "__reactResources$" + st, ht = "__reactMarker$" + st;
	function gt(e) {
		delete e[ct], delete e[lt], delete e[dt], delete e[ft], delete e[pt];
	}
	function _t(e) {
		var t = e[ct];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[ut] || n[ct]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = xf(e); e !== null;) {
					if (n = e[ct]) return n;
					e = xf(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function vt(e) {
		if (e = e[ct] || e[ut]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function yt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(a(33));
	}
	function bt(e) {
		var t = e[mt];
		return t ||= e[mt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function xt(e) {
		e[ht] = !0;
	}
	var St = /* @__PURE__ */ new Set(), Ct = {};
	function wt(e, t) {
		Tt(e, t), Tt(e + "Capture", t);
	}
	function Tt(e, t) {
		for (Ct[e] = t, e = 0; e < t.length; e++) St.add(t[e]);
	}
	var Et = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Dt = {}, L = {};
	function Ot(e) {
		return P.call(L, e) ? !0 : P.call(Dt, e) ? !1 : Et.test(e) ? L[e] = !0 : (Dt[e] = !0, !1);
	}
	function kt(e, t, n) {
		if (Ot(t)) if (n === null) e.removeAttribute(t);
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
	function At(e, t, n) {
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
	function jt(e, t, n, r) {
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
	function Mt(e) {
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
	function Nt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Pt(e, t, n) {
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
	function Ft(e) {
		if (!e._valueTracker) {
			var t = Nt(e) ? "checked" : "value";
			e._valueTracker = Pt(e, t, "" + e[t]);
		}
	}
	function It(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Nt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function Lt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Rt = /[\n"\\]/g;
	function zt(e) {
		return e.replace(Rt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Bt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Mt(t)) : e.value !== "" + Mt(t) && (e.value = "" + Mt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Ht(e, o, Mt(n)) : Ht(e, o, Mt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Mt(s) : e.removeAttribute("name");
	}
	function Vt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Ft(e);
				return;
			}
			n = n == null ? "" : "" + Mt(n), t = t == null ? n : "" + Mt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Ft(e);
	}
	function Ht(e, t, n) {
		t === "number" && Lt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Ut(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Mt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Wt(e, t, n) {
		if (t != null && (t = "" + Mt(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + Mt(n);
	}
	function Gt(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(a(92));
				if (oe(r)) {
					if (1 < r.length) throw Error(a(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Mt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Ft(e);
	}
	function Kt(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var qt = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Jt(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || qt.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Yt(e, t, n) {
		if (t != null && typeof t != "object") throw Error(a(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && Jt(e, i, r);
		} else for (var o in t) t.hasOwnProperty(o) && Jt(e, o, t[o]);
	}
	function Xt(e) {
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
	var Zt = new Map([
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
	]), Qt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function $t(e) {
		return Qt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function en() {}
	var tn = null;
	function nn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var rn = null, an = null;
	function on(e) {
		var t = vt(e);
		if (t && (e = t.stateNode)) {
			var n = e[lt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Bt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + zt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[lt] || null;
								if (!i) throw Error(a(90));
								Bt(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && It(r);
					}
					break a;
				case "textarea":
					Wt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Ut(e, !!n.multiple, t, !1);
			}
		}
	}
	var sn = !1;
	function cn(e, t, n) {
		if (sn) return e(t, n);
		sn = !0;
		try {
			return e(t);
		} finally {
			if (sn = !1, (rn !== null || an !== null) && (Ou(), rn && (t = rn, e = an, an = rn = null, on(t), e))) for (t = 0; t < e.length; t++) on(e[t]);
		}
	}
	function ln(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[lt] || null;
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
		if (n && typeof n != "function") throw Error(a(231, t, typeof n));
		return n;
	}
	var un = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), dn = !1;
	if (un) try {
		var fn = {};
		Object.defineProperty(fn, "passive", { get: function() {
			dn = !0;
		} }), window.addEventListener("test", fn, fn), window.removeEventListener("test", fn, fn);
	} catch {
		dn = !1;
	}
	var pn = null, mn = null, hn = null;
	function gn() {
		if (hn) return hn;
		var e, t = mn, n = t.length, r, i = "value" in pn ? pn.value : pn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return hn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function _n(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function vn() {
		return !0;
	}
	function yn() {
		return !1;
	}
	function bn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? vn : yn, this.isPropagationStopped = yn, this;
		}
		return h(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = vn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = vn);
			},
			persist: function() {},
			isPersistent: vn
		}), t;
	}
	var xn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Sn = bn(xn), Cn = h({}, xn, {
		view: 0,
		detail: 0
	}), wn = bn(Cn), Tn, En, Dn, On = h({}, Cn, {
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
		getModifierState: zn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Dn && (Dn && e.type === "mousemove" ? (Tn = e.screenX - Dn.screenX, En = e.screenY - Dn.screenY) : En = Tn = 0, Dn = e), Tn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : En;
		}
	}), kn = bn(On), An = bn(h({}, On, { dataTransfer: 0 })), jn = bn(h({}, Cn, { relatedTarget: 0 })), Mn = bn(h({}, xn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Nn = bn(h({}, xn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Pn = bn(h({}, xn, { data: 0 })), Fn = {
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
	}, In = {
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
	}, Ln = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Rn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Ln[e]) ? !!t[e] : !1;
	}
	function zn() {
		return Rn;
	}
	var Bn = bn(h({}, Cn, {
		key: function(e) {
			if (e.key) {
				var t = Fn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = _n(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? In[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: zn,
		charCode: function(e) {
			return e.type === "keypress" ? _n(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? _n(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Vn = bn(h({}, On, {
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
	})), Hn = bn(h({}, Cn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: zn
	})), Un = bn(h({}, xn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Wn = bn(h({}, On, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Gn = bn(h({}, xn, {
		newState: 0,
		oldState: 0
	})), Kn = [
		9,
		13,
		27,
		32
	], qn = un && "CompositionEvent" in window, Jn = null;
	un && "documentMode" in document && (Jn = document.documentMode);
	var Yn = un && "TextEvent" in window && !Jn, Xn = un && (!qn || Jn && 8 < Jn && 11 >= Jn), Zn = " ", Qn = !1;
	function $n(e, t) {
		switch (e) {
			case "keyup": return Kn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function er(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var tr = !1;
	function nr(e, t) {
		switch (e) {
			case "compositionend": return er(t);
			case "keypress": return t.which === 32 ? (Qn = !0, Zn) : null;
			case "textInput": return e = t.data, e === Zn && Qn ? null : e;
			default: return null;
		}
	}
	function rr(e, t) {
		if (tr) return e === "compositionend" || !qn && $n(e, t) ? (e = gn(), hn = mn = pn = null, tr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Xn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var ir = {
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
	function ar(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!ir[e.type] : t === "textarea";
	}
	function or(e, t, n, r) {
		rn ? an ? an.push(r) : an = [r] : rn = r, t = Fd(t, "onChange"), 0 < t.length && (n = new Sn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var sr = null, cr = null;
	function lr(e) {
		Od(e, 0);
	}
	function ur(e) {
		if (It(yt(e))) return e;
	}
	function dr(e, t) {
		if (e === "change") return t;
	}
	var fr = !1;
	if (un) {
		var pr;
		if (un) {
			var mr = "oninput" in document;
			if (!mr) {
				var hr = document.createElement("div");
				hr.setAttribute("oninput", "return;"), mr = typeof hr.oninput == "function";
			}
			pr = mr;
		} else pr = !1;
		fr = pr && (!document.documentMode || 9 < document.documentMode);
	}
	function gr() {
		sr && (sr.detachEvent("onpropertychange", _r), cr = sr = null);
	}
	function _r(e) {
		if (e.propertyName === "value" && ur(cr)) {
			var t = [];
			or(t, cr, e, nn(e)), cn(lr, t);
		}
	}
	function vr(e, t, n) {
		e === "focusin" ? (gr(), sr = t, cr = n, sr.attachEvent("onpropertychange", _r)) : e === "focusout" && gr();
	}
	function yr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ur(cr);
	}
	function br(e, t) {
		if (e === "click") return ur(t);
	}
	function xr(e, t) {
		if (e === "input" || e === "change") return ur(t);
	}
	function Sr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Cr = typeof Object.is == "function" ? Object.is : Sr;
	function wr(e, t) {
		if (Cr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!P.call(t, i) || !Cr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Tr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Er(e, t) {
		var n = Tr(e);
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
			n = Tr(n);
		}
	}
	function Dr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Dr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Or(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Lt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Lt(e.document);
		}
		return t;
	}
	function kr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Ar = un && "documentMode" in document && 11 >= document.documentMode, jr = null, Mr = null, Nr = null, Pr = !1;
	function Fr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Pr || jr == null || jr !== Lt(r) || (r = jr, "selectionStart" in r && kr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Nr && wr(Nr, r) || (Nr = r, r = Fd(Mr, "onSelect"), 0 < r.length && (t = new Sn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = jr)));
	}
	function Ir(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Lr = {
		animationend: Ir("Animation", "AnimationEnd"),
		animationiteration: Ir("Animation", "AnimationIteration"),
		animationstart: Ir("Animation", "AnimationStart"),
		transitionrun: Ir("Transition", "TransitionRun"),
		transitionstart: Ir("Transition", "TransitionStart"),
		transitioncancel: Ir("Transition", "TransitionCancel"),
		transitionend: Ir("Transition", "TransitionEnd")
	}, Rr = {}, zr = {};
	un && (zr = document.createElement("div").style, "AnimationEvent" in window || (delete Lr.animationend.animation, delete Lr.animationiteration.animation, delete Lr.animationstart.animation), "TransitionEvent" in window || delete Lr.transitionend.transition);
	function Br(e) {
		if (Rr[e]) return Rr[e];
		if (!Lr[e]) return e;
		var t = Lr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in zr) return Rr[e] = t[n];
		return e;
	}
	var Vr = Br("animationend"), Hr = Br("animationiteration"), Ur = Br("animationstart"), Wr = Br("transitionrun"), Gr = Br("transitionstart"), Kr = Br("transitioncancel"), qr = Br("transitionend"), Jr = /* @__PURE__ */ new Map(), Yr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Yr.push("scrollEnd");
	function Xr(e, t) {
		Jr.set(e, t), wt(t, [e]);
	}
	var Zr = typeof reportError == "function" ? reportError : function(e) {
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
	}, Qr = [], $r = 0, ei = 0;
	function ti() {
		for (var e = $r, t = ei = $r = 0; t < e;) {
			var n = Qr[t];
			Qr[t++] = null;
			var r = Qr[t];
			Qr[t++] = null;
			var i = Qr[t];
			Qr[t++] = null;
			var a = Qr[t];
			if (Qr[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && ai(n, i, a);
		}
	}
	function ni(e, t, n, r) {
		Qr[$r++] = e, Qr[$r++] = t, Qr[$r++] = n, Qr[$r++] = r, ei |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function ri(e, t, n, r) {
		return ni(e, t, n, r), oi(e);
	}
	function ii(e, t) {
		return ni(e, null, null, t), oi(e);
	}
	function ai(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ze(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function oi(e) {
		if (50 < yu) throw yu = 0, bu = null, Error(a(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var si = {};
	function ci(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function li(e, t, n, r) {
		return new ci(e, t, n, r);
	}
	function ui(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function di(e, t) {
		var n = e.alternate;
		return n === null ? (n = li(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function fi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function pi(e, t, n, r, i, o) {
		var s = 0;
		if (r = e, typeof e == "function") ui(e) && (s = 1);
		else if (typeof e == "string") s = Zf(e, n, fe.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case ne: return e = li(31, n, t, i), e.elementType = ne, e.lanes = o, e;
			case y: return mi(n.children, i, o, t);
			case b:
				s = 8, i |= 24;
				break;
			case x: return e = li(12, n, t, i | 2), e.elementType = x, e.lanes = o, e;
			case ee: return e = li(13, n, t, i), e.elementType = ee, e.lanes = o, e;
			case T: return e = li(19, n, t, i), e.elementType = T, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case C:
						s = 10;
						break a;
					case S:
						s = 9;
						break a;
					case w:
						s = 11;
						break a;
					case te:
						s = 14;
						break a;
					case E:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(a(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = li(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function mi(e, t, n, r) {
		return e = li(7, e, r, t), e.lanes = n, e;
	}
	function hi(e, t, n) {
		return e = li(6, e, null, t), e.lanes = n, e;
	}
	function gi(e) {
		var t = li(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function _i(e, t, n) {
		return t = li(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var vi = /* @__PURE__ */ new WeakMap();
	function yi(e, t) {
		if (typeof e == "object" && e) {
			var n = vi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: we(t)
			}, vi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: we(t)
		};
	}
	var bi = [], xi = 0, Si = null, Ci = 0, wi = [], Ti = 0, Ei = null, Di = 1, Oi = "";
	function ki(e, t) {
		bi[xi++] = Ci, bi[xi++] = Si, Si = e, Ci = t;
	}
	function Ai(e, t, n) {
		wi[Ti++] = Di, wi[Ti++] = Oi, wi[Ti++] = Ei, Ei = e;
		var r = Di;
		e = Oi;
		var i = 32 - ze(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ze(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Di = 1 << 32 - ze(t) + i | n << i | r, Oi = a + e;
		} else Di = 1 << a | n << i | r, Oi = e;
	}
	function ji(e) {
		e.return !== null && (ki(e, 1), Ai(e, 1, 0));
	}
	function Mi(e) {
		for (; e === Si;) Si = bi[--xi], bi[xi] = null, Ci = bi[--xi], bi[xi] = null;
		for (; e === Ei;) Ei = wi[--Ti], wi[Ti] = null, Oi = wi[--Ti], wi[Ti] = null, Di = wi[--Ti], wi[Ti] = null;
	}
	function Ni(e, t) {
		wi[Ti++] = Di, wi[Ti++] = Oi, wi[Ti++] = Ei, Di = t.id, Oi = t.overflow, Ei = e;
	}
	var Pi = null, Fi = null, Ii = !1, Li = null, Ri = !1, zi = Error(a(519));
	function Bi(e) {
		throw Ki(yi(Error(a(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), zi;
	}
	function Vi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[ct] = e, t[lt] = r, n) {
			case "dialog":
				U("cancel", t), U("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				U("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Ed.length; n++) U(Ed[n], t);
				break;
			case "source":
				U("error", t);
				break;
			case "img":
			case "image":
			case "link":
				U("error", t), U("load", t);
				break;
			case "details":
				U("toggle", t);
				break;
			case "input":
				U("invalid", t), Vt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				U("invalid", t);
				break;
			case "textarea": U("invalid", t), Gt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Vd(t.textContent, n) ? (r.popover != null && (U("beforetoggle", t), U("toggle", t)), r.onScroll != null && U("scroll", t), r.onScrollEnd != null && U("scrollend", t), r.onClick != null && (t.onclick = en), t = !0) : t = !1, t || Bi(e, !0);
	}
	function Hi(e) {
		for (Pi = e.return; Pi;) switch (Pi.tag) {
			case 5:
			case 31:
			case 13:
				Ri = !1;
				return;
			case 27:
			case 3:
				Ri = !0;
				return;
			default: Pi = Pi.return;
		}
	}
	function Ui(e) {
		if (e !== Pi) return !1;
		if (!Ii) return Hi(e), Ii = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || $d(e.type, e.memoizedProps)), n = !n), n && Fi && Bi(e), Hi(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(317));
			Fi = bf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(317));
			Fi = bf(e);
		} else t === 27 ? (t = Fi, cf(e.type) ? (e = yf, yf = null, Fi = e) : Fi = t) : Fi = Pi ? vf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Wi() {
		Fi = Pi = null, Ii = !1;
	}
	function Gi() {
		var e = Li;
		return e !== null && (au === null ? au = e : au.push.apply(au, e), Li = null), e;
	}
	function Ki(e) {
		Li === null ? Li = [e] : Li.push(e);
	}
	var qi = ue(null), Ji = null, Yi = null;
	function Xi(e, t, n) {
		j(qi, t._currentValue), t._currentValue = n;
	}
	function Zi(e) {
		e._currentValue = qi.current, de(qi);
	}
	function Qi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function $i(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var o = i.dependencies;
			if (o !== null) {
				var s = i.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Qi(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (i.tag === 18) {
				if (s = i.return, s === null) throw Error(a(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Qi(s, n, e), s = null;
			} else s = i.child;
			if (s !== null) s.return = i;
			else for (s = i; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (i = s.sibling, i !== null) {
					i.return = s.return, s = i;
					break;
				}
				s = s.return;
			}
			i = s;
		}
	}
	function ea(e, t, n, r) {
		e = null;
		for (var i = t, o = !1; i !== null;) {
			if (!o) {
				if (i.flags & 524288) o = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var s = i.alternate;
				if (s === null) throw Error(a(387));
				if (s = s.memoizedProps, s !== null) {
					var c = i.type;
					Cr(i.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === he.current) {
				if (s = i.alternate, s === null) throw Error(a(387));
				s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [op] : e.push(op));
			}
			i = i.return;
		}
		e !== null && $i(t, e, n, r), t.flags |= 262144;
	}
	function ta(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Cr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function na(e) {
		Ji = e, Yi = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function ra(e) {
		return aa(Ji, e);
	}
	function ia(e, t) {
		return Ji === null && na(e), aa(e, t);
	}
	function aa(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Yi === null) {
			if (e === null) throw Error(a(308));
			Yi = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Yi = Yi.next = t;
		return n;
	}
	var oa = typeof AbortController < "u" ? AbortController : function() {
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
	}, sa = t.unstable_scheduleCallback, ca = t.unstable_NormalPriority, la = {
		$$typeof: C,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ua() {
		return {
			controller: new oa(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function da(e) {
		e.refCount--, e.refCount === 0 && sa(ca, function() {
			e.controller.abort();
		});
	}
	var fa = null, R = 0, z = 0, pa = null;
	function ma(e, t) {
		if (fa === null) {
			var n = fa = [];
			R = 0, z = bd(), pa = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return R++, t.then(ha, ha), t;
	}
	function ha() {
		if (--R === 0 && fa !== null) {
			pa !== null && (pa.status = "fulfilled");
			var e = fa;
			fa = null, z = 0, pa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function ga(e, t) {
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
	var _a = k.S;
	k.S = function(e, t) {
		cu = De(), typeof t == "object" && t && typeof t.then == "function" && ma(e, t), _a !== null && _a(e, t);
	};
	var va = ue(null);
	function ya() {
		var e = va.current;
		return e === null ? Gl.pooledCache : e;
	}
	function ba(e, t) {
		t === null ? j(va, va.current) : j(va, t.pool);
	}
	function xa() {
		var e = ya();
		return e === null ? null : {
			parent: la._currentValue,
			pool: e
		};
	}
	var Sa = Error(a(460)), Ca = Error(a(474)), wa = Error(a(542)), Ta = { then: function() {} };
	function Ea(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Da(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(en, en), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, ja(e), e;
			default:
				if (typeof t.status == "string") t.then(en, en);
				else {
					if (e = Gl, e !== null && 100 < e.shellSuspendCounter) throw Error(a(482));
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
					case "rejected": throw e = t.reason, ja(e), e;
				}
				throw ka = t, Sa;
		}
	}
	function Oa(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (ka = e, Sa) : e;
		}
	}
	var ka = null;
	function Aa() {
		if (ka === null) throw Error(a(459));
		var e = ka;
		return ka = null, e;
	}
	function ja(e) {
		if (e === Sa || e === wa) throw Error(a(483));
	}
	var Ma = null, Na = 0;
	function Pa(e) {
		var t = Na;
		return Na += 1, Ma === null && (Ma = []), Da(Ma, e, t);
	}
	function Fa(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Ia(e, t) {
		throw t.$$typeof === g ? Error(a(525)) : (e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function La(e) {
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
			return e = di(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = hi(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === E && Oa(a) === t.type) ? (t = i(t, n.props), Fa(t, n), t.return = e, t) : (t = pi(n.type, n.key, n.props, null, e.mode, r), Fa(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = _i(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = mi(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = hi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = pi(t.type, t.key, t.props, null, e.mode, n), Fa(n, t), n.return = e, n;
					case v: return t = _i(t, e.mode, n), t.return = e, t;
					case E: return t = Oa(t), f(e, t, n);
				}
				if (oe(t) || ie(t)) return t = mi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Pa(t), n);
				if (t.$$typeof === C) return f(e, ia(e, t), n);
				Ia(e, t);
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
					case E: return n = Oa(n), p(e, t, n, r);
				}
				if (oe(n) || ie(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Pa(n), r);
				if (n.$$typeof === C) return p(e, t, ia(e, n), r);
				Ia(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case E: return r = Oa(r), m(e, t, n, r, i);
				}
				if (oe(r) || ie(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Pa(r), i);
				if (r.$$typeof === C) return m(e, t, n, ia(t, r), i);
				Ia(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), Ii && ki(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return Ii && ki(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), Ii && ki(i, h), l;
		}
		function g(i, s, c, l) {
			if (c == null) throw Error(a(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), Ii && ki(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return Ii && ki(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), Ii && ki(i, g), u;
		}
		function b(e, r, o, c) {
			if (typeof o == "object" && o && o.type === y && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case _:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === y) {
										if (r.tag === 7) {
											n(e, r.sibling), c = i(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === E && Oa(l) === r.type) {
										n(e, r.sibling), c = i(r, o.props), Fa(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							o.type === y ? (c = mi(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = pi(o.type, o.key, o.props, null, e.mode, c), Fa(c, o), c.return = e, e = c);
						}
						return s(e);
					case v:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
									n(e, r.sibling), c = i(r, o.children || []), c.return = e, e = c;
									break a;
								} else {
									n(e, r);
									break;
								}
								else t(e, r);
								r = r.sibling;
							}
							c = _i(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case E: return o = Oa(o), b(e, r, o, c);
				}
				if (oe(o)) return h(e, r, o, c);
				if (ie(o)) {
					if (l = ie(o), typeof l != "function") throw Error(a(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, Pa(o), c);
				if (o.$$typeof === C) return b(e, r, ia(e, o), c);
				Ia(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, o), c.return = e, e = c) : (n(e, r), c = hi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Na = 0;
				var i = b(e, t, n, r);
				return Ma = null, i;
			} catch (t) {
				if (t === Sa || t === wa) throw t;
				var a = li(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Ra = La(!0), za = La(!1), Ba = !1;
	function Va(e) {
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
	function Ha(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Ua(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Wa(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Wl & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = oi(e), ai(e, null, n), t;
		}
		return ni(e, r, t, n), oi(e);
	}
	function Ga(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, tt(e, n);
		}
	}
	function Ka(e, t) {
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
	var qa = !1;
	function Ja() {
		if (qa) {
			var e = pa;
			if (e !== null) throw e;
		}
	}
	function Ya(e, t, n, r) {
		qa = !1;
		var i = e.updateQueue;
		Ba = !1;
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
				if (p ? (Kl & f) === f : (r & f) === f) {
					f !== 0 && f === z && (qa = !0), u !== null && (u = u.next = {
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
							case 2: Ba = !0;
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
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), eu |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Xa(e, t) {
		if (typeof e != "function") throw Error(a(191, e));
		e.call(t);
	}
	function Za(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Xa(n[e], t);
	}
	var Qa = ue(null), $a = ue(0);
	function eo(e, t) {
		e = Ql, j($a, e), j(Qa, t), Ql = e | t.baseLanes;
	}
	function to() {
		j($a, Ql), j(Qa, Qa.current);
	}
	function no() {
		Ql = $a.current, de(Qa), de($a);
	}
	var ro = ue(null), io = null;
	function ao(e) {
		var t = e.alternate;
		j(uo, uo.current & 1), j(ro, e), io === null && (t === null || Qa.current !== null || t.memoizedState !== null) && (io = e);
	}
	function oo(e) {
		j(uo, uo.current), j(ro, e), io === null && (io = e);
	}
	function so(e) {
		e.tag === 22 ? (j(uo, uo.current), j(ro, e), io === null && (io = e)) : co(e);
	}
	function co() {
		j(uo, uo.current), j(ro, ro.current);
	}
	function lo(e) {
		de(ro), io === e && (io = null), de(uo);
	}
	var uo = ue(0);
	function fo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || hf(n) || gf(n))) return t;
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
	var po = 0, B = null, mo = null, ho = null, go = !1, _o = !1, vo = !1, yo = 0, bo = 0, xo = null, So = 0;
	function Co() {
		throw Error(a(321));
	}
	function wo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Cr(e[n], t[n])) return !1;
		return !0;
	}
	function To(e, t, n, r, i, a) {
		return po = a, B = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, k.H = e === null || e.memoizedState === null ? Hs : Us, vo = !1, a = n(r, i), vo = !1, _o && (a = Do(t, n, r, i)), Eo(e), a;
	}
	function Eo(e) {
		k.H = Vs;
		var t = mo !== null && mo.next !== null;
		if (po = 0, ho = mo = B = null, go = !1, bo = 0, xo = null, t) throw Error(a(300));
		e === null || oc || (e = e.dependencies, e !== null && ta(e) && (oc = !0));
	}
	function Do(e, t, n, r) {
		B = e;
		var i = 0;
		do {
			if (_o && (xo = null), bo = 0, _o = !1, 25 <= i) throw Error(a(301));
			if (i += 1, ho = mo = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			k.H = Ws, o = t(n, r);
		} while (_o);
		return o;
	}
	function Oo() {
		var e = k.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Fo(t) : t, e = e.useState()[0], (mo === null ? null : mo.memoizedState) !== e && (B.flags |= 1024), t;
	}
	function ko() {
		var e = yo !== 0;
		return yo = 0, e;
	}
	function Ao(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function jo(e) {
		if (go) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			go = !1;
		}
		po = 0, ho = mo = B = null, _o = !1, bo = yo = 0, xo = null;
	}
	function Mo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return ho === null ? B.memoizedState = ho = e : ho = ho.next = e, ho;
	}
	function No() {
		if (mo === null) {
			var e = B.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = mo.next;
		var t = ho === null ? B.memoizedState : ho.next;
		if (t !== null) ho = t, mo = e;
		else {
			if (e === null) throw B.alternate === null ? Error(a(467)) : Error(a(310));
			mo = e, e = {
				memoizedState: mo.memoizedState,
				baseState: mo.baseState,
				baseQueue: mo.baseQueue,
				queue: mo.queue,
				next: null
			}, ho === null ? B.memoizedState = ho = e : ho = ho.next = e;
		}
		return ho;
	}
	function Po() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Fo(e) {
		var t = bo;
		return bo += 1, xo === null && (xo = []), e = Da(xo, e, t), t = B, (ho === null ? t.memoizedState : ho.next) === null && (t = t.alternate, k.H = t === null || t.memoizedState === null ? Hs : Us), e;
	}
	function Io(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Fo(e);
			if (e.$$typeof === C) return ra(e);
		}
		throw Error(a(438, String(e)));
	}
	function Lo(e) {
		var t = null, n = B.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = B.alternate;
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
		}, n === null && (n = Po(), B.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = D;
		return t.index++, n;
	}
	function Ro(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function zo(e) {
		return Bo(No(), mo, e);
	}
	function Bo(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(a(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (i !== null) {
				var s = i.next;
				i.next = o.next, o.next = s;
			}
			t.baseQueue = i = o, r.pending = null;
		}
		if (o = e.baseState, i === null) e.memoizedState = o;
		else {
			t = i.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (po & f) === f : (Kl & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === z && (d = !0);
					else if ((po & p) === p) {
						u = u.next, p === z && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, B.lanes |= p, eu |= p;
					f = u.action, vo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, B.lanes |= f, eu |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Cr(o, e.memoizedState) && (oc = !0, d && (n = pa, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Vo(e) {
		var t = No(), n = t.queue;
		if (n === null) throw Error(a(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, o = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var s = i = i.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== i);
			Cr(o, t.memoizedState) || (oc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Ho(e, t, n) {
		var r = B, i = No(), o = Ii;
		if (o) {
			if (n === void 0) throw Error(a(407));
			n = n();
		} else n = t();
		var s = !Cr((mo || i).memoizedState, n);
		if (s && (i.memoizedState = n, oc = !0), i = i.queue, ps(Go.bind(null, r, i, e), [e]), i.getSnapshot !== t || s || ho !== null && ho.memoizedState.tag & 1) {
			if (r.flags |= 2048, cs(9, { destroy: void 0 }, Wo.bind(null, r, i, n, t), null), Gl === null) throw Error(a(349));
			o || po & 127 || Uo(r, t, n);
		}
		return n;
	}
	function Uo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = B.updateQueue, t === null ? (t = Po(), B.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Wo(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Ko(t) && qo(e);
	}
	function Go(e, t, n) {
		return n(function() {
			Ko(t) && qo(e);
		});
	}
	function Ko(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Cr(e, n);
		} catch {
			return !0;
		}
	}
	function qo(e) {
		var t = ii(e, 2);
		t !== null && Cu(t, e, 2);
	}
	function Jo(e) {
		var t = Mo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), vo) {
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
			lastRenderedReducer: Ro,
			lastRenderedState: e
		}, t;
	}
	function Yo(e, t, n, r) {
		return e.baseState = n, Bo(e, mo, typeof r == "function" ? r : Ro);
	}
	function Xo(e, t, n, r, i) {
		if (Rs(e)) throw Error(a(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			k.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Zo(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Zo(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = k.T, o = {};
			k.T = o;
			try {
				var s = n(i, r), c = k.S;
				c !== null && c(o, s), Qo(e, t, s);
			} catch (n) {
				es(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), k.T = a;
			}
		} else try {
			a = n(i, r), Qo(e, t, a);
		} catch (n) {
			es(e, t, n);
		}
	}
	function Qo(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			$o(e, t, n);
		}, function(n) {
			return es(e, t, n);
		}) : $o(e, t, n);
	}
	function $o(e, t, n) {
		t.status = "fulfilled", t.value = n, ts(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Zo(e, n)));
	}
	function es(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, ts(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function ts(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function ns(e, t) {
		return t;
	}
	function rs(e, t) {
		if (Ii) {
			var n = Gl.formState;
			if (n !== null) {
				a: {
					var r = B;
					if (Ii) {
						if (Fi) {
							b: {
								for (var i = Fi, a = Ri; i.nodeType !== 8;) {
									if (!a) {
										i = null;
										break b;
									}
									if (i = vf(i.nextSibling), i === null) {
										i = null;
										break b;
									}
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Fi = vf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Bi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Mo(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ns,
			lastRenderedState: t
		}, n.queue = r, n = Fs.bind(null, B, r), r.dispatch = n, r = Jo(!1), a = Ls.bind(null, B, !1, r.queue), r = Mo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Xo.bind(null, B, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function is(e) {
		return as(No(), mo, e);
	}
	function as(e, t, n) {
		if (t = Bo(e, t, ns)[0], e = zo(Ro)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Fo(t);
		} catch (e) {
			throw e === Sa ? wa : e;
		}
		else r = t;
		t = No();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (B.flags |= 2048, cs(9, { destroy: void 0 }, os.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function os(e, t) {
		e.action = t;
	}
	function ss(e) {
		var t = No(), n = mo;
		if (n !== null) return as(t, n, e);
		No(), t = t.memoizedState, n = No();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function cs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = B.updateQueue, t === null && (t = Po(), B.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function ls() {
		return No().memoizedState;
	}
	function us(e, t, n, r) {
		var i = Mo();
		B.flags |= e, i.memoizedState = cs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ds(e, t, n, r) {
		var i = No();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		mo !== null && r !== null && wo(r, mo.memoizedState.deps) ? i.memoizedState = cs(t, a, n, r) : (B.flags |= e, i.memoizedState = cs(1 | t, a, n, r));
	}
	function fs(e, t) {
		us(8390656, 8, e, t);
	}
	function ps(e, t) {
		ds(2048, 8, e, t);
	}
	function ms(e) {
		B.flags |= 4;
		var t = B.updateQueue;
		if (t === null) t = Po(), B.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function hs(e) {
		var t = No().memoizedState;
		return ms({
			ref: t,
			nextImpl: e
		}), function() {
			if (Wl & 2) throw Error(a(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function gs(e, t) {
		return ds(4, 2, e, t);
	}
	function _s(e, t) {
		return ds(4, 4, e, t);
	}
	function vs(e, t) {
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
	function ys(e, t, n) {
		n = n == null ? null : n.concat([e]), ds(4, 4, vs.bind(null, t, e), n);
	}
	function bs() {}
	function xs(e, t) {
		var n = No();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && wo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Ss(e, t) {
		var n = No();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && wo(t, r[1])) return r[0];
		if (r = e(), vo) {
			Re(!0);
			try {
				e();
			} finally {
				Re(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Cs(e, t, n) {
		return n === void 0 || po & 1073741824 && !(Kl & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Su(), B.lanes |= e, eu |= e, n);
	}
	function ws(e, t, n, r) {
		return Cr(n, t) ? n : Qa.current === null ? !(po & 42) || po & 1073741824 && !(Kl & 261930) ? (oc = !0, e.memoizedState = n) : (e = Su(), B.lanes |= e, eu |= e, t) : (e = Cs(e, n, r), Cr(e, t) || (oc = !0), e);
	}
	function Ts(e, t, n, r, i) {
		var a = A.p;
		A.p = a !== 0 && 8 > a ? a : 8;
		var o = k.T, s = {};
		k.T = s, Ls(e, !1, t, n);
		try {
			var c = i(), l = k.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Is(e, t, ga(c, r), xu(e)) : Is(e, t, r, xu(e));
		} catch (n) {
			Is(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, xu());
		} finally {
			A.p = a, o !== null && s.types !== null && (o.types = s.types), k.T = o;
		}
	}
	function Es() {}
	function Ds(e, t, n, r) {
		if (e.tag !== 5) throw Error(a(476));
		var i = Os(e).queue;
		Ts(e, i, t, se, n === null ? Es : function() {
			return ks(e), n(r);
		});
	}
	function Os(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: se,
			baseState: se,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Ro,
				lastRenderedState: se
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
				lastRenderedReducer: Ro,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function ks(e) {
		var t = Os(e);
		t.next === null && (t = e.alternate.memoizedState), Is(e, t.next.queue, {}, xu());
	}
	function As() {
		return ra(op);
	}
	function js() {
		return No().memoizedState;
	}
	function Ms() {
		return No().memoizedState;
	}
	function Ns(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = xu();
					e = Ua(n);
					var r = Wa(t, e, n);
					r !== null && (Cu(r, t, n), Ga(r, t, n)), t = { cache: ua() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Ps(e, t, n) {
		var r = xu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Rs(e) ? zs(t, n) : (n = ri(e, t, n, r), n !== null && (Cu(n, e, r), Bs(n, t, r)));
	}
	function Fs(e, t, n) {
		Is(e, t, n, xu());
	}
	function Is(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Rs(e)) zs(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Cr(s, o)) return ni(e, t, i, 0), Gl === null && ti(), !1;
			} catch {}
			if (n = ri(e, t, i, r), n !== null) return Cu(n, e, r), Bs(n, t, r), !0;
		}
		return !1;
	}
	function Ls(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: bd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Rs(e)) {
			if (t) throw Error(a(479));
		} else t = ri(e, n, r, 2), t !== null && Cu(t, e, 2);
	}
	function Rs(e) {
		var t = e.alternate;
		return e === B || t !== null && t === B;
	}
	function zs(e, t) {
		_o = go = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Bs(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, tt(e, n);
		}
	}
	var Vs = {
		readContext: ra,
		use: Io,
		useCallback: Co,
		useContext: Co,
		useEffect: Co,
		useImperativeHandle: Co,
		useLayoutEffect: Co,
		useInsertionEffect: Co,
		useMemo: Co,
		useReducer: Co,
		useRef: Co,
		useState: Co,
		useDebugValue: Co,
		useDeferredValue: Co,
		useTransition: Co,
		useSyncExternalStore: Co,
		useId: Co,
		useHostTransitionStatus: Co,
		useFormState: Co,
		useActionState: Co,
		useOptimistic: Co,
		useMemoCache: Co,
		useCacheRefresh: Co
	};
	Vs.useEffectEvent = Co;
	var Hs = {
		readContext: ra,
		use: Io,
		useCallback: function(e, t) {
			return Mo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: ra,
		useEffect: fs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), us(4194308, 4, vs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return us(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			us(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Mo();
			t = t === void 0 ? null : t;
			var r = e();
			if (vo) {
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
			var r = Mo();
			if (n !== void 0) {
				var i = n(t);
				if (vo) {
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
			}, r.queue = e, e = e.dispatch = Ps.bind(null, B, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Mo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Jo(e);
			var t = e.queue, n = Fs.bind(null, B, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: bs,
		useDeferredValue: function(e, t) {
			return Cs(Mo(), e, t);
		},
		useTransition: function() {
			var e = Jo(!1);
			return e = Ts.bind(null, B, e.queue, !0, !1), Mo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = B, i = Mo();
			if (Ii) {
				if (n === void 0) throw Error(a(407));
				n = n();
			} else {
				if (n = t(), Gl === null) throw Error(a(349));
				Kl & 127 || Uo(r, t, n);
			}
			i.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return i.queue = o, fs(Go.bind(null, r, o, e), [e]), r.flags |= 2048, cs(9, { destroy: void 0 }, Wo.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Mo(), t = Gl.identifierPrefix;
			if (Ii) {
				var n = Oi, r = Di;
				n = (r & ~(1 << 32 - ze(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = yo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = So++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: As,
		useFormState: rs,
		useActionState: rs,
		useOptimistic: function(e) {
			var t = Mo();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Ls.bind(null, B, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Lo,
		useCacheRefresh: function() {
			return Mo().memoizedState = Ns.bind(null, B);
		},
		useEffectEvent: function(e) {
			var t = Mo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Wl & 2) throw Error(a(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Us = {
		readContext: ra,
		use: Io,
		useCallback: xs,
		useContext: ra,
		useEffect: ps,
		useImperativeHandle: ys,
		useInsertionEffect: gs,
		useLayoutEffect: _s,
		useMemo: Ss,
		useReducer: zo,
		useRef: ls,
		useState: function() {
			return zo(Ro);
		},
		useDebugValue: bs,
		useDeferredValue: function(e, t) {
			return ws(No(), mo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = zo(Ro)[0], t = No().memoizedState;
			return [typeof e == "boolean" ? e : Fo(e), t];
		},
		useSyncExternalStore: Ho,
		useId: js,
		useHostTransitionStatus: As,
		useFormState: is,
		useActionState: is,
		useOptimistic: function(e, t) {
			return Yo(No(), mo, e, t);
		},
		useMemoCache: Lo,
		useCacheRefresh: Ms
	};
	Us.useEffectEvent = hs;
	var Ws = {
		readContext: ra,
		use: Io,
		useCallback: xs,
		useContext: ra,
		useEffect: ps,
		useImperativeHandle: ys,
		useInsertionEffect: gs,
		useLayoutEffect: _s,
		useMemo: Ss,
		useReducer: Vo,
		useRef: ls,
		useState: function() {
			return Vo(Ro);
		},
		useDebugValue: bs,
		useDeferredValue: function(e, t) {
			var n = No();
			return mo === null ? Cs(n, e, t) : ws(n, mo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Vo(Ro)[0], t = No().memoizedState;
			return [typeof e == "boolean" ? e : Fo(e), t];
		},
		useSyncExternalStore: Ho,
		useId: js,
		useHostTransitionStatus: As,
		useFormState: ss,
		useActionState: ss,
		useOptimistic: function(e, t) {
			var n = No();
			return mo === null ? (n.baseState = e, [e, n.queue.dispatch]) : Yo(n, mo, e, t);
		},
		useMemoCache: Lo,
		useCacheRefresh: Ms
	};
	Ws.useEffectEvent = hs;
	function Gs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Ks = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = xu(), i = Ua(r);
			i.payload = t, n != null && (i.callback = n), t = Wa(e, i, r), t !== null && (Cu(t, e, r), Ga(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = xu(), i = Ua(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Wa(e, i, r), t !== null && (Cu(t, e, r), Ga(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = xu(), r = Ua(n);
			r.tag = 2, t != null && (r.callback = t), t = Wa(e, r, n), t !== null && (Cu(t, e, n), Ga(t, e, n));
		}
	};
	function qs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !wr(n, r) || !wr(i, a) : !0;
	}
	function Js(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ks.enqueueReplaceState(t, t.state, null);
	}
	function Ys(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Xs(e) {
		Zr(e);
	}
	function Zs(e) {
		console.error(e);
	}
	function Qs(e) {
		Zr(e);
	}
	function $s(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function ec(e, t, n) {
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
	function tc(e, t, n) {
		return n = Ua(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			$s(e, t);
		}, n;
	}
	function nc(e) {
		return e = Ua(e), e.tag = 3, e;
	}
	function rc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				ec(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			ec(t, n, r), typeof i != "function" && (du === null ? du = new Set([this]) : du.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function ic(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ea(t, n, i, !0), n = ro.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return io === null ? Fu() : n.alternate === null && $l === 0 && ($l = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Ta ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), ed(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === Ta ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), ed(e, r, i)), !1;
				}
				throw Error(a(435, n.tag));
			}
			return ed(e, r, i), Fu(), !1;
		}
		if (Ii) return t = ro.current, t === null ? (r !== zi && (t = Error(a(423), { cause: r }), Ki(yi(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = yi(r, n), i = tc(e.stateNode, r, i), Ka(e, i), $l !== 4 && ($l = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== zi && (e = Error(a(422), { cause: r }), Ki(yi(e, n)))), !1;
		var o = Error(a(520), { cause: r });
		if (o = yi(o, n), H === null ? H = [o] : H.push(o), $l !== 4 && ($l = 2), t === null) return !0;
		r = yi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = tc(n.stateNode, r, e), Ka(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (du === null || !du.has(o)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = nc(i), rc(i, e, n, r), Ka(n, i), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var ac = Error(a(461)), oc = !1;
	function sc(e, t, n, r) {
		t.child = e === null ? za(t, null, n, r) : Ra(t, e.child, n, r);
	}
	function cc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return na(t), r = To(e, t, n, o, a, i), s = ko(), e !== null && !oc ? (Ao(e, t, i), Mc(e, t, i)) : (Ii && s && ji(t), t.flags |= 1, sc(e, t, r, i), t.child);
	}
	function lc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ui(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, uc(e, t, a, r, i)) : (e = pi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Nc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? wr : n, n(o, r) && e.ref === t.ref) return Mc(e, t, i);
		}
		return t.flags |= 1, e = di(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function uc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (wr(a, r) && e.ref === t.ref) if (oc = !1, t.pendingProps = r = a, Nc(e, i)) e.flags & 131072 && (oc = !0);
			else return t.lanes = e.lanes, Mc(e, t, i);
		}
		return vc(e, t, n, r, i);
	}
	function dc(e, t, n, r) {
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
				return pc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ba(t, a === null ? null : a.cachePool), a === null ? to() : eo(t, a), so(t);
			else return r = t.lanes = 536870912, pc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ba(t, null), to(), co(t)) : (ba(t, a.cachePool), eo(t, a), co(t), t.memoizedState = null);
		return sc(e, t, i, n), t.child;
	}
	function fc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function pc(e, t, n, r, i) {
		var a = ya();
		return a = a === null ? null : {
			parent: la._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ba(t, null), to(), so(t), e !== null && ea(e, t, r, !0), t.childLanes = i, null;
	}
	function mc(e, t) {
		return t = Dc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function hc(e, t, n) {
		return Ra(t, e.child, null, n), e = mc(t, t.pendingProps), e.flags |= 2, lo(t), t.memoizedState = null, e;
	}
	function gc(e, t, n) {
		var r = t.pendingProps, i = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (Ii) {
				if (r.mode === "hidden") return e = mc(t, r), t.lanes = 536870912, fc(null, e);
				if (oo(t), (e = Fi) ? (e = mf(e, Ri), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ei === null ? null : {
						id: Di,
						overflow: Oi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = gi(e), n.return = t, t.child = n, Pi = t, Fi = null)) : e = null, e === null) throw Bi(t);
				return t.lanes = 536870912, null;
			}
			return mc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (oo(t), i) if (t.flags & 256) t.flags &= -257, t = hc(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(a(558));
			else if (oc || ea(e, t, n, !1), i = (n & e.childLanes) !== 0, oc || i) {
				if (r = Gl, r !== null && (s = nt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, ii(e, s), Cu(r, e, s), ac;
				Fu(), t = hc(e, t, n);
			} else e = o.treeContext, Fi = vf(s.nextSibling), Pi = t, Ii = !0, Li = null, Ri = !1, e !== null && Ni(t, e), t = mc(t, r), t.flags |= 4096;
			return t;
		}
		return e = di(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function _c(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(a(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function vc(e, t, n, r, i) {
		return na(t), n = To(e, t, n, r, void 0, i), r = ko(), e !== null && !oc ? (Ao(e, t, i), Mc(e, t, i)) : (Ii && r && ji(t), t.flags |= 1, sc(e, t, n, i), t.child);
	}
	function yc(e, t, n, r, i, a) {
		return na(t), t.updateQueue = null, n = Do(t, r, n, i), Eo(e), r = ko(), e !== null && !oc ? (Ao(e, t, a), Mc(e, t, a)) : (Ii && r && ji(t), t.flags |= 1, sc(e, t, n, a), t.child);
	}
	function bc(e, t, n, r, i) {
		if (na(t), t.stateNode === null) {
			var a = si, o = n.contextType;
			typeof o == "object" && o && (a = ra(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Ks, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Va(t), o = n.contextType, a.context = typeof o == "object" && o ? ra(o) : si, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Gs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Ks.enqueueReplaceState(a, a.state, null), Ya(t, r, a, i), Ja(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Ys(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = si, typeof u == "object" && u && (o = ra(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Js(t, a, r, o), Ba = !1;
			var f = t.memoizedState;
			a.state = f, Ya(t, r, a, i), Ja(), l = t.memoizedState, s || f !== l || Ba ? (typeof d == "function" && (Gs(t, n, d, r), l = t.memoizedState), (c = Ba || qs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Ha(e, t), o = t.memoizedProps, u = Ys(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = si, typeof l == "object" && l && (c = ra(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Js(t, a, r, c), Ba = !1, f = t.memoizedState, a.state = f, Ya(t, r, a, i), Ja();
			var p = t.memoizedState;
			o !== d || f !== p || Ba || e !== null && e.dependencies !== null && ta(e.dependencies) ? (typeof s == "function" && (Gs(t, n, s, r), p = t.memoizedState), (u = Ba || qs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ta(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, _c(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Ra(t, e.child, null, i), t.child = Ra(t, null, n, i)) : sc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Mc(e, t, i), e;
	}
	function xc(e, t, n, r) {
		return Wi(), t.flags |= 256, sc(e, t, n, r), t.child;
	}
	var Sc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Cc(e) {
		return {
			baseLanes: e,
			cachePool: xa()
		};
	}
	function wc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= ru), e;
	}
	function Tc(e, t, n) {
		var r = t.pendingProps, i = !1, o = (t.flags & 128) != 0, s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (uo.current & 2) != 0), s && (i = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (Ii) {
				if (i ? ao(t) : co(t), (e = Fi) ? (e = mf(e, Ri), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ei === null ? null : {
						id: Di,
						overflow: Oi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = gi(e), n.return = t, t.child = n, Pi = t, Fi = null)) : e = null, e === null) throw Bi(t);
				return gf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, i ? (co(t), i = t.mode, c = Dc({
				mode: "hidden",
				children: c
			}, i), r = mi(r, i, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = Cc(n), r.childLanes = wc(e, s, n), t.memoizedState = Sc, fc(null, r)) : (ao(t), Ec(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (ao(t), t.flags &= -257, t = Oc(e, t, n)) : t.memoizedState === null ? (co(t), c = r.fallback, i = t.mode, r = Dc({
				mode: "visible",
				children: r.children
			}, i), c = mi(c, i, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Ra(t, e.child, null, n), r = t.child, r.memoizedState = Cc(n), r.childLanes = wc(e, s, n), t.memoizedState = Sc, t = fc(null, r)) : (co(t), t.child = e.child, t.flags |= 128, t = null);
			else if (ao(t), gf(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(a(419)), r.stack = "", r.digest = s, Ki({
					value: r,
					source: null,
					stack: null
				}), t = Oc(e, t, n);
			} else if (oc || ea(e, t, n, !1), s = (n & e.childLanes) !== 0, oc || s) {
				if (s = Gl, s !== null && (r = nt(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, ii(e, r), Cu(s, e, r), ac;
				hf(c) || Fu(), t = Oc(e, t, n);
			} else hf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, Fi = vf(c.nextSibling), Pi = t, Ii = !0, Li = null, Ri = !1, e !== null && Ni(t, e), t = Ec(t, r.children), t.flags |= 4096);
			return t;
		}
		return i ? (co(t), c = r.fallback, i = t.mode, l = e.child, u = l.sibling, r = di(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = mi(c, i, n, null), c.flags |= 2) : c = di(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, fc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = Cc(n) : (i = c.cachePool, i === null ? i = xa() : (l = la._currentValue, i = i.parent === l ? i : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: i
		}), r.memoizedState = c, r.childLanes = wc(e, s, n), t.memoizedState = Sc, fc(e.child, r)) : (ao(t), n = e.child, e = n.sibling, n = di(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Ec(e, t) {
		return t = Dc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Dc(e, t) {
		return e = li(22, e, null, t), e.lanes = 0, e;
	}
	function Oc(e, t, n) {
		return Ra(t, e.child, null, n), e = Ec(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function kc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Qi(e.return, t, n);
	}
	function Ac(e, t, n, r, i, a) {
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
	function jc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = uo.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, j(uo, o), sc(e, t, r, n), r = Ii ? Ci : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && kc(e, n, t);
			else if (e.tag === 19) kc(e, n, t);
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
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && fo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Ac(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && fo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Ac(t, !0, n, null, a, r);
				break;
			case "together":
				Ac(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Mc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), eu |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (ea(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(a(153));
		if (t.child !== null) {
			for (e = t.child, n = di(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = di(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Nc(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && ta(e))) : !0;
	}
	function Pc(e, t, n) {
		switch (t.tag) {
			case 3:
				ge(t, t.stateNode.containerInfo), Xi(t, la, e.memoizedState.cache), Wi();
				break;
			case 27:
			case 5:
				ve(t);
				break;
			case 4:
				ge(t, t.stateNode.containerInfo);
				break;
			case 10:
				Xi(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, oo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (ao(t), e = Mc(e, t, n), e === null ? null : e.sibling) : Tc(e, t, n) : (ao(t), t.flags |= 128, null);
				ao(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (ea(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return jc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), j(uo, uo.current), r) break;
				return null;
			case 22: return t.lanes = 0, dc(e, t, n, t.pendingProps);
			case 24: Xi(t, la, e.memoizedState.cache);
		}
		return Mc(e, t, n);
	}
	function Fc(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) oc = !0;
		else {
			if (!Nc(e, n) && !(t.flags & 128)) return oc = !1, Pc(e, t, n);
			oc = !!(e.flags & 131072);
		}
		else oc = !1, Ii && t.flags & 1048576 && Ai(t, Ci, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Oa(t.elementType), t.type = e, typeof e == "function") ui(e) ? (r = Ys(e, r), t.tag = 1, t = bc(null, t, e, r, n)) : (t.tag = 0, t = vc(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === w) {
								t.tag = 11, t = cc(null, t, e, r, n);
								break a;
							} else if (i === te) {
								t.tag = 14, t = lc(null, t, e, r, n);
								break a;
							}
						}
						throw t = ae(e) || e, Error(a(306, t, ""));
					}
				}
				return t;
			case 0: return vc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = Ys(r, t.pendingProps), bc(e, t, r, i, n);
			case 3:
				a: {
					if (ge(t, t.stateNode.containerInfo), e === null) throw Error(a(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					i = o.element, Ha(e, t), Ya(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Xi(t, la, r), r !== o.cache && $i(t, [la], n, !0), Ja(), r = s.element, o.isDehydrated) if (o = {
						element: r,
						isDehydrated: !1,
						cache: s.cache
					}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
						t = xc(e, t, r, n);
						break a;
					} else if (r !== i) {
						i = yi(Error(a(424)), t), Ki(i), t = xc(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (Fi = vf(e.firstChild), Pi = t, Ii = !0, Li = null, Ri = !0, n = za(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (Wi(), r === i) {
							t = Mc(e, t, n);
							break a;
						}
						sc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return _c(e, t), e === null ? (n = Rf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Ii || (n = t.type, e = t.pendingProps, r = Xd(me.current).createElement(n), r[ct] = t, r[lt] = e, Wd(r, n, e), xt(r), t.stateNode = r) : t.memoizedState = Rf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ve(t), e === null && Ii && (r = t.stateNode = Sf(t.type, t.pendingProps, me.current), Pi = t, Ri = !0, i = Fi, cf(t.type) ? (yf = i, Fi = vf(r.firstChild)) : Fi = i), sc(e, t, t.pendingProps.children, n), _c(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && Ii && ((i = r = Fi) && (r = ff(r, t.type, t.pendingProps, Ri), r === null ? i = !1 : (t.stateNode = r, Pi = t, Fi = vf(r.firstChild), Ri = !1, i = !0)), i || Bi(t)), ve(t), i = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, $d(i, o) ? r = null : s !== null && $d(i, s) && (t.flags |= 32), t.memoizedState !== null && (i = To(e, t, Oo, null, null, n), op._currentValue = i), _c(e, t), sc(e, t, r, n), t.child;
			case 6: return e === null && Ii && ((e = n = Fi) && (n = pf(n, t.pendingProps, Ri), n === null ? e = !1 : (t.stateNode = n, Pi = t, Fi = null, e = !0)), e || Bi(t)), null;
			case 13: return Tc(e, t, n);
			case 4: return ge(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ra(t, null, r, n) : sc(e, t, r, n), t.child;
			case 11: return cc(e, t, t.type, t.pendingProps, n);
			case 7: return sc(e, t, t.pendingProps, n), t.child;
			case 8: return sc(e, t, t.pendingProps.children, n), t.child;
			case 12: return sc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Xi(t, t.type, r.value), sc(e, t, r.children, n), t.child;
			case 9: return i = t.type._context, r = t.pendingProps.children, na(t), i = ra(i), r = r(i), t.flags |= 1, sc(e, t, r, n), t.child;
			case 14: return lc(e, t, t.type, t.pendingProps, n);
			case 15: return uc(e, t, t.type, t.pendingProps, n);
			case 19: return jc(e, t, n);
			case 31: return gc(e, t, n);
			case 22: return dc(e, t, n, t.pendingProps);
			case 24: return na(t), r = ra(la), e === null ? (i = ya(), i === null && (i = Gl, o = ua(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= n), i = o), t.memoizedState = {
				parent: r,
				cache: i
			}, Va(t), Xi(t, la, i)) : ((e.lanes & n) !== 0 && (Ha(e, t), Ya(t, null, null, n), Ja()), i = e.memoizedState, o = t.memoizedState, i.parent === r ? (r = o.cache, Xi(t, la, r), r !== i.cache && $i(t, [la], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Xi(t, la, r))), sc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(a(156, t.tag));
	}
	function Ic(e) {
		e.flags |= 4;
	}
	function Lc(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (Mu()) e.flags |= 8192;
			else throw ka = Ta, Ca;
		} else e.flags &= -16777217;
	}
	function Rc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Qf(t)) if (Mu()) e.flags |= 8192;
		else throw ka = Ta, Ca;
	}
	function zc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Xe(), e.lanes |= t, iu |= t);
	}
	function Bc(e, t) {
		if (!Ii) switch (e.tailMode) {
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
	function Vc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Hc(e, t, n) {
		var r = t.pendingProps;
		switch (Mi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Vc(t), null;
			case 1: return Vc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Zi(la), _e(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ui(t) ? Ic(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Gi())), Vc(t), null;
			case 26:
				var i = t.type, o = t.memoizedState;
				return e === null ? (Ic(t), o === null ? (Vc(t), Lc(t, i, null, r, n)) : (Vc(t), Rc(t, o))) : o ? o === e.memoizedState ? (Vc(t), t.flags &= -16777217) : (Ic(t), Vc(t), Rc(t, o)) : (e = e.memoizedProps, e !== r && Ic(t), Vc(t), Lc(t, i, e, r, n)), null;
			case 27:
				if (M(t), n = me.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ic(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(a(166));
						return Vc(t), null;
					}
					e = fe.current, Ui(t) ? Vi(t, e) : (e = Sf(i, r, n), t.stateNode = e, Ic(t));
				}
				return Vc(t), null;
			case 5:
				if (M(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ic(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(a(166));
						return Vc(t), null;
					}
					if (o = fe.current, Ui(t)) Vi(t, o);
					else {
						var s = Xd(me.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(i, { is: r.is }) : s.createElement(i);
							}
						}
						o[ct] = t, o[lt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Wd(o, i, r), i) {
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
						r && Ic(t);
					}
				}
				return Vc(t), Lc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Ic(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(a(166));
					if (e = me.current, Ui(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, i = Pi, i !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[ct] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Vd(e.nodeValue, n)), e || Bi(t, !0);
					} else e = Xd(e).createTextNode(r), e[ct] = t, t.stateNode = e;
				}
				return Vc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ui(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(a(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(557));
							e[ct] = t;
						} else Wi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Vc(t), e = !1;
					} else n = Gi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (lo(t), t) : (lo(t), null);
					if (t.flags & 128) throw Error(a(558));
				}
				return Vc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = Ui(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(a(318));
							if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(a(317));
							i[ct] = t;
						} else Wi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Vc(t), i = !1;
					} else i = Gi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (lo(t), t) : (lo(t), null);
				}
				return lo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), zc(t, t.updateQueue), Vc(t), null);
			case 4: return _e(), e === null && jd(t.stateNode.containerInfo), Vc(t), null;
			case 10: return Zi(t.type), Vc(t), null;
			case 19:
				if (de(uo), r = t.memoizedState, r === null) return Vc(t), null;
				if (i = (t.flags & 128) != 0, o = r.rendering, o === null) if (i) Bc(r, !1);
				else {
					if ($l !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (o = fo(e), o !== null) {
							for (t.flags |= 128, Bc(r, !1), e = o.updateQueue, t.updateQueue = e, zc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) fi(n, e), n = n.sibling;
							return j(uo, uo.current & 1 | 2), Ii && ki(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && De() > lu && (t.flags |= 128, i = !0, Bc(r, !1), t.lanes = 4194304);
				}
				else {
					if (!i) if (e = fo(o), e !== null) {
						if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, zc(t, e), Bc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !Ii) return Vc(t), null;
					} else 2 * De() - r.renderingStartTime > lu && n !== 536870912 && (t.flags |= 128, i = !0, Bc(r, !1), t.lanes = 4194304);
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Vc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = De(), e.sibling = null, n = uo.current, j(uo, i ? n & 1 | 2 : n & 1), Ii && ki(t, r.treeForkCount), e);
			case 22:
			case 23: return lo(t), no(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Vc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Vc(t), n = t.updateQueue, n !== null && zc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && de(va), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Zi(la), Vc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(a(156, t.tag));
	}
	function Uc(e, t) {
		switch (Mi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Zi(la), _e(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return M(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (lo(t), t.alternate === null) throw Error(a(340));
					Wi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (lo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(a(340));
					Wi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return de(uo), null;
			case 4: return _e(), null;
			case 10: return Zi(t.type), null;
			case 22:
			case 23: return lo(t), no(), e !== null && de(va), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Zi(la), null;
			case 25: return null;
			default: return null;
		}
	}
	function Wc(e, t) {
		switch (Mi(t), t.tag) {
			case 3:
				Zi(la), _e();
				break;
			case 26:
			case 27:
			case 5:
				M(t);
				break;
			case 4:
				_e();
				break;
			case 31:
				t.memoizedState !== null && lo(t);
				break;
			case 13:
				lo(t);
				break;
			case 19:
				de(uo);
				break;
			case 10:
				Zi(t.type);
				break;
			case 22:
			case 23:
				lo(t), no(), e !== null && de(va);
				break;
			case 24: Zi(la);
		}
	}
	function Gc(e, t) {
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
			$u(t, t.return, e);
		}
	}
	function Kc(e, t, n) {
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
								$u(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			$u(t, t.return, e);
		}
	}
	function qc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Za(t, n);
			} catch (t) {
				$u(e, e.return, t);
			}
		}
	}
	function Jc(e, t, n) {
		n.props = Ys(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			$u(e, t, n);
		}
	}
	function Yc(e, t) {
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
			$u(e, t, n);
		}
	}
	function Xc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) if (typeof r == "function") try {
			r();
		} catch (n) {
			$u(e, t, n);
		} finally {
			e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
		}
		else if (typeof n == "function") try {
			n(null);
		} catch (n) {
			$u(e, t, n);
		}
		else n.current = null;
	}
	function Zc(e) {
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
			$u(e, e.return, t);
		}
	}
	function Qc(e, t, n) {
		try {
			var r = e.stateNode;
			Gd(r, e.type, n, t), r[lt] = t;
		} catch (t) {
			$u(e, e.return, t);
		}
	}
	function $c(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && cf(e.type) || e.tag === 4;
	}
	function el(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || $c(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && cf(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function tl(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = en));
		else if (r !== 4 && (r === 27 && cf(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (tl(e, t, n), e = e.sibling; e !== null;) tl(e, t, n), e = e.sibling;
	}
	function nl(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && cf(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (nl(e, t, n), e = e.sibling; e !== null;) nl(e, t, n), e = e.sibling;
	}
	function rl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Wd(t, r, n), t[ct] = e, t[lt] = n;
		} catch (t) {
			$u(e, e.return, t);
		}
	}
	var il = !1, al = !1, ol = !1, sl = typeof WeakSet == "function" ? WeakSet : Set, cl = null;
	function ll(e, t) {
		if (e = e.containerInfo, Jd = hp, e = Or(e), kr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var i = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || i !== 0 && f.nodeType !== 3 || (c = s + i), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === i && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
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
		for (Yd = {
			focusedElem: e,
			selectionRange: n
		}, hp = !1, cl = t; cl !== null;) if (t = cl, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, cl = e;
		else for (; cl !== null;) {
			switch (t = cl, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, i = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Ys(n.type, i);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							$u(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) df(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								df(e);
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
				default: if (e & 1024) throw Error(a(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, cl = e;
				break;
			}
			cl = t.return;
		}
	}
	function ul(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Tl(e, n), r & 4 && Gc(5, n);
				break;
			case 1:
				if (Tl(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					$u(n, n.return, e);
				}
				else {
					var i = Ys(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						$u(n, n.return, e);
					}
				}
				r & 64 && qc(n), r & 512 && Yc(n, n.return);
				break;
			case 3:
				if (Tl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Za(e, t);
					} catch (e) {
						$u(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && rl(n);
			case 26:
			case 5:
				Tl(e, n), t === null && r & 4 && Zc(n), r & 512 && Yc(n, n.return);
				break;
			case 12:
				Tl(e, n);
				break;
			case 31:
				Tl(e, n), r & 4 && gl(e, n);
				break;
			case 13:
				Tl(e, n), r & 4 && _l(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = rd.bind(null, n), _f(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || il, !r) {
					t = t !== null && t.memoizedState !== null || al, i = il;
					var a = al;
					il = r, (al = t) && !a ? Dl(e, n, (n.subtreeFlags & 8772) != 0) : Tl(e, n), il = i, al = a;
				}
				break;
			case 30: break;
			default: Tl(e, n);
		}
	}
	function dl(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, dl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && gt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var fl = null, pl = !1;
	function ml(e, t, n) {
		for (n = n.child; n !== null;) hl(e, t, n), n = n.sibling;
	}
	function hl(e, t, n) {
		if (Le && typeof Le.onCommitFiberUnmount == "function") try {
			Le.onCommitFiberUnmount(Ie, n);
		} catch {}
		switch (n.tag) {
			case 26:
				al || Xc(n, t), ml(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				al || Xc(n, t);
				var r = fl, i = pl;
				cf(n.type) && (fl = n.stateNode, pl = !1), ml(e, t, n), Cf(n.stateNode), fl = r, pl = i;
				break;
			case 5: al || Xc(n, t);
			case 6:
				if (r = fl, i = pl, fl = null, ml(e, t, n), fl = r, pl = i, fl !== null) if (pl) try {
					(fl.nodeType === 9 ? fl.body : fl.nodeName === "HTML" ? fl.ownerDocument.body : fl).removeChild(n.stateNode);
				} catch (e) {
					$u(n, t, e);
				}
				else try {
					fl.removeChild(n.stateNode);
				} catch (e) {
					$u(n, t, e);
				}
				break;
			case 18:
				fl !== null && (pl ? (e = fl, lf(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Vp(e)) : lf(fl, n.stateNode));
				break;
			case 4:
				r = fl, i = pl, fl = n.stateNode.containerInfo, pl = !0, ml(e, t, n), fl = r, pl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Kc(2, n, t), al || Kc(4, n, t), ml(e, t, n);
				break;
			case 1:
				al || (Xc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Jc(n, t, r)), ml(e, t, n);
				break;
			case 21:
				ml(e, t, n);
				break;
			case 22:
				al = (r = al) || n.memoizedState !== null, ml(e, t, n), al = r;
				break;
			default: ml(e, t, n);
		}
	}
	function gl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Vp(e);
			} catch (e) {
				$u(t, t.return, e);
			}
		}
	}
	function _l(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Vp(e);
		} catch (e) {
			$u(t, t.return, e);
		}
	}
	function vl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new sl()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new sl()), t;
			default: throw Error(a(435, e.tag));
		}
	}
	function yl(e, t) {
		var n = vl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = id.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function bl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (cf(c.type)) {
							fl = c.stateNode, pl = !1;
							break a;
						}
						break;
					case 5:
						fl = c.stateNode, pl = !1;
						break a;
					case 3:
					case 4:
						fl = c.stateNode.containerInfo, pl = !0;
						break a;
				}
				c = c.return;
			}
			if (fl === null) throw Error(a(160));
			hl(o, s, i), fl = null, pl = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Sl(t, e), t = t.sibling;
	}
	var xl = null;
	function Sl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				bl(t, e), Cl(e), r & 4 && (Kc(3, e, e.return), Gc(3, e), Kc(5, e, e.return));
				break;
			case 1:
				bl(t, e), Cl(e), r & 512 && (al || n === null || Xc(n, n.return)), r & 64 && il && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var i = xl;
				if (bl(t, e), Cl(e), r & 512 && (al || n === null || Xc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, i = i.ownerDocument || i;
							b: switch (r) {
								case "title":
									o = i.getElementsByTagName("title")[0], (!o || o[ht] || o[ct] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = i.createElement(r), i.head.insertBefore(o, i.querySelector("head > title"))), Wd(o, r, n), o[ct] = e, xt(o), r = o;
									break a;
								case "link":
									var s = Yf("link", "href", i).get(r + (n.href || ""));
									if (s) {
										for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = i.createElement(r), Wd(o, r, n), i.head.appendChild(o);
									break;
								case "meta":
									if (s = Yf("meta", "content", i).get(r + (n.content || ""))) {
										for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = i.createElement(r), Wd(o, r, n), i.head.appendChild(o);
									break;
								default: throw Error(a(468, r));
							}
							o[ct] = e, xt(o), r = o;
						}
						e.stateNode = r;
					} else Xf(i, e.type, e.stateNode);
					else e.stateNode = Wf(i, r, e.memoizedProps);
					else o === r ? r === null && e.stateNode !== null && Qc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Xf(i, e.type, e.stateNode) : Wf(i, r, e.memoizedProps));
				}
				break;
			case 27:
				bl(t, e), Cl(e), r & 512 && (al || n === null || Xc(n, n.return)), n !== null && r & 4 && Qc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (bl(t, e), Cl(e), r & 512 && (al || n === null || Xc(n, n.return)), e.flags & 32) {
					i = e.stateNode;
					try {
						Kt(i, "");
					} catch (t) {
						$u(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (i = e.memoizedProps, Qc(e, i, n === null ? i : n.memoizedProps)), r & 1024 && (ol = !0);
				break;
			case 6:
				if (bl(t, e), Cl(e), r & 4) {
					if (e.stateNode === null) throw Error(a(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						$u(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Jf = null, i = xl, xl = W(t.containerInfo), bl(t, e), xl = i, Cl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Vp(t.containerInfo);
				} catch (t) {
					$u(e, e.return, t);
				}
				ol && (ol = !1, wl(e));
				break;
			case 4:
				r = xl, xl = W(e.stateNode.containerInfo), bl(t, e), Cl(e), xl = r;
				break;
			case 12:
				bl(t, e), Cl(e);
				break;
			case 31:
				bl(t, e), Cl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, yl(e, r)));
				break;
			case 13:
				bl(t, e), Cl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (su = De()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, yl(e, r)));
				break;
			case 22:
				i = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = il, d = al;
				if (il = u || i, al = d || l, bl(t, e), al = d, il = u, Cl(e), r & 8192) a: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (n === null || l || il || al || El(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, i) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								$u(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = i ? "" : l.memoizedProps;
							} catch (e) {
								$u(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								i ? uf(m, !0) : uf(l.stateNode, !1);
							} catch (e) {
								$u(l, l.return, e);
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
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, yl(e, n))));
				break;
			case 19:
				bl(t, e), Cl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, yl(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: bl(t, e), Cl(e);
		}
	}
	function Cl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if ($c(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(a(160));
				switch (n.tag) {
					case 27:
						var i = n.stateNode;
						nl(e, el(e), i);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (Kt(o, ""), n.flags &= -33), nl(e, el(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						tl(e, el(e), s);
						break;
					default: throw Error(a(161));
				}
			} catch (t) {
				$u(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function wl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			wl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function Tl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) ul(e, t.alternate, t), t = t.sibling;
	}
	function El(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Kc(4, t, t.return), El(t);
					break;
				case 1:
					Xc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Jc(t, t.return, n), El(t);
					break;
				case 27: Cf(t.stateNode);
				case 26:
				case 5:
					Xc(t, t.return), El(t);
					break;
				case 22:
					t.memoizedState === null && El(t);
					break;
				case 30:
					El(t);
					break;
				default: El(t);
			}
			e = e.sibling;
		}
	}
	function Dl(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Dl(i, a, n), Gc(4, a);
					break;
				case 1:
					if (Dl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						$u(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Xa(c[i], s);
						} catch (e) {
							$u(r, r.return, e);
						}
					}
					n && o & 64 && qc(a), Yc(a, a.return);
					break;
				case 27: rl(a);
				case 26:
				case 5:
					Dl(i, a, n), n && r === null && o & 4 && Zc(a), Yc(a, a.return);
					break;
				case 12:
					Dl(i, a, n);
					break;
				case 31:
					Dl(i, a, n), n && o & 4 && gl(i, a);
					break;
				case 13:
					Dl(i, a, n), n && o & 4 && _l(i, a);
					break;
				case 22:
					a.memoizedState === null && Dl(i, a, n), Yc(a, a.return);
					break;
				case 30: break;
				default: Dl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Ol(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && da(n));
	}
	function kl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && da(e));
	}
	function Al(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) jl(e, t, n, r), t = t.sibling;
	}
	function jl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Al(e, t, n, r), i & 2048 && Gc(9, t);
				break;
			case 1:
				Al(e, t, n, r);
				break;
			case 3:
				Al(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && da(e)));
				break;
			case 12:
				if (i & 2048) {
					Al(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						$u(t, t.return, e);
					}
				} else Al(e, t, n, r);
				break;
			case 31:
				Al(e, t, n, r);
				break;
			case 13:
				Al(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? Al(e, t, n, r) : (a._visibility |= 2, Ml(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? Al(e, t, n, r) : Nl(e, t), i & 2048 && Ol(o, t);
				break;
			case 24:
				Al(e, t, n, r), i & 2048 && kl(t.alternate, t);
				break;
			default: Al(e, t, n, r);
		}
	}
	function Ml(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Ml(a, o, s, c, i), Gc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Ml(a, o, s, c, i)) : u._visibility & 2 ? Ml(a, o, s, c, i) : Nl(a, o), i && l & 2048 && Ol(o.alternate, o);
					break;
				case 24:
					Ml(a, o, s, c, i), i && l & 2048 && kl(o.alternate, o);
					break;
				default: Ml(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Nl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Nl(n, r), i & 2048 && Ol(r.alternate, r);
					break;
				case 24:
					Nl(n, r), i & 2048 && kl(r.alternate, r);
					break;
				default: Nl(n, r);
			}
			t = t.sibling;
		}
	}
	var Pl = 8192;
	function Fl(e, t, n) {
		if (e.subtreeFlags & Pl) for (e = e.child; e !== null;) Il(e, t, n), e = e.sibling;
	}
	function Il(e, t, n) {
		switch (e.tag) {
			case 26:
				Fl(e, t, n), e.flags & Pl && e.memoizedState !== null && $f(n, xl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Fl(e, t, n);
				break;
			case 3:
			case 4:
				var r = xl;
				xl = W(e.stateNode.containerInfo), Fl(e, t, n), xl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Pl, Pl = 16777216, Fl(e, t, n), Pl = r) : Fl(e, t, n));
				break;
			default: Fl(e, t, n);
		}
	}
	function Ll(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Rl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cl = r, Vl(r, e);
			}
			Ll(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) zl(e), e = e.sibling;
	}
	function zl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Rl(e), e.flags & 2048 && Kc(9, e, e.return);
				break;
			case 3:
				Rl(e);
				break;
			case 12:
				Rl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Bl(e)) : Rl(e);
				break;
			default: Rl(e);
		}
	}
	function Bl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cl = r, Vl(r, e);
			}
			Ll(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Kc(8, t, t.return), Bl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Bl(t));
					break;
				default: Bl(t);
			}
			e = e.sibling;
		}
	}
	function Vl(e, t) {
		for (; cl !== null;) {
			var n = cl;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Kc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: da(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, cl = r;
			else a: for (n = e; cl !== null;) {
				r = cl;
				var i = r.sibling, a = r.return;
				if (dl(r), r === n) {
					cl = null;
					break a;
				}
				if (i !== null) {
					i.return = a, cl = i;
					break a;
				}
				cl = a;
			}
		}
	}
	var Hl = {
		getCacheForType: function(e) {
			var t = ra(la), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return ra(la).controller.signal;
		}
	}, Ul = typeof WeakMap == "function" ? WeakMap : Map, Wl = 0, Gl = null, V = null, Kl = 0, ql = 0, Jl = null, Yl = !1, Xl = !1, Zl = !1, Ql = 0, $l = 0, eu = 0, tu = 0, nu = 0, ru = 0, iu = 0, H = null, au = null, ou = !1, su = 0, cu = 0, lu = Infinity, uu = null, du = null, fu = 0, pu = null, mu = null, hu = 0, gu = 0, _u = null, vu = null, yu = 0, bu = null;
	function xu() {
		return Wl & 2 && Kl !== 0 ? Kl & -Kl : k.T === null ? at() : bd();
	}
	function Su() {
		if (ru === 0) if (!(Kl & 536870912) || Ii) {
			var e = We;
			We <<= 1, !(We & 3932160) && (We = 262144), ru = e;
		} else ru = 536870912;
		return e = ro.current, e !== null && (e.flags |= 32), ru;
	}
	function Cu(e, t, n) {
		(e === Gl && (ql === 2 || ql === 9) || e.cancelPendingCommit !== null) && (Au(e, 0), Du(e, Kl, ru, !1)), Qe(e, n), (!(Wl & 2) || e !== Gl) && (e === Gl && (!(Wl & 2) && (tu |= n), $l === 4 && Du(e, Kl, ru, !1)), fd(e));
	}
	function wu(e, t, n) {
		if (Wl & 6) throw Error(a(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || Je(e, t), i = r ? Ru(e, t) : Iu(e, t, !0), o = r;
		do {
			if (i === 0) {
				Xl && !r && Du(e, t, 0, !1);
				break;
			} else {
				if (n = e.current.alternate, o && !Eu(n)) {
					i = Iu(e, t, !1), o = !1;
					continue;
				}
				if (i === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							i = H;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Au(c, s).flags |= 256), s = Iu(c, s, !1), s !== 2) {
								if (Zl && !l) {
									c.errorRecoveryDisabledLanes |= o, tu |= o, i = 4;
									break a;
								}
								o = au, au = i, o !== null && (au === null ? au = o : au.push.apply(au, o));
							}
							i = s;
						}
						if (o = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					Au(e, 0), Du(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = i, o) {
						case 0:
						case 1: throw Error(a(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							Du(r, t, ru, !Yl);
							break a;
						case 2:
							au = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(a(329));
					}
					if ((t & 62914560) === t && (i = su + 300 - De(), 10 < i)) {
						if (Du(r, t, ru, !Yl), qe(r, 0, !0) !== 0) break a;
						hu = t, r.timeoutHandle = nf(Tu.bind(null, r, n, au, uu, ou, t, ru, tu, iu, Yl, o, "Throttled", -0, 0), i);
						break a;
					}
					Tu(r, n, au, uu, ou, t, ru, tu, iu, Yl, o, null, -0, 0);
				}
			}
			break;
		} while (1);
		fd(e);
	}
	function Tu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: en
			}, Il(t, a, d);
			var m = (a & 62914560) === a ? su - De() : (a & 4194048) === a ? cu - De() : 0;
			if (m = tp(d, m), m !== null) {
				hu = a, e.cancelPendingCommit = m(Gu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), Du(e, a, o, !l);
				return;
			}
		}
		Gu(e, t, a, n, r, i, o, s, c);
	}
	function Eu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Cr(a(), i)) return !1;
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
	function Du(e, t, n, r) {
		t &= ~nu, t &= ~tu, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - ze(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && et(e, n, t);
	}
	function Ou() {
		return Wl & 6 ? !0 : (pd(0, !1), !1);
	}
	function ku() {
		if (V !== null) {
			if (ql === 0) var e = V.return;
			else e = V, Yi = Ji = null, jo(e), Ma = null, Na = 0, e = V;
			for (; e !== null;) Wc(e.alternate, e), e = e.return;
			V = null;
		}
	}
	function Au(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, rf(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), hu = 0, ku(), Gl = e, V = n = di(e.current, null), Kl = t, ql = 0, Jl = null, Yl = !1, Xl = Je(e, t), Zl = !1, iu = ru = nu = tu = eu = $l = 0, au = H = null, ou = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - ze(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Ql = t, ti(), n;
	}
	function ju(e, t) {
		B = null, k.H = Vs, t === Sa || t === wa ? (t = Aa(), ql = 3) : t === Ca ? (t = Aa(), ql = 4) : ql = t === ac ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Jl = t, V === null && ($l = 1, $s(e, yi(t, e.current)));
	}
	function Mu() {
		var e = ro.current;
		return e === null ? !0 : (Kl & 4194048) === Kl ? io === null : (Kl & 62914560) === Kl || Kl & 536870912 ? e === io : !1;
	}
	function Nu() {
		var e = k.H;
		return k.H = Vs, e === null ? Vs : e;
	}
	function Pu() {
		var e = k.A;
		return k.A = Hl, e;
	}
	function Fu() {
		$l = 4, Yl || (Kl & 4194048) !== Kl && ro.current !== null || (Xl = !0), !(eu & 134217727) && !(tu & 134217727) || Gl === null || Du(Gl, Kl, ru, !1);
	}
	function Iu(e, t, n) {
		var r = Wl;
		Wl |= 2;
		var i = Nu(), a = Pu();
		(Gl !== e || Kl !== t) && (uu = null, Au(e, t)), t = !1;
		var o = $l;
		a: do
			try {
				if (ql !== 0 && V !== null) {
					var s = V, c = Jl;
					switch (ql) {
						case 8:
							ku(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							ro.current === null && (t = !0);
							var l = ql;
							if (ql = 0, Jl = null, Hu(e, s, c, l), n && Xl) {
								o = 0;
								break a;
							}
							break;
						default: l = ql, ql = 0, Jl = null, Hu(e, s, c, l);
					}
				}
				Lu(), o = $l;
				break;
			} catch (t) {
				ju(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Yi = Ji = null, Wl = r, k.H = i, k.A = a, V === null && (Gl = null, Kl = 0, ti()), o;
	}
	function Lu() {
		for (; V !== null;) Bu(V);
	}
	function Ru(e, t) {
		var n = Wl;
		Wl |= 2;
		var r = Nu(), i = Pu();
		Gl !== e || Kl !== t ? (uu = null, lu = De() + 500, Au(e, t)) : Xl = Je(e, t);
		a: do
			try {
				if (ql !== 0 && V !== null) {
					t = V;
					var o = Jl;
					b: switch (ql) {
						case 1:
							ql = 0, Jl = null, Hu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Ea(o)) {
								ql = 0, Jl = null, Vu(t);
								break;
							}
							t = function() {
								ql !== 2 && ql !== 9 || Gl !== e || (ql = 7), fd(e);
							}, o.then(t, t);
							break a;
						case 3:
							ql = 7;
							break a;
						case 4:
							ql = 5;
							break a;
						case 7:
							Ea(o) ? (ql = 0, Jl = null, Vu(t)) : (ql = 0, Jl = null, Hu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (V.tag) {
								case 26: s = V.memoizedState;
								case 5:
								case 27:
									var c = V;
									if (s ? Qf(s) : c.stateNode.complete) {
										ql = 0, Jl = null;
										var l = c.sibling;
										if (l !== null) V = l;
										else {
											var u = c.return;
											u === null ? V = null : (V = u, Uu(u));
										}
										break b;
									}
							}
							ql = 0, Jl = null, Hu(e, t, o, 5);
							break;
						case 6:
							ql = 0, Jl = null, Hu(e, t, o, 6);
							break;
						case 8:
							ku(), $l = 6;
							break a;
						default: throw Error(a(462));
					}
				}
				zu();
				break;
			} catch (t) {
				ju(e, t);
			}
		while (1);
		return Yi = Ji = null, k.H = r, k.A = i, Wl = n, V === null ? (Gl = null, Kl = 0, ti(), $l) : 0;
	}
	function zu() {
		for (; V !== null && !Te();) Bu(V);
	}
	function Bu(e) {
		var t = Fc(e.alternate, e, Ql);
		e.memoizedProps = e.pendingProps, t === null ? Uu(e) : V = t;
	}
	function Vu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = yc(n, t, t.pendingProps, t.type, void 0, Kl);
				break;
			case 11:
				t = yc(n, t, t.pendingProps, t.type.render, t.ref, Kl);
				break;
			case 5: jo(t);
			default: Wc(n, t), t = V = fi(t, Ql), t = Fc(n, t, Ql);
		}
		e.memoizedProps = e.pendingProps, t === null ? Uu(e) : V = t;
	}
	function Hu(e, t, n, r) {
		Yi = Ji = null, jo(t), Ma = null, Na = 0;
		var i = t.return;
		try {
			if (ic(e, i, t, n, Kl)) {
				$l = 1, $s(e, yi(n, e.current)), V = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw V = i, t;
			$l = 1, $s(e, yi(n, e.current)), V = null;
			return;
		}
		t.flags & 32768 ? (Ii || r === 1 ? e = !0 : Xl || Kl & 536870912 ? e = !1 : (Yl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = ro.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Wu(t, e)) : Uu(t);
	}
	function Uu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Wu(t, Yl);
				return;
			}
			e = t.return;
			var n = Hc(t.alternate, t, Ql);
			if (n !== null) {
				V = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				V = t;
				return;
			}
			V = t = e;
		} while (t !== null);
		$l === 0 && ($l = 5);
	}
	function Wu(e, t) {
		do {
			var n = Uc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, V = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				V = e;
				return;
			}
			V = e = n;
		} while (e !== null);
		$l = 6, V = null;
	}
	function Gu(e, t, n, r, i, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Xu();
		while (fu !== 0);
		if (Wl & 6) throw Error(a(327));
		if (t !== null) {
			if (t === e.current) throw Error(a(177));
			if (o = t.lanes | t.childLanes, o |= ei, $e(e, n, o, s, c, l), e === Gl && (V = Gl = null, Kl = 0), mu = t, pu = e, hu = n, gu = o, _u = i, vu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, ad(je, function() {
				return Zu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = k.T, k.T = null, i = A.p, A.p = 2, s = Wl, Wl |= 4;
				try {
					ll(e, t, n);
				} finally {
					Wl = s, A.p = i, k.T = r;
				}
			}
			fu = 1, Ku(), qu(), Ju();
		}
	}
	function Ku() {
		if (fu === 1) {
			fu = 0;
			var e = pu, t = mu, n = (t.flags & 13878) != 0;
			if (t.subtreeFlags & 13878 || n) {
				n = k.T, k.T = null;
				var r = A.p;
				A.p = 2;
				var i = Wl;
				Wl |= 4;
				try {
					Sl(t, e);
					var a = Yd, o = Or(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && Dr(s.ownerDocument.documentElement, s)) {
						if (c !== null && kr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Er(s, h), v = Er(s, g);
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
					hp = !!Jd, Yd = Jd = null;
				} finally {
					Wl = i, A.p = r, k.T = n;
				}
			}
			e.current = t, fu = 2;
		}
	}
	function qu() {
		if (fu === 2) {
			fu = 0;
			var e = pu, t = mu, n = (t.flags & 8772) != 0;
			if (t.subtreeFlags & 8772 || n) {
				n = k.T, k.T = null;
				var r = A.p;
				A.p = 2;
				var i = Wl;
				Wl |= 4;
				try {
					ul(e, t.alternate, t);
				} finally {
					Wl = i, A.p = r, k.T = n;
				}
			}
			fu = 3;
		}
	}
	function Ju() {
		if (fu === 4 || fu === 3) {
			fu = 0, Ee();
			var e = pu, t = mu, n = hu, r = vu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? fu = 5 : (fu = 0, mu = pu = null, Yu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (du = null), it(n), t = t.stateNode, Le && typeof Le.onCommitFiberRoot == "function") try {
				Le.onCommitFiberRoot(Ie, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = k.T, i = A.p, A.p = 2, k.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					k.T = t, A.p = i;
				}
			}
			hu & 3 && Xu(), fd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === bu ? yu++ : (yu = 0, bu = e) : yu = 0, pd(0, !1);
		}
	}
	function Yu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, da(t)));
	}
	function Xu() {
		return Ku(), qu(), Ju(), Zu();
	}
	function Zu() {
		if (fu !== 5) return !1;
		var e = pu, t = gu;
		gu = 0;
		var n = it(hu), r = k.T, i = A.p;
		try {
			A.p = 32 > n ? 32 : n, k.T = null, n = _u, _u = null;
			var o = pu, s = hu;
			if (fu = 0, mu = pu = null, hu = 0, Wl & 6) throw Error(a(331));
			var c = Wl;
			if (Wl |= 4, zl(o.current), jl(o, o.current, s, n), Wl = c, pd(0, !1), Le && typeof Le.onPostCommitFiberRoot == "function") try {
				Le.onPostCommitFiberRoot(Ie, o);
			} catch {}
			return !0;
		} finally {
			A.p = i, k.T = r, Yu(e, t);
		}
	}
	function Qu(e, t, n) {
		t = yi(n, t), t = tc(e.stateNode, t, 2), e = Wa(e, t, 2), e !== null && (Qe(e, 2), fd(e));
	}
	function $u(e, t, n) {
		if (e.tag === 3) Qu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Qu(t, e, n);
				break;
			} else if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (du === null || !du.has(r))) {
					e = yi(n, e), n = nc(2), r = Wa(t, n, 2), r !== null && (rc(n, r, t, e), Qe(r, 2), fd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function ed(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Ul();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Zl = !0, i.add(n), e = td.bind(null, e, t, n), t.then(e, e));
	}
	function td(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Gl === e && (Kl & n) === n && ($l === 4 || $l === 3 && (Kl & 62914560) === Kl && 300 > De() - su ? !(Wl & 2) && Au(e, 0) : nu |= n, iu === Kl && (iu = 0)), fd(e);
	}
	function nd(e, t) {
		t === 0 && (t = Xe()), e = ii(e, t), e !== null && (Qe(e, t), fd(e));
	}
	function rd(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), nd(e, n);
	}
	function id(e, t) {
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
			default: throw Error(a(314));
		}
		r !== null && r.delete(t), nd(e, n);
	}
	function ad(e, t) {
		return F(e, t);
	}
	var od = null, sd = null, cd = !1, ld = !1, ud = !1, dd = 0;
	function fd(e) {
		e !== sd && e.next === null && (sd === null ? od = sd = e : sd = sd.next = e), ld = !0, cd || (cd = !0, yd());
	}
	function pd(e, t) {
		if (!ud && ld) {
			ud = !0;
			do
				for (var n = !1, r = od; r !== null;) {
					if (!t) if (e !== 0) {
						var i = r.pendingLanes;
						if (i === 0) var a = 0;
						else {
							var o = r.suspendedLanes, s = r.pingedLanes;
							a = (1 << 31 - ze(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
						}
						a !== 0 && (n = !0, vd(r, a));
					} else a = Kl, a = qe(r, r === Gl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Je(r, a) || (n = !0, vd(r, a));
					r = r.next;
				}
			while (n);
			ud = !1;
		}
	}
	function md() {
		hd();
	}
	function hd() {
		ld = cd = !1;
		var e = 0;
		dd !== 0 && tf() && (e = dd);
		for (var t = De(), n = null, r = od; r !== null;) {
			var i = r.next, a = gd(r, t);
			a === 0 ? (r.next = null, n === null ? od = i : n.next = i, i === null && (sd = n)) : (n = r, (e !== 0 || a & 3) && (ld = !0)), r = i;
		}
		fu !== 0 && fu !== 5 || pd(e, !1), dd !== 0 && (dd = 0);
	}
	function gd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ze(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Ye(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Gl, n = Kl, n = qe(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (ql === 2 || ql === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && I(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Je(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && I(r), it(n)) {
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
			return r = _d.bind(null, e), n = F(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && I(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function _d(e, t) {
		if (fu !== 0 && fu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Xu() && e.callbackNode !== n) return null;
		var r = Kl;
		return r = qe(e, e === Gl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (wu(e, r, t), gd(e, De()), e.callbackNode != null && e.callbackNode === n ? _d.bind(null, e) : null);
	}
	function vd(e, t) {
		if (Xu()) return null;
		wu(e, t, !0);
	}
	function yd() {
		of(function() {
			Wl & 6 ? F(ke, md) : hd();
		});
	}
	function bd() {
		if (dd === 0) {
			var e = z;
			e === 0 && (e = Ue, Ue <<= 1, !(Ue & 261888) && (Ue = 256)), dd = e;
		}
		return dd;
	}
	function xd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : $t("" + e);
	}
	function Sd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function Cd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = xd((i[lt] || null).action), o = r.submitter;
			o && (t = (t = o[lt] || null) ? xd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Sn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (dd !== 0) {
								var e = o ? Sd(i, o) : new FormData(i);
								Ds(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? Sd(i, o) : new FormData(i), Ds(n, {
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
	for (var wd = 0; wd < Yr.length; wd++) {
		var Td = Yr[wd];
		Xr(Td.toLowerCase(), "on" + (Td[0].toUpperCase() + Td.slice(1)));
	}
	Xr(Vr, "onAnimationEnd"), Xr(Hr, "onAnimationIteration"), Xr(Ur, "onAnimationStart"), Xr("dblclick", "onDoubleClick"), Xr("focusin", "onFocus"), Xr("focusout", "onBlur"), Xr(Wr, "onTransitionRun"), Xr(Gr, "onTransitionStart"), Xr(Kr, "onTransitionCancel"), Xr(qr, "onTransitionEnd"), Tt("onMouseEnter", ["mouseout", "mouseover"]), Tt("onMouseLeave", ["mouseout", "mouseover"]), Tt("onPointerEnter", ["pointerout", "pointerover"]), Tt("onPointerLeave", ["pointerout", "pointerover"]), wt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), wt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), wt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), wt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), wt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), wt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Ed = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Dd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ed));
	function Od(e, t) {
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
						Zr(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Zr(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function U(e, t) {
		var n = t[dt];
		n === void 0 && (n = t[dt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Md(t, e, 2, !1), n.add(r));
	}
	function kd(e, t, n) {
		var r = 0;
		t && (r |= 4), Md(n, e, r, t);
	}
	var Ad = "_reactListening" + Math.random().toString(36).slice(2);
	function jd(e) {
		if (!e[Ad]) {
			e[Ad] = !0, St.forEach(function(t) {
				t !== "selectionchange" && (Dd.has(t) || kd(t, !1, e), kd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Ad] || (t[Ad] = !0, kd("selectionchange", !1, t));
		}
	}
	function Md(e, t, n, r) {
		switch (Sp(t)) {
			case 2:
				var i = gp;
				break;
			case 8:
				i = _p;
				break;
			default: i = vp;
		}
		n = i.bind(null, t, n, e), i = void 0, !dn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Nd(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var l = o.tag;
					if ((l === 3 || l === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = _t(s), o === null) return;
					if (l = o.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = o;
						continue a;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		cn(function() {
			var r = a, i = nn(n), o = [];
			a: {
				var s = Jr.get(e);
				if (s !== void 0) {
					var l = Sn, u = e;
					switch (e) {
						case "keypress": if (_n(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = Bn;
							break;
						case "focusin":
							u = "focus", l = jn;
							break;
						case "focusout":
							u = "blur", l = jn;
							break;
						case "beforeblur":
						case "afterblur":
							l = jn;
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
							l = kn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = An;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Hn;
							break;
						case Vr:
						case Hr:
						case Ur:
							l = Mn;
							break;
						case qr:
							l = Un;
							break;
						case "scroll":
						case "scrollend":
							l = wn;
							break;
						case "wheel":
							l = Wn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Nn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Vn;
							break;
						case "toggle":
						case "beforetoggle": l = Gn;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = ln(m, p), g != null && d.push(Pd(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (s = new l(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (s = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", s && n !== tn && (u = n.relatedTarget || n.fromElement) && (_t(u) || u[ut])) break a;
					if ((l || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? _t(u) : null, u !== null && (f = c(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = kn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Vn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? s : yt(l), h = u == null ? s : yt(u), s = new d(g, m + "leave", l, n, i), s.target = f, s.relatedTarget = h, g = null, _t(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = Id, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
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
						l !== null && Ld(o, s, l, d, !1), u !== null && f !== null && Ld(o, f, u, d, !0);
					}
				}
				a: {
					if (s = r ? yt(r) : window, l = s.nodeName && s.nodeName.toLowerCase(), l === "select" || l === "input" && s.type === "file") var v = dr;
					else if (ar(s)) if (fr) v = xr;
					else {
						v = yr;
						var y = vr;
					}
					else l = s.nodeName, !l || l.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && Xt(r.elementType) && (v = dr) : v = br;
					if (v &&= v(e, r)) {
						or(o, v, n, i);
						break a;
					}
					y && y(e, s, r), e === "focusout" && r && s.type === "number" && r.memoizedProps.value != null && Ht(s, "number", s.value);
				}
				switch (y = r ? yt(r) : window, e) {
					case "focusin":
						(ar(y) || y.contentEditable === "true") && (jr = y, Mr = r, Nr = null);
						break;
					case "focusout":
						Nr = Mr = jr = null;
						break;
					case "mousedown":
						Pr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Pr = !1, Fr(o, n, i);
						break;
					case "selectionchange": if (Ar) break;
					case "keydown":
					case "keyup": Fr(o, n, i);
				}
				var b;
				if (qn) b: {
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
				else tr ? $n(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (Xn && n.locale !== "ko" && (tr || x !== "onCompositionStart" ? x === "onCompositionEnd" && tr && (b = gn()) : (pn = i, mn = "value" in pn ? pn.value : pn.textContent, tr = !0)), y = Fd(r, x), 0 < y.length && (x = new Pn(x, e, null, n, i), o.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = er(n), b !== null && (x.data = b)))), (b = Yn ? nr(e, n) : rr(e, n)) && (x = Fd(r, "onBeforeInput"), 0 < x.length && (y = new Pn("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: y,
					listeners: x
				}), y.data = b)), Cd(o, e, r, n, i);
			}
			Od(o, t);
		});
	}
	function Pd(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Fd(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = ln(e, n), i != null && r.unshift(Pd(e, i, a)), i = ln(e, t), i != null && r.push(Pd(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Id(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Ld(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = ln(n, a), l != null && o.unshift(Pd(n, l, c))) : i || (l = ln(n, a), l != null && o.push(Pd(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Rd = /\r\n?/g, zd = /\u0000|\uFFFD/g;
	function Bd(e) {
		return (typeof e == "string" ? e : "" + e).replace(Rd, "\n").replace(zd, "");
	}
	function Vd(e, t) {
		return t = Bd(t), Bd(e) === t;
	}
	function Hd(e, t, n, r, i, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Kt(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Kt(e, "" + r);
				break;
			case "className":
				At(e, "class", r);
				break;
			case "tabIndex":
				At(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				At(e, n, r);
				break;
			case "style":
				Yt(e, r, o);
				break;
			case "data": if (t !== "object") {
				At(e, "data", r);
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
				r = $t("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else typeof o == "function" && (n === "formAction" ? (t !== "input" && Hd(e, t, "name", i.name, i, null), Hd(e, t, "formEncType", i.formEncType, i, null), Hd(e, t, "formMethod", i.formMethod, i, null), Hd(e, t, "formTarget", i.formTarget, i, null)) : (Hd(e, t, "encType", i.encType, i, null), Hd(e, t, "method", i.method, i, null), Hd(e, t, "target", i.target, i, null)));
				if (r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = $t("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = en);
				break;
			case "onScroll":
				r != null && U("scroll", e);
				break;
			case "onScrollEnd":
				r != null && U("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(a(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(a(60));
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
				n = $t("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				U("beforetoggle", e), U("toggle", e), kt(e, "popover", r);
				break;
			case "xlinkActuate":
				jt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				jt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				jt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				jt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				jt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				jt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				jt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				jt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				jt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				kt(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Zt.get(n) || n, kt(e, n, r));
		}
	}
	function Ud(e, t, n, r, i, o) {
		switch (n) {
			case "style":
				Yt(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(a(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(a(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? Kt(e, r) : (typeof r == "number" || typeof r == "bigint") && Kt(e, "" + r);
				break;
			case "onScroll":
				r != null && U("scroll", e);
				break;
			case "onScrollEnd":
				r != null && U("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = en);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!Ct.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), o = e[lt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, i), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : kt(e, n, r);
			}
		}
	}
	function Wd(e, t, n) {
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
				U("error", e), U("load", e);
				var r = !1, i = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(a(137, t));
						default: Hd(e, t, o, s, n, null);
					}
				}
				i && Hd(e, t, "srcSet", n.srcSet, n, null), r && Hd(e, t, "src", n.src, n, null);
				return;
			case "input":
				U("invalid", e);
				var c = o = s = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(a(137, t));
							break;
						default: Hd(e, t, r, d, n, null);
					}
				}
				Vt(e, o, c, l, u, s, i, !1);
				return;
			case "select":
				for (i in U("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(i) && (c = n[i], c != null)) switch (i) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Hd(e, t, i, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Ut(e, !!r, n, !0) : Ut(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in U("invalid", e), o = i = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						i = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(a(91));
						break;
					default: Hd(e, t, s, c, n, null);
				}
				Gt(e, r, i, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: Hd(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				U("beforetoggle", e), U("toggle", e), U("cancel", e), U("close", e);
				break;
			case "iframe":
			case "object":
				U("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Ed.length; r++) U(Ed[r], e);
				break;
			case "image":
				U("error", e), U("load", e);
				break;
			case "details":
				U("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": U("error", e), U("load", e);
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
					case "dangerouslySetInnerHTML": throw Error(a(137, t));
					default: Hd(e, t, u, r, n, null);
				}
				return;
			default: if (Xt(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Ud(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Hd(e, t, c, r, n, null));
	}
	function Gd(e, t, n, r) {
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
				var i = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Hd(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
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
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(a(137, t));
							break;
						default: m !== f && Hd(e, t, p, m, r, f);
					}
				}
				Bt(e, s, c, l, u, d, o, i);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Hd(e, t, o, null, r, l);
				}
				for (i in r) if (o = r[i], l = n[i], r.hasOwnProperty(i) && (o != null || l != null)) switch (i) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Hd(e, t, i, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Ut(e, !!n, n ? [] : "", !1) : Ut(e, !!n, t, !0)) : Ut(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: Hd(e, t, c, null, r, i);
				}
				for (s in r) if (i = r[s], o = n[s], r.hasOwnProperty(s) && (i != null || o != null)) switch (s) {
					case "value":
						p = i;
						break;
					case "defaultValue":
						m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(a(91));
						break;
					default: i !== o && Hd(e, t, s, i, r, o);
				}
				Wt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: Hd(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: Hd(e, t, l, p, r, m);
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Hd(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(a(137, t));
						break;
					default: Hd(e, t, u, p, r, m);
				}
				return;
			default: if (Xt(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Ud(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Ud(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Hd(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Hd(e, t, f, p, r, m);
	}
	function Kd(e) {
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
	function qd() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && Kd(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && Kd(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Jd = null, Yd = null;
	function Xd(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Zd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Qd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function $d(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var ef = null;
	function tf() {
		var e = window.event;
		return e && e.type === "popstate" ? e === ef ? !1 : (ef = e, !0) : (ef = null, !1);
	}
	var nf = typeof setTimeout == "function" ? setTimeout : void 0, rf = typeof clearTimeout == "function" ? clearTimeout : void 0, af = typeof Promise == "function" ? Promise : void 0, of = typeof queueMicrotask == "function" ? queueMicrotask : af === void 0 ? nf : function(e) {
		return af.resolve(null).then(e).catch(sf);
	};
	function sf(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function cf(e) {
		return e === "head";
	}
	function lf(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$" || n === "/&") {
				if (r === 0) {
					e.removeChild(i), Vp(t);
					return;
				}
				r--;
			} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
			else if (n === "html") Cf(e.ownerDocument.documentElement);
			else if (n === "head") {
				n = e.ownerDocument.head, Cf(n);
				for (var a = n.firstChild; a;) {
					var o = a.nextSibling, s = a.nodeName;
					a[ht] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
				}
			} else n === "body" && Cf(e.ownerDocument.body);
			n = i;
		} while (n);
		Vp(t);
	}
	function uf(e, t) {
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
	function df(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					df(n), gt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function ff(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) if (t === "input" && e.type === "hidden") {
				var a = i.name == null ? null : "" + i.name;
				if (i.type === "hidden" && e.getAttribute("name") === a) return e;
			} else return e;
			else if (!e[ht]) switch (t) {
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
			if (e = vf(e.nextSibling), e === null) break;
		}
		return null;
	}
	function pf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = vf(e.nextSibling), e === null)) return null;
		return e;
	}
	function mf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = vf(e.nextSibling), e === null)) return null;
		return e;
	}
	function hf(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function gf(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function _f(e, t) {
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
	function vf(e) {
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
	var yf = null;
	function bf(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return vf(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function xf(e) {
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
	function Sf(e, t, n) {
		switch (t = Xd(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(a(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(a(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(a(454));
				return e;
			default: throw Error(a(451));
		}
	}
	function Cf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		gt(e);
	}
	var wf = /* @__PURE__ */ new Map(), Tf = /* @__PURE__ */ new Set();
	function W(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Ef = A.d;
	A.d = {
		f: Df,
		r: Of,
		D: jf,
		C: Mf,
		L: Nf,
		m: Pf,
		X: If,
		S: Ff,
		M: Lf
	};
	function Df() {
		var e = Ef.f(), t = Ou();
		return e || t;
	}
	function Of(e) {
		var t = vt(e);
		t !== null && t.tag === 5 && t.type === "form" ? ks(t) : Ef.r(e);
	}
	var kf = typeof document > "u" ? null : document;
	function Af(e, t, n) {
		var r = kf;
		if (r && typeof t == "string" && t) {
			var i = zt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), Tf.has(i) || (Tf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Wd(t, "link", e), xt(t), r.head.appendChild(t)));
		}
	}
	function jf(e) {
		Ef.D(e), Af("dns-prefetch", e, null);
	}
	function Mf(e, t) {
		Ef.C(e, t), Af("preconnect", e, t);
	}
	function Nf(e, t, n) {
		Ef.L(e, t, n);
		var r = kf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + zt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + zt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + zt(n.imageSizes) + "\"]")) : i += "[href=\"" + zt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = zf(e);
					break;
				case "script": a = Uf(e);
			}
			wf.has(a) || (e = h({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), wf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Bf(a)) || t === "script" && r.querySelector(G(a)) || (t = r.createElement("link"), Wd(t, "link", e), xt(t), r.head.appendChild(t)));
		}
	}
	function Pf(e, t) {
		Ef.m(e, t);
		var n = kf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + zt(r) + "\"][href=\"" + zt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Uf(e);
			}
			if (!wf.has(a) && (e = h({
				rel: "modulepreload",
				href: e
			}, t), wf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(G(a))) return;
				}
				r = n.createElement("link"), Wd(r, "link", e), xt(r), n.head.appendChild(r);
			}
		}
	}
	function Ff(e, t, n) {
		Ef.S(e, t, n);
		var r = kf;
		if (r && e) {
			var i = bt(r).hoistableStyles, a = zf(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Bf(a))) s.loading = 5;
				else {
					e = h({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = wf.get(a)) && Kf(e, n);
					var c = o = r.createElement("link");
					xt(c), Wd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Gf(o, t, r);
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
	function If(e, t) {
		Ef.X(e, t);
		var n = kf;
		if (n && e) {
			var r = bt(n).hoistableScripts, i = Uf(e), a = r.get(i);
			a || (a = n.querySelector(G(i)), a || (e = h({
				src: e,
				async: !0
			}, t), (t = wf.get(i)) && qf(e, t), a = n.createElement("script"), xt(a), Wd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Lf(e, t) {
		Ef.M(e, t);
		var n = kf;
		if (n && e) {
			var r = bt(n).hoistableScripts, i = Uf(e), a = r.get(i);
			a || (a = n.querySelector(G(i)), a || (e = h({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = wf.get(i)) && qf(e, t), a = n.createElement("script"), xt(a), Wd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Rf(e, t, n, r) {
		var i = (i = me.current) ? W(i) : null;
		if (!i) throw Error(a(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = zf(n.href), n = bt(i).hoistableStyles, r = n.get(t), r || (r = {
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
					e = zf(n.href);
					var o = bt(i).hoistableStyles, s = o.get(e);
					if (s || (i = i.ownerDocument || i, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = i.querySelector(Bf(e))) && !o._p && (s.instance = o, s.state.loading = 5), wf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, wf.set(e, n), o || Hf(i, e, n, s.state))), t && r === null) throw Error(a(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(a(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Uf(n), n = bt(i).hoistableScripts, r = n.get(t), r || (r = {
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
			default: throw Error(a(444, e));
		}
	}
	function zf(e) {
		return "href=\"" + zt(e) + "\"";
	}
	function Bf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Vf(e) {
		return h({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Hf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Wd(t, "link", n), xt(t), e.head.appendChild(t));
	}
	function Uf(e) {
		return "[src=\"" + zt(e) + "\"]";
	}
	function G(e) {
		return "script[async]" + e;
	}
	function Wf(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + zt(n.href) + "\"]");
				if (r) return t.instance = r, xt(r), r;
				var i = h({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), xt(r), Wd(r, "style", i), Gf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = zf(n.href);
				var o = e.querySelector(Bf(i));
				if (o) return t.state.loading |= 4, t.instance = o, xt(o), o;
				r = Vf(n), (i = wf.get(i)) && Kf(r, i), o = (e.ownerDocument || e).createElement("link"), xt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Wd(o, "link", r), t.state.loading |= 4, Gf(o, n.precedence, e), t.instance = o;
			case "script": return o = Uf(n.src), (i = e.querySelector(G(o))) ? (t.instance = i, xt(i), i) : (r = n, (i = wf.get(o)) && (r = h({}, n), qf(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), xt(i), Wd(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(a(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Gf(r, n.precedence, e));
		return t.instance;
	}
	function Gf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Kf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function qf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Jf = null;
	function Yf(e, t, n) {
		if (Jf === null) {
			var r = /* @__PURE__ */ new Map(), i = Jf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Jf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[ht] || a[ct] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Xf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Zf(e, t, n) {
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
	function Qf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function $f(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = zf(r.href), a = t.querySelector(Bf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = np.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, xt(a);
					return;
				}
				a = t.ownerDocument || t, r = Vf(r), (i = wf.get(i)) && Kf(r, i), a = a.createElement("link"), xt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Wd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = np.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var ep = 0;
	function tp(e, t) {
		return e.stylesheets && e.count === 0 && ip(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ip(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && ep === 0 && (ep = 62500 * qd());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ip(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > ep ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function np() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) ip(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var rp = null;
	function ip(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, rp = /* @__PURE__ */ new Map(), t.forEach(ap, e), rp = null, np.call(e));
	}
	function ap(e, t) {
		if (!(t.state.loading & 4)) {
			var n = rp.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), rp.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = np.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var op = {
		$$typeof: C,
		Provider: null,
		Consumer: null,
		_currentValue: se,
		_currentValue2: se,
		_threadCount: 0
	};
	function sp(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ze(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ze(0), this.hiddenUpdates = Ze(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function cp(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new sp(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = li(3, null, null, t), e.current = a, a.stateNode = e, t = ua(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Va(a), e;
	}
	function lp(e) {
		return e ? (e = si, e) : si;
	}
	function up(e, t, n, r, i, a) {
		i = lp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ua(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Wa(e, r, t), n !== null && (Cu(n, e, t), Ga(n, e, t));
	}
	function dp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function fp(e, t) {
		dp(e, t), (e = e.alternate) && dp(e, t);
	}
	function pp(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = ii(e, 67108864);
			t !== null && Cu(t, e, 67108864), fp(e, 67108864);
		}
	}
	function mp(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = xu();
			t = rt(t);
			var n = ii(e, t);
			n !== null && Cu(n, e, t), fp(e, t);
		}
	}
	var hp = !0;
	function gp(e, t, n, r) {
		var i = k.T;
		k.T = null;
		var a = A.p;
		try {
			A.p = 2, vp(e, t, n, r);
		} finally {
			A.p = a, k.T = i;
		}
	}
	function _p(e, t, n, r) {
		var i = k.T;
		k.T = null;
		var a = A.p;
		try {
			A.p = 8, vp(e, t, n, r);
		} finally {
			A.p = a, k.T = i;
		}
	}
	function vp(e, t, n, r) {
		if (hp) {
			var i = yp(r);
			if (i === null) Nd(e, t, r, bp, n), jp(e, r);
			else if (Np(i, e, t, n, r)) r.stopPropagation();
			else if (jp(e, r), t & 4 && -1 < Ap.indexOf(e)) {
				for (; i !== null;) {
					var a = vt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Ke(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ze(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									fd(a), !(Wl & 6) && (lu = De() + 500, pd(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = ii(a, 2), s !== null && Cu(s, a, 2), Ou(), fp(a, 2);
					}
					if (a = yp(r), a === null && Nd(e, t, r, bp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Nd(e, t, r, null, n);
		}
	}
	function yp(e) {
		return e = nn(e), xp(e);
	}
	var bp = null;
	function xp(e) {
		if (bp = null, e = _t(e), e !== null) {
			var t = c(e);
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
		return bp = e, null;
	}
	function Sp(e) {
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
	var Cp = !1, wp = null, Tp = null, Ep = null, Dp = /* @__PURE__ */ new Map(), Op = /* @__PURE__ */ new Map(), kp = [], Ap = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function jp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				wp = null;
				break;
			case "dragenter":
			case "dragleave":
				Tp = null;
				break;
			case "mouseover":
			case "mouseout":
				Ep = null;
				break;
			case "pointerover":
			case "pointerout":
				Dp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": Op.delete(t.pointerId);
		}
	}
	function Mp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = vt(t), t !== null && pp(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Np(e, t, n, r, i) {
		switch (t) {
			case "focusin": return wp = Mp(wp, e, t, n, r, i), !0;
			case "dragenter": return Tp = Mp(Tp, e, t, n, r, i), !0;
			case "mouseover": return Ep = Mp(Ep, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Dp.set(a, Mp(Dp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, Op.set(a, Mp(Op.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Pp(e) {
		var t = _t(e.target);
		if (t !== null) {
			var n = c(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = u(n), t !== null) {
						e.blockedOn = t, ot(e.priority, function() {
							mp(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = d(n), t !== null) {
						e.blockedOn = t, ot(e.priority, function() {
							mp(n);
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
	function Fp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = yp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				tn = r, n.target.dispatchEvent(r), tn = null;
			} else return t = vt(n), t !== null && pp(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Ip(e, t, n) {
		Fp(e) && n.delete(t);
	}
	function Lp() {
		Cp = !1, wp !== null && Fp(wp) && (wp = null), Tp !== null && Fp(Tp) && (Tp = null), Ep !== null && Fp(Ep) && (Ep = null), Dp.forEach(Ip), Op.forEach(Ip);
	}
	function Rp(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Cp || (Cp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Lp)));
	}
	var zp = null;
	function Bp(e) {
		zp !== e && (zp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			zp === e && (zp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (xp(r || n) === null) continue;
					break;
				}
				var a = vt(n);
				a !== null && (e.splice(t, 3), t -= 3, Ds(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Vp(e) {
		function t(t) {
			return Rp(t, e);
		}
		wp !== null && Rp(wp, e), Tp !== null && Rp(Tp, e), Ep !== null && Rp(Ep, e), Dp.forEach(t), Op.forEach(t);
		for (var n = 0; n < kp.length; n++) {
			var r = kp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < kp.length && (n = kp[0], n.blockedOn === null);) Pp(n), n.blockedOn === null && kp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[lt] || null;
			if (typeof a == "function") o || Bp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[lt] || null) s = o.formAction;
					else if (xp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Bp(n);
			}
		}
	}
	function Hp() {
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
	function Up(e) {
		this._internalRoot = e;
	}
	Wp.prototype.render = Up.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(a(409));
		var n = t.current;
		up(n, xu(), e, t, null, null);
	}, Wp.prototype.unmount = Up.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			up(e.current, 2, null, e, null, null), Ou(), t[ut] = null;
		}
	};
	function Wp(e) {
		this._internalRoot = e;
	}
	Wp.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = at();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < kp.length && t !== 0 && t < kp[n].priority; n++);
			kp.splice(n, 0, e), n === 0 && Pp(e);
		}
	};
	var Gp = n.version;
	if (Gp !== "19.2.6") throw Error(a(527, Gp, "19.2.6"));
	A.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
		return e = p(t), e = e === null ? null : m(e), e = e === null ? null : e.stateNode, e;
	};
	var Kp = {
		bundleType: 0,
		version: "19.2.6",
		rendererPackageName: "react-dom",
		currentDispatcherRef: k,
		reconcilerVersion: "19.2.6"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var qp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!qp.isDisabled && qp.supportsFiber) try {
			Ie = qp.inject(Kp), Le = qp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!s(e)) throw Error(a(299));
		var n = !1, r = "", i = Xs, o = Zs, c = Qs;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = cp(e, 1, !1, null, null, n, r, null, i, o, c, Hp), e[ut] = t.current, jd(e), new Up(t);
	}, e.hydrateRoot = function(e, t, n) {
		if (!s(e)) throw Error(a(299));
		var r = !1, i = "", o = Xs, c = Zs, l = Qs, u = null;
		return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (l = n.onRecoverableError), n.formState !== void 0 && (u = n.formState)), t = cp(e, 1, !0, t, n ?? null, r, i, u, o, c, l, Hp), t.context = lp(null), n = t.current, r = xu(), r = rt(r), i = Ua(r), i.callback = null, Wa(n, i, r), n = r, t.current.lanes = n, Qe(t, n), fd(t), e[ut] = t.current, jd(e), new Wp(t);
	}, e.version = "19.2.6";
})), d = /* @__PURE__ */ e(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e, t) {
			for (e = e.memoizedState; e !== null && 0 < t;) e = e.next, t--;
			return e;
		}
		function n(e, t, r, i) {
			if (r >= t.length) return i;
			var a = t[r], o = Uf(e) ? e.slice() : W({}, e);
			return o[a] = n(e[a], t, r + 1, i), o;
		}
		function i(e, t, n) {
			if (t.length !== n.length) console.warn("copyWithRename() expects paths of the same length");
			else {
				for (var r = 0; r < n.length - 1; r++) if (t[r] !== n[r]) {
					console.warn("copyWithRename() expects paths to be the same except for the deepest key");
					return;
				}
				return a(e, t, n, 0);
			}
		}
		function a(e, t, n, r) {
			var i = t[r], o = Uf(e) ? e.slice() : W({}, e);
			return r + 1 === t.length ? (o[n[r]] = o[i], Uf(o) ? o.splice(i, 1) : delete o[i]) : o[i] = a(e[i], t, n, r + 1), o;
		}
		function s(e, t, n) {
			var r = t[n], i = Uf(e) ? e.slice() : W({}, e);
			return n + 1 === t.length ? (Uf(i) ? i.splice(r, 1) : delete i[r], i) : (i[r] = s(e[r], t, n + 1), i);
		}
		function c() {
			return !1;
		}
		function u() {
			return null;
		}
		function d() {
			console.error("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks");
		}
		function f() {
			console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
		}
		function p() {}
		function m() {}
		function h(e) {
			var t = [];
			return e.forEach(function(e) {
				t.push(e);
			}), t.sort().join(", ");
		}
		function g(e, t, n, r) {
			return new mr(e, t, n, r);
		}
		function _(e, t) {
			e.context === Mg && (Xd(e.current, 2, t, e, null, null), rl());
		}
		function v(e, t) {
			if (Ng !== null) {
				var n = t.staleFamilies;
				t = t.updatedFamilies, kl(), pr(e.current, t, n), rl();
			}
		}
		function y(e) {
			Ng = e;
		}
		function b(e) {
			return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
		}
		function x(e) {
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
		function S(e) {
			if (e.tag === 13) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
			}
			return null;
		}
		function C(e) {
			if (e.tag === 31) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
			}
			return null;
		}
		function w(e) {
			if (x(e) !== e) throw Error("Unable to find node on an unmounted component.");
		}
		function ee(e) {
			var t = e.alternate;
			if (!t) {
				if (t = x(e), t === null) throw Error("Unable to find node on an unmounted component.");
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
						if (a === n) return w(i), e;
						if (a === r) return w(i), t;
						a = a.sibling;
					}
					throw Error("Unable to find node on an unmounted component.");
				}
				if (n.return !== r.return) n = i, r = a;
				else {
					for (var o = !1, s = i.child; s;) {
						if (s === n) {
							o = !0, n = i, r = a;
							break;
						}
						if (s === r) {
							o = !0, r = i, n = a;
							break;
						}
						s = s.sibling;
					}
					if (!o) {
						for (s = a.child; s;) {
							if (s === n) {
								o = !0, n = a, r = i;
								break;
							}
							if (s === r) {
								o = !0, r = a, n = i;
								break;
							}
							s = s.sibling;
						}
						if (!o) throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
					}
				}
				if (n.alternate !== r) throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
			}
			if (n.tag !== 3) throw Error("Unable to find node on an unmounted component.");
			return n.stateNode.current === n ? e : t;
		}
		function T(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e;
			for (e = e.child; e !== null;) {
				if (t = T(e), t !== null) return t;
				e = e.sibling;
			}
			return null;
		}
		function te(e) {
			return typeof e != "object" || !e ? null : (e = Vf && e[Vf] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function E(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === Hf ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case kf: return "Fragment";
				case jf: return "Profiler";
				case Af: return "StrictMode";
				case Ff: return "Suspense";
				case If: return "SuspenseList";
				case zf: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case Of: return "Portal";
				case Nf: return e.displayName || "Context";
				case Mf: return (e._context.displayName || "Context") + ".Consumer";
				case Pf:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case Lf: return t = e.displayName || null, t === null ? E(e.type) || "Memo" : t;
				case Rf:
					t = e._payload, e = e._init;
					try {
						return E(e(t));
					} catch {}
			}
			return null;
		}
		function ne(e) {
			return typeof e.tag == "number" ? D(e) : typeof e.name == "string" ? e.name : null;
		}
		function D(e) {
			var t = e.type;
			switch (e.tag) {
				case 31: return "Activity";
				case 24: return "Cache";
				case 9: return (t._context.displayName || "Context") + ".Consumer";
				case 10: return t.displayName || "Context";
				case 18: return "DehydratedFragment";
				case 11: return e = t.render, e = e.displayName || e.name || "", t.displayName || (e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
				case 7: return "Fragment";
				case 26:
				case 27:
				case 5: return t;
				case 4: return "Portal";
				case 3: return "Root";
				case 6: return "Text";
				case 16: return E(t);
				case 8: return t === Af ? "StrictMode" : "Mode";
				case 22: return "Offscreen";
				case 12: return "Profiler";
				case 21: return "Scope";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 25: return "TracingMarker";
				case 1:
				case 0:
				case 14:
				case 15:
					if (typeof t == "function") return t.displayName || t.name || null;
					if (typeof t == "string") return t;
					break;
				case 29:
					if (t = e._debugInfo, t != null) {
						for (var n = t.length - 1; 0 <= n; n--) if (typeof t[n].name == "string") return t[n].name;
					}
					if (e.return !== null) return D(e.return);
			}
			return null;
		}
		function re(e) {
			return { current: e };
		}
		function ie(e, t) {
			0 > Jf ? console.error("Unexpected pop.") : (t !== qf[Jf] && console.error("Unexpected Fiber popped."), e.current = Kf[Jf], Kf[Jf] = null, qf[Jf] = null, Jf--);
		}
		function O(e, t, n) {
			Jf++, Kf[Jf] = e.current, qf[Jf] = n, e.current = t;
		}
		function ae(e) {
			return e === null && console.error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue."), e;
		}
		function oe(e, t) {
			O(Zf, t, e), O(Xf, e, e), O(Yf, null, e);
			var n = t.nodeType;
			switch (n) {
				case 9:
				case 11:
					n = n === 9 ? "#document" : "#fragment", t = (t = t.documentElement) && (t = t.namespaceURI) ? Lu(t) : WS;
					break;
				default: if (n = t.tagName, t = t.namespaceURI) t = Lu(t), t = Ru(t, n);
				else switch (n) {
					case "svg":
						t = GS;
						break;
					case "math":
						t = KS;
						break;
					default: t = WS;
				}
			}
			n = n.toLowerCase(), n = It(null, n), n = {
				context: t,
				ancestorInfo: n
			}, ie(Yf, e), O(Yf, n, e);
		}
		function k(e) {
			ie(Yf, e), ie(Xf, e), ie(Zf, e);
		}
		function A() {
			return ae(Yf.current);
		}
		function se(e) {
			e.memoizedState !== null && O(Qf, e, e);
			var t = ae(Yf.current), n = e.type, r = Ru(t.context, n);
			n = It(t.ancestorInfo, n), r = {
				context: r,
				ancestorInfo: n
			}, t !== r && (O(Xf, e, e), O(Yf, r, e));
		}
		function ce(e) {
			Xf.current === e && (ie(Yf, e), ie(Xf, e)), Qf.current === e && (ie(Qf, e), xC._currentValue = bC);
		}
		function le() {}
		function ue() {
			if ($f === 0) {
				ep = console.log, tp = console.info, np = console.warn, rp = console.error, ip = console.group, ap = console.groupCollapsed, op = console.groupEnd;
				var e = {
					configurable: !0,
					enumerable: !0,
					value: le,
					writable: !0
				};
				Object.defineProperties(console, {
					info: e,
					log: e,
					warn: e,
					error: e,
					group: e,
					groupCollapsed: e,
					groupEnd: e
				});
			}
			$f++;
		}
		function de() {
			if ($f--, $f === 0) {
				var e = {
					configurable: !0,
					enumerable: !0,
					writable: !0
				};
				Object.defineProperties(console, {
					log: W({}, e, { value: ep }),
					info: W({}, e, { value: tp }),
					warn: W({}, e, { value: np }),
					error: W({}, e, { value: rp }),
					group: W({}, e, { value: ip }),
					groupCollapsed: W({}, e, { value: ap }),
					groupEnd: W({}, e, { value: op })
				});
			}
			0 > $f && console.error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
		}
		function j(e) {
			var t = Error.prepareStackTrace;
			if (Error.prepareStackTrace = void 0, e = e.stack, Error.prepareStackTrace = t, e.startsWith("Error: react-stack-top-frame\n") && (e = e.slice(29)), t = e.indexOf("\n"), t !== -1 && (e = e.slice(t + 1)), t = e.indexOf("react_stack_bottom_frame"), t !== -1 && (t = e.lastIndexOf("\n", t)), t !== -1) e = e.slice(0, t);
			else return "";
			return e;
		}
		function fe(e) {
			if (sp === void 0) try {
				throw Error();
			} catch (e) {
				var t = e.stack.trim().match(/\n( *(at )?)/);
				sp = t && t[1] || "", cp = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
			}
			return "\n" + sp + e + cp;
		}
		function pe(e, t) {
			if (!e || lp) return "";
			var n = up.get(e);
			if (n !== void 0) return n;
			lp = !0, n = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
			var r = null;
			r = G.H, G.H = null, ue();
			try {
				var i = { DetermineComponentFrameRoot: function() {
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
				i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
				var a = Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot, "name");
				a && a.configurable && Object.defineProperty(i.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
				var o = i.DetermineComponentFrameRoot(), s = o[0], c = o[1];
				if (s && c) {
					var l = s.split("\n"), u = c.split("\n");
					for (o = a = 0; a < l.length && !l[a].includes("DetermineComponentFrameRoot");) a++;
					for (; o < u.length && !u[o].includes("DetermineComponentFrameRoot");) o++;
					if (a === l.length || o === u.length) for (a = l.length - 1, o = u.length - 1; 1 <= a && 0 <= o && l[a] !== u[o];) o--;
					for (; 1 <= a && 0 <= o; a--, o--) if (l[a] !== u[o]) {
						if (a !== 1 || o !== 1) do
							if (a--, o--, 0 > o || l[a] !== u[o]) {
								var d = "\n" + l[a].replace(" at new ", " at ");
								return e.displayName && d.includes("<anonymous>") && (d = d.replace("<anonymous>", e.displayName)), typeof e == "function" && up.set(e, d), d;
							}
						while (1 <= a && 0 <= o);
						break;
					}
				}
			} finally {
				lp = !1, G.H = r, de(), Error.prepareStackTrace = n;
			}
			return l = (l = e ? e.displayName || e.name : "") ? fe(l) : "", typeof e == "function" && up.set(e, l), l;
		}
		function me(e, t) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return fe(e.type);
				case 16: return fe("Lazy");
				case 13: return e.child !== t && t !== null ? fe("Suspense Fallback") : fe("Suspense");
				case 19: return fe("SuspenseList");
				case 0:
				case 15: return pe(e.type, !1);
				case 11: return pe(e.type.render, !1);
				case 1: return pe(e.type, !0);
				case 31: return fe("Activity");
				default: return "";
			}
		}
		function he(e) {
			try {
				var t = "", n = null;
				do {
					t += me(e, n);
					var r = e._debugInfo;
					if (r) for (var i = r.length - 1; 0 <= i; i--) {
						var a = r[i];
						if (typeof a.name == "string") {
							var o = t;
							a: {
								var s = a.name, c = a.env, l = a.debugLocation;
								if (l != null) {
									var u = j(l), d = u.lastIndexOf("\n"), f = d === -1 ? u : u.slice(d + 1);
									if (f.indexOf(s) !== -1) {
										var p = "\n" + f;
										break a;
									}
								}
								p = fe(s + (c ? " [" + c + "]" : ""));
							}
							t = o + p;
						}
					}
					n = e, e = e.return;
				} while (e);
				return t;
			} catch (e) {
				return "\nError generating stack: " + e.message + "\n" + e.stack;
			}
		}
		function ge(e) {
			return (e = e ? e.displayName || e.name : "") ? fe(e) : "";
		}
		function _e() {
			if (dp === null) return null;
			var e = dp._debugOwner;
			return e == null ? null : ne(e);
		}
		function ve() {
			if (dp === null) return "";
			var e = dp;
			try {
				var t = "";
				switch (e.tag === 6 && (e = e.return), e.tag) {
					case 26:
					case 27:
					case 5:
						t += fe(e.type);
						break;
					case 13:
						t += fe("Suspense");
						break;
					case 19:
						t += fe("SuspenseList");
						break;
					case 31:
						t += fe("Activity");
						break;
					case 30:
					case 0:
					case 15:
					case 1:
						e._debugOwner || t !== "" || (t += ge(e.type));
						break;
					case 11: e._debugOwner || t !== "" || (t += ge(e.type.render));
				}
				for (; e;) if (typeof e.tag == "number") {
					var n = e;
					e = n._debugOwner;
					var r = n._debugStack;
					if (e && r) {
						var i = j(r);
						i !== "" && (t += "\n" + i);
					}
				} else if (e.debugStack != null) {
					var a = e.debugStack;
					(e = e.owner) && a && (t += "\n" + j(a));
				} else break;
				var o = t;
			} catch (e) {
				o = "\nError generating stack: " + e.message + "\n" + e.stack;
			}
			return o;
		}
		function M(e, t, n, r, i, a, o) {
			var s = dp;
			ye(e);
			try {
				return e !== null && e._debugTask ? e._debugTask.run(t.bind(null, n, r, i, a, o)) : t(n, r, i, a, o);
			} finally {
				ye(s);
			}
			throw Error("runWithFiberInDEV should never be called in production. This is a bug in React.");
		}
		function ye(e) {
			G.getCurrentStack = e === null ? null : ve, fp = !1, dp = e;
		}
		function be(e) {
			return typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
		}
		function xe(e) {
			try {
				return Se(e), !1;
			} catch {
				return !0;
			}
		}
		function Se(e) {
			return "" + e;
		}
		function N(e, t) {
			if (xe(e)) return console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.", t, be(e)), Se(e);
		}
		function Ce(e, t) {
			if (xe(e)) return console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.", t, be(e)), Se(e);
		}
		function we(e) {
			if (xe(e)) return console.error("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.", be(e)), Se(e);
		}
		function P(e) {
			if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") return !1;
			var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
			if (t.isDisabled) return !0;
			if (!t.supportsFiber) return console.error("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools"), !0;
			try {
				Dp = t.inject(e), Op = t;
			} catch (e) {
				console.error("React instrumentation encountered an error: %o.", e);
			}
			return !!t.checkDCE;
		}
		function F(e) {
			if (typeof Tp == "function" && Ep(e), Op && typeof Op.setStrictMode == "function") try {
				Op.setStrictMode(Dp, e);
			} catch (e) {
				kp || (kp = !0, console.error("React instrumentation encountered an error: %o", e));
			}
		}
		function I(e) {
			return e >>>= 0, e === 0 ? 32 : 31 - (Mp(e) / Np | 0) | 0;
		}
		function Te(e) {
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
				default: return console.error("Should have found matching lanes. This is a bug in React."), e;
			}
		}
		function Ee(e, t, n) {
			var r = e.pendingLanes;
			if (r === 0) return 0;
			var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
			e = e.warmLanes;
			var s = r & 134217727;
			return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Te(n))) : i = Te(o) : i = Te(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Te(n))) : i = Te(o)) : i = Te(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
		}
		function De(e, t) {
			return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
		}
		function Oe(e, t) {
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
				default: return console.error("Should have found matching lanes. This is a bug in React."), -1;
			}
		}
		function ke() {
			var e = Ip;
			return Ip <<= 1, !(Ip & 62914560) && (Ip = 4194304), e;
		}
		function Ae(e) {
			for (var t = [], n = 0; 31 > n; n++) t.push(e);
			return t;
		}
		function je(e, t) {
			e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
		}
		function Me(e, t, n, r, i, a) {
			var o = e.pendingLanes;
			e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
			var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
			for (n = o & ~n; 0 < n;) {
				var u = 31 - jp(n), d = 1 << u;
				s[u] = 0, c[u] = -1;
				var f = l[u];
				if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
					var p = f[u];
					p !== null && (p.lane &= -536870913);
				}
				n &= ~d;
			}
			r !== 0 && Ne(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
		}
		function Ne(e, t, n) {
			e.pendingLanes |= t, e.suspendedLanes &= ~t;
			var r = 31 - jp(t);
			e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
		}
		function Pe(e, t) {
			var n = e.entangledLanes |= t;
			for (e = e.entanglements; n;) {
				var r = 31 - jp(n), i = 1 << r;
				i & t | e[r] & t && (e[r] |= t), n &= ~i;
			}
		}
		function Fe(e, t) {
			var n = t & -t;
			return n = n & 42 ? 1 : Ie(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
		}
		function Ie(e) {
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
		function Le(e, t, n) {
			if (Ap) for (e = e.pendingUpdatersLaneMap; 0 < n;) {
				var r = 31 - jp(n), i = 1 << r;
				e[r].add(t), n &= ~i;
			}
		}
		function Re(e, t) {
			if (Ap) for (var n = e.pendingUpdatersLaneMap, r = e.memoizedUpdaters; 0 < t;) {
				var i = 31 - jp(t);
				e = 1 << i, i = n[i], 0 < i.size && (i.forEach(function(e) {
					var t = e.alternate;
					t !== null && r.has(t) || r.add(e);
				}), i.clear()), t &= ~e;
			}
		}
		function ze(e) {
			return e &= -e, Lp !== 0 && Lp < e ? Rp !== 0 && Rp < e ? e & 134217727 ? zp : Bp : Rp : Lp;
		}
		function Be() {
			var e = Wf.p;
			return e === 0 ? (e = window.event, e === void 0 ? zp : cf(e.type)) : e;
		}
		function Ve(e, t) {
			var n = Wf.p;
			try {
				return Wf.p = e, t();
			} finally {
				Wf.p = n;
			}
		}
		function He(e) {
			delete e[Hp], delete e[Up], delete e[Gp], delete e[Kp], delete e[qp];
		}
		function Ue(e) {
			var t = e[Hp];
			if (t) return t;
			for (var n = e.parentNode; n;) {
				if (t = n[Wp] || n[Hp]) {
					if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = vd(e); e !== null;) {
						if (n = e[Hp]) return n;
						e = vd(e);
					}
					return t;
				}
				e = n, n = e.parentNode;
			}
			return null;
		}
		function We(e) {
			if (e = e[Hp] || e[Wp]) {
				var t = e.tag;
				if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
			}
			return null;
		}
		function Ge(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
			throw Error("getNodeFromInstance: Invalid argument.");
		}
		function Ke(e) {
			var t = e[Jp];
			return t ||= e[Jp] = {
				hoistableStyles: /* @__PURE__ */ new Map(),
				hoistableScripts: /* @__PURE__ */ new Map()
			}, t;
		}
		function qe(e) {
			e[Yp] = !0;
		}
		function Je(e, t) {
			Ye(e, t), Ye(e + "Capture", t);
		}
		function Ye(e, t) {
			Zp[e] && console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), Zp[e] = t;
			var n = e.toLowerCase();
			for (Qp[n] = e, e === "onDoubleClick" && (Qp.ondblclick = e), e = 0; e < t.length; e++) Xp.add(t[e]);
		}
		function Xe(e, t) {
			$p[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || console.error(e === "select" ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
		}
		function Ze(e) {
			return pp.call(nm, e) ? !0 : pp.call(tm, e) ? !1 : em.test(e) ? nm[e] = !0 : (tm[e] = !0, console.error("Invalid attribute name: `%s`", e), !1);
		}
		function Qe(e, t, n) {
			if (Ze(t)) {
				if (!e.hasAttribute(t)) {
					switch (typeof n) {
						case "symbol":
						case "object": return n;
						case "function": return n;
						case "boolean": if (!1 === n) return n;
					}
					return n === void 0 ? void 0 : null;
				}
				return e = e.getAttribute(t), e === "" && !0 === n ? !0 : (N(n, t), e === "" + n ? n : e);
			}
		}
		function $e(e, t, n) {
			if (Ze(t)) if (n === null) e.removeAttribute(t);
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
				N(n, t), e.setAttribute(t, "" + n);
			}
		}
		function et(e, t, n) {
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
				N(n, t), e.setAttribute(t, "" + n);
			}
		}
		function tt(e, t, n, r) {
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
				N(r, n), e.setAttributeNS(t, n, "" + r);
			}
		}
		function nt(e) {
			switch (typeof e) {
				case "bigint":
				case "boolean":
				case "number":
				case "string":
				case "undefined": return e;
				case "object": return we(e), e;
				default: return "";
			}
		}
		function rt(e) {
			var t = e.type;
			return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
		}
		function it(e, t, n) {
			var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
			if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
				var i = r.get, a = r.set;
				return Object.defineProperty(e, t, {
					configurable: !0,
					get: function() {
						return i.call(this);
					},
					set: function(e) {
						we(e), n = "" + e, a.call(this, e);
					}
				}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
					getValue: function() {
						return n;
					},
					setValue: function(e) {
						we(e), n = "" + e;
					},
					stopTracking: function() {
						e._valueTracker = null, delete e[t];
					}
				};
			}
		}
		function at(e) {
			if (!e._valueTracker) {
				var t = rt(e) ? "checked" : "value";
				e._valueTracker = it(e, t, "" + e[t]);
			}
		}
		function ot(e) {
			if (!e) return !1;
			var t = e._valueTracker;
			if (!t) return !0;
			var n = t.getValue(), r = "";
			return e && (r = rt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
		}
		function st(e) {
			if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
			try {
				return e.activeElement || e.body;
			} catch {
				return e.body;
			}
		}
		function ct(e) {
			return e.replace(rm, function(e) {
				return "\\" + e.charCodeAt(0).toString(16) + " ";
			});
		}
		function lt(e, t) {
			t.checked === void 0 || t.defaultChecked === void 0 || am || (console.error("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", _e() || "A component", t.type), am = !0), t.value === void 0 || t.defaultValue === void 0 || im || (console.error("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", _e() || "A component", t.type), im = !0);
		}
		function ut(e, t, n, r, i, a, o, s) {
			e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? (N(o, "type"), e.type = o) : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + nt(t)) : e.value !== "" + nt(t) && (e.value = "" + nt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : ft(e, o, nt(n)) : ft(e, o, nt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? (N(s, "name"), e.name = "" + nt(s)) : e.removeAttribute("name");
		}
		function dt(e, t, n, r, i, a, o, s) {
			if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (N(a, "type"), e.type = a), t != null || n != null) {
				if (!(a !== "submit" && a !== "reset" || t != null)) {
					at(e);
					return;
				}
				n = n == null ? "" : "" + nt(n), t = t == null ? n : "" + nt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
			}
			r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (N(o, "name"), e.name = o), at(e);
		}
		function ft(e, t, n) {
			t === "number" && st(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
		}
		function pt(e, t) {
			t.value ?? (typeof t.children == "object" && t.children !== null ? wf.Children.forEach(t.children, function(e) {
				e == null || typeof e == "string" || typeof e == "number" || typeof e == "bigint" || sm || (sm = !0, console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."));
			}) : t.dangerouslySetInnerHTML == null || cm || (cm = !0, console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."))), t.selected == null || om || (console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), om = !0);
		}
		function mt() {
			var e = _e();
			return e ? "\n\nCheck the render method of `" + e + "`." : "";
		}
		function ht(e, t, n, r) {
			if (e = e.options, t) {
				t = {};
				for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
				for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
			} else {
				for (n = "" + nt(n), t = null, i = 0; i < e.length; i++) {
					if (e[i].value === n) {
						e[i].selected = !0, r && (e[i].defaultSelected = !0);
						return;
					}
					t !== null || e[i].disabled || (t = e[i]);
				}
				t !== null && (t.selected = !0);
			}
		}
		function gt(e, t) {
			for (e = 0; e < um.length; e++) {
				var n = um[e];
				if (t[n] != null) {
					var r = Uf(t[n]);
					t.multiple && !r ? console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", n, mt()) : !t.multiple && r && console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", n, mt());
				}
			}
			t.value === void 0 || t.defaultValue === void 0 || lm || (console.error("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components"), lm = !0);
		}
		function _t(e, t) {
			t.value === void 0 || t.defaultValue === void 0 || dm || (console.error("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components", _e() || "A component"), dm = !0), t.children != null && t.value == null && console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
		}
		function vt(e, t, n) {
			if (t != null && (t = "" + nt(t), t !== e.value && (e.value = t), n == null)) {
				e.defaultValue !== t && (e.defaultValue = t);
				return;
			}
			e.defaultValue = n == null ? "" : "" + nt(n);
		}
		function yt(e, t, n, r) {
			if (t == null) {
				if (r != null) {
					if (n != null) throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
					if (Uf(r)) {
						if (1 < r.length) throw Error("<textarea> can only have at most one child.");
						r = r[0];
					}
					n = r;
				}
				n ??= "", t = n;
			}
			n = nt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), at(e);
		}
		function bt(e, t) {
			return e.serverProps === void 0 && e.serverTail.length === 0 && e.children.length === 1 && 3 < e.distanceFromLeaf && e.distanceFromLeaf > 15 - t ? bt(e.children[0], t) : e;
		}
		function xt(e) {
			return "  " + "  ".repeat(e);
		}
		function St(e) {
			return "+ " + "  ".repeat(e);
		}
		function Ct(e) {
			return "- " + "  ".repeat(e);
		}
		function wt(e) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return e.type;
				case 16: return "Lazy";
				case 31: return "Activity";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 0:
				case 15: return e = e.type, e.displayName || e.name || null;
				case 11: return e = e.type.render, e.displayName || e.name || null;
				case 1: return e = e.type, e.displayName || e.name || null;
				default: return null;
			}
		}
		function Tt(e, t) {
			return fm.test(e) ? (e = JSON.stringify(e), e.length > t - 2 ? 8 > t ? "{\"...\"}" : "{" + e.slice(0, t - 7) + "...\"}" : "{" + e + "}") : e.length > t ? 5 > t ? "{\"...\"}" : e.slice(0, t - 3) + "..." : e;
		}
		function Et(e, t, n) {
			var r = 120 - 2 * n;
			if (t === null) return St(n) + Tt(e, r) + "\n";
			if (typeof t == "string") {
				for (var i = 0; i < t.length && i < e.length && t.charCodeAt(i) === e.charCodeAt(i); i++);
				return i > r - 8 && 10 < i && (e = "..." + e.slice(i - 8), t = "..." + t.slice(i - 8)), St(n) + Tt(e, r) + "\n" + Ct(n) + Tt(t, r) + "\n";
			}
			return xt(n) + Tt(e, r) + "\n";
		}
		function Dt(e) {
			return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/, function(e, t) {
				return t;
			});
		}
		function L(e, t) {
			switch (typeof e) {
				case "string": return e = JSON.stringify(e), e.length > t ? 5 > t ? "\"...\"" : e.slice(0, t - 4) + "...\"" : e;
				case "object":
					if (e === null) return "null";
					if (Uf(e)) return "[...]";
					if (e.$$typeof === Df) return (t = E(e.type)) ? "<" + t + ">" : "<...>";
					var n = Dt(e);
					if (n === "Object") {
						for (var r in n = "", t -= 2, e) if (e.hasOwnProperty(r)) {
							var i = JSON.stringify(r);
							if (i !== "\"" + r + "\"" && (r = i), t -= r.length - 2, i = L(e[r], 15 > t ? t : 15), t -= i.length, 0 > t) {
								n += n === "" ? "..." : ", ...";
								break;
							}
							n += (n === "" ? "" : ",") + r + ":" + i;
						}
						return "{" + n + "}";
					}
					return n;
				case "function": return (t = e.displayName || e.name) ? "function " + t : "function";
				default: return String(e);
			}
		}
		function Ot(e, t) {
			return typeof e != "string" || fm.test(e) ? "{" + L(e, t - 2) + "}" : e.length > t - 2 ? 5 > t ? "\"...\"" : "\"" + e.slice(0, t - 5) + "...\"" : "\"" + e + "\"";
		}
		function kt(e, t, n) {
			var r = 120 - n.length - e.length, i = [], a;
			for (a in t) if (t.hasOwnProperty(a) && a !== "children") {
				var o = Ot(t[a], 120 - n.length - a.length - 1);
				r -= a.length + o.length + 2, i.push(a + "=" + o);
			}
			return i.length === 0 ? n + "<" + e + ">\n" : 0 < r ? n + "<" + e + " " + i.join(" ") + ">\n" : n + "<" + e + "\n" + n + "  " + i.join("\n" + n + "  ") + "\n" + n + ">\n";
		}
		function At(e, t, n) {
			var r = "", i = W({}, t), a;
			for (a in e) if (e.hasOwnProperty(a)) {
				delete i[a];
				var o = 120 - 2 * n - a.length - 2, s = L(e[a], o);
				t.hasOwnProperty(a) ? (o = L(t[a], o), r += St(n) + a + ": " + s + "\n", r += Ct(n) + a + ": " + o + "\n") : r += St(n) + a + ": " + s + "\n";
			}
			for (var c in i) i.hasOwnProperty(c) && (e = L(i[c], 120 - 2 * n - c.length - 2), r += Ct(n) + c + ": " + e + "\n");
			return r;
		}
		function jt(e, t, n, r) {
			var i = "", a = /* @__PURE__ */ new Map();
			for (l in n) n.hasOwnProperty(l) && a.set(l.toLowerCase(), l);
			if (a.size === 1 && a.has("children")) i += kt(e, t, xt(r));
			else {
				for (var o in t) if (t.hasOwnProperty(o) && o !== "children") {
					var s = 120 - 2 * (r + 1) - o.length - 1, c = a.get(o.toLowerCase());
					if (c !== void 0) {
						a.delete(o.toLowerCase());
						var l = t[o];
						c = n[c];
						var u = Ot(l, s);
						s = Ot(c, s), typeof l == "object" && l && typeof c == "object" && c && Dt(l) === "Object" && Dt(c) === "Object" && (2 < Object.keys(l).length || 2 < Object.keys(c).length || -1 < u.indexOf("...") || -1 < s.indexOf("...")) ? i += xt(r + 1) + o + "={{\n" + At(l, c, r + 2) + xt(r + 1) + "}}\n" : (i += St(r + 1) + o + "=" + u + "\n", i += Ct(r + 1) + o + "=" + s + "\n");
					} else i += xt(r + 1) + o + "=" + Ot(t[o], s) + "\n";
				}
				a.forEach(function(e) {
					if (e !== "children") {
						var t = 120 - 2 * (r + 1) - e.length - 1;
						i += Ct(r + 1) + e + "=" + Ot(n[e], t) + "\n";
					}
				}), i = i === "" ? xt(r) + "<" + e + ">\n" : xt(r) + "<" + e + "\n" + i + xt(r) + ">\n";
			}
			return e = n.children, t = t.children, typeof e == "string" || typeof e == "number" || typeof e == "bigint" ? (a = "", (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (a = "" + t), i += Et(a, "" + e, r + 1)) : (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (i = e == null ? i + Et("" + t, null, r + 1) : i + Et("" + t, void 0, r + 1)), i;
		}
		function Mt(e, t) {
			var n = wt(e);
			if (n === null) {
				for (n = "", e = e.child; e;) n += Mt(e, t), e = e.sibling;
				return n;
			}
			return xt(t) + "<" + n + ">\n";
		}
		function Nt(e, t) {
			var n = bt(e, t);
			if (n !== e && (e.children.length !== 1 || e.children[0] !== n)) return xt(t) + "...\n" + Nt(n, t + 1);
			n = "";
			var r = e.fiber._debugInfo;
			if (r) for (var i = 0; i < r.length; i++) {
				var a = r[i].name;
				typeof a == "string" && (n += xt(t) + "<" + a + ">\n", t++);
			}
			if (r = "", i = e.fiber.pendingProps, e.fiber.tag === 6) r = Et(i, e.serverProps, t), t++;
			else if (a = wt(e.fiber), a !== null) if (e.serverProps === void 0) {
				r = t;
				var o = 120 - 2 * r - a.length - 2, s = "";
				for (l in i) if (i.hasOwnProperty(l) && l !== "children") {
					var c = Ot(i[l], 15);
					if (o -= l.length + c.length + 2, 0 > o) {
						s += " ...";
						break;
					}
					s += " " + l + "=" + c;
				}
				r = xt(r) + "<" + a + s + ">\n", t++;
			} else e.serverProps === null ? (r = kt(a, i, St(t)), t++) : typeof e.serverProps == "string" ? console.error("Should not have matched a non HostText fiber to a Text node. This is a bug in React.") : (r = jt(a, i, e.serverProps, t), t++);
			var l = "";
			for (i = e.fiber.child, a = 0; i && a < e.children.length;) o = e.children[a], o.fiber === i ? (l += Nt(o, t), a++) : l += Mt(i, t), i = i.sibling;
			for (i && 0 < e.children.length && (l += xt(t) + "...\n"), i = e.serverTail, e.serverProps === null && t--, e = 0; e < i.length; e++) a = i[e], l = typeof a == "string" ? l + (Ct(t) + Tt(a, 120 - 2 * t) + "\n") : l + kt(a.type, a.props, Ct(t));
			return n + r + l;
		}
		function Pt(e) {
			try {
				return "\n\n" + Nt(e, 0);
			} catch {
				return "";
			}
		}
		function Ft(e, t, n) {
			for (var r = t, i = null, a = 0; r;) r === e && (a = 0), i = {
				fiber: r,
				children: i === null ? [] : [i],
				serverProps: r === t ? n : r === e ? null : void 0,
				serverTail: [],
				distanceFromLeaf: a
			}, a++, r = r.return;
			return i === null ? "" : Pt(i).replaceAll(/^[+-]/gm, ">");
		}
		function It(e, t) {
			var n = W({}, e || _m), r = { tag: t };
			return mm.indexOf(t) !== -1 && (n.aTagInScope = null, n.buttonTagInScope = null, n.nobrTagInScope = null), hm.indexOf(t) !== -1 && (n.pTagInButtonScope = null), pm.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (n.listItemTagAutoclosing = null, n.dlItemTagAutoclosing = null), n.current = r, t === "form" && (n.formTag = r), t === "a" && (n.aTagInScope = r), t === "button" && (n.buttonTagInScope = r), t === "nobr" && (n.nobrTagInScope = r), t === "p" && (n.pTagInButtonScope = r), t === "li" && (n.listItemTagAutoclosing = r), (t === "dd" || t === "dt") && (n.dlItemTagAutoclosing = r), t === "#document" || t === "html" ? n.containerTagInScope = null : n.containerTagInScope ||= r, e !== null || t !== "#document" && t !== "html" && t !== "body" ? !0 === n.implicitRootScope && (n.implicitRootScope = !1) : n.implicitRootScope = !0, n;
		}
		function Lt(e, t, n) {
			switch (t) {
				case "select": return e === "hr" || e === "option" || e === "optgroup" || e === "script" || e === "template" || e === "#text";
				case "optgroup": return e === "option" || e === "#text";
				case "option": return e === "#text";
				case "tr": return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
				case "tbody":
				case "thead":
				case "tfoot": return e === "tr" || e === "style" || e === "script" || e === "template";
				case "colgroup": return e === "col" || e === "template";
				case "table": return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
				case "head": return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
				case "html":
					if (n) break;
					return e === "head" || e === "body" || e === "frameset";
				case "frameset": return e === "frame";
				case "#document": if (!n) return e === "html";
			}
			switch (e) {
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
				case "rp":
				case "rt": return gm.indexOf(t) === -1;
				case "caption":
				case "col":
				case "colgroup":
				case "frameset":
				case "frame":
				case "tbody":
				case "td":
				case "tfoot":
				case "th":
				case "thead":
				case "tr": return t == null;
				case "head": return n || t === null;
				case "html": return n && t === "#document" || t === null;
				case "body": return n && (t === "#document" || t === "html") || t === null;
			}
			return !0;
		}
		function Rt(e, t) {
			switch (e) {
				case "address":
				case "article":
				case "aside":
				case "blockquote":
				case "center":
				case "details":
				case "dialog":
				case "dir":
				case "div":
				case "dl":
				case "fieldset":
				case "figcaption":
				case "figure":
				case "footer":
				case "header":
				case "hgroup":
				case "main":
				case "menu":
				case "nav":
				case "ol":
				case "p":
				case "section":
				case "summary":
				case "ul":
				case "pre":
				case "listing":
				case "table":
				case "hr":
				case "xmp":
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t.pTagInButtonScope;
				case "form": return t.formTag || t.pTagInButtonScope;
				case "li": return t.listItemTagAutoclosing;
				case "dd":
				case "dt": return t.dlItemTagAutoclosing;
				case "button": return t.buttonTagInScope;
				case "a": return t.aTagInScope;
				case "nobr": return t.nobrTagInScope;
			}
			return null;
		}
		function zt(e, t) {
			for (; e;) {
				switch (e.tag) {
					case 5:
					case 26:
					case 27: if (e.type === t) return e;
				}
				e = e.return;
			}
			return null;
		}
		function Bt(e, t) {
			t ||= _m;
			var n = t.current;
			if (t = (n = Lt(e, n && n.tag, t.implicitRootScope) ? null : n) ? null : Rt(e, t), t = n || t, !t) return !0;
			var r = t.tag;
			if (t = String(!!n) + "|" + e + "|" + r, vm[t]) return !1;
			vm[t] = !0;
			var i = (t = dp) ? zt(t.return, r) : null, a = t !== null && i !== null ? Ft(i, t, null) : "", o = "<" + e + ">";
			return n ? (n = "", r === "table" && e === "tr" && (n += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), console.error("In HTML, %s cannot be a child of <%s>.%s\nThis will cause a hydration error.%s", o, r, n, a)) : console.error("In HTML, %s cannot be a descendant of <%s>.\nThis will cause a hydration error.%s", o, r, a), t && (e = t.return, i === null || e === null || i === e && e._debugOwner === t._debugOwner || M(i, function() {
				console.error("<%s> cannot contain a nested %s.\nSee this log for the ancestor stack trace.", r, o);
			})), !1;
		}
		function Vt(e, t, n) {
			if (n || Lt("#text", t, !1)) return !0;
			if (n = "#text|" + t, vm[n]) return !1;
			vm[n] = !0;
			var r = (n = dp) ? zt(n, t) : null;
			return n = n !== null && r !== null ? Ft(r, n, n.tag === 6 ? null : { children: null }) : "", /\S/.test(e) ? console.error("In HTML, text nodes cannot be a child of <%s>.\nThis will cause a hydration error.%s", t, n) : console.error("In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.\nThis will cause a hydration error.%s", t, n), !1;
		}
		function Ht(e, t) {
			if (t) {
				var n = e.firstChild;
				if (n && n === e.lastChild && n.nodeType === 3) {
					n.nodeValue = t;
					return;
				}
			}
			e.textContent = t;
		}
		function Ut(e) {
			return e.replace(wm, function(e, t) {
				return t.toUpperCase();
			});
		}
		function Wt(e, t, n) {
			var r = t.indexOf("--") === 0;
			r || (-1 < t.indexOf("-") ? Em.hasOwnProperty(t) && Em[t] || (Em[t] = !0, console.error("Unsupported style property %s. Did you mean %s?", t, Ut(t.replace(Cm, "ms-")))) : Sm.test(t) ? Em.hasOwnProperty(t) && Em[t] || (Em[t] = !0, console.error("Unsupported vendor-prefixed style property %s. Did you mean %s?", t, t.charAt(0).toUpperCase() + t.slice(1))) : !Tm.test(n) || Dm.hasOwnProperty(n) && Dm[n] || (Dm[n] = !0, console.error("Style property values shouldn't contain a semicolon. Try \"%s: %s\" instead.", t, n.replace(Tm, ""))), typeof n == "number" && (isNaN(n) ? Om || (Om = !0, console.error("`NaN` is an invalid value for the `%s` css style property.", t)) : isFinite(n) || km || (km = !0, console.error("`Infinity` is an invalid value for the `%s` css style property.", t)))), n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Am.has(t) ? t === "float" ? e.cssFloat = n : (Ce(n, t), e[t] = ("" + n).trim()) : e[t] = n + "px";
		}
		function Gt(e, t, n) {
			if (t != null && typeof t != "object") throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			if (t && Object.freeze(t), e = e.style, n != null) {
				if (t) {
					var r = {};
					if (n) {
						for (var i in n) if (n.hasOwnProperty(i) && !t.hasOwnProperty(i)) for (var a = ym[i] || [i], o = 0; o < a.length; o++) r[a[o]] = i;
					}
					for (var s in t) if (t.hasOwnProperty(s) && (!n || n[s] !== t[s])) for (i = ym[s] || [s], a = 0; a < i.length; a++) r[i[a]] = s;
					for (var c in s = {}, t) for (i = ym[c] || [c], a = 0; a < i.length; a++) s[i[a]] = c;
					for (var l in c = {}, r) if (i = r[l], (a = s[l]) && i !== a && (o = i + "," + a, !c[o])) {
						c[o] = !0, o = console;
						var u = t[i];
						o.error.call(o, "%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", u == null || typeof u == "boolean" || u === "" ? "Removing" : "Updating", i, a);
					}
				}
				for (var d in n) !n.hasOwnProperty(d) || t != null && t.hasOwnProperty(d) || (d.indexOf("--") === 0 ? e.setProperty(d, "") : d === "float" ? e.cssFloat = "" : e[d] = "");
				for (var f in t) l = t[f], t.hasOwnProperty(f) && n[f] !== l && Wt(e, f, l);
			} else for (r in t) t.hasOwnProperty(r) && Wt(e, r, t[r]);
		}
		function Kt(e) {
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
		function qt(e) {
			return Nm.get(e) || e;
		}
		function Jt(e, t) {
			if (pp.call(Im, t) && Im[t]) return !0;
			if (Rm.test(t)) {
				if (e = "aria-" + t.slice(4).toLowerCase(), e = Fm.hasOwnProperty(e) ? e : null, e == null) return console.error("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t), Im[t] = !0;
				if (t !== e) return console.error("Invalid ARIA attribute `%s`. Did you mean `%s`?", t, e), Im[t] = !0;
			}
			if (Lm.test(t)) {
				if (e = t.toLowerCase(), e = Fm.hasOwnProperty(e) ? e : null, e == null) return Im[t] = !0, !1;
				t !== e && (console.error("Unknown ARIA attribute `%s`. Did you mean `%s`?", t, e), Im[t] = !0);
			}
			return !0;
		}
		function Yt(e, t) {
			var n = [], r;
			for (r in t) Jt(e, r) || n.push(r);
			t = n.map(function(e) {
				return "`" + e + "`";
			}).join(", "), n.length === 1 ? console.error("Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e) : 1 < n.length && console.error("Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e);
		}
		function Xt(e, t, n, r) {
			if (pp.call(Bm, t) && Bm[t]) return !0;
			var i = t.toLowerCase();
			if (i === "onfocusin" || i === "onfocusout") return console.error("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."), Bm[t] = !0;
			if (typeof n == "function" && (e === "form" && t === "action" || e === "input" && t === "formAction" || e === "button" && t === "formAction")) return !0;
			if (r != null) {
				if (e = r.possibleRegistrationNames, r.registrationNameDependencies.hasOwnProperty(t)) return !0;
				if (r = e.hasOwnProperty(i) ? e[i] : null, r != null) return console.error("Invalid event handler property `%s`. Did you mean `%s`?", t, r), Bm[t] = !0;
				if (Vm.test(t)) return console.error("Unknown event handler property `%s`. It will be ignored.", t), Bm[t] = !0;
			} else if (Vm.test(t)) return Hm.test(t) && console.error("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t), Bm[t] = !0;
			if (Um.test(t) || Wm.test(t)) return !0;
			if (i === "innerhtml") return console.error("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), Bm[t] = !0;
			if (i === "aria") return console.error("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), Bm[t] = !0;
			if (i === "is" && n != null && typeof n != "string") return console.error("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof n), Bm[t] = !0;
			if (typeof n == "number" && isNaN(n)) return console.error("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t), Bm[t] = !0;
			if (Pm.hasOwnProperty(i)) {
				if (i = Pm[i], i !== t) return console.error("Invalid DOM property `%s`. Did you mean `%s`?", t, i), Bm[t] = !0;
			} else if (t !== i) return console.error("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, i), Bm[t] = !0;
			switch (t) {
				case "dangerouslySetInnerHTML":
				case "children":
				case "style":
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref": return !0;
				case "innerText":
				case "textContent": return !0;
			}
			switch (typeof n) {
				case "boolean": switch (t) {
					case "autoFocus":
					case "checked":
					case "multiple":
					case "muted":
					case "selected":
					case "contentEditable":
					case "spellCheck":
					case "draggable":
					case "value":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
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
					case "capture":
					case "download":
					case "inert": return !0;
					default: return i = t.toLowerCase().slice(0, 5), i === "data-" || i === "aria-" ? !0 : (n ? console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.", n, t, t, n, t) : console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", n, t, t, n, t, t, t), Bm[t] = !0);
				}
				case "function":
				case "symbol": return Bm[t] = !0, !1;
				case "string": if (n === "false" || n === "true") {
					switch (t) {
						case "checked":
						case "selected":
						case "multiple":
						case "muted":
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
						case "inert": break;
						default: return !0;
					}
					console.error("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", n, t, n === "false" ? "The browser will interpret it as a truthy value." : "Although this works, it will not work as expected if you pass the string \"false\".", t, n), Bm[t] = !0;
				}
			}
			return !0;
		}
		function Zt(e, t, n) {
			var r = [], i;
			for (i in t) Xt(e, i, t[i], n) || r.push(i);
			t = r.map(function(e) {
				return "`" + e + "`";
			}).join(", "), r.length === 1 ? console.error("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e) : 1 < r.length && console.error("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e);
		}
		function Qt(e) {
			return Gm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
		}
		function $t() {}
		function en(e) {
			return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
		}
		function tn(e) {
			var t = We(e);
			if (t && (e = t.stateNode)) {
				var n = e[Up] || null;
				a: switch (e = t.stateNode, t.type) {
					case "input":
						if (ut(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
							for (n = e; n.parentNode;) n = n.parentNode;
							for (N(t, "name"), n = n.querySelectorAll("input[name=\"" + ct("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
								var r = n[t];
								if (r !== e && r.form === e.form) {
									var i = r[Up] || null;
									if (!i) throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
									ut(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
								}
							}
							for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && ot(r);
						}
						break a;
					case "textarea":
						vt(e, n.value, n.defaultValue);
						break a;
					case "select": t = n.value, t != null && ht(e, !!n.multiple, t, !1);
				}
			}
		}
		function nn(e, t, n) {
			if (Ym) return e(t, n);
			Ym = !0;
			try {
				return e(t);
			} finally {
				if (Ym = !1, (qm !== null || Jm !== null) && (rl(), qm && (t = qm, e = Jm, Jm = qm = null, tn(t), e))) for (t = 0; t < e.length; t++) tn(e[t]);
			}
		}
		function rn(e, t) {
			var n = e.stateNode;
			if (n === null) return null;
			var r = n[Up] || null;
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
			if (n && typeof n != "function") throw Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof n + "` type.");
			return n;
		}
		function an() {
			if (th) return th;
			var e, t = eh, n = t.length, r, i = "value" in $m ? $m.value : $m.textContent, a = i.length;
			for (e = 0; e < n && t[e] === i[e]; e++);
			var o = n - e;
			for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
			return th = i.slice(e, 1 < r ? 1 - r : void 0);
		}
		function on(e) {
			var t = e.keyCode;
			return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
		}
		function sn() {
			return !0;
		}
		function cn() {
			return !1;
		}
		function ln(e) {
			function t(t, n, r, i, a) {
				for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
				return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? sn : cn, this.isPropagationStopped = cn, this;
			}
			return W(t.prototype, {
				preventDefault: function() {
					this.defaultPrevented = !0;
					var e = this.nativeEvent;
					e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = sn);
				},
				stopPropagation: function() {
					var e = this.nativeEvent;
					e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = sn);
				},
				persist: function() {},
				isPersistent: sn
			}), t;
		}
		function un(e) {
			var t = this.nativeEvent;
			return t.getModifierState ? t.getModifierState(e) : (e = yh[e]) ? !!t[e] : !1;
		}
		function dn() {
			return un;
		}
		function fn(e, t) {
			switch (e) {
				case "keyup": return Eh.indexOf(t.keyCode) !== -1;
				case "keydown": return t.keyCode !== Dh;
				case "keypress":
				case "mousedown":
				case "focusout": return !0;
				default: return !1;
			}
		}
		function pn(e) {
			return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
		}
		function mn(e, t) {
			switch (e) {
				case "compositionend": return pn(t);
				case "keypress": return t.which === Mh ? (Ph = !0, Nh) : null;
				case "textInput": return e = t.data, e === Nh && Ph ? null : e;
				default: return null;
			}
		}
		function hn(e, t) {
			if (Fh) return e === "compositionend" || !Oh && fn(e, t) ? (e = an(), th = eh = $m = null, Fh = !1, e) : null;
			switch (e) {
				case "paste": return null;
				case "keypress":
					if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
						if (t.char && 1 < t.char.length) return t.char;
						if (t.which) return String.fromCharCode(t.which);
					}
					return null;
				case "compositionend": return jh && t.locale !== "ko" ? null : t.data;
				default: return null;
			}
		}
		function gn(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t === "input" ? !!Ih[e.type] : t === "textarea";
		}
		function _n(e) {
			if (!Xm) return !1;
			e = "on" + e;
			var t = e in document;
			return t ||= (t = document.createElement("div"), t.setAttribute(e, "return;"), typeof t[e] == "function"), t;
		}
		function vn(e, t, n, r) {
			qm ? Jm ? Jm.push(r) : Jm = [r] : qm = r, t = uu(t, "onChange"), 0 < t.length && (n = new rh("onChange", "change", null, n, r), e.push({
				event: n,
				listeners: t
			}));
		}
		function yn(e) {
			iu(e, 0);
		}
		function bn(e) {
			if (ot(Ge(e))) return e;
		}
		function xn(e, t) {
			if (e === "change") return t;
		}
		function Sn() {
			Lh && (Lh.detachEvent("onpropertychange", Cn), Rh = Lh = null);
		}
		function Cn(e) {
			if (e.propertyName === "value" && bn(Rh)) {
				var t = [];
				vn(t, Rh, e, en(e)), nn(yn, t);
			}
		}
		function wn(e, t, n) {
			e === "focusin" ? (Sn(), Lh = t, Rh = n, Lh.attachEvent("onpropertychange", Cn)) : e === "focusout" && Sn();
		}
		function Tn(e) {
			if (e === "selectionchange" || e === "keyup" || e === "keydown") return bn(Rh);
		}
		function En(e, t) {
			if (e === "click") return bn(t);
		}
		function Dn(e, t) {
			if (e === "input" || e === "change") return bn(t);
		}
		function On(e, t) {
			return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
		}
		function kn(e, t) {
			if (Bh(e, t)) return !0;
			if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
			var n = Object.keys(e), r = Object.keys(t);
			if (n.length !== r.length) return !1;
			for (r = 0; r < n.length; r++) {
				var i = n[r];
				if (!pp.call(t, i) || !Bh(e[i], t[i])) return !1;
			}
			return !0;
		}
		function An(e) {
			for (; e && e.firstChild;) e = e.firstChild;
			return e;
		}
		function jn(e, t) {
			var n = An(e);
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
				n = An(n);
			}
		}
		function Mn(e, t) {
			return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Mn(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
		}
		function Nn(e) {
			e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
			for (var t = st(e.document); t instanceof e.HTMLIFrameElement;) {
				try {
					var n = typeof t.contentWindow.location.href == "string";
				} catch {
					n = !1;
				}
				if (n) e = t.contentWindow;
				else break;
				t = st(e.document);
			}
			return t;
		}
		function Pn(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
		}
		function Fn(e, t, n) {
			var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
			Gh || Hh == null || Hh !== st(r) || (r = Hh, "selectionStart" in r && Pn(r) ? r = {
				start: r.selectionStart,
				end: r.selectionEnd
			} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
				anchorNode: r.anchorNode,
				anchorOffset: r.anchorOffset,
				focusNode: r.focusNode,
				focusOffset: r.focusOffset
			}), Wh && kn(Wh, r) || (Wh = r, r = uu(Uh, "onSelect"), 0 < r.length && (t = new rh("onSelect", "select", null, t, n), e.push({
				event: t,
				listeners: r
			}), t.target = Hh)));
		}
		function In(e, t) {
			var n = {};
			return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
		}
		function Ln(e) {
			if (qh[e]) return qh[e];
			if (!Kh[e]) return e;
			var t = Kh[e], n;
			for (n in t) if (t.hasOwnProperty(n) && n in Jh) return qh[e] = t[n];
			return e;
		}
		function Rn(e, t) {
			ng.set(e, t), Je(t, [e]);
		}
		function zn(e) {
			for (var t = ug, n = 0; n < e.length; n++) {
				var r = e[n];
				if (typeof r == "object" && r) if (Uf(r) && r.length === 2 && typeof r[0] == "string") {
					if (t !== ug && t !== pg) return dg;
					t = pg;
				} else return dg;
				else {
					if (typeof r == "function" || typeof r == "string" && 50 < r.length || t !== ug && t !== fg) return dg;
					t = fg;
				}
			}
			return t;
		}
		function Bn(e, t, n, r) {
			for (var i in e) pp.call(e, i) && i[0] !== "_" && Vn(i, e[i], t, n, r);
		}
		function Vn(e, t, n, r, i) {
			switch (typeof t) {
				case "object": if (t === null) {
					t = "null";
					break;
				} else {
					if (t.$$typeof === Df) {
						var a = E(t.type) || "…", o = t.key;
						t = t.props;
						var s = Object.keys(t), c = s.length;
						if (o == null && c === 0) {
							t = "<" + a + " />";
							break;
						}
						if (3 > r || c === 1 && s[0] === "children" && o == null) {
							t = "<" + a + " … />";
							break;
						}
						for (var l in n.push([i + "\xA0\xA0".repeat(r) + e, "<" + a]), o !== null && Vn("key", o, n, r + 1, i), e = !1, t) l === "children" ? t.children != null && (!Uf(t.children) || 0 < t.children.length) && (e = !0) : pp.call(t, l) && l[0] !== "_" && Vn(l, t[l], n, r + 1, i);
						n.push(["", e ? ">…</" + a + ">" : "/>"]);
						return;
					}
					if (a = Object.prototype.toString.call(t), a = a.slice(8, a.length - 1), a === "Array") {
						if (l = zn(t), l === fg || l === ug) {
							t = JSON.stringify(t);
							break;
						} else if (l === pg) {
							for (n.push([i + "\xA0\xA0".repeat(r) + e, ""]), e = 0; e < t.length; e++) a = t[e], Vn(a[0], a[1], n, r + 1, i);
							return;
						}
					}
					if (a === "Promise") {
						if (t.status === "fulfilled") {
							if (a = n.length, Vn(e, t.value, n, r, i), n.length > a) {
								n = n[a], n[1] = "Promise<" + (n[1] || "Object") + ">";
								return;
							}
						} else if (t.status === "rejected" && (a = n.length, Vn(e, t.reason, n, r, i), n.length > a)) {
							n = n[a], n[1] = "Rejected Promise<" + n[1] + ">";
							return;
						}
						n.push(["\xA0\xA0".repeat(r) + e, "Promise"]);
						return;
					}
					a === "Object" && (l = Object.getPrototypeOf(t)) && typeof l.constructor == "function" && (a = l.constructor.name), n.push([i + "\xA0\xA0".repeat(r) + e, a === "Object" ? 3 > r ? "" : "…" : a]), 3 > r && Bn(t, n, r + 1, i);
					return;
				}
				case "function":
					t = t.name === "" ? "() => {}" : t.name + "() {}";
					break;
				case "string":
					t = t === lg ? "…" : JSON.stringify(t);
					break;
				case "undefined":
					t = "undefined";
					break;
				case "boolean":
					t = t ? "true" : "false";
					break;
				default: t = String(t);
			}
			n.push([i + "\xA0\xA0".repeat(r) + e, t]);
		}
		function Hn(e, t, n, r) {
			var i = !0;
			for (o in e) o in t || (n.push([mg + "\xA0\xA0".repeat(r) + o, "…"]), i = !1);
			for (var a in t) if (a in e) {
				var o = e[a], s = t[a];
				if (o !== s) {
					if (r === 0 && a === "children") i = "\xA0\xA0".repeat(r) + a, n.push([mg + i, "…"], [hg + i, "…"]);
					else {
						if (!(3 <= r)) {
							if (typeof o == "object" && typeof s == "object" && o !== null && s !== null && o.$$typeof === s.$$typeof) if (s.$$typeof === Df) {
								if (o.type === s.type && o.key === s.key) {
									o = E(s.type) || "…", i = "\xA0\xA0".repeat(r) + a, o = "<" + o + " … />", n.push([mg + i, o], [hg + i, o]), i = !1;
									continue;
								}
							} else {
								var c = Object.prototype.toString.call(o), l = Object.prototype.toString.call(s);
								if (c === l && (l === "[object Object]" || l === "[object Array]")) {
									c = [gg + "\xA0\xA0".repeat(r) + a, l === "[object Array]" ? "Array" : ""], n.push(c), l = n.length, Hn(o, s, n, r + 1) ? l === n.length && (c[1] = "Referentially unequal but deeply equal objects. Consider memoization.") : i = !1;
									continue;
								}
							}
							else if (typeof o == "function" && typeof s == "function" && o.name === s.name && o.length === s.length && (c = Function.prototype.toString.call(o), l = Function.prototype.toString.call(s), c === l)) {
								o = s.name === "" ? "() => {}" : s.name + "() {}", n.push([gg + "\xA0\xA0".repeat(r) + a, o + " Referentially unequal function closure. Consider memoization."]);
								continue;
							}
						}
						Vn(a, o, n, r, mg), Vn(a, s, n, r, hg);
					}
					i = !1;
				}
			} else n.push([hg + "\xA0\xA0".repeat(r) + a, "…"]), i = !1;
			return i;
		}
		function Un(e) {
			bg = e & 63 ? "Blocking" : e & 64 ? "Gesture" : e & 4194176 ? "Transition" : e & 62914560 ? "Suspense" : e & 2080374784 ? "Idle" : "Other";
		}
		function Wn(e, t, n, r) {
			_g && (Cg.start = t, Cg.end = n, Sg.color = "warning", Sg.tooltipText = r, Sg.properties = null, (e = e._debugTask) ? e.run(performance.measure.bind(performance, r, Cg)) : performance.measure(r, Cg));
		}
		function Gn(e, t, n) {
			Wn(e, t, n, "Reconnect");
		}
		function Kn(e, t, n, r, i) {
			var a = D(e);
			if (a !== null && _g) {
				var o = e.alternate, s = e.actualDuration;
				if (o === null || o.child !== e.child) for (var c = e.child; c !== null; c = c.sibling) s -= c.actualDuration;
				r = .5 > s ? r ? "tertiary-light" : "primary-light" : 10 > s ? r ? "tertiary" : "primary" : 100 > s ? r ? "tertiary-dark" : "primary-dark" : "error";
				var l = e.memoizedProps;
				s = e._debugTask, l !== null && o !== null && o.memoizedProps !== l ? (c = [wg], l = Hn(o.memoizedProps, l, c, 0), 1 < c.length && (l && !xg && (o.lanes & i) === 0 && 100 < e.actualDuration ? (xg = !0, c[0] = Eg, Sg.color = "warning", Sg.tooltipText = Tg) : (Sg.color = r, Sg.tooltipText = a), Sg.properties = c, Cg.start = t, Cg.end = n, s == null ? performance.measure("​" + a, Cg) : s.run(performance.measure.bind(performance, "​" + a, Cg)))) : s == null ? console.timeStamp(a, t, n, vg, void 0, r) : s.run(console.timeStamp.bind(console, a, t, n, vg, void 0, r));
			}
		}
		function qn(e, t, n, r) {
			if (_g) {
				var i = D(e);
				if (i !== null) {
					for (var a = null, o = [], s = 0; s < r.length; s++) {
						var c = r[s];
						a == null && c.source !== null && (a = c.source._debugTask), c = c.value, o.push(["Error", typeof c == "object" && c && typeof c.message == "string" ? String(c.message) : String(c)]);
					}
					e.key !== null && Vn("key", e.key, o, 0, ""), e.memoizedProps !== null && Bn(e.memoizedProps, o, 0, ""), a ??= e._debugTask, e = {
						start: t,
						end: n,
						detail: { devtools: {
							color: "error",
							track: vg,
							tooltipText: e.tag === 13 ? "Hydration failed" : "Error boundary caught an error",
							properties: o
						} }
					}, a ? a.run(performance.measure.bind(performance, "​" + i, e)) : performance.measure("​" + i, e);
				}
			}
		}
		function Jn(e, t, n, r, i) {
			if (i !== null) {
				if (_g) {
					var a = D(e);
					if (a !== null) {
						r = [];
						for (var o = 0; o < i.length; o++) {
							var s = i[o].value;
							r.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
						}
						e.key !== null && Vn("key", e.key, r, 0, ""), e.memoizedProps !== null && Bn(e.memoizedProps, r, 0, ""), t = {
							start: t,
							end: n,
							detail: { devtools: {
								color: "error",
								track: vg,
								tooltipText: "A lifecycle or effect errored",
								properties: r
							} }
						}, (e = e._debugTask) ? e.run(performance.measure.bind(performance, "​" + a, t)) : performance.measure("​" + a, t);
					}
				}
			} else a = D(e), a !== null && _g && (i = 1 > r ? "secondary-light" : 100 > r ? "secondary" : 500 > r ? "secondary-dark" : "error", (e = e._debugTask) ? e.run(console.timeStamp.bind(console, a, t, n, vg, void 0, i)) : console.timeStamp(a, t, n, vg, void 0, i));
		}
		function Yn(e, t, n, r) {
			if (_g && !(t <= e)) {
				var i = (n & 738197653) === n ? "tertiary-dark" : "primary-dark";
				n = (n & 536870912) === n ? "Prepared" : (n & 201326741) === n ? "Hydrated" : "Render", r ? r.run(console.timeStamp.bind(console, n, e, t, bg, yg, i)) : console.timeStamp(n, e, t, bg, yg, i);
			}
		}
		function Xn(e, t, n, r) {
			!_g || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Prewarm", e, t, bg, yg, n)) : console.timeStamp("Prewarm", e, t, bg, yg, n));
		}
		function Zn(e, t, n, r) {
			!_g || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Suspended", e, t, bg, yg, n)) : console.timeStamp("Suspended", e, t, bg, yg, n));
		}
		function Qn(e, t, n, r, i, a) {
			if (_g && !(t <= e)) {
				n = [];
				for (var o = 0; o < r.length; o++) {
					var s = r[o].value;
					n.push(["Recoverable Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
				}
				e = {
					start: e,
					end: t,
					detail: { devtools: {
						color: "primary-dark",
						track: bg,
						trackGroup: yg,
						tooltipText: i ? "Hydration Failed" : "Recovered after Error",
						properties: n
					} }
				}, a ? a.run(performance.measure.bind(performance, "Recovered", e)) : performance.measure("Recovered", e);
			}
		}
		function $n(e, t, n, r) {
			!_g || t <= e || (r ? r.run(console.timeStamp.bind(console, "Errored", e, t, bg, yg, "error")) : console.timeStamp("Errored", e, t, bg, yg, "error"));
		}
		function er(e, t, n, r) {
			!_g || t <= e || (r ? r.run(console.timeStamp.bind(console, n, e, t, bg, yg, "secondary-light")) : console.timeStamp(n, e, t, bg, yg, "secondary-light"));
		}
		function tr(e, t, n, r, i) {
			if (_g && !(t <= e)) {
				for (var a = [], o = 0; o < n.length; o++) {
					var s = n[o].value;
					a.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
				}
				e = {
					start: e,
					end: t,
					detail: { devtools: {
						color: "error",
						track: bg,
						trackGroup: yg,
						tooltipText: r ? "Remaining Effects Errored" : "Commit Errored",
						properties: a
					} }
				}, i ? i.run(performance.measure.bind(performance, "Errored", e)) : performance.measure("Errored", e);
			}
		}
		function nr(e, t, n) {
			!_g || t <= e || (n ? n.run(console.timeStamp.bind(console, "Animating", e, t, bg, yg, "secondary-dark")) : console.timeStamp("Animating", e, t, bg, yg, "secondary-dark"));
		}
		function rr() {
			for (var e = Ag, t = jg = Ag = 0; t < e;) {
				var n = kg[t];
				kg[t++] = null;
				var r = kg[t];
				kg[t++] = null;
				var i = kg[t];
				kg[t++] = null;
				var a = kg[t];
				if (kg[t++] = null, r !== null && i !== null) {
					var o = r.pending;
					o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
				}
				a !== 0 && sr(n, i, a);
			}
		}
		function ir(e, t, n, r) {
			kg[Ag++] = e, kg[Ag++] = t, kg[Ag++] = n, kg[Ag++] = r, jg |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
		}
		function ar(e, t, n, r) {
			return ir(e, t, n, r), cr(e);
		}
		function or(e, t) {
			return ir(e, null, null, t), cr(e);
		}
		function sr(e, t, n) {
			e.lanes |= n;
			var r = e.alternate;
			r !== null && (r.lanes |= n);
			for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & Dg || (i = !0)), e = a, a = a.return;
			return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - jp(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
		}
		function cr(e) {
			if (qx > Kx) throw Qx = qx = 0, $x = Jx = null, Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
			Qx > Zx && (Qx = 0, $x = null, console.error("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.")), e.alternate === null && e.flags & 4098 && Vl(e);
			for (var t = e, n = t.return; n !== null;) t.alternate === null && t.flags & 4098 && Vl(e), t = n, n = t.return;
			return t.tag === 3 ? t.stateNode : null;
		}
		function lr(e) {
			if (Ng === null) return e;
			var t = Ng(e);
			return t === void 0 ? e : t.current;
		}
		function ur(e) {
			if (Ng === null) return e;
			var t = Ng(e);
			return t === void 0 ? e != null && typeof e.render == "function" && (t = lr(e.render), e.render !== t) ? (t = {
				$$typeof: Pf,
				render: t
			}, e.displayName !== void 0 && (t.displayName = e.displayName), t) : e : t.current;
		}
		function dr(e, t) {
			if (Ng === null) return !1;
			var n = e.elementType;
			t = t.type;
			var r = !1, i = typeof t == "object" && t ? t.$$typeof : null;
			switch (e.tag) {
				case 1:
					typeof t == "function" && (r = !0);
					break;
				case 0:
					(typeof t == "function" || i === Rf) && (r = !0);
					break;
				case 11:
					(i === Pf || i === Rf) && (r = !0);
					break;
				case 14:
				case 15:
					(i === Lf || i === Rf) && (r = !0);
					break;
				default: return !1;
			}
			return !!(r && (e = Ng(n), e !== void 0 && e === Ng(t)));
		}
		function fr(e) {
			Ng !== null && typeof WeakSet == "function" && (Pg === null && (Pg = /* @__PURE__ */ new WeakSet()), Pg.add(e));
		}
		function pr(e, t, n) {
			do {
				var r = e, i = r.alternate, a = r.child, o = r.sibling, s = r.tag;
				r = r.type;
				var c = null;
				switch (s) {
					case 0:
					case 15:
					case 1:
						c = r;
						break;
					case 11: c = r.render;
				}
				if (Ng === null) throw Error("Expected resolveFamily to be set during hot reload.");
				var l = !1;
				if (r = !1, c !== null && (c = Ng(c), c !== void 0 && (n.has(c) ? r = !0 : t.has(c) && (s === 1 ? r = !0 : l = !0))), Pg !== null && (Pg.has(e) || i !== null && Pg.has(i)) && (r = !0), r && (e._debugNeedsRemount = !0), (r || l) && (i = or(e, 2), i !== null && Qc(i, e, 2)), a === null || r || pr(a, t, n), o === null) break;
				e = o;
			} while (1);
		}
		function mr(e, t, n, r) {
			this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null, this.actualDuration = -0, this.actualStartTime = -1.1, this.treeBaseDuration = this.selfBaseDuration = -0, this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, zg || typeof Object.preventExtensions != "function" || Object.preventExtensions(this);
		}
		function hr(e) {
			return e = e.prototype, !(!e || !e.isReactComponent);
		}
		function gr(e, t) {
			var n = e.alternate;
			switch (n === null ? (n = g(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n._debugOwner = e._debugOwner, n._debugStack = e._debugStack, n._debugTask = e._debugTask, n._debugHookTypes = e._debugHookTypes, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null, n.actualDuration = -0, n.actualStartTime = -1.1), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n.selfBaseDuration = e.selfBaseDuration, n.treeBaseDuration = e.treeBaseDuration, n._debugInfo = e._debugInfo, n._debugNeedsRemount = e._debugNeedsRemount, n.tag) {
				case 0:
				case 15:
					n.type = lr(e.type);
					break;
				case 1:
					n.type = lr(e.type);
					break;
				case 11: n.type = ur(e.type);
			}
			return n;
		}
		function _r(e, t) {
			e.flags &= 65011714;
			var n = e.alternate;
			return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, e.selfBaseDuration = n.selfBaseDuration, e.treeBaseDuration = n.treeBaseDuration), e;
		}
		function vr(e, t, n, r, i, a) {
			var o = 0, s = e;
			if (typeof e == "function") hr(e) && (o = 1), s = lr(s);
			else if (typeof e == "string") o = A(), o = Bd(e, n, o) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
			else a: switch (e) {
				case zf: return t = g(31, n, t, i), t.elementType = zf, t.lanes = a, t;
				case kf: return br(n.children, i, a, t);
				case Af:
					o = 8, i |= Ig, i |= Lg;
					break;
				case jf: return e = n, r = i, typeof e.id != "string" && console.error("Profiler must specify an \"id\" of type `string` as a prop. Received the type `%s` instead.", typeof e.id), t = g(12, e, t, r | q), t.elementType = jf, t.lanes = a, t.stateNode = {
					effectDuration: 0,
					passiveEffectDuration: 0
				}, t;
				case Ff: return t = g(13, n, t, i), t.elementType = Ff, t.lanes = a, t;
				case If: return t = g(19, n, t, i), t.elementType = If, t.lanes = a, t;
				default:
					if (typeof e == "object" && e) switch (e.$$typeof) {
						case Nf:
							o = 10;
							break a;
						case Mf:
							o = 9;
							break a;
						case Pf:
							o = 11, s = ur(s);
							break a;
						case Lf:
							o = 14;
							break a;
						case Rf:
							o = 16, s = null;
							break a;
					}
					s = "", (e === void 0 || typeof e == "object" && e && Object.keys(e).length === 0) && (s += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), e === null ? n = "null" : Uf(e) ? n = "array" : e !== void 0 && e.$$typeof === Df ? (n = "<" + (E(e.type) || "Unknown") + " />", s = " Did you accidentally export a JSX literal instead of a component?") : n = typeof e, (o = r ? ne(r) : null) && (s += "\n\nCheck the render method of `" + o + "`."), o = 29, n = Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (n + "." + s)), s = null;
			}
			return t = g(o, n, t, i), t.elementType = e, t.type = s, t.lanes = a, t._debugOwner = r, t;
		}
		function yr(e, t, n) {
			return t = vr(e.type, e.key, e.props, e._owner, t, n), t._debugOwner = e._owner, t._debugStack = e._debugStack, t._debugTask = e._debugTask, t;
		}
		function br(e, t, n, r) {
			return e = g(7, e, r, t), e.lanes = n, e;
		}
		function xr(e, t, n) {
			return e = g(6, e, null, t), e.lanes = n, e;
		}
		function Sr(e) {
			var t = g(18, null, null, K);
			return t.stateNode = e, t;
		}
		function Cr(e, t, n) {
			return t = g(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
				containerInfo: e.containerInfo,
				pendingChildren: null,
				implementation: e.implementation
			}, t;
		}
		function wr(e, t) {
			if (typeof e == "object" && e) {
				var n = Vg.get(e);
				return n === void 0 ? (t = {
					value: e,
					source: t,
					stack: he(t)
				}, Vg.set(e, t), t) : n;
			}
			return {
				value: e,
				source: t,
				stack: he(t)
			};
		}
		function Tr(e, t) {
			jr(), Hg[Ug++] = Gg, Hg[Ug++] = Wg, Wg = e, Gg = t;
		}
		function Er(e, t, n) {
			jr(), Kg[qg++] = Yg, Kg[qg++] = Xg, Kg[qg++] = Jg, Jg = e;
			var r = Yg;
			e = Xg;
			var i = 32 - jp(r) - 1;
			r &= ~(1 << i), n += 1;
			var a = 32 - jp(t) + i;
			if (30 < a) {
				var o = i - i % 5;
				a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Yg = 1 << 32 - jp(t) + i | n << i | r, Xg = a + e;
			} else Yg = 1 << a | n << i | r, Xg = e;
		}
		function Dr(e) {
			jr(), e.return !== null && (Tr(e, 1), Er(e, 1, 0));
		}
		function Or(e) {
			for (; e === Wg;) Wg = Hg[--Ug], Hg[Ug] = null, Gg = Hg[--Ug], Hg[Ug] = null;
			for (; e === Jg;) Jg = Kg[--qg], Kg[qg] = null, Xg = Kg[--qg], Kg[qg] = null, Yg = Kg[--qg], Kg[qg] = null;
		}
		function kr() {
			return jr(), Jg === null ? null : {
				id: Yg,
				overflow: Xg
			};
		}
		function Ar(e, t) {
			jr(), Kg[qg++] = Yg, Kg[qg++] = Xg, Kg[qg++] = Jg, Yg = t.id, Xg = t.overflow, Jg = e;
		}
		function jr() {
			$g || console.error("Expected to be hydrating. This is a bug in React. Please file an issue.");
		}
		function Mr(e, t) {
			if (e.return === null) {
				if (t_ === null) t_ = {
					fiber: e,
					children: [],
					serverProps: void 0,
					serverTail: [],
					distanceFromLeaf: t
				};
				else {
					if (t_.fiber !== e) throw Error("Saw multiple hydration diff roots in a pass. This is a bug in React.");
					t_.distanceFromLeaf > t && (t_.distanceFromLeaf = t);
				}
				return t_;
			}
			var n = Mr(e.return, t + 1).children;
			return 0 < n.length && n[n.length - 1].fiber === e ? (n = n[n.length - 1], n.distanceFromLeaf > t && (n.distanceFromLeaf = t), n) : (t = {
				fiber: e,
				children: [],
				serverProps: void 0,
				serverTail: [],
				distanceFromLeaf: t
			}, n.push(t), t);
		}
		function Nr() {
			$g && console.error("We should not be hydrating here. This is a bug in React. Please file a bug.");
		}
		function Pr(e, t) {
			e_ || (e = Mr(e, 0), e.serverProps = null, t !== null && (t = hd(t), e.serverTail.push(t)));
		}
		function Fr(e) {
			var t = 1 < arguments.length && arguments[1] !== void 0 ? arguments[1] : !1, n = "", r = t_;
			throw r !== null && (t_ = null, n = Pt(r)), Vr(wr(Error("Hydration failed because the server rendered " + (t ? "text" : "HTML") + " didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\nhttps://react.dev/link/hydration-mismatch" + n), e)), i_;
		}
		function Ir(e) {
			var t = e.stateNode, n = e.type, r = e.memoizedProps;
			switch (t[Hp] = e, t[Up] = r, pu(n, r), n) {
				case "dialog":
					H("cancel", t), H("close", t);
					break;
				case "iframe":
				case "object":
				case "embed":
					H("load", t);
					break;
				case "video":
				case "audio":
					for (n = 0; n < pS.length; n++) H(pS[n], t);
					break;
				case "source":
					H("error", t);
					break;
				case "img":
				case "image":
				case "link":
					H("error", t), H("load", t);
					break;
				case "details":
					H("toggle", t);
					break;
				case "input":
					Xe("input", r), H("invalid", t), lt(t, r), dt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
					break;
				case "option":
					pt(t, r);
					break;
				case "select":
					Xe("select", r), H("invalid", t), gt(t, r);
					break;
				case "textarea": Xe("textarea", r), H("invalid", t), _t(t, r), yt(t, r.value, r.defaultValue, r.children);
			}
			n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || yu(t.textContent, n) ? (r.popover != null && (H("beforetoggle", t), H("toggle", t)), r.onScroll != null && H("scroll", t), r.onScrollEnd != null && H("scrollend", t), r.onClick != null && (t.onclick = $t), t = !0) : t = !1, t || Fr(e, !0);
		}
		function Lr(e) {
			for (Zg = e.return; Zg;) switch (Zg.tag) {
				case 5:
				case 31:
				case 13:
					r_ = !1;
					return;
				case 27:
				case 3:
					r_ = !0;
					return;
				default: Zg = Zg.return;
			}
		}
		function Rr(e) {
			if (e !== Zg) return !1;
			if (!$g) return Lr(e), $g = !0, !1;
			var t = e.tag, n;
			if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || zu(e.type, e.memoizedProps)), n = !n), n && Qg) {
				for (n = Qg; n;) {
					var r = Mr(e, 0), i = hd(n);
					r.serverTail.push(i), n = i.type === "Suspense" ? _d(n) : md(n.nextSibling);
				}
				Fr(e);
			}
			if (Lr(e), t === 13) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				Qg = _d(e);
			} else if (t === 31) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				Qg = _d(e);
			} else t === 27 ? (t = Qg, Xu(e.type) ? (e = rC, rC = null, Qg = e) : Qg = t) : Qg = Zg ? md(e.stateNode.nextSibling) : null;
			return !0;
		}
		function zr() {
			Qg = Zg = null, e_ = $g = !1;
		}
		function Br() {
			var e = n_;
			return e !== null && (hx === null ? hx = e : hx.push.apply(hx, e), n_ = null), e;
		}
		function Vr(e) {
			n_ === null ? n_ = [e] : n_.push(e);
		}
		function Hr() {
			var e = t_;
			if (e !== null) {
				t_ = null;
				for (var t = Pt(e); 0 < e.children.length;) e = e.children[0];
				M(e.fiber, function() {
					console.error("A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\n%s%s", "https://react.dev/link/hydration-mismatch", t);
				});
			}
		}
		function Ur() {
			l_ = c_ = null, u_ = !1;
		}
		function Wr(e, t, n) {
			O(a_, t._currentValue, e), t._currentValue = n, O(o_, t._currentRenderer, e), t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== s_ && console.error("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = s_;
		}
		function Gr(e, t) {
			e._currentValue = a_.current;
			var n = o_.current;
			ie(o_, t), e._currentRenderer = n, ie(a_, t);
		}
		function Kr(e, t, n) {
			for (; e !== null;) {
				var r = e.alternate;
				if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
				e = e.return;
			}
			e !== n && console.error("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
		}
		function qr(e, t, n, r) {
			var i = e.child;
			for (i !== null && (i.return = e); i !== null;) {
				var a = i.dependencies;
				if (a !== null) {
					var o = i.child;
					a = a.firstContext;
					a: for (; a !== null;) {
						var s = a;
						a = i;
						for (var c = 0; c < t.length; c++) if (s.context === t[c]) {
							a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), Kr(a.return, n, e), r || (o = null);
							break a;
						}
						a = s.next;
					}
				} else if (i.tag === 18) {
					if (o = i.return, o === null) throw Error("We just came from a parent so we must have had a parent. This is a bug in React.");
					o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Kr(o, n, e), o = null;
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
		function Jr(e, t, n, r) {
			e = null;
			for (var i = t, a = !1; i !== null;) {
				if (!a) {
					if (i.flags & 524288) a = !0;
					else if (i.flags & 262144) break;
				}
				if (i.tag === 10) {
					var o = i.alternate;
					if (o === null) throw Error("Should have a current fiber. This is a bug in React.");
					if (o = o.memoizedProps, o !== null) {
						var s = i.type;
						Bh(i.pendingProps.value, o.value) || (e === null ? e = [s] : e.push(s));
					}
				} else if (i === Qf.current) {
					if (o = i.alternate, o === null) throw Error("Should have a current fiber. This is a bug in React.");
					o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [xC] : e.push(xC));
				}
				i = i.return;
			}
			e !== null && qr(t, e, n, r), t.flags |= 262144;
		}
		function Yr(e) {
			for (e = e.firstContext; e !== null;) {
				if (!Bh(e.context._currentValue, e.memoizedValue)) return !0;
				e = e.next;
			}
			return !1;
		}
		function Xr(e) {
			c_ = e, l_ = null, e = e.dependencies, e !== null && (e.firstContext = null);
		}
		function Zr(e) {
			return u_ && console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."), $r(c_, e);
		}
		function Qr(e, t) {
			return c_ === null && Xr(e), $r(e, t);
		}
		function $r(e, t) {
			var n = t._currentValue;
			if (t = {
				context: t,
				memoizedValue: n,
				next: null
			}, l_ === null) {
				if (e === null) throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
				l_ = t, e.dependencies = {
					lanes: 0,
					firstContext: t,
					_debugThenableState: null
				}, e.flags |= 524288;
			} else l_ = l_.next = t;
			return n;
		}
		function ei() {
			return {
				controller: new d_(),
				data: /* @__PURE__ */ new Map(),
				refCount: 0
			};
		}
		function ti(e) {
			e.controller.signal.aborted && console.warn("A cache instance was retained after it was already freed. This likely indicates a bug in React."), e.refCount++;
		}
		function ni(e) {
			e.refCount--, 0 > e.refCount && console.warn("A cache instance was released after it was already freed. This likely indicates a bug in React."), e.refCount === 0 && f_(p_, function() {
				e.controller.abort();
			});
		}
		function ri(e, t, n) {
			e & 127 ? 0 > k_ && (k_ = h_(), A_ = g_(t), M_ = t, n != null && (N_ = D(n)), (Ub & (Pb | Fb)) !== Nb && (D_ = !0, j_ = __), e = Hu(), t = Vu(), e !== I_ || t !== F_ ? I_ = -1.1 : t !== null && (j_ = __), P_ = e, F_ = t) : e & 4194048 && 0 > B_ && (B_ = h_(), H_ = g_(t), U_ = t, n != null && (W_ = D(n)), 0 > z_) && (e = Hu(), t = Vu(), (e !== q_ || t !== K_) && (q_ = -1.1), G_ = e, K_ = t);
		}
		function ii(e) {
			if (0 > k_) {
				k_ = h_(), A_ = e._debugTask == null ? null : e._debugTask, (Ub & (Pb | Fb)) !== Nb && (j_ = __);
				var t = Hu(), n = Vu();
				t !== I_ || n !== F_ ? I_ = -1.1 : n !== null && (j_ = __), P_ = t, F_ = n;
			}
			0 > B_ && (B_ = h_(), H_ = e._debugTask == null ? null : e._debugTask, 0 > z_) && (e = Hu(), t = Vu(), (e !== q_ || t !== K_) && (q_ = -1.1), G_ = e, K_ = t);
		}
		function ai() {
			var e = w_;
			return w_ = 0, e;
		}
		function oi(e) {
			var t = w_;
			return w_ = e, t;
		}
		function si(e) {
			var t = w_;
			return w_ += e, t;
		}
		function ci() {
			Y = J = -1.1;
		}
		function li() {
			var e = J;
			return J = -1.1, e;
		}
		function ui(e) {
			0 <= e && (J = e);
		}
		function di() {
			var e = T_;
			return T_ = -0, e;
		}
		function fi(e) {
			0 <= e && (T_ = e);
		}
		function pi() {
			var e = E_;
			return E_ = null, e;
		}
		function mi() {
			var e = D_;
			return D_ = !1, e;
		}
		function hi(e) {
			C_ = h_(), 0 > e.actualStartTime && (e.actualStartTime = C_);
		}
		function gi(e) {
			if (0 <= C_) {
				var t = h_() - C_;
				e.actualDuration += t, e.selfBaseDuration = t, C_ = -1;
			}
		}
		function _i(e) {
			if (0 <= C_) {
				var t = h_() - C_;
				e.actualDuration += t, C_ = -1;
			}
		}
		function vi() {
			if (0 <= C_) {
				var e = h_(), t = e - C_;
				C_ = -1, w_ += t, T_ += t, Y = e;
			}
		}
		function yi(e) {
			E_ === null && (E_ = []), E_.push(e), S_ === null && (S_ = []), S_.push(e);
		}
		function bi() {
			C_ = h_(), 0 > J && (J = C_);
		}
		function xi(e) {
			for (var t = e.child; t;) e.actualDuration += t.actualDuration, t = t.sibling;
		}
		function Si(e, t) {
			if (rv === null) {
				var n = rv = [];
				iv = 0, av = $l(), ov = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return iv++, t.then(Ci, Ci), t;
		}
		function Ci() {
			if (--iv === 0 && (-1 < B_ || (z_ = -1.1), rv !== null)) {
				ov !== null && (ov.status = "fulfilled");
				var e = rv;
				rv = null, av = 0, ov = null;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
		}
		function wi(e, t) {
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
		function Ti() {
			var e = cv.current;
			return e === null ? Wb.pooledCache : e;
		}
		function Ei(e, t) {
			t === null ? O(cv, cv.current, e) : O(cv, t.pool, e);
		}
		function Di() {
			var e = Ti();
			return e === null ? null : {
				parent: m_._currentValue,
				pool: e
			};
		}
		function Oi() {
			return {
				didWarnAboutUncachedPromise: !1,
				thenables: []
			};
		}
		function ki(e) {
			return e = e.status, e === "fulfilled" || e === "rejected";
		}
		function Ai(e, t, n) {
			G.actQueue !== null && (G.didUsePromise = !0);
			var r = e.thenables;
			if (n = r[n], n === void 0 ? r.push(t) : n !== t && (e.didWarnAboutUncachedPromise || (e.didWarnAboutUncachedPromise = !0, console.error("A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.")), t.then($t, $t), t = n), t._debugInfo === void 0) {
				e = performance.now(), r = t.displayName;
				var i = {
					name: typeof r == "string" ? r : "Promise",
					start: e,
					end: e,
					value: t
				};
				t._debugInfo = [{ awaited: i }], t.status !== "fulfilled" && t.status !== "rejected" && (e = function() {
					i.end = performance.now();
				}, t.then(e, e));
			}
			switch (t.status) {
				case "fulfilled": return t.value;
				case "rejected": throw e = t.reason, Ni(e), e;
				default:
					if (typeof t.status == "string") t.then($t, $t);
					else {
						if (e = Wb, e !== null && 100 < e.shellSuspendCounter) throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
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
						case "rejected": throw e = t.reason, Ni(e), e;
					}
					throw Vv = t, Hv = !0, Lv;
			}
		}
		function ji(e) {
			try {
				return Iv(e);
			} catch (e) {
				throw typeof e == "object" && e && typeof e.then == "function" ? (Vv = e, Hv = !0, Lv) : e;
			}
		}
		function Mi() {
			if (Vv === null) throw Error("Expected a suspended thenable. This is a bug in React. Please file an issue.");
			var e = Vv;
			return Vv = null, Hv = !1, e;
		}
		function Ni(e) {
			if (e === Lv || e === zv) throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
		}
		function Pi(e) {
			var t = X;
			return e != null && (X = t === null ? e : t.concat(e)), t;
		}
		function Fi() {
			var e = X;
			if (e != null) {
				for (var t = e.length - 1; 0 <= t; t--) if (e[t].name != null) {
					var n = e[t].debugTask;
					if (n != null) return n;
				}
			}
			return null;
		}
		function Ii(e, t, n) {
			for (var r = Object.keys(e.props), i = 0; i < r.length; i++) {
				var a = r[i];
				if (a !== "children" && a !== "key") {
					t === null && (t = yr(e, n.mode, 0), t._debugInfo = X, t.return = n), M(t, function(e) {
						console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", e);
					}, a);
					break;
				}
			}
		}
		function Li(e) {
			var t = Wv;
			return Wv += 1, Uv === null && (Uv = Oi()), Ai(Uv, e, t);
		}
		function Ri(e, t) {
			t = t.props.ref, e.ref = t === void 0 ? null : t;
		}
		function zi(e, t) {
			throw t.$$typeof === Ef ? Error("A React Element from an older version of React was rendered. This is not supported. It can happen if:\n- Multiple copies of the \"react\" package is used.\n- A library pre-bundled an old copy of \"react\" or \"react/jsx-runtime\".\n- A compiler tries to \"inline\" JSX instead of using the runtime.") : (e = Object.prototype.toString.call(t), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."));
		}
		function Bi(e, t) {
			var n = Fi();
			n === null ? zi(e, t) : n.run(zi.bind(null, e, t));
		}
		function Vi(e, t) {
			var n = D(e) || "Component";
			Jv[n] || (Jv[n] = !0, t = t.displayName || t.name || "Component", e.tag === 3 ? console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  root.render(%s)", t, t, t) : console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  <%s>{%s}</%s>", t, t, n, t, n));
		}
		function Hi(e, t) {
			var n = Fi();
			n === null ? Vi(e, t) : n.run(Vi.bind(null, e, t));
		}
		function Ui(e, t) {
			var n = D(e) || "Component";
			Yv[n] || (Yv[n] = !0, t = String(t), e.tag === 3 ? console.error("Symbols are not valid as a React child.\n  root.render(%s)", t) : console.error("Symbols are not valid as a React child.\n  <%s>%s</%s>", n, t, n));
		}
		function Wi(e, t) {
			var n = Fi();
			n === null ? Ui(e, t) : n.run(Ui.bind(null, e, t));
		}
		function Gi(e) {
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
				return e = gr(e, t), e.index = 0, e.sibling = null, e;
			}
			function a(t, n, r) {
				return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
			}
			function o(t) {
				return e && t.alternate === null && (t.flags |= 67108866), t;
			}
			function s(e, t, n, r) {
				return t === null || t.tag !== 6 ? (t = xr(n, e.mode, r), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = X, t) : (t = i(t, n), t.return = e, t._debugInfo = X, t);
			}
			function c(e, t, n, r) {
				var a = n.type;
				return a === kf ? (t = u(e, t, n.props.children, r, n.key), Ii(n, t, e), t) : t !== null && (t.elementType === a || dr(t, n) || typeof a == "object" && a && a.$$typeof === Rf && ji(a) === t.type) ? (t = i(t, n.props), Ri(t, n), t.return = e, t._debugOwner = n._owner, t._debugInfo = X, t) : (t = yr(n, e.mode, r), Ri(t, n), t.return = e, t._debugInfo = X, t);
			}
			function l(e, t, n, r) {
				return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Cr(n, e.mode, r), t.return = e, t._debugInfo = X, t) : (t = i(t, n.children || []), t.return = e, t._debugInfo = X, t);
			}
			function u(e, t, n, r, a) {
				return t === null || t.tag !== 7 ? (t = br(n, e.mode, r, a), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = X, t) : (t = i(t, n), t.return = e, t._debugInfo = X, t);
			}
			function d(e, t, n) {
				if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = xr("" + t, e.mode, n), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = X, t;
				if (typeof t == "object" && t) {
					switch (t.$$typeof) {
						case Df: return n = yr(t, e.mode, n), Ri(n, t), n.return = e, e = Pi(t._debugInfo), n._debugInfo = X, X = e, n;
						case Of: return t = Cr(t, e.mode, n), t.return = e, t._debugInfo = X, t;
						case Rf:
							var r = Pi(t._debugInfo);
							return t = ji(t), e = d(e, t, n), X = r, e;
					}
					if (Uf(t) || te(t)) return n = br(t, e.mode, n, null), n.return = e, n._debugOwner = e, n._debugTask = e._debugTask, e = Pi(t._debugInfo), n._debugInfo = X, X = e, n;
					if (typeof t.then == "function") return r = Pi(t._debugInfo), e = d(e, Li(t), n), X = r, e;
					if (t.$$typeof === Nf) return d(e, Qr(e, t), n);
					Bi(e, t);
				}
				return typeof t == "function" && Hi(e, t), typeof t == "symbol" && Wi(e, t), null;
			}
			function f(e, t, n, r) {
				var i = t === null ? null : t.key;
				if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? s(e, t, "" + n, r) : null;
				if (typeof n == "object" && n) {
					switch (n.$$typeof) {
						case Df: return n.key === i ? (i = Pi(n._debugInfo), e = c(e, t, n, r), X = i, e) : null;
						case Of: return n.key === i ? l(e, t, n, r) : null;
						case Rf: return i = Pi(n._debugInfo), n = ji(n), e = f(e, t, n, r), X = i, e;
					}
					if (Uf(n) || te(n)) return i === null ? (i = Pi(n._debugInfo), e = u(e, t, n, r, null), X = i, e) : null;
					if (typeof n.then == "function") return i = Pi(n._debugInfo), e = f(e, t, Li(n), r), X = i, e;
					if (n.$$typeof === Nf) return f(e, t, Qr(e, n), r);
					Bi(e, n);
				}
				return typeof n == "function" && Hi(e, n), typeof n == "symbol" && Wi(e, n), null;
			}
			function p(e, t, n, r, i) {
				if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, s(t, e, "" + r, i);
				if (typeof r == "object" && r) {
					switch (r.$$typeof) {
						case Df: return n = e.get(r.key === null ? n : r.key) || null, e = Pi(r._debugInfo), t = c(t, n, r, i), X = e, t;
						case Of: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
						case Rf:
							var a = Pi(r._debugInfo);
							return r = ji(r), t = p(e, t, n, r, i), X = a, t;
					}
					if (Uf(r) || te(r)) return n = e.get(n) || null, e = Pi(r._debugInfo), t = u(t, n, r, i, null), X = e, t;
					if (typeof r.then == "function") return a = Pi(r._debugInfo), t = p(e, t, n, Li(r), i), X = a, t;
					if (r.$$typeof === Nf) return p(e, t, n, Qr(t, r), i);
					Bi(t, r);
				}
				return typeof r == "function" && Hi(t, r), typeof r == "symbol" && Wi(t, r), null;
			}
			function h(e, t, n, r) {
				if (typeof n != "object" || !n) return r;
				switch (n.$$typeof) {
					case Df:
					case Of:
						m(e, t, n);
						var i = n.key;
						if (typeof i != "string") break;
						if (r === null) {
							r = /* @__PURE__ */ new Set(), r.add(i);
							break;
						}
						if (!r.has(i)) {
							r.add(i);
							break;
						}
						M(t, function() {
							console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", i);
						});
						break;
					case Rf: n = ji(n), h(e, t, n, r);
				}
				return r;
			}
			function _(i, o, s, c) {
				for (var l = null, u = null, m = null, g = o, _ = o = 0, v = null; g !== null && _ < s.length; _++) {
					g.index > _ ? (v = g, g = null) : v = g.sibling;
					var y = f(i, g, s[_], c);
					if (y === null) {
						g === null && (g = v);
						break;
					}
					l = h(i, y, s[_], l), e && g && y.alternate === null && t(i, g), o = a(y, o, _), m === null ? u = y : m.sibling = y, m = y, g = v;
				}
				if (_ === s.length) return n(i, g), $g && Tr(i, _), u;
				if (g === null) {
					for (; _ < s.length; _++) g = d(i, s[_], c), g !== null && (l = h(i, g, s[_], l), o = a(g, o, _), m === null ? u = g : m.sibling = g, m = g);
					return $g && Tr(i, _), u;
				}
				for (g = r(g); _ < s.length; _++) v = p(g, i, _, s[_], c), v !== null && (l = h(i, v, s[_], l), e && v.alternate !== null && g.delete(v.key === null ? _ : v.key), o = a(v, o, _), m === null ? u = v : m.sibling = v, m = v);
				return e && g.forEach(function(e) {
					return t(i, e);
				}), $g && Tr(i, _), u;
			}
			function v(i, o, s, c) {
				if (s == null) throw Error("An iterable object provided no iterator.");
				for (var l = null, u = null, m = o, g = o = 0, _ = null, v = null, y = s.next(); m !== null && !y.done; g++, y = s.next()) {
					m.index > g ? (_ = m, m = null) : _ = m.sibling;
					var b = f(i, m, y.value, c);
					if (b === null) {
						m === null && (m = _);
						break;
					}
					v = h(i, b, y.value, v), e && m && b.alternate === null && t(i, m), o = a(b, o, g), u === null ? l = b : u.sibling = b, u = b, m = _;
				}
				if (y.done) return n(i, m), $g && Tr(i, g), l;
				if (m === null) {
					for (; !y.done; g++, y = s.next()) m = d(i, y.value, c), m !== null && (v = h(i, m, y.value, v), o = a(m, o, g), u === null ? l = m : u.sibling = m, u = m);
					return $g && Tr(i, g), l;
				}
				for (m = r(m); !y.done; g++, y = s.next()) _ = p(m, i, g, y.value, c), _ !== null && (v = h(i, _, y.value, v), e && _.alternate !== null && m.delete(_.key === null ? g : _.key), o = a(_, o, g), u === null ? l = _ : u.sibling = _, u = _);
				return e && m.forEach(function(e) {
					return t(i, e);
				}), $g && Tr(i, g), l;
			}
			function y(e, r, a, s) {
				if (typeof a == "object" && a && a.type === kf && a.key === null && (Ii(a, null, e), a = a.props.children), typeof a == "object" && a) {
					switch (a.$$typeof) {
						case Df:
							var c = Pi(a._debugInfo);
							a: {
								for (var l = a.key; r !== null;) {
									if (r.key === l) {
										if (l = a.type, l === kf) {
											if (r.tag === 7) {
												n(e, r.sibling), s = i(r, a.props.children), s.return = e, s._debugOwner = a._owner, s._debugInfo = X, Ii(a, s, e), e = s;
												break a;
											}
										} else if (r.elementType === l || dr(r, a) || typeof l == "object" && l && l.$$typeof === Rf && ji(l) === r.type) {
											n(e, r.sibling), s = i(r, a.props), Ri(s, a), s.return = e, s._debugOwner = a._owner, s._debugInfo = X, e = s;
											break a;
										}
										n(e, r);
										break;
									} else t(e, r);
									r = r.sibling;
								}
								a.type === kf ? (s = br(a.props.children, e.mode, s, a.key), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = X, Ii(a, s, e), e = s) : (s = yr(a, e.mode, s), Ri(s, a), s.return = e, s._debugInfo = X, e = s);
							}
							return e = o(e), X = c, e;
						case Of:
							a: {
								for (c = a, a = c.key; r !== null;) {
									if (r.key === a) if (r.tag === 4 && r.stateNode.containerInfo === c.containerInfo && r.stateNode.implementation === c.implementation) {
										n(e, r.sibling), s = i(r, c.children || []), s.return = e, e = s;
										break a;
									} else {
										n(e, r);
										break;
									}
									else t(e, r);
									r = r.sibling;
								}
								s = Cr(c, e.mode, s), s.return = e, e = s;
							}
							return o(e);
						case Rf: return c = Pi(a._debugInfo), a = ji(a), e = y(e, r, a, s), X = c, e;
					}
					if (Uf(a)) return c = Pi(a._debugInfo), e = _(e, r, a, s), X = c, e;
					if (te(a)) {
						if (c = Pi(a._debugInfo), l = te(a), typeof l != "function") throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
						var u = l.call(a);
						return u === a ? (e.tag !== 0 || Object.prototype.toString.call(e.type) !== "[object GeneratorFunction]" || Object.prototype.toString.call(u) !== "[object Generator]") && (Kv || console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."), Kv = !0) : a.entries !== l || Gv || (console.error("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), Gv = !0), e = v(e, r, u, s), X = c, e;
					}
					if (typeof a.then == "function") return c = Pi(a._debugInfo), e = y(e, r, Li(a), s), X = c, e;
					if (a.$$typeof === Nf) return y(e, r, Qr(e, a), s);
					Bi(e, a);
				}
				return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (c = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), s = i(r, c), s.return = e, e = s) : (n(e, r), s = xr(c, e.mode, s), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = X, e = s), o(e)) : (typeof a == "function" && Hi(e, a), typeof a == "symbol" && Wi(e, a), n(e, r));
			}
			return function(e, t, n, r) {
				var i = X;
				X = null;
				try {
					Wv = 0;
					var a = y(e, t, n, r);
					return Uv = null, a;
				} catch (t) {
					if (t === Lv || t === zv) throw t;
					var o = g(29, t, null, e.mode);
					o.lanes = r, o.return = e;
					var s = o._debugInfo = X;
					if (o._debugOwner = e._debugOwner, o._debugTask = e._debugTask, s != null) {
						for (var c = s.length - 1; 0 <= c; c--) if (typeof s[c].stack == "string") {
							o._debugOwner = s[c], o._debugTask = s[c].debugTask;
							break;
						}
					}
					return o;
				} finally {
					X = i;
				}
			};
		}
		function Ki(e, t) {
			var n = Uf(e);
			return e = !n && typeof te(e) == "function", n || e ? (n = n ? "array" : "iterable", console.error("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", n, t, n), !1) : !0;
		}
		function qi(e) {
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
		function Ji(e, t) {
			e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
				baseState: e.baseState,
				firstBaseUpdate: e.firstBaseUpdate,
				lastBaseUpdate: e.lastBaseUpdate,
				shared: e.shared,
				callbacks: null
			});
		}
		function Yi(e) {
			return {
				lane: e,
				tag: Qv,
				payload: null,
				callback: null,
				next: null
			};
		}
		function Xi(e, t, n) {
			var r = e.updateQueue;
			if (r === null) return null;
			if (r = r.shared, iy === r && !ry) {
				var i = D(e);
				console.error("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.\n\nPlease update the following component: %s", i), ry = !0;
			}
			return (Ub & Pb) === Nb ? (ir(e, r, t, n), cr(e)) : (i = r.pending, i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = cr(e), sr(e, null, n), t);
		}
		function Zi(e, t, n) {
			if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, Pe(e, n);
			}
		}
		function Qi(e, t) {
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
		function $i() {
			if (ay) {
				var e = ov;
				if (e !== null) throw e;
			}
		}
		function ea(e, t, n, r) {
			ay = !1;
			var i = e.updateQueue;
			ny = !1, iy = i.shared;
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
					if (p ? ($ & f) === f : (r & f) === f) {
						f !== 0 && f === av && (ay = !0), u !== null && (u = u.next = {
							lane: 0,
							tag: s.tag,
							payload: s.payload,
							callback: null,
							next: null
						});
						a: {
							f = e;
							var m = s, h = t, g = n;
							switch (m.tag) {
								case $v:
									if (m = m.payload, typeof m == "function") {
										u_ = !0;
										var _ = m.call(g, d, h);
										if (f.mode & Ig) {
											F(!0);
											try {
												m.call(g, d, h);
											} finally {
												F(!1);
											}
										}
										u_ = !1, d = _;
										break a;
									}
									d = m;
									break a;
								case ty: f.flags = f.flags & -65537 | 128;
								case Qv:
									if (_ = m.payload, typeof _ == "function") {
										if (u_ = !0, m = _.call(g, d, h), f.mode & Ig) {
											F(!0);
											try {
												_.call(g, d, h);
											} finally {
												F(!1);
											}
										}
										u_ = !1;
									} else m = _;
									if (m == null) break a;
									d = W({}, d, m);
									break a;
								case ey: ny = !0;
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
				u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), lx |= o, e.lanes = o, e.memoizedState = d;
			}
			iy = null;
		}
		function ta(e, t) {
			if (typeof e != "function") throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + e);
			e.call(t);
		}
		function na(e, t) {
			var n = e.shared.hiddenCallbacks;
			if (n !== null) for (e.shared.hiddenCallbacks = null, e = 0; e < n.length; e++) ta(n[e], t);
		}
		function ra(e, t) {
			var n = e.callbacks;
			if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) ta(n[e], t);
		}
		function ia(e, t) {
			var n = sx;
			O(sy, n, e), O(oy, t, e), sx = n | t.baseLanes;
		}
		function aa(e) {
			O(sy, sx, e), O(oy, oy.current, e);
		}
		function oa(e) {
			sx = sy.current, ie(oy, e), ie(sy, e);
		}
		function sa(e) {
			var t = e.alternate;
			O(fy, fy.current & uy, e), O(cy, e, e), ly === null && (t === null || oy.current !== null || t.memoizedState !== null) && (ly = e);
		}
		function ca(e) {
			O(fy, fy.current, e), O(cy, e, e), ly === null && (ly = e);
		}
		function la(e) {
			e.tag === 22 ? (O(fy, fy.current, e), O(cy, e, e), ly === null && (ly = e)) : ua(e);
		}
		function ua(e) {
			O(fy, fy.current, e), O(cy, cy.current, e);
		}
		function da(e) {
			ie(cy, e), ly === e && (ly = null), ie(fy, e);
		}
		function fa(e) {
			for (var t = e; t !== null;) {
				if (t.tag === 13) {
					var n = t.memoizedState;
					if (n !== null && (n = n.dehydrated, n === null || dd(n) || fd(n))) return t;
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
		function R() {
			var e = Q;
			Py === null ? Py = [e] : Py.push(e);
		}
		function z() {
			var e = Q;
			if (Py !== null && (Fy++, Py[Fy] !== e)) {
				var t = D(Z);
				if (!yy.has(t) && (yy.add(t), Py !== null)) {
					for (var n = "", r = 0; r <= Fy; r++) {
						var i = Py[r], a = r === Fy ? e : i;
						for (i = r + 1 + ". " + i; 30 > i.length;) i += " ";
						i += a + "\n", n += i;
					}
					console.error("React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks\n\n   Previous render            Next render\n   ------------------------------------------------------\n%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n", t, n);
				}
			}
		}
		function pa(e) {
			e == null || Uf(e) || console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", Q, typeof e);
		}
		function ma() {
			var e = D(Z);
			Sy.has(e) || (Sy.add(e), console.error("ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.", e));
		}
		function ha() {
			throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.");
		}
		function ga(e, t) {
			if (Iy) return !1;
			if (t === null) return console.error("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", Q), !1;
			e.length !== t.length && console.error("The final argument passed to %s changed size between renders. The order and size of this array must remain constant.\n\nPrevious: %s\nIncoming: %s", Q, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
			for (var n = 0; n < t.length && n < e.length; n++) if (!Bh(e[n], t[n])) return !1;
			return !0;
		}
		function _a(e, t, n, r, i, a) {
			Cy = a, Z = t, Py = e === null ? null : e._debugHookTypes, Fy = -1, Iy = e !== null && e.type !== t.type, (Object.prototype.toString.call(n) === "[object AsyncFunction]" || Object.prototype.toString.call(n) === "[object AsyncGeneratorFunction]") && (a = D(Z), xy.has(a) || (xy.add(a), console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.", a === null ? "An unknown Component" : "<" + a + ">"))), t.memoizedState = null, t.updateQueue = null, t.lanes = 0, G.H = e !== null && e.memoizedState !== null ? By : Py === null ? Ry : zy, Oy = a = (t.mode & Ig) !== K;
			var o = bv(n, r, i);
			if (Oy = !1, Dy && (o = ya(t, n, r, i)), a) {
				F(!0);
				try {
					o = ya(t, n, r, i);
				} finally {
					F(!1);
				}
			}
			return va(e, t), o;
		}
		function va(e, t) {
			t._debugHookTypes = Py, t.dependencies === null ? jy !== null && (t.dependencies = {
				lanes: 0,
				firstContext: null,
				_debugThenableState: jy
			}) : t.dependencies._debugThenableState = jy, G.H = Ly;
			var n = wy !== null && wy.next !== null;
			if (Cy = 0, Py = Q = Ty = wy = Z = null, Fy = -1, e !== null && (e.flags & 65011712) != (t.flags & 65011712) && console.error("Internal React error: Expected static flag was missing. Please notify the React team."), Ey = !1, Ay = 0, jy = null, n) throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
			e === null || ob || (e = e.dependencies, e !== null && Yr(e) && (ob = !0)), Hv ? (Hv = !1, e = !0) : e = !1, e && (t = D(t) || "Unknown", by.has(t) || xy.has(t) || (by.add(t), console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.")));
		}
		function ya(e, t, n, r) {
			Z = e;
			var i = 0;
			do {
				if (Dy && (jy = null), Ay = 0, Dy = !1, i >= Ny) throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
				if (i += 1, Iy = !1, Ty = wy = null, e.updateQueue != null) {
					var a = e.updateQueue;
					a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
				}
				Fy = -1, G.H = Vy, a = bv(t, n, r);
			} while (Dy);
			return a;
		}
		function ba() {
			var e = G.H, t = e.useState()[0];
			return t = typeof t.then == "function" ? Da(t) : t, e = e.useState()[0], (wy === null ? null : wy.memoizedState) !== e && (Z.flags |= 1024), t;
		}
		function xa() {
			var e = ky !== 0;
			return ky = 0, e;
		}
		function Sa(e, t, n) {
			t.updateQueue = e.updateQueue, t.flags = (t.mode & Lg) === K ? t.flags & -2053 : t.flags & -402655237, e.lanes &= ~n;
		}
		function Ca(e) {
			if (Ey) {
				for (e = e.memoizedState; e !== null;) {
					var t = e.queue;
					t !== null && (t.pending = null), e = e.next;
				}
				Ey = !1;
			}
			Cy = 0, Py = Ty = wy = Z = null, Fy = -1, Q = null, Dy = !1, Ay = ky = 0, jy = null;
		}
		function wa() {
			var e = {
				memoizedState: null,
				baseState: null,
				baseQueue: null,
				queue: null,
				next: null
			};
			return Ty === null ? Z.memoizedState = Ty = e : Ty = Ty.next = e, Ty;
		}
		function Ta() {
			if (wy === null) {
				var e = Z.alternate;
				e = e === null ? null : e.memoizedState;
			} else e = wy.next;
			var t = Ty === null ? Z.memoizedState : Ty.next;
			if (t !== null) Ty = t, wy = e;
			else {
				if (e === null) throw Z.alternate === null ? Error("Update hook called on initial render. This is likely a bug in React. Please file an issue.") : Error("Rendered more hooks than during the previous render.");
				wy = e, e = {
					memoizedState: wy.memoizedState,
					baseState: wy.baseState,
					baseQueue: wy.baseQueue,
					queue: wy.queue,
					next: null
				}, Ty === null ? Z.memoizedState = Ty = e : Ty = Ty.next = e;
			}
			return Ty;
		}
		function Ea() {
			return {
				lastEffect: null,
				events: null,
				stores: null,
				memoCache: null
			};
		}
		function Da(e) {
			var t = Ay;
			return Ay += 1, jy === null && (jy = Oi()), e = Ai(jy, e, t), t = Z, (Ty === null ? t.memoizedState : Ty.next) === null && (t = t.alternate, G.H = t !== null && t.memoizedState !== null ? By : Ry), e;
		}
		function Oa(e) {
			if (typeof e == "object" && e) {
				if (typeof e.then == "function") return Da(e);
				if (e.$$typeof === Nf) return Zr(e);
			}
			throw Error("An unsupported type was passed to use(): " + String(e));
		}
		function ka(e) {
			var t = null, n = Z.updateQueue;
			if (n !== null && (t = n.memoCache), t == null) {
				var r = Z.alternate;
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
			}, n === null && (n = Ea(), Z.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0 || Iy) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Bf;
			else n.length !== e && console.error("Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.", n.length, e);
			return t.index++, n;
		}
		function Aa(e, t) {
			return typeof t == "function" ? t(e) : t;
		}
		function ja(e, t, n) {
			var r = wa();
			if (n !== void 0) {
				var i = n(t);
				if (Oy) {
					F(!0);
					try {
						n(t);
					} finally {
						F(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = zo.bind(null, Z, e), [r.memoizedState, e];
		}
		function Ma(e) {
			return Na(Ta(), wy, e);
		}
		function Na(e, t, n) {
			var r = e.queue;
			if (r === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			r.lastRenderedReducer = n;
			var i = e.baseQueue, a = r.pending;
			if (a !== null) {
				if (i !== null) {
					var o = i.next;
					i.next = a.next, a.next = o;
				}
				t.baseQueue !== i && console.error("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."), t.baseQueue = i = a, r.pending = null;
			}
			if (a = e.baseState, i === null) e.memoizedState = a;
			else {
				t = i.next;
				var s = o = null, c = null, l = t, u = !1;
				do {
					var d = l.lane & -536870913;
					if (d === l.lane ? (Cy & d) === d : ($ & d) === d) {
						var f = l.revertLane;
						if (f === 0) c !== null && (c = c.next = {
							lane: 0,
							revertLane: 0,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}), d === av && (u = !0);
						else if ((Cy & f) === f) {
							l = l.next, f === av && (u = !0);
							continue;
						} else d = {
							lane: 0,
							revertLane: l.revertLane,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}, c === null ? (s = c = d, o = a) : c = c.next = d, Z.lanes |= f, lx |= f;
						d = l.action, Oy && n(a, d), a = l.hasEagerState ? l.eagerState : n(a, d);
					} else f = {
						lane: d,
						revertLane: l.revertLane,
						gesture: l.gesture,
						action: l.action,
						hasEagerState: l.hasEagerState,
						eagerState: l.eagerState,
						next: null
					}, c === null ? (s = c = f, o = a) : c = c.next = f, Z.lanes |= d, lx |= d;
					l = l.next;
				} while (l !== null && l !== t);
				if (c === null ? o = a : c.next = s, !Bh(a, e.memoizedState) && (ob = !0, u && (n = ov, n !== null))) throw n;
				e.memoizedState = a, e.baseState = o, e.baseQueue = c, r.lastRenderedState = a;
			}
			return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
		}
		function Pa(e) {
			var t = Ta(), n = t.queue;
			if (n === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			n.lastRenderedReducer = e;
			var r = n.dispatch, i = n.pending, a = t.memoizedState;
			if (i !== null) {
				n.pending = null;
				var o = i = i.next;
				do
					a = e(a, o.action), o = o.next;
				while (o !== i);
				Bh(a, t.memoizedState) || (ob = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
			}
			return [a, r];
		}
		function Fa(e, t, n) {
			var r = Z, i = wa();
			if ($g) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				var a = n();
				vy || a === n() || (console.error("The result of getServerSnapshot should be cached to avoid an infinite loop"), vy = !0);
			} else {
				if (a = t(), vy || (n = t(), Bh(a, n) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), vy = !0)), Wb === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				$ & 127 || La(r, t, a);
			}
			return i.memoizedState = a, n = {
				value: a,
				getSnapshot: t
			}, i.queue = n, uo(za.bind(null, r, n, e), [e]), r.flags |= 2048, oo(my | _y, { destroy: void 0 }, Ra.bind(null, r, n, a, t), null), a;
		}
		function Ia(e, t, n) {
			var r = Z, i = Ta(), a = $g;
			if (a) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				n = n();
			} else if (n = t(), !vy) {
				var o = t();
				Bh(n, o) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), vy = !0);
			}
			if ((o = !Bh((wy || i).memoizedState, n)) && (i.memoizedState = n, ob = !0), i = i.queue, lo(2048, _y, za.bind(null, r, i, e), [e]), i.getSnapshot !== t || o || Ty !== null && Ty.memoizedState.tag & my) {
				if (r.flags |= 2048, oo(my | _y, { destroy: void 0 }, Ra.bind(null, r, i, n, t), null), Wb === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				a || Cy & 127 || La(r, t, n);
			}
			return n;
		}
		function La(e, t, n) {
			e.flags |= 16384, e = {
				getSnapshot: t,
				value: n
			}, t = Z.updateQueue, t === null ? (t = Ea(), Z.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
		}
		function Ra(e, t, n, r) {
			t.value = n, t.getSnapshot = r, Ba(t) && Va(e);
		}
		function za(e, t, n) {
			return n(function() {
				Ba(t) && (ri(2, "updateSyncExternalStore()", e), Va(e));
			});
		}
		function Ba(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !Bh(e, n);
			} catch {
				return !0;
			}
		}
		function Va(e) {
			var t = or(e, 2);
			t !== null && Qc(t, e, 2);
		}
		function Ha(e) {
			var t = wa();
			if (typeof e == "function") {
				var n = e;
				if (e = n(), Oy) {
					F(!0);
					try {
						n();
					} finally {
						F(!1);
					}
				}
			}
			return t.memoizedState = t.baseState = e, t.queue = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Aa,
				lastRenderedState: e
			}, t;
		}
		function Ua(e) {
			e = Ha(e);
			var t = e.queue, n = Bo.bind(null, Z, t);
			return t.dispatch = n, [e.memoizedState, n];
		}
		function Wa(e) {
			var t = wa();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Ho.bind(null, Z, !0, n), n.dispatch = t, [e, t];
		}
		function Ga(e, t) {
			return Ka(Ta(), wy, e, t);
		}
		function Ka(e, t, n, r) {
			return e.baseState = n, Na(e, wy, typeof r == "function" ? r : Aa);
		}
		function qa(e, t) {
			var n = Ta();
			return wy === null ? (n.baseState = e, [e, n.queue.dispatch]) : Ka(n, wy, e, t);
		}
		function Ja(e, t, n, r, i) {
			if (Uo(e)) throw Error("Cannot update form state while rendering.");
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
				G.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, Ya(t, a)) : (a.next = n.next, t.pending = n.next = a);
			}
		}
		function Ya(e, t) {
			var n = t.action, r = t.payload, i = e.state;
			if (t.isTransition) {
				var a = G.T, o = {};
				o._updatedFibers = /* @__PURE__ */ new Set(), G.T = o;
				try {
					var s = n(i, r), c = G.S;
					c !== null && c(o, s), Xa(e, t, s);
				} catch (n) {
					Qa(e, t, n);
				} finally {
					a !== null && o.types !== null && (a.types !== null && a.types !== o.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), a.types = o.types), G.T = a, a === null && o._updatedFibers && (e = o._updatedFibers.size, o._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
				}
			} else try {
				o = n(i, r), Xa(e, t, o);
			} catch (n) {
				Qa(e, t, n);
			}
		}
		function Xa(e, t, n) {
			typeof n == "object" && n && typeof n.then == "function" ? (G.asyncTransitions++, n.then(Do, Do), n.then(function(n) {
				Za(e, t, n);
			}, function(n) {
				return Qa(e, t, n);
			}), t.isTransition || console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.")) : Za(e, t, n);
		}
		function Za(e, t, n) {
			t.status = "fulfilled", t.value = n, $a(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ya(e, n)));
		}
		function Qa(e, t, n) {
			var r = e.pending;
			if (e.pending = null, r !== null) {
				r = r.next;
				do
					t.status = "rejected", t.reason = n, $a(t), t = t.next;
				while (t !== r);
			}
			e.action = null;
		}
		function $a(e) {
			e = e.listeners;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
		function eo(e, t) {
			return t;
		}
		function to(e, t) {
			if ($g) {
				var n = Wb.formState;
				if (n !== null) {
					a: {
						var r = Z;
						if ($g) {
							if (Qg) {
								b: {
									for (var i = Qg, a = r_; i.nodeType !== 8;) {
										if (!a) {
											i = null;
											break b;
										}
										if (i = md(i.nextSibling), i === null) {
											i = null;
											break b;
										}
									}
									a = i.data, i = a === BS || a === VS ? i : null;
								}
								if (i) {
									Qg = md(i.nextSibling), r = i.data === BS;
									break a;
								}
							}
							Fr(r);
						}
						r = !1;
					}
					r && (t = n[0]);
				}
			}
			return n = wa(), n.memoizedState = n.baseState = t, r = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: eo,
				lastRenderedState: t
			}, n.queue = r, n = Bo.bind(null, Z, r), r.dispatch = n, r = Ha(!1), a = Ho.bind(null, Z, !1, r.queue), r = wa(), i = {
				state: t,
				dispatch: null,
				action: e,
				pending: null
			}, r.queue = i, n = Ja.bind(null, Z, i, a, n), i.dispatch = n, r.memoizedState = e, [
				t,
				n,
				!1
			];
		}
		function no(e) {
			return ro(Ta(), wy, e);
		}
		function ro(e, t, n) {
			if (t = Na(e, t, eo)[0], e = Ma(Aa)[0], typeof t == "object" && t && typeof t.then == "function") try {
				var r = Da(t);
			} catch (e) {
				throw e === Lv ? zv : e;
			}
			else r = t;
			t = Ta();
			var i = t.queue, a = i.dispatch;
			return n !== t.memoizedState && (Z.flags |= 2048, oo(my | _y, { destroy: void 0 }, io.bind(null, i, n), null)), [
				r,
				a,
				e
			];
		}
		function io(e, t) {
			e.action = t;
		}
		function ao(e) {
			var t = Ta(), n = wy;
			if (n !== null) return ro(t, n, e);
			Ta(), t = t.memoizedState, n = Ta();
			var r = n.queue.dispatch;
			return n.memoizedState = e, [
				t,
				r,
				!1
			];
		}
		function oo(e, t, n, r) {
			return e = {
				tag: e,
				create: n,
				deps: r,
				inst: t,
				next: null
			}, t = Z.updateQueue, t === null && (t = Ea(), Z.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
		}
		function so(e) {
			var t = wa();
			return e = { current: e }, t.memoizedState = e;
		}
		function co(e, t, n, r) {
			var i = wa();
			Z.flags |= e, i.memoizedState = oo(my | t, { destroy: void 0 }, n, r === void 0 ? null : r);
		}
		function lo(e, t, n, r) {
			var i = Ta();
			r = r === void 0 ? null : r;
			var a = i.memoizedState.inst;
			wy !== null && r !== null && ga(r, wy.memoizedState.deps) ? i.memoizedState = oo(t, a, n, r) : (Z.flags |= e, i.memoizedState = oo(my | t, a, n, r));
		}
		function uo(e, t) {
			(Z.mode & Lg) === K ? co(8390656, _y, e, t) : co(276826112, _y, e, t);
		}
		function fo(e) {
			Z.flags |= 4;
			var t = Z.updateQueue;
			if (t === null) t = Ea(), Z.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}
		function po(e) {
			var t = wa(), n = { impl: e };
			return t.memoizedState = n, function() {
				if ((Ub & Pb) !== Nb) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return n.impl.apply(void 0, arguments);
			};
		}
		function B(e) {
			var t = Ta().memoizedState;
			return fo({
				ref: t,
				nextImpl: e
			}), function() {
				if ((Ub & Pb) !== Nb) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return t.impl.apply(void 0, arguments);
			};
		}
		function mo(e, t) {
			var n = 4194308;
			return (Z.mode & Lg) !== K && (n |= 134217728), co(n, gy, e, t);
		}
		function ho(e, t) {
			if (typeof t == "function") {
				e = e();
				var n = t(e);
				return function() {
					typeof n == "function" ? n() : t(null);
				};
			}
			if (t != null) return t.hasOwnProperty("current") || console.error("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.", "an object with keys {" + Object.keys(t).join(", ") + "}"), e = e(), t.current = e, function() {
				t.current = null;
			};
		}
		function go(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]);
			var r = 4194308;
			(Z.mode & Lg) !== K && (r |= 134217728), co(r, gy, ho.bind(null, t, e), n);
		}
		function _o(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]), lo(4, gy, ho.bind(null, t, e), n);
		}
		function vo(e, t) {
			return wa().memoizedState = [e, t === void 0 ? null : t], e;
		}
		function yo(e, t) {
			var n = Ta();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			return t !== null && ga(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
		}
		function bo(e, t) {
			var n = wa();
			t = t === void 0 ? null : t;
			var r = e();
			if (Oy) {
				F(!0);
				try {
					e();
				} finally {
					F(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function xo(e, t) {
			var n = Ta();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			if (t !== null && ga(t, r[1])) return r[0];
			if (r = e(), Oy) {
				F(!0);
				try {
					e();
				} finally {
					F(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function So(e, t) {
			return To(wa(), e, t);
		}
		function Co(e, t) {
			return Eo(Ta(), wy.memoizedState, e, t);
		}
		function wo(e, t) {
			var n = Ta();
			return wy === null ? To(n, e, t) : Eo(n, wy.memoizedState, e, t);
		}
		function To(e, t, n) {
			return n === void 0 || Cy & 1073741824 && !($ & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Zc(), Z.lanes |= e, lx |= e, n);
		}
		function Eo(e, t, n, r) {
			return Bh(n, t) ? n : oy.current === null ? !(Cy & 42) || Cy & 1073741824 && !($ & 261930) ? (ob = !0, e.memoizedState = n) : (e = Zc(), Z.lanes |= e, lx |= e, t) : (e = To(e, n, r), Bh(e, t) || (ob = !0), e);
		}
		function Do() {
			G.asyncTransitions--;
		}
		function Oo(e, t, n, r, i) {
			var a = Wf.p;
			Wf.p = a !== 0 && a < Rp ? a : Rp;
			var o = G.T, s = {};
			s._updatedFibers = /* @__PURE__ */ new Set(), G.T = s, Ho(e, !1, t, n);
			try {
				var c = i(), l = G.S;
				if (l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function") {
					G.asyncTransitions++, c.then(Do, Do);
					var u = wi(c, r);
					Vo(e, t, u, Xc(e));
				} else Vo(e, t, r, Xc(e));
			} catch (n) {
				Vo(e, t, {
					then: function() {},
					status: "rejected",
					reason: n
				}, Xc(e));
			} finally {
				Wf.p = a, o !== null && s.types !== null && (o.types !== null && o.types !== s.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), o.types = s.types), G.T = o, o === null && s._updatedFibers && (e = s._updatedFibers.size, s._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
			}
		}
		function ko(e, t, n, r) {
			if (e.tag !== 5) throw Error("Expected the form instance to be a HostComponent. This is a bug in React.");
			var i = Ao(e).queue;
			ii(e), Oo(e, i, t, bC, n === null ? p : function() {
				return jo(e), n(r);
			});
		}
		function Ao(e) {
			var t = e.memoizedState;
			if (t !== null) return t;
			t = {
				memoizedState: bC,
				baseState: bC,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: Aa,
					lastRenderedState: bC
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
					lastRenderedReducer: Aa,
					lastRenderedState: n
				},
				next: null
			}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
		}
		function jo(e) {
			G.T === null && console.error("requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.");
			var t = Ao(e);
			t.next === null && (t = e.alternate.memoizedState), Vo(e, t.next.queue, {}, Xc(e));
		}
		function Mo() {
			var e = Ha(!1);
			return e = Oo.bind(null, Z, e.queue, !0, !1), wa().memoizedState = e, [!1, e];
		}
		function No() {
			var e = Ma(Aa)[0], t = Ta().memoizedState;
			return [typeof e == "boolean" ? e : Da(e), t];
		}
		function Po() {
			var e = Pa(Aa)[0], t = Ta().memoizedState;
			return [typeof e == "boolean" ? e : Da(e), t];
		}
		function Fo() {
			return Zr(xC);
		}
		function Io() {
			var e = wa(), t = Wb.identifierPrefix;
			if ($g) {
				var n = Xg, r = Yg;
				n = (r & ~(1 << 32 - jp(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = ky++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = My++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		}
		function Lo() {
			return wa().memoizedState = Ro.bind(null, Z);
		}
		function Ro(e, t) {
			for (var n = e.return; n !== null;) {
				switch (n.tag) {
					case 24:
					case 3:
						var r = Xc(n), i = Yi(r), a = Xi(n, i, r);
						a !== null && (ri(r, "refresh()", e), Qc(a, n, r), Zi(a, n, r)), e = ei(), t != null && a !== null && console.error("The seed argument is not enabled outside experimental channels."), i.payload = { cache: e };
						return;
				}
				n = n.return;
			}
		}
		function zo(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = Xc(e);
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			Uo(e) ? Wo(t, i) : (i = ar(e, t, i, r), i !== null && (ri(r, "dispatch()", e), Qc(i, e, r), Go(i, t, r)));
		}
		function Bo(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = Xc(e), Vo(e, t, n, r) && ri(r, "setState()", e);
		}
		function Vo(e, t, n, r) {
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			if (Uo(e)) Wo(t, i);
			else {
				var a = e.alternate;
				if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) {
					var o = G.H;
					G.H = Uy;
					try {
						var s = t.lastRenderedState, c = a(s, n);
						if (i.hasEagerState = !0, i.eagerState = c, Bh(c, s)) return ir(e, t, i, 0), Wb === null && rr(), !1;
					} catch {} finally {
						G.H = o;
					}
				}
				if (n = ar(e, t, i, r), n !== null) return Qc(n, e, r), Go(n, t, r), !0;
			}
			return !1;
		}
		function Ho(e, t, n, r) {
			if (G.T === null && av === 0 && console.error("An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition."), r = {
				lane: 2,
				revertLane: $l(),
				gesture: null,
				action: r,
				hasEagerState: !1,
				eagerState: null,
				next: null
			}, Uo(e)) {
				if (t) throw Error("Cannot update optimistic state while rendering.");
				console.error("Cannot call startTransition while rendering.");
			} else t = ar(e, n, r, 2), t !== null && (ri(2, "setOptimistic()", e), Qc(t, e, 2));
		}
		function Uo(e) {
			var t = e.alternate;
			return e === Z || t !== null && t === Z;
		}
		function Wo(e, t) {
			Dy = Ey = !0;
			var n = e.pending;
			n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
		}
		function Go(e, t, n) {
			if (n & 4194048) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, Pe(e, n);
			}
		}
		function Ko(e) {
			if (e !== null && typeof e != "function") {
				var t = String(e);
				tb.has(t) || (tb.add(t), console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", e));
			}
		}
		function qo(e, t, n, r) {
			var i = e.memoizedState, a = n(r, i);
			if (e.mode & Ig) {
				F(!0);
				try {
					a = n(r, i);
				} finally {
					F(!1);
				}
			}
			a === void 0 && (t = E(t) || "Component", Zy.has(t) || (Zy.add(t), console.error("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", t))), i = a == null ? i : W({}, i, a), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
		}
		function Jo(e, t, n, r, i, a, o) {
			var s = e.stateNode;
			if (typeof s.shouldComponentUpdate == "function") {
				if (n = s.shouldComponentUpdate(r, a, o), e.mode & Ig) {
					F(!0);
					try {
						n = s.shouldComponentUpdate(r, a, o);
					} finally {
						F(!1);
					}
				}
				return n === void 0 && console.error("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", E(t) || "Component"), n;
			}
			return t.prototype && t.prototype.isPureReactComponent ? !kn(n, r) || !kn(i, a) : !0;
		}
		function Yo(e, t, n, r) {
			var i = t.state;
			typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== i && (e = D(e) || "Component", Ky.has(e) || (Ky.add(e), console.error("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", e)), nb.enqueueReplaceState(t, t.state, null));
		}
		function Xo(e, t) {
			var n = t;
			if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
			if (e = e.defaultProps) for (var i in n === t && (n = W({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
			return n;
		}
		function Zo(e) {
			cg(e), console.warn("%s\n\n%s\n", rb ? "An error occurred in the <" + rb + "> component." : "An error occurred in one of your React components.", "Consider adding an error boundary to your tree to customize error handling behavior.\nVisit https://react.dev/link/error-boundaries to learn more about error boundaries.");
		}
		function Qo(e) {
			var t = rb ? "The above error occurred in the <" + rb + "> component." : "The above error occurred in one of your React components.", n = "React will try to recreate this component tree from scratch using the error boundary you provided, " + ((ib || "Anonymous") + ".");
			if (typeof e == "object" && e && typeof e.environmentName == "string") {
				var r = e.environmentName;
				e = [
					"%o\n\n%s\n\n%s\n",
					e,
					t,
					n
				].slice(0), typeof e[0] == "string" ? e.splice(0, 1, SC + " " + e[0], CC, TC + r + TC, wC) : e.splice(0, 0, SC, CC, TC + r + TC, wC), e.unshift(console), r = EC.apply(console.error, e), r();
			} else console.error("%o\n\n%s\n\n%s\n", e, t, n);
		}
		function $o(e) {
			cg(e);
		}
		function es(e, t) {
			try {
				rb = t.source ? D(t.source) : null, ib = null;
				var n = t.value;
				if (G.actQueue !== null) G.thrownErrors.push(n);
				else {
					var r = e.onUncaughtError;
					r(n, { componentStack: t.stack });
				}
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function ts(e, t, n) {
			try {
				rb = n.source ? D(n.source) : null, ib = D(t);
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
		function ns(e, t, n) {
			return n = Yi(n), n.tag = ty, n.payload = { element: null }, n.callback = function() {
				M(t.source, es, e, t);
			}, n;
		}
		function rs(e) {
			return e = Yi(e), e.tag = ty, e;
		}
		function is(e, t, n, r) {
			var i = n.type.getDerivedStateFromError;
			if (typeof i == "function") {
				var a = r.value;
				e.payload = function() {
					return i(a);
				}, e.callback = function() {
					fr(n), M(r.source, ts, t, n, r);
				};
			}
			var o = n.stateNode;
			o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
				fr(n), M(r.source, ts, t, n, r), typeof i != "function" && (wx === null ? wx = new Set([this]) : wx.add(this)), Ov(this, r), typeof i == "function" || !(n.lanes & 2) && console.error("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", D(n) || "Unknown");
			});
		}
		function as(e, t, n, r, i) {
			if (n.flags |= 32768, Ap && Hl(e, i), typeof r == "object" && r && typeof r.then == "function") {
				if (t = n.alternate, t !== null && Jr(t, n, i, !0), $g && (e_ = !0), n = cy.current, n !== null) {
					switch (n.tag) {
						case 31:
						case 13: return ly === null ? fl() : n.alternate === null && cx === Ib && (cx = zb), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Bv ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Nl(e, r, i)), !1;
						case 22: return n.flags |= 65536, r === Bv ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
							transitions: null,
							markerInstances: null,
							retryQueue: new Set([r])
						}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Nl(e, r, i)), !1;
					}
					throw Error("Unexpected Suspense handler tag (" + n.tag + "). This is a bug in React.");
				}
				return Nl(e, r, i), fl(), !1;
			}
			if ($g) return e_ = !0, t = cy.current, t === null ? (r !== i_ && Vr(wr(Error("There was an error while hydrating but React was able to recover by instead client rendering the entire root.", { cause: r }), n)), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = wr(r, n), i = ns(e.stateNode, r, i), Qi(e, i), cx !== Bb && (cx = Rb)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== i_ && Vr(wr(Error("There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.", { cause: r }), n))), !1;
			var a = wr(Error("There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.", { cause: r }), n);
			if (mx === null ? mx = [a] : mx.push(a), cx !== Bb && (cx = Rb), t === null) return !0;
			r = wr(r, n), n = t;
			do {
				switch (n.tag) {
					case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = ns(n.stateNode, r, e), Qi(n, e), !1;
					case 1: if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (wx === null || !wx.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = rs(i), is(i, e, n, r), Qi(n, i), !1;
				}
				n = n.return;
			} while (n !== null);
			return !1;
		}
		function os(e, t, n, r) {
			t.child = e === null ? Zv(t, null, n, r) : Xv(t, e.child, n, r);
		}
		function ss(e, t, n, r, i) {
			n = n.render;
			var a = t.ref;
			if ("ref" in r) {
				var o = {};
				for (var s in r) s !== "ref" && (o[s] = r[s]);
			} else o = r;
			return Xr(t), r = _a(e, t, n, o, a, i), s = xa(), e !== null && !ob ? (Sa(e, t, i), js(e, t, i)) : ($g && s && Dr(t), t.flags |= 1, os(e, t, r, i), t.child);
		}
		function cs(e, t, n, r, i) {
			if (e === null) {
				var a = n.type;
				return typeof a == "function" && !hr(a) && a.defaultProps === void 0 && n.compare === null ? (n = lr(a), t.tag = 15, t.type = n, xs(t, a), ls(e, t, n, r, i)) : (e = vr(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
			}
			if (a = e.child, !Ms(e, i)) {
				var o = a.memoizedProps;
				if (n = n.compare, n = n === null ? kn : n, n(o, r) && e.ref === t.ref) return js(e, t, i);
			}
			return t.flags |= 1, e = gr(a, r), e.ref = t.ref, e.return = t, t.child = e;
		}
		function ls(e, t, n, r, i) {
			if (e !== null) {
				var a = e.memoizedProps;
				if (kn(a, r) && e.ref === t.ref && t.type === e.type) if (ob = !1, t.pendingProps = r = a, Ms(e, i)) e.flags & 131072 && (ob = !0);
				else return t.lanes = e.lanes, js(e, t, i);
			}
			return _s(e, t, n, r, i);
		}
		function us(e, t, n, r) {
			var i = r.children, a = e === null ? null : e.memoizedState;
			if (e === null && t.stateNode === null && (t.stateNode = {
				_visibility: Dg,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), r.mode === "hidden") {
				if (t.flags & 128) {
					if (a = a === null ? n : a.baseLanes | n, e !== null) {
						for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
						r = i & ~a;
					} else r = 0, t.child = null;
					return fs(e, t, a, n, r);
				}
				if (n & 536870912) t.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, e !== null && Ei(t, a === null ? null : a.cachePool), a === null ? aa(t) : ia(t, a), la(t);
				else return r = t.lanes = 536870912, fs(e, t, a === null ? n : a.baseLanes | n, n, r);
			} else a === null ? (e !== null && Ei(t, null), aa(t), ua(t)) : (Ei(t, a.cachePool), ia(t, a), ua(t), t.memoizedState = null);
			return os(e, t, i, n), t.child;
		}
		function ds(e, t) {
			return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
				_visibility: Dg,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), t.sibling;
		}
		function fs(e, t, n, r, i) {
			var a = Ti();
			return a = a === null ? null : {
				parent: m_._currentValue,
				pool: a
			}, t.memoizedState = {
				baseLanes: n,
				cachePool: a
			}, e !== null && Ei(t, null), aa(t), la(t), e !== null && Jr(e, t, r, !0), t.childLanes = i, null;
		}
		function ps(e, t) {
			var n = t.hidden;
			return n !== void 0 && console.error("<Activity> doesn't accept a hidden prop. Use mode=\"hidden\" instead.\n- <Activity %s>\n+ <Activity %s>", !0 === n ? "hidden" : !1 === n ? "hidden={false}" : "hidden={...}", n ? "mode=\"hidden\"" : "mode=\"visible\""), t = Es({
				mode: t.mode,
				children: t.children
			}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
		}
		function ms(e, t, n) {
			return Xv(t, e.child, null, n), e = ps(t, t.pendingProps), e.flags |= 2, da(t), t.memoizedState = null, e;
		}
		function hs(e, t, n) {
			var r = t.pendingProps, i = (t.flags & 128) != 0;
			if (t.flags &= -129, e === null) {
				if ($g) {
					if (r.mode === "hidden") return e = ps(t, r), t.lanes = 536870912, ds(null, e);
					if (ca(t), (e = Qg) ? (n = ud(e, r_), n = n !== null && n.data === AS ? n : null, n !== null && (r = {
						dehydrated: n,
						treeContext: kr(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = Sr(n), r.return = t, t.child = r, Zg = t, Qg = null)) : n = null, n === null) throw Pr(t, e), Fr(t);
					return t.lanes = 536870912, null;
				}
				return ps(t, r);
			}
			var a = e.memoizedState;
			if (a !== null) {
				var o = a.dehydrated;
				if (ca(t), i) if (t.flags & 256) t.flags &= -257, t = ms(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
				else if (Nr(), n & 536870912 && dl(t), ob || Jr(e, t, n, !1), i = (n & e.childLanes) !== 0, ob || i) {
					if (r = Wb, r !== null && (o = Fe(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, or(e, o), Qc(r, e, o), ab;
					fl(), t = ms(e, t, n);
				} else e = a.treeContext, Qg = md(o.nextSibling), Zg = t, $g = !0, n_ = null, e_ = !1, t_ = null, r_ = !1, e !== null && Ar(t, e), t = ps(t, r), t.flags |= 4096;
				return t;
			}
			return a = e.child, r = {
				mode: r.mode,
				children: r.children
			}, n & 536870912 && (n & e.lanes) !== 0 && dl(t), e = gr(a, r), e.ref = t.ref, t.child = e, e.return = t, e;
		}
		function gs(e, t) {
			var n = t.ref;
			if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
			else {
				if (typeof n != "function" && typeof n != "object") throw Error("Expected ref to be a function, an object returned by React.createRef(), or undefined/null.");
				(e === null || e.ref !== n) && (t.flags |= 4194816);
			}
		}
		function _s(e, t, n, r, i) {
			if (n.prototype && typeof n.prototype.render == "function") {
				var a = E(n) || "Unknown";
				sb[a] || (console.error("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", a, a), sb[a] = !0);
			}
			return t.mode & Ig && lv.recordLegacyContextWarning(t, null), e === null && (xs(t, t.type), n.contextTypes && (a = E(n) || "Unknown", lb[a] || (lb[a] = !0, console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)", a)))), Xr(t), n = _a(e, t, n, r, void 0, i), r = xa(), e !== null && !ob ? (Sa(e, t, i), js(e, t, i)) : ($g && r && Dr(t), t.flags |= 1, os(e, t, n, i), t.child);
		}
		function vs(e, t, n, r, i, a) {
			return Xr(t), Fy = -1, Iy = e !== null && e.type !== t.type, t.updateQueue = null, n = ya(t, r, n, i), va(e, t), r = xa(), e !== null && !ob ? (Sa(e, t, a), js(e, t, a)) : ($g && r && Dr(t), t.flags |= 1, os(e, t, n, a), t.child);
		}
		function ys(e, t, n, r, i) {
			switch (u(t)) {
				case !1:
					var a = t.stateNode, o = new t.type(t.memoizedProps, a.context).state;
					a.updater.enqueueSetState(a, o, null);
					break;
				case !0:
					t.flags |= 128, t.flags |= 65536, a = Error("Simulated error coming from DevTools");
					var s = i & -i;
					if (t.lanes |= s, o = Wb, o === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
					s = rs(s), is(s, o, t, wr(a, t)), Qi(t, s);
			}
			if (Xr(t), t.stateNode === null) {
				if (o = Mg, a = n.contextType, "contextType" in n && a !== null && (a === void 0 || a.$$typeof !== Nf) && !eb.has(n) && (eb.add(n), s = a === void 0 ? " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof a == "object" ? a.$$typeof === Mf ? " Did you accidentally pass the Context.Consumer instead?" : " However, it is set to an object with keys {" + Object.keys(a).join(", ") + "}." : " However, it is set to a " + typeof a + ".", console.error("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", E(n) || "Component", s)), typeof a == "object" && a && (o = Zr(a)), a = new n(r, o), t.mode & Ig) {
					F(!0);
					try {
						a = new n(r, o);
					} finally {
						F(!1);
					}
				}
				if (o = t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = nb, t.stateNode = a, a._reactInternals = t, a._reactInternalInstance = Gy, typeof n.getDerivedStateFromProps == "function" && o === null && (o = E(n) || "Component", qy.has(o) || (qy.add(o), console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", o, a.state === null ? "null" : "undefined", o))), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function") {
					var c = s = o = null;
					if (typeof a.componentWillMount == "function" && !0 !== a.componentWillMount.__suppressDeprecationWarning ? o = "componentWillMount" : typeof a.UNSAFE_componentWillMount == "function" && (o = "UNSAFE_componentWillMount"), typeof a.componentWillReceiveProps == "function" && !0 !== a.componentWillReceiveProps.__suppressDeprecationWarning ? s = "componentWillReceiveProps" : typeof a.UNSAFE_componentWillReceiveProps == "function" && (s = "UNSAFE_componentWillReceiveProps"), typeof a.componentWillUpdate == "function" && !0 !== a.componentWillUpdate.__suppressDeprecationWarning ? c = "componentWillUpdate" : typeof a.UNSAFE_componentWillUpdate == "function" && (c = "UNSAFE_componentWillUpdate"), o !== null || s !== null || c !== null) {
						a = E(n) || "Component";
						var l = typeof n.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
						Yy.has(a) || (Yy.add(a), console.error("Unsafe legacy lifecycles will not be called for components using new component APIs.\n\n%s uses %s but also contains the following legacy lifecycles:%s%s%s\n\nThe above lifecycles should be removed. Learn more about this warning here:\nhttps://react.dev/link/unsafe-component-lifecycles", a, l, o === null ? "" : "\n  " + o, s === null ? "" : "\n  " + s, c === null ? "" : "\n  " + c));
					}
				}
				a = t.stateNode, o = E(n) || "Component", a.render || (n.prototype && typeof n.prototype.render == "function" ? console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?", o) : console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.", o)), !a.getInitialState || a.getInitialState.isReactClassApproved || a.state || console.error("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", o), a.getDefaultProps && !a.getDefaultProps.isReactClassApproved && console.error("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", o), a.contextType && console.error("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", o), n.childContextTypes && !$y.has(n) && ($y.add(n), console.error("%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)", o)), n.contextTypes && !Qy.has(n) && (Qy.add(n), console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)", o)), typeof a.componentShouldUpdate == "function" && console.error("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", o), n.prototype && n.prototype.isPureReactComponent && a.shouldComponentUpdate !== void 0 && console.error("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", E(n) || "A pure component"), typeof a.componentDidUnmount == "function" && console.error("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", o), typeof a.componentDidReceiveProps == "function" && console.error("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", o), typeof a.componentWillRecieveProps == "function" && console.error("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", o), typeof a.UNSAFE_componentWillRecieveProps == "function" && console.error("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", o), s = a.props !== r, a.props !== void 0 && s && console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", o), a.defaultProps && console.error("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", o, o), typeof a.getSnapshotBeforeUpdate != "function" || typeof a.componentDidUpdate == "function" || Jy.has(n) || (Jy.add(n), console.error("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", E(n))), typeof a.getDerivedStateFromProps == "function" && console.error("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof a.getDerivedStateFromError == "function" && console.error("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof n.getSnapshotBeforeUpdate == "function" && console.error("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", o), (s = a.state) && (typeof s != "object" || Uf(s)) && console.error("%s.state: must be set to an object or null", o), typeof a.getChildContext == "function" && typeof n.childContextTypes != "object" && console.error("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", o), a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, qi(t), o = n.contextType, a.context = typeof o == "object" && o ? Zr(o) : Mg, a.state === r && (o = E(n) || "Component", Xy.has(o) || (Xy.add(o), console.error("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", o))), t.mode & Ig && lv.recordLegacyContextWarning(t, a), lv.recordUnsafeLifecycleWarnings(t, a), a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (qo(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && (console.error("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", D(t) || "Component"), nb.enqueueReplaceState(a, a.state, null)), ea(t, r, a, i), $i(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Lg) !== K && (t.flags |= 134217728), a = !0;
			} else if (e === null) {
				a = t.stateNode;
				var d = t.memoizedProps;
				s = Xo(n, d), a.props = s;
				var f = a.context;
				c = n.contextType, o = Mg, typeof c == "object" && c && (o = Zr(c)), l = n.getDerivedStateFromProps, c = typeof l == "function" || typeof a.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, c || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d || f !== o) && Yo(t, a, r, o), ny = !1;
				var p = t.memoizedState;
				a.state = p, ea(t, r, a, i), $i(), f = t.memoizedState, d || p !== f || ny ? (typeof l == "function" && (qo(t, n, l, r), f = t.memoizedState), (s = ny || Jo(t, n, s, r, p, f, o)) ? (c || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Lg) !== K && (t.flags |= 134217728)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Lg) !== K && (t.flags |= 134217728), t.memoizedProps = r, t.memoizedState = f), a.props = r, a.state = f, a.context = o, a = s) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Lg) !== K && (t.flags |= 134217728), a = !1);
			} else {
				a = t.stateNode, Ji(e, t), o = t.memoizedProps, c = Xo(n, o), a.props = c, l = t.pendingProps, p = a.context, f = n.contextType, s = Mg, typeof f == "object" && f && (s = Zr(f)), d = n.getDerivedStateFromProps, (f = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== l || p !== s) && Yo(t, a, r, s), ny = !1, p = t.memoizedState, a.state = p, ea(t, r, a, i), $i();
				var m = t.memoizedState;
				o !== l || p !== m || ny || e !== null && e.dependencies !== null && Yr(e.dependencies) ? (typeof d == "function" && (qo(t, n, d, r), m = t.memoizedState), (c = ny || Jo(t, n, c, r, p, m, s) || e !== null && e.dependencies !== null && Yr(e.dependencies)) ? (f || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, m, s), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, m, s)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), a.props = r, a.state = m, a.context = s, a = c) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), a = !1);
			}
			if (s = a, gs(e, t), o = (t.flags & 128) != 0, s || o) {
				if (s = t.stateNode, ye(t), o && typeof n.getDerivedStateFromError != "function") n = null, C_ = -1;
				else if (n = Sv(s), t.mode & Ig) {
					F(!0);
					try {
						Sv(s);
					} finally {
						F(!1);
					}
				}
				t.flags |= 1, e !== null && o ? (t.child = Xv(t, e.child, null, i), t.child = Xv(t, null, n, i)) : os(e, t, n, i), t.memoizedState = s.state, e = t.child;
			} else e = js(e, t, i);
			return i = t.stateNode, a && i.props !== r && (db || console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", D(t) || "a component"), db = !0), e;
		}
		function bs(e, t, n, r) {
			return zr(), t.flags |= 256, os(e, t, n, r), t.child;
		}
		function xs(e, t) {
			t && t.childContextTypes && console.error("childContextTypes cannot be defined on a function component.\n  %s.childContextTypes = ...", t.displayName || t.name || "Component"), typeof t.getDerivedStateFromProps == "function" && (e = E(t) || "Unknown", ub[e] || (console.error("%s: Function components do not support getDerivedStateFromProps.", e), ub[e] = !0)), typeof t.contextType == "object" && t.contextType !== null && (t = E(t) || "Unknown", cb[t] || (console.error("%s: Function components do not support contextType.", t), cb[t] = !0));
		}
		function Ss(e) {
			return {
				baseLanes: e,
				cachePool: Di()
			};
		}
		function Cs(e, t, n) {
			return e = e === null ? 0 : e.childLanes & ~n, t && (e |= fx), e;
		}
		function ws(e, t, n) {
			var r, i = t.pendingProps;
			c(t) && (t.flags |= 128);
			var a = !1, o = (t.flags & 128) != 0;
			if ((r = o) || (r = e !== null && e.memoizedState === null ? !1 : (fy.current & dy) !== 0), r && (a = !0, t.flags &= -129), r = (t.flags & 32) != 0, t.flags &= -33, e === null) {
				if ($g) {
					if (a ? sa(t) : ua(t), (e = Qg) ? (n = ud(e, r_), n = n !== null && n.data !== AS ? n : null, n !== null && (r = {
						dehydrated: n,
						treeContext: kr(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = Sr(n), r.return = t, t.child = r, Zg = t, Qg = null)) : n = null, n === null) throw Pr(t, e), Fr(t);
					return fd(n) ? t.lanes = 32 : t.lanes = 536870912, null;
				}
				var s = i.children;
				if (i = i.fallback, a) {
					ua(t);
					var l = t.mode;
					return s = Es({
						mode: "hidden",
						children: s
					}, l), i = br(i, l, n, null), s.return = t, i.return = t, s.sibling = i, t.child = s, i = t.child, i.memoizedState = Ss(n), i.childLanes = Cs(e, r, n), t.memoizedState = mb, ds(null, i);
				}
				return sa(t), Ts(t, s);
			}
			var u = e.memoizedState;
			if (u !== null) {
				var d = u.dehydrated;
				if (d !== null) {
					if (o) t.flags & 256 ? (sa(t), t.flags &= -257, t = Ds(e, t, n)) : t.memoizedState === null ? (ua(t), s = i.fallback, l = t.mode, i = Es({
						mode: "visible",
						children: i.children
					}, l), s = br(s, l, n, null), s.flags |= 2, i.return = t, s.return = t, i.sibling = s, t.child = i, Xv(t, e.child, null, n), i = t.child, i.memoizedState = Ss(n), i.childLanes = Cs(e, r, n), t.memoizedState = mb, t = ds(null, i)) : (ua(t), t.child = e.child, t.flags |= 128, t = null);
					else if (sa(t), Nr(), n & 536870912 && dl(t), fd(d)) {
						if (r = d.nextSibling && d.nextSibling.dataset, r) {
							s = r.dgst;
							var f = r.msg;
							l = r.stck;
							var p = r.cstck;
						}
						a = f, r = s, i = l, d = p, s = a, l = d, s = Error(s || "The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering."), s.stack = i || "", s.digest = r, r = l === void 0 ? null : l, i = {
							value: s,
							source: null,
							stack: r
						}, typeof r == "string" && Vg.set(s, i), Vr(i), t = Ds(e, t, n);
					} else if (ob || Jr(e, t, n, !1), r = (n & e.childLanes) !== 0, ob || r) {
						if (r = Wb, r !== null && (i = Fe(r, n), i !== 0 && i !== u.retryLane)) throw u.retryLane = i, or(e, i), Qc(r, e, i), ab;
						dd(d) || fl(), t = Ds(e, t, n);
					} else dd(d) ? (t.flags |= 192, t.child = e.child, t = null) : (e = u.treeContext, Qg = md(d.nextSibling), Zg = t, $g = !0, n_ = null, e_ = !1, t_ = null, r_ = !1, e !== null && Ar(t, e), t = Ts(t, i.children), t.flags |= 4096);
					return t;
				}
			}
			return a ? (ua(t), s = i.fallback, l = t.mode, p = e.child, d = p.sibling, i = gr(p, {
				mode: "hidden",
				children: i.children
			}), i.subtreeFlags = p.subtreeFlags & 65011712, d === null ? (s = br(s, l, n, null), s.flags |= 2) : s = gr(d, s), s.return = t, i.return = t, i.sibling = s, t.child = i, ds(null, i), i = t.child, s = e.child.memoizedState, s === null ? s = Ss(n) : (l = s.cachePool, l === null ? l = Di() : (p = m_._currentValue, l = l.parent === p ? l : {
				parent: p,
				pool: p
			}), s = {
				baseLanes: s.baseLanes | n,
				cachePool: l
			}), i.memoizedState = s, i.childLanes = Cs(e, r, n), t.memoizedState = mb, ds(e.child, i)) : (u !== null && (n & 62914560) === n && (n & e.lanes) !== 0 && dl(t), sa(t), n = e.child, e = n.sibling, n = gr(n, {
				mode: "visible",
				children: i.children
			}), n.return = t, n.sibling = null, e !== null && (r = t.deletions, r === null ? (t.deletions = [e], t.flags |= 16) : r.push(e)), t.child = n, t.memoizedState = null, n);
		}
		function Ts(e, t) {
			return t = Es({
				mode: "visible",
				children: t
			}, e.mode), t.return = e, e.child = t;
		}
		function Es(e, t) {
			return e = g(22, e, null, t), e.lanes = 0, e;
		}
		function Ds(e, t, n) {
			return Xv(t, e.child, null, n), e = Ts(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
		}
		function Os(e, t, n) {
			e.lanes |= t;
			var r = e.alternate;
			r !== null && (r.lanes |= t), Kr(e.return, t, n);
		}
		function ks(e, t, n, r, i, a) {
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
		function As(e, t, n) {
			var r = t.pendingProps, i = r.revealOrder, a = r.tail, o = r.children, s = fy.current;
			if ((r = (s & dy) !== 0) ? (s = s & uy | dy, t.flags |= 128) : s &= uy, O(fy, s, t), s = i ?? "null", i !== "forwards" && i !== "unstable_legacy-backwards" && i !== "together" && i !== "independent" && !fb[s]) if (fb[s] = !0, i == null) console.error("The default for the <SuspenseList revealOrder=\"...\"> prop is changing. To be future compatible you must explictly specify either \"independent\" (the current default), \"together\", \"forwards\" or \"legacy_unstable-backwards\".");
			else if (i === "backwards") console.error("The rendering order of <SuspenseList revealOrder=\"backwards\"> is changing. To be future compatible you must specify revealOrder=\"legacy_unstable-backwards\" instead.");
			else if (typeof i == "string") switch (i.toLowerCase()) {
				case "together":
				case "forwards":
				case "backwards":
				case "independent":
					console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. Use lowercase \"%s\" instead.", i, i.toLowerCase());
					break;
				case "forward":
				case "backward":
					console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use \"%ss\" instead.", i, i.toLowerCase());
					break;
				default: console.error("\"%s\" is not a supported revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
			}
			else console.error("%s is not a supported value for revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
			s = a ?? "null", pb[s] || (a == null ? (i === "forwards" || i === "backwards" || i === "unstable_legacy-backwards") && (pb[s] = !0, console.error("The default for the <SuspenseList tail=\"...\"> prop is changing. To be future compatible you must explictly specify either \"visible\" (the current default), \"collapsed\" or \"hidden\".")) : a !== "visible" && a !== "collapsed" && a !== "hidden" ? (pb[s] = !0, console.error("\"%s\" is not a supported value for tail on <SuspenseList />. Did you mean \"visible\", \"collapsed\" or \"hidden\"?", a)) : i !== "forwards" && i !== "backwards" && i !== "unstable_legacy-backwards" && (pb[s] = !0, console.error("<SuspenseList tail=\"%s\" /> is only valid if revealOrder is \"forwards\" or \"backwards\". Did you mean to specify revealOrder=\"forwards\"?", a)));
			a: if ((i === "forwards" || i === "backwards" || i === "unstable_legacy-backwards") && o != null && !1 !== o) if (Uf(o)) {
				for (s = 0; s < o.length; s++) if (!Ki(o[s], s)) break a;
			} else if (s = te(o), typeof s == "function") {
				if (s = s.call(o)) for (var c = s.next(), l = 0; !c.done; c = s.next()) {
					if (!Ki(c.value, l)) break a;
					l++;
				}
			} else console.error("A single row was passed to a <SuspenseList revealOrder=\"%s\" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?", i);
			if (os(e, t, o, n), $g ? (jr(), o = Gg) : o = 0, !r && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
				if (e.tag === 13) e.memoizedState !== null && Os(e, n, t);
				else if (e.tag === 19) Os(e, n, t);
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
					for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && fa(e) === null && (i = n), n = n.sibling;
					n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ks(t, !1, i, n, a, o);
					break;
				case "backwards":
				case "unstable_legacy-backwards":
					for (n = null, i = t.child, t.child = null; i !== null;) {
						if (e = i.alternate, e !== null && fa(e) === null) {
							t.child = i;
							break;
						}
						e = i.sibling, i.sibling = n, n = i, i = e;
					}
					ks(t, !0, n, null, a, o);
					break;
				case "together":
					ks(t, !1, null, null, void 0, o);
					break;
				default: t.memoizedState = null;
			}
			return t.child;
		}
		function js(e, t, n) {
			if (e !== null && (t.dependencies = e.dependencies), C_ = -1, lx |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
				if (Jr(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
			if (e !== null && t.child !== e.child) throw Error("Resuming work not yet implemented.");
			if (t.child !== null) {
				for (e = t.child, n = gr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = gr(e, e.pendingProps), n.return = t;
				n.sibling = null;
			}
			return t.child;
		}
		function Ms(e, t) {
			return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && Yr(e))) : !0;
		}
		function Ns(e, t, n) {
			switch (t.tag) {
				case 3:
					oe(t, t.stateNode.containerInfo), Wr(t, m_, e.memoizedState.cache), zr();
					break;
				case 27:
				case 5:
					se(t);
					break;
				case 4:
					oe(t, t.stateNode.containerInfo);
					break;
				case 10:
					Wr(t, t.type, t.memoizedProps.value);
					break;
				case 12:
					(n & t.childLanes) !== 0 && (t.flags |= 4), t.flags |= 2048;
					var r = t.stateNode;
					r.effectDuration = -0, r.passiveEffectDuration = -0;
					break;
				case 31:
					if (t.memoizedState !== null) return t.flags |= 128, ca(t), null;
					break;
				case 13:
					if (r = t.memoizedState, r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (sa(t), e = js(e, t, n), e === null ? null : e.sibling) : ws(e, t, n) : (sa(t), t.flags |= 128, null);
					sa(t);
					break;
				case 19:
					var i = (e.flags & 128) != 0;
					if (r = (n & t.childLanes) !== 0, r ||= (Jr(e, t, n, !1), (n & t.childLanes) !== 0), i) {
						if (r) return As(e, t, n);
						t.flags |= 128;
					}
					if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), O(fy, fy.current, t), r) break;
					return null;
				case 22: return t.lanes = 0, us(e, t, n, t.pendingProps);
				case 24: Wr(t, m_, e.memoizedState.cache);
			}
			return js(e, t, n);
		}
		function Ps(e, t, n) {
			if (t._debugNeedsRemount && e !== null) {
				n = vr(t.type, t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes), n._debugStack = t._debugStack, n._debugTask = t._debugTask;
				var r = t.return;
				if (r === null) throw Error("Cannot swap the root fiber.");
				if (e.alternate = null, t.alternate = null, n.index = t.index, n.sibling = t.sibling, n.return = t.return, n.ref = t.ref, n._debugInfo = t._debugInfo, t === r.child) r.child = n;
				else {
					var i = r.child;
					if (i === null) throw Error("Expected parent to have a child.");
					for (; i.sibling !== t;) if (i = i.sibling, i === null) throw Error("Expected to find the previous sibling.");
					i.sibling = n;
				}
				return t = r.deletions, t === null ? (r.deletions = [e], r.flags |= 16) : t.push(e), n.flags |= 2, n;
			}
			if (e !== null) if (e.memoizedProps !== t.pendingProps || t.type !== e.type) ob = !0;
			else {
				if (!Ms(e, n) && !(t.flags & 128)) return ob = !1, Ns(e, t, n);
				ob = !!(e.flags & 131072);
			}
			else ob = !1, (r = $g) && (jr(), r = (t.flags & 1048576) != 0), r && (r = t.index, jr(), Er(t, Gg, r));
			switch (t.lanes = 0, t.tag) {
				case 16:
					a: if (r = t.pendingProps, e = ji(t.elementType), t.type = e, typeof e == "function") hr(e) ? (r = Xo(e, r), t.tag = 1, t.type = e = lr(e), t = ys(null, t, e, r, n)) : (t.tag = 0, xs(t, e), t.type = e = lr(e), t = _s(null, t, e, r, n));
					else {
						if (e != null) {
							if (i = e.$$typeof, i === Pf) {
								t.tag = 11, t.type = e = ur(e), t = ss(null, t, e, r, n);
								break a;
							} else if (i === Lf) {
								t.tag = 14, t = cs(null, t, e, r, n);
								break a;
							}
						}
						throw t = "", typeof e == "object" && e && e.$$typeof === Rf && (t = " Did you wrap a component in React.lazy() more than once?"), n = E(e) || e, Error("Element type is invalid. Received a promise that resolves to: " + n + ". Lazy element type must resolve to a class or function." + t);
					}
					return t;
				case 0: return _s(e, t, t.type, t.pendingProps, n);
				case 1: return r = t.type, i = Xo(r, t.pendingProps), ys(e, t, r, i, n);
				case 3:
					a: {
						if (oe(t, t.stateNode.containerInfo), e === null) throw Error("Should have a current fiber. This is a bug in React.");
						r = t.pendingProps;
						var a = t.memoizedState;
						i = a.element, Ji(e, t), ea(t, r, null, n);
						var o = t.memoizedState;
						if (r = o.cache, Wr(t, m_, r), r !== a.cache && qr(t, [m_], n, !0), $i(), r = o.element, a.isDehydrated) if (a = {
							element: r,
							isDehydrated: !1,
							cache: o.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = bs(e, t, r, n);
							break a;
						} else if (r !== i) {
							i = wr(Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t), Vr(i), t = bs(e, t, r, n);
							break a;
						} else {
							switch (e = t.stateNode.containerInfo, e.nodeType) {
								case 9:
									e = e.body;
									break;
								default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
							}
							for (Qg = md(e.firstChild), Zg = t, $g = !0, n_ = null, e_ = !1, t_ = null, r_ = !0, n = Zv(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
						}
						else {
							if (zr(), r === i) {
								t = js(e, t, n);
								break a;
							}
							os(e, t, r, n);
						}
						t = t.child;
					}
					return t;
				case 26: return gs(e, t), e === null ? (n = Dd(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : $g || (n = t.type, e = t.pendingProps, r = ae(Zf.current), r = Iu(r).createElement(n), r[Hp] = t, r[Up] = e, Su(r, n, e), qe(r), t.stateNode = r) : t.memoizedState = Dd(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
				case 27: return se(t), e === null && $g && (r = ae(Zf.current), i = A(), r = t.stateNode = Sd(t.type, t.pendingProps, r, i, !1), e_ || (i = Mu(r, t.type, t.pendingProps, i), i !== null && (Mr(t, 0).serverProps = i)), Zg = t, r_ = !0, i = Qg, Xu(t.type) ? (rC = i, Qg = md(r.firstChild)) : Qg = i), os(e, t, t.pendingProps.children, n), gs(e, t), e === null && (t.flags |= 4194304), t.child;
				case 5: return e === null && $g && (a = A(), r = Bt(t.type, a.ancestorInfo), i = Qg, (o = !i) || (o = cd(i, t.type, t.pendingProps, r_), o === null ? a = !1 : (t.stateNode = o, e_ || (a = Mu(o, t.type, t.pendingProps, a), a !== null && (Mr(t, 0).serverProps = a)), Zg = t, Qg = md(o.firstChild), r_ = !1, a = !0), o = !a), o && (r && Pr(t, i), Fr(t))), se(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, zu(i, a) ? r = null : o !== null && zu(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = _a(e, t, ba, null, null, n), xC._currentValue = i), gs(e, t), os(e, t, r, n), t.child;
				case 6: return e === null && $g && (n = t.pendingProps, e = A(), r = e.ancestorInfo.current, n = r == null ? !0 : Vt(n, r.tag, e.ancestorInfo.implicitRootScope), e = Qg, (r = !e) || (r = ld(e, t.pendingProps, r_), r === null ? r = !1 : (t.stateNode = r, Zg = t, Qg = null, r = !0), r = !r), r && (n && Pr(t, e), Fr(t))), null;
				case 13: return ws(e, t, n);
				case 4: return oe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Xv(t, null, r, n) : os(e, t, r, n), t.child;
				case 11: return ss(e, t, t.type, t.pendingProps, n);
				case 7: return os(e, t, t.pendingProps, n), t.child;
				case 8: return os(e, t, t.pendingProps.children, n), t.child;
				case 12: return t.flags |= 4, t.flags |= 2048, r = t.stateNode, r.effectDuration = -0, r.passiveEffectDuration = -0, os(e, t, t.pendingProps.children, n), t.child;
				case 10: return r = t.type, i = t.pendingProps, a = i.value, "value" in i || hb || (hb = !0, console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?")), Wr(t, r, a), os(e, t, i.children, n), t.child;
				case 9: return i = t.type._context, r = t.pendingProps.children, typeof r != "function" && console.error("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), Xr(t), i = Zr(i), r = bv(r, i, void 0), t.flags |= 1, os(e, t, r, n), t.child;
				case 14: return cs(e, t, t.type, t.pendingProps, n);
				case 15: return ls(e, t, t.type, t.pendingProps, n);
				case 19: return As(e, t, n);
				case 31: return hs(e, t, n);
				case 22: return us(e, t, n, t.pendingProps);
				case 24: return Xr(t), r = Zr(m_), e === null ? (i = Ti(), i === null && (i = Wb, a = ei(), i.pooledCache = a, ti(a), a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
					parent: r,
					cache: i
				}, qi(t), Wr(t, m_, i)) : ((e.lanes & n) !== 0 && (Ji(e, t), ea(t, null, null, n), $i()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, Wr(t, m_, r), r !== i.cache && qr(t, [m_], n, !0)) : (i = {
					parent: r,
					cache: r
				}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Wr(t, m_, r))), os(e, t, t.pendingProps.children, n), t.child;
				case 29: throw t.pendingProps;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function Fs(e) {
			e.flags |= 4;
		}
		function Is(e, t, n, r, i) {
			if ((t = (e.mode & Rg) !== K) && (t = !1), t) {
				if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
				else if (cl()) e.flags |= 8192;
				else throw Vv = Bv, Rv;
			} else e.flags &= -16777217;
		}
		function Ls(e, t) {
			if (t.type !== "stylesheet" || (t.state.loading & cC) !== iC) e.flags &= -16777217;
			else if (e.flags |= 16777216, !Vd(t)) if (cl()) e.flags |= 8192;
			else throw Vv = Bv, Rv;
		}
		function Rs(e, t) {
			t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ke(), e.lanes |= t, px |= t);
		}
		function zs(e, t) {
			if (!$g) switch (e.tailMode) {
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
		function Bs(e) {
			var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
			if (t) if ((e.mode & q) !== K) {
				for (var i = e.selfBaseDuration, a = e.child; a !== null;) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 65011712, r |= a.flags & 65011712, i += a.treeBaseDuration, a = a.sibling;
				e.treeBaseDuration = i;
			} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
			else if ((e.mode & q) !== K) {
				i = e.actualDuration, a = e.selfBaseDuration;
				for (var o = e.child; o !== null;) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, i += o.actualDuration, a += o.treeBaseDuration, o = o.sibling;
				e.actualDuration = i, e.treeBaseDuration = a;
			} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
			return e.subtreeFlags |= r, e.childLanes = n, t;
		}
		function Vs(e, t, n) {
			var r = t.pendingProps;
			switch (Or(t), t.tag) {
				case 16:
				case 15:
				case 0:
				case 11:
				case 7:
				case 8:
				case 12:
				case 9:
				case 14: return Bs(t), null;
				case 1: return Bs(t), null;
				case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Gr(m_, t), k(t), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Rr(t) ? (Hr(), Fs(t)) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Br())), Bs(t), null;
				case 26:
					var i = t.type, a = t.memoizedState;
					return e === null ? (Fs(t), a === null ? (Bs(t), Is(t, i, null, r, n)) : (Bs(t), Ls(t, a))) : a ? a === e.memoizedState ? (Bs(t), t.flags &= -16777217) : (Fs(t), Bs(t), Ls(t, a)) : (e = e.memoizedProps, e !== r && Fs(t), Bs(t), Is(t, i, e, r, n)), null;
				case 27:
					if (ce(t), n = ae(Zf.current), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Fs(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return Bs(t), null;
						}
						e = A(), Rr(t) ? Ir(t, e) : (e = Sd(i, r, n, e, !0), t.stateNode = e, Fs(t));
					}
					return Bs(t), null;
				case 5:
					if (ce(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Fs(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return Bs(t), null;
						}
						var o = A();
						if (Rr(t)) Ir(t, o);
						else {
							switch (a = ae(Zf.current), Bt(i, o.ancestorInfo), o = o.context, a = Iu(a), o) {
								case GS:
									a = a.createElementNS(Mm, i);
									break;
								case KS:
									a = a.createElementNS(jm, i);
									break;
								default: switch (i) {
									case "svg":
										a = a.createElementNS(Mm, i);
										break;
									case "math":
										a = a.createElementNS(jm, i);
										break;
									case "script":
										a = a.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
										break;
									case "select":
										a = typeof r.is == "string" ? a.createElement("select", { is: r.is }) : a.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
										break;
									default: a = typeof r.is == "string" ? a.createElement(i, { is: r.is }) : a.createElement(i), i.indexOf("-") === -1 && (i !== i.toLowerCase() && console.error("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", i), Object.prototype.toString.call(a) !== "[object HTMLUnknownElement]" || pp.call(YS, i) || (YS[i] = !0, console.error("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", i)));
								}
							}
							a[Hp] = t, a[Up] = r;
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
							a: switch (Su(a, i, r), i) {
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
							r && Fs(t);
						}
					}
					return Bs(t), Is(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
				case 6:
					if (e && t.stateNode != null) e.memoizedProps !== r && Fs(t);
					else {
						if (typeof r != "string" && t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
						if (e = ae(Zf.current), n = A(), Rr(t)) {
							if (e = t.stateNode, n = t.memoizedProps, i = !e_, r = null, a = Zg, a !== null) switch (a.tag) {
								case 3:
									i && (i = gd(e, n, r), i !== null && (Mr(t, 0).serverProps = i));
									break;
								case 27:
								case 5: r = a.memoizedProps, i && (i = gd(e, n, r), i !== null && (Mr(t, 0).serverProps = i));
							}
							e[Hp] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || yu(e.nodeValue, n)), e || Fr(t, !0);
						} else i = n.ancestorInfo.current, i != null && Vt(r, i.tag, n.ancestorInfo.implicitRootScope), e = Iu(e).createTextNode(r), e[Hp] = t, t.stateNode = e;
					}
					return Bs(t), null;
				case 31:
					if (n = t.memoizedState, e === null || e.memoizedState !== null) {
						if (r = Rr(t), n !== null) {
							if (e === null) {
								if (!r) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.");
								e[Hp] = t, Bs(t), (t.mode & q) !== K && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							} else Hr(), zr(), !(t.flags & 128) && (n = t.memoizedState = null), t.flags |= 4, Bs(t), (t.mode & q) !== K && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							e = !1;
						} else n = Br(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
						if (!e) return t.flags & 256 ? (da(t), t) : (da(t), null);
						if (t.flags & 128) throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
					}
					return Bs(t), null;
				case 13:
					if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
						if (i = r, a = Rr(t), i !== null && i.dehydrated !== null) {
							if (e === null) {
								if (!a) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
								a[Hp] = t, Bs(t), (t.mode & q) !== K && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							} else Hr(), zr(), !(t.flags & 128) && (i = t.memoizedState = null), t.flags |= 4, Bs(t), (t.mode & q) !== K && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							i = !1;
						} else i = Br(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
						if (!i) return t.flags & 256 ? (da(t), t) : (da(t), null);
					}
					return da(t), t.flags & 128 ? (t.lanes = n, (t.mode & q) !== K && xi(t), t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Rs(t, t.updateQueue), Bs(t), (t.mode & q) !== K && n && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration)), null);
				case 4: return k(t), e === null && ou(t.stateNode.containerInfo), Bs(t), null;
				case 10: return Gr(t.type, t), Bs(t), null;
				case 19:
					if (ie(fy, t), r = t.memoizedState, r === null) return Bs(t), null;
					if (i = (t.flags & 128) != 0, a = r.rendering, a === null) if (i) zs(r, !1);
					else {
						if (cx !== Ib || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (a = fa(e), a !== null) {
								for (t.flags |= 128, zs(r, !1), e = a.updateQueue, t.updateQueue = e, Rs(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) _r(n, e), n = n.sibling;
								return O(fy, fy.current & uy | dy, t), $g && Tr(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && vp() > bx && (t.flags |= 128, i = !0, zs(r, !1), t.lanes = 4194304);
					}
					else {
						if (!i) if (e = fa(a), e !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Rs(t, e), zs(r, !0), r.tail === null && r.tailMode === "hidden" && !a.alternate && !$g) return Bs(t), null;
						} else 2 * vp() - r.renderingStartTime > bx && n !== 536870912 && (t.flags |= 128, i = !0, zs(r, !1), t.lanes = 4194304);
						r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
					}
					return r.tail === null ? (Bs(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = vp(), e.sibling = null, n = fy.current, n = i ? n & uy | dy : n & uy, O(fy, n, t), $g && Tr(t, r.treeForkCount), e);
				case 22:
				case 23: return da(t), oa(t), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Bs(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Bs(t), n = t.updateQueue, n !== null && Rs(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ie(cv, t), null;
				case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Gr(m_, t), Bs(t), null;
				case 25: return null;
				case 30: return null;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function Hs(e, t) {
			switch (Or(t), t.tag) {
				case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & q) !== K && xi(t), t) : null;
				case 3: return Gr(m_, t), k(t), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
				case 26:
				case 27:
				case 5: return ce(t), null;
				case 31:
					if (t.memoizedState !== null) {
						if (da(t), t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						zr();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & q) !== K && xi(t), t) : null;
				case 13:
					if (da(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
						if (t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						zr();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & q) !== K && xi(t), t) : null;
				case 19: return ie(fy, t), null;
				case 4: return k(t), null;
				case 10: return Gr(t.type, t), null;
				case 22:
				case 23: return da(t), oa(t), e !== null && ie(cv, t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & q) !== K && xi(t), t) : null;
				case 24: return Gr(m_, t), null;
				case 25: return null;
				default: return null;
			}
		}
		function Us(e, t) {
			switch (Or(t), t.tag) {
				case 3:
					Gr(m_, t), k(t);
					break;
				case 26:
				case 27:
				case 5:
					ce(t);
					break;
				case 4:
					k(t);
					break;
				case 31:
					t.memoizedState !== null && da(t);
					break;
				case 13:
					da(t);
					break;
				case 19:
					ie(fy, t);
					break;
				case 10:
					Gr(t.type, t);
					break;
				case 22:
				case 23:
					da(t), oa(t), e !== null && ie(cv, t);
					break;
				case 24: Gr(m_, t);
			}
		}
		function Ws(e) {
			return (e.mode & q) !== K;
		}
		function Gs(e, t) {
			Ws(e) ? (bi(), qs(t, e), vi()) : qs(t, e);
		}
		function Ks(e, t, n) {
			Ws(e) ? (bi(), Js(n, e, t), vi()) : Js(n, e, t);
		}
		function qs(e, t) {
			try {
				var n = t.updateQueue, r = n === null ? null : n.lastEffect;
				if (r !== null) {
					var i = r.next;
					n = i;
					do {
						if ((n.tag & e) === e && (r = void 0, (e & hy) !== py && (eS = !0), r = M(t, Mv, n), (e & hy) !== py && (eS = !1), r !== void 0 && typeof r != "function")) {
							var a = void 0;
							a = (n.tag & gy) === 0 ? (n.tag & hy) === 0 ? "useEffect" : "useInsertionEffect" : "useLayoutEffect";
							var o = void 0;
							o = r === null ? " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof r.then == "function" ? "\n\nIt looks like you wrote " + a + "(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:\n\n" + a + "(() => {\n  async function fetchData() {\n    // You can await here\n    const response = await MyAPI.getData(someId);\n    // ...\n  }\n  fetchData();\n}, [someId]); // Or [] if effect doesn't need props or state\n\nLearn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching" : " You returned: " + r, M(t, function(e, t) {
								console.error("%s must not return anything besides a function, which is used for clean-up.%s", e, t);
							}, a, o);
						}
						n = n.next;
					} while (n !== i);
				}
			} catch (e) {
				Ml(t, t.return, e);
			}
		}
		function Js(e, t, n) {
			try {
				var r = t.updateQueue, i = r === null ? null : r.lastEffect;
				if (i !== null) {
					var a = i.next;
					r = a;
					do {
						if ((r.tag & e) === e) {
							var o = r.inst, s = o.destroy;
							s !== void 0 && (o.destroy = void 0, (e & hy) !== py && (eS = !0), i = t, M(i, Pv, i, n, s), (e & hy) !== py && (eS = !1));
						}
						r = r.next;
					} while (r !== a);
				}
			} catch (e) {
				Ml(t, t.return, e);
			}
		}
		function Ys(e, t) {
			Ws(e) ? (bi(), qs(t, e), vi()) : qs(t, e);
		}
		function Xs(e, t, n) {
			Ws(e) ? (bi(), Js(n, e, t), vi()) : Js(n, e, t);
		}
		function Zs(e) {
			var t = e.updateQueue;
			if (t !== null) {
				var n = e.stateNode;
				e.type.defaultProps || "ref" in e.memoizedProps || db || (n.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", D(e) || "instance"), n.state !== e.memoizedState && console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", D(e) || "instance"));
				try {
					M(e, ra, t, n);
				} catch (t) {
					Ml(e, e.return, t);
				}
			}
		}
		function Qs(e, t, n) {
			return e.getSnapshotBeforeUpdate(t, n);
		}
		function $s(e, t) {
			var n = t.memoizedProps, r = t.memoizedState;
			t = e.stateNode, e.type.defaultProps || "ref" in e.memoizedProps || db || (t.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", D(e) || "instance"), t.state !== e.memoizedState && console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", D(e) || "instance"));
			try {
				var i = Xo(e.type, n), a = M(e, Qs, t, i, r);
				n = gb, a !== void 0 || n.has(e.type) || (n.add(e.type), M(e, function() {
					console.error("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", D(e));
				})), t.__reactInternalSnapshotBeforeUpdate = a;
			} catch (t) {
				Ml(e, e.return, t);
			}
		}
		function ec(e, t, n) {
			n.props = Xo(e.type, e.memoizedProps), n.state = e.memoizedState, Ws(e) ? (bi(), M(e, Av, e, t, n), vi()) : M(e, Av, e, t, n);
		}
		function tc(e) {
			var t = e.ref;
			if (t !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var n = e.stateNode;
						break;
					case 30:
						n = e.stateNode;
						break;
					default: n = e.stateNode;
				}
				if (typeof t == "function") if (Ws(e)) try {
					bi(), e.refCleanup = t(n);
				} finally {
					vi();
				}
				else e.refCleanup = t(n);
				else typeof t == "string" ? console.error("String refs are no longer supported.") : t.hasOwnProperty("current") || console.error("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", D(e)), t.current = n;
			}
		}
		function nc(e, t) {
			try {
				M(e, tc, e);
			} catch (n) {
				Ml(e, t, n);
			}
		}
		function rc(e, t) {
			var n = e.ref, r = e.refCleanup;
			if (n !== null) if (typeof r == "function") try {
				if (Ws(e)) try {
					bi(), M(e, r);
				} finally {
					vi(e);
				}
				else M(e, r);
			} catch (n) {
				Ml(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				if (Ws(e)) try {
					bi(), M(e, n, null);
				} finally {
					vi(e);
				}
				else M(e, n, null);
			} catch (n) {
				Ml(e, t, n);
			}
			else n.current = null;
		}
		function ic(e, t, n, r) {
			var i = e.memoizedProps, a = i.id, o = i.onCommit;
			i = i.onRender, t = t === null ? "mount" : "update", tv && (t = "nested-update"), typeof i == "function" && i(a, t, e.actualDuration, e.treeBaseDuration, e.actualStartTime, n), typeof o == "function" && o(a, t, r, n);
		}
		function ac(e, t, n, r) {
			var i = e.memoizedProps;
			e = i.id, i = i.onPostCommit, t = t === null ? "mount" : "update", tv && (t = "nested-update"), typeof i == "function" && i(e, t, r, n);
		}
		function oc(e) {
			var t = e.type, n = e.memoizedProps, r = e.stateNode;
			try {
				M(e, Wu, r, t, n, e);
			} catch (t) {
				Ml(e, e.return, t);
			}
		}
		function sc(e, t, n) {
			try {
				M(e, Ku, e.stateNode, e.type, n, t, e);
			} catch (t) {
				Ml(e, e.return, t);
			}
		}
		function cc(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Xu(e.type) || e.tag === 4;
		}
		function lc(e) {
			a: for (;;) {
				for (; e.sibling === null;) {
					if (e.return === null || cc(e.return)) return null;
					e = e.return;
				}
				for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
					if (e.tag === 27 && Xu(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
					e.child.return = e, e = e.child;
				}
				if (!(e.flags & 2)) return e.stateNode;
			}
		}
		function uc(e, t, n) {
			var r = e.tag;
			if (r === 5 || r === 6) e = e.stateNode, t ? (Yu(n), (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t)) : (Yu(n), t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = $t));
			else if (r !== 4 && (r === 27 && Xu(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (uc(e, t, n), e = e.sibling; e !== null;) uc(e, t, n), e = e.sibling;
		}
		function dc(e, t, n) {
			var r = e.tag;
			if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
			else if (r !== 4 && (r === 27 && Xu(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (dc(e, t, n), e = e.sibling; e !== null;) dc(e, t, n), e = e.sibling;
		}
		function fc(e) {
			for (var t, n = e.return; n !== null;) {
				if (cc(n)) {
					t = n;
					break;
				}
				n = n.return;
			}
			if (t == null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
			switch (t.tag) {
				case 27:
					t = t.stateNode, n = lc(e), dc(e, n, t);
					break;
				case 5:
					n = t.stateNode, t.flags & 32 && (qu(n), t.flags &= -33), t = lc(e), dc(e, t, n);
					break;
				case 3:
				case 4:
					t = t.stateNode.containerInfo, n = lc(e), uc(e, n, t);
					break;
				default: throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
			}
		}
		function pc(e) {
			var t = e.stateNode, n = e.memoizedProps;
			try {
				M(e, Cd, e.type, n, t, e);
			} catch (t) {
				Ml(e, e.return, t);
			}
		}
		function mc(e, t) {
			return t.tag === 31 ? (t = t.memoizedState, e.memoizedState !== null && t === null) : t.tag === 13 ? (e = e.memoizedState, t = t.memoizedState, e !== null && e.dehydrated !== null && (t === null || t.dehydrated === null)) : t.tag === 3 ? e.memoizedState.isDehydrated && (t.flags & 256) == 0 : !1;
		}
		function hc(e, t) {
			if (e = e.containerInfo, qS = RC, e = Nn(e), Pn(e)) {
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
						var o = 0, s = -1, c = -1, l = 0, u = 0, d = e, f = null;
						b: for (;;) {
							for (var p; d !== n || i !== 0 && d.nodeType !== 3 || (s = o + i), d !== a || r !== 0 && d.nodeType !== 3 || (c = o + r), d.nodeType === 3 && (o += d.nodeValue.length), (p = d.firstChild) !== null;) f = d, d = p;
							for (;;) {
								if (d === e) break b;
								if (f === n && ++l === i && (s = o), f === a && ++u === r && (c = o), (p = d.nextSibling) !== null) break;
								d = f, f = d.parentNode;
							}
							d = p;
						}
						n = s === -1 || c === -1 ? null : {
							start: s,
							end: c
						};
					} else n = null;
				}
				n ||= {
					start: 0,
					end: 0
				};
			} else n = null;
			for (JS = {
				focusedElem: e,
				selectionRange: n
			}, RC = !1, xb = t; xb !== null;) if (t = xb, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, xb = e;
			else for (; xb !== null;) {
				switch (e = t = xb, n = e.alternate, i = e.flags, e.tag) {
					case 0:
						if (i & 4 && (e = e.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
						break;
					case 11:
					case 15: break;
					case 1:
						i & 1024 && n !== null && $s(e, n);
						break;
					case 3:
						if (i & 1024) {
							if (e = e.stateNode.containerInfo, n = e.nodeType, n === 9) sd(e);
							else if (n === 1) switch (e.nodeName) {
								case "HEAD":
								case "HTML":
								case "BODY":
									sd(e);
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
					default: if (i & 1024) throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
				}
				if (e = t.sibling, e !== null) {
					e.return = t.return, xb = e;
					break;
				}
				xb = t.return;
			}
		}
		function gc(e, t, n) {
			var r = li(), i = di(), a = pi(), o = mi(), s = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Oc(e, n), s & 4 && Gs(n, gy | my);
					break;
				case 1:
					if (Oc(e, n), s & 4) if (e = n.stateNode, t === null) n.type.defaultProps || "ref" in n.memoizedProps || db || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", D(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", D(n) || "instance")), Ws(n) ? (bi(), M(n, wv, n, e), vi()) : M(n, wv, n, e);
					else {
						var c = Xo(n.type, t.memoizedProps);
						t = t.memoizedState, n.type.defaultProps || "ref" in n.memoizedProps || db || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", D(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", D(n) || "instance")), Ws(n) ? (bi(), M(n, Ev, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate), vi()) : M(n, Ev, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate);
					}
					s & 64 && Zs(n), s & 512 && nc(n, n.return);
					break;
				case 3:
					if (t = ai(), Oc(e, n), s & 64 && (s = n.updateQueue, s !== null)) {
						if (c = null, n.child !== null) switch (n.child.tag) {
							case 27:
							case 5:
								c = n.child.stateNode;
								break;
							case 1: c = n.child.stateNode;
						}
						try {
							M(n, ra, s, c);
						} catch (e) {
							Ml(n, n.return, e);
						}
					}
					e.effectDuration += oi(t);
					break;
				case 27: t === null && s & 4 && pc(n);
				case 26:
				case 5:
					if (Oc(e, n), t === null) {
						if (s & 4) oc(n);
						else if (s & 64) {
							e = n.type, t = n.memoizedProps, c = n.stateNode;
							try {
								M(n, Gu, c, e, t, n);
							} catch (e) {
								Ml(n, n.return, e);
							}
						}
					}
					s & 512 && nc(n, n.return);
					break;
				case 12:
					if (s & 4) {
						s = ai(), Oc(e, n), e = n.stateNode, e.effectDuration += si(s);
						try {
							M(n, ic, n, t, b_, e.effectDuration);
						} catch (e) {
							Ml(n, n.return, e);
						}
					} else Oc(e, n);
					break;
				case 31:
					Oc(e, n), s & 4 && bc(e, n);
					break;
				case 13:
					Oc(e, n), s & 4 && xc(e, n), s & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (s = Il.bind(null, n), pd(e, s))));
					break;
				case 22:
					if (s = n.memoizedState !== null || _b, !s) {
						t = t !== null && t.memoizedState !== null || vb, c = _b;
						var l = vb;
						_b = s, (vb = t) && !l ? (Mc(e, n, (n.subtreeFlags & 8772) != 0), (n.mode & q) !== K && 0 <= J && 0 <= Y && .05 < Y - J && Gn(n, J, Y)) : Oc(e, n), _b = c, vb = l;
					}
					break;
				case 30: break;
				default: Oc(e, n);
			}
			(n.mode & q) !== K && 0 <= J && 0 <= Y && ((D_ || .05 < T_) && Jn(n, J, Y, T_, E_), n.alternate === null && n.return !== null && n.return.alternate !== null && .05 < Y - J && (mc(n.return.alternate, n.return) || Wn(n, J, Y, "Mount"))), ui(r), fi(i), E_ = a, D_ = o;
		}
		function _c(e) {
			var t = e.alternate;
			t !== null && (e.alternate = null, _c(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && He(t)), e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
		}
		function vc(e, t, n) {
			for (n = n.child; n !== null;) yc(e, t, n), n = n.sibling;
		}
		function yc(e, t, n) {
			if (Op && typeof Op.onCommitFiberUnmount == "function") try {
				Op.onCommitFiberUnmount(Dp, n);
			} catch (e) {
				kp || (kp = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			var r = li(), i = di(), a = pi(), o = mi();
			switch (n.tag) {
				case 26:
					vb || rc(n, t), vc(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (e = n.stateNode, e.parentNode.removeChild(e));
					break;
				case 27:
					vb || rc(n, t);
					var s = wb, c = Tb;
					Xu(n.type) && (wb = n.stateNode, Tb = !1), vc(e, t, n), M(n, wd, n.stateNode), wb = s, Tb = c;
					break;
				case 5: vb || rc(n, t);
				case 6:
					if (s = wb, c = Tb, wb = null, vc(e, t, n), wb = s, Tb = c, wb !== null) if (Tb) try {
						M(n, Qu, wb, n.stateNode);
					} catch (e) {
						Ml(n, t, e);
					}
					else try {
						M(n, Zu, wb, n.stateNode);
					} catch (e) {
						Ml(n, t, e);
					}
					break;
				case 18:
					wb !== null && (Tb ? (e = wb, $u(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), vf(e)) : $u(wb, n.stateNode));
					break;
				case 4:
					s = wb, c = Tb, wb = n.stateNode.containerInfo, Tb = !0, vc(e, t, n), wb = s, Tb = c;
					break;
				case 0:
				case 11:
				case 14:
				case 15:
					Js(hy, n, t), vb || Ks(n, t, gy), vc(e, t, n);
					break;
				case 1:
					vb || (rc(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function" && ec(n, t, s)), vc(e, t, n);
					break;
				case 21:
					vc(e, t, n);
					break;
				case 22:
					vb = (s = vb) || n.memoizedState !== null, vc(e, t, n), vb = s;
					break;
				default: vc(e, t, n);
			}
			(n.mode & q) !== K && 0 <= J && 0 <= Y && (D_ || .05 < T_) && Jn(n, J, Y, T_, E_), ui(r), fi(i), E_ = a, D_ = o;
		}
		function bc(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
				e = e.dehydrated;
				try {
					M(t, bd, e);
				} catch (e) {
					Ml(t, t.return, e);
				}
			}
		}
		function xc(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
				M(t, xd, e);
			} catch (e) {
				Ml(t, t.return, e);
			}
		}
		function Sc(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new bb()), t;
				case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new bb()), t;
				default: throw Error("Unexpected Suspense handler tag (" + e.tag + "). This is a bug in React.");
			}
		}
		function Cc(e, t) {
			var n = Sc(e);
			t.forEach(function(t) {
				if (!n.has(t)) {
					if (n.add(t), Ap) if (Sb !== null && Cb !== null) Hl(Cb, Sb);
					else throw Error("Expected finished root and lanes to be set. This is a bug in React.");
					var r = Ll.bind(null, e, t);
					t.then(r, r);
				}
			});
		}
		function wc(e, t) {
			var n = t.deletions;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = e, a = t, o = n[r], s = li(), c = a;
				a: for (; c !== null;) {
					switch (c.tag) {
						case 27:
							if (Xu(c.type)) {
								wb = c.stateNode, Tb = !1;
								break a;
							}
							break;
						case 5:
							wb = c.stateNode, Tb = !1;
							break a;
						case 3:
						case 4:
							wb = c.stateNode.containerInfo, Tb = !0;
							break a;
					}
					c = c.return;
				}
				if (wb === null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
				yc(i, a, o), wb = null, Tb = !1, (o.mode & q) !== K && 0 <= J && 0 <= Y && .05 < Y - J && Wn(o, J, Y, "Unmount"), ui(s), i = o, a = i.alternate, a !== null && (a.return = null), i.return = null;
			}
			if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Tc(t, e), t = t.sibling;
		}
		function Tc(e, t) {
			var n = li(), r = di(), i = pi(), a = mi(), o = e.alternate, s = e.flags;
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					wc(t, e), Ec(e), s & 4 && (Js(hy | my, e, e.return), qs(hy | my, e), Ks(e, e.return, gy | my));
					break;
				case 1:
					if (wc(t, e), Ec(e), s & 512 && (vb || o === null || rc(o, o.return)), s & 64 && _b && (s = e.updateQueue, s !== null && (o = s.callbacks, o !== null))) {
						var c = s.shared.hiddenCallbacks;
						s.shared.hiddenCallbacks = c === null ? o : c.concat(o);
					}
					break;
				case 26:
					if (c = Eb, wc(t, e), Ec(e), s & 512 && (vb || o === null || rc(o, o.return)), s & 4) {
						var l = o === null ? null : o.memoizedState;
						if (s = e.memoizedState, o === null) if (s === null) if (e.stateNode === null) {
							a: {
								s = e.type, o = e.memoizedProps, c = c.ownerDocument || c;
								b: switch (s) {
									case "title":
										l = c.getElementsByTagName("title")[0], (!l || l[Yp] || l[Hp] || l.namespaceURI === Mm || l.hasAttribute("itemprop")) && (l = c.createElement(s), c.head.insertBefore(l, c.querySelector("head > title"))), Su(l, s, o), l[Hp] = e, qe(l), s = l;
										break a;
									case "link":
										var u = Rd("link", "href", c).get(s + (o.href || ""));
										if (u) {
											for (var d = 0; d < u.length; d++) if (l = u[d], l.getAttribute("href") === (o.href == null || o.href === "" ? null : o.href) && l.getAttribute("rel") === (o.rel == null ? null : o.rel) && l.getAttribute("title") === (o.title == null ? null : o.title) && l.getAttribute("crossorigin") === (o.crossOrigin == null ? null : o.crossOrigin)) {
												u.splice(d, 1);
												break b;
											}
										}
										l = c.createElement(s), Su(l, s, o), c.head.appendChild(l);
										break;
									case "meta":
										if (u = Rd("meta", "content", c).get(s + (o.content || ""))) {
											for (d = 0; d < u.length; d++) if (l = u[d], N(o.content, "content"), l.getAttribute("content") === (o.content == null ? null : "" + o.content) && l.getAttribute("name") === (o.name == null ? null : o.name) && l.getAttribute("property") === (o.property == null ? null : o.property) && l.getAttribute("http-equiv") === (o.httpEquiv == null ? null : o.httpEquiv) && l.getAttribute("charset") === (o.charSet == null ? null : o.charSet)) {
												u.splice(d, 1);
												break b;
											}
										}
										l = c.createElement(s), Su(l, s, o), c.head.appendChild(l);
										break;
									default: throw Error("getNodesForType encountered a type it did not expect: \"" + s + "\". This is a bug in React.");
								}
								l[Hp] = e, qe(l), s = l;
							}
							e.stateNode = s;
						} else zd(c, e.type, e.stateNode);
						else e.stateNode = Pd(c, s, e.memoizedProps);
						else l === s ? s === null && e.stateNode !== null && sc(e, e.memoizedProps, o.memoizedProps) : (l === null ? o.stateNode !== null && (o = o.stateNode, o.parentNode.removeChild(o)) : l.count--, s === null ? zd(c, e.type, e.stateNode) : Pd(c, s, e.memoizedProps));
					}
					break;
				case 27:
					wc(t, e), Ec(e), s & 512 && (vb || o === null || rc(o, o.return)), o !== null && s & 4 && sc(e, e.memoizedProps, o.memoizedProps);
					break;
				case 5:
					if (wc(t, e), Ec(e), s & 512 && (vb || o === null || rc(o, o.return)), e.flags & 32) {
						c = e.stateNode;
						try {
							M(e, qu, c);
						} catch (t) {
							Ml(e, e.return, t);
						}
					}
					s & 4 && e.stateNode != null && (c = e.memoizedProps, sc(e, c, o === null ? c : o.memoizedProps)), s & 1024 && (yb = !0, e.type !== "form" && console.error("Unexpected host component type. Expected a form. This is a bug in React."));
					break;
				case 6:
					if (wc(t, e), Ec(e), s & 4) {
						if (e.stateNode === null) throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
						s = e.memoizedProps, o = o === null ? s : o.memoizedProps, c = e.stateNode;
						try {
							M(e, Ju, c, o, s);
						} catch (t) {
							Ml(e, e.return, t);
						}
					}
					break;
				case 3:
					if (c = ai(), pC = null, l = Eb, Eb = Td(t.containerInfo), wc(t, e), Eb = l, Ec(e), s & 4 && o !== null && o.memoizedState.isDehydrated) try {
						M(e, yd, t.containerInfo);
					} catch (t) {
						Ml(e, e.return, t);
					}
					yb && (yb = !1, Dc(e)), t.effectDuration += oi(c);
					break;
				case 4:
					s = Eb, Eb = Td(e.stateNode.containerInfo), wc(t, e), Ec(e), Eb = s;
					break;
				case 12:
					s = ai(), wc(t, e), Ec(e), e.stateNode.effectDuration += si(s);
					break;
				case 31:
					wc(t, e), Ec(e), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, Cc(e, s)));
					break;
				case 13:
					wc(t, e), Ec(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (_x = vp()), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, Cc(e, s)));
					break;
				case 22:
					c = e.memoizedState !== null;
					var f = o !== null && o.memoizedState !== null, p = _b, m = vb;
					if (_b = p || c, vb = m || f, wc(t, e), vb = m, _b = p, f && !c && !p && !m && (e.mode & q) !== K && 0 <= J && 0 <= Y && .05 < Y - J && Gn(e, J, Y), Ec(e), s & 8192) a: for (t = e.stateNode, t._visibility = c ? t._visibility & ~Dg : t._visibility | Dg, !c || o === null || f || _b || vb || (Ac(e), (e.mode & q) !== K && 0 <= J && 0 <= Y && .05 < Y - J && Wn(e, J, Y, "Disconnect")), o = null, t = e;;) {
						if (t.tag === 5 || t.tag === 26) {
							if (o === null) {
								f = o = t;
								try {
									l = f.stateNode, c ? M(f, nd, l) : M(f, ad, f.stateNode, f.memoizedProps);
								} catch (e) {
									Ml(f, f.return, e);
								}
							}
						} else if (t.tag === 6) {
							if (o === null) {
								f = t;
								try {
									u = f.stateNode, c ? M(f, rd, u) : M(f, od, u, f.memoizedProps);
								} catch (e) {
									Ml(f, f.return, e);
								}
							}
						} else if (t.tag === 18) {
							if (o === null) {
								f = t;
								try {
									d = f.stateNode, c ? M(f, td, d) : M(f, id, f.stateNode);
								} catch (e) {
									Ml(f, f.return, e);
								}
							}
						} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
							t.child.return = t, t = t.child;
							continue;
						}
						if (t === e) break a;
						for (; t.sibling === null;) {
							if (t.return === null || t.return === e) break a;
							o === t && (o = null), t = t.return;
						}
						o === t && (o = null), t.sibling.return = t.return, t = t.sibling;
					}
					s & 4 && (s = e.updateQueue, s !== null && (o = s.retryQueue, o !== null && (s.retryQueue = null, Cc(e, o))));
					break;
				case 19:
					wc(t, e), Ec(e), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, Cc(e, s)));
					break;
				case 30: break;
				case 21: break;
				default: wc(t, e), Ec(e);
			}
			(e.mode & q) !== K && 0 <= J && 0 <= Y && ((D_ || .05 < T_) && Jn(e, J, Y, T_, E_), e.alternate === null && e.return !== null && e.return.alternate !== null && .05 < Y - J && (mc(e.return.alternate, e.return) || Wn(e, J, Y, "Mount"))), ui(n), fi(r), E_ = i, D_ = a;
		}
		function Ec(e) {
			var t = e.flags;
			if (t & 2) {
				try {
					M(e, fc, e);
				} catch (t) {
					Ml(e, e.return, t);
				}
				e.flags &= -3;
			}
			t & 4096 && (e.flags &= -4097);
		}
		function Dc(e) {
			if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
				var t = e;
				Dc(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
			}
		}
		function Oc(e, t) {
			if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) gc(e, t.alternate, t), t = t.sibling;
		}
		function kc(e) {
			var t = li(), n = di(), r = pi(), i = mi();
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Ks(e, e.return, gy), Ac(e);
					break;
				case 1:
					rc(e, e.return);
					var a = e.stateNode;
					typeof a.componentWillUnmount == "function" && ec(e, e.return, a), Ac(e);
					break;
				case 27: M(e, wd, e.stateNode);
				case 26:
				case 5:
					rc(e, e.return), Ac(e);
					break;
				case 22:
					e.memoizedState === null && Ac(e);
					break;
				case 30:
					Ac(e);
					break;
				default: Ac(e);
			}
			(e.mode & q) !== K && 0 <= J && 0 <= Y && (D_ || .05 < T_) && Jn(e, J, Y, T_, E_), ui(t), fi(n), E_ = r, D_ = i;
		}
		function Ac(e) {
			for (e = e.child; e !== null;) kc(e), e = e.sibling;
		}
		function jc(e, t, n, r) {
			var i = li(), a = di(), o = pi(), s = mi(), c = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Mc(e, n, r), Gs(n, gy);
					break;
				case 1:
					if (Mc(e, n, r), t = n.stateNode, typeof t.componentDidMount == "function" && M(n, wv, n, t), t = n.updateQueue, t !== null) {
						e = n.stateNode;
						try {
							M(n, na, t, e);
						} catch (e) {
							Ml(n, n.return, e);
						}
					}
					r && c & 64 && Zs(n), nc(n, n.return);
					break;
				case 27: pc(n);
				case 26:
				case 5:
					Mc(e, n, r), r && t === null && c & 4 && oc(n), nc(n, n.return);
					break;
				case 12:
					if (r && c & 4) {
						c = ai(), Mc(e, n, r), r = n.stateNode, r.effectDuration += si(c);
						try {
							M(n, ic, n, t, b_, r.effectDuration);
						} catch (e) {
							Ml(n, n.return, e);
						}
					} else Mc(e, n, r);
					break;
				case 31:
					Mc(e, n, r), r && c & 4 && bc(e, n);
					break;
				case 13:
					Mc(e, n, r), r && c & 4 && xc(e, n);
					break;
				case 22:
					n.memoizedState === null && Mc(e, n, r), nc(n, n.return);
					break;
				case 30: break;
				default: Mc(e, n, r);
			}
			(n.mode & q) !== K && 0 <= J && 0 <= Y && (D_ || .05 < T_) && Jn(n, J, Y, T_, E_), ui(i), fi(a), E_ = o, D_ = s;
		}
		function Mc(e, t, n) {
			for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) jc(e, t.alternate, t, n), t = t.sibling;
		}
		function Nc(e, t) {
			var n = null;
			e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && ti(e), n != null && ni(n));
		}
		function Pc(e, t) {
			e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (ti(t), e != null && ni(e));
		}
		function Fc(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (t = t.child; t !== null;) {
				var a = t.sibling;
				Ic(e, t, n, r, a === null ? i : a.actualStartTime), t = a;
			}
		}
		function Ic(e, t, n, r, i) {
			var a = li(), o = di(), s = pi(), c = mi(), l = xg, u = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					(t.mode & q) !== K && 0 < t.actualStartTime && t.flags & 1 && Kn(t, t.actualStartTime, i, Db, n), Fc(e, t, n, r, i), u & 2048 && Ys(t, _y | my);
					break;
				case 1:
					(t.mode & q) !== K && 0 < t.actualStartTime && (t.flags & 128 ? qn(t, t.actualStartTime, i, []) : t.flags & 1 && Kn(t, t.actualStartTime, i, Db, n)), Fc(e, t, n, r, i);
					break;
				case 3:
					var d = ai(), f = Db;
					Db = t.alternate !== null && t.alternate.memoizedState.isDehydrated && (t.flags & 256) == 0, Fc(e, t, n, r, i), Db = f, u & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), r = t.memoizedState.cache, r !== n && (ti(r), n != null && ni(n))), e.passiveEffectDuration += oi(d);
					break;
				case 12:
					if (u & 2048) {
						u = ai(), Fc(e, t, n, r, i), e = t.stateNode, e.passiveEffectDuration += si(u);
						try {
							M(t, ac, t, t.alternate, b_, e.passiveEffectDuration);
						} catch (e) {
							Ml(t, t.return, e);
						}
					} else Fc(e, t, n, r, i);
					break;
				case 31:
					u = Db, d = t.alternate === null ? null : t.alternate.memoizedState, f = t.memoizedState, d !== null && f === null ? (f = t.deletions, f !== null && 0 < f.length && f[0].tag === 18 ? (Db = !1, d = d.hydrationErrors, d !== null && qn(t, t.actualStartTime, i, d)) : Db = !0) : Db = !1, Fc(e, t, n, r, i), Db = u;
					break;
				case 13:
					u = Db, d = t.alternate === null ? null : t.alternate.memoizedState, f = t.memoizedState, d === null || d.dehydrated === null || f !== null && f.dehydrated !== null ? Db = !1 : (f = t.deletions, f !== null && 0 < f.length && f[0].tag === 18 ? (Db = !1, d = d.hydrationErrors, d !== null && qn(t, t.actualStartTime, i, d)) : Db = !0), Fc(e, t, n, r, i), Db = u;
					break;
				case 23: break;
				case 22:
					f = t.stateNode, d = t.alternate, t.memoizedState === null ? f._visibility & Og ? Fc(e, t, n, r, i) : (f._visibility |= Og, Lc(e, t, n, r, (t.subtreeFlags & 10256) != 0 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), i), (t.mode & q) === K || Db || (e = t.actualStartTime, 0 <= e && .05 < i - e && Gn(t, e, i), 0 <= J && 0 <= Y && .05 < Y - J && Gn(t, J, Y))) : f._visibility & Og ? Fc(e, t, n, r, i) : zc(e, t, n, r, i), u & 2048 && Nc(d, t);
					break;
				case 24:
					Fc(e, t, n, r, i), u & 2048 && Pc(t.alternate, t);
					break;
				default: Fc(e, t, n, r, i);
			}
			(t.mode & q) !== K && ((e = !Db && t.alternate === null && t.return !== null && t.return.alternate !== null) && (n = t.actualStartTime, 0 <= n && .05 < i - n && Wn(t, n, i, "Mount")), 0 <= J && 0 <= Y && ((D_ || .05 < T_) && Jn(t, J, Y, T_, E_), e && .05 < Y - J && Wn(t, J, Y, "Mount"))), ui(a), fi(o), E_ = s, D_ = c, xg = l;
		}
		function Lc(e, t, n, r, i, a) {
			for (i &&= (t.subtreeFlags & 10256) != 0 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), t = t.child; t !== null;) {
				var o = t.sibling;
				Rc(e, t, n, r, i, o === null ? a : o.actualStartTime), t = o;
			}
		}
		function Rc(e, t, n, r, i, a) {
			var o = li(), s = di(), c = pi(), l = mi(), u = xg;
			i && (t.mode & q) !== K && 0 < t.actualStartTime && t.flags & 1 && Kn(t, t.actualStartTime, a, Db, n);
			var d = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					Lc(e, t, n, r, i, a), Ys(t, _y);
					break;
				case 23: break;
				case 22:
					var f = t.stateNode;
					t.memoizedState === null ? (f._visibility |= Og, Lc(e, t, n, r, i, a)) : f._visibility & Og ? Lc(e, t, n, r, i, a) : zc(e, t, n, r, a), i && d & 2048 && Nc(t.alternate, t);
					break;
				case 24:
					Lc(e, t, n, r, i, a), i && d & 2048 && Pc(t.alternate, t);
					break;
				default: Lc(e, t, n, r, i, a);
			}
			(t.mode & q) !== K && 0 <= J && 0 <= Y && (D_ || .05 < T_) && Jn(t, J, Y, T_, E_), ui(o), fi(s), E_ = c, D_ = l, xg = u;
		}
		function zc(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (var a = t.child; a !== null;) {
				t = a.sibling;
				var o = e, s = n, c = r, l = t === null ? i : t.actualStartTime, u = xg;
				(a.mode & q) !== K && 0 < a.actualStartTime && a.flags & 1 && Kn(a, a.actualStartTime, l, Db, s);
				var d = a.flags;
				switch (a.tag) {
					case 22:
						zc(o, a, s, c, l), d & 2048 && Nc(a.alternate, a);
						break;
					case 24:
						zc(o, a, s, c, l), d & 2048 && Pc(a.alternate, a);
						break;
					default: zc(o, a, s, c, l);
				}
				xg = u, a = t;
			}
		}
		function Bc(e, t, n) {
			if (e.subtreeFlags & Ob) for (e = e.child; e !== null;) Vc(e, t, n), e = e.sibling;
		}
		function Vc(e, t, n) {
			switch (e.tag) {
				case 26:
					Bc(e, t, n), e.flags & Ob && e.memoizedState !== null && Hd(n, Eb, e.memoizedState, e.memoizedProps);
					break;
				case 5:
					Bc(e, t, n);
					break;
				case 3:
				case 4:
					var r = Eb;
					Eb = Td(e.stateNode.containerInfo), Bc(e, t, n), Eb = r;
					break;
				case 22:
					e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ob, Ob = 16777216, Bc(e, t, n), Ob = r) : Bc(e, t, n));
					break;
				default: Bc(e, t, n);
			}
		}
		function Hc(e) {
			var t = e.alternate;
			if (t !== null && (e = t.child, e !== null)) {
				t.child = null;
				do
					t = e.sibling, e.sibling = null, e = t;
				while (e !== null);
			}
		}
		function Uc(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = li();
					xb = r, qc(r, e), (r.mode & q) !== K && 0 <= J && 0 <= Y && .05 < Y - J && Wn(r, J, Y, "Unmount"), ui(i);
				}
				Hc(e);
			}
			if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Wc(e), e = e.sibling;
		}
		function Wc(e) {
			var t = li(), n = di(), r = pi(), i = mi();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					Uc(e), e.flags & 2048 && Xs(e, e.return, _y | my);
					break;
				case 3:
					var a = ai();
					Uc(e), e.stateNode.passiveEffectDuration += oi(a);
					break;
				case 12:
					a = ai(), Uc(e), e.stateNode.passiveEffectDuration += si(a);
					break;
				case 22:
					a = e.stateNode, e.memoizedState !== null && a._visibility & Og && (e.return === null || e.return.tag !== 13) ? (a._visibility &= ~Og, Gc(e), (e.mode & q) !== K && 0 <= J && 0 <= Y && .05 < Y - J && Wn(e, J, Y, "Disconnect")) : Uc(e);
					break;
				default: Uc(e);
			}
			(e.mode & q) !== K && 0 <= J && 0 <= Y && (D_ || .05 < T_) && Jn(e, J, Y, T_, E_), ui(t), fi(n), D_ = i, E_ = r;
		}
		function Gc(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = li();
					xb = r, qc(r, e), (r.mode & q) !== K && 0 <= J && 0 <= Y && .05 < Y - J && Wn(r, J, Y, "Unmount"), ui(i);
				}
				Hc(e);
			}
			for (e = e.child; e !== null;) Kc(e), e = e.sibling;
		}
		function Kc(e) {
			var t = li(), n = di(), r = pi(), i = mi();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					Xs(e, e.return, _y), Gc(e);
					break;
				case 22:
					var a = e.stateNode;
					a._visibility & Og && (a._visibility &= ~Og, Gc(e));
					break;
				default: Gc(e);
			}
			(e.mode & q) !== K && 0 <= J && 0 <= Y && (D_ || .05 < T_) && Jn(e, J, Y, T_, E_), ui(t), fi(n), D_ = i, E_ = r;
		}
		function qc(e, t) {
			for (; xb !== null;) {
				var n = xb, r = n, i = t, a = li(), o = di(), s = pi(), c = mi();
				switch (r.tag) {
					case 0:
					case 11:
					case 15:
						Xs(r, i, _y);
						break;
					case 23:
					case 22:
						r.memoizedState !== null && r.memoizedState.cachePool !== null && (i = r.memoizedState.cachePool.pool, i != null && ti(i));
						break;
					case 24: ni(r.memoizedState.cache);
				}
				if ((r.mode & q) !== K && 0 <= J && 0 <= Y && (D_ || .05 < T_) && Jn(r, J, Y, T_, E_), ui(a), fi(o), D_ = c, E_ = s, r = n.child, r !== null) r.return = n, xb = r;
				else a: for (n = e; xb !== null;) {
					if (r = xb, a = r.sibling, o = r.return, _c(r), r === n) {
						xb = null;
						break a;
					}
					if (a !== null) {
						a.return = o, xb = a;
						break a;
					}
					xb = o;
				}
			}
		}
		function Jc() {
			jb.forEach(function(e) {
				return e();
			});
		}
		function Yc() {
			var e = typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0;
			return e || G.actQueue === null || console.error("The current testing environment is not configured to support act(...)"), e;
		}
		function Xc(e) {
			if ((Ub & Pb) !== Nb && $ !== 0) return $ & -$;
			var t = G.T;
			return t === null ? Be() : (t._updatedFibers ||= /* @__PURE__ */ new Set(), t._updatedFibers.add(e), $l());
		}
		function Zc() {
			if (fx === 0) if (!($ & 536870912) || $g) {
				var e = Fp;
				Fp <<= 1, !(Fp & 3932160) && (Fp = 262144), fx = e;
			} else fx = 536870912;
			return e = cy.current, e !== null && (e.flags |= 32), fx;
		}
		function Qc(e, t, n) {
			if (eS && console.error("useInsertionEffect must not schedule updates."), Yx && (Xx = !0), (e === Wb && (nx === Jb || nx === tx) || e.cancelPendingCommit !== null) && (ol(e, 0), nl(e, $, fx, !1)), je(e, n), (Ub & Pb) !== Nb && e === Wb) {
				if (fp) switch (t.tag) {
					case 0:
					case 11:
					case 15:
						e = Gb && D(Gb) || "Unknown", rS.has(e) || (rS.add(e), t = D(t) || "Unknown", console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render", t, e, e));
						break;
					case 1: nS ||= (console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), !0);
				}
			} else Ap && Le(e, t, n), Wl(t), e === Wb && ((Ub & Pb) === Nb && (ux |= n), cx === Bb && nl(e, $, fx, !1)), Gl(e);
		}
		function $c(e, t, n) {
			if ((Ub & (Pb | Fb)) !== Nb) throw Error("Should not already be working.");
			if ($ !== 0 && Gb !== null) {
				var r = Gb, i = vp();
				switch ($_) {
					case Yb:
					case Jb:
						var a = ev;
						_g && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Suspended", a, i, vg, void 0, "primary-light")) : console.timeStamp("Suspended", a, i, vg, void 0, "primary-light"));
						break;
					case tx:
						a = ev, _g && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Action", a, i, vg, void 0, "primary-light")) : console.timeStamp("Action", a, i, vg, void 0, "primary-light"));
						break;
					default: _g && (r = i - ev, 3 > r || console.timeStamp("Blocked", ev, i, vg, void 0, 5 > r ? "primary-light" : 10 > r ? "primary" : 100 > r ? "primary-dark" : "error"));
				}
			}
			a = (n = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || De(e, t)) ? hl(e, t) : pl(e, t, !0);
			var o = n;
			do {
				if (a === Ib) {
					ax && !n && nl(e, t, 0, !1), t = nx, ev = h_(), $_ = t;
					break;
				} else {
					if (r = vp(), i = e.current.alternate, o && !tl(i)) {
						Un(t), i = y_, a = r, !_g || a <= i || (Cx ? Cx.run(console.timeStamp.bind(console, "Teared Render", i, a, bg, yg, "error")) : console.timeStamp("Teared Render", i, a, bg, yg, "error")), al(t, r), a = pl(e, t, !1), o = !1;
						continue;
					}
					if (a === Rb) {
						if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
						else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
						if (s !== 0) {
							Un(t), $n(y_, r, t, Cx), al(t, r), t = s;
							a: {
								r = e, a = o, o = mx;
								var c = r.current.memoizedState.isDehydrated;
								if (c && (ol(r, s).flags |= 256), s = pl(r, s, !1), s !== Rb) {
									if (ox && !c) {
										r.errorRecoveryDisabledLanes |= a, ux |= a, a = Bb;
										break a;
									}
									r = hx, hx = o, r !== null && (hx === null ? hx = r : hx.push.apply(hx, r));
								}
								a = s;
							}
							if (o = !1, a !== Rb) continue;
							r = vp();
						}
					}
					if (a === Lb) {
						Un(t), $n(y_, r, t, Cx), al(t, r), ol(e, 0), nl(e, t, 0, !0);
						break;
					}
					a: {
						switch (n = e, a) {
							case Ib:
							case Lb: throw Error("Root did not complete. This is a bug in React.");
							case Bb: if ((t & 4194048) !== t) break;
							case Vb:
								Un(t), Xn(y_, r, t, Cx), al(t, r), i = t, i & 127 ? L_ = r : i & 4194048 && (J_ = r), nl(n, t, fx, !ix);
								break a;
							case Rb:
								hx = null;
								break;
							case zb:
							case Hb: break;
							default: throw Error("Unknown root exit status.");
						}
						if (G.actQueue !== null) Cl(n, i, t, hx, Sx, gx, fx, ux, px, a, null, null, y_, r);
						else {
							if ((t & 62914560) === t && (o = _x + yx - vp(), 10 < o)) {
								if (nl(n, t, fx, !ix), Ee(n, 0, !0) !== 0) break a;
								Rx = t, n.timeoutHandle = QS(el.bind(null, n, i, hx, Sx, gx, t, fx, ux, px, ix, a, "Throttled", y_, r), o);
								break a;
							}
							el(n, i, hx, Sx, gx, t, fx, ux, px, ix, a, null, y_, r);
						}
					}
				}
				break;
			} while (1);
			Gl(e);
		}
		function el(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.timeoutHandle = eC;
			var m = t.subtreeFlags, h = null;
			if ((m & 8192 || (m & 16785408) == 16785408) && (h = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: $t
			}, Vc(t, a, h), m = (a & 62914560) === a ? _x - vp() : (a & 4194048) === a ? vx - vp() : 0, m = Ud(h, m), m !== null)) {
				Rx = a, e.cancelPendingCommit = m(Cl.bind(null, e, t, a, n, r, i, o, s, c, u, h, h.waitingForViewTransition ? "Waiting for the previous Animation" : 0 < h.count ? 0 < h.imgCount ? "Suspended on CSS and Images" : "Suspended on CSS" : h.imgCount === 1 ? "Suspended on an Image" : 0 < h.imgCount ? "Suspended on Images" : null, f, p)), nl(e, a, o, !l);
				return;
			}
			Cl(e, t, a, n, r, i, o, s, c, u, h, d, f, p);
		}
		function tl(e) {
			for (var t = e;;) {
				var n = t.tag;
				if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
					var i = n[r], a = i.getSnapshot;
					i = i.value;
					try {
						if (!Bh(a(), i)) return !1;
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
		function nl(e, t, n, r) {
			t &= ~dx, t &= ~ux, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
			for (var i = t; 0 < i;) {
				var a = 31 - jp(i), o = 1 << a;
				r[a] = -1, i &= ~o;
			}
			n !== 0 && Ne(e, n, t);
		}
		function rl() {
			return (Ub & (Pb | Fb)) === Nb ? (V(0, !1), !1) : !0;
		}
		function il() {
			if (Gb !== null) {
				if (nx === Kb) var e = Gb.return;
				else e = Gb, Ur(), Ca(e), Uv = null, Wv = 0, e = Gb;
				for (; e !== null;) Us(e.alternate, e), e = e.return;
				Gb = null;
			}
		}
		function al(e, t) {
			e & 127 && (O_ = t), e & 4194048 && (R_ = t), e & 62914560 && (Y_ = t), e & 2080374784 && (X_ = t);
		}
		function ol(e, t) {
			_g && (console.timeStamp("Blocking Track", .003, .003, "Blocking", yg, "primary-light"), console.timeStamp("Transition Track", .003, .003, "Transition", yg, "primary-light"), console.timeStamp("Suspense Track", .003, .003, "Suspense", yg, "primary-light"), console.timeStamp("Idle Track", .003, .003, "Idle", yg, "primary-light"));
			var n = y_;
			if (y_ = h_(), $ !== 0 && 0 < n) {
				if (Un($), cx === zb || cx === Bb) Xn(n, y_, t, Cx);
				else {
					var r = y_, i = Cx;
					if (_g && !(r <= n)) {
						var a = (t & 738197653) === t ? "tertiary-dark" : "primary-dark", o = (t & 536870912) === t ? "Prewarm" : (t & 201326741) === t ? "Interrupted Hydration" : "Interrupted Render";
						i ? i.run(console.timeStamp.bind(console, o, n, r, bg, yg, a)) : console.timeStamp(o, n, r, bg, yg, a);
					}
				}
				al($, y_);
			}
			if (n = Cx, Cx = null, t & 127) {
				Cx = A_, i = 0 <= k_ && k_ < O_ ? O_ : k_, r = 0 <= P_ && P_ < O_ ? O_ : P_, a = 0 <= r ? r : 0 <= i ? i : y_, 0 <= L_ ? (Un(2), Zn(L_, a, t, n)) : Z_ & 127 && (Un(2), nr(O_, a, Q_)), n = i;
				var s = r, c = F_, l = 0 < I_, u = j_ === __, d = j_ === v_;
				if (i = y_, r = A_, a = M_, o = N_, _g) {
					if (bg = "Blocking", 0 < n ? n > i && (n = i) : n = i, 0 < s ? s > n && (s = n) : s = n, c !== null && n > s) {
						var f = l ? "secondary-light" : "warning";
						r ? r.run(console.timeStamp.bind(console, l ? "Consecutive" : "Event: " + c, s, n, bg, yg, f)) : console.timeStamp(l ? "Consecutive" : "Event: " + c, s, n, bg, yg, f);
					}
					i > n && (s = u ? "error" : (t & 738197653) === t ? "tertiary-light" : "primary-light", u = d ? "Promise Resolved" : u ? "Cascading Update" : 5 < i - n ? "Update Blocked" : "Update", d = [], o != null && d.push(["Component name", o]), a != null && d.push(["Method name", a]), n = {
						start: n,
						end: i,
						detail: { devtools: {
							properties: d,
							track: bg,
							trackGroup: yg,
							color: s
						} }
					}, r ? r.run(performance.measure.bind(performance, u, n)) : performance.measure(u, n));
				}
				k_ = -1.1, j_ = 0, N_ = M_ = null, L_ = -1.1, I_ = P_, P_ = -1.1, O_ = h_();
			}
			if (t & 4194048 && (Cx = H_, i = 0 <= z_ && z_ < R_ ? R_ : z_, n = 0 <= B_ && B_ < R_ ? R_ : B_, r = 0 <= G_ && G_ < R_ ? R_ : G_, a = 0 <= r ? r : 0 <= n ? n : y_, 0 <= J_ ? (Un(256), Zn(J_, a, t, Cx)) : Z_ & 4194048 && (Un(256), nr(R_, a, Q_)), d = r, s = K_, c = 0 < q_, l = V_ === v_, a = y_, r = H_, o = U_, u = W_, _g && (bg = "Transition", 0 < n ? n > a && (n = a) : n = a, 0 < i ? i > n && (i = n) : i = n, 0 < d ? d > i && (d = i) : d = i, i > d && s !== null && (f = c ? "secondary-light" : "warning", r ? r.run(console.timeStamp.bind(console, c ? "Consecutive" : "Event: " + s, d, i, bg, yg, f)) : console.timeStamp(c ? "Consecutive" : "Event: " + s, d, i, bg, yg, f)), n > i && (r ? r.run(console.timeStamp.bind(console, "Action", i, n, bg, yg, "primary-dark")) : console.timeStamp("Action", i, n, bg, yg, "primary-dark")), a > n && (i = l ? "Promise Resolved" : 5 < a - n ? "Update Blocked" : "Update", d = [], u != null && d.push(["Component name", u]), o != null && d.push(["Method name", o]), n = {
				start: n,
				end: a,
				detail: { devtools: {
					properties: d,
					track: bg,
					trackGroup: yg,
					color: "primary-light"
				} }
			}, r ? r.run(performance.measure.bind(performance, i, n)) : performance.measure(i, n))), B_ = z_ = -1.1, V_ = 0, J_ = -1.1, q_ = G_, G_ = -1.1, R_ = h_()), t & 62914560 && Z_ & 62914560 && (Un(4194304), nr(Y_, y_, Q_)), t & 2080374784 && Z_ & 2080374784 && (Un(268435456), nr(X_, y_, Q_)), n = e.timeoutHandle, n !== eC && (e.timeoutHandle = eC, $S(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Rx = 0, il(), Wb = e, Gb = n = gr(e.current, null), $ = t, nx = Kb, rx = null, ix = !1, ax = De(e, t), ox = !1, cx = Ib, px = fx = dx = ux = lx = 0, hx = mx = null, gx = !1, t & 8 && (t |= t & 32), r = e.entangledLanes, r !== 0) for (e = e.entanglements, r &= t; 0 < r;) i = 31 - jp(r), a = 1 << i, t |= e[i], r &= ~a;
			return sx = t, rr(), e = og(), 1e3 < e - ig && (G.recentlyCreatedOwnerStacks = 0, ig = e), lv.discardPendingWarnings(), n;
		}
		function sl(e, t) {
			Z = null, G.H = Ly, G.getCurrentStack = null, fp = !1, dp = null, t === Lv || t === zv ? (t = Mi(), nx = Yb) : t === Rv ? (t = Mi(), nx = Xb) : nx = t === ab ? ex : typeof t == "object" && t && typeof t.then == "function" ? Qb : qb, rx = t;
			var n = Gb;
			n === null ? (cx = Lb, es(e, wr(t, e.current))) : n.mode & q && gi(n);
		}
		function cl() {
			var e = cy.current;
			return e === null ? !0 : ($ & 4194048) === $ ? ly === null : ($ & 62914560) === $ || $ & 536870912 ? e === ly : !1;
		}
		function ll() {
			var e = G.H;
			return G.H = Ly, e === null ? Ly : e;
		}
		function ul() {
			var e = G.A;
			return G.A = kb, e;
		}
		function dl(e) {
			Cx === null && (Cx = e._debugTask == null ? null : e._debugTask);
		}
		function fl() {
			cx = Bb, ix || ($ & 4194048) !== $ && cy.current !== null || (ax = !0), !(lx & 134217727) && !(ux & 134217727) || Wb === null || nl(Wb, $, fx, !1);
		}
		function pl(e, t, n) {
			var r = Ub;
			Ub |= Pb;
			var i = ll(), a = ul();
			if (Wb !== e || $ !== t) {
				if (Ap) {
					var o = e.memoizedUpdaters;
					0 < o.size && (Hl(e, $), o.clear()), Re(e, t);
				}
				Sx = null, ol(e, t);
			}
			t = !1, o = cx;
			a: do
				try {
					if (nx !== Kb && Gb !== null) {
						var s = Gb, c = rx;
						switch (nx) {
							case ex:
								il(), o = Vb;
								break a;
							case Yb:
							case Jb:
							case tx:
							case Qb:
								cy.current === null && (t = !0);
								var l = nx;
								if (nx = Kb, rx = null, bl(e, s, c, l), n && ax) {
									o = Ib;
									break a;
								}
								break;
							default: l = nx, nx = Kb, rx = null, bl(e, s, c, l);
						}
					}
					ml(), o = cx;
					break;
				} catch (t) {
					sl(e, t);
				}
			while (1);
			return t && e.shellSuspendCounter++, Ur(), Ub = r, G.H = i, G.A = a, Gb === null && (Wb = null, $ = 0, rr()), o;
		}
		function ml() {
			for (; Gb !== null;) _l(Gb);
		}
		function hl(e, t) {
			var n = Ub;
			Ub |= Pb;
			var r = ll(), i = ul();
			if (Wb !== e || $ !== t) {
				if (Ap) {
					var a = e.memoizedUpdaters;
					0 < a.size && (Hl(e, $), a.clear()), Re(e, t);
				}
				Sx = null, bx = vp() + xx, ol(e, t);
			} else ax = De(e, t);
			a: do
				try {
					if (nx !== Kb && Gb !== null) b: switch (t = Gb, a = rx, nx) {
						case qb:
							nx = Kb, rx = null, bl(e, t, a, qb);
							break;
						case Jb:
						case tx:
							if (ki(a)) {
								nx = Kb, rx = null, vl(t);
								break;
							}
							t = function() {
								nx !== Jb && nx !== tx || Wb !== e || (nx = $b), Gl(e);
							}, a.then(t, t);
							break a;
						case Yb:
							nx = $b;
							break a;
						case Xb:
							nx = Zb;
							break a;
						case $b:
							ki(a) ? (nx = Kb, rx = null, vl(t)) : (nx = Kb, rx = null, bl(e, t, a, $b));
							break;
						case Zb:
							var o = null;
							switch (Gb.tag) {
								case 26: o = Gb.memoizedState;
								case 5:
								case 27:
									var s = Gb;
									if (o ? Vd(o) : s.stateNode.complete) {
										nx = Kb, rx = null;
										var c = s.sibling;
										if (c !== null) Gb = c;
										else {
											var l = s.return;
											l === null ? Gb = null : (Gb = l, xl(l));
										}
										break b;
									}
									break;
								default: console.error("Unexpected type of fiber triggered a suspensey commit. This is a bug in React.");
							}
							nx = Kb, rx = null, bl(e, t, a, Zb);
							break;
						case Qb:
							nx = Kb, rx = null, bl(e, t, a, Qb);
							break;
						case ex:
							il(), cx = Vb;
							break a;
						default: throw Error("Unexpected SuspendedReason. This is a bug in React.");
					}
					G.actQueue === null ? gl() : ml();
					break;
				} catch (t) {
					sl(e, t);
				}
			while (1);
			return Ur(), G.H = r, G.A = i, Ub = n, Gb === null ? (Wb = null, $ = 0, rr(), cx) : Ib;
		}
		function gl() {
			for (; Gb !== null && !gp();) _l(Gb);
		}
		function _l(e) {
			var t = e.alternate;
			(e.mode & q) === K ? t = M(e, Ps, t, e, sx) : (hi(e), t = M(e, Ps, t, e, sx), gi(e)), e.memoizedProps = e.pendingProps, t === null ? xl(e) : Gb = t;
		}
		function vl(e) {
			var t = M(e, yl, e);
			e.memoizedProps = e.pendingProps, t === null ? xl(e) : Gb = t;
		}
		function yl(e) {
			var t = e.alternate, n = (e.mode & q) !== K;
			switch (n && hi(e), e.tag) {
				case 15:
				case 0:
					t = vs(t, e, e.pendingProps, e.type, void 0, $);
					break;
				case 11:
					t = vs(t, e, e.pendingProps, e.type.render, e.ref, $);
					break;
				case 5: Ca(e);
				default: Us(t, e), e = Gb = _r(e, sx), t = Ps(t, e, sx);
			}
			return n && gi(e), t;
		}
		function bl(e, t, n, r) {
			Ur(), Ca(t), Uv = null, Wv = 0;
			var i = t.return;
			try {
				if (as(e, i, t, n, $)) {
					cx = Lb, es(e, wr(n, e.current)), Gb = null;
					return;
				}
			} catch (t) {
				if (i !== null) throw Gb = i, t;
				cx = Lb, es(e, wr(n, e.current)), Gb = null;
				return;
			}
			t.flags & 32768 ? ($g || r === qb ? e = !0 : ax || $ & 536870912 ? e = !1 : (ix = e = !0, (r === Jb || r === tx || r === Yb || r === Qb) && (r = cy.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Sl(t, e)) : xl(t);
		}
		function xl(e) {
			var t = e;
			do {
				if (t.flags & 32768) {
					Sl(t, ix);
					return;
				}
				var n = t.alternate;
				if (e = t.return, hi(t), n = M(t, Vs, n, t, sx), (t.mode & q) !== K && _i(t), n !== null) {
					Gb = n;
					return;
				}
				if (t = t.sibling, t !== null) {
					Gb = t;
					return;
				}
				Gb = t = e;
			} while (t !== null);
			cx === Ib && (cx = Hb);
		}
		function Sl(e, t) {
			do {
				var n = Hs(e.alternate, e);
				if (n !== null) {
					n.flags &= 32767, Gb = n;
					return;
				}
				if ((e.mode & q) !== K) {
					_i(e), n = e.actualDuration;
					for (var r = e.child; r !== null;) n += r.actualDuration, r = r.sibling;
					e.actualDuration = n;
				}
				if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
					Gb = e;
					return;
				}
				Gb = e = n;
			} while (e !== null);
			cx = Vb, Gb = null;
		}
		function Cl(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.cancelPendingCommit = null;
			do
				kl();
			while (Fx !== kx);
			if (lv.flushLegacyContextWarning(), lv.flushPendingUnsafeLifecycleWarnings(), (Ub & (Pb | Fb)) !== Nb) throw Error("Should not already be working.");
			if (Un(n), l === Rb ? $n(f, p, n, Cx) : r === null ? Yn(f, p, n, Cx) : Qn(f, p, n, r, t !== null && t.alternate !== null && t.alternate.memoizedState.isDehydrated && (t.flags & 256) != 0, Cx), t !== null) {
				if (n === 0 && console.error("finishedLanes should not be empty during a commit. This is a bug in React."), t === e.current) throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
				if (a = t.lanes | t.childLanes, a |= jg, Me(e, n, a, o, s, c), e === Wb && (Gb = Wb = null, $ = 0), Lx = t, Ix = e, Rx = n, zx = a, Vx = i, Hx = r, Bx = p, Ux = d, Wx = Tx, Gx = null, t.actualDuration !== 0 || t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Ul(Sp, function() {
					return ZS = window.event, Wx === Tx && (Wx = Dx), Al(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), S_ = null, b_ = h_(), d !== null && er(p, b_, d, Cx), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
					r = G.T, G.T = null, i = Wf.p, Wf.p = Lp, o = Ub, Ub |= Fb;
					try {
						hc(e, t, n);
					} finally {
						Ub = o, Wf.p = i, G.T = r;
					}
				}
				Fx = Ax, wl(), Tl(), El();
			}
		}
		function wl() {
			if (Fx === Ax) {
				Fx = kx;
				var e = Ix, t = Lx, n = Rx, r = (t.flags & 13878) != 0;
				if (t.subtreeFlags & 13878 || r) {
					r = G.T, G.T = null;
					var i = Wf.p;
					Wf.p = Lp;
					var a = Ub;
					Ub |= Fb;
					try {
						Sb = n, Cb = e, ci(), Tc(t, e), Cb = Sb = null, n = JS;
						var o = Nn(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
						if (o !== s && s && s.ownerDocument && Mn(s.ownerDocument.documentElement, s)) {
							if (c !== null && Pn(s)) {
								var l = c.start, u = c.end;
								if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
								else {
									var d = s.ownerDocument || document, f = d && d.defaultView || window;
									if (f.getSelection) {
										var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
										!p.extend && h > g && (o = g, g = h, h = o);
										var _ = jn(s, h), v = jn(s, g);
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
						RC = !!qS, JS = qS = null;
					} finally {
						Ub = a, Wf.p = i, G.T = r;
					}
				}
				e.current = t, Fx = jx;
			}
		}
		function Tl() {
			if (Fx === jx) {
				Fx = kx;
				var e = Gx;
				if (e !== null) {
					b_ = h_();
					var t = x_, n = b_;
					!_g || n <= t || (Q_ ? Q_.run(console.timeStamp.bind(console, e, t, n, bg, yg, "secondary-light")) : console.timeStamp(e, t, n, bg, yg, "secondary-light"));
				}
				e = Ix, t = Lx, n = Rx;
				var r = (t.flags & 8772) != 0;
				if (t.subtreeFlags & 8772 || r) {
					r = G.T, G.T = null;
					var i = Wf.p;
					Wf.p = Lp;
					var a = Ub;
					Ub |= Fb;
					try {
						Sb = n, Cb = e, ci(), gc(e, t.alternate, t), Cb = Sb = null;
					} finally {
						Ub = a, Wf.p = i, G.T = r;
					}
				}
				e = Bx, t = Ux, x_ = h_(), e = t === null ? e : b_, t = x_, n = Wx === Ex, r = Cx, S_ === null ? !_g || t <= e || (r ? r.run(console.timeStamp.bind(console, n ? "Commit Interrupted View Transition" : "Commit", e, t, bg, yg, n ? "error" : "secondary-dark")) : console.timeStamp(n ? "Commit Interrupted View Transition" : "Commit", e, t, bg, yg, n ? "error" : "secondary-dark")) : tr(e, t, S_, !1, r), Fx = Mx;
			}
		}
		function El() {
			if (Fx === Nx || Fx === Mx) {
				if (Fx === Nx) {
					var e = x_;
					x_ = h_();
					var t = x_, n = Wx === Ex;
					!_g || t <= e || (Q_ ? Q_.run(console.timeStamp.bind(console, n ? "Interrupted View Transition" : "Starting Animation", e, t, bg, yg, n ? "error" : "secondary-light")) : console.timeStamp(n ? "Interrupted View Transition" : "Starting Animation", e, t, bg, yg, n ? " error" : "secondary-light")), Wx !== Ex && (Wx = Ox);
				}
				Fx = kx, _p(), e = Ix;
				var r = Lx;
				t = Rx, n = Hx;
				var i = r.actualDuration !== 0 || (r.subtreeFlags & 10256) != 0 || (r.flags & 10256) != 0;
				i ? Fx = Px : (Fx = kx, Lx = Ix = null, Ol(e, e.pendingLanes), Qx = 0, $x = null);
				var a = e.pendingLanes;
				if (a === 0 && (wx = null), i || Bl(e), a = ze(t), r = r.stateNode, Op && typeof Op.onCommitFiberRoot == "function") try {
					var o = (r.current.flags & 128) == 128;
					switch (a) {
						case Lp:
							var s = bp;
							break;
						case Rp:
							s = xp;
							break;
						case zp:
							s = Sp;
							break;
						case Bp:
							s = wp;
							break;
						default: s = Sp;
					}
					Op.onCommitFiberRoot(Dp, r, s, o);
				} catch (e) {
					kp || (kp = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				if (Ap && e.memoizedUpdaters.clear(), Jc(), n !== null) {
					o = G.T, s = Wf.p, Wf.p = Lp, G.T = null;
					try {
						var c = e.onRecoverableError;
						for (r = 0; r < n.length; r++) {
							var l = n[r], u = Dl(l.stack);
							M(l.source, c, l.value, u);
						}
					} finally {
						G.T = o, Wf.p = s;
					}
				}
				Rx & 3 && kl(), Gl(e), a = e.pendingLanes, t & 261930 && a & 42 ? (nv = !0, e === Jx ? qx++ : (qx = 0, Jx = e)) : qx = 0, i || al(t, x_), V(0, !1);
			}
		}
		function Dl(e) {
			return e = { componentStack: e }, Object.defineProperty(e, "digest", { get: function() {
				console.error("You are accessing \"digest\" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.");
			} }), e;
		}
		function Ol(e, t) {
			(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ni(t)));
		}
		function kl() {
			return wl(), Tl(), El(), Al();
		}
		function Al() {
			if (Fx !== Px) return !1;
			var e = Ix, t = zx;
			zx = 0;
			var n = ze(Rx), r = zp === 0 || zp > n ? zp : n;
			n = G.T;
			var i = Wf.p;
			try {
				Wf.p = r, G.T = null;
				var a = Vx;
				Vx = null, r = Ix;
				var o = Rx;
				if (Fx = kx, Lx = Ix = null, Rx = 0, (Ub & (Pb | Fb)) !== Nb) throw Error("Cannot flush passive effects while already rendering.");
				Un(o), Yx = !0, Xx = !1;
				var s = 0;
				if (S_ = null, s = vp(), Wx === Ox) nr(x_, s, Q_);
				else {
					var c = x_, l = s, u = Wx === Dx;
					!_g || l <= c || (Cx ? Cx.run(console.timeStamp.bind(console, u ? "Waiting for Paint" : "Waiting", c, l, bg, yg, "secondary-light")) : console.timeStamp(u ? "Waiting for Paint" : "Waiting", c, l, bg, yg, "secondary-light"));
				}
				c = Ub, Ub |= Fb;
				var d = r.current;
				ci(), Wc(d);
				var f = r.current;
				d = Bx, ci(), Ic(r, f, o, a, d), Bl(r), Ub = c;
				var p = vp();
				if (f = s, d = Cx, S_ === null ? !_g || p <= f || (d ? d.run(console.timeStamp.bind(console, "Remaining Effects", f, p, bg, yg, "secondary-dark")) : console.timeStamp("Remaining Effects", f, p, bg, yg, "secondary-dark")) : tr(f, p, S_, !0, d), al(o, p), V(0, !1), Xx ? r === $x ? Qx++ : (Qx = 0, $x = r) : Qx = 0, Xx = Yx = !1, Op && typeof Op.onPostCommitFiberRoot == "function") try {
					Op.onPostCommitFiberRoot(Dp, r);
				} catch (e) {
					kp || (kp = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				var m = r.current.stateNode;
				return m.effectDuration = 0, m.passiveEffectDuration = 0, !0;
			} finally {
				Wf.p = i, G.T = n, Ol(e, t);
			}
		}
		function jl(e, t, n) {
			t = wr(n, t), yi(t), t = ns(e.stateNode, t, 2), e = Xi(e, t, 2), e !== null && (je(e, 2), Gl(e));
		}
		function Ml(e, t, n) {
			if (eS = !1, e.tag === 3) jl(e, e, n);
			else {
				for (; t !== null;) {
					if (t.tag === 3) {
						jl(t, e, n);
						return;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (wx === null || !wx.has(r))) {
							e = wr(n, e), yi(e), n = rs(2), r = Xi(t, n, 2), r !== null && (is(n, r, t, e), je(r, 2), Gl(r));
							return;
						}
					}
					t = t.return;
				}
				console.error("Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.\n\nError message:\n\n%s", n);
			}
		}
		function Nl(e, t, n) {
			var r = e.pingCache;
			if (r === null) {
				r = e.pingCache = new Mb();
				var i = /* @__PURE__ */ new Set();
				r.set(t, i);
			} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
			i.has(n) || (ox = !0, i.add(n), r = Pl.bind(null, e, t, n), Ap && Hl(e, n), t.then(r, r));
		}
		function Pl(e, t, n) {
			var r = e.pingCache;
			r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, n & 127 ? 0 > k_ && (O_ = k_ = h_(), A_ = g_("Promise Resolved"), j_ = v_) : n & 4194048 && 0 > B_ && (R_ = B_ = h_(), H_ = g_("Promise Resolved"), V_ = v_), Yc() && G.actQueue === null && console.error("A suspended resource finished loading inside a test, but the event was not wrapped in act(...).\n\nWhen testing, code that resolves suspended data should be wrapped into act(...):\n\nact(() => {\n  /* finish loading suspended data */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act"), Wb === e && ($ & n) === n && (cx === Bb || cx === zb && ($ & 62914560) === $ && vp() - _x < yx ? (Ub & Pb) === Nb && ol(e, 0) : dx |= n, px === $ && (px = 0)), Gl(e);
		}
		function Fl(e, t) {
			t === 0 && (t = ke()), e = or(e, t), e !== null && (je(e, t), Gl(e));
		}
		function Il(e) {
			var t = e.memoizedState, n = 0;
			t !== null && (n = t.retryLane), Fl(e, n);
		}
		function Ll(e, t) {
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
				default: throw Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
			}
			r !== null && r.delete(t), Fl(e, n);
		}
		function Rl(e, t, n) {
			if (t.subtreeFlags & 67117056) for (t = t.child; t !== null;) {
				var r = e, i = t, a = i.type === Af;
				a = n || a, i.tag === 22 ? i.memoizedState === null && (a && i.flags & 8192 ? M(i, zl, r, i) : i.subtreeFlags & 67108864 && M(i, Rl, r, i, a)) : i.flags & 67108864 ? a && M(i, zl, r, i) : Rl(r, i, a), t = t.sibling;
			}
		}
		function zl(e, t) {
			F(!0);
			try {
				kc(t), Kc(t), jc(e, t.alternate, t, !1), Rc(e, t, 0, null, !1, 0);
			} finally {
				F(!1);
			}
		}
		function Bl(e) {
			var t = !0;
			e.current.mode & (Ig | Lg) || (t = !1), Rl(e, e.current, t);
		}
		function Vl(e) {
			if ((Ub & Pb) === Nb) {
				var t = e.tag;
				if (t === 3 || t === 1 || t === 0 || t === 11 || t === 14 || t === 15) {
					if (t = D(e) || "ReactComponent", tS !== null) {
						if (tS.has(t)) return;
						tS.add(t);
					} else tS = new Set([t]);
					M(e, function() {
						console.error("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.");
					});
				}
			}
		}
		function Hl(e, t) {
			Ap && e.memoizedUpdaters.forEach(function(n) {
				Le(e, n, t);
			});
		}
		function Ul(e, t) {
			var n = G.actQueue;
			return n === null ? mp(e, t) : (n.push(t), iS);
		}
		function Wl(e) {
			Yc() && G.actQueue === null && M(e, function() {
				console.error("An update to %s inside a test was not wrapped in act(...).\n\nWhen testing, code that causes React state updates should be wrapped into act(...):\n\nact(() => {\n  /* fire events that update state */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act", D(e));
			});
		}
		function Gl(e) {
			e !== oS && e.next === null && (oS === null ? aS = oS = e : oS = oS.next = e), lS = !0, G.actQueue === null ? sS || (sS = !0, Ql()) : cS || (cS = !0, Ql());
		}
		function V(e, t) {
			if (!uS && lS) {
				uS = !0;
				do
					for (var n = !1, r = aS; r !== null;) {
						if (!t) if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - jp(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Xl(r, a));
						} else a = $, a = Ee(r, r === Wb ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== eC), !(a & 3) || De(r, a) || (n = !0, Xl(r, a));
						r = r.next;
					}
				while (n);
				uS = !1;
			}
		}
		function Kl() {
			ZS = window.event, ql();
		}
		function ql() {
			lS = cS = sS = !1;
			var e = 0;
			dS !== 0 && Bu() && (e = dS);
			for (var t = vp(), n = null, r = aS; r !== null;) {
				var i = r.next, a = Jl(r, t);
				a === 0 ? (r.next = null, n === null ? aS = i : n.next = i, i === null && (oS = n)) : (n = r, (e !== 0 || a & 3) && (lS = !0)), r = i;
			}
			Fx !== kx && Fx !== Px || V(e, !1), dS !== 0 && (dS = 0);
		}
		function Jl(e, t) {
			for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
				var o = 31 - jp(a), s = 1 << o, c = i[o];
				c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Oe(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
			}
			if (t = Wb, n = $, n = Ee(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== eC), r = e.callbackNode, n === 0 || e === t && (nx === Jb || nx === tx) || e.cancelPendingCommit !== null) return r !== null && Zl(r), e.callbackNode = null, e.callbackPriority = 0;
			if (!(n & 3) || De(e, n)) {
				if (t = n & -n, t !== e.callbackPriority || G.actQueue !== null && r !== fS) Zl(r);
				else return t;
				switch (ze(n)) {
					case Lp:
					case Rp:
						n = xp;
						break;
					case zp:
						n = Sp;
						break;
					case Bp:
						n = wp;
						break;
					default: n = Sp;
				}
				return r = Yl.bind(null, e), G.actQueue === null ? n = mp(n, r) : (G.actQueue.push(r), n = fS), e.callbackPriority = t, e.callbackNode = n, t;
			}
			return r !== null && Zl(r), e.callbackPriority = 2, e.callbackNode = null, 2;
		}
		function Yl(e, t) {
			if (nv = tv = !1, ZS = window.event, Fx !== kx && Fx !== Px) return e.callbackNode = null, e.callbackPriority = 0, null;
			var n = e.callbackNode;
			if (Wx === Tx && (Wx = Dx), kl() && e.callbackNode !== n) return null;
			var r = $;
			return r = Ee(e, e === Wb ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== eC), r === 0 ? null : ($c(e, r, t), Jl(e, vp()), e.callbackNode != null && e.callbackNode === n ? Yl.bind(null, e) : null);
		}
		function Xl(e, t) {
			if (kl()) return null;
			tv = nv, nv = !1, $c(e, t, !0);
		}
		function Zl(e) {
			e !== fS && e !== null && hp(e);
		}
		function Ql() {
			G.actQueue !== null && G.actQueue.push(function() {
				return ql(), null;
			}), nC(function() {
				(Ub & (Pb | Fb)) === Nb ? ql() : mp(bp, Kl);
			});
		}
		function $l() {
			if (dS === 0) {
				var e = av;
				e === 0 && (e = Pp, Pp <<= 1, !(Pp & 261888) && (Pp = 256)), dS = e;
			}
			return dS;
		}
		function eu(e) {
			return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : (N(e, "action"), Qt("" + e));
		}
		function tu(e, t) {
			var n = t.ownerDocument.createElement("input");
			return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
		}
		function nu(e, t, n, r, i) {
			if (t === "submit" && n && n.stateNode === i) {
				var a = eu((i[Up] || null).action), o = r.submitter;
				o && (t = (t = o[Up] || null) ? eu(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
				var s = new rh("action", "action", null, r, i);
				e.push({
					event: s,
					listeners: [{
						instance: null,
						listener: function() {
							if (r.defaultPrevented) {
								if (dS !== 0) {
									var e = o ? tu(i, o) : new FormData(i), t = {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									};
									Object.freeze(t), ko(n, t, null, e);
								}
							} else typeof a == "function" && (s.preventDefault(), e = o ? tu(i, o) : new FormData(i), t = {
								pending: !0,
								data: e,
								method: i.method,
								action: a
							}, Object.freeze(t), ko(n, t, a, e));
						},
						currentTarget: i
					}]
				});
			}
		}
		function ru(e, t, n) {
			e.currentTarget = n;
			try {
				t(e);
			} catch (e) {
				cg(e);
			}
			e.currentTarget = null;
		}
		function iu(e, t) {
			t = (t & 4) != 0;
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				a: {
					var i = void 0, a = r.event;
					if (r = r.listeners, t) for (var o = r.length - 1; 0 <= o; o--) {
						var s = r[o], c = s.instance, l = s.currentTarget;
						if (s = s.listener, c !== i && a.isPropagationStopped()) break a;
						c === null ? ru(a, s, l) : M(c, ru, a, s, l), i = c;
					}
					else for (o = 0; o < r.length; o++) {
						if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== i && a.isPropagationStopped()) break a;
						c === null ? ru(a, s, l) : M(c, ru, a, s, l), i = c;
					}
				}
			}
		}
		function H(e, t) {
			mS.has(e) || console.error("Did not expect a listenToNonDelegatedEvent() call for \"%s\". This is a bug in React. Please file an issue.", e);
			var n = t[Gp];
			n === void 0 && (n = t[Gp] = /* @__PURE__ */ new Set());
			var r = e + "__bubble";
			n.has(r) || (su(t, e, 2, !1), n.add(r));
		}
		function au(e, t, n) {
			mS.has(e) && !t && console.error("Did not expect a listenToNativeEvent() call for \"%s\" in the bubble phase. This is a bug in React. Please file an issue.", e);
			var r = 0;
			t && (r |= 4), su(n, e, r, t);
		}
		function ou(e) {
			if (!e[hS]) {
				e[hS] = !0, Xp.forEach(function(t) {
					t !== "selectionchange" && (mS.has(t) || au(t, !1, e), au(t, !0, e));
				});
				var t = e.nodeType === 9 ? e : e.ownerDocument;
				t === null || t[hS] || (t[hS] = !0, au("selectionchange", !1, t));
			}
		}
		function su(e, t, n, r) {
			switch (cf(t)) {
				case Lp:
					var i = nf;
					break;
				case Rp:
					i = rf;
					break;
				default: i = af;
			}
			n = i.bind(null, t, n, e), i = void 0, !Zm || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
				capture: !0,
				passive: i
			}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
		}
		function cu(e, t, n, r, i) {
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
						if (o = Ue(s), o === null) return;
						if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
							r = a = o;
							continue a;
						}
						s = s.parentNode;
					}
				}
				r = r.return;
			}
			nn(function() {
				var r = a, i = en(n), o = [];
				a: {
					var s = ng.get(e);
					if (s !== void 0) {
						var c = rh, l = e;
						switch (e) {
							case "keypress": if (on(n) === 0) break a;
							case "keydown":
							case "keyup":
								c = bh;
								break;
							case "focusin":
								l = "focus", c = fh;
								break;
							case "focusout":
								l = "blur", c = fh;
								break;
							case "beforeblur":
							case "afterblur":
								c = fh;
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
								c = uh;
								break;
							case "drag":
							case "dragend":
							case "dragenter":
							case "dragexit":
							case "dragleave":
							case "dragover":
							case "dragstart":
							case "drop":
								c = dh;
								break;
							case "touchcancel":
							case "touchend":
							case "touchmove":
							case "touchstart":
								c = Sh;
								break;
							case Yh:
							case Xh:
							case Zh:
								c = ph;
								break;
							case tg:
								c = Ch;
								break;
							case "scroll":
							case "scrollend":
								c = ah;
								break;
							case "wheel":
								c = wh;
								break;
							case "copy":
							case "cut":
							case "paste":
								c = mh;
								break;
							case "gotpointercapture":
							case "lostpointercapture":
							case "pointercancel":
							case "pointerdown":
							case "pointermove":
							case "pointerout":
							case "pointerover":
							case "pointerup":
								c = xh;
								break;
							case "toggle":
							case "beforetoggle": c = Th;
						}
						var u = (t & 4) != 0, d = !u && (e === "scroll" || e === "scrollend"), f = u ? s === null ? null : s + "Capture" : s;
						u = [];
						for (var p = r, m; p !== null;) {
							var h = p;
							if (m = h.stateNode, h = h.tag, h !== 5 && h !== 26 && h !== 27 || m === null || f === null || (h = rn(p, f), h != null && u.push(lu(p, h, m))), d) break;
							p = p.return;
						}
						0 < u.length && (s = new c(s, l, null, n, i), o.push({
							event: s,
							listeners: u
						}));
					}
				}
				if (!(t & 7)) {
					a: {
						if (s = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", s && n !== Km && (l = n.relatedTarget || n.fromElement) && (Ue(l) || l[Wp])) break a;
						if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Ue(l) : null, l !== null && (d = x(l), u = l.tag, l !== d || u !== 5 && u !== 27 && u !== 6) && (l = null)) : (c = null, l = r), c !== l)) {
							if (u = uh, h = "onMouseLeave", f = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (u = xh, h = "onPointerLeave", f = "onPointerEnter", p = "pointer"), d = c == null ? s : Ge(c), m = l == null ? s : Ge(l), s = new u(h, p + "leave", c, n, i), s.target = d, s.relatedTarget = m, h = null, Ue(i) === r && (u = new u(f, p + "enter", l, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, c && l) b: {
								for (u = du, f = c, p = l, m = 0, h = f; h; h = u(h)) m++;
								h = 0;
								for (var g = p; g; g = u(g)) h++;
								for (; 0 < m - h;) f = u(f), m--;
								for (; 0 < h - m;) p = u(p), h--;
								for (; m--;) {
									if (f === p || p !== null && f === p.alternate) {
										u = f;
										break b;
									}
									f = u(f), p = u(p);
								}
								u = null;
							}
							else u = null;
							c !== null && fu(o, s, c, u, !1), l !== null && d !== null && fu(o, d, l, u, !0);
						}
					}
					a: {
						if (s = r ? Ge(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var _ = xn;
						else if (gn(s)) if (zh) _ = Dn;
						else {
							_ = Tn;
							var v = wn;
						}
						else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && Kt(r.elementType) && (_ = xn) : _ = En;
						if (_ &&= _(e, r)) {
							vn(o, _, n, i);
							break a;
						}
						v && v(e, s, r), e === "focusout" && r && s.type === "number" && r.memoizedProps.value != null && ft(s, "number", s.value);
					}
					switch (v = r ? Ge(r) : window, e) {
						case "focusin":
							(gn(v) || v.contentEditable === "true") && (Hh = v, Uh = r, Wh = null);
							break;
						case "focusout":
							Wh = Uh = Hh = null;
							break;
						case "mousedown":
							Gh = !0;
							break;
						case "contextmenu":
						case "mouseup":
						case "dragend":
							Gh = !1, Fn(o, n, i);
							break;
						case "selectionchange": if (Vh) break;
						case "keydown":
						case "keyup": Fn(o, n, i);
					}
					var y;
					if (Oh) b: {
						switch (e) {
							case "compositionstart":
								var b = "onCompositionStart";
								break b;
							case "compositionend":
								b = "onCompositionEnd";
								break b;
							case "compositionupdate":
								b = "onCompositionUpdate";
								break b;
						}
						b = void 0;
					}
					else Fh ? fn(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === Dh && (b = "onCompositionStart");
					b && (jh && n.locale !== "ko" && (Fh || b !== "onCompositionStart" ? b === "onCompositionEnd" && Fh && (y = an()) : ($m = i, eh = "value" in $m ? $m.value : $m.textContent, Fh = !0)), v = uu(r, b), 0 < v.length && (b = new hh(b, e, null, n, i), o.push({
						event: b,
						listeners: v
					}), y ? b.data = y : (y = pn(n), y !== null && (b.data = y)))), (y = Ah ? mn(e, n) : hn(e, n)) && (b = uu(r, "onBeforeInput"), 0 < b.length && (v = new gh("onBeforeInput", "beforeinput", null, n, i), o.push({
						event: v,
						listeners: b
					}), v.data = y)), nu(o, e, r, n, i);
				}
				iu(o, t);
			});
		}
		function lu(e, t, n) {
			return {
				instance: e,
				listener: t,
				currentTarget: n
			};
		}
		function uu(e, t) {
			for (var n = t + "Capture", r = []; e !== null;) {
				var i = e, a = i.stateNode;
				if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = rn(e, n), i != null && r.unshift(lu(e, i, a)), i = rn(e, t), i != null && r.push(lu(e, i, a))), e.tag === 3) return r;
				e = e.return;
			}
			return [];
		}
		function du(e) {
			if (e === null) return null;
			do
				e = e.return;
			while (e && e.tag !== 5 && e.tag !== 27);
			return e || null;
		}
		function fu(e, t, n, r, i) {
			for (var a = t._reactName, o = []; n !== null && n !== r;) {
				var s = n, c = s.alternate, l = s.stateNode;
				if (s = s.tag, c !== null && c === r) break;
				s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = rn(n, a), l != null && o.unshift(lu(n, l, c))) : i || (l = rn(n, a), l != null && o.push(lu(n, l, c)))), n = n.return;
			}
			o.length !== 0 && e.push({
				event: t,
				listeners: o
			});
		}
		function pu(e, t) {
			Yt(e, t), e !== "input" && e !== "textarea" && e !== "select" || t == null || t.value !== null || zm || (zm = !0, e === "select" && t.multiple ? console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
			var n = {
				registrationNameDependencies: Zp,
				possibleRegistrationNames: Qp
			};
			Kt(e) || typeof t.is == "string" || Zt(e, t, n), t.contentEditable && !t.suppressContentEditableWarning && t.children != null && console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.");
		}
		function mu(e, t, n, r) {
			t !== n && (n = vu(n), vu(t) !== n && (r[e] = t));
		}
		function hu(e, t, n) {
			t.forEach(function(t) {
				n[wu(t)] = t === "style" ? Tu(e) : e.getAttribute(t);
			});
		}
		function gu(e, t) {
			!1 === t ? console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
		}
		function _u(e, t) {
			return e = e.namespaceURI === jm || e.namespaceURI === Mm ? e.ownerDocument.createElementNS(e.namespaceURI, e.tagName) : e.ownerDocument.createElement(e.tagName), e.innerHTML = t, e.innerHTML;
		}
		function vu(e) {
			return xe(e) && (console.error("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.", be(e)), Se(e)), (typeof e == "string" ? e : "" + e).replace(wS, "\n").replace(TS, "");
		}
		function yu(e, t) {
			return t = vu(t), vu(e) === t;
		}
		function bu(e, t, n, r, i, a) {
			switch (n) {
				case "children":
					typeof r == "string" ? (Vt(r, t, !1), t === "body" || t === "textarea" && r === "" || Ht(e, r)) : (typeof r == "number" || typeof r == "bigint") && (Vt("" + r, t, !1), t !== "body" && Ht(e, "" + r));
					break;
				case "className":
					et(e, "class", r);
					break;
				case "tabIndex":
					et(e, "tabindex", r);
					break;
				case "dir":
				case "role":
				case "viewBox":
				case "width":
				case "height":
					et(e, n, r);
					break;
				case "style":
					Gt(e, r, a);
					break;
				case "data": if (t !== "object") {
					et(e, "data", r);
					break;
				}
				case "src":
				case "href":
					if (r === "" && (t !== "a" || n !== "href")) {
						console.error(n === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", n, n), e.removeAttribute(n);
						break;
					}
					if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					N(r, n), r = Qt("" + r), e.setAttribute(n, r);
					break;
				case "action":
				case "formAction":
					if (r != null && (t === "form" ? n === "formAction" ? console.error("You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>.") : typeof r == "function" && (i.encType == null && i.method == null || xS || (xS = !0, console.error("Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.")), i.target == null || bS || (bS = !0, console.error("Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window."))) : t === "input" || t === "button" ? n === "action" ? console.error("You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>.") : t !== "input" || i.type === "submit" || i.type === "image" || vS ? t !== "button" || i.type == null || i.type === "submit" || vS ? typeof r == "function" && (i.name == null || yS || (yS = !0, console.error("Cannot specify a \"name\" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.")), i.formEncType == null && i.formMethod == null || xS || (xS = !0, console.error("Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.")), i.formTarget == null || bS || (bS = !0, console.error("Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window."))) : (vS = !0, console.error("A button can only specify a formAction along with type=\"submit\" or no type.")) : (vS = !0, console.error("An input can only specify a formAction along with type=\"submit\" or type=\"image\".")) : console.error(n === "action" ? "You can only pass the action prop to <form>." : "You can only pass the formAction prop to <input> or <button>.")), typeof r == "function") {
						e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
						break;
					} else typeof a == "function" && (n === "formAction" ? (t !== "input" && bu(e, t, "name", i.name, i, null), bu(e, t, "formEncType", i.formEncType, i, null), bu(e, t, "formMethod", i.formMethod, i, null), bu(e, t, "formTarget", i.formTarget, i, null)) : (bu(e, t, "encType", i.encType, i, null), bu(e, t, "method", i.method, i, null), bu(e, t, "target", i.target, i, null)));
					if (r == null || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					N(r, n), r = Qt("" + r), e.setAttribute(n, r);
					break;
				case "onClick":
					r != null && (typeof r != "function" && gu(n, r), e.onclick = $t);
					break;
				case "onScroll":
					r != null && (typeof r != "function" && gu(n, r), H("scroll", e));
					break;
				case "onScrollEnd":
					r != null && (typeof r != "function" && gu(n, r), H("scrollend", e));
					break;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if (n = r.__html, n != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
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
					N(r, n), n = Qt("" + r), e.setAttributeNS(ES, "xlink:href", n);
					break;
				case "contentEditable":
				case "spellCheck":
				case "draggable":
				case "value":
				case "autoReverse":
				case "externalResourcesRequired":
				case "focusable":
				case "preserveAlpha":
					r != null && typeof r != "function" && typeof r != "symbol" ? (N(r, n), e.setAttribute(n, "" + r)) : e.removeAttribute(n);
					break;
				case "inert": r !== "" || CS[n] || (CS[n] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", n));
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
					!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? (N(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "cols":
				case "rows":
				case "size":
				case "span":
					r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? (N(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "rowSpan":
				case "start":
					r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : (N(r, n), e.setAttribute(n, r));
					break;
				case "popover":
					H("beforetoggle", e), H("toggle", e), $e(e, "popover", r);
					break;
				case "xlinkActuate":
					tt(e, ES, "xlink:actuate", r);
					break;
				case "xlinkArcrole":
					tt(e, ES, "xlink:arcrole", r);
					break;
				case "xlinkRole":
					tt(e, ES, "xlink:role", r);
					break;
				case "xlinkShow":
					tt(e, ES, "xlink:show", r);
					break;
				case "xlinkTitle":
					tt(e, ES, "xlink:title", r);
					break;
				case "xlinkType":
					tt(e, ES, "xlink:type", r);
					break;
				case "xmlBase":
					tt(e, DS, "xml:base", r);
					break;
				case "xmlLang":
					tt(e, DS, "xml:lang", r);
					break;
				case "xmlSpace":
					tt(e, DS, "xml:space", r);
					break;
				case "is":
					a != null && console.error("Cannot update the \"is\" prop after it has been initialized."), $e(e, "is", r);
					break;
				case "innerText":
				case "textContent": break;
				case "popoverTarget": SS || typeof r != "object" || !r || (SS = !0, console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.", r));
				default: !(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N" ? (n = qt(n), $e(e, n, r)) : Zp.hasOwnProperty(n) && r != null && typeof r != "function" && gu(n, r);
			}
		}
		function xu(e, t, n, r, i, a) {
			switch (n) {
				case "style":
					Gt(e, r, a);
					break;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if (n = r.__html, n != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							e.innerHTML = n;
						}
					}
					break;
				case "children":
					typeof r == "string" ? Ht(e, r) : (typeof r == "number" || typeof r == "bigint") && Ht(e, "" + r);
					break;
				case "onScroll":
					r != null && (typeof r != "function" && gu(n, r), H("scroll", e));
					break;
				case "onScrollEnd":
					r != null && (typeof r != "function" && gu(n, r), H("scrollend", e));
					break;
				case "onClick":
					r != null && (typeof r != "function" && gu(n, r), e.onclick = $t);
					break;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "innerHTML":
				case "ref": break;
				case "innerText":
				case "textContent": break;
				default: if (Zp.hasOwnProperty(n)) r != null && typeof r != "function" && gu(n, r);
				else a: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), a = e[Up] || null, a = a == null ? null : a[n], typeof a == "function" && e.removeEventListener(t, a, i), typeof r == "function")) {
						typeof a != "function" && a !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
						break a;
					}
					n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : $e(e, n, r);
				}
			}
		}
		function Su(e, t, n) {
			switch (pu(t, n), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "img":
					H("error", e), H("load", e);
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
							case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							default: bu(e, t, a, o, n, null);
						}
					}
					i && bu(e, t, "srcSet", n.srcSet, n, null), r && bu(e, t, "src", n.src, n, null);
					return;
				case "input":
					Xe("input", n), H("invalid", e);
					var s = a = o = i = null, c = null, l = null;
					for (r in n) if (n.hasOwnProperty(r)) {
						var u = n[r];
						if (u != null) switch (r) {
							case "name":
								i = u;
								break;
							case "type":
								o = u;
								break;
							case "checked":
								c = u;
								break;
							case "defaultChecked":
								l = u;
								break;
							case "value":
								a = u;
								break;
							case "defaultValue":
								s = u;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (u != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: bu(e, t, r, u, n, null);
						}
					}
					lt(e, n), dt(e, a, s, c, l, o, i, !1);
					return;
				case "select":
					for (i in Xe("select", n), H("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (s = n[i], s != null)) switch (i) {
						case "value":
							a = s;
							break;
						case "defaultValue":
							o = s;
							break;
						case "multiple": r = s;
						default: bu(e, t, i, s, n, null);
					}
					gt(e, n), t = a, n = o, e.multiple = !!r, t == null ? n != null && ht(e, !!r, n, !0) : ht(e, !!r, t, !1);
					return;
				case "textarea":
					for (o in Xe("textarea", n), H("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (s = n[o], s != null)) switch (o) {
						case "value":
							r = s;
							break;
						case "defaultValue":
							i = s;
							break;
						case "children":
							a = s;
							break;
						case "dangerouslySetInnerHTML":
							if (s != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: bu(e, t, o, s, n, null);
					}
					_t(e, n), yt(e, r, i, a);
					return;
				case "option":
					for (c in pt(e, n), n) if (n.hasOwnProperty(c) && (r = n[c], r != null)) switch (c) {
						case "selected":
							e.selected = r && typeof r != "function" && typeof r != "symbol";
							break;
						default: bu(e, t, c, r, n, null);
					}
					return;
				case "dialog":
					H("beforetoggle", e), H("toggle", e), H("cancel", e), H("close", e);
					break;
				case "iframe":
				case "object":
					H("load", e);
					break;
				case "video":
				case "audio":
					for (r = 0; r < pS.length; r++) H(pS[r], e);
					break;
				case "image":
					H("error", e), H("load", e);
					break;
				case "details":
					H("toggle", e);
					break;
				case "embed":
				case "source":
				case "link": H("error", e), H("load", e);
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
					for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
						default: bu(e, t, l, r, n, null);
					}
					return;
				default: if (Kt(t)) {
					for (u in n) n.hasOwnProperty(u) && (r = n[u], r !== void 0 && xu(e, t, u, r, n, void 0));
					return;
				}
			}
			for (s in n) n.hasOwnProperty(s) && (r = n[s], r != null && bu(e, t, s, r, n, null));
		}
		function Cu(e, t, n, r) {
			switch (pu(t, r), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "input":
					var i = null, a = null, o = null, s = null, c = null, l = null, u = null;
					for (p in n) {
						var d = n[p];
						if (n.hasOwnProperty(p) && d != null) switch (p) {
							case "checked": break;
							case "value": break;
							case "defaultValue": c = d;
							default: r.hasOwnProperty(p) || bu(e, t, p, null, r, d);
						}
					}
					for (var f in r) {
						var p = r[f];
						if (d = n[f], r.hasOwnProperty(f) && (p != null || d != null)) switch (f) {
							case "type":
								a = p;
								break;
							case "name":
								i = p;
								break;
							case "checked":
								l = p;
								break;
							case "defaultChecked":
								u = p;
								break;
							case "value":
								o = p;
								break;
							case "defaultValue":
								s = p;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (p != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: p !== d && bu(e, t, f, p, r, d);
						}
					}
					t = n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null, r = r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null, t || !r || _S || (console.error("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), _S = !0), !t || r || gS || (console.error("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), gS = !0), ut(e, o, s, c, l, u, a, i);
					return;
				case "select":
					for (a in p = o = s = f = null, n) if (c = n[a], n.hasOwnProperty(a) && c != null) switch (a) {
						case "value": break;
						case "multiple": p = c;
						default: r.hasOwnProperty(a) || bu(e, t, a, null, r, c);
					}
					for (i in r) if (a = r[i], c = n[i], r.hasOwnProperty(i) && (a != null || c != null)) switch (i) {
						case "value":
							f = a;
							break;
						case "defaultValue":
							s = a;
							break;
						case "multiple": o = a;
						default: a !== c && bu(e, t, i, a, r, c);
					}
					r = s, t = o, n = p, f == null ? !!n != !!t && (r == null ? ht(e, !!t, t ? [] : "", !1) : ht(e, !!t, r, !0)) : ht(e, !!t, f, !1);
					return;
				case "textarea":
					for (s in p = f = null, n) if (i = n[s], n.hasOwnProperty(s) && i != null && !r.hasOwnProperty(s)) switch (s) {
						case "value": break;
						case "children": break;
						default: bu(e, t, s, null, r, i);
					}
					for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
						case "value":
							f = i;
							break;
						case "defaultValue":
							p = i;
							break;
						case "children": break;
						case "dangerouslySetInnerHTML":
							if (i != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: i !== a && bu(e, t, o, i, r, a);
					}
					vt(e, f, p);
					return;
				case "option":
					for (var m in n) if (f = n[m], n.hasOwnProperty(m) && f != null && !r.hasOwnProperty(m)) switch (m) {
						case "selected":
							e.selected = !1;
							break;
						default: bu(e, t, m, null, r, f);
					}
					for (c in r) if (f = r[c], p = n[c], r.hasOwnProperty(c) && f !== p && (f != null || p != null)) switch (c) {
						case "selected":
							e.selected = f && typeof f != "function" && typeof f != "symbol";
							break;
						default: bu(e, t, c, f, r, p);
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
					for (var h in n) f = n[h], n.hasOwnProperty(h) && f != null && !r.hasOwnProperty(h) && bu(e, t, h, null, r, f);
					for (l in r) if (f = r[l], p = n[l], r.hasOwnProperty(l) && f !== p && (f != null || p != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML":
							if (f != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							break;
						default: bu(e, t, l, f, r, p);
					}
					return;
				default: if (Kt(t)) {
					for (var g in n) f = n[g], n.hasOwnProperty(g) && f !== void 0 && !r.hasOwnProperty(g) && xu(e, t, g, void 0, r, f);
					for (u in r) f = r[u], p = n[u], !r.hasOwnProperty(u) || f === p || f === void 0 && p === void 0 || xu(e, t, u, f, r, p);
					return;
				}
			}
			for (var _ in n) f = n[_], n.hasOwnProperty(_) && f != null && !r.hasOwnProperty(_) && bu(e, t, _, null, r, f);
			for (d in r) f = r[d], p = n[d], !r.hasOwnProperty(d) || f === p || f == null && p == null || bu(e, t, d, f, r, p);
		}
		function wu(e) {
			switch (e) {
				case "class": return "className";
				case "for": return "htmlFor";
				default: return e;
			}
		}
		function Tu(e) {
			var t = {};
			e = e.style;
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				t[r] = e.getPropertyValue(r);
			}
			return t;
		}
		function Eu(e, t, n) {
			if (t != null && typeof t != "object") console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			else {
				var r, i = r = "", a;
				for (a in t) if (t.hasOwnProperty(a)) {
					var o = t[a];
					o != null && typeof o != "boolean" && o !== "" && (a.indexOf("--") === 0 ? (Ce(o, a), r += i + a + ":" + ("" + o).trim()) : typeof o != "number" || o === 0 || Am.has(a) ? (Ce(o, a), r += i + a.replace(bm, "-$1").toLowerCase().replace(xm, "-ms-") + ":" + ("" + o).trim()) : r += i + a.replace(bm, "-$1").toLowerCase().replace(xm, "-ms-") + ":" + o + "px", i = ";");
				}
				r ||= null, t = e.getAttribute("style"), t !== r && (r = vu(r), vu(t) !== r && (n.style = Tu(e)));
			}
		}
		function Du(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (N(r, t), e === "" + r) return;
			}
			mu(t, e, r, a);
		}
		function Ou(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) {
				switch (typeof r) {
					case "function":
					case "symbol": return;
				}
				if (!r) return;
			} else switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (r) return;
			}
			mu(t, e, r, a);
		}
		function ku(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (N(r, n), e === "" + r) return;
			}
			mu(t, e, r, a);
		}
		function Au(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
				default: if (isNaN(r)) return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (!isNaN(r) && (N(r, t), e === "" + r)) return;
			}
			mu(t, e, r, a);
		}
		function ju(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (N(r, t), n = Qt("" + r), e === n) return;
			}
			mu(t, e, r, a);
		}
		function Mu(e, t, n, r) {
			for (var i = {}, a = /* @__PURE__ */ new Set(), o = e.attributes, s = 0; s < o.length; s++) switch (o[s].name.toLowerCase()) {
				case "value": break;
				case "checked": break;
				case "selected": break;
				default: a.add(o[s].name);
			}
			if (Kt(t)) {
				for (var c in n) if (n.hasOwnProperty(c)) {
					var l = n[c];
					if (l != null) {
						if (Zp.hasOwnProperty(c)) typeof l != "function" && gu(c, l);
						else if (!0 !== n.suppressHydrationWarning) switch (c) {
							case "children":
								typeof l != "string" && typeof l != "number" || mu("children", e.textContent, l, i);
								continue;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "defaultValue":
							case "defaultChecked":
							case "innerHTML":
							case "ref": continue;
							case "dangerouslySetInnerHTML":
								o = e.innerHTML, l = l ? l.__html : void 0, l != null && (l = _u(e, l), mu(c, o, l, i));
								continue;
							case "style":
								a.delete(c), Eu(e, l, i);
								continue;
							case "offsetParent":
							case "offsetTop":
							case "offsetLeft":
							case "offsetWidth":
							case "offsetHeight":
							case "isContentEditable":
							case "outerText":
							case "outerHTML":
								a.delete(c.toLowerCase()), console.error("Assignment to read-only property will result in a no-op: `%s`", c);
								continue;
							case "className":
								a.delete("class"), o = Qe(e, "class", l), mu("className", o, l, i);
								continue;
							default: r.context === WS && t !== "svg" && t !== "math" ? a.delete(c.toLowerCase()) : a.delete(c), o = Qe(e, c, l), mu(c, o, l, i);
						}
					}
				}
			} else for (l in n) if (n.hasOwnProperty(l) && (c = n[l], c != null)) {
				if (Zp.hasOwnProperty(l)) typeof c != "function" && gu(l, c);
				else if (!0 !== n.suppressHydrationWarning) switch (l) {
					case "children":
						typeof c != "string" && typeof c != "number" || mu("children", e.textContent, c, i);
						continue;
					case "suppressContentEditableWarning":
					case "suppressHydrationWarning":
					case "value":
					case "checked":
					case "selected":
					case "defaultValue":
					case "defaultChecked":
					case "innerHTML":
					case "ref": continue;
					case "dangerouslySetInnerHTML":
						o = e.innerHTML, c = c ? c.__html : void 0, c != null && (c = _u(e, c), o !== c && (i[l] = { __html: o }));
						continue;
					case "className":
						Du(e, l, "class", c, a, i);
						continue;
					case "tabIndex":
						Du(e, l, "tabindex", c, a, i);
						continue;
					case "style":
						a.delete(l), Eu(e, c, i);
						continue;
					case "multiple":
						a.delete(l), mu(l, e.multiple, c, i);
						continue;
					case "muted":
						a.delete(l), mu(l, e.muted, c, i);
						continue;
					case "autoFocus":
						a.delete("autofocus"), mu(l, e.autofocus, c, i);
						continue;
					case "data": if (t !== "object") {
						a.delete(l), o = e.getAttribute("data"), mu(l, o, c, i);
						continue;
					}
					case "src":
					case "href":
						if (!(c !== "" || t === "a" && l === "href" || t === "object" && l === "data")) {
							console.error(l === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", l, l);
							continue;
						}
						ju(e, l, l, c, a, i);
						continue;
					case "action":
					case "formAction":
						if (o = e.getAttribute(l), typeof c == "function") {
							a.delete(l.toLowerCase()), l === "formAction" ? (a.delete("name"), a.delete("formenctype"), a.delete("formmethod"), a.delete("formtarget")) : (a.delete("enctype"), a.delete("method"), a.delete("target"));
							continue;
						} else if (o === OS) {
							a.delete(l.toLowerCase()), mu(l, "function", c, i);
							continue;
						}
						ju(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "xlinkHref":
						ju(e, l, "xlink:href", c, a, i);
						continue;
					case "contentEditable":
						ku(e, l, "contenteditable", c, a, i);
						continue;
					case "spellCheck":
						ku(e, l, "spellcheck", c, a, i);
						continue;
					case "draggable":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
						ku(e, l, l, c, a, i);
						continue;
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
						Ou(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "capture":
					case "download":
						a: {
							s = e;
							var u = o = l, d = i;
							if (a.delete(u), s = s.getAttribute(u), s === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol": break a;
								default: if (!1 === c) break a;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol": break;
								case "boolean":
									if (!0 === c && s === "") break a;
									break;
								default: if (N(c, o), s === "" + c) break a;
							}
							mu(o, s, c, d);
						}
						continue;
					case "cols":
					case "rows":
					case "size":
					case "span":
						a: {
							if (s = e, u = o = l, d = i, a.delete(u), s = s.getAttribute(u), s === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol":
								case "boolean": break a;
								default: if (isNaN(c) || 1 > c) break a;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol":
								case "boolean": break;
								default: if (!(isNaN(c) || 1 > c) && (N(c, o), s === "" + c)) break a;
							}
							mu(o, s, c, d);
						}
						continue;
					case "rowSpan":
						Au(e, l, "rowspan", c, a, i);
						continue;
					case "start":
						Au(e, l, l, c, a, i);
						continue;
					case "xHeight":
						Du(e, l, "x-height", c, a, i);
						continue;
					case "xlinkActuate":
						Du(e, l, "xlink:actuate", c, a, i);
						continue;
					case "xlinkArcrole":
						Du(e, l, "xlink:arcrole", c, a, i);
						continue;
					case "xlinkRole":
						Du(e, l, "xlink:role", c, a, i);
						continue;
					case "xlinkShow":
						Du(e, l, "xlink:show", c, a, i);
						continue;
					case "xlinkTitle":
						Du(e, l, "xlink:title", c, a, i);
						continue;
					case "xlinkType":
						Du(e, l, "xlink:type", c, a, i);
						continue;
					case "xmlBase":
						Du(e, l, "xml:base", c, a, i);
						continue;
					case "xmlLang":
						Du(e, l, "xml:lang", c, a, i);
						continue;
					case "xmlSpace":
						Du(e, l, "xml:space", c, a, i);
						continue;
					case "inert":
						c !== "" || CS[l] || (CS[l] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", l)), Ou(e, l, l, c, a, i);
						continue;
					default: if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") {
						s = qt(l), o = !1, r.context === WS && t !== "svg" && t !== "math" ? a.delete(s.toLowerCase()) : (u = l.toLowerCase(), u = Pm.hasOwnProperty(u) && Pm[u] || null, u !== null && u !== l && (o = !0, a.delete(u)), a.delete(s));
						a: if (u = e, d = s, s = c, Ze(d)) if (u.hasAttribute(d)) u = u.getAttribute(d), N(s, d), s = u === "" + s ? s : u;
						else {
							switch (typeof s) {
								case "function":
								case "symbol": break a;
								case "boolean": if (u = d.toLowerCase().slice(0, 5), u !== "data-" && u !== "aria-") break a;
							}
							s = s === void 0 ? void 0 : null;
						}
						else s = void 0;
						o || mu(l, s, c, i);
					}
				}
			}
			return 0 < a.size && !0 !== n.suppressHydrationWarning && hu(e, a, i), Object.keys(i).length === 0 ? null : i;
		}
		function Nu(e, t) {
			switch (e.length) {
				case 0: return "";
				case 1: return e[0];
				case 2: return e[0] + " " + t + " " + e[1];
				default: return e.slice(0, -1).join(", ") + ", " + t + " " + e[e.length - 1];
			}
		}
		function Pu(e) {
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
		function Fu() {
			if (typeof performance.getEntriesByType == "function") {
				for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
					var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
					if (a && s && Pu(o)) {
						for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
							var c = n[r], l = c.startTime;
							if (l > s) break;
							var u = c.transferSize, d = c.initiatorType;
							u && Pu(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
						}
						if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
					}
				}
				if (0 < e) return t / e / 1e6;
			}
			return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
		}
		function Iu(e) {
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function Lu(e) {
			switch (e) {
				case Mm: return GS;
				case jm: return KS;
				default: return WS;
			}
		}
		function Ru(e, t) {
			if (e === WS) switch (t) {
				case "svg": return GS;
				case "math": return KS;
				default: return WS;
			}
			return e === GS && t === "foreignObject" ? WS : e;
		}
		function zu(e, t) {
			return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
		}
		function Bu() {
			var e = window.event;
			return e && e.type === "popstate" ? e === XS ? !1 : (XS = e, !0) : (XS = null, !1);
		}
		function Vu() {
			var e = window.event;
			return e && e !== ZS ? e.type : null;
		}
		function Hu() {
			var e = window.event;
			return e && e !== ZS ? e.timeStamp : -1.1;
		}
		function Uu(e) {
			setTimeout(function() {
				throw e;
			});
		}
		function Wu(e, t, n) {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && e.focus();
					break;
				case "img": n.src ? e.src = n.src : n.srcSet && (e.srcset = n.srcSet);
			}
		}
		function Gu() {}
		function Ku(e, t, n, r) {
			Cu(e, t, n, r), e[Up] = r;
		}
		function qu(e) {
			Ht(e, "");
		}
		function Ju(e, t, n) {
			e.nodeValue = n;
		}
		function Yu(e) {
			if (!e.__reactWarnedAboutChildrenConflict) {
				var t = e[Up] || null;
				if (t !== null) {
					var n = We(e);
					n !== null && (typeof t.children == "string" || typeof t.children == "number" ? (e.__reactWarnedAboutChildrenConflict = !0, M(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"children\" text content using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})) : t.dangerouslySetInnerHTML != null && (e.__reactWarnedAboutChildrenConflict = !0, M(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"dangerouslySetInnerHTML\" using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})));
				}
			}
		}
		function Xu(e) {
			return e === "head";
		}
		function Zu(e, t) {
			e.removeChild(t);
		}
		function Qu(e, t) {
			(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).removeChild(t);
		}
		function $u(e, t) {
			var n = t, r = 0;
			do {
				var i = n.nextSibling;
				if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === NS || n === jS) {
					if (r === 0) {
						e.removeChild(i), vf(t);
						return;
					}
					r--;
				} else if (n === MS || n === PS || n === FS || n === IS || n === AS) r++;
				else if (n === LS) wd(e.ownerDocument.documentElement);
				else if (n === zS) {
					n = e.ownerDocument.head, wd(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Yp] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === RS && wd(e.ownerDocument.body);
				n = i;
			} while (n);
			vf(t);
		}
		function ed(e, t) {
			var n = e;
			e = 0;
			do {
				var r = n.nextSibling;
				if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) if (n = r.data, n === NS) {
					if (e === 0) break;
					e--;
				} else n !== MS && n !== PS && n !== FS && n !== IS || e++;
				n = r;
			} while (n);
		}
		function td(e) {
			ed(e, !0);
		}
		function nd(e) {
			e = e.style, typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
		}
		function rd(e) {
			e.nodeValue = "";
		}
		function id(e) {
			ed(e, !1);
		}
		function ad(e, t) {
			t = t[US], t = t != null && t.hasOwnProperty("display") ? t.display : null, e.style.display = t == null || typeof t == "boolean" ? "" : ("" + t).trim();
		}
		function od(e, t) {
			e.nodeValue = t;
		}
		function sd(e) {
			var t = e.firstChild;
			for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
				var n = t;
				switch (t = t.nextSibling, n.nodeName) {
					case "HTML":
					case "HEAD":
					case "BODY":
						sd(n), He(n);
						continue;
					case "SCRIPT":
					case "STYLE": continue;
					case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
				}
				e.removeChild(n);
			}
		}
		function cd(e, t, n, r) {
			for (; e.nodeType === 1;) {
				var i = n;
				if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
					if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
				} else if (!r) if (t === "input" && e.type === "hidden") {
					N(i.name, "name");
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
				else if (!e[Yp]) switch (t) {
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
				if (e = md(e.nextSibling), e === null) break;
			}
			return null;
		}
		function ld(e, t, n) {
			if (t === "") return null;
			for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = md(e.nextSibling), e === null)) return null;
			return e;
		}
		function ud(e, t) {
			for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = md(e.nextSibling), e === null)) return null;
			return e;
		}
		function dd(e) {
			return e.data === PS || e.data === FS;
		}
		function fd(e) {
			return e.data === IS || e.data === PS && e.ownerDocument.readyState !== HS;
		}
		function pd(e, t) {
			var n = e.ownerDocument;
			if (e.data === FS) e._reactRetry = t;
			else if (e.data !== PS || n.readyState !== HS) t();
			else {
				var r = function() {
					t(), n.removeEventListener("DOMContentLoaded", r);
				};
				n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
			}
		}
		function md(e) {
			for (; e != null; e = e.nextSibling) {
				var t = e.nodeType;
				if (t === 1 || t === 3) break;
				if (t === 8) {
					if (t = e.data, t === MS || t === IS || t === PS || t === FS || t === AS || t === BS || t === VS) break;
					if (t === NS || t === jS) return null;
				}
			}
			return e;
		}
		function hd(e) {
			if (e.nodeType === 1) {
				for (var t = e.nodeName.toLowerCase(), n = {}, r = e.attributes, i = 0; i < r.length; i++) {
					var a = r[i];
					n[wu(a.name)] = a.name.toLowerCase() === "style" ? Tu(e) : a.value;
				}
				return {
					type: t,
					props: n
				};
			}
			return e.nodeType === 8 ? e.data === AS ? {
				type: "Activity",
				props: {}
			} : {
				type: "Suspense",
				props: {}
			} : e.nodeValue;
		}
		function gd(e, t, n) {
			return n === null || !0 !== n[kS] ? (e.nodeValue === t ? e = null : (t = vu(t), e = vu(e.nodeValue) === t ? null : e.nodeValue), e) : null;
		}
		function _d(e) {
			e = e.nextSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === NS || n === jS) {
						if (t === 0) return md(e.nextSibling);
						t--;
					} else n !== MS && n !== IS && n !== PS && n !== FS && n !== AS || t++;
				}
				e = e.nextSibling;
			}
			return null;
		}
		function vd(e) {
			e = e.previousSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === MS || n === IS || n === PS || n === FS || n === AS) {
						if (t === 0) return e;
						t--;
					} else n !== NS && n !== jS || t++;
				}
				e = e.previousSibling;
			}
			return null;
		}
		function yd(e) {
			vf(e);
		}
		function bd(e) {
			vf(e);
		}
		function xd(e) {
			vf(e);
		}
		function Sd(e, t, n, r, i) {
			switch (i && Bt(e, r.ancestorInfo), t = Iu(n), e) {
				case "html":
					if (e = t.documentElement, !e) throw Error("React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "head":
					if (e = t.head, !e) throw Error("React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "body":
					if (e = t.body, !e) throw Error("React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				default: throw Error("resolveSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
		}
		function Cd(e, t, n, r) {
			if (!n[Wp] && We(n)) {
				var i = n.tagName.toLowerCase();
				console.error("You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.", i, i, i);
			}
			switch (e) {
				case "html":
				case "head":
				case "body": break;
				default: console.error("acquireSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
			for (i = n.attributes; i.length;) n.removeAttributeNode(i[0]);
			Su(n, e, t), n[Hp] = r, n[Up] = t;
		}
		function wd(e) {
			for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
			He(e);
		}
		function Td(e) {
			return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
		}
		function Ed(e, t, n) {
			var r = fC;
			if (r && typeof t == "string" && t) {
				var i = ct(t);
				i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), uC.has(i) || (uC.add(i), e = {
					rel: e,
					crossOrigin: n,
					href: t
				}, r.querySelector(i) === null && (t = r.createElement("link"), Su(t, "link", e), qe(t), r.head.appendChild(t)));
			}
		}
		function Dd(e, t, n, r) {
			var i = (i = Zf.current) ? Td(i) : null;
			if (!i) throw Error("\"resourceRoot\" was expected to exist. This is a bug in React.");
			switch (e) {
				case "meta":
				case "title": return null;
				case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = U(n.href), t = Ke(i).hoistableStyles, r = t.get(n), r || (r = {
					type: "style",
					instance: null,
					count: 0,
					state: null
				}, t.set(n, r)), r) : {
					type: "void",
					instance: null,
					count: 0,
					state: null
				};
				case "link":
					if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
						e = U(n.href);
						var a = Ke(i).hoistableStyles, o = a.get(e);
						if (!o && (i = i.ownerDocument || i, o = {
							type: "stylesheet",
							instance: null,
							count: 0,
							state: {
								loading: iC,
								preload: null
							}
						}, a.set(e, o), (a = i.querySelector(kd(e))) && !a._p && (o.instance = a, o.state.loading = aC | cC), !lC.has(e))) {
							var s = {
								rel: "preload",
								as: "style",
								href: n.href,
								crossOrigin: n.crossOrigin,
								integrity: n.integrity,
								media: n.media,
								hrefLang: n.hrefLang,
								referrerPolicy: n.referrerPolicy
							};
							lC.set(e, s), a || jd(i, e, s, o.state);
						}
						if (t && r === null) throw n = "\n\n  - " + Od(t) + "\n  + " + Od(n), Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
						return o;
					}
					if (t && r !== null) throw n = "\n\n  - " + Od(t) + "\n  + " + Od(n), Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
					return null;
				case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Md(n), t = Ke(i).hoistableScripts, r = t.get(n), r || (r = {
					type: "script",
					instance: null,
					count: 0,
					state: null
				}, t.set(n, r)), r) : {
					type: "void",
					instance: null,
					count: 0,
					state: null
				};
				default: throw Error("getResource encountered a type it did not expect: \"" + e + "\". this is a bug in React.");
			}
		}
		function Od(e) {
			var t = 0, n = "<link";
			return typeof e.rel == "string" ? (t++, n += " rel=\"" + e.rel + "\"") : pp.call(e, "rel") && (t++, n += " rel=\"" + (e.rel === null ? "null" : "invalid type " + typeof e.rel) + "\""), typeof e.href == "string" ? (t++, n += " href=\"" + e.href + "\"") : pp.call(e, "href") && (t++, n += " href=\"" + (e.href === null ? "null" : "invalid type " + typeof e.href) + "\""), typeof e.precedence == "string" ? (t++, n += " precedence=\"" + e.precedence + "\"") : pp.call(e, "precedence") && (t++, n += " precedence={" + (e.precedence === null ? "null" : "invalid type " + typeof e.precedence) + "}"), Object.getOwnPropertyNames(e).length > t && (n += " ..."), n + " />";
		}
		function U(e) {
			return "href=\"" + ct(e) + "\"";
		}
		function kd(e) {
			return "link[rel=\"stylesheet\"][" + e + "]";
		}
		function Ad(e) {
			return W({}, e, {
				"data-precedence": e.precedence,
				precedence: null
			});
		}
		function jd(e, t, n, r) {
			e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = aC : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
				return r.loading |= aC;
			}), t.addEventListener("error", function() {
				return r.loading |= oC;
			}), Su(t, "link", n), qe(t), e.head.appendChild(t));
		}
		function Md(e) {
			return "[src=\"" + ct(e) + "\"]";
		}
		function Nd(e) {
			return "script[async]" + e;
		}
		function Pd(e, t, n) {
			if (t.count++, t.instance === null) switch (t.type) {
				case "style":
					var r = e.querySelector("style[data-href~=\"" + ct(n.href) + "\"]");
					if (r) return t.instance = r, qe(r), r;
					var i = W({}, n, {
						"data-href": n.href,
						"data-precedence": n.precedence,
						href: null,
						precedence: null
					});
					return r = (e.ownerDocument || e).createElement("style"), qe(r), Su(r, "style", i), Fd(r, n.precedence, e), t.instance = r;
				case "stylesheet":
					i = U(n.href);
					var a = e.querySelector(kd(i));
					if (a) return t.state.loading |= cC, t.instance = a, qe(a), a;
					r = Ad(n), (i = lC.get(i)) && Id(r, i), a = (e.ownerDocument || e).createElement("link"), qe(a);
					var o = a;
					return o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), Su(a, "link", r), t.state.loading |= cC, Fd(a, n.precedence, e), t.instance = a;
				case "script": return a = Md(n.src), (i = e.querySelector(Nd(a))) ? (t.instance = i, qe(i), i) : (r = n, (i = lC.get(a)) && (r = W({}, n), Ld(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), qe(i), Su(i, "link", r), e.head.appendChild(i), t.instance = i);
				case "void": return null;
				default: throw Error("acquireResource encountered a resource type it did not expect: \"" + t.type + "\". this is a bug in React.");
			}
			else t.type === "stylesheet" && (t.state.loading & cC) === iC && (r = t.instance, t.state.loading |= cC, Fd(r, n.precedence, e));
			return t.instance;
		}
		function Fd(e, t, n) {
			for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
				var s = r[o];
				if (s.dataset.precedence === t) a = s;
				else if (a !== i) break;
			}
			a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
		}
		function Id(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
		}
		function Ld(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
		}
		function Rd(e, t, n) {
			if (pC === null) {
				var r = /* @__PURE__ */ new Map(), i = pC = /* @__PURE__ */ new Map();
				i.set(n, r);
			} else i = pC, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
			if (r.has(e)) return r;
			for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
				var a = n[i];
				if (!(a[Yp] || a[Hp] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== Mm) {
					var o = a.getAttribute(t) || "";
					o = e + o;
					var s = r.get(o);
					s ? s.push(a) : r.set(o, [a]);
				}
			}
			return r;
		}
		function zd(e, t, n) {
			e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
		}
		function Bd(e, t, n) {
			var r = !n.ancestorInfo.containerTagInScope;
			if (n.context === GS || t.itemProp != null) return !r || t.itemProp == null || e !== "meta" && e !== "title" && e !== "style" && e !== "link" && e !== "script" || console.error("Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.", e, e), !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") {
						r && console.error("Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel=\"stylesheet\" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence=\"default\"` and `href=\"some unique resource identifier\"`.");
						break;
					}
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) {
						if (t.rel === "stylesheet" && typeof t.precedence == "string") {
							e = t.href;
							var i = t.onError, a = t.disabled;
							n = [], t.onLoad && n.push("`onLoad`"), i && n.push("`onError`"), a != null && n.push("`disabled`"), i = Nu(n, "and"), i += n.length === 1 ? " prop" : " props", a = n.length === 1 ? "an " + i : "the " + i, n.length && console.error("React encountered a <link rel=\"stylesheet\" href=\"%s\" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.", e, a, i);
						}
						r && (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" ? console.error("Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag") : (t.onError || t.onLoad) && console.error("Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."));
						break;
					}
					switch (t.rel) {
						case "stylesheet": return e = t.precedence, t = t.disabled, typeof e != "string" && r && console.error("Cannot render a <link rel=\"stylesheet\" /> outside the main document without knowing its precedence. Consider adding precedence=\"default\" or moving it into the root <head> tag."), typeof e == "string" && t == null;
						default: return !0;
					}
				case "script":
					if (e = t.async && typeof t.async != "function" && typeof t.async != "symbol", !e || t.onLoad || t.onError || !t.src || typeof t.src != "string") {
						r && (e ? t.onLoad || t.onError ? console.error("Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async=\"\" or moving it into the root <head> tag."));
						break;
					}
					return !0;
				case "noscript":
				case "template": r && console.error("Cannot render <%s> outside the main document. Try moving it into the root <head> tag.", e);
			}
			return !1;
		}
		function Vd(e) {
			return !(e.type === "stylesheet" && (e.state.loading & sC) === iC);
		}
		function Hd(e, t, n, r) {
			if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && (n.state.loading & cC) === iC) {
				if (n.instance === null) {
					var i = U(r.href), a = t.querySelector(kd(i));
					if (a) {
						t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Wd.bind(e), t.then(e, e)), n.state.loading |= cC, n.instance = a, qe(a);
						return;
					}
					a = t.ownerDocument || t, r = Ad(r), (i = lC.get(i)) && Id(r, i), a = a.createElement("link"), qe(a);
					var o = a;
					o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), Su(a, "link", r), n.instance = a;
				}
				e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & sC) === iC && (e.count++, n = Wd.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
			}
		}
		function Ud(e, t) {
			return e.stylesheets && e.count === 0 && Gd(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && Gd(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, mC + t);
				0 < e.imgBytes && _C === 0 && (_C = 125 * Fu() * gC);
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Gd(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > _C ? 50 : hC) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}
		function Wd() {
			if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
				if (this.stylesheets) Gd(this, this.stylesheets);
				else if (this.unsuspend) {
					var e = this.unsuspend;
					this.unsuspend = null, e();
				}
			}
		}
		function Gd(e, t) {
			e.stylesheets = null, e.unsuspend !== null && (e.count++, yC = /* @__PURE__ */ new Map(), t.forEach(Kd, e), yC = null, Wd.call(e));
		}
		function Kd(e, t) {
			if (!(t.state.loading & cC)) {
				var n = yC.get(e);
				if (n) var r = n.get(vC);
				else {
					n = /* @__PURE__ */ new Map(), yC.set(e, n);
					for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
						var o = i[a];
						(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
					}
					r && n.set(vC, r);
				}
				i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(vC, i), n.set(o, i), this.count++, r = Wd.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= cC;
			}
		}
		function qd(e, t, n, r, i, a, o, s, c) {
			for (this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = eC, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ae(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ae(0), this.hiddenUpdates = Ae(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map(), this.passiveEffectDuration = this.effectDuration = -0, this.memoizedUpdaters = /* @__PURE__ */ new Set(), e = this.pendingUpdatersLaneMap = [], t = 0; 31 > t; t++) e.push(/* @__PURE__ */ new Set());
			this._debugRootType = n ? "hydrateRoot()" : "createRoot()";
		}
		function Jd(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new qd(e, t, n, o, c, l, u, d, s), t = Fg, !0 === a && (t |= Ig | Lg), t |= q, a = g(3, null, null, t), e.current = a, a.stateNode = e, t = ei(), ti(t), e.pooledCache = t, ti(t), a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, qi(a), e;
		}
		function Yd(e) {
			return e ? (e = Mg, e) : Mg;
		}
		function Xd(e, t, n, r, i, a) {
			if (Op && typeof Op.onScheduleFiberRoot == "function") try {
				Op.onScheduleFiberRoot(Dp, r, n);
			} catch (e) {
				kp || (kp = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			i = Yd(i), r.context === null ? r.context = i : r.pendingContext = i, fp && dp !== null && !DC && (DC = !0, console.error("Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.\n\nCheck the render method of %s.", D(dp) || "Unknown")), r = Yi(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (typeof a != "function" && console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", a), r.callback = a), n = Xi(e, r, t), n !== null && (ri(t, "root.render()", null), Qc(n, e, t), Zi(n, e, t));
		}
		function Zd(e, t) {
			if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
				var n = e.retryLane;
				e.retryLane = n !== 0 && n < t ? n : t;
			}
		}
		function Qd(e, t) {
			Zd(e, t), (e = e.alternate) && Zd(e, t);
		}
		function $d(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = or(e, 67108864);
				t !== null && Qc(t, e, 67108864), Qd(e, 67108864);
			}
		}
		function ef(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = Xc(e);
				t = Ie(t);
				var n = or(e, t);
				n !== null && Qc(n, e, t), Qd(e, t);
			}
		}
		function tf() {
			return dp;
		}
		function nf(e, t, n, r) {
			var i = G.T;
			G.T = null;
			var a = Wf.p;
			try {
				Wf.p = Lp, af(e, t, n, r);
			} finally {
				Wf.p = a, G.T = i;
			}
		}
		function rf(e, t, n, r) {
			var i = G.T;
			G.T = null;
			var a = Wf.p;
			try {
				Wf.p = Rp, af(e, t, n, r);
			} finally {
				Wf.p = a, G.T = i;
			}
		}
		function af(e, t, n, r) {
			if (RC) {
				var i = of(r);
				if (i === null) cu(e, t, r, zC, n), lf(e, r);
				else if (df(i, e, t, n, r)) r.stopPropagation();
				else if (lf(e, r), t & 4 && -1 < qC.indexOf(e)) {
					for (; i !== null;) {
						var a = We(i);
						if (a !== null) switch (a.tag) {
							case 3:
								if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
									var o = Te(a.pendingLanes);
									if (o !== 0) {
										var s = a;
										for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
											var c = 1 << 31 - jp(o);
											s.entanglements[1] |= c, o &= ~c;
										}
										Gl(a), (Ub & (Pb | Fb)) === Nb && (bx = vp() + xx, V(0, !1));
									}
								}
								break;
							case 31:
							case 13: s = or(a, 2), s !== null && Qc(s, a, 2), rl(), Qd(a, 2);
						}
						if (a = of(r), a === null && cu(e, t, r, zC, n), a === i) break;
						i = a;
					}
					i !== null && r.stopPropagation();
				} else cu(e, t, r, null, n);
			}
		}
		function of(e) {
			return e = en(e), sf(e);
		}
		function sf(e) {
			if (zC = null, e = Ue(e), e !== null) {
				var t = x(e);
				if (t === null) e = null;
				else {
					var n = t.tag;
					if (n === 13) {
						if (e = S(t), e !== null) return e;
						e = null;
					} else if (n === 31) {
						if (e = C(t), e !== null) return e;
						e = null;
					} else if (n === 3) {
						if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
						e = null;
					} else t !== e && (e = null);
				}
			}
			return zC = e, null;
		}
		function cf(e) {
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
				case "selectstart": return Lp;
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
				case "pointerleave": return Rp;
				case "message": switch (yp()) {
					case bp: return Lp;
					case xp: return Rp;
					case Sp:
					case Cp: return zp;
					case wp: return Bp;
					default: return zp;
				}
				default: return zp;
			}
		}
		function lf(e, t) {
			switch (e) {
				case "focusin":
				case "focusout":
					VC = null;
					break;
				case "dragenter":
				case "dragleave":
					HC = null;
					break;
				case "mouseover":
				case "mouseout":
					UC = null;
					break;
				case "pointerover":
				case "pointerout":
					WC.delete(t.pointerId);
					break;
				case "gotpointercapture":
				case "lostpointercapture": GC.delete(t.pointerId);
			}
		}
		function uf(e, t, n, r, i, a) {
			return e === null || e.nativeEvent !== a ? (e = {
				blockedOn: t,
				domEventName: n,
				eventSystemFlags: r,
				nativeEvent: a,
				targetContainers: [i]
			}, t !== null && (t = We(t), t !== null && $d(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
		}
		function df(e, t, n, r, i) {
			switch (t) {
				case "focusin": return VC = uf(VC, e, t, n, r, i), !0;
				case "dragenter": return HC = uf(HC, e, t, n, r, i), !0;
				case "mouseover": return UC = uf(UC, e, t, n, r, i), !0;
				case "pointerover":
					var a = i.pointerId;
					return WC.set(a, uf(WC.get(a) || null, e, t, n, r, i)), !0;
				case "gotpointercapture": return a = i.pointerId, GC.set(a, uf(GC.get(a) || null, e, t, n, r, i)), !0;
			}
			return !1;
		}
		function ff(e) {
			var t = Ue(e.target);
			if (t !== null) {
				var n = x(t);
				if (n !== null) {
					if (t = n.tag, t === 13) {
						if (t = S(n), t !== null) {
							e.blockedOn = t, Ve(e.priority, function() {
								ef(n);
							});
							return;
						}
					} else if (t === 31) {
						if (t = C(n), t !== null) {
							e.blockedOn = t, Ve(e.priority, function() {
								ef(n);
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
		function pf(e) {
			if (e.blockedOn !== null) return !1;
			for (var t = e.targetContainers; 0 < t.length;) {
				var n = of(e.nativeEvent);
				if (n === null) {
					n = e.nativeEvent;
					var r = new n.constructor(n.type, n), i = r;
					Km !== null && console.error("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."), Km = i, n.target.dispatchEvent(r), Km === null && console.error("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."), Km = null;
				} else return t = We(n), t !== null && $d(t), e.blockedOn = n, !1;
				t.shift();
			}
			return !0;
		}
		function mf(e, t, n) {
			pf(e) && n.delete(t);
		}
		function hf() {
			BC = !1, VC !== null && pf(VC) && (VC = null), HC !== null && pf(HC) && (HC = null), UC !== null && pf(UC) && (UC = null), WC.forEach(mf), GC.forEach(mf);
		}
		function gf(e, t) {
			e.blockedOn === t && (e.blockedOn = null, BC || (BC = !0, Cf.unstable_scheduleCallback(Cf.unstable_NormalPriority, hf)));
		}
		function _f(e) {
			JC !== e && (JC = e, Cf.unstable_scheduleCallback(Cf.unstable_NormalPriority, function() {
				JC === e && (JC = null);
				for (var t = 0; t < e.length; t += 3) {
					var n = e[t], r = e[t + 1], i = e[t + 2];
					if (typeof r != "function") {
						if (sf(r || n) === null) continue;
						break;
					}
					var a = We(n);
					a !== null && (e.splice(t, 3), t -= 3, n = {
						pending: !0,
						data: i,
						method: n.method,
						action: r
					}, Object.freeze(n), ko(a, n, r, i));
				}
			}));
		}
		function vf(e) {
			function t(t) {
				return gf(t, e);
			}
			VC !== null && gf(VC, e), HC !== null && gf(HC, e), UC !== null && gf(UC, e), WC.forEach(t), GC.forEach(t);
			for (var n = 0; n < KC.length; n++) {
				var r = KC[n];
				r.blockedOn === e && (r.blockedOn = null);
			}
			for (; 0 < KC.length && (n = KC[0], n.blockedOn === null);) ff(n), n.blockedOn === null && KC.shift();
			if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
				var i = n[r], a = n[r + 1], o = i[Up] || null;
				if (typeof a == "function") o || _f(n);
				else if (o) {
					var s = null;
					if (a && a.hasAttribute("formAction")) {
						if (i = a, o = a[Up] || null) s = o.formAction;
						else if (sf(i) !== null) continue;
					} else s = o.action;
					typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), _f(n);
				}
			}
		}
		function yf() {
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
		function bf(e) {
			this._internalRoot = e;
		}
		function xf(e) {
			this._internalRoot = e;
		}
		function Sf(e) {
			e[Wp] && (e._reactRootContainer ? console.error("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.") : console.error("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."));
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var Cf = r(), wf = o(), Tf = l(), W = Object.assign, Ef = Symbol.for("react.element"), Df = Symbol.for("react.transitional.element"), Of = Symbol.for("react.portal"), kf = Symbol.for("react.fragment"), Af = Symbol.for("react.strict_mode"), jf = Symbol.for("react.profiler"), Mf = Symbol.for("react.consumer"), Nf = Symbol.for("react.context"), Pf = Symbol.for("react.forward_ref"), Ff = Symbol.for("react.suspense"), If = Symbol.for("react.suspense_list"), Lf = Symbol.for("react.memo"), Rf = Symbol.for("react.lazy"), zf = Symbol.for("react.activity"), Bf = Symbol.for("react.memo_cache_sentinel"), Vf = Symbol.iterator, Hf = Symbol.for("react.client.reference"), Uf = Array.isArray, G = wf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Wf = Tf.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Gf = Object.freeze({
			pending: !1,
			data: null,
			method: null,
			action: null
		}), Kf = [], qf = [], Jf = -1, Yf = re(null), Xf = re(null), Zf = re(null), Qf = re(null), $f = 0, ep, tp, np, rp, ip, ap, op;
		le.__reactDisabledLog = !0;
		var sp, cp, lp = !1, up = new (typeof WeakMap == "function" ? WeakMap : Map)(), dp = null, fp = !1, pp = Object.prototype.hasOwnProperty, mp = Cf.unstable_scheduleCallback, hp = Cf.unstable_cancelCallback, gp = Cf.unstable_shouldYield, _p = Cf.unstable_requestPaint, vp = Cf.unstable_now, yp = Cf.unstable_getCurrentPriorityLevel, bp = Cf.unstable_ImmediatePriority, xp = Cf.unstable_UserBlockingPriority, Sp = Cf.unstable_NormalPriority, Cp = Cf.unstable_LowPriority, wp = Cf.unstable_IdlePriority, Tp = Cf.log, Ep = Cf.unstable_setDisableYieldValue, Dp = null, Op = null, kp = !1, Ap = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u", jp = Math.clz32 ? Math.clz32 : I, Mp = Math.log, Np = Math.LN2, Pp = 256, Fp = 262144, Ip = 4194304, Lp = 2, Rp = 8, zp = 32, Bp = 268435456, Vp = Math.random().toString(36).slice(2), Hp = "__reactFiber$" + Vp, Up = "__reactProps$" + Vp, Wp = "__reactContainer$" + Vp, Gp = "__reactEvents$" + Vp, Kp = "__reactListeners$" + Vp, qp = "__reactHandles$" + Vp, Jp = "__reactResources$" + Vp, Yp = "__reactMarker$" + Vp, Xp = /* @__PURE__ */ new Set(), Zp = {}, Qp = {}, $p = {
			button: !0,
			checkbox: !0,
			image: !0,
			hidden: !0,
			radio: !0,
			reset: !0,
			submit: !0
		}, em = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), tm = {}, nm = {}, rm = /[\n"\\]/g, im = !1, am = !1, om = !1, sm = !1, cm = !1, lm = !1, um = ["value", "defaultValue"], dm = !1, fm = /["'&<>\n\t]|^\s|\s$/, pm = "address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp".split(" "), mm = "applet caption html table td th marquee object template foreignObject desc title".split(" "), hm = mm.concat(["button"]), gm = "dd dt li option optgroup p rp rt".split(" "), _m = {
			current: null,
			formTag: null,
			aTagInScope: null,
			buttonTagInScope: null,
			nobrTagInScope: null,
			pTagInButtonScope: null,
			listItemTagAutoclosing: null,
			dlItemTagAutoclosing: null,
			containerTagInScope: null,
			implicitRootScope: !1
		}, vm = {}, ym = {
			animation: "animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction".split(" "),
			background: "backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize".split(" "),
			backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
			border: "borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth".split(" "),
			borderBlockEnd: [
				"borderBlockEndColor",
				"borderBlockEndStyle",
				"borderBlockEndWidth"
			],
			borderBlockStart: [
				"borderBlockStartColor",
				"borderBlockStartStyle",
				"borderBlockStartWidth"
			],
			borderBottom: [
				"borderBottomColor",
				"borderBottomStyle",
				"borderBottomWidth"
			],
			borderColor: [
				"borderBottomColor",
				"borderLeftColor",
				"borderRightColor",
				"borderTopColor"
			],
			borderImage: [
				"borderImageOutset",
				"borderImageRepeat",
				"borderImageSlice",
				"borderImageSource",
				"borderImageWidth"
			],
			borderInlineEnd: [
				"borderInlineEndColor",
				"borderInlineEndStyle",
				"borderInlineEndWidth"
			],
			borderInlineStart: [
				"borderInlineStartColor",
				"borderInlineStartStyle",
				"borderInlineStartWidth"
			],
			borderLeft: [
				"borderLeftColor",
				"borderLeftStyle",
				"borderLeftWidth"
			],
			borderRadius: [
				"borderBottomLeftRadius",
				"borderBottomRightRadius",
				"borderTopLeftRadius",
				"borderTopRightRadius"
			],
			borderRight: [
				"borderRightColor",
				"borderRightStyle",
				"borderRightWidth"
			],
			borderStyle: [
				"borderBottomStyle",
				"borderLeftStyle",
				"borderRightStyle",
				"borderTopStyle"
			],
			borderTop: [
				"borderTopColor",
				"borderTopStyle",
				"borderTopWidth"
			],
			borderWidth: [
				"borderBottomWidth",
				"borderLeftWidth",
				"borderRightWidth",
				"borderTopWidth"
			],
			columnRule: [
				"columnRuleColor",
				"columnRuleStyle",
				"columnRuleWidth"
			],
			columns: ["columnCount", "columnWidth"],
			flex: [
				"flexBasis",
				"flexGrow",
				"flexShrink"
			],
			flexFlow: ["flexDirection", "flexWrap"],
			font: "fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight".split(" "),
			fontVariant: "fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition".split(" "),
			gap: ["columnGap", "rowGap"],
			grid: "gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows".split(" "),
			gridArea: [
				"gridColumnEnd",
				"gridColumnStart",
				"gridRowEnd",
				"gridRowStart"
			],
			gridColumn: ["gridColumnEnd", "gridColumnStart"],
			gridColumnGap: ["columnGap"],
			gridGap: ["columnGap", "rowGap"],
			gridRow: ["gridRowEnd", "gridRowStart"],
			gridRowGap: ["rowGap"],
			gridTemplate: [
				"gridTemplateAreas",
				"gridTemplateColumns",
				"gridTemplateRows"
			],
			listStyle: [
				"listStyleImage",
				"listStylePosition",
				"listStyleType"
			],
			margin: [
				"marginBottom",
				"marginLeft",
				"marginRight",
				"marginTop"
			],
			marker: [
				"markerEnd",
				"markerMid",
				"markerStart"
			],
			mask: "maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize".split(" "),
			maskPosition: ["maskPositionX", "maskPositionY"],
			outline: [
				"outlineColor",
				"outlineStyle",
				"outlineWidth"
			],
			overflow: ["overflowX", "overflowY"],
			padding: [
				"paddingBottom",
				"paddingLeft",
				"paddingRight",
				"paddingTop"
			],
			placeContent: ["alignContent", "justifyContent"],
			placeItems: ["alignItems", "justifyItems"],
			placeSelf: ["alignSelf", "justifySelf"],
			textDecoration: [
				"textDecorationColor",
				"textDecorationLine",
				"textDecorationStyle"
			],
			textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
			transition: [
				"transitionDelay",
				"transitionDuration",
				"transitionProperty",
				"transitionTimingFunction"
			],
			wordWrap: ["overflowWrap"]
		}, bm = /([A-Z])/g, xm = /^ms-/, Sm = /^(?:webkit|moz|o)[A-Z]/, Cm = /^-ms-/, wm = /-(.)/g, Tm = /;\s*$/, Em = {}, Dm = {}, Om = !1, km = !1, Am = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" ")), jm = "http://www.w3.org/1998/Math/MathML", Mm = "http://www.w3.org/2000/svg", Nm = new Map([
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
		]), Pm = {
			accept: "accept",
			acceptcharset: "acceptCharset",
			"accept-charset": "acceptCharset",
			accesskey: "accessKey",
			action: "action",
			allowfullscreen: "allowFullScreen",
			alt: "alt",
			as: "as",
			async: "async",
			autocapitalize: "autoCapitalize",
			autocomplete: "autoComplete",
			autocorrect: "autoCorrect",
			autofocus: "autoFocus",
			autoplay: "autoPlay",
			autosave: "autoSave",
			capture: "capture",
			cellpadding: "cellPadding",
			cellspacing: "cellSpacing",
			challenge: "challenge",
			charset: "charSet",
			checked: "checked",
			children: "children",
			cite: "cite",
			class: "className",
			classid: "classID",
			classname: "className",
			cols: "cols",
			colspan: "colSpan",
			content: "content",
			contenteditable: "contentEditable",
			contextmenu: "contextMenu",
			controls: "controls",
			controlslist: "controlsList",
			coords: "coords",
			crossorigin: "crossOrigin",
			dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
			data: "data",
			datetime: "dateTime",
			default: "default",
			defaultchecked: "defaultChecked",
			defaultvalue: "defaultValue",
			defer: "defer",
			dir: "dir",
			disabled: "disabled",
			disablepictureinpicture: "disablePictureInPicture",
			disableremoteplayback: "disableRemotePlayback",
			download: "download",
			draggable: "draggable",
			enctype: "encType",
			enterkeyhint: "enterKeyHint",
			fetchpriority: "fetchPriority",
			for: "htmlFor",
			form: "form",
			formmethod: "formMethod",
			formaction: "formAction",
			formenctype: "formEncType",
			formnovalidate: "formNoValidate",
			formtarget: "formTarget",
			frameborder: "frameBorder",
			headers: "headers",
			height: "height",
			hidden: "hidden",
			high: "high",
			href: "href",
			hreflang: "hrefLang",
			htmlfor: "htmlFor",
			httpequiv: "httpEquiv",
			"http-equiv": "httpEquiv",
			icon: "icon",
			id: "id",
			imagesizes: "imageSizes",
			imagesrcset: "imageSrcSet",
			inert: "inert",
			innerhtml: "innerHTML",
			inputmode: "inputMode",
			integrity: "integrity",
			is: "is",
			itemid: "itemID",
			itemprop: "itemProp",
			itemref: "itemRef",
			itemscope: "itemScope",
			itemtype: "itemType",
			keyparams: "keyParams",
			keytype: "keyType",
			kind: "kind",
			label: "label",
			lang: "lang",
			list: "list",
			loop: "loop",
			low: "low",
			manifest: "manifest",
			marginwidth: "marginWidth",
			marginheight: "marginHeight",
			max: "max",
			maxlength: "maxLength",
			media: "media",
			mediagroup: "mediaGroup",
			method: "method",
			min: "min",
			minlength: "minLength",
			multiple: "multiple",
			muted: "muted",
			name: "name",
			nomodule: "noModule",
			nonce: "nonce",
			novalidate: "noValidate",
			open: "open",
			optimum: "optimum",
			pattern: "pattern",
			placeholder: "placeholder",
			playsinline: "playsInline",
			poster: "poster",
			preload: "preload",
			profile: "profile",
			radiogroup: "radioGroup",
			readonly: "readOnly",
			referrerpolicy: "referrerPolicy",
			rel: "rel",
			required: "required",
			reversed: "reversed",
			role: "role",
			rows: "rows",
			rowspan: "rowSpan",
			sandbox: "sandbox",
			scope: "scope",
			scoped: "scoped",
			scrolling: "scrolling",
			seamless: "seamless",
			selected: "selected",
			shape: "shape",
			size: "size",
			sizes: "sizes",
			span: "span",
			spellcheck: "spellCheck",
			src: "src",
			srcdoc: "srcDoc",
			srclang: "srcLang",
			srcset: "srcSet",
			start: "start",
			step: "step",
			style: "style",
			summary: "summary",
			tabindex: "tabIndex",
			target: "target",
			title: "title",
			type: "type",
			usemap: "useMap",
			value: "value",
			width: "width",
			wmode: "wmode",
			wrap: "wrap",
			about: "about",
			accentheight: "accentHeight",
			"accent-height": "accentHeight",
			accumulate: "accumulate",
			additive: "additive",
			alignmentbaseline: "alignmentBaseline",
			"alignment-baseline": "alignmentBaseline",
			allowreorder: "allowReorder",
			alphabetic: "alphabetic",
			amplitude: "amplitude",
			arabicform: "arabicForm",
			"arabic-form": "arabicForm",
			ascent: "ascent",
			attributename: "attributeName",
			attributetype: "attributeType",
			autoreverse: "autoReverse",
			azimuth: "azimuth",
			basefrequency: "baseFrequency",
			baselineshift: "baselineShift",
			"baseline-shift": "baselineShift",
			baseprofile: "baseProfile",
			bbox: "bbox",
			begin: "begin",
			bias: "bias",
			by: "by",
			calcmode: "calcMode",
			capheight: "capHeight",
			"cap-height": "capHeight",
			clip: "clip",
			clippath: "clipPath",
			"clip-path": "clipPath",
			clippathunits: "clipPathUnits",
			cliprule: "clipRule",
			"clip-rule": "clipRule",
			color: "color",
			colorinterpolation: "colorInterpolation",
			"color-interpolation": "colorInterpolation",
			colorinterpolationfilters: "colorInterpolationFilters",
			"color-interpolation-filters": "colorInterpolationFilters",
			colorprofile: "colorProfile",
			"color-profile": "colorProfile",
			colorrendering: "colorRendering",
			"color-rendering": "colorRendering",
			contentscripttype: "contentScriptType",
			contentstyletype: "contentStyleType",
			cursor: "cursor",
			cx: "cx",
			cy: "cy",
			d: "d",
			datatype: "datatype",
			decelerate: "decelerate",
			descent: "descent",
			diffuseconstant: "diffuseConstant",
			direction: "direction",
			display: "display",
			divisor: "divisor",
			dominantbaseline: "dominantBaseline",
			"dominant-baseline": "dominantBaseline",
			dur: "dur",
			dx: "dx",
			dy: "dy",
			edgemode: "edgeMode",
			elevation: "elevation",
			enablebackground: "enableBackground",
			"enable-background": "enableBackground",
			end: "end",
			exponent: "exponent",
			externalresourcesrequired: "externalResourcesRequired",
			fill: "fill",
			fillopacity: "fillOpacity",
			"fill-opacity": "fillOpacity",
			fillrule: "fillRule",
			"fill-rule": "fillRule",
			filter: "filter",
			filterres: "filterRes",
			filterunits: "filterUnits",
			floodopacity: "floodOpacity",
			"flood-opacity": "floodOpacity",
			floodcolor: "floodColor",
			"flood-color": "floodColor",
			focusable: "focusable",
			fontfamily: "fontFamily",
			"font-family": "fontFamily",
			fontsize: "fontSize",
			"font-size": "fontSize",
			fontsizeadjust: "fontSizeAdjust",
			"font-size-adjust": "fontSizeAdjust",
			fontstretch: "fontStretch",
			"font-stretch": "fontStretch",
			fontstyle: "fontStyle",
			"font-style": "fontStyle",
			fontvariant: "fontVariant",
			"font-variant": "fontVariant",
			fontweight: "fontWeight",
			"font-weight": "fontWeight",
			format: "format",
			from: "from",
			fx: "fx",
			fy: "fy",
			g1: "g1",
			g2: "g2",
			glyphname: "glyphName",
			"glyph-name": "glyphName",
			glyphorientationhorizontal: "glyphOrientationHorizontal",
			"glyph-orientation-horizontal": "glyphOrientationHorizontal",
			glyphorientationvertical: "glyphOrientationVertical",
			"glyph-orientation-vertical": "glyphOrientationVertical",
			glyphref: "glyphRef",
			gradienttransform: "gradientTransform",
			gradientunits: "gradientUnits",
			hanging: "hanging",
			horizadvx: "horizAdvX",
			"horiz-adv-x": "horizAdvX",
			horizoriginx: "horizOriginX",
			"horiz-origin-x": "horizOriginX",
			ideographic: "ideographic",
			imagerendering: "imageRendering",
			"image-rendering": "imageRendering",
			in2: "in2",
			in: "in",
			inlist: "inlist",
			intercept: "intercept",
			k1: "k1",
			k2: "k2",
			k3: "k3",
			k4: "k4",
			k: "k",
			kernelmatrix: "kernelMatrix",
			kernelunitlength: "kernelUnitLength",
			kerning: "kerning",
			keypoints: "keyPoints",
			keysplines: "keySplines",
			keytimes: "keyTimes",
			lengthadjust: "lengthAdjust",
			letterspacing: "letterSpacing",
			"letter-spacing": "letterSpacing",
			lightingcolor: "lightingColor",
			"lighting-color": "lightingColor",
			limitingconeangle: "limitingConeAngle",
			local: "local",
			markerend: "markerEnd",
			"marker-end": "markerEnd",
			markerheight: "markerHeight",
			markermid: "markerMid",
			"marker-mid": "markerMid",
			markerstart: "markerStart",
			"marker-start": "markerStart",
			markerunits: "markerUnits",
			markerwidth: "markerWidth",
			mask: "mask",
			maskcontentunits: "maskContentUnits",
			maskunits: "maskUnits",
			mathematical: "mathematical",
			mode: "mode",
			numoctaves: "numOctaves",
			offset: "offset",
			opacity: "opacity",
			operator: "operator",
			order: "order",
			orient: "orient",
			orientation: "orientation",
			origin: "origin",
			overflow: "overflow",
			overlineposition: "overlinePosition",
			"overline-position": "overlinePosition",
			overlinethickness: "overlineThickness",
			"overline-thickness": "overlineThickness",
			paintorder: "paintOrder",
			"paint-order": "paintOrder",
			panose1: "panose1",
			"panose-1": "panose1",
			pathlength: "pathLength",
			patterncontentunits: "patternContentUnits",
			patterntransform: "patternTransform",
			patternunits: "patternUnits",
			pointerevents: "pointerEvents",
			"pointer-events": "pointerEvents",
			points: "points",
			pointsatx: "pointsAtX",
			pointsaty: "pointsAtY",
			pointsatz: "pointsAtZ",
			popover: "popover",
			popovertarget: "popoverTarget",
			popovertargetaction: "popoverTargetAction",
			prefix: "prefix",
			preservealpha: "preserveAlpha",
			preserveaspectratio: "preserveAspectRatio",
			primitiveunits: "primitiveUnits",
			property: "property",
			r: "r",
			radius: "radius",
			refx: "refX",
			refy: "refY",
			renderingintent: "renderingIntent",
			"rendering-intent": "renderingIntent",
			repeatcount: "repeatCount",
			repeatdur: "repeatDur",
			requiredextensions: "requiredExtensions",
			requiredfeatures: "requiredFeatures",
			resource: "resource",
			restart: "restart",
			result: "result",
			results: "results",
			rotate: "rotate",
			rx: "rx",
			ry: "ry",
			scale: "scale",
			security: "security",
			seed: "seed",
			shaperendering: "shapeRendering",
			"shape-rendering": "shapeRendering",
			slope: "slope",
			spacing: "spacing",
			specularconstant: "specularConstant",
			specularexponent: "specularExponent",
			speed: "speed",
			spreadmethod: "spreadMethod",
			startoffset: "startOffset",
			stddeviation: "stdDeviation",
			stemh: "stemh",
			stemv: "stemv",
			stitchtiles: "stitchTiles",
			stopcolor: "stopColor",
			"stop-color": "stopColor",
			stopopacity: "stopOpacity",
			"stop-opacity": "stopOpacity",
			strikethroughposition: "strikethroughPosition",
			"strikethrough-position": "strikethroughPosition",
			strikethroughthickness: "strikethroughThickness",
			"strikethrough-thickness": "strikethroughThickness",
			string: "string",
			stroke: "stroke",
			strokedasharray: "strokeDasharray",
			"stroke-dasharray": "strokeDasharray",
			strokedashoffset: "strokeDashoffset",
			"stroke-dashoffset": "strokeDashoffset",
			strokelinecap: "strokeLinecap",
			"stroke-linecap": "strokeLinecap",
			strokelinejoin: "strokeLinejoin",
			"stroke-linejoin": "strokeLinejoin",
			strokemiterlimit: "strokeMiterlimit",
			"stroke-miterlimit": "strokeMiterlimit",
			strokewidth: "strokeWidth",
			"stroke-width": "strokeWidth",
			strokeopacity: "strokeOpacity",
			"stroke-opacity": "strokeOpacity",
			suppresscontenteditablewarning: "suppressContentEditableWarning",
			suppresshydrationwarning: "suppressHydrationWarning",
			surfacescale: "surfaceScale",
			systemlanguage: "systemLanguage",
			tablevalues: "tableValues",
			targetx: "targetX",
			targety: "targetY",
			textanchor: "textAnchor",
			"text-anchor": "textAnchor",
			textdecoration: "textDecoration",
			"text-decoration": "textDecoration",
			textlength: "textLength",
			textrendering: "textRendering",
			"text-rendering": "textRendering",
			to: "to",
			transform: "transform",
			transformorigin: "transformOrigin",
			"transform-origin": "transformOrigin",
			typeof: "typeof",
			u1: "u1",
			u2: "u2",
			underlineposition: "underlinePosition",
			"underline-position": "underlinePosition",
			underlinethickness: "underlineThickness",
			"underline-thickness": "underlineThickness",
			unicode: "unicode",
			unicodebidi: "unicodeBidi",
			"unicode-bidi": "unicodeBidi",
			unicoderange: "unicodeRange",
			"unicode-range": "unicodeRange",
			unitsperem: "unitsPerEm",
			"units-per-em": "unitsPerEm",
			unselectable: "unselectable",
			valphabetic: "vAlphabetic",
			"v-alphabetic": "vAlphabetic",
			values: "values",
			vectoreffect: "vectorEffect",
			"vector-effect": "vectorEffect",
			version: "version",
			vertadvy: "vertAdvY",
			"vert-adv-y": "vertAdvY",
			vertoriginx: "vertOriginX",
			"vert-origin-x": "vertOriginX",
			vertoriginy: "vertOriginY",
			"vert-origin-y": "vertOriginY",
			vhanging: "vHanging",
			"v-hanging": "vHanging",
			videographic: "vIdeographic",
			"v-ideographic": "vIdeographic",
			viewbox: "viewBox",
			viewtarget: "viewTarget",
			visibility: "visibility",
			vmathematical: "vMathematical",
			"v-mathematical": "vMathematical",
			vocab: "vocab",
			widths: "widths",
			wordspacing: "wordSpacing",
			"word-spacing": "wordSpacing",
			writingmode: "writingMode",
			"writing-mode": "writingMode",
			x1: "x1",
			x2: "x2",
			x: "x",
			xchannelselector: "xChannelSelector",
			xheight: "xHeight",
			"x-height": "xHeight",
			xlinkactuate: "xlinkActuate",
			"xlink:actuate": "xlinkActuate",
			xlinkarcrole: "xlinkArcrole",
			"xlink:arcrole": "xlinkArcrole",
			xlinkhref: "xlinkHref",
			"xlink:href": "xlinkHref",
			xlinkrole: "xlinkRole",
			"xlink:role": "xlinkRole",
			xlinkshow: "xlinkShow",
			"xlink:show": "xlinkShow",
			xlinktitle: "xlinkTitle",
			"xlink:title": "xlinkTitle",
			xlinktype: "xlinkType",
			"xlink:type": "xlinkType",
			xmlbase: "xmlBase",
			"xml:base": "xmlBase",
			xmllang: "xmlLang",
			"xml:lang": "xmlLang",
			xmlns: "xmlns",
			"xml:space": "xmlSpace",
			xmlnsxlink: "xmlnsXlink",
			"xmlns:xlink": "xmlnsXlink",
			xmlspace: "xmlSpace",
			y1: "y1",
			y2: "y2",
			y: "y",
			ychannelselector: "yChannelSelector",
			z: "z",
			zoomandpan: "zoomAndPan"
		}, Fm = {
			"aria-current": 0,
			"aria-description": 0,
			"aria-details": 0,
			"aria-disabled": 0,
			"aria-hidden": 0,
			"aria-invalid": 0,
			"aria-keyshortcuts": 0,
			"aria-label": 0,
			"aria-roledescription": 0,
			"aria-autocomplete": 0,
			"aria-checked": 0,
			"aria-expanded": 0,
			"aria-haspopup": 0,
			"aria-level": 0,
			"aria-modal": 0,
			"aria-multiline": 0,
			"aria-multiselectable": 0,
			"aria-orientation": 0,
			"aria-placeholder": 0,
			"aria-pressed": 0,
			"aria-readonly": 0,
			"aria-required": 0,
			"aria-selected": 0,
			"aria-sort": 0,
			"aria-valuemax": 0,
			"aria-valuemin": 0,
			"aria-valuenow": 0,
			"aria-valuetext": 0,
			"aria-atomic": 0,
			"aria-busy": 0,
			"aria-live": 0,
			"aria-relevant": 0,
			"aria-dropeffect": 0,
			"aria-grabbed": 0,
			"aria-activedescendant": 0,
			"aria-colcount": 0,
			"aria-colindex": 0,
			"aria-colspan": 0,
			"aria-controls": 0,
			"aria-describedby": 0,
			"aria-errormessage": 0,
			"aria-flowto": 0,
			"aria-labelledby": 0,
			"aria-owns": 0,
			"aria-posinset": 0,
			"aria-rowcount": 0,
			"aria-rowindex": 0,
			"aria-rowspan": 0,
			"aria-setsize": 0,
			"aria-braillelabel": 0,
			"aria-brailleroledescription": 0,
			"aria-colindextext": 0,
			"aria-rowindextext": 0
		}, Im = {}, Lm = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Rm = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), zm = !1, Bm = {}, Vm = /^on./, Hm = /^on[^A-Z]/, Um = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Wm = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Gm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i, Km = null, qm = null, Jm = null, Ym = !1, Xm = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), Zm = !1;
		if (Xm) try {
			var Qm = {};
			Object.defineProperty(Qm, "passive", { get: function() {
				Zm = !0;
			} }), window.addEventListener("test", Qm, Qm), window.removeEventListener("test", Qm, Qm);
		} catch {
			Zm = !1;
		}
		var $m = null, eh = null, th = null, nh = {
			eventPhase: 0,
			bubbles: 0,
			cancelable: 0,
			timeStamp: function(e) {
				return e.timeStamp || Date.now();
			},
			defaultPrevented: 0,
			isTrusted: 0
		}, rh = ln(nh), ih = W({}, nh, {
			view: 0,
			detail: 0
		}), ah = ln(ih), oh, sh, ch, lh = W({}, ih, {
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
			getModifierState: dn,
			button: 0,
			buttons: 0,
			relatedTarget: function(e) {
				return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
			},
			movementX: function(e) {
				return "movementX" in e ? e.movementX : (e !== ch && (ch && e.type === "mousemove" ? (oh = e.screenX - ch.screenX, sh = e.screenY - ch.screenY) : sh = oh = 0, ch = e), oh);
			},
			movementY: function(e) {
				return "movementY" in e ? e.movementY : sh;
			}
		}), uh = ln(lh), dh = ln(W({}, lh, { dataTransfer: 0 })), fh = ln(W({}, ih, { relatedTarget: 0 })), ph = ln(W({}, nh, {
			animationName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), mh = ln(W({}, nh, { clipboardData: function(e) {
			return "clipboardData" in e ? e.clipboardData : window.clipboardData;
		} })), hh = ln(W({}, nh, { data: 0 })), gh = hh, _h = {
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
		}, vh = {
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
		}, yh = {
			Alt: "altKey",
			Control: "ctrlKey",
			Meta: "metaKey",
			Shift: "shiftKey"
		}, bh = ln(W({}, ih, {
			key: function(e) {
				if (e.key) {
					var t = _h[e.key] || e.key;
					if (t !== "Unidentified") return t;
				}
				return e.type === "keypress" ? (e = on(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? vh[e.keyCode] || "Unidentified" : "";
			},
			code: 0,
			location: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			repeat: 0,
			locale: 0,
			getModifierState: dn,
			charCode: function(e) {
				return e.type === "keypress" ? on(e) : 0;
			},
			keyCode: function(e) {
				return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			},
			which: function(e) {
				return e.type === "keypress" ? on(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			}
		})), xh = ln(W({}, lh, {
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
		})), Sh = ln(W({}, ih, {
			touches: 0,
			targetTouches: 0,
			changedTouches: 0,
			altKey: 0,
			metaKey: 0,
			ctrlKey: 0,
			shiftKey: 0,
			getModifierState: dn
		})), Ch = ln(W({}, nh, {
			propertyName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), wh = ln(W({}, lh, {
			deltaX: function(e) {
				return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
			},
			deltaY: function(e) {
				return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
			},
			deltaZ: 0,
			deltaMode: 0
		})), Th = ln(W({}, nh, {
			newState: 0,
			oldState: 0
		})), Eh = [
			9,
			13,
			27,
			32
		], Dh = 229, Oh = Xm && "CompositionEvent" in window, kh = null;
		Xm && "documentMode" in document && (kh = document.documentMode);
		var Ah = Xm && "TextEvent" in window && !kh, jh = Xm && (!Oh || kh && 8 < kh && 11 >= kh), Mh = 32, Nh = String.fromCharCode(Mh), Ph = !1, Fh = !1, Ih = {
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
		}, Lh = null, Rh = null, zh = !1;
		Xm && (zh = _n("input") && (!document.documentMode || 9 < document.documentMode));
		var Bh = typeof Object.is == "function" ? Object.is : On, Vh = Xm && "documentMode" in document && 11 >= document.documentMode, Hh = null, Uh = null, Wh = null, Gh = !1, Kh = {
			animationend: In("Animation", "AnimationEnd"),
			animationiteration: In("Animation", "AnimationIteration"),
			animationstart: In("Animation", "AnimationStart"),
			transitionrun: In("Transition", "TransitionRun"),
			transitionstart: In("Transition", "TransitionStart"),
			transitioncancel: In("Transition", "TransitionCancel"),
			transitionend: In("Transition", "TransitionEnd")
		}, qh = {}, Jh = {};
		Xm && (Jh = document.createElement("div").style, "AnimationEvent" in window || (delete Kh.animationend.animation, delete Kh.animationiteration.animation, delete Kh.animationstart.animation), "TransitionEvent" in window || delete Kh.transitionend.transition);
		var Yh = Ln("animationend"), Xh = Ln("animationiteration"), Zh = Ln("animationstart"), Qh = Ln("transitionrun"), $h = Ln("transitionstart"), eg = Ln("transitioncancel"), tg = Ln("transitionend"), ng = /* @__PURE__ */ new Map(), rg = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
		rg.push("scrollEnd");
		var ig = 0;
		if (typeof performance == "object" && typeof performance.now == "function") var ag = performance, og = function() {
			return ag.now();
		};
		else {
			var sg = Date;
			og = function() {
				return sg.now();
			};
		}
		var cg = typeof reportError == "function" ? reportError : function(e) {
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
		}, lg = "This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.", ug = 0, dg = 1, fg = 2, pg = 3, mg = "–\xA0", hg = "+\xA0", gg = " \xA0", _g = typeof console < "u" && typeof console.timeStamp == "function" && typeof performance < "u" && typeof performance.measure == "function", vg = "Components ⚛", yg = "Scheduler ⚛", bg = "Blocking", xg = !1, Sg = {
			color: "primary",
			properties: null,
			tooltipText: "",
			track: vg
		}, Cg = {
			start: -0,
			end: -0,
			detail: { devtools: Sg }
		}, wg = ["Changed Props", ""], Tg = "This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.", Eg = ["Changed Props", Tg], Dg = 1, Og = 2, kg = [], Ag = 0, jg = 0, Mg = {};
		Object.freeze(Mg);
		var Ng = null, Pg = null, K = 0, Fg = 1, q = 2, Ig = 8, Lg = 16, Rg = 32, zg = !1;
		try {
			var Bg = Object.preventExtensions({});
			new Map([[Bg, null]]), new Set([Bg]);
		} catch {
			zg = !0;
		}
		var Vg = /* @__PURE__ */ new WeakMap(), Hg = [], Ug = 0, Wg = null, Gg = 0, Kg = [], qg = 0, Jg = null, Yg = 1, Xg = "", Zg = null, Qg = null, $g = !1, e_ = !1, t_ = null, n_ = null, r_ = !1, i_ = Error("Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), a_ = re(null), o_ = re(null), s_ = {}, c_ = null, l_ = null, u_ = !1, d_ = typeof AbortController < "u" ? AbortController : function() {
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
		}, f_ = Cf.unstable_scheduleCallback, p_ = Cf.unstable_NormalPriority, m_ = {
			$$typeof: Nf,
			Consumer: null,
			Provider: null,
			_currentValue: null,
			_currentValue2: null,
			_threadCount: 0,
			_currentRenderer: null,
			_currentRenderer2: null
		}, h_ = Cf.unstable_now, g_ = console.createTask ? console.createTask : function() {
			return null;
		}, __ = 1, v_ = 2, y_ = -0, b_ = -0, x_ = -0, S_ = null, C_ = -1.1, w_ = -0, T_ = -0, J = -1.1, Y = -1.1, E_ = null, D_ = !1, O_ = -0, k_ = -1.1, A_ = null, j_ = 0, M_ = null, N_ = null, P_ = -1.1, F_ = null, I_ = -1.1, L_ = -1.1, R_ = -0, z_ = -1.1, B_ = -1.1, V_ = 0, H_ = null, U_ = null, W_ = null, G_ = -1.1, K_ = null, q_ = -1.1, J_ = -1.1, Y_ = -0, X_ = -0, Z_ = 0, Q_ = null, $_ = 0, ev = -1.1, tv = !1, nv = !1, rv = null, iv = 0, av = 0, ov = null, sv = G.S;
		G.S = function(e, t) {
			if (vx = vp(), typeof t == "object" && t && typeof t.then == "function") {
				if (0 > z_ && 0 > B_) {
					z_ = h_();
					var n = Hu(), r = Vu();
					(n !== q_ || r !== K_) && (q_ = -1.1), G_ = n, K_ = r;
				}
				Si(e, t);
			}
			sv !== null && sv(e, t);
		};
		var cv = re(null), lv = {
			recordUnsafeLifecycleWarnings: function() {},
			flushPendingUnsafeLifecycleWarnings: function() {},
			recordLegacyContextWarning: function() {},
			flushLegacyContextWarning: function() {},
			discardPendingWarnings: function() {}
		}, uv = [], dv = [], fv = [], pv = [], mv = [], hv = [], gv = /* @__PURE__ */ new Set();
		lv.recordUnsafeLifecycleWarnings = function(e, t) {
			gv.has(e.type) || (typeof t.componentWillMount == "function" && !0 !== t.componentWillMount.__suppressDeprecationWarning && uv.push(e), e.mode & Ig && typeof t.UNSAFE_componentWillMount == "function" && dv.push(e), typeof t.componentWillReceiveProps == "function" && !0 !== t.componentWillReceiveProps.__suppressDeprecationWarning && fv.push(e), e.mode & Ig && typeof t.UNSAFE_componentWillReceiveProps == "function" && pv.push(e), typeof t.componentWillUpdate == "function" && !0 !== t.componentWillUpdate.__suppressDeprecationWarning && mv.push(e), e.mode & Ig && typeof t.UNSAFE_componentWillUpdate == "function" && hv.push(e));
		}, lv.flushPendingUnsafeLifecycleWarnings = function() {
			var e = /* @__PURE__ */ new Set();
			0 < uv.length && (uv.forEach(function(t) {
				e.add(D(t) || "Component"), gv.add(t.type);
			}), uv = []);
			var t = /* @__PURE__ */ new Set();
			0 < dv.length && (dv.forEach(function(e) {
				t.add(D(e) || "Component"), gv.add(e.type);
			}), dv = []);
			var n = /* @__PURE__ */ new Set();
			0 < fv.length && (fv.forEach(function(e) {
				n.add(D(e) || "Component"), gv.add(e.type);
			}), fv = []);
			var r = /* @__PURE__ */ new Set();
			0 < pv.length && (pv.forEach(function(e) {
				r.add(D(e) || "Component"), gv.add(e.type);
			}), pv = []);
			var i = /* @__PURE__ */ new Set();
			0 < mv.length && (mv.forEach(function(e) {
				i.add(D(e) || "Component"), gv.add(e.type);
			}), mv = []);
			var a = /* @__PURE__ */ new Set();
			if (0 < hv.length && (hv.forEach(function(e) {
				a.add(D(e) || "Component"), gv.add(e.type);
			}), hv = []), 0 < t.size) {
				var o = h(t);
				console.error("Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n\nPlease update the following components: %s", o);
			}
			0 < r.size && (o = h(r), console.error("Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n\nPlease update the following components: %s", o)), 0 < a.size && (o = h(a), console.error("Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n\nPlease update the following components: %s", o)), 0 < e.size && (o = h(e), console.warn("componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < n.size && (o = h(n), console.warn("componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < i.size && (o = h(i), console.warn("componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o));
		};
		var _v = /* @__PURE__ */ new Map(), vv = /* @__PURE__ */ new Set();
		lv.recordLegacyContextWarning = function(e, t) {
			for (var n = null, r = e; r !== null;) r.mode & Ig && (n = r), r = r.return;
			n === null ? console.error("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.") : !vv.has(e.type) && (r = _v.get(n), e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (r === void 0 && (r = [], _v.set(n, r)), r.push(e));
		}, lv.flushLegacyContextWarning = function() {
			_v.forEach(function(e) {
				if (e.length !== 0) {
					var t = e[0], n = /* @__PURE__ */ new Set();
					e.forEach(function(e) {
						n.add(D(e) || "Component"), vv.add(e.type);
					});
					var r = h(n);
					M(t, function() {
						console.error("Legacy context API has been detected within a strict-mode tree.\n\nThe old API will be supported in all 16.x releases, but applications using it should migrate to the new version.\n\nPlease update the following components: %s\n\nLearn more about this warning here: https://react.dev/link/legacy-context", r);
					});
				}
			});
		}, lv.discardPendingWarnings = function() {
			uv = [], dv = [], fv = [], pv = [], mv = [], hv = [], _v = /* @__PURE__ */ new Map();
		};
		var yv = { react_stack_bottom_frame: function(e, t, n) {
			var r = fp;
			fp = !0;
			try {
				return e(t, n);
			} finally {
				fp = r;
			}
		} }, bv = yv.react_stack_bottom_frame.bind(yv), xv = { react_stack_bottom_frame: function(e) {
			var t = fp;
			fp = !0;
			try {
				return e.render();
			} finally {
				fp = t;
			}
		} }, Sv = xv.react_stack_bottom_frame.bind(xv), Cv = { react_stack_bottom_frame: function(e, t) {
			try {
				t.componentDidMount();
			} catch (t) {
				Ml(e, e.return, t);
			}
		} }, wv = Cv.react_stack_bottom_frame.bind(Cv), Tv = { react_stack_bottom_frame: function(e, t, n, r, i) {
			try {
				t.componentDidUpdate(n, r, i);
			} catch (t) {
				Ml(e, e.return, t);
			}
		} }, Ev = Tv.react_stack_bottom_frame.bind(Tv), Dv = { react_stack_bottom_frame: function(e, t) {
			var n = t.stack;
			e.componentDidCatch(t.value, { componentStack: n === null ? "" : n });
		} }, Ov = Dv.react_stack_bottom_frame.bind(Dv), kv = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n.componentWillUnmount();
			} catch (n) {
				Ml(e, t, n);
			}
		} }, Av = kv.react_stack_bottom_frame.bind(kv), jv = { react_stack_bottom_frame: function(e) {
			var t = e.create;
			return e = e.inst, t = t(), e.destroy = t;
		} }, Mv = jv.react_stack_bottom_frame.bind(jv), Nv = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n();
			} catch (n) {
				Ml(e, t, n);
			}
		} }, Pv = Nv.react_stack_bottom_frame.bind(Nv), Fv = { react_stack_bottom_frame: function(e) {
			var t = e._init;
			return t(e._payload);
		} }, Iv = Fv.react_stack_bottom_frame.bind(Fv), Lv = Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."), Rv = Error("Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), zv = Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."), Bv = { then: function() {
			console.error("Internal React error: A listener was unexpectedly attached to a \"noop\" thenable. This is a bug in React. Please file an issue.");
		} }, Vv = null, Hv = !1, Uv = null, Wv = 0, X = null, Gv, Kv = Gv = !1, qv = {}, Jv = {}, Yv = {};
		m = function(e, t, n) {
			if (typeof n == "object" && n && n._store && (!n._store.validated && n.key == null || n._store.validated === 2)) {
				if (typeof n._store != "object") throw Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
				n._store.validated = 1;
				var r = D(e), i = r || "null";
				if (!qv[i]) {
					qv[i] = !0, n = n._owner, e = e._debugOwner;
					var a = "";
					e && typeof e.tag == "number" && (i = D(e)) && (a = "\n\nCheck the render method of `" + i + "`."), a || r && (a = "\n\nCheck the top-level render call using <" + r + ">.");
					var o = "";
					n != null && e !== n && (r = null, typeof n.tag == "number" ? r = D(n) : typeof n.name == "string" && (r = n.name), r && (o = " It was passed a child from " + r + ".")), M(t, function() {
						console.error("Each child in a list should have a unique \"key\" prop.%s%s See https://react.dev/link/warning-keys for more information.", a, o);
					});
				}
			}
		};
		var Xv = Gi(!0), Zv = Gi(!1), Qv = 0, $v = 1, ey = 2, ty = 3, ny = !1, ry = !1, iy = null, ay = !1, oy = re(null), sy = re(0), cy = re(null), ly = null, uy = 1, dy = 2, fy = re(0), py = 0, my = 1, hy = 2, gy = 4, _y = 8, vy, yy = /* @__PURE__ */ new Set(), by = /* @__PURE__ */ new Set(), xy = /* @__PURE__ */ new Set(), Sy = /* @__PURE__ */ new Set(), Cy = 0, Z = null, wy = null, Ty = null, Ey = !1, Dy = !1, Oy = !1, ky = 0, Ay = 0, jy = null, My = 0, Ny = 25, Q = null, Py = null, Fy = -1, Iy = !1, Ly = {
			readContext: Zr,
			use: Oa,
			useCallback: ha,
			useContext: ha,
			useEffect: ha,
			useImperativeHandle: ha,
			useLayoutEffect: ha,
			useInsertionEffect: ha,
			useMemo: ha,
			useReducer: ha,
			useRef: ha,
			useState: ha,
			useDebugValue: ha,
			useDeferredValue: ha,
			useTransition: ha,
			useSyncExternalStore: ha,
			useId: ha,
			useHostTransitionStatus: ha,
			useFormState: ha,
			useActionState: ha,
			useOptimistic: ha,
			useMemoCache: ha,
			useCacheRefresh: ha
		};
		Ly.useEffectEvent = ha;
		var Ry = null, zy = null, By = null, Vy = null, Hy = null, Uy = null, Wy = null;
		Ry = {
			readContext: function(e) {
				return Zr(e);
			},
			use: Oa,
			useCallback: function(e, t) {
				return Q = "useCallback", R(), pa(t), vo(e, t);
			},
			useContext: function(e) {
				return Q = "useContext", R(), Zr(e);
			},
			useEffect: function(e, t) {
				return Q = "useEffect", R(), pa(t), uo(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Q = "useImperativeHandle", R(), pa(n), go(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				Q = "useInsertionEffect", R(), pa(t), co(4, hy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Q = "useLayoutEffect", R(), pa(t), mo(e, t);
			},
			useMemo: function(e, t) {
				Q = "useMemo", R(), pa(t);
				var n = G.H;
				G.H = Hy;
				try {
					return bo(e, t);
				} finally {
					G.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Q = "useReducer", R();
				var r = G.H;
				G.H = Hy;
				try {
					return ja(e, t, n);
				} finally {
					G.H = r;
				}
			},
			useRef: function(e) {
				return Q = "useRef", R(), so(e);
			},
			useState: function(e) {
				Q = "useState", R();
				var t = G.H;
				G.H = Hy;
				try {
					return Ua(e);
				} finally {
					G.H = t;
				}
			},
			useDebugValue: function() {
				Q = "useDebugValue", R();
			},
			useDeferredValue: function(e, t) {
				return Q = "useDeferredValue", R(), So(e, t);
			},
			useTransition: function() {
				return Q = "useTransition", R(), Mo();
			},
			useSyncExternalStore: function(e, t, n) {
				return Q = "useSyncExternalStore", R(), Fa(e, t, n);
			},
			useId: function() {
				return Q = "useId", R(), Io();
			},
			useFormState: function(e, t) {
				return Q = "useFormState", R(), ma(), to(e, t);
			},
			useActionState: function(e, t) {
				return Q = "useActionState", R(), to(e, t);
			},
			useOptimistic: function(e) {
				return Q = "useOptimistic", R(), Wa(e);
			},
			useHostTransitionStatus: Fo,
			useMemoCache: ka,
			useCacheRefresh: function() {
				return Q = "useCacheRefresh", R(), Lo();
			},
			useEffectEvent: function(e) {
				return Q = "useEffectEvent", R(), po(e);
			}
		}, zy = {
			readContext: function(e) {
				return Zr(e);
			},
			use: Oa,
			useCallback: function(e, t) {
				return Q = "useCallback", z(), vo(e, t);
			},
			useContext: function(e) {
				return Q = "useContext", z(), Zr(e);
			},
			useEffect: function(e, t) {
				return Q = "useEffect", z(), uo(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Q = "useImperativeHandle", z(), go(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				Q = "useInsertionEffect", z(), co(4, hy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Q = "useLayoutEffect", z(), mo(e, t);
			},
			useMemo: function(e, t) {
				Q = "useMemo", z();
				var n = G.H;
				G.H = Hy;
				try {
					return bo(e, t);
				} finally {
					G.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Q = "useReducer", z();
				var r = G.H;
				G.H = Hy;
				try {
					return ja(e, t, n);
				} finally {
					G.H = r;
				}
			},
			useRef: function(e) {
				return Q = "useRef", z(), so(e);
			},
			useState: function(e) {
				Q = "useState", z();
				var t = G.H;
				G.H = Hy;
				try {
					return Ua(e);
				} finally {
					G.H = t;
				}
			},
			useDebugValue: function() {
				Q = "useDebugValue", z();
			},
			useDeferredValue: function(e, t) {
				return Q = "useDeferredValue", z(), So(e, t);
			},
			useTransition: function() {
				return Q = "useTransition", z(), Mo();
			},
			useSyncExternalStore: function(e, t, n) {
				return Q = "useSyncExternalStore", z(), Fa(e, t, n);
			},
			useId: function() {
				return Q = "useId", z(), Io();
			},
			useActionState: function(e, t) {
				return Q = "useActionState", z(), to(e, t);
			},
			useFormState: function(e, t) {
				return Q = "useFormState", z(), ma(), to(e, t);
			},
			useOptimistic: function(e) {
				return Q = "useOptimistic", z(), Wa(e);
			},
			useHostTransitionStatus: Fo,
			useMemoCache: ka,
			useCacheRefresh: function() {
				return Q = "useCacheRefresh", z(), Lo();
			},
			useEffectEvent: function(e) {
				return Q = "useEffectEvent", z(), po(e);
			}
		}, By = {
			readContext: function(e) {
				return Zr(e);
			},
			use: Oa,
			useCallback: function(e, t) {
				return Q = "useCallback", z(), yo(e, t);
			},
			useContext: function(e) {
				return Q = "useContext", z(), Zr(e);
			},
			useEffect: function(e, t) {
				Q = "useEffect", z(), lo(2048, _y, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Q = "useImperativeHandle", z(), _o(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return Q = "useInsertionEffect", z(), lo(4, hy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Q = "useLayoutEffect", z(), lo(4, gy, e, t);
			},
			useMemo: function(e, t) {
				Q = "useMemo", z();
				var n = G.H;
				G.H = Uy;
				try {
					return xo(e, t);
				} finally {
					G.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Q = "useReducer", z();
				var r = G.H;
				G.H = Uy;
				try {
					return Ma(e, t, n);
				} finally {
					G.H = r;
				}
			},
			useRef: function() {
				return Q = "useRef", z(), Ta().memoizedState;
			},
			useState: function() {
				Q = "useState", z();
				var e = G.H;
				G.H = Uy;
				try {
					return Ma(Aa);
				} finally {
					G.H = e;
				}
			},
			useDebugValue: function() {
				Q = "useDebugValue", z();
			},
			useDeferredValue: function(e, t) {
				return Q = "useDeferredValue", z(), Co(e, t);
			},
			useTransition: function() {
				return Q = "useTransition", z(), No();
			},
			useSyncExternalStore: function(e, t, n) {
				return Q = "useSyncExternalStore", z(), Ia(e, t, n);
			},
			useId: function() {
				return Q = "useId", z(), Ta().memoizedState;
			},
			useFormState: function(e) {
				return Q = "useFormState", z(), ma(), no(e);
			},
			useActionState: function(e) {
				return Q = "useActionState", z(), no(e);
			},
			useOptimistic: function(e, t) {
				return Q = "useOptimistic", z(), Ga(e, t);
			},
			useHostTransitionStatus: Fo,
			useMemoCache: ka,
			useCacheRefresh: function() {
				return Q = "useCacheRefresh", z(), Ta().memoizedState;
			},
			useEffectEvent: function(e) {
				return Q = "useEffectEvent", z(), B(e);
			}
		}, Vy = {
			readContext: function(e) {
				return Zr(e);
			},
			use: Oa,
			useCallback: function(e, t) {
				return Q = "useCallback", z(), yo(e, t);
			},
			useContext: function(e) {
				return Q = "useContext", z(), Zr(e);
			},
			useEffect: function(e, t) {
				Q = "useEffect", z(), lo(2048, _y, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Q = "useImperativeHandle", z(), _o(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return Q = "useInsertionEffect", z(), lo(4, hy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Q = "useLayoutEffect", z(), lo(4, gy, e, t);
			},
			useMemo: function(e, t) {
				Q = "useMemo", z();
				var n = G.H;
				G.H = Wy;
				try {
					return xo(e, t);
				} finally {
					G.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Q = "useReducer", z();
				var r = G.H;
				G.H = Wy;
				try {
					return Pa(e, t, n);
				} finally {
					G.H = r;
				}
			},
			useRef: function() {
				return Q = "useRef", z(), Ta().memoizedState;
			},
			useState: function() {
				Q = "useState", z();
				var e = G.H;
				G.H = Wy;
				try {
					return Pa(Aa);
				} finally {
					G.H = e;
				}
			},
			useDebugValue: function() {
				Q = "useDebugValue", z();
			},
			useDeferredValue: function(e, t) {
				return Q = "useDeferredValue", z(), wo(e, t);
			},
			useTransition: function() {
				return Q = "useTransition", z(), Po();
			},
			useSyncExternalStore: function(e, t, n) {
				return Q = "useSyncExternalStore", z(), Ia(e, t, n);
			},
			useId: function() {
				return Q = "useId", z(), Ta().memoizedState;
			},
			useFormState: function(e) {
				return Q = "useFormState", z(), ma(), ao(e);
			},
			useActionState: function(e) {
				return Q = "useActionState", z(), ao(e);
			},
			useOptimistic: function(e, t) {
				return Q = "useOptimistic", z(), qa(e, t);
			},
			useHostTransitionStatus: Fo,
			useMemoCache: ka,
			useCacheRefresh: function() {
				return Q = "useCacheRefresh", z(), Ta().memoizedState;
			},
			useEffectEvent: function(e) {
				return Q = "useEffectEvent", z(), B(e);
			}
		}, Hy = {
			readContext: function(e) {
				return f(), Zr(e);
			},
			use: function(e) {
				return d(), Oa(e);
			},
			useCallback: function(e, t) {
				return Q = "useCallback", d(), R(), vo(e, t);
			},
			useContext: function(e) {
				return Q = "useContext", d(), R(), Zr(e);
			},
			useEffect: function(e, t) {
				return Q = "useEffect", d(), R(), uo(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Q = "useImperativeHandle", d(), R(), go(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				Q = "useInsertionEffect", d(), R(), co(4, hy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Q = "useLayoutEffect", d(), R(), mo(e, t);
			},
			useMemo: function(e, t) {
				Q = "useMemo", d(), R();
				var n = G.H;
				G.H = Hy;
				try {
					return bo(e, t);
				} finally {
					G.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Q = "useReducer", d(), R();
				var r = G.H;
				G.H = Hy;
				try {
					return ja(e, t, n);
				} finally {
					G.H = r;
				}
			},
			useRef: function(e) {
				return Q = "useRef", d(), R(), so(e);
			},
			useState: function(e) {
				Q = "useState", d(), R();
				var t = G.H;
				G.H = Hy;
				try {
					return Ua(e);
				} finally {
					G.H = t;
				}
			},
			useDebugValue: function() {
				Q = "useDebugValue", d(), R();
			},
			useDeferredValue: function(e, t) {
				return Q = "useDeferredValue", d(), R(), So(e, t);
			},
			useTransition: function() {
				return Q = "useTransition", d(), R(), Mo();
			},
			useSyncExternalStore: function(e, t, n) {
				return Q = "useSyncExternalStore", d(), R(), Fa(e, t, n);
			},
			useId: function() {
				return Q = "useId", d(), R(), Io();
			},
			useFormState: function(e, t) {
				return Q = "useFormState", d(), R(), to(e, t);
			},
			useActionState: function(e, t) {
				return Q = "useActionState", d(), R(), to(e, t);
			},
			useOptimistic: function(e) {
				return Q = "useOptimistic", d(), R(), Wa(e);
			},
			useMemoCache: function(e) {
				return d(), ka(e);
			},
			useHostTransitionStatus: Fo,
			useCacheRefresh: function() {
				return Q = "useCacheRefresh", R(), Lo();
			},
			useEffectEvent: function(e) {
				return Q = "useEffectEvent", d(), R(), po(e);
			}
		}, Uy = {
			readContext: function(e) {
				return f(), Zr(e);
			},
			use: function(e) {
				return d(), Oa(e);
			},
			useCallback: function(e, t) {
				return Q = "useCallback", d(), z(), yo(e, t);
			},
			useContext: function(e) {
				return Q = "useContext", d(), z(), Zr(e);
			},
			useEffect: function(e, t) {
				Q = "useEffect", d(), z(), lo(2048, _y, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Q = "useImperativeHandle", d(), z(), _o(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return Q = "useInsertionEffect", d(), z(), lo(4, hy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Q = "useLayoutEffect", d(), z(), lo(4, gy, e, t);
			},
			useMemo: function(e, t) {
				Q = "useMemo", d(), z();
				var n = G.H;
				G.H = Uy;
				try {
					return xo(e, t);
				} finally {
					G.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Q = "useReducer", d(), z();
				var r = G.H;
				G.H = Uy;
				try {
					return Ma(e, t, n);
				} finally {
					G.H = r;
				}
			},
			useRef: function() {
				return Q = "useRef", d(), z(), Ta().memoizedState;
			},
			useState: function() {
				Q = "useState", d(), z();
				var e = G.H;
				G.H = Uy;
				try {
					return Ma(Aa);
				} finally {
					G.H = e;
				}
			},
			useDebugValue: function() {
				Q = "useDebugValue", d(), z();
			},
			useDeferredValue: function(e, t) {
				return Q = "useDeferredValue", d(), z(), Co(e, t);
			},
			useTransition: function() {
				return Q = "useTransition", d(), z(), No();
			},
			useSyncExternalStore: function(e, t, n) {
				return Q = "useSyncExternalStore", d(), z(), Ia(e, t, n);
			},
			useId: function() {
				return Q = "useId", d(), z(), Ta().memoizedState;
			},
			useFormState: function(e) {
				return Q = "useFormState", d(), z(), no(e);
			},
			useActionState: function(e) {
				return Q = "useActionState", d(), z(), no(e);
			},
			useOptimistic: function(e, t) {
				return Q = "useOptimistic", d(), z(), Ga(e, t);
			},
			useMemoCache: function(e) {
				return d(), ka(e);
			},
			useHostTransitionStatus: Fo,
			useCacheRefresh: function() {
				return Q = "useCacheRefresh", z(), Ta().memoizedState;
			},
			useEffectEvent: function(e) {
				return Q = "useEffectEvent", d(), z(), B(e);
			}
		}, Wy = {
			readContext: function(e) {
				return f(), Zr(e);
			},
			use: function(e) {
				return d(), Oa(e);
			},
			useCallback: function(e, t) {
				return Q = "useCallback", d(), z(), yo(e, t);
			},
			useContext: function(e) {
				return Q = "useContext", d(), z(), Zr(e);
			},
			useEffect: function(e, t) {
				Q = "useEffect", d(), z(), lo(2048, _y, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Q = "useImperativeHandle", d(), z(), _o(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return Q = "useInsertionEffect", d(), z(), lo(4, hy, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Q = "useLayoutEffect", d(), z(), lo(4, gy, e, t);
			},
			useMemo: function(e, t) {
				Q = "useMemo", d(), z();
				var n = G.H;
				G.H = Uy;
				try {
					return xo(e, t);
				} finally {
					G.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Q = "useReducer", d(), z();
				var r = G.H;
				G.H = Uy;
				try {
					return Pa(e, t, n);
				} finally {
					G.H = r;
				}
			},
			useRef: function() {
				return Q = "useRef", d(), z(), Ta().memoizedState;
			},
			useState: function() {
				Q = "useState", d(), z();
				var e = G.H;
				G.H = Uy;
				try {
					return Pa(Aa);
				} finally {
					G.H = e;
				}
			},
			useDebugValue: function() {
				Q = "useDebugValue", d(), z();
			},
			useDeferredValue: function(e, t) {
				return Q = "useDeferredValue", d(), z(), wo(e, t);
			},
			useTransition: function() {
				return Q = "useTransition", d(), z(), Po();
			},
			useSyncExternalStore: function(e, t, n) {
				return Q = "useSyncExternalStore", d(), z(), Ia(e, t, n);
			},
			useId: function() {
				return Q = "useId", d(), z(), Ta().memoizedState;
			},
			useFormState: function(e) {
				return Q = "useFormState", d(), z(), ao(e);
			},
			useActionState: function(e) {
				return Q = "useActionState", d(), z(), ao(e);
			},
			useOptimistic: function(e, t) {
				return Q = "useOptimistic", d(), z(), qa(e, t);
			},
			useMemoCache: function(e) {
				return d(), ka(e);
			},
			useHostTransitionStatus: Fo,
			useCacheRefresh: function() {
				return Q = "useCacheRefresh", z(), Ta().memoizedState;
			},
			useEffectEvent: function(e) {
				return Q = "useEffectEvent", d(), z(), B(e);
			}
		};
		var Gy = {}, Ky = /* @__PURE__ */ new Set(), qy = /* @__PURE__ */ new Set(), Jy = /* @__PURE__ */ new Set(), Yy = /* @__PURE__ */ new Set(), Xy = /* @__PURE__ */ new Set(), Zy = /* @__PURE__ */ new Set(), Qy = /* @__PURE__ */ new Set(), $y = /* @__PURE__ */ new Set(), eb = /* @__PURE__ */ new Set(), tb = /* @__PURE__ */ new Set();
		Object.freeze(Gy);
		var nb = {
			enqueueSetState: function(e, t, n) {
				e = e._reactInternals;
				var r = Xc(e), i = Yi(r);
				i.payload = t, n != null && (Ko(n), i.callback = n), t = Xi(e, i, r), t !== null && (ri(r, "this.setState()", e), Qc(t, e, r), Zi(t, e, r));
			},
			enqueueReplaceState: function(e, t, n) {
				e = e._reactInternals;
				var r = Xc(e), i = Yi(r);
				i.tag = $v, i.payload = t, n != null && (Ko(n), i.callback = n), t = Xi(e, i, r), t !== null && (ri(r, "this.replaceState()", e), Qc(t, e, r), Zi(t, e, r));
			},
			enqueueForceUpdate: function(e, t) {
				e = e._reactInternals;
				var n = Xc(e), r = Yi(n);
				r.tag = ey, t != null && (Ko(t), r.callback = t), t = Xi(e, r, n), t !== null && (ri(n, "this.forceUpdate()", e), Qc(t, e, n), Zi(t, e, n));
			}
		}, rb = null, ib = null, ab = Error("This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue."), ob = !1, sb = {}, cb = {}, lb = {}, ub = {}, db = !1, fb = {}, pb = {}, mb = {
			dehydrated: null,
			treeContext: null,
			retryLane: 0,
			hydrationErrors: null
		}, hb = !1, gb = null;
		gb = /* @__PURE__ */ new Set();
		var _b = !1, vb = !1, yb = !1, bb = typeof WeakSet == "function" ? WeakSet : Set, xb = null, Sb = null, Cb = null, wb = null, Tb = !1, Eb = null, Db = !1, Ob = 8192, kb = {
			getCacheForType: function(e) {
				var t = Zr(m_), n = t.data.get(e);
				return n === void 0 && (n = e(), t.data.set(e, n)), n;
			},
			cacheSignal: function() {
				return Zr(m_).controller.signal;
			},
			getOwner: function() {
				return dp;
			}
		};
		if (typeof Symbol == "function" && Symbol.for) {
			var Ab = Symbol.for;
			Ab("selector.component"), Ab("selector.has_pseudo_class"), Ab("selector.role"), Ab("selector.test_id"), Ab("selector.text");
		}
		var jb = [], Mb = typeof WeakMap == "function" ? WeakMap : Map, Nb = 0, Pb = 2, Fb = 4, Ib = 0, Lb = 1, Rb = 2, zb = 3, Bb = 4, Vb = 6, Hb = 5, Ub = Nb, Wb = null, Gb = null, $ = 0, Kb = 0, qb = 1, Jb = 2, Yb = 3, Xb = 4, Zb = 5, Qb = 6, $b = 7, ex = 8, tx = 9, nx = Kb, rx = null, ix = !1, ax = !1, ox = !1, sx = 0, cx = Ib, lx = 0, ux = 0, dx = 0, fx = 0, px = 0, mx = null, hx = null, gx = !1, _x = 0, vx = 0, yx = 300, bx = Infinity, xx = 500, Sx = null, Cx = null, wx = null, Tx = 0, Ex = 1, Dx = 2, Ox = 3, kx = 0, Ax = 1, jx = 2, Mx = 3, Nx = 4, Px = 5, Fx = 0, Ix = null, Lx = null, Rx = 0, zx = 0, Bx = -0, Vx = null, Hx = null, Ux = null, Wx = Tx, Gx = null, Kx = 50, qx = 0, Jx = null, Yx = !1, Xx = !1, Zx = 50, Qx = 0, $x = null, eS = !1, tS = null, nS = !1, rS = /* @__PURE__ */ new Set(), iS = {}, aS = null, oS = null, sS = !1, cS = !1, lS = !1, uS = !1, dS = 0, fS = {};
		(function() {
			for (var e = 0; e < rg.length; e++) {
				var t = rg[e], n = t.toLowerCase();
				t = t[0].toUpperCase() + t.slice(1), Rn(n, "on" + t);
			}
			Rn(Yh, "onAnimationEnd"), Rn(Xh, "onAnimationIteration"), Rn(Zh, "onAnimationStart"), Rn("dblclick", "onDoubleClick"), Rn("focusin", "onFocus"), Rn("focusout", "onBlur"), Rn(Qh, "onTransitionRun"), Rn($h, "onTransitionStart"), Rn(eg, "onTransitionCancel"), Rn(tg, "onTransitionEnd");
		})(), Ye("onMouseEnter", ["mouseout", "mouseover"]), Ye("onMouseLeave", ["mouseout", "mouseover"]), Ye("onPointerEnter", ["pointerout", "pointerover"]), Ye("onPointerLeave", ["pointerout", "pointerover"]), Je("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Je("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Je("onBeforeInput", [
			"compositionend",
			"keypress",
			"textInput",
			"paste"
		]), Je("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Je("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Je("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
		var pS = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mS = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(pS)), hS = "_reactListening" + Math.random().toString(36).slice(2), gS = !1, _S = !1, vS = !1, yS = !1, bS = !1, xS = !1, SS = !1, CS = {}, wS = /\r\n?/g, TS = /\u0000|\uFFFD/g, ES = "http://www.w3.org/1999/xlink", DS = "http://www.w3.org/XML/1998/namespace", OS = "javascript:throw new Error('React form unexpectedly submitted.')", kS = "suppressHydrationWarning", AS = "&", jS = "/&", MS = "$", NS = "/$", PS = "$?", FS = "$~", IS = "$!", LS = "html", RS = "body", zS = "head", BS = "F!", VS = "F", HS = "loading", US = "style", WS = 0, GS = 1, KS = 2, qS = null, JS = null, YS = {
			dialog: !0,
			webview: !0
		}, XS = null, ZS = void 0, QS = typeof setTimeout == "function" ? setTimeout : void 0, $S = typeof clearTimeout == "function" ? clearTimeout : void 0, eC = -1, tC = typeof Promise == "function" ? Promise : void 0, nC = typeof queueMicrotask == "function" ? queueMicrotask : tC === void 0 ? QS : function(e) {
			return tC.resolve(null).then(e).catch(Uu);
		}, rC = null, iC = 0, aC = 1, oC = 2, sC = 3, cC = 4, lC = /* @__PURE__ */ new Map(), uC = /* @__PURE__ */ new Set(), dC = Wf.d;
		Wf.d = {
			f: function() {
				var e = dC.f(), t = rl();
				return e || t;
			},
			r: function(e) {
				var t = We(e);
				t !== null && t.tag === 5 && t.type === "form" ? jo(t) : dC.r(e);
			},
			D: function(e) {
				dC.D(e), Ed("dns-prefetch", e, null);
			},
			C: function(e, t) {
				dC.C(e, t), Ed("preconnect", e, t);
			},
			L: function(e, t, n) {
				dC.L(e, t, n);
				var r = fC;
				if (r && e && t) {
					var i = "link[rel=\"preload\"][as=\"" + ct(t) + "\"]";
					t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + ct(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + ct(n.imageSizes) + "\"]")) : i += "[href=\"" + ct(e) + "\"]";
					var a = i;
					switch (t) {
						case "style":
							a = U(e);
							break;
						case "script": a = Md(e);
					}
					lC.has(a) || (e = W({
						rel: "preload",
						href: t === "image" && n && n.imageSrcSet ? void 0 : e,
						as: t
					}, n), lC.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(kd(a)) || t === "script" && r.querySelector(Nd(a)) || (t = r.createElement("link"), Su(t, "link", e), qe(t), r.head.appendChild(t)));
				}
			},
			m: function(e, t) {
				dC.m(e, t);
				var n = fC;
				if (n && e) {
					var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + ct(r) + "\"][href=\"" + ct(e) + "\"]", a = i;
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": a = Md(e);
					}
					if (!lC.has(a) && (e = W({
						rel: "modulepreload",
						href: e
					}, t), lC.set(a, e), n.querySelector(i) === null)) {
						switch (r) {
							case "audioworklet":
							case "paintworklet":
							case "serviceworker":
							case "sharedworker":
							case "worker":
							case "script": if (n.querySelector(Nd(a))) return;
						}
						r = n.createElement("link"), Su(r, "link", e), qe(r), n.head.appendChild(r);
					}
				}
			},
			X: function(e, t) {
				dC.X(e, t);
				var n = fC;
				if (n && e) {
					var r = Ke(n).hoistableScripts, i = Md(e), a = r.get(i);
					a || (a = n.querySelector(Nd(i)), a || (e = W({
						src: e,
						async: !0
					}, t), (t = lC.get(i)) && Ld(e, t), a = n.createElement("script"), qe(a), Su(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			},
			S: function(e, t, n) {
				dC.S(e, t, n);
				var r = fC;
				if (r && e) {
					var i = Ke(r).hoistableStyles, a = U(e);
					t ||= "default";
					var o = i.get(a);
					if (!o) {
						var s = {
							loading: iC,
							preload: null
						};
						if (o = r.querySelector(kd(a))) s.loading = aC | cC;
						else {
							e = W({
								rel: "stylesheet",
								href: e,
								"data-precedence": t
							}, n), (n = lC.get(a)) && Id(e, n);
							var c = o = r.createElement("link");
							qe(c), Su(c, "link", e), c._p = new Promise(function(e, t) {
								c.onload = e, c.onerror = t;
							}), c.addEventListener("load", function() {
								s.loading |= aC;
							}), c.addEventListener("error", function() {
								s.loading |= oC;
							}), s.loading |= cC, Fd(o, t, r);
						}
						o = {
							type: "stylesheet",
							instance: o,
							count: 1,
							state: s
						}, i.set(a, o);
					}
				}
			},
			M: function(e, t) {
				dC.M(e, t);
				var n = fC;
				if (n && e) {
					var r = Ke(n).hoistableScripts, i = Md(e), a = r.get(i);
					a || (a = n.querySelector(Nd(i)), a || (e = W({
						src: e,
						async: !0,
						type: "module"
					}, t), (t = lC.get(i)) && Ld(e, t), a = n.createElement("script"), qe(a), Su(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			}
		};
		var fC = typeof document > "u" ? null : document, pC = null, mC = 6e4, hC = 800, gC = 500, _C = 0, vC = null, yC = null, bC = Gf, xC = {
			$$typeof: Nf,
			Provider: null,
			Consumer: null,
			_currentValue: bC,
			_currentValue2: bC,
			_threadCount: 0
		}, SC = "%c%s%c", CC = "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", wC = "", TC = " ", EC = Function.prototype.bind, DC = !1, OC = null, kC = null, AC = null, jC = null, MC = null, NC = null, PC = null, FC = null, IC = null, LC = null;
		OC = function(e, r, i, a) {
			r = t(e, r), r !== null && (i = n(r.memoizedState, i, 0, a), r.memoizedState = i, r.baseState = i, e.memoizedProps = W({}, e.memoizedProps), i = or(e, 2), i !== null && Qc(i, e, 2));
		}, kC = function(e, n, r) {
			n = t(e, n), n !== null && (r = s(n.memoizedState, r, 0), n.memoizedState = r, n.baseState = r, e.memoizedProps = W({}, e.memoizedProps), r = or(e, 2), r !== null && Qc(r, e, 2));
		}, AC = function(e, n, r, a) {
			n = t(e, n), n !== null && (r = i(n.memoizedState, r, a), n.memoizedState = r, n.baseState = r, e.memoizedProps = W({}, e.memoizedProps), r = or(e, 2), r !== null && Qc(r, e, 2));
		}, jC = function(e, t, r) {
			e.pendingProps = n(e.memoizedProps, t, 0, r), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = or(e, 2), t !== null && Qc(t, e, 2);
		}, MC = function(e, t) {
			e.pendingProps = s(e.memoizedProps, t, 0), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = or(e, 2), t !== null && Qc(t, e, 2);
		}, NC = function(e, t, n) {
			e.pendingProps = i(e.memoizedProps, t, n), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = or(e, 2), t !== null && Qc(t, e, 2);
		}, PC = function(e) {
			var t = or(e, 2);
			t !== null && Qc(t, e, 2);
		}, FC = function(e) {
			var t = ke(), n = or(e, t);
			n !== null && Qc(n, e, t);
		}, IC = function(e) {
			u = e;
		}, LC = function(e) {
			c = e;
		};
		var RC = !0, zC = null, BC = !1, VC = null, HC = null, UC = null, WC = /* @__PURE__ */ new Map(), GC = /* @__PURE__ */ new Map(), KC = [], qC = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" "), JC = null;
		if (xf.prototype.render = bf.prototype.render = function(e) {
			var t = this._internalRoot;
			if (t === null) throw Error("Cannot update an unmounted root.");
			var n = arguments;
			typeof n[1] == "function" ? console.error("does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().") : b(n[1]) ? console.error("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.") : n[1] !== void 0 && console.error("You passed a second argument to root.render(...) but it only accepts one argument."), n = e;
			var r = t.current;
			Xd(r, Xc(r), n, t, null, null);
		}, xf.prototype.unmount = bf.prototype.unmount = function() {
			var e = arguments;
			if (typeof e[0] == "function" && console.error("does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."), e = this._internalRoot, e !== null) {
				this._internalRoot = null;
				var t = e.containerInfo;
				(Ub & (Pb | Fb)) !== Nb && console.error("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), Xd(e.current, 2, null, e, null, null), rl(), t[Wp] = null;
			}
		}, xf.prototype.unstable_scheduleHydration = function(e) {
			if (e) {
				var t = Be();
				e = {
					blockedOn: null,
					target: e,
					priority: t
				};
				for (var n = 0; n < KC.length && t !== 0 && t < KC[n].priority; n++);
				KC.splice(n, 0, e), n === 0 && ff(e);
			}
		}, (function() {
			var e = wf.version;
			if (e !== "19.2.6") throw Error("Incompatible React versions: The \"react\" and \"react-dom\" packages must have the exact same version. Instead got:\n  - react:      " + (e + "\n  - react-dom:  19.2.6\nLearn more: https://react.dev/warnings/version-mismatch"));
		})(), typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills"), Wf.findDOMNode = function(e) {
			var t = e._reactInternals;
			if (t === void 0) throw typeof e.render == "function" ? Error("Unable to find node on an unmounted component.") : (e = Object.keys(e).join(","), Error("Argument appears to not be a ReactComponent. Keys: " + e));
			return e = ee(t), e = e === null ? null : T(e), e = e === null ? null : e.stateNode, e;
		}, !(function() {
			var e = {
				bundleType: 1,
				version: "19.2.6",
				rendererPackageName: "react-dom",
				currentDispatcherRef: G,
				reconcilerVersion: "19.2.6"
			};
			return e.overrideHookState = OC, e.overrideHookStateDeletePath = kC, e.overrideHookStateRenamePath = AC, e.overrideProps = jC, e.overridePropsDeletePath = MC, e.overridePropsRenamePath = NC, e.scheduleUpdate = PC, e.scheduleRetry = FC, e.setErrorHandler = IC, e.setSuspenseHandler = LC, e.scheduleRefresh = v, e.scheduleRoot = _, e.setRefreshHandler = y, e.getCurrentFiber = tf, P(e);
		})() && Xm && window.top === window.self && (-1 < navigator.userAgent.indexOf("Chrome") && navigator.userAgent.indexOf("Edge") === -1 || -1 < navigator.userAgent.indexOf("Firefox"))) {
			var YC = window.location.protocol;
			/^(https?|file):$/.test(YC) && console.info("%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools" + (YC === "file:" ? "\nYou might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq" : ""), "font-weight:bold");
		}
		e.createRoot = function(e, t) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			Sf(e);
			var n = !1, r = "", i = Zo, a = Qo, o = $o;
			return t != null && (t.hydrate ? console.warn("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t && t.$$typeof === Df && console.error("You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:\n\n  let root = createRoot(domContainer);\n  root.render(<App />);"), !0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = Jd(e, 1, !1, null, null, n, r, null, i, a, o, yf), e[Wp] = t.current, ou(e), new bf(t);
		}, e.hydrateRoot = function(e, t, n) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			Sf(e), t === void 0 && console.error("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
			var r = !1, i = "", a = Zo, o = Qo, s = $o, c = null;
			return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (a = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (s = n.onRecoverableError), n.formState !== void 0 && (c = n.formState)), t = Jd(e, 1, !0, t, n ?? null, r, i, c, a, o, s, yf), t.context = Yd(null), n = t.current, r = Xc(n), r = Ie(r), i = Yi(r), i.callback = null, Xi(n, i, r), ri(r, "hydrateRoot()", null), n = r, t.current.lanes = n, je(t, n), Gl(t), e[Wp] = t.current, ou(e), new xf(t);
		}, e.version = "19.2.6", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), f = (/* @__PURE__ */ e(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) {
			if (process.env.NODE_ENV !== "production") throw Error("^_^");
			try {
				__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
			} catch (e) {
				console.error(e);
			}
		}
	}
	process.env.NODE_ENV === "production" ? (n(), t.exports = u()) : t.exports = d();
})))(), p = o();
function m(e) {
	return `${(typeof window > "u" ? void 0 : window.__PAPER_WAR_ASSET_BASE__)?.replace(/\/$/, "") ?? "/assets"}/${e.replace(/^\/?assets\//, "").replace(/^\//, "")}`;
}
//#endregion
//#region app/game/data.ts
var h = 1.4, g = 1600 * h, _ = 900 * h, v = 1.35, y = .82, b = 1.25, x = [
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
], S = {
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
				effect: `全队同时投掷，命中产生 110 点冲击力；对骑兵与战象的远程伤害提高至 ${v} 倍，每名散兵携带 5 支`,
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
function C(e, t, n, r) {
	return {
		x: e * h,
		y: t * h,
		width: n * h,
		height: r * h
	};
}
function w(e, t, n, r) {
	return {
		x: e * h,
		y: t * h,
		radiusX: n * h,
		radiusY: r * h
	};
}
function ee(e) {
	return e.map((e) => ({
		x: e.x * h,
		y: e.y * h
	}));
}
function T(e, t, n, r, i, a, o, s, c, l) {
	return {
		...C(a, o, s, c),
		name: e,
		kind: t,
		collisionShape: n,
		blocksProjectiles: r,
		image: i,
		sprite: l
	};
}
var te = {
	playerDeployment: C(80, 630, 1440, 220),
	enemyDeployment: C(80, 50, 1440, 220)
}, E = {
	hill: {
		key: "hill",
		name: "纸丘阵地",
		subtitle: "抢占中部高坡，让弓兵俯射",
		image: "/assets/maps/hill.webp",
		...te,
		obstacles: [],
		hill: w(800, 450, 555, 155),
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
		...te,
		obstacles: [],
		terrain: [
			{
				id: "river-water",
				name: "墨河深水",
				kind: "water",
				shape: {
					type: "polygon",
					points: ee([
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
					points: ee([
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
					bounds: C(700, 285, 200, 305)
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
		...te,
		obstacles: [
			T("黄草顶纸屋", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 490, 258, 125, 113, {
				x: 97,
				y: 163,
				width: 510,
				height: 462
			}),
			T("红瓦窄楼", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 973, 258, 88, 134, {
				x: 722,
				y: 28,
				width: 395,
				height: 603
			}),
			T("黑瓦工坊", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 492, 534, 135, 107, {
				x: 61,
				y: 717,
				width: 582,
				height: 461
			}),
			T("石墙谷仓", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 950, 541, 130, 108, {
				x: 696,
				y: 758,
				width: 493,
				height: 408
			}),
			T("松树纸片", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 325, 285, 55, 95, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			T("阔叶树纸片", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1225, 300, 75, 83, {
				x: 378,
				y: 121,
				width: 374,
				height: 413
			}),
			T("白桦树纸片", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 320, 520, 60, 98, {
				x: 804,
				y: 95,
				width: 268,
				height: 439
			}),
			T("小树林纸片", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1210, 520, 100, 98, {
				x: 1120,
				y: 162,
				width: 380,
				height: 372
			}),
			T("木栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 390, 430, 100, 32, {
				x: 23,
				y: 698,
				width: 311,
				height: 183
			}),
			T("编枝长栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 1080, 430, 125, 35, {
				x: 381,
				y: 700,
				width: 407,
				height: 171
			}),
			T("尖桩栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 650, 405, 75, 48, {
				x: 816,
				y: 663,
				width: 248,
				height: 220
			}),
			T("矮编枝栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 845, 480, 115, 35, {
				x: 1103,
				y: 684,
				width: 403,
				height: 193
			})
		],
		hill: w(800, 135, 430, 115),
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
		...te,
		obstacles: [
			T("西北松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 145, 280, 72, 112, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			T("西侧松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 245, 410, 68, 108, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			T("西南松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 120, 525, 76, 118, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			T("东北松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1375, 280, 72, 112, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			T("东侧松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1275, 410, 68, 108, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			}),
			T("东南松树", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1400, 525, 76, 118, {
				x: 72,
				y: 83,
				width: 267,
				height: 459
			})
		],
		hill: w(800, 450, 310, 170),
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
		...te,
		obstacles: [],
		water: C(0, 310, 1600, 255),
		bridges: [C(445, 295, 105, 285), C(1065, 295, 150, 285)],
		ford: C(700, 310, 210, 255),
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
		...te,
		obstacles: [
			T("西侧旧栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 390, 350, 150, 34, {
				x: 381,
				y: 700,
				width: 407,
				height: 171
			}),
			T("北侧断栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 670, 300, 115, 38, {
				x: 816,
				y: 663,
				width: 248,
				height: 220
			}),
			T("东侧旧栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 1010, 350, 160, 34, {
				x: 381,
				y: 700,
				width: 407,
				height: 171
			}),
			T("南侧矮栏", "fence", "rect", !1, "/assets/obstacles/village-props.png", 720, 555, 150, 34, {
				x: 1103,
				y: 684,
				width: 403,
				height: 193
			}),
			T("废弃工坊", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 485, 455, 116, 92, {
				x: 61,
				y: 717,
				width: 582,
				height: 461
			}),
			T("旧石谷仓", "building", "rect", !0, "/assets/obstacles/village-buildings-v2.png", 990, 470, 112, 92, {
				x: 696,
				y: 758,
				width: 493,
				height: 408
			}),
			T("西侧白桦", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 315, 470, 58, 96, {
				x: 804,
				y: 95,
				width: 268,
				height: 439
			}),
			T("东侧树丛", "tree", "ellipse", !0, "/assets/obstacles/village-props.png", 1230, 430, 92, 94, {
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
		...te,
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
		...te,
		obstacles: [],
		terrain: [
			{
				id: "reed-marsh-west",
				name: "西侧浅沼",
				kind: "marsh",
				shape: {
					type: "polygon",
					points: ee([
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
					points: ee([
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
					points: ee([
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
}, ne = {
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
}, D = [
	1200,
	1450,
	1700,
	2e3,
	2300,
	2600,
	3e3,
	3500
], re = {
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
function ie(e, t = crypto.randomUUID()) {
	return {
		id: t,
		type: e,
		upgrades: {}
	};
}
function O(e, t) {
	return x.flatMap((n) => Array.from({ length: e[n] }, (e, r) => ie(n, `${t}-${n}-${r}`)));
}
function ae(e) {
	return e.reduce((e, t) => e + S[t.type].cost, 0);
}
function oe(e, t, n) {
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
		let e = c.filter((e) => S[e].cost <= i && (e !== "warDrum" || !r.some((e) => e.type === "warDrum")));
		if (!e.length) break;
		let t = e[Math.floor(o() * e.length)];
		r.push(ie(t, `enemy-${n}-${r.length}`)), i -= S[t].cost;
	}
	if (!r.some((e) => ["swordShield", "spearShield"].includes(S[e.type].baseType))) {
		let e = r.findIndex((e) => e.type !== "swordShield");
		e >= 0 && (r[e] = ie("swordShield", `enemy-${n}-front`));
	}
	return r;
}
//#endregion
//#region app/game/terrain.ts
function k(e, t, n, r) {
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
function A(e) {
	if (e.terrain?.length) return e.terrain;
	let t = [];
	e.water && t.push(k(`${e.key}-water`, "深水", "water", e.water)), e.bridge && t.push(k(`${e.key}-bridge`, "桥面", "bridge", e.bridge));
	for (let [n, r] of (e.bridges ?? []).entries()) t.push(k(`${e.key}-bridge-${n}`, "桥面", "bridge", r));
	e.ford && t.push(k(`${e.key}-ford`, "浅滩", "ford", e.ford));
	for (let [n, r] of (e.fords ?? []).entries()) t.push(k(`${e.key}-ford-${n}`, "浅滩", "ford", r));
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
function le(e, t, n) {
	let r = n.x - t.x, i = n.y - t.y, a = r * r + i * i, o = a > 0 ? Math.max(0, Math.min(1, ((e.x - t.x) * r + (e.y - t.y) * i) / a)) : 0;
	return Math.hypot(e.x - (t.x + r * o), e.y - (t.y + i * o));
}
function ue(e) {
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
function de(e, t, n) {
	return ce(e, n) ? !0 : t <= 0 ? !1 : ue(n).some(([n, r]) => le(e, n, r) <= t);
}
function j(e, t, n) {
	return ce(e, n) ? t <= 0 ? !0 : ue(n).every(([n, r]) => le(e, n, r) >= t) : !1;
}
function fe(e, t, n) {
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
function pe(e, t, n) {
	return fe(e, t, (e) => ce(n, e));
}
function me(e, t, n, r) {
	return fe(e, t, (e) => de(n, r, e));
}
function he(e, t, n, r) {
	return fe(e, t, (e) => j(n, r, e));
}
function ge(e) {
	if (e.type === "rect") return e.bounds;
	let t = e.points.map((e) => e.x), n = e.points.map((e) => e.y), r = Math.min(...t), i = Math.min(...n);
	return {
		x: r,
		y: i,
		width: Math.max(...t) - r,
		height: Math.max(...n) - i
	};
}
function _e(e) {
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
var ve = [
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
function M(e, t) {
	return t !== "shieldWall" || S[e].shield > 0;
}
function ye(e) {
	return e === "shieldWall" ? .75 : e === "loose" ? 1 : e === "column" ? 1.1 : e === "square" ? .7 : e === "wedge" ? 1.05 : 1;
}
function be(e) {
	return e === "shieldWall" ? 1.3 : e === "loose" ? .85 : e === "square" ? 1.35 : e === "wedge" ? .9 : 1;
}
function xe(e) {
	return e === "loose" ? -15 : e === "column" || e === "square" ? 8 : 0;
}
function Se(e, t) {
	return t === "wedge" && Xe(e) ? 1.2 : 1;
}
var N = Math.PI * 2, Ce = .78, we = .5;
function P(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function F(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function I(e, t) {
	return Math.atan2(t.y - e.y, t.x - e.x);
}
function Te(e) {
	return {
		x: e.x + Math.cos(e.facing) * 75,
		y: e.y + Math.sin(e.facing) * 75
	};
}
function Ee(e) {
	for (; e > Math.PI;) e -= N;
	for (; e < -Math.PI;) e += N;
	return e;
}
function De(e, t) {
	return e.x >= t.x && e.x <= t.x + t.width && e.y >= t.y && e.y <= t.y + t.height;
}
function Oe(e, t) {
	let n = (e.x - t.x) / t.radiusX, r = (e.y - t.y) / t.radiusY;
	return n * n + r * r <= 1;
}
function ke(e, t, n = 0) {
	if (t.collisionShape === "ellipse") {
		let r = t.x + t.width / 2, i = t.y + t.height / 2, a = t.width / 2 + n, o = t.height / 2 + n, s = (e.x - r) / a, c = (e.y - i) / o;
		return s * s + c * c < 1;
	}
	return e.x > t.x - n && e.x < t.x + t.width + n && e.y > t.y - n && e.y < t.y + t.height + n;
}
function Ae(e, t, n, r = 0) {
	let i = Math.ceil(F(e, t) / 22);
	for (let a = 0; a <= i; a += 1) {
		let o = a / Math.max(1, i);
		if (ke({
			x: e.x + (t.x - e.x) * o,
			y: e.y + (t.y - e.y) * o
		}, n, r)) return !0;
	}
	return !1;
}
function je(e, t, n, r = 0) {
	let i = Math.ceil(F(t, n) / 16);
	for (let a = 0; a <= i; a += 1) {
		let o = a / Math.max(1, i);
		if (!Ge(e, {
			x: t.x + (n.x - t.x) * o,
			y: t.y + (n.y - t.y) * o
		}, r)) return !1;
	}
	return !0;
}
function Me(e, t, n, r = 0) {
	if (je(e, t, n, r)) return [{ ...n }];
	let i = Math.floor((g - r * 2) / 42) + 1, a = Math.floor((_ - r * 2) / 42) + 1, o = (e, t) => `${e},${t}`, s = (e, t) => ({
		x: P(r + e * 42, r, g - r),
		y: P(r + t * 42, r, _ - r)
	}), c = /* @__PURE__ */ new Map(), l = (t, n) => {
		if (t < 0 || n < 0 || t >= i || n >= a) return !1;
		let l = o(t, n), u = c.get(l);
		if (u !== void 0) return u;
		let d = Ge(e, s(t, n), r);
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
		return n.sort((e, t) => e.distance - t.distance), n.slice(0, 32).find((n) => je(e, t, n.point, r));
	}, d = u(t), f = u(n);
	if (!d || !f) return [];
	let p = o(d.column, d.row), m = o(f.column, f.row), h = new Set([p]), v = /* @__PURE__ */ new Map(), y = new Map([[p, d.point], [m, f.point]]), b = new Map([[p, 0]]), x = new Map([[p, F(d.point, f.point)]]), S = [
		[-1, -1],
		[0, -1],
		[1, -1],
		[-1, 0],
		[1, 0],
		[-1, 1],
		[0, 1],
		[1, 1]
	];
	for (; h.size;) {
		let i = "", a = Infinity;
		for (let e of h) {
			let t = x.get(e) ?? Infinity;
			t < a && (i = e, a = t);
		}
		if (!i) break;
		if (i === m) {
			let a = [], o = i;
			for (; o;) {
				let e = y.get(o);
				e && a.push(e), o = v.get(o);
			}
			a.reverse(), a.length && F(a[0], t) < 42 && a.shift(), a.length && je(e, a[a.length - 1], n, r) && a.push({ ...n });
			let s = [], c = { ...t }, l = 0;
			for (; l < a.length;) {
				let t = -1;
				for (let n = a.length - 1; n >= l; --n) if (je(e, c, a[n], r)) {
					t = n;
					break;
				}
				if (t < 0) return [];
				s.push(a[t]), c = a[t], l = t + 1;
			}
			return s;
		}
		h.delete(i);
		let [c, u] = i.split(",").map(Number), d = y.get(i) ?? s(c, u);
		for (let [e, t] of S) {
			let n = c + e, r = u + t;
			if (!l(n, r) || e !== 0 && t !== 0 && (!l(c + e, u) || !l(c, u + t))) continue;
			let a = o(n, r), p = s(n, r);
			y.set(a, p);
			let m = (b.get(i) ?? Infinity) + F(d, p);
			m >= (b.get(a) ?? Infinity) || (v.set(a, i), b.set(a, m), x.set(a, m + F(p, f.point)), h.add(a));
		}
	}
	return [];
}
function Ne(e, t, n) {
	let r = Math.max(0, t - n);
	return e * (1 - r / (r + 100));
}
function Pe(e, t, n) {
	return !t || e <= 0 ? 1 : n === "ranged" ? 1 - e / 100 : .78;
}
function Fe(e, t, n = 0) {
	return P(e - t + n, 25, 95);
}
function Ie(e, t, n = !1) {
	let r = Je(e), i = Je(t);
	return r === "spearShield" && tt(t) ? n ? 2.2 : 1.9 : r === "greatsword" && i === "swordShield" ? 1.15 : r === "cavalry" && Ye(t) ? 1.12 : 1;
}
function Le(e, t) {
	return Math.max(0, e * t);
}
function Re(e, t, n = !1, r = 0, i = "line") {
	let a = S[e], o = .7 + P(t, 0, 1) * .3, s = n && Je(e) === "spearShield" ? 2.6 : 1, c = 1 + P(r, 0, 4) * .08;
	return a.stability * o * s * c * be(i);
}
function ze(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function Be(e, t, n, r) {
	let i = e.x - n.x, a = e.y - n.y, o = t.x - e.x - (r.x - n.x), s = t.y - e.y - (r.y - n.y), c = o * o + s * s, l = c > 1e-4 ? P(-(i * o + a * s) / c, 0, 1) : 0;
	return Math.hypot(i + o * l, a + s * l);
}
function Ve(e, t) {
	if (!e.hill) return 0;
	let n = (t.x - e.hill.x) / e.hill.radiusX, r = (t.y - e.hill.y) / e.hill.radiusY;
	return P(1 - Math.hypot(n, r), 0, 1);
}
function He(e, t, n) {
	let r = F(t, n);
	if (!e.hill || r < .01) return 1;
	let i = P((Ve(e, n) - Ve(e, t)) / r * 180, -1, 1);
	return i > 0 ? 1 - i * .3 : 1 + -i * .2;
}
function Ue(e, t, n) {
	let r = Ve(e, t), i = Ve(e, n);
	return r > .08 && i > .08 ? 0 : P((r - i - .08) / .55, 0, 1);
}
function We(e, t) {
	let n = S[e], r = Le(n.mass, t), i = P(t / Math.max(1, n.speed), 0, 1.35);
	return n.chargeDamage * i + r * .12 + (Ze(e) ? 60 * i : 0);
}
function Ge(e, t, n = 0) {
	if (t.x < n || t.x > 2240 - n || t.y < n || t.y > 1260 - n) return !1;
	for (let r of e.obstacles) if (ke(t, r, n)) return !1;
	return !(me(e, "water", t, n) && !(he(e, "bridge", t, n) || he(e, "ford", t, n)));
}
function Ke(e, t, n) {
	let r = e.upgrades[t] ?? 0;
	return r ? t === "morale" ? n + r * 20 : n * (1 + r * (t === "speed" ? .1 : .15)) : n;
}
function qe(e) {
	let t = S[e.type], n = e.statMultiplier;
	return {
		health: Ke(e.item, "health", t.health) * n,
		damage: Ke(e.item, "damage", t.meleeDamage) * n,
		speed: Ke(e.item, "speed", t.speed) * n,
		attackInterval: t.attackInterval / ((1 + (e.item.upgrades.speed ?? 0) * .1) * n),
		morale: Ke(e.item, "morale", t.morale) * n
	};
}
function Je(e) {
	return S[e].baseType;
}
function Ye(e) {
	return Je(e) === "archer" || e === "horseArcher" || e === "skirmisher";
}
function Xe(e) {
	return Je(e) === "cavalry" || e === "horseArcher";
}
function Ze(e) {
	return Je(e) === "cavalry";
}
function Qe(e) {
	return e.type === "horseArcher" && (e.mode === "环射" || e.mode === "绕后射击" || e.mode === "边退边射");
}
function $e(e) {
	return Ze(e.type) || e.type === "horseArcher" && e.ammo <= 0 && !Qe(e);
}
function et(e) {
	return e === "warElephant";
}
function tt(e) {
	return Xe(e) || et(e);
}
function nt(e) {
	return S[e].heroRetinue !== void 0;
}
function rt(e) {
	return P(e.stamina / Math.max(1, e.maxStamina), 0, 1);
}
function it(e) {
	return .62 + rt(e) * .38;
}
function at(e) {
	return .72 + rt(e) * .28;
}
function ot(e) {
	return rt(e) >= .55;
}
var st = class {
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
function ct(e) {
	let t = e >>> 0;
	return t ^= t >>> 16, t = Math.imul(t, 2146121005), t ^= t >>> 15, t = Math.imul(t, 2221713035), t ^= t >>> 16, t & 1;
}
var lt = 1, ut = 1, dt = 1, ft = 1;
function pt(e, t, n = "line") {
	return n === "shieldWall" ? Math.min(Xe(e) ? 6 : 10, t) : n === "column" ? Math.min(3, t) : n === "square" ? Math.min(Math.ceil(Math.sqrt(t)), t) : et(e) ? Math.min(2, t) : Xe(e) ? Math.min(5, t) : Math.min(8, t);
}
function mt(e, t) {
	let n = S[e.type];
	if (n.heroRetinue !== void 0 && t === 0) return {
		x: e.x,
		y: e.y
	};
	let r = n.heroRetinue === void 0 ? t : t - 1, i = e.formation === "shieldWall" ? .82 : e.formation === "loose" ? 1.65 : e.formation === "square" ? .9 : e.formation === "wedge" ? .95 : 1, a = (n.collisionRadius * 2 + (Xe(e.type) ? 4 : 2)) * i, o = r % e.columns, s = Math.floor(r / e.columns), c = e.columns;
	e.formation === "wedge" && (s = Math.floor((Math.sqrt(8 * r + 1) - 1) / 2), o = r - s * (s + 1) / 2, c = s + 1), n.heroRetinue !== void 0 && (s += 1);
	let l = (o - (c - 1) / 2) * a, u = s * a, d = Math.cos(e.facing), f = Math.sin(e.facing), p = -f, m = d;
	return {
		x: e.x + p * l - d * u,
		y: e.y + m * l - f * u
	};
}
function ht(e, t) {
	let n = e.map((e) => e.x), r = e.map((e) => e.y);
	return {
		x: Math.min(...n) - t,
		y: Math.min(...r) - t,
		width: Math.max(...n) - Math.min(...n) + t * 2,
		height: Math.max(...r) - Math.min(...r) + t * 2
	};
}
function gt(e, t) {
	return !(e.x + e.width <= t.x || e.x >= t.x + t.width || e.y + e.height <= t.y || e.y >= t.y + t.height);
}
function _t(e) {
	return (Xe(e.type) ? [305 * h, 1295 * h] : [
		305 * h,
		790 * h,
		1295 * h
	]).reduce((t, n) => Math.abs(n - e.x) < Math.abs(t - e.x) ? n : t);
}
function vt(e, t, n, r) {
	let i = [], a = Array.from({ length: Math.floor(n.width / 10) + 1 }, (e, t) => n.x + t * 10), o = Array.from({ length: Math.floor(n.height / 8) + 1 }, (e, t) => r === "player" ? n.y + t * 8 : n.y + n.height - t * 8);
	for (let r of e) {
		let e = S[r.type].collisionRadius, s;
		for (let c of o) {
			for (let o of a) {
				let a = {
					...r,
					x: o,
					y: c
				}, l = r.soldiers.map((e, t) => mt(a, t));
				if (!l.every((r) => De(r, n) && Ge(t, r, e))) continue;
				let u = ht(l, e + 2);
				if (!i.some((e) => gt(u, e))) {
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
		}), r.routeLane = _t(r), i.push(s.bounds));
	}
}
function yt(e, t, n, r) {
	let i = t === "player" ? 1 : 100003, a = t === "player" ? n.playerDeployment : n.enemyDeployment, o = t === "player" ? -Math.PI / 2 : Math.PI / 2, s = Math.min(6, Math.max(1, Math.ceil(e.length / 2))), c = e.map((e, n) => {
		let c = S[e.type], l = Math.floor(n / s), u = n % s, d = a.x + (u + 1) / (s + 1) * a.width + (l % 2 ? 24 : 0), f = t === "player" ? a.y + 52 + l * 94 : a.y + a.height - 52 - l * 94, p = t === "enemy" ? r : 1, m = Ke(e, "morale", c.morale) * p, g = {
			id: `${t}-${e.id}`,
			item: e,
			type: e.type,
			team: t,
			x: d,
			y: f,
			facing: o,
			desiredFacing: o,
			columns: pt(e.type, c.soldiers),
			formation: "line",
			soldiers: [],
			morale: m,
			maxMorale: m,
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
			statMultiplier: p,
			routeLane: 790 * h,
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
			pathTargetX: d,
			pathTargetY: f,
			stuckTime: 0,
			orbitDirection: (n + (t === "player" ? 0 : 1)) % 2 ? -1 : 1,
			orbitBlockedTime: 0
		}, _ = Ke(e, "health", c.health) * p;
		return g.soldiers = Array.from({ length: c.soldiers }, (n, r) => {
			let a = mt(g, r), s = nt(e.type) && r === 0, l = _ * (s ? c.commanderHealthMultiplier ?? 1 : 1), u = Xe(e.type) ? 200 : et(e.type) ? 160 : 100;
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
	return vt(c, n, a, t), c;
}
var bt = class {
	constructor(e) {
		this.projectiles = [], this.impacts = [], this.damageEffects = [], this.notices = [], this.phase = "deployment", this.elapsed = 0, this.speed = 1, this.paused = !1, this.inspect = !1, this.accumulator = 0, this.ended = !1, this.options = e, this.stepSequence = ct(e.seed);
		let t = E[e.mapKey];
		this.map = {
			...t,
			playerDeployment: { ...t.playerDeployment },
			enemyDeployment: { ...t.enemyDeployment },
			obstacles: t.obstacles.map((e) => ({
				...e,
				sprite: { ...e.sprite }
			})),
			terrain: t.terrain?.map(_e),
			water: t.water ? { ...t.water } : void 0,
			bridge: t.bridge ? { ...t.bridge } : void 0,
			bridges: t.bridges?.map((e) => ({ ...e })),
			ford: t.ford ? { ...t.ford } : void 0,
			fords: t.fords?.map((e) => ({ ...e })),
			hill: t.hill ? { ...t.hill } : void 0,
			notes: [...t.notes]
		}, this.random = new st(e.seed), this.regiments = [...yt(e.playerArmy, "player", this.map, 1), ...yt(e.enemyArmy, "enemy", this.map, e.enemyStatMultiplier ?? 1)];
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
				let r = Xe(e.type) ? 3.1 : 2.35;
				n.stamina = Math.max(0, n.stamina - r * we * t);
			} else if (i) n.stamina = Math.max(0, n.stamina - 1.1 * we * t);
			else {
				let r = Xe(e.type) ? nt(e.type) ? 11.5 : 10 : nt(e.type) ? 6.2 : 5.1;
				n.stamina = Math.min(n.maxStamina, n.stamina + r * 2 * this.warDrumStaminaRecoveryMultiplier(e, n) * t);
			}
			a && (n.stamina = Math.min(n.maxStamina, n.stamina + 4 * t)), ot(n) || (n.movingTime = 0, n.impactReadyUntil = 0, n.impactSpeed = 0, n.chargeHitIds = []);
		}
	}
	updateKnockdown(e, t) {
		if (e.knockedUntil <= this.elapsed) {
			e.knockbackX = 0, e.knockbackY = 0;
			return;
		}
		let n = this.regiments.find((t) => t.id === e.regimentId);
		if (!n) return;
		let r = S[n.type].collisionRadius, i = {
			x: e.x + e.knockbackX * t,
			y: e.y + e.knockbackY * t
		};
		Ge(this.map, i, r) ? (e.x = i.x, e.y = i.y, e.velocityX = e.knockbackX, e.velocityY = e.knockbackY) : (e.knockbackX = 0, e.knockbackY = 0, e.velocityX = 0, e.velocityY = 0);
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
		return this.activeWarDrums(e.team).some((t) => t.id !== e.id && n.some((e) => e.alive && !e.routed && F(t, e) <= 420));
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
		return 1 - (1 - y) * n;
	}
	warDrumStaminaRecoveryMultiplier(e, t) {
		return this.hasWarDrumSupport(e, t) ? b : 1;
	}
	tryWarDrumRally(e) {
		if (e.type !== "warDrum" || e.skillUses > 0 || e.morale <= 0 || !this.livingSoldiers(e).length) return;
		let t = this.regiments.filter((t) => t.id !== e.id && t.team === e.team && !t.withdrawn && !t.shattered && (t.mode === "溃逃" || t.morale <= 0 && t.casualtyRoutTriggered) && this.survivingSoldiers(t).length > 0 && this.survivingSoldiers(t).some((t) => F(t, e) <= 420)).sort((t, n) => F(t, e) - F(n, e))[0];
		if (t) {
			e.skillUses = 1, t.morale = Math.max(t.morale, t.maxMorale * .3), t.routedAt = -1, t.rallyProgress = 0, t.rallyUntil = this.elapsed + 2.2, t.rallyProtectionUntil = this.elapsed + 8, t.mode = "重整", t.speedNow = 0, this.notices.push({
				id: ft++,
				team: e.team,
				text: `${e.team === "player" ? "我方" : "敌军"}战鼓重整！${S[t.type].name}恢复 30% 士气`,
				ttl: 3.6,
				maxTtl: 3.6
			});
			for (let e of this.survivingSoldiers(t)) e.routed = !1, e.movingTime = 0, e.impactReadyUntil = 0, e.impactSpeed = 0, e.chargeHitIds = [], e.velocityX = 0, e.velocityY = 0, e.path = [], e.stuckTime = 0;
		}
	}
	preRoutMoraleFloor(e, t) {
		if (nt(e.type) && t > 0) return e.maxMorale;
		if (e.shattered || e.casualtyRoutTriggered || t <= 0) return 0;
		let n = 1 - t / e.soldiers.length;
		return e.maxMorale * P((.74 - n) * .65, 0, .36);
	}
	heroSkillActive(e) {
		return !!(S[e.type].heroSkill && e.skillActiveUntil > this.elapsed);
	}
	heroAttackIntervalMultiplier(e) {
		return (e.type === "heroArcher" && this.heroSkillActive(e) ? .5 : 1) * (e.heroFrenzy ? 1 / 1.3 : 1);
	}
	heroMovementMultiplier(e) {
		return e.type === "heroCavalry" && this.heroSkillActive(e) ? 1.6 : 1;
	}
	tryActivateHeroSkill(e, t, n, r) {
		let i = S[e.type], a = i.heroSkill;
		!a || this.heroSkillActive(e) || this.elapsed < e.skillReadyAt || (e.type === "heroCavalry" ? r <= qe(e).speed * 4 : e.type === "heroArcher" ? r <= this.effectiveRange(e) && this.hasLineOfSight(e, t) : n <= i.reach + S[t.type].collisionRadius + 28) && (e.skillActiveUntil = this.elapsed + a.duration, e.skillReadyAt = this.elapsed + a.cooldown, e.skillUses += 1, e.type === "heroArcher" && (e.shotTimer *= .5));
	}
	tryActivateCasualtyFrenzy(e) {
		if (e.heroFrenzy || S[e.type].passiveSkill?.key !== "lastStandFrenzy") return;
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
		if (this.tryActivateCasualtyFrenzy(e), e.type === "warDrum" && this.tryWarDrumRally(e), Ye(e.type) && (e.ammo = n.reduce((e, t) => e + t.ammo, 0)), nt(e.type)) {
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
		let a = this.targetPointFor(e, r), o = F(e, a);
		if (e.desiredFacing = I(e, a), this.tryActivateHeroSkill(e, r, i, o), (r.mode === "溃逃" || r.mode === "败退") && !Ye(e.type)) {
			let n = S[e.type].reach + 22;
			e.mode = "追击", e.brace = !1, o > n ? this.moveRegiment(e, a, t, 1.25) : e.speedNow = 0;
		} else if (e.type === "horseArcher") this.updateHorseArcher(e, r, t);
		else if (e.type === "skirmisher") this.updateSkirmisher(e, r, t);
		else if (Ye(e.type)) this.updateArcher(e, r, t);
		else if (e.type === "warDrum") this.updateWarDrum(e, r, t);
		else if (Ze(e.type)) this.updateCavalry(e, r, o, t);
		else {
			let n = S[e.type].reach + 22, s = e.mode === "接战" && i < 260;
			e.brace = e.type === "spearShield" && tt(r.type) && o < 190 && e.speedNow < 8, e.mode = e.brace ? "枪阵" : i <= n + 18 || s ? "接战" : "推进", o > n ? this.moveRegiment(e, a, t) : (e.speedNow = 0, e.facing += Ee(e.desiredFacing - e.facing) * Math.min(1, t * 4));
		}
		this.updateSoldiers(e, r, t);
	}
	updateMoveOrder(e, t, n) {
		let r = e.moveOrder;
		if (!r) return;
		let i = S[e.type], a = F(e, r);
		e.orderedTargetId = void 0, e.targetId = void 0, e.brace = !1, e.moveOrderArrived || (e.mode = "移动", e.desiredFacing = I(e, r), a > Math.max(18, i.collisionRadius * 1.4) ? this.moveRegiment(e, r, n) : (e.x = r.x, e.y = r.y, e.speedNow = 0, e.moveOrderArrived = !0));
		let o = this.closestThreat(e), s = o ? this.regimentDistance(e, o) : Infinity;
		if (o) {
			let t = this.targetPointFor(e, o);
			this.tryActivateHeroSkill(e, o, s, F(e, t));
		}
		if (e.moveOrderArrived) {
			let t = o ? i.reach + S[o.type].collisionRadius + 18 : 0;
			e.brace = !!(o && Je(e.type) === "spearShield" && Xe(o.type) && s < 190 && e.speedNow < 8), e.mode = e.brace ? "枪阵" : s <= t ? "接战" : "坚守", e.speedNow = 0, o && Ye(e.type) && e.ammo > 0 && s <= this.effectiveRange(e) && this.hasLineOfSight(e, o) && (e.mode = "射击", e.desiredFacing = I(e, this.targetPointFor(e, o)), e.facing += Ee(e.desiredFacing - e.facing) * Math.min(1, n * 5), e.shotTimer -= n, e.shotTimer <= 0 && this.fireVolley(e, o) > 0 && (e.shotTimer = (i.reload ?? 2.25) * this.heroAttackIntervalMultiplier(e)));
		}
		this.updateSoldiers(e, o, n, e.moveOrderArrived), e.moveOrderArrived && t.filter((t, n) => F(t, mt(e, n)) <= i.collisionRadius * 3).length < Math.ceil(t.length * .75) && (e.mode = "移动");
	}
	updateRouting(e, t, n) {
		if (e.routedAt < 0) {
			e.routedAt = this.elapsed, e.rallyProgress = 0, e.routCount += 1, e.targetId = void 0, e.orderedTargetId = void 0, e.moveOrder = void 0, e.moveOrderArrived = !1, this.restoreMoraleForVictory(e.team === "player" ? "enemy" : "player");
			for (let e of t) e.path = [], e.stuckTime = 0;
		}
		e.mode = e.shattered ? "败退" : "溃逃", e.brace = !1, e.morale = 0;
		for (let e of t) e.routed = !0, e.movingTime = 0, e.impactReadyUntil = 0, e.impactSpeed = 0, e.chargeHitIds = [];
		let r = this.activeRegiments(e.team === "player" ? "enemy" : "player").reduce((t, n) => Math.min(t, F(e, n)), Infinity), i = {
			x: e.shattered ? P(e.x, 50, g - 50) : P(e.routeLane, 50, g - 50),
			y: e.team === "player" ? _ - 44 : 44
		};
		if (this.moveRegiment(e, i, n, Ce), this.moveRoutingSoldiers(e, t, n), e.shattered && Math.abs(e.y - i.y) < 10) {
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
		let r = S[e.type];
		for (let i = 0; i < t.length; i += 1) {
			let a = t[i];
			if (a.knockedUntil > this.elapsed) continue;
			let o = mt(e, i), s = this.localWaypointFor(a, o, r.collisionRadius), c = I(a, s), l = {
				x: a.x + Math.cos(c) * 24,
				y: a.y + Math.sin(c) * 24
			}, u = F(a, o), d = u > 260 ? 2.8 : u > 160 ? 2.15 : u > 90 ? 1.45 : 1, f = qe(e).speed * this.terrainSpeed(a, e.type, l) * Ce * d, p = Math.min(F(a, s), f * n), m = {
				x: a.x + Math.cos(c) * p,
				y: a.y + Math.sin(c) * p
			}, h = {
				x: a.x,
				y: a.y
			};
			Ge(this.map, m, r.collisionRadius) && (a.x = m.x, a.y = m.y);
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
		if (n) return n;
		e.orderedTargetId = void 0;
		let r = this.activeRegiments(t), i = r.length ? r : this.routedRegiments(t);
		if (!i.length) return;
		let a = new Map(i.map((t) => [t.id, this.regimentDistance(e, t)])), o = i.reduce((e, t) => a.get(t.id) < a.get(e.id) ? t : e), s = a.get(o.id), c = i.find((t) => t.id === e.targetId), l = c ? a.get(c.id) : Infinity, u = Ye(e.type) && !(e.type === "horseArcher" && e.ammo <= 0);
		if (u && s < (Xe(o.type) ? 285 : 205)) return e.type === "horseArcher" && c && l <= s + 48 ? c : o;
		let d = c ? S[e.type].reach + S[c.type].collisionRadius + 24 : 0, f = !!c && tt(e.type) && Je(c.type) === "spearShield" && l > d && i.some((e) => Je(e.type) !== "spearShield");
		if (c && !f && l < 520 && l <= s + 90 && (!u || this.hasLineOfSight(e, c))) return c;
		let p = i[0], m = Infinity;
		for (let t of i) {
			let n = a.get(t.id), r = n;
			Je(e.type) === "spearShield" && tt(t.type) && (r -= 260), Xe(e.type) && (Je(t.type) === "spearShield" ? r += t.brace ? 720 : 480 : (r -= 180, Ye(t.type) && (r -= 220))), et(e.type) && (r -= Math.min(24, this.livingSoldiers(t).length) * 7, Je(t.type) === "spearShield" ? r += t.brace ? 620 : 310 : Ye(t.type) ? r -= 210 : r -= 90), Je(e.type) === "greatsword" && Je(t.type) === "swordShield" && (r -= 130), e.type === "skirmisher" && tt(t.type) && (r -= 180), Xe(e.type) && t.type === "warDrum" && (r -= 240), u && (t.type === "greatsword" && (r -= 90), t.type === "warDrum" && (r -= 70), S[t.type].shield === 0 && (r -= 45), n <= this.effectiveRange(e) && (this.hasLineOfSight(e, t) ? r -= 260 : r += 220)), r < m && (p = t, m = r);
		}
		return p;
	}
	closestThreat(e, t) {
		let n = this.activeRegiments(e.team === "player" ? "enemy" : "player"), r = n.reduce((t, n) => t ? this.regimentDistance(e, n) < this.regimentDistance(e, t) ? n : t : n, void 0), i = t ? n.find((e) => e.id === t.id) : void 0;
		return r && i && this.regimentDistance(e, i) <= this.regimentDistance(e, r) + 48 ? i : r;
	}
	escapePoint(e, t, n, r = [t]) {
		let i = I(t, e), a = S[e.type].collisionRadius, o = [
			i,
			i + Math.PI / 3,
			i - Math.PI / 3,
			i + Math.PI / 2,
			i - Math.PI / 2
		].map((t) => ({
			x: P(e.x + Math.cos(t) * n, a + 4, g - a - 4),
			y: P(e.y + Math.sin(t) * n, a + 4, _ - a - 4)
		}));
		return o.filter((e) => Ge(this.map, e, a)).sort((e, t) => Math.min(...r.map((e) => F(t, e))) - Math.min(...r.map((t) => F(e, t))))[0] ?? o[0];
	}
	updateArcher(e, t, n) {
		let r = S[e.type], i = this.effectiveRange(e), a = this.closestThreat(e) ?? t, o = this.regimentDistance(e, a), s = Xe(a.type) ? 220 : 155, c = o < s ? a : t, l = this.targetPointFor(e, c), u = this.regimentDistance(e, c), d = e.speedNow <= 1, f = this.escapePoint(e, this.targetPointFor(e, a), Xe(a.type) ? 340 : 265), p = o > 55 && (je(this.map, e, f, r.collisionRadius) || e.stuckTime < .38);
		if (e.brace = !1, e.ammo <= 0 || o < s && !p) {
			e.mode = "弓兵近战", e.desiredFacing = I(e, l);
			let t = r.reach + S[c.type].collisionRadius;
			F(e, l) > t ? this.moveRegiment(e, l, n, 1.04) : e.speedNow = 0;
			return;
		}
		if (o < s) {
			e.mode = "拉开距离", this.moveRegiment(e, f, n, 1.32), e.desiredFacing = I(e, l), e.facing += Ee(e.desiredFacing - e.facing) * Math.min(1, n * 8);
			return;
		}
		if (u <= i && this.hasLineOfSight(e, t)) {
			if (e.mode = "射击", e.speedNow = 0, e.facing += Ee(e.desiredFacing - e.facing) * Math.min(1, n * 5), !d) {
				e.shotTimer = Math.max(e.shotTimer, .12);
				return;
			}
			e.shotTimer -= n, e.shotTimer <= 0 && e.ammo > 0 && this.fireVolley(e, t) > 0 && (e.shotTimer = (r.reload ?? 2.25) * this.heroAttackIntervalMultiplier(e));
			return;
		}
		e.mode = "推进", this.moveRegiment(e, l, n);
	}
	updateSkirmisher(e, t, n) {
		let r = S[e.type], i = this.closestThreat(e) ?? t, a = this.regimentDistance(e, i), o = a < 115 ? i : t, s = this.targetPointFor(e, o);
		if (e.brace = !1, e.desiredFacing = I(e, s), e.ammo <= 0) {
			e.mode = "弓兵近战";
			let t = r.reach + S[o.type].collisionRadius;
			this.regimentDistance(e, o) > t ? this.moveRegiment(e, s, n, 1.08) : e.speedNow = 0;
			return;
		}
		let c = this.effectiveRange(e);
		if (a < 105) {
			let t = this.escapePoint(e, this.targetPointFor(e, i), 245);
			e.mode = "游击投掷", this.moveRegiment(e, t, n, 1.28);
		} else this.regimentDistance(e, o) > c * .9 || !this.hasLineOfSight(e, o) ? (e.mode = "推进", this.moveRegiment(e, s, n, 1.08)) : (e.mode = "游击投掷", e.speedNow = 0);
		e.facing += Ee(e.desiredFacing - e.facing) * Math.min(1, n * 8), e.shotTimer -= n, this.regimentDistance(e, o) <= c && this.hasLineOfSight(e, o) && e.shotTimer <= 0 && this.fireVolley(e, o, e.speedNow > 1 ? -8 : 0, 1, r.soldiers, !0) > 0 && (e.shotTimer = r.reload ?? 3.1);
	}
	updateWarDrum(e, t, n) {
		let r = S[e.type], i = this.closestThreat(e) ?? t, a = this.regimentDistance(e, i), o = this.activeRegiments(e.team).filter((t) => t.id !== e.id && t.type !== "warDrum");
		if (e.brace = !1, e.desiredFacing = I(e, this.targetPointFor(e, i)), !o.length) {
			let i = this.targetPointFor(e, t), a = r.reach + S[t.type].collisionRadius;
			e.mode = this.regimentDistance(e, t) <= a ? "接战" : "推进", e.mode === "推进" ? this.moveRegiment(e, i, n) : e.speedNow = 0;
			return;
		}
		if (a < 190) {
			let t = this.escapePoint(e, this.targetPointFor(e, i), 300);
			je(this.map, e, t, r.collisionRadius) ? (e.mode = "战鼓支援", this.moveRegiment(e, t, n, 1.35)) : (e.mode = "接战", e.speedNow = 0);
			return;
		}
		let s = o.reduce((e, n) => this.regimentDistance(n, t) < this.regimentDistance(e, t) ? n : e), c = I(t, s), l = {
			x: P(s.x + Math.cos(c) * 190, r.collisionRadius + 4, g - r.collisionRadius - 4),
			y: P(s.y + Math.sin(c) * 190, r.collisionRadius + 4, _ - r.collisionRadius - 4)
		};
		e.mode = "战鼓支援", F(e, l) > 58 ? this.moveRegiment(e, l, n) : e.speedNow = 0;
	}
	updateHorseArcher(e, t, n) {
		let r = S[e.type];
		if (e.ammo <= 0) {
			if (Qe(e)) {
				e.path = [], e.pathTargetX = e.x, e.pathTargetY = e.y, e.orbitBlockedTime = 0, e.chargeDistance = 0, e.chargeParticipantIds = [], e.chargeResolved = !1, e.breakthroughUntil = 0, e.breakthroughX = void 0, e.breakthroughY = void 0;
				for (let t of this.livingSoldiers(e)) t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [];
			}
			let r = this.targetPointFor(e, t);
			this.updateCavalry(e, t, F(e, r), n);
			return;
		}
		let i = this.effectiveRange(e), a = this.closestThreat(e, t) ?? t, o = this.targetPointFor(e, a), s = this.regimentDistance(e, a), c = this.activeRegiments(e.team === "player" ? "enemy" : "player").filter((t) => this.regimentDistance(e, t) < 420), l = c.some((t, n) => c.some((r, i) => i > n && Math.abs(Ee(I(e, t) - I(e, r))) > Math.PI * .55)), u = s < 185 ? a : t, d = this.targetPointFor(e, u), f = this.regimentDistance(e, u), p = this.escapePoint(e, o, 330, c.length > 1 ? c : [a]), m = Ge(this.map, p, r.collisionRadius) && je(this.map, e, p, r.collisionRadius);
		if (e.brace = !1, s < 92 && !m) {
			e.mode = "弓兵近战", e.desiredFacing = I(e, d);
			let t = r.reach + S[u.type].collisionRadius;
			F(e, d) > t ? this.moveRegiment(e, d, n, 1.08) : e.speedNow = 0;
			return;
		}
		let h = p, v = -8;
		if (s >= 150 && !l) {
			let t = {
				x: u.x,
				y: u.y
			}, n = F(e, t), i = I(t, e), a = (t) => {
				let a = i + t * Math.PI / 2, o = P(270 - n, -125, 125);
				return {
					x: P(e.x + Math.cos(a) * 220 + Math.cos(i) * o, r.collisionRadius + 4, g - r.collisionRadius - 4),
					y: P(e.y + Math.sin(a) * 220 + Math.sin(i) * o, r.collisionRadius + 4, _ - r.collisionRadius - 4)
				};
			}, o = e.orbitDirection === 1 ? -1 : 1, s = [e.orbitDirection, o].map((e) => ({
				direction: e,
				point: a(e)
			})).filter((t) => Ge(this.map, t.point, r.collisionRadius) && je(this.map, e, t.point, r.collisionRadius)), c = S[u.type].shield > 0, l = s[0];
			l && (l.direction !== e.orbitDirection && (e.orbitDirection = l.direction, e.path = []), h = l.point), e.mode = c ? "绕后射击" : "环射", v = -6;
		} else e.mode = "边退边射";
		let y = {
			x: e.x,
			y: e.y
		};
		this.moveRegiment(e, h, n, 1.18);
		let b = F(y, e), x = b > .12 ? v : 0;
		b < .12 ? (e.orbitBlockedTime += n, e.orbitBlockedTime > .38 && (e.orbitDirection = e.orbitDirection === 1 ? -1 : 1, e.orbitBlockedTime = 0, e.path = [])) : e.orbitBlockedTime = Math.max(0, e.orbitBlockedTime - n * 2), e.desiredFacing = I(e, d), e.facing += Ee(e.desiredFacing - e.facing) * Math.min(1, n * 8), e.shotTimer -= n, f <= i && this.hasLineOfSight(e, u) && e.shotTimer <= 0 && this.fireVolley(e, u, x, 1, 8, !0) > 0 && (e.shotTimer = r.reload ?? 1.9);
	}
	updateCavalry(e, t, n, r) {
		let i = S[e.type], a = this.targetPointFor(e, t), o = this.regimentDistance(e, t), s = e.type === "horseArcher" && e.ammo <= 0, c = s ? this.closestThreat(e) ?? t : t, l = this.targetPointFor(e, c), u = this.regimentDistance(e, c), d = s ? 420 : 340, f = s ? 250 : 340, p = s ? 520 : 430;
		if (this.resolveCavalryChargeIfReady(e), e.chargeResolved && e.breakthroughUntil > this.elapsed && e.breakthroughX !== void 0 && e.breakthroughY !== void 0) {
			let t = {
				x: e.breakthroughX,
				y: e.breakthroughY
			};
			e.mode = "凿穿", this.moveRegiment(e, t, r, 1.18), F(e, t) < 48 && (e.breakthroughUntil = 0, e.retreatTimer = Math.max(e.retreatTimer, 1.2));
			return;
		}
		if (e.chargeResolved) {
			if (e.breakthroughUntil = 0, u < d || e.retreatTimer > 0) {
				e.retreatTimer = Math.max(0, e.retreatTimer - r), e.mode = "拉开距离", this.moveRegiment(e, this.escapePoint(e, l, p), r, 1.28);
				return;
			}
			e.chargeResolved = !1, e.chargeParticipantIds = [], e.breakthroughX = void 0, e.breakthroughY = void 0, e.retreatTimer = 0, e.chargeDistance = 0;
			for (let t of this.livingSoldiers(e)) t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [];
		}
		let m = this.livingSoldiers(e), h = m.length ? m.reduce((e, t) => e + rt(t), 0) / m.length : 1, v = e.type === "horseArcher" ? .7 : .62;
		if (!e.chargeResolved && e.chargeParticipantIds.length === 0 && e.chargeDistance < 1 && h < v) {
			let t = e.mode === "拉开距离" && u < d;
			u < (e.mode === "重整" ? f : 340) || t ? (e.mode = "拉开距离", this.moveRegiment(e, this.escapePoint(e, l, p), r, 1.28)) : (e.mode = "重整", e.speedNow = 0);
			return;
		}
		if (e.chargeParticipantIds.length > 0 && o < 210) {
			let t = I(e, a), n = {
				x: P(a.x + Math.cos(t) * 155, i.collisionRadius + 4, g - i.collisionRadius - 4),
				y: P(a.y + Math.sin(t) * 155, i.collisionRadius + 4, _ - i.collisionRadius - 4)
			};
			e.mode = "接战", this.moveRegiment(e, Ge(this.map, n, i.collisionRadius) ? n : a, r, 1.12);
			return;
		}
		if (e.retreatTimer > 0) {
			e.retreatTimer = Math.max(0, e.retreatTimer - r), e.mode = "拉开距离", this.moveRegiment(e, this.escapePoint(e, l, p), r, 1.28);
			return;
		}
		e.retreatTimer = 0, e.mode = o < 50 ? "接战" : "推进", n >= 40 || o < 50 ? this.moveRegiment(e, a, r, 1.08) : e.speedNow = 0;
	}
	terrainSpeed(e, t, n) {
		let r = 1, i = pe(this.map, "ford", e);
		i && (r *= .55), Xe(t) && i && (r *= .78);
		let a = pe(this.map, "marsh", e);
		return a && (r *= .62), Xe(t) && a && (r *= .72), n && (r *= He(this.map, e, n)), r;
	}
	waypointFor(e, t) {
		let n = S[e.type].collisionRadius;
		if (je(this.map, e, t, n)) return e.path = [], t;
		let r = Math.hypot(t.x - e.pathTargetX, t.y - e.pathTargetY) > 140;
		for ((!e.path.length || r) && (e.path = Me(this.map, e, t, n), e.pathTargetX = t.x, e.pathTargetY = t.y); e.path.length > 1 && F(e, e.path[0]) < 30;) e.path.shift();
		return e.path[0] ?? t;
	}
	moveRegiment(e, t, n, r = 1) {
		let i = qe(e), a = this.waypointFor(e, t), o = {
			x: e.x,
			y: e.y
		}, s = I(e, a), c = {
			x: e.x + Math.cos(s) * 24,
			y: e.y + Math.sin(s) * 24
		}, l = this.terrainSpeed(e, e.type, c), u = this.livingSoldiers(e), d = .62 + (u.length ? u.reduce((e, t) => e + rt(t), 0) / u.length : 1) * .38, f = i.speed * r * ye(e.formation) * l * d * this.heroMovementMultiplier(e), p = Math.min(F(e, a), f * n), m = {
			x: e.x + Math.cos(s) * p,
			y: e.y + Math.sin(s) * p
		};
		if (Ge(this.map, m, S[e.type].collisionRadius)) e.x = m.x, e.y = m.y, e.speedNow = f, Xe(e.type) && e.mode === "推进" && (e.chargeDistance += p);
		else {
			let t = S[e.type].collisionRadius, n = {
				x: m.x,
				y: e.y
			}, r = {
				x: e.x,
				y: m.y
			};
			Ge(this.map, n, t) ? (e.x = n.x, e.speedNow = f * .7) : Ge(this.map, r, t) ? (e.y = r.y, e.speedNow = f * .7) : e.speedNow = 0;
		}
		let h = F(o, e), g = F(o, t), _ = F(e, t);
		_ > 45 && (h < .08 || _ >= g - .02) ? e.stuckTime += n : e.stuckTime = Math.max(0, e.stuckTime - n * 2), e.stuckTime > .55 && (e.path = [], e.stuckTime = 0), e.facing += Ee(s - e.facing) * Math.min(1, n * 3.3);
	}
	localWaypointFor(e, t, n) {
		if (je(this.map, e, t, n)) return e.path = [], t;
		let r = Math.hypot(t.x - e.pathTargetX, t.y - e.pathTargetY) > 48;
		for ((!e.path.length && e.stuckTime > .24 && this.elapsed >= e.pathRetryAt || e.path.length && r) && (e.path = Me(this.map, e, t, n), e.pathTargetX = t.x, e.pathTargetY = t.y, e.pathRetryAt = this.elapsed + .65); e.path.length > 1 && F(e, e.path[0]) < n + 14;) e.path.shift();
		if (e.path[0] && je(this.map, e, e.path[0], n)) return e.path[0];
		e.path = [];
		let i = this.map.obstacles.find((r) => Ae(e, t, r, n));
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
		].filter((t) => Ge(this.map, t, n) && je(this.map, e, t, n)).sort((n, r) => F(e, n) + F(n, t) - F(e, r) - F(r, t))[0] ?? t;
	}
	walkableGuardPoint(e, t, n, r) {
		if (Ge(this.map, n, r)) return n;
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
		}))).filter((e) => Ge(this.map, e, r)).sort((t, i) => {
			let a = je(this.map, e, t, r), o = je(this.map, e, i, r);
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
		}))).filter((t) => Ge(this.map, t, n) && je(this.map, e, t, n)).map((r) => {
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
		let i = S[e.type], a = qe(e), o = t ? t.mode === "溃逃" || t.mode === "败退" ? this.survivingSoldiers(t) : this.livingSoldiers(t) : [], s = this.livingSoldiers(e), c = s.find((e) => e.isCommander), l = e.mode === "拉开距离" || e.mode === "边退边射", u = this.assignSoldierTargets(s, o), d = s.reduce((e, t) => ({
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
			let m = mt(e, f), h = F(p, m), g = F(p, d), _ = s.length > 3 && g > 230, v = u.get(p.id) ?? this.nearestSoldier(p, o), y = v ? F(p, v) : Infinity, b = Ye(e.type) && (e.mode === "弓兵近战" || p.ammo <= 0), x = l && !(b && e.type !== "horseArcher"), C = i.reach + (v && t ? S[t.type].collisionRadius : 0);
			if (r && t && v && !_ && y <= C && e.mode !== "重整" && !x && (!Ye(e.type) || b || y < 42)) {
				p.facing = I(p, v), p.attackTimer <= 0 && (this.meleeAttack(e, p, t, v), p.attackTimer = a.attackInterval * this.heroAttackIntervalMultiplier(e) * this.random.between(.82, 1.15), p.stamina = Math.max(0, p.stamina - 4.5 * we), p.lastAttackAt = this.elapsed), p.path = [], p.stuckTime = Math.max(0, p.stuckTime - n * 3), p.velocityX = 0, p.velocityY = 0;
				continue;
			}
			let w = s.reduce((e, t) => t.id !== p.id && F(p, t) < 118 ? e + 1 : e, 0), ee = o.reduce((e, t) => F(p, t) < 132 ? e + 1 : e, 0), T = s.length > 3 && g > 215, te = w < Math.min(2, s.length - 1) || T, E = !!v && y < 145 && (v.hp / v.maxHp < .3 || v.hp <= a.damage * 1.45), ne = Math.max(0, ee - w - 1), D = (e.mode === "接战" || e.mode === "凿穿" || e.mode === "弓兵近战" || e.mode === "追击" ? 82 : 25) + (E ? 105 : 0) - y * .22 - ne * 52, re = h * .28 + (te ? 58 : 0) + ne * 46, ie = r && Xe(e.type) && !e.chargeResolved && (e.mode === "推进" || e.mode === "接战") && (h < 190 || E), O = r && !x && !_ && v && y < (Xe(e.type) ? 260 : 220) && (e.mode === "接战" || e.mode === "凿穿" || e.mode === "弓兵近战" || e.mode === "追击" || ie) && (E || ie || !T && D >= re), ae = s.reduce((e, t) => t.id === p.id || e && F(p, e) <= F(p, t) ? e : t, void 0), oe = c && !p.isCommander ? {
				x: c.x + (m.x - e.x) * .72,
				y: c.y + (m.y - e.y) * .72
			} : void 0, k = c && oe ? this.walkableGuardPoint(p, c, oe, i.collisionRadius) : void 0, A = c ? F(p, c) : 0, se = !!k && (A > 145 || A > 105 && !!(v && F(v, c) > 210)), ce = k || (T ? {
				x: d.x * .68 + m.x * .32,
				y: d.y * .68 + m.y * .32
			} : te && ae && F(p, ae) > 95 ? {
				x: ae.x * .58 + m.x * .42,
				y: ae.y * .58 + m.y * .42
			} : m), le = O && !se ? v : ce, ue = Math.max(h, F(p, ce)), de = O ? 1.48 : _ ? 4.2 : ue > 260 ? 3 : ue > 170 ? 2.3 : ue > 105 ? 1.65 : ue > 65 ? 1.25 : 1, j = this.localWaypointFor(p, le, i.collisionRadius), fe = I(p, j), pe = {
				x: p.x + Math.cos(fe) * 24,
				y: p.y + Math.sin(fe) * 24
			}, me = Math.min(F(p, j), a.speed * it(p) * this.heroMovementMultiplier(e) * this.terrainSpeed(p, e.type, pe) * de * n), he = {
				x: p.x + Math.cos(fe) * me,
				y: p.y + Math.sin(fe) * me
			}, ge = {
				x: p.x,
				y: p.y
			};
			if (Ge(this.map, he, i.collisionRadius)) p.x = he.x, p.y = he.y;
			else {
				let e = {
					x: he.x,
					y: p.y
				}, t = {
					x: p.x,
					y: he.y
				};
				Ge(this.map, e, i.collisionRadius) ? p.x = e.x : Ge(this.map, t, i.collisionRadius) && (p.y = t.y);
			}
			let _e = F(ge, le), ve = F(p, le), M = F(ge, p);
			ve > i.collisionRadius * 1.8 && (M < .08 || ve >= _e - .02) ? p.stuckTime += n : p.stuckTime = Math.max(0, p.stuckTime - n * 2.5);
			let ye = p.stuckTime > .55 && this.nudgeStuckSoldier(p, le, i.collisionRadius), be = ye ? 0 : F(ge, p) / Math.max(n, .001);
			p.velocityX = ye ? 0 : (p.x - ge.x) / Math.max(n, .001), p.velocityY = ye ? 0 : (p.y - ge.y) / Math.max(n, .001), (!Ye(e.type) || Xe(e.type)) && ot(p) && (e.mode === "推进" || e.mode === "移动" || Xe(e.type) && !e.chargeResolved && (e.mode === "接战" || e.mode === "凿穿" || e.ammo > 0 && Qe(e))) && be > 8 ? ((et(e.type) || e.type === "horseArcher" && e.ammo > 0) && p.movingTime <= 0 && p.impactReadyUntil <= this.elapsed && (p.chargeHitIds = []), p.movingTime += n, p.impactSpeed = Math.max(p.impactSpeed, be), p.movingTime >= 3 && (p.impactReadyUntil = this.elapsed + 1.25)) : p.impactReadyUntil <= this.elapsed && (p.movingTime = 0, p.impactSpeed = 0, p.chargeHitIds = []), p.facing = e.facing;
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
		let i = S[e.type], a = S[n.type], o = qe(e);
		if ((!Ye(e.type) || Xe(e.type)) && ot(t) && t.movingTime >= 3 && t.impactReadyUntil >= this.elapsed && t.chargeHitIds.length === 0 && (this.triggerChargeImpact(e, t, n, r), !r.alive)) return;
		let s = I(r, t), c = Math.abs(Ee(s - r.facing)), l = c < Math.PI / 3, u = c > Math.PI * 2 / 3, d = e.type === "heroInfantry" && this.heroSkillActive(e), f = (e.type === "heroInfantry" || e.type === "heroArcher") && this.heroSkillActive(e), p = d ? 100 : Fe(i.accuracy * e.statMultiplier * at(t) + (t.isCommander ? 12 : 0), a.evasion * n.statMultiplier, (u ? 12 : 0) + this.warDrumAccuracyBonus(e, t));
		if (this.random.next() * 100 > p) return;
		let m = Ne((o.damage + this.warDrumDamageBonus(e, t)) * at(t) * (t.isCommander ? i.commanderDamageMultiplier ?? 1 : 1), a.armor * n.statMultiplier, i.armorPierce * e.statMultiplier * (f ? 1.5 : 1) + this.warDrumArmorPierceBonus(e, t)) * Ie(e.type, n.type, e.brace);
		if (m *= Pe(a.shield, l, "melee"), u && Je(e.type) === "greatsword" && (m *= 1.25), m *= this.elevationDamageMultiplier(e, n), this.applyDamage(n, r, m, e, t), et(e.type)) {
			let n = this.regiments.filter((t) => t.team !== e.team).flatMap((e) => this.survivingSoldiers(e).map((t) => ({
				regiment: e,
				soldier: t
			}))).filter((e) => e.soldier.id !== r.id && F(r, e.soldier) <= 64).sort((e, t) => F(r, e.soldier) - F(r, t.soldier)).slice(0, 2);
			for (let r of n) this.applyDamage(r.regiment, r.soldier, m * .3, e, t, I(t, r.soldier), "melee");
		}
	}
	triggerChargeImpact(e, t, n, r) {
		let i = et(e.type), a = $e(e);
		if (t.chargeHitIds.includes(r.id) || !i && t.chargeHitIds.length > 0 || i && t.chargeHitIds.length >= 4) return !1;
		let o = S[e.type], s = t.chargeHitIds.length === 0;
		t.chargeHitIds.push(r.id);
		let c = ze({
			x: t.velocityX,
			y: t.velocityY
		}, {
			x: r.velocityX,
			y: r.velocityY
		}), l = Le(o.mass * (t.isCommander ? 1.2 : 1), c) * Se(e.type, e.formation);
		return s && (t.stamina = Math.max(0, t.stamina - (Ze(e.type) ? 25 : 18) * we)), !a && !i && (t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0), this.applyChargeImpact(e, t, n, r, l, c), i && t.chargeHitIds.length >= 4 && (t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0), !0;
	}
	applyChargeImpact(e, t, n, r, i, a) {
		let o = S[e.type], s = S[n.type], c = I(t, r), l = Math.abs(Ee(I(r, t) - r.facing)), u = Je(n.type) === "spearShield" && n.brace && tt(e.type) && l < Math.PI / 3, d = i * (u ? .35 : 1);
		e.chargeImpacts += 1;
		let f = We(e.type, a) * e.statMultiplier * (u ? .35 : 1);
		f = Ne(f, s.armor * n.statMultiplier, o.armorPierce * .5), f *= this.elevationDamageMultiplier(e, n), this.applyDamage(n, r, f, e, t, c, "charge"), u && this.applyDamage(e, t, 24 * n.statMultiplier, n, r, c + Math.PI, "brace");
		let p = s.collisionRadius * 2 + 10, m = this.survivingSoldiers(n).filter((e) => e.id !== r.id && e.knockedUntil <= this.elapsed && F(e, r) <= p).length, h = Re(n.type, rt(r), u, m, n.formation) * n.statMultiplier, g = r.alive && d >= h;
		if (g) {
			e.knockdowns += 1;
			let t = P(1.05 + (d / Math.max(1, h) - 1) * .75, 1.05, 2.8), n = P((d - h) * 2.4, 45, 180);
			r.knockedUntil = this.elapsed + t, r.knockdownStarted = this.elapsed, r.knockbackX = Math.cos(c) * n, r.knockbackY = Math.sin(c) * n, r.movingTime = 0, r.impactReadyUntil = 0, r.impactSpeed = 0, r.chargeHitIds = [];
		}
		if ($e(e) && this.registerCavalryChargeImpact(e, t, r, d, h, g, u, c), this.elapsed - n.lastChargeShockAt > .65) {
			let t = d * .018 + (et(e.type) ? 9.5 : Ze(e.type) ? 4 : 1.5) + (g ? 2 : 0);
			n.morale = Math.max(0, n.morale - t), n.lastChargeShockAt = this.elapsed;
		}
		this.impacts.push({
			id: ut++,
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
			let t = S[e.type].collisionRadius, r = [
				0,
				.28,
				-.28
			].map((e) => ({
				x: P(n.x + Math.cos(s + e) * 210, t + 4, g - t - 4),
				y: P(n.y + Math.sin(s + e) * 210, t + 4, _ - t - 4)
			})).find((e) => Ge(this.map, e, t));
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
		if (t.isCommander && nt(e.type) && !s) {
			let s = e.soldiers.filter((e) => e.alive && !e.routed && !e.isCommander).sort((e, n) => F(t, e) - F(t, n))[0];
			s && (this.applyDamage(e, s, n * .7, r, i, a, o, !0), n *= .3);
		}
		let c = t.routed;
		r && (n *= this.elevationDefenseMultiplier(r, e));
		let l = Math.max(0, Math.min(t.hp, n));
		if (l <= 0) return;
		r && (r.damageDealt += l), t.hitPulse = 1, t.hitAngle = a ?? (i ? I(i, t) : t.facing), t.hp -= l, e.lastDamageAt = this.elapsed;
		let u = o === "melee" && !Ye(e.type) && (e.mode === "接战" || e.mode === "枪阵"), d = l * .012 * (u ? .45 : 1) * this.warDrumMoraleLossMultiplier(e, t);
		nt(e.type) || (e.morale = Math.max(0, e.morale - d)), c && r && r.morale > 0 && (r.morale = Math.min(r.maxMorale, r.morale + .45));
		let f = t.hp <= 0;
		if (this.damageEffects.push({
			id: dt++,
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
		nt(e.type) || (e.morale = Math.max(0, e.morale - p * (u ? .8 : 1) * this.warDrumMoraleLossMultiplier(e, t))), r && (r.kills += 1, r.morale > 0 && (r.morale = Math.min(r.maxMorale, r.morale + .9))), i && (i.kills += 1);
	}
	fireVolley(e, t, n = 0, r = 1, i = 8, a = !1) {
		let o = this.livingSoldiers(e).filter((e) => e.ammo > 0), s = this.visibleTargetSoldiers(e, t).map((e) => ({
			soldier: e,
			distance: o.reduce((t, n) => Math.min(t, F(n, e)), Infinity)
		})), c = s.reduce((e, t) => Math.min(e, t.distance), Infinity), l = s.filter((e) => e.distance <= c + 82).map((e) => e.soldier);
		if (!o.length || !l.length) return 0;
		let u = a ? o.length : Math.min(i, Math.max(3, Math.ceil(o.length / 3))), d = S[e.type], f = this.elevationModifier(e, t), p = [...o], m = 0;
		for (let i = 0; i < u && p.length; i += 1) {
			let i = Math.floor(this.random.next() * p.length), [a] = p.splice(i, 1), o = [...l].sort((e, t) => F(a, e) - F(a, t)).slice(0, Math.min(3, l.length)), s = o[Math.floor(this.random.next() * o.length)];
			a.attackPulse = 1, a.attackAttempts += 1, a.shotsFired += 1, --a.ammo, a.stamina = Math.max(0, a.stamina - 1.8 * we), a.lastAttackAt = this.elapsed, e.ammo = Math.max(0, e.ammo - 1), m += 1;
			let c = I(a, s), u = d.projectileSpeed ?? 285, h = F(a, s) / u, g = e.type === "skirmisher" && tt(t.type) ? v : 1;
			this.projectiles.push({
				id: lt++,
				team: e.team,
				sourceRegimentId: e.id,
				targetSoldierId: s.id,
				x: a.x,
				y: a.y,
				vx: Math.cos(c) * u,
				vy: Math.sin(c) * u,
				ttl: h,
				damage: (Ke(e.item, "damage", d.rangedDamage ?? 23) * e.statMultiplier + this.warDrumDamageBonus(e, a)) * at(a) * (a.isCommander ? d.commanderDamageMultiplier ?? 1 : 1) * r * g * this.elevationDamageMultiplier(e, t),
				armorPierce: d.armorPierce * e.statMultiplier * (e.type === "heroArcher" && this.heroSkillActive(e) ? 1.5 : 1) + this.warDrumArmorPierceBonus(e, a),
				impactForce: e.type === "skirmisher" ? 110 : 0,
				hit: this.random.next() * 100 <= Fe(d.accuracy * e.statMultiplier * at(a) + (a.isCommander ? 12 : 0), S[t.type].evasion * t.statMultiplier, f + n + this.warDrumAccuracyBonus(e, a) + xe(t.formation)),
				kind: e.type === "skirmisher" ? "javelin" : "arrow"
			});
		}
		return m;
	}
	updateProjectiles(e) {
		for (let t = this.projectiles.length - 1; t >= 0; --t) {
			let n = this.projectiles[t];
			if (n.x += n.vx * e, n.y += n.vy * e, n.ttl -= e, n.ttl > 0) continue;
			let r = this.soldiers.find((e) => e.id === n.targetSoldierId);
			if (r && r.alive && n.hit) {
				let e = this.regiments.find((e) => e.id === r.regimentId), t = this.regiments.find((e) => e.id === n.sourceRegimentId);
				if (e) {
					let i = S[e.type], a = Math.atan2(n.vy, n.vx), o = n.kind === "javelin" && Xe(e.type) && !e.chargeResolved && (e.mode === "推进" || e.mode === "接战" || e.mode === "凿穿" || e.mode === "移动") && this.livingSoldiers(e).some((e) => e.movingTime >= 3 && e.impactReadyUntil >= this.elapsed), s = Math.abs(Ee(a + Math.PI - r.facing)) < Math.PI / 3, c = Ne(n.damage, i.armor * e.statMultiplier, n.armorPierce);
					if (c *= Pe(i.shield, s, "ranged"), this.applyDamage(e, r, c, t, void 0, a, "ranged"), o) {
						e.chargeResolved = !0, e.chargeDistance = 0, e.chargeParticipantIds = [], e.breakthroughUntil = 0, e.breakthroughX = void 0, e.breakthroughY = void 0, e.retreatTimer = Math.max(e.retreatTimer, 1.4), e.mode = "拉开距离", e.speedNow = 0, e.moveOrder = void 0, e.moveOrderArrived = !1, e.path = [];
						for (let t of this.livingSoldiers(e)) t.movingTime = 0, t.impactReadyUntil = 0, t.impactSpeed = 0, t.chargeHitIds = [], t.velocityX = 0, t.velocityY = 0;
					}
					if (n.kind === "javelin" && r.alive) {
						let o = i.collisionRadius * 2 + 10, s = this.survivingSoldiers(e).filter((e) => e.id !== r.id && e.knockedUntil <= this.elapsed && F(e, r) <= o).length, c = Re(e.type, rt(r), e.type === "spearShield" && e.brace, s, e.formation) * e.statMultiplier, l = n.impactForce >= c;
						if (l) {
							t && (t.knockdowns += 1);
							let e = n.impactForce / Math.max(1, c);
							r.knockedUntil = this.elapsed + P(.8 + (e - 1) * .55, .8, 1.65), r.knockdownStarted = this.elapsed;
							let i = P((n.impactForce - c) * 1.35, 32, 105);
							r.knockbackX = Math.cos(a) * i, r.knockbackY = Math.sin(a) * i, r.movingTime = 0, r.impactReadyUntil = 0, r.impactSpeed = 0, r.chargeHitIds = [];
						}
						this.impacts.push({
							id: ut++,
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
			if (nt(t.type)) {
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
			let a = this.activeRegiments(t.team === "player" ? "enemy" : "player").filter((e) => F(t, e) < 125), o = a.filter((e) => e.targetId === t.id && (e.mode === "接战" || e.mode === "追击")).map((e) => I(t, e)), s = this.warDrumMoraleLossMultiplier(t), c = o.some((e) => Math.abs(Ee(e - t.facing)) > Math.PI * .58);
			o.some((e, t) => o.some((n, r) => r > t && Math.abs(Ee(e - n)) > Math.PI * .58)) ? t.morale -= e * 2.4 * s : c && (t.morale -= e * 1.1 * s), i > .6 && (t.morale -= e * i * .8 * s), !a.length && t.speedNow < 8 && this.elapsed - t.lastDamageAt > 4 && (t.morale = Math.min(t.maxMorale, t.morale + e * 2)), t.rallyProtectionUntil > this.elapsed && (t.morale = Math.max(t.morale, t.maxMorale * .22)), t.morale = Math.max(t.morale, this.preRoutMoraleFloor(t, n)), t.morale = Math.max(0, t.morale);
		}
	}
	resolveChargeContacts() {
		let e = new Map(this.regiments.map((e) => [e.id, e])), t = this.soldiers.filter((t) => {
			let n = e.get(t.regimentId);
			return !!(n && (Xe(n.type) || et(n.type)) && !(n.type === "horseArcher" && n.ammo <= 0 && Qe(n)) && !n.chargeResolved && t.alive && !t.routed && t.knockedUntil <= this.elapsed && ot(t) && t.movingTime >= 3 && t.impactReadyUntil >= this.elapsed && t.chargeHitIds.length < (et(n.type) ? 4 : 1));
		}), n = this.soldiers.filter((e) => e.alive && !e.routed), r = [];
		for (let i of t) {
			let t = e.get(i.regimentId), a = S[t.type].collisionRadius;
			for (let o of n) {
				if (o.team === i.team) continue;
				let n = e.get(o.regimentId);
				if (!n) continue;
				let s = (a + S[n.type].collisionRadius) * 1.05;
				Be({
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
			let e = Math.floor(n.x / 40), r = Math.floor(n.y / 40), i = S[this.regiments.find((e) => e.id === n.regimentId).type].collisionRadius;
			for (let a = -1; a <= 1; a += 1) for (let o = -1; o <= 1; o += 1) {
				let s = t.get(`${e + a},${r + o}`) ?? [];
				for (let e of s) {
					if (e.id <= n.id) continue;
					let t = S[this.regiments.find((t) => t.id === e.regimentId).type].collisionRadius, r = e.x - n.x, a = e.y - n.y, o = Math.hypot(r, a);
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
					Ge(this.map, p, i) && (n.x = p.x, n.y = p.y), Ge(this.map, m, t) && (e.x = m.x, e.y = m.y);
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
			let a = mt(e, i);
			return {
				x: t.x + a.x / n.length,
				y: t.y + a.y / n.length
			};
		}, {
			x: 0,
			y: 0
		}), a = r.x - i.x, o = r.y - i.y, s = Math.hypot(a, o), c = Xe(e.type) ? 165 : 125;
		if (s <= c) return;
		let l = Math.min(s - c, qe(e).speed * t * 1.35), u = {
			x: e.x + a / s * l,
			y: e.y + o / s * l
		}, d = S[e.type].collisionRadius;
		if (Ge(this.map, u, d)) {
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
		Ge(this.map, f, d) ? (e.x = f.x, e.path = []) : Ge(this.map, p, d) && (e.y = p.y, e.path = []);
	}
	isOnHill(e) {
		return !!(this.map.hill && Oe(e, this.map.hill));
	}
	highGroundAdvantage(e, t) {
		return Ue(this.map, e, t);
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
		let t = S[e.type].range ?? 0;
		return !Ye(e.type) || !this.map.hill ? t : this.isOnHill(e) ? t * 1.3 : t;
	}
	terrainStatus(e) {
		if (pe(this.map, "bridge", e)) return {
			name: "桥面",
			detail: "正常移速 · 狭窄通道会压缩阵型",
			tone: "neutral"
		};
		if (pe(this.map, "ford", e)) return {
			name: "浅滩减速",
			detail: Xe(e.type) ? "骑兵当前移速约 -57%" : "当前移速 -45%",
			tone: "penalty"
		};
		if (pe(this.map, "marsh", e)) return {
			name: "浅沼减速",
			detail: Xe(e.type) ? "骑兵当前移速约 -55%" : "当前移速 -38%",
			tone: "penalty"
		};
		if (this.isOnHill(e)) {
			let t = {
				x: e.x + Math.cos(e.facing) * 24,
				y: e.y + Math.sin(e.facing) * 24
			}, n = He(this.map, e, t), r = Math.round(Math.abs(n - 1) * 100), i = n < .98 ? `上坡移速 -${r}%` : n > 1.02 ? `下坡移速 +${r}%` : "沿等高线移动";
			return {
				name: n < .98 ? "正在上坡" : n > 1.02 ? "正在下坡" : "高地",
				detail: Ye(e.type) ? `${i} · 射程 +30% · 仅对低地目标获得攻防加成` : `${i} · 仅对低地目标获得攻防加成`,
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
		return [...this.targetableSoldiers(t)].sort((t, n) => F(e, t) - F(e, n)).some((e) => n.some((t) => !this.map.obstacles.some((n) => n.blocksProjectiles && Ae(t, e, n))));
	}
	visibleTargetSoldiers(e, t) {
		let n = this.livingSoldiers(e), r = this.targetableSoldiers(t);
		if (!n.length || !r.length) return [];
		let i = Math.max(1, Math.floor(n.length / 4)), a = n.filter((e, t) => t % i === 0);
		return r.filter((e) => a.some((t) => !this.map.obstacles.some((n) => n.blocksProjectiles && Ae(t, e, n))));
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
			return e + S[t.type].cost * (n / t.soldiers.length);
		}, 0));
	}
	getBattleOverview() {
		let e = (e) => this.regiments.filter((t) => t.team === e).reduce((e, t) => e + S[t.type].cost, 0), t = (e) => Math.round(this.regiments.filter((t) => t.team === e && !t.withdrawn).reduce((e, t) => {
			let n = S[t.type].cost / t.soldiers.length;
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
		let t = S[e.type], n = this.survivingSoldiers(e), r = this.regiments.find((t) => t.id === e.targetId), i = this.terrainStatus(e), a = {
			x: e.x + Math.cos(e.facing) * 24,
			y: e.y + Math.sin(e.facing) * 24
		}, o = qe(e).speed * this.terrainSpeed(e, e.type, a) * this.heroMovementMultiplier(e), s = (e) => e.length ? e.reduce((t, n) => ({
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
		}, u = r ? ze(c, l) : o, d = n.length ? n.reduce((e, t) => e + rt(t), 0) / n.length : 0, f = d >= .8 ? "精力充沛" : d >= .6 ? "尚有余力" : d >= .4 ? "疲惫" : d >= .2 ? "非常疲惫" : "精疲力尽", p = .72 + d * .28, m = this.warDrumSupportCoverage(e), h = 6 * m, g = this.heroSkillActive(e), _ = e.type === "heroInfantry" && g, v = (e.type === "heroInfantry" || e.type === "heroArcher") && g, y = (Ke(e.item, "damage", t.meleeDamage) * e.statMultiplier + 2 * m) * p, b = (t.rangedDamage ? Ke(e.item, "damage", t.rangedDamage) * e.statMultiplier + 2 * m : 0) * p, x = t.armorPierce * e.statMultiplier * (v ? 1.5 : 1) + 2 * m, C = r ? u : u * (.62 + d * .38), w = Math.ceil(n.length / Math.max(1, e.columns)), ee = Math.min(4, Math.max(0, w - 1));
		return {
			regiment: e,
			definition: t,
			alive: n.length,
			max: e.soldiers.length,
			averageHp: n.length ? n.reduce((e, t) => e + t.hp / t.maxHp, 0) / n.length : 0,
			averageStamina: d,
			fatigueName: f,
			effectiveRange: this.effectiveRange(e),
			hitChance: _ ? 100 : Math.round(r ? Fe(t.accuracy * e.statMultiplier * p, S[r.type].evasion * r.statMultiplier, this.elevationModifier(e, r) + (Ye(e.type) ? xe(r.formation) : 0) - (e.type === "horseArcher" && e.speedNow > 1 ? 6 : 0) + h) : t.accuracy * e.statMultiplier * p + h),
			supportAccuracyBonus: h,
			supportCoverage: m,
			targetName: r ? S[r.type].name : "尚未锁定",
			orderedTarget: !!e.orderedTargetId && e.orderedTargetId === e.targetId,
			commanderAlive: n.some((e) => e.isCommander),
			guardCount: n.filter((e) => !e.isCommander).length,
			terrainName: i.name,
			terrainDetail: i.detail,
			terrainTone: i.tone,
			impactReady: n.filter((e) => ot(e) && e.impactReadyUntil > this.elapsed).length,
			impactRelativeSpeed: C,
			impactForce: Le(t.mass, C) * Se(e.type, e.formation),
			impactDamage: We(e.type, C),
			effectiveStability: Re(e.type, d, e.brace, ee, e.formation) * e.statMultiplier,
			rallyProtectionRemaining: Math.max(0, e.rallyProtectionUntil - this.elapsed),
			effectiveMeleeDamage: y,
			effectiveRangedDamage: b,
			effectiveArmorPierce: x,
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
		let n = S[e.type].collisionRadius, r = {
			x: P(t.x, n + 4, g - n - 4),
			y: P(t.y, n + 4, _ - n - 4)
		};
		if (Ge(this.map, r, n)) return r;
		for (let e = 24; e <= 240; e += 24) {
			let i = Array.from({ length: 24 }, (t, i) => {
				let a = i / 24 * Math.PI * 2;
				return {
					x: P(r.x + Math.cos(a) * e, n + 4, g - n - 4),
					y: P(r.y + Math.sin(a) * e, n + 4, _ - n - 4)
				};
			}).filter((e) => Ge(this.map, e, n)).sort((e, n) => F(e, t) - F(n, t));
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
		if (!n || this.phase === "battle" && n.team !== "player" || !M(n.type, t)) return !1;
		let r = n.formation, i = n.columns;
		if (n.formation = t, n.columns = pt(n.type, n.soldiers.length, t), this.phase === "deployment") {
			let e = n.team === "player" ? this.map.playerDeployment : this.map.enemyDeployment, t = S[n.type].collisionRadius, a = [{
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
				}, o = n.soldiers.map((e, t) => mt(a, t));
				return o.every((n) => De(n, e) && Ge(this.map, n, t)) ? {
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
			let a = F(e, t);
			a < 28 && a < r && (n = i, r = a);
		}
		return n;
	}
	obstacleAt(e) {
		for (let t = this.map.obstacles.length - 1; t >= 0; --t) {
			let n = this.map.obstacles[t];
			if (ke(e, n)) return n;
		}
	}
	moveObstacle(e, t) {
		if (this.phase !== "deployment" || !this.options.allowEnemyDeployment) return !1;
		let n = {
			...e,
			x: P(t.x - e.width / 2, 0, g - e.width),
			y: P(t.y - e.height / 2, 0, _ - e.height)
		};
		if (this.map.obstacles.some((t) => t !== e && gt(n, t))) return !1;
		for (let e of this.regiments) {
			let t = S[e.type].collisionRadius;
			if (e.soldiers.some((e) => e.alive && ke(e, n, t))) return !1;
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
		if (!De(t, n)) return !1;
		let r = t.x - e.x, i = t.y - e.y, a = S[e.type].collisionRadius;
		return !!e.soldiers.every((e) => {
			let t = {
				x: e.x + r,
				y: e.y + i
			};
			return De(t, n) && Ge(this.map, t, a);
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
			let i = mt(e, r);
			n.x = i.x, n.y = i.y, n.facing = t;
		});
	}
};
//#endregion
//#region app/game/battlefieldInput.ts
function xt(e) {
	e.preventDefault(), e.stopPropagation();
}
function St(e) {
	return e === 1 || e === 2;
}
function Ct(e, t, n) {
	return e === "touch" && t !== void 0 && n === t;
}
//#endregion
//#region app/game/terrainCanvas.ts
function wt(e, t) {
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
function Tt(e, t, n) {
	if (t.terrain?.length) for (let r of t.terrain) {
		let t = ge(r.shape), i = r.image ? n[r.image] : void 0;
		e.save(), wt(e, r.shape), e.clip(), i && (e.globalAlpha = r.imageOpacity ?? 1, r.imageMode === "world" ? e.drawImage(i, 0, 0, g, _) : e.drawImage(i, t.x, t.y, t.width, t.height)), e.restore();
	}
}
//#endregion
//#region node_modules/react/cjs/react-jsx-runtime.production.js
var Et = /* @__PURE__ */ e(((e) => {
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
})), Dt = /* @__PURE__ */ e(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === ne ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case v: return "Fragment";
				case b: return "Profiler";
				case y: return "StrictMode";
				case w: return "Suspense";
				case ee: return "SuspenseList";
				case E: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case _: return "Portal";
				case S: return e.displayName || "Context";
				case x: return (e._context.displayName || "Context") + ".Consumer";
				case C:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case T: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case te:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === v) return "<>";
			if (typeof e == "object" && e && e.$$typeof === te) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = D.A;
			return e === null ? null : e.getOwner();
		}
		function s() {
			return Error("react-stack-top-frame");
		}
		function c(e) {
			if (re.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function l(e, t) {
			function n() {
				ae || (ae = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function u() {
			var e = t(this.type);
			return oe[e] || (oe[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function d(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: g,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: u
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function f(e, n, i, o, s, u) {
			var f = n.children;
			if (f !== void 0) if (o) if (ie(f)) {
				for (o = 0; o < f.length; o++) p(f[o]);
				Object.freeze && Object.freeze(f);
			} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
			else p(f);
			if (re.call(n, "key")) {
				f = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", se[f + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, f, m, f), se[f + o] = !0);
			}
			if (f = null, i !== void 0 && (r(i), f = "" + i), c(n) && (r(n.key), f = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return f && l(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), d(e, f, i, a(), s, u);
		}
		function p(e) {
			m(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === te && (e._payload.status === "fulfilled" ? m(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function m(e) {
			return typeof e == "object" && !!e && e.$$typeof === g;
		}
		var h = o(), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), S = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), ee = Symbol.for("react.suspense_list"), T = Symbol.for("react.memo"), te = Symbol.for("react.lazy"), E = Symbol.for("react.activity"), ne = Symbol.for("react.client.reference"), D = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = Object.prototype.hasOwnProperty, ie = Array.isArray, O = console.createTask ? console.createTask : function() {
			return null;
		};
		h = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var ae, oe = {}, k = h.react_stack_bottom_frame.bind(h, s)(), A = O(i(s)), se = {};
		e.Fragment = v, e.jsx = function(e, t, n) {
			var r = 1e4 > D.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !1, r ? Error("react-stack-top-frame") : k, r ? O(i(e)) : A);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > D.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !0, r ? Error("react-stack-top-frame") : k, r ? O(i(e)) : A);
		};
	})();
})), L = (/* @__PURE__ */ e(((e, t) => {
	process.env.NODE_ENV === "production" ? t.exports = Et() : t.exports = Dt();
})))(), Ot = .62, kt = 3.2, At = 1.6;
function jt(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.onload = () => t(r), r.onerror = n, r.src = e;
	});
}
function Mt(e, t) {
	return Math.hypot(e.x - t.x, e.y - t.y);
}
function Nt(e, t, n, r, i, a) {
	e.beginPath(), e.roundRect(t, n, r, i, a);
}
var Pt = (0, p.forwardRef)(function({ scenarioKey: e, mapKey: t, playerArmy: n, enemyArmy: r, seed: i, allowEnemyDeployment: a, enemyStatMultiplier: o, onSelection: s, onOverview: c, onEnd: l }, u) {
	let d = (0, p.useRef)(null), f = (0, p.useRef)(void 0), h = (0, p.useRef)({
		x: g / 2,
		y: _ / 2,
		zoom: 1
	}), v = (0, p.useRef)({}), y = (0, p.useRef)(void 0), b = (0, p.useRef)(/* @__PURE__ */ new Set()), x = (0, p.useRef)({
		onSelection: s,
		onOverview: c,
		onEnd: l
	}), C = (0, p.useRef)({
		mapKey: t,
		playerArmy: n,
		enemyArmy: r,
		seed: i,
		allowEnemyDeployment: a,
		enemyStatMultiplier: o
	});
	return x.current = {
		onSelection: s,
		onOverview: c,
		onEnd: l
	}, C.current = {
		mapKey: t,
		playerArmy: n,
		enemyArmy: r,
		seed: i,
		allowEnemyDeployment: a,
		enemyStatMultiplier: o
	}, (0, p.useImperativeHandle)(u, () => ({
		startBattle() {
			f.current?.startBattle();
		},
		clearSelection() {
			let e = f.current;
			e && (e.selectedId = void 0, e.selectedObstacleName = void 0, x.current.onSelection(void 0));
		},
		togglePause() {
			let e = f.current;
			return e ? (e.paused = !e.paused, e.paused) : !1;
		},
		setSpeed(e) {
			f.current && (f.current.speed = e);
		},
		zoomBy(e) {
			let t = h.current;
			t.zoom = Math.max(Ot, Math.min(kt, t.zoom * e));
		},
		toggleInspect() {
			let e = f.current;
			return e ? (e.inspect = !e.inspect, e.inspect) : !1;
		},
		setFormation(e) {
			let t = f.current;
			if (!t?.selectedId) return !1;
			let n = t.setFormation(t.selectedId, e);
			return n && x.current.onSelection(t.getSelection()), n;
		},
		getEngine() {
			return f.current;
		}
	}), []), (0, p.useEffect)(() => {
		let e = C.current, t = new bt({
			mapKey: e.mapKey,
			playerArmy: e.playerArmy,
			enemyArmy: e.enemyArmy,
			seed: e.seed,
			allowEnemyDeployment: e.allowEnemyDeployment,
			enemyStatMultiplier: e.enemyStatMultiplier,
			onEnd: (e) => x.current.onEnd(e)
		});
		f.current = t, h.current = {
			x: g / 2,
			y: _ / 2,
			zoom: 1
		}, x.current.onSelection(void 0), x.current.onOverview(t.getBattleOverview());
		let n = [...new Set([
			E[e.mapKey].image,
			...Object.values(S).map((e) => e.image),
			...E[e.mapKey].obstacles.map((e) => e.image),
			...A(E[e.mapKey]).flatMap((e) => e.image ? [e.image] : []),
			m("tokens/arrow.png"),
			m("tokens/javelin.png")
		])], r = !1;
		return Promise.all(n.map(async (e) => [e, await jt(e)])).then((e) => {
			r || (v.current = Object.fromEntries(e));
		}).catch(() => {}), () => {
			r = !0;
		};
	}, [e]), (0, p.useEffect)(() => {
		let e = d.current;
		if (!e) return;
		let t = e.getContext("2d");
		if (!t) return;
		let n = 0, r = performance.now(), i = 0, a = 1, o = 1, s = 1, c = 0, l = !1, u = () => {
			let n = e.getBoundingClientRect(), r = Math.min(2, window.devicePixelRatio || 1);
			a = Math.max(1, n.width), o = Math.max(1, n.height);
			let i = Math.round(a * r), c = Math.round(o * r);
			(e.width !== i || e.height !== c) && (e.width = i, e.height = c), t.setTransform(r, 0, 0, r, 0, 0), s = Math.min(a / g, o / _), l ||= (a <= 620 && (h.current.zoom = Math.max(h.current.zoom, At)), !0);
		}, p = new ResizeObserver(() => {
			c ||= requestAnimationFrame(() => {
				c = 0, u();
			});
		});
		p.observe(e), u();
		let w = (t, n) => {
			let r = e.getBoundingClientRect(), i = h.current, c = s * i.zoom;
			return {
				x: i.x + (t - r.left - a / 2) / c,
				y: i.y + (n - r.top - o / 2) / c
			};
		}, ee = (e) => {
			let t = b.current, n = h.current, r = 440 * e / n.zoom;
			(t.has("w") || t.has("arrowup")) && (n.y -= r), (t.has("s") || t.has("arrowdown")) && (n.y += r), (t.has("a") || t.has("arrowleft")) && (n.x -= r), (t.has("d") || t.has("arrowright")) && (n.x += r), n.x = Math.max(0, Math.min(g, n.x)), n.y = Math.max(0, Math.min(_, n.y));
		}, T = (e, n) => {
			t.save(), t.lineWidth = 3, t.setLineDash([12, 8]);
			for (let e of A(n)) t.fillStyle = e.kind === "water" ? "rgba(39, 116, 171, .18)" : e.kind === "bridge" ? "rgba(229, 187, 89, .24)" : e.kind === "marsh" ? "rgba(129, 126, 66, .24)" : "rgba(118, 197, 211, .24)", t.strokeStyle = e.kind === "water" ? "rgba(30, 83, 123, .82)" : e.kind === "bridge" ? "#89621d" : e.kind === "marsh" ? "#6f6a36" : "#3e7881", wt(t, e.shape), t.fill(), t.stroke();
			n.hill && (t.beginPath(), t.ellipse(n.hill.x, n.hill.y, n.hill.radiusX, n.hill.radiusY, 0, 0, Math.PI * 2), t.fillStyle = "rgba(186, 142, 43, .11)", t.strokeStyle = "#946f21", t.fill(), t.stroke()), t.restore();
			let r = e.regiments.find((t) => t.id === e.selectedId);
			if (r) {
				let n = e.formationBounds(r);
				t.save(), t.strokeStyle = r.team === "player" ? "#225eaa" : "#a3362a", t.lineWidth = 3, t.setLineDash([9, 7]), t.strokeRect(n.x, n.y, n.width, n.height), t.restore();
			}
		}, te = (e) => {
			t.save(), t.textAlign = "center", t.font = "700 24px \"KaiTi\", \"STKaiti\", serif", e.hill && (t.fillStyle = "rgba(205, 158, 45, .07)", t.strokeStyle = "rgba(133, 93, 27, .42)", t.lineWidth = 2, t.setLineDash([18, 13]), t.beginPath(), t.ellipse(e.hill.x, e.hill.y, e.hill.radiusX, e.hill.radiusY, 0, 0, Math.PI * 2), t.fill(), t.stroke(), t.setLineDash([]), t.fillStyle = "rgba(103, 70, 20, .82)", t.fillText("坡地 · 上坡慢 / 下坡快 · 高打低 ↑", e.hill.x, e.hill.y - e.hill.radiusY + 34));
			for (let n of A(e).filter((e) => e.kind === "ford" || e.kind === "marsh")) {
				let e = ge(n.shape);
				t.fillStyle = n.kind === "marsh" ? "rgba(118, 113, 55, .08)" : "rgba(41, 132, 158, .08)", wt(t, n.shape), t.fill(), t.fillStyle = n.kind === "marsh" ? "rgba(91, 83, 37, .82)" : "rgba(34, 91, 107, .82)", t.fillText(n.kind === "marsh" ? "浅沼 · 移速 ↓" : "浅滩 · 移速 ↓", e.x + e.width / 2, e.y + 38);
			}
			t.restore();
		}, E = (e, n) => {
			for (let r of n.obstacles) {
				let n = v.current[r.image];
				n && t.drawImage(n, r.sprite.x, r.sprite.y, r.sprite.width, r.sprite.height, r.x, r.y, r.width, r.height);
				let i = e.phase === "deployment" && e.selectedObstacleName === r.name;
				(e.inspect || i) && (t.save(), t.strokeStyle = i ? "#e9a526" : "rgba(126, 50, 34, .88)", t.fillStyle = i ? "#9a6414" : "rgba(126, 50, 34, .78)", t.lineWidth = i ? 5 : 3, t.setLineDash([12, 8]), r.collisionShape === "ellipse" ? (t.beginPath(), t.ellipse(r.x + r.width / 2, r.y + r.height / 2, r.width / 2, r.height / 2, 0, 0, Math.PI * 2), t.stroke()) : t.strokeRect(r.x, r.y, r.width, r.height), t.setLineDash([]), t.font = "700 18px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.fillText(r.name, r.x + r.width / 2, r.y - 9), t.restore());
			}
		}, ne = (e) => {
			if (e.phase !== "deployment") return;
			let n = e.map;
			t.save(), t.fillStyle = "rgba(41, 100, 172, .08)", t.strokeStyle = "rgba(41, 100, 172, .65)", t.lineWidth = 3, t.setLineDash([16, 10]), t.fillRect(n.playerDeployment.x, n.playerDeployment.y, n.playerDeployment.width, n.playerDeployment.height), t.strokeRect(n.playerDeployment.x, n.playerDeployment.y, n.playerDeployment.width, n.playerDeployment.height), t.fillStyle = "rgba(176, 53, 42, .07)", t.strokeStyle = "rgba(176, 53, 42, .62)", t.fillRect(n.enemyDeployment.x, n.enemyDeployment.y, n.enemyDeployment.width, n.enemyDeployment.height), t.strokeRect(n.enemyDeployment.x, n.enemyDeployment.y, n.enemyDeployment.width, n.enemyDeployment.height), t.restore();
		}, D = (e) => {
			let n = v.current[m("tokens/arrow.png")], r = v.current[m("tokens/javelin.png")];
			for (let i of e.projectiles) {
				t.save(), t.translate(i.x, i.y), t.rotate(Math.atan2(i.vy, i.vx)), e.inspect && (t.strokeStyle = i.team === "player" ? "rgba(36, 101, 172, .45)" : "rgba(181, 66, 50, .45)", t.lineWidth = 2, t.beginPath(), t.moveTo(-38, 0), t.lineTo(-11, 0), t.stroke());
				let a = i.kind === "javelin" ? r : n;
				if (a) {
					let e = i.kind === "javelin" ? 34 : 26, n = i.kind === "javelin" ? 8 : 5;
					t.drawImage(a, -e / 2, -n / 2, e, n);
				} else t.strokeStyle = "#26211d", t.lineWidth = 2, t.beginPath(), t.moveTo(-10, 0), t.lineTo(10, 0), t.stroke();
				t.restore();
			}
		}, re = (e) => {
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
		}, ie = (e) => {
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
		}, O = (e) => {
			let n = e.notices.slice(-2);
			for (let e = 0; e < n.length; e += 1) {
				let r = n[e], i = Math.max(0, r.ttl / r.maxTtl), o = Math.max(1, Math.min(520, a - 28)), s = (a - o) / 2, c = 18 + e * 48;
				t.save(), t.globalAlpha = Math.min(1, i * 2.2), t.fillStyle = "rgba(255, 244, 194, .94)", t.strokeStyle = r.team === "player" ? "#286aa4" : "#a64232", t.lineWidth = 3, Nt(t, s, c, o, 42, 8), t.fill(), t.stroke(), t.fillStyle = "#604316", t.font = "900 19px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "middle", t.fillText(r.text, a / 2, c + 42 / 2), t.restore();
			}
		}, ae = (e) => {
			for (let n of e.regiments) {
				if (n.withdrawn || !n.soldiers.filter((e) => e.alive).length) continue;
				let r = n.morale / n.maxMorale, i = S[n.type].heroSkill, a = "", o = "#8b5f24";
				if (i && n.skillActiveUntil > e.elapsed ? (a = `${i.name}！${Math.ceil(n.skillActiveUntil - e.elapsed)} 秒`, o = "#9a5b13") : n.heroFrenzy ? (a = "主帅阵亡 · 亲卫狂暴！", o = "#a52f24") : n.mode === "败退" ? (a = "全军败退！", o = "#76261f") : n.mode === "溃逃" ? (a = n.rallyProgress > 0 ? `溃逃 · 重整 ${Math.round(n.rallyProgress / 4.5 * 100)}%` : "溃逃！", o = "#a22f28") : n.mode === "重整" ? (a = "重整旗鼓", o = "#397245") : r <= .3 ? (a = "濒临溃败", o = "#a22f28") : r <= .55 && (a = "动摇"), !a) continue;
				let s = e.formationBounds(n), c = n.x, l = s.y - 27;
				t.save(), t.font = "900 20px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "middle", t.lineWidth = 5, t.lineJoin = "round", t.strokeStyle = "rgba(255, 247, 218, .94)", t.strokeText(a, c, l), t.fillStyle = o, t.fillText(a, c, l), t.restore();
			}
		}, oe = (e) => {
			for (let n of e.regiments) {
				if (n.withdrawn) continue;
				let r = n.soldiers.filter((e) => e.alive);
				if (!r.length) continue;
				let i = r.reduce((e, t) => e + t.stamina / t.maxStamina, 0) / r.length, a = e.formationBounds(n), o = n.x - 62 / 2, s = a.y - 14;
				t.save(), t.fillStyle = "rgba(48, 40, 29, .55)", Nt(t, o, s, 62, 6, 3), t.fill(), t.fillStyle = i > .6 ? "#79a94f" : i > .3 ? "#d59a39" : "#b64a36", Nt(t, o, s, 62 * Math.max(0, i), 6, 3), t.fill(), t.strokeStyle = "rgba(255, 246, 214, .82)", t.lineWidth = 1, Nt(t, o, s, 62, 6, 3), t.stroke(), t.restore();
			}
		}, k = (e) => {
			let n = e.getSelection(), r = [...e.soldiers].sort((e, t) => e.y - t.y);
			for (let n of r) {
				let r = e.regiments.find((e) => e.id === n.regimentId);
				if (!r || r.withdrawn) continue;
				let i = S[r.type], a = n.isCommander ? i.image : S[i.baseType].image, o = v.current[a], s = i.baseType === "cavalry" || i.baseType === "horseArcher", c = i.baseType === "warElephant", l = n.isCommander ? 1.28 : 1, u = (c ? 64 : s ? 35 : 22) * l, d = (c ? 72 : s ? 43 : 36) * l, f = r.id === e.selectedId, p = r.team === "player" ? "#2465ac" : "#b54232", m = n.attackPulse > 0 ? Math.sin((1 - n.attackPulse) * Math.PI) * 9 : 0, h = n.hitPulse > 0 ? Math.sin((1 - n.hitPulse) * Math.PI * 5) * 3.5 : 0;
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
				if (t.fillStyle = "rgba(30, 24, 17, .18)", t.beginPath(), t.ellipse(2, d / 2 - 1, u * .48, 4, 0, 0, Math.PI * 2), t.fill(), f && (t.strokeStyle = "#f4bd3e", t.lineWidth = 4, Nt(t, -u / 2 - 3, -d / 2 - 3, u + 6, d + 6, 4), t.stroke()), t.strokeStyle = p, t.lineWidth = 2.5, Nt(t, -u / 2, -d / 2, u, d, 3), t.stroke(), o ? t.drawImage(o, -u / 2, -d / 2, u, d) : (t.fillStyle = "#f3ead1", t.fillRect(-u / 2, -d / 2, u, d)), n.hitPulse > 0 && (t.fillStyle = `rgba(188, 48, 38, ${n.hitPulse * .35})`, Nt(t, -u / 2, -d / 2, u, d, 3), t.fill()), e.hasWarDrumSupport(r, n)) {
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
					t.fillStyle = n.terrainTone === "penalty" ? "rgba(216, 237, 240, .94)" : "rgba(255, 241, 190, .94)", t.strokeStyle = n.terrainTone === "penalty" ? "#3e7881" : "#946f21", t.lineWidth = 2, t.setLineDash([]), Nt(t, s, c, o, 30, 6), t.fill(), t.stroke(), t.fillStyle = "#3c3024", t.textAlign = "center", t.textBaseline = "middle", t.fillText(a, r.x, c + 15, o - 14);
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
						let r = mt(n, e), a = i.collisionRadius * .58;
						t.strokeRect(r.x - a, r.y - a, a * 2, a * 2);
					}
					t.globalAlpha = 1, t.fillStyle = "#235b91", t.font = "900 18px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "bottom", t.fillText(r.moveOrderArrived ? "坚守地点" : "移动到此", e.x, e.y - 36);
				}
				if (s && r.orderedTargetId === s.id && (t.strokeStyle = "#d07b24", t.lineWidth = 4, t.setLineDash([14, 9]), t.beginPath(), t.moveTo(r.x, r.y), t.lineTo(s.x, s.y), t.stroke(), t.setLineDash([]), t.beginPath(), t.arc(s.x, s.y, 34, 0, Math.PI * 2), t.stroke(), t.fillStyle = "#8f3d24", t.font = "900 18px \"KaiTi\", \"STKaiti\", serif", t.textAlign = "center", t.textBaseline = "bottom", t.fillText("攻击目标", s.x, s.y - 38)), e.phase === "deployment") {
					let e = Te(r);
					t.strokeStyle = "#f0a728", t.fillStyle = "#fff2b9", t.lineWidth = 4, t.setLineDash([]), t.beginPath(), t.moveTo(r.x, r.y), t.lineTo(e.x, e.y), t.stroke(), t.beginPath(), t.arc(e.x, e.y, 12, 0, Math.PI * 2), t.fill(), t.stroke();
				}
				t.restore();
			}
		}, se = (c) => {
			let l = Math.min(.05, (c - r) / 1e3);
			r = c;
			let u = f.current;
			u && (ee(l), u.update(l)), t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, e.width, e.height);
			let d = e.width / a;
			if (t.setTransform(d, 0, 0, d, 0, 0), t.fillStyle = "#c8b78f", t.fillRect(0, 0, a, o), u) {
				let e = h.current, n = s * e.zoom;
				t.save(), t.translate(a / 2, o / 2), t.scale(n, n), t.translate(-e.x, -e.y);
				let r = v.current[u.map.image];
				r ? t.drawImage(r, 0, 0, g, _) : (t.fillStyle = "#f3ead2", t.fillRect(0, 0, g, _)), Tt(t, u.map, v.current), te(u.map), E(u, u.map), ne(u), u.inspect && T(u, u.map), D(u), k(u), oe(u), re(u), ie(u), ae(u), t.restore(), O(u), c - i > 160 && (x.current.onSelection(u.getSelection()), x.current.onOverview(u.getBattleOverview()), i = c);
			}
			n = requestAnimationFrame(se);
		}, ce = (t) => {
			let n = f.current;
			if (!n) return;
			try {
				e.setPointerCapture(t.pointerId);
			} catch {}
			let r = w(t.clientX, t.clientY), i = n.regiments.find((e) => e.id === n.selectedId);
			if (t.button === 2 && n.phase === "battle") {
				if (xt(t), i?.team === "player") {
					let e = n.regimentAt(r, "enemy");
					e?.team === "enemy" && n.issueAttackOrder(i.id, e.id) ? n.selectedId = i.id : n.issueMoveOrder(i.id, r), x.current.onSelection(n.getSelection());
				}
				return;
			}
			if (t.pointerType === "touch" && n.phase === "battle") {
				xt(t), y.current = {
					type: "touch-camera",
					lastX: t.clientX,
					lastY: t.clientY,
					startX: t.clientX,
					startY: t.clientY,
					moved: !1
				};
				return;
			}
			if (St(t.button)) {
				xt(t), y.current = {
					type: "camera",
					lastX: t.clientX,
					lastY: t.clientY
				};
				return;
			}
			let a = n.phase === "deployment" && !C.current.allowEnemyDeployment ? "player" : void 0;
			if (n.phase === "deployment" && i && (!a || i.team === a) && Mt(r, Te(i)) < 28 / h.current.zoom) {
				y.current = {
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
					n.selectedId = void 0, n.selectedObstacleName = e.name, x.current.onSelection(void 0), y.current = {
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
					xt(t), y.current = {
						type: "touch-camera",
						lastX: t.clientX,
						lastY: t.clientY,
						startX: t.clientX,
						startY: t.clientY,
						moved: !1
					};
					return;
				}
				n.selectedId = void 0, n.selectedObstacleName = void 0, x.current.onSelection(void 0);
				return;
			}
			if (n.phase === "battle" && i?.team === "player" && o.team === "enemy" && n.issueAttackOrder(i.id, o.id)) {
				n.selectedId = i.id, x.current.onSelection(n.getSelection());
				return;
			}
			n.selectedObstacleName = void 0, n.selectedId = o.id, x.current.onSelection(n.getSelection()), n.phase === "deployment" && (y.current = {
				type: "formation",
				regiment: o,
				lastX: t.clientX,
				lastY: t.clientY
			});
		}, le = (e) => {
			let t = f.current, n = y.current;
			if (!t || !n) return;
			if (n.type === "camera" || n.type === "touch-camera") {
				if (xt(e), n.type === "touch-camera" && !n.moved && (n.moved = Math.hypot(e.clientX - (n.startX ?? e.clientX), e.clientY - (n.startY ?? e.clientY)) >= 8, !n.moved)) return;
				let t = h.current, r = s * t.zoom;
				t.x -= (e.clientX - n.lastX) / r, t.y -= (e.clientY - n.lastY) / r, t.x = Math.max(0, Math.min(g, t.x)), t.y = Math.max(0, Math.min(_, t.y)), n.lastX = e.clientX, n.lastY = e.clientY;
				return;
			}
			let r = w(e.clientX, e.clientY);
			if (n.type === "obstacle") {
				n.obstacle && t.moveObstacle(n.obstacle, r);
				return;
			}
			n.regiment && (n.type === "formation" ? t.moveFormation(n.regiment, r) : t.rotateFormation(n.regiment, Math.atan2(r.y - n.regiment.y, r.x - n.regiment.x)), x.current.onSelection(t.getSelection()));
		}, ue = (e) => {
			let t = y.current;
			if ((t?.type === "camera" || t?.type === "touch-camera") && xt(e), e.type === "pointerup" && t?.type === "touch-camera" && !t.moved) {
				let t = f.current;
				if (t) {
					let n = w(e.clientX, e.clientY), r = t.regiments.find((e) => e.id === t.selectedId), i = t.phase === "deployment" && !C.current.allowEnemyDeployment ? "player" : void 0, a = t.regimentAt(n, i);
					Ct(e.pointerType, r?.id, a?.id) ? (t.selectedId = void 0, t.selectedObstacleName = void 0) : t.phase === "battle" && r?.team === "player" && a?.team === "enemy" && t.issueAttackOrder(r.id, a.id) ? t.selectedId = r.id : a ? t.selectedId = a.id : t.phase === "battle" && r?.team === "player" ? t.issueMoveOrder(r.id, n) : (t.selectedId = void 0, t.selectedObstacleName = void 0), x.current.onSelection(t.getSelection());
				}
			}
			y.current = void 0;
		}, de = (e) => {
			xt(e);
			let t = h.current;
			t.zoom = Math.max(Ot, Math.min(kt, t.zoom * Math.exp(-e.deltaY * .0012)));
		}, j = (e) => {
			St(e.button) && xt(e);
		}, fe = (e) => {
			xt(e);
		}, pe = (e) => {
			let t = e.key.toLowerCase();
			b.current.add(t), e.code === "Space" && (e.preventDefault(), f.current?.phase === "battle" && (f.current.paused = !f.current.paused)), t === "i" && f.current && (f.current.inspect = !f.current.inspect);
		}, me = (e) => {
			b.current.delete(e.key.toLowerCase());
		};
		return e.addEventListener("pointerdown", ce), e.addEventListener("pointermove", le), e.addEventListener("pointerup", ue), e.addEventListener("pointercancel", ue), e.addEventListener("wheel", de, { passive: !1 }), e.addEventListener("mousedown", j), e.addEventListener("auxclick", j), e.addEventListener("contextmenu", fe), window.addEventListener("keydown", pe), window.addEventListener("keyup", me), n = requestAnimationFrame(se), () => {
			cancelAnimationFrame(n), c && cancelAnimationFrame(c), p.disconnect(), e.removeEventListener("pointerdown", ce), e.removeEventListener("pointermove", le), e.removeEventListener("pointerup", ue), e.removeEventListener("pointercancel", ue), e.removeEventListener("wheel", de), e.removeEventListener("mousedown", j), e.removeEventListener("auxclick", j), e.removeEventListener("contextmenu", fe), window.removeEventListener("keydown", pe), window.removeEventListener("keyup", me);
		};
	}, [e]), /* @__PURE__ */ (0, L.jsx)("canvas", {
		ref: d,
		className: "battle-canvas",
		"aria-label": "纸上军阵战场",
		onPointerDown: (e) => e.currentTarget.focus(),
		tabIndex: 0
	});
});
//#endregion
//#region app/game/PaperWarGame.tsx
function Ft(e) {
	return new Promise((t, n) => {
		let r = new Image();
		r.onload = () => t(r), r.onerror = n, r.src = e;
	});
}
function It({ mapKey: e }) {
	let t = (0, p.useRef)(null);
	return (0, p.useEffect)(() => {
		let n = E[e], r = [...new Set([n.image, ...A(n).flatMap((e) => e.image ? [e.image] : [])])], i = !1;
		return Promise.all(r.map(async (e) => [e, await Ft(e)])).then((e) => {
			if (i || !t.current) return;
			let r = t.current.getContext("2d");
			if (!r) return;
			let a = Object.fromEntries(e);
			r.clearRect(0, 0, t.current.width, t.current.height), r.save(), r.scale(t.current.width / g, t.current.height / _), r.drawImage(a[n.image], 0, 0, g, _), Tt(r, n, a), r.restore();
		}).catch(() => {}), () => {
			i = !0;
		};
	}, [e]), /* @__PURE__ */ (0, L.jsx)("canvas", {
		ref: t,
		width: 800,
		height: 450,
		"aria-hidden": "true"
	});
}
function Lt({ overview: e }) {
	let t = e.player + e.enemy, n = t > 0 ? e.player / t * 100 : 50, r = 100 - n, i = e.playerInitial ? Math.round(e.player / e.playerInitial * 100) : 0, a = e.enemyInitial ? Math.round(e.enemy / e.enemyInitial * 100) : 0;
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "battle-power",
		"aria-label": `总军力：蓝方 ${e.player}，红方 ${e.enemy}`,
		children: [/* @__PURE__ */ (0, L.jsxs)("div", {
			className: "battle-power__labels",
			children: [
				/* @__PURE__ */ (0, L.jsxs)("strong", {
					className: "battle-power__player",
					children: [
						"蓝方 ",
						e.player.toLocaleString("zh-CN"),
						/* @__PURE__ */ (0, L.jsxs)("small", { children: [i, "%"] })
					]
				}),
				/* @__PURE__ */ (0, L.jsx)("span", { children: "总军力" }),
				/* @__PURE__ */ (0, L.jsxs)("strong", {
					className: "battle-power__enemy",
					children: [
						/* @__PURE__ */ (0, L.jsxs)("small", { children: [a, "%"] }),
						"红方 ",
						e.enemy.toLocaleString("zh-CN")
					]
				})
			]
		}), /* @__PURE__ */ (0, L.jsxs)("div", {
			className: "battle-power__track",
			children: [/* @__PURE__ */ (0, L.jsx)("i", { style: { width: `${n}%` } }), /* @__PURE__ */ (0, L.jsx)("b", { style: { width: `${r}%` } })]
		})]
	});
}
var Rt = [
	"hill",
	"river",
	"pinePass",
	"village",
	"doubleBridge",
	"ruinField",
	"hill",
	"village"
], zt = {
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
}, Bt = {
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
function Vt(e) {
	return `${Math.floor(e / 60)}:${Math.floor(e % 60).toString().padStart(2, "0")}`;
}
function Ht(e) {
	return { ...e };
}
function Ut(e) {
	return x.reduce((t, n) => t + e[n] * S[n].cost, 0);
}
function Wt({ player: e, enemy: t }) {
	let n = e + t, r = n > 0 ? e / n * 100 : 50, i = 100 - r, a = Math.abs(e - t), o = a === 0 ? n === 0 ? "双方尚未配置军团" : "双方军力相同" : `${e > t ? "玩家" : "电脑"}领先 ${a.toLocaleString("zh-CN")}`;
	return /* @__PURE__ */ (0, L.jsxs)("section", {
		className: "setup-power",
		"aria-label": `军力对比：玩家 ${e}，电脑 ${t}`,
		children: [
			/* @__PURE__ */ (0, L.jsxs)("header", { children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("p", {
				className: "eyebrow",
				children: "实时统计 · 按兵种费用计算"
			}), /* @__PURE__ */ (0, L.jsx)("h2", { children: "军力对比" })] }), /* @__PURE__ */ (0, L.jsx)("span", { children: o })] }),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "setup-power__labels",
				children: [/* @__PURE__ */ (0, L.jsxs)("strong", {
					className: "setup-power__player",
					children: ["玩家 ", /* @__PURE__ */ (0, L.jsx)("b", { children: e.toLocaleString("zh-CN") })]
				}), /* @__PURE__ */ (0, L.jsxs)("strong", {
					className: "setup-power__enemy",
					children: ["电脑 ", /* @__PURE__ */ (0, L.jsx)("b", { children: t.toLocaleString("zh-CN") })]
				})]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "setup-power__track",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, L.jsx)("i", { style: { width: `${r}%` } }), /* @__PURE__ */ (0, L.jsx)("b", { style: { width: `${i}%` } })]
			})
		]
	});
}
function Gt({ type: e, id: t }) {
	let n = S[e], r = [
		n.heroSkill?.name,
		n.passiveSkill?.name,
		...n.traits.map((e) => e.name)
	].filter(Boolean);
	return /* @__PURE__ */ (0, L.jsxs)("aside", {
		className: "unit-config-tooltip",
		id: t,
		role: "tooltip",
		children: [
			/* @__PURE__ */ (0, L.jsxs)("header", { children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("b", { children: n.name }), /* @__PURE__ */ (0, L.jsx)("small", { children: n.subtitle })] }), /* @__PURE__ */ (0, L.jsxs)("strong", { children: [n.cost, " 军力/队"] })] }),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "unit-config-tooltip__stats",
				children: [
					/* @__PURE__ */ (0, L.jsxs)("span", { children: ["兵力 ", /* @__PURE__ */ (0, L.jsx)("b", { children: n.soldiers })] }),
					/* @__PURE__ */ (0, L.jsxs)("span", { children: ["生命 ", /* @__PURE__ */ (0, L.jsx)("b", { children: n.health })] }),
					/* @__PURE__ */ (0, L.jsxs)("span", { children: ["护甲 ", /* @__PURE__ */ (0, L.jsx)("b", { children: n.armor })] }),
					/* @__PURE__ */ (0, L.jsxs)("span", { children: ["近伤 ", /* @__PURE__ */ (0, L.jsx)("b", { children: n.meleeDamage })] }),
					/* @__PURE__ */ (0, L.jsxs)("span", { children: ["穿甲 ", /* @__PURE__ */ (0, L.jsx)("b", { children: n.armorPierce })] }),
					/* @__PURE__ */ (0, L.jsxs)("span", { children: ["速度 ", /* @__PURE__ */ (0, L.jsx)("b", { children: n.speed })] }),
					n.rangedDamage ? /* @__PURE__ */ (0, L.jsxs)("span", { children: ["远伤 ", /* @__PURE__ */ (0, L.jsx)("b", { children: n.rangedDamage })] }) : null,
					n.range ? /* @__PURE__ */ (0, L.jsxs)("span", { children: ["射程 ", /* @__PURE__ */ (0, L.jsx)("b", { children: n.range })] }) : null
				]
			}),
			/* @__PURE__ */ (0, L.jsx)("p", { children: n.ai }),
			/* @__PURE__ */ (0, L.jsxs)("small", { children: ["技能：", r.join(" · ")] })
		]
	});
}
function Kt({ label: e, value: t, tone: n, help: r }) {
	return /* @__PURE__ */ (0, L.jsxs)("span", {
		className: `stat-pill ${n ? `stat-pill--${n}` : ""} ${r ? "stat-help" : ""}`,
		tabIndex: r ? 0 : void 0,
		children: [
			/* @__PURE__ */ (0, L.jsx)("small", { children: e }),
			/* @__PURE__ */ (0, L.jsx)("strong", { children: t }),
			r ? /* @__PURE__ */ (0, L.jsx)("span", {
				className: "stat-tooltip",
				role: "tooltip",
				children: r
			}) : null
		]
	});
}
function qt({ label: e, value: t, help: n }) {
	return /* @__PURE__ */ (0, L.jsxs)("span", {
		className: "stat-help",
		tabIndex: 0,
		children: [
			e,
			" ",
			/* @__PURE__ */ (0, L.jsx)("b", { children: t }),
			/* @__PURE__ */ (0, L.jsx)("span", {
				className: "stat-tooltip",
				role: "tooltip",
				children: n
			})
		]
	});
}
function Jt({ type: e, action: t, disabled: n, actionLabel: r, compact: i = !1 }) {
	let a = S[e];
	return /* @__PURE__ */ (0, L.jsxs)("article", {
		className: `unit-card ${i ? "unit-card--compact" : ""}`,
		children: [
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "unit-card__head",
				children: [/* @__PURE__ */ (0, L.jsx)("img", {
					src: a.image,
					alt: ""
				}), /* @__PURE__ */ (0, L.jsxs)("div", { children: [
					/* @__PURE__ */ (0, L.jsx)("p", {
						className: "eyebrow",
						children: a.subtitle
					}),
					/* @__PURE__ */ (0, L.jsx)("h3", { children: a.name }),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "unit-cost",
						children: [/* @__PURE__ */ (0, L.jsxs)("span", { children: [a.soldiers, " 人"] }), /* @__PURE__ */ (0, L.jsx)("b", { children: a.cost })]
					})
				] })]
			}),
			!i && /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "stat-grid",
					children: [
						/* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "生命",
							value: a.health,
							help: "每名普通士兵的基础生命。降到 0 时该士兵阵亡；主帅会再乘专属生命倍率。"
						}),
						/* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "护甲",
							value: a.armor,
							help: "有效护甲=max(0，护甲−敌方穿甲)；减伤后伤害=原始伤害×100÷(有效护甲+100)。"
						}),
						/* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "命中",
							value: `${a.accuracy}%`,
							help: "最终命中=clamp(命中×属性倍率×体力倍率−目标闪避+侧击/高地/战鼓修正，25%，95%)。每名士兵按自身是否位于战鼓范围内独立结算，且多支战鼓不可叠加。"
						}),
						/* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "近伤",
							value: a.meleeDamage,
							help: "近战原始伤害=近伤×强化×体力×兵种克制×高地；之后再结算护甲、穿甲和正面盾牌。"
						}),
						/* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "穿甲",
							value: a.armorPierce,
							help: "近战与箭矢都会先用此数值削减目标护甲：有效护甲=max(0，目标护甲−穿甲)。"
						}),
						/* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "速度",
							value: a.speed,
							help: "基础每秒移动距离；会受到体力、上坡、浅滩、追击与技能倍率影响。"
						}),
						/* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "士气",
							value: a.morale,
							help: "军团士气上限。主要随阵亡下降，骑兵冲击与包夹会额外打击；战胜敌军和休息会恢复。"
						}),
						/* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "碰撞",
							value: a.collisionRadius,
							help: "士兵纸牌的物理半径；用于地形寻路、单位分离和冲锋接触判定。"
						}),
						/* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "稳定",
							value: a.stability,
							help: "抵抗冲撞与击倒的基础值。实时稳定还会受体力、架枪和身边同阵士兵支撑影响。"
						}),
						a.shield > 0 ? /* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "盾牌",
							value: `远${a.shield}% · 近22%`,
							help: `攻击从正面 120° 内命中时生效：远程伤害降低 ${a.shield}%，近战伤害降低 22%。侧面和背面攻击不享受盾牌减伤。`
						}) : null,
						a.range ? /* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "射程",
							value: a.range,
							tone: "blue",
							help: "基础有效射程；站在本方独占的高地时提高 30%。超出射程不会发动远程攻击。"
						}) : null,
						a.rangedDamage ? /* @__PURE__ */ (0, L.jsx)(Kt, {
							label: "远伤",
							value: a.rangedDamage,
							tone: "blue",
							help: "每枚命中投射物的基础伤害；会乘强化、体力、高地、兵种克制与主帅倍率，再结算目标护甲和正面盾牌。"
						}) : null
					]
				}),
				a.heroSkill ? /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "hero-skill-card",
					children: [
						/* @__PURE__ */ (0, L.jsx)("b", { children: a.heroSkill.name }),
						/* @__PURE__ */ (0, L.jsxs)("span", { children: [
							a.heroSkill.effect,
							" · 持续 ",
							a.heroSkill.duration,
							" 秒 · CD",
							" ",
							a.heroSkill.cooldown,
							" 秒"
						] }),
						/* @__PURE__ */ (0, L.jsx)("small", { children: a.heroSkill.trigger })
					]
				}) : null,
				a.passiveSkill ? /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "hero-skill-card",
					children: [
						/* @__PURE__ */ (0, L.jsxs)("b", { children: ["被动 · ", a.passiveSkill.name] }),
						/* @__PURE__ */ (0, L.jsx)("span", { children: a.passiveSkill.effect }),
						/* @__PURE__ */ (0, L.jsx)("small", { children: a.passiveSkill.trigger })
					]
				}) : null,
				/* @__PURE__ */ (0, L.jsxs)("p", {
					className: "ai-copy",
					children: [/* @__PURE__ */ (0, L.jsx)("span", { children: "AI" }), a.ai]
				}),
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "unit-trait-skills",
					children: [/* @__PURE__ */ (0, L.jsx)("p", { children: "固有技能" }), a.traits.map((e) => /* @__PURE__ */ (0, L.jsxs)("article", { children: [
						/* @__PURE__ */ (0, L.jsxs)("b", { children: ["被动 · ", e.name] }),
						/* @__PURE__ */ (0, L.jsx)("span", { children: e.effect }),
						e.trigger ? /* @__PURE__ */ (0, L.jsx)("small", { children: e.trigger }) : null
					] }, e.name))]
				})
			] }),
			t ? /* @__PURE__ */ (0, L.jsx)("button", {
				className: "paper-button paper-button--small",
				onClick: t,
				disabled: n,
				children: r ?? `购买 · ${a.cost}`
			}) : null
		]
	});
}
function Yt({ army: e, selectedId: t, onSelect: n, onRemove: r }) {
	return e.length ? /* @__PURE__ */ (0, L.jsx)("div", {
		className: "formation-strip",
		children: e.map((e, i) => {
			let a = S[e.type], o = Object.values(e.upgrades).reduce((e, t) => e + (t ?? 0), 0);
			return /* @__PURE__ */ (0, L.jsxs)("button", {
				className: `formation-chip ${e.id === t ? "is-selected" : ""}`,
				onClick: () => n(e.id),
				children: [
					/* @__PURE__ */ (0, L.jsx)("img", {
						src: a.image,
						alt: ""
					}),
					/* @__PURE__ */ (0, L.jsxs)("span", { children: [/* @__PURE__ */ (0, L.jsxs)("b", { children: [
						i + 1,
						". ",
						a.name
					] }), /* @__PURE__ */ (0, L.jsxs)("small", { children: [
						a.soldiers,
						" 人 · 强化 ",
						o,
						"/3"
					] })] }),
					r ? /* @__PURE__ */ (0, L.jsx)("i", {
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
	}) : /* @__PURE__ */ (0, L.jsx)("div", {
		className: "empty-note",
		children: "还没有军团。先从上面的兵种卡购买纸片兵牌。"
	});
}
function Xt({ selection: e, onFormationChange: t, onDeselect: n }) {
	let [r, i] = (0, p.useState)(!1);
	if (!e) return /* @__PURE__ */ (0, L.jsxs)("aside", {
		className: "selection-panel selection-panel--empty",
		children: [
			/* @__PURE__ */ (0, L.jsx)("span", {
				className: "selection-panel__pin",
				children: "检视"
			}),
			/* @__PURE__ */ (0, L.jsx)("h3", { children: "点击一名士兵" }),
			/* @__PURE__ */ (0, L.jsx)("p", { children: "选择军团后，这里会实时显示生命、士气、命中、AI 状态与当前目标。" })
		]
	});
	let { regiment: a, definition: o } = e, s = ve.find((e) => e.key === a.formation), c = o.passiveSkill?.key === "spearWall" ? a.brace : o.passiveSkill?.key === "lastStandFrenzy" ? a.heroFrenzy : o.passiveSkill?.key === "warDrumAura" ? a.morale > 0 && e.alive > 0 : !1;
	return /* @__PURE__ */ (0, L.jsxs)("aside", {
		className: "selection-panel",
		children: [
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "selection-panel__topline",
				children: [/* @__PURE__ */ (0, L.jsxs)("span", {
					className: "selection-panel__pin",
					children: [
						a.team === "player" ? "我方" : "敌军",
						" · ",
						a.mode
					]
				}), /* @__PURE__ */ (0, L.jsx)("button", {
					type: "button",
					className: "selection-panel__close",
					onClick: n,
					"aria-label": "取消选择",
					children: "取消选择 ×"
				})]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "selection-title",
				children: [/* @__PURE__ */ (0, L.jsx)("img", {
					src: o.image,
					alt: ""
				}), /* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("h3", { children: o.name }), /* @__PURE__ */ (0, L.jsxs)("p", { children: [
					e.alive,
					"/",
					e.max,
					" 人 · 击杀 ",
					a.kills
				] })] })]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "meter-row",
				children: [/* @__PURE__ */ (0, L.jsxs)("label", { children: ["平均生命", /* @__PURE__ */ (0, L.jsxs)("span", { children: [Math.round(e.averageHp * 100), "%"] })] }), /* @__PURE__ */ (0, L.jsx)("div", {
					className: "meter",
					children: /* @__PURE__ */ (0, L.jsx)("i", { style: { width: `${e.averageHp * 100}%` } })
				})]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "meter-row meter-row--morale",
				children: [/* @__PURE__ */ (0, L.jsxs)("label", { children: ["士气", /* @__PURE__ */ (0, L.jsxs)("span", { children: [
					Math.max(0, Math.round(a.morale)),
					"/",
					Math.round(a.maxMorale)
				] })] }), /* @__PURE__ */ (0, L.jsx)("div", {
					className: "meter",
					children: /* @__PURE__ */ (0, L.jsx)("i", { style: { width: `${Math.max(0, a.morale / a.maxMorale * 100)}%` } })
				})]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "meter-row meter-row--stamina",
				children: [/* @__PURE__ */ (0, L.jsxs)("label", { children: [
					"体力 · ",
					e.fatigueName,
					/* @__PURE__ */ (0, L.jsxs)("span", { children: [Math.round(e.averageStamina * 100), "%"] })
				] }), /* @__PURE__ */ (0, L.jsx)("div", {
					className: "meter",
					children: /* @__PURE__ */ (0, L.jsx)("i", { style: { width: `${e.averageStamina * 100}%` } })
				})]
			}),
			/* @__PURE__ */ (0, L.jsx)("button", {
				type: "button",
				className: "selection-details-toggle",
				onClick: () => i((e) => !e),
				"aria-expanded": r,
				children: r ? "收起属性" : "阵型、属性与指令"
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: `selection-details ${r ? "is-open" : ""}`,
				children: [
					a.team === "player" ? /* @__PURE__ */ (0, L.jsxs)("section", {
						className: "formation-controls",
						children: [
							/* @__PURE__ */ (0, L.jsxs)("header", { children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("small", { children: "军团阵型" }), /* @__PURE__ */ (0, L.jsx)("strong", { children: s.name })] }), /* @__PURE__ */ (0, L.jsx)("span", { children: s.summary })] }),
							/* @__PURE__ */ (0, L.jsx)("div", { children: ve.map((e) => {
								let n = M(a.type, e.key);
								return /* @__PURE__ */ (0, L.jsx)("button", {
									className: a.formation === e.key ? "is-active" : "",
									disabled: !n,
									onClick: () => t(e.key),
									title: n ? e.effect : "该兵种没有盾牌，不能组成盾墙",
									children: e.name
								}, e.key);
							}) }),
							/* @__PURE__ */ (0, L.jsx)("p", { children: s.effect })
						]
					}) : null,
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "selection-stats",
						children: [
							/* @__PURE__ */ (0, L.jsx)(qt, {
								label: "护甲",
								value: o.armor,
								help: "有效护甲=max(0，护甲×属性倍率−敌方穿甲)；实际伤害=原始伤害×100÷(有效护甲+100)。"
							}),
							/* @__PURE__ */ (0, L.jsx)(qt, {
								label: "当前命中",
								value: `${e.hitChance}%`,
								help: "当前命中已计入目标闪避、体力、敌我属性倍率、高地、战鼓和目标阵型。战鼓按范围内实际受益士兵比例显示平均修正；普通结果限制在 25%—95%。"
							}),
							e.supportAccuracyBonus > 0 ? /* @__PURE__ */ (0, L.jsx)(qt, {
								label: "战鼓增益",
								value: `${Math.round(e.supportCoverage * 100)}% 兵员受益`,
								help: "光环内每名士兵独立获得命中 +6、攻击 +2、破甲 +2，并在战斗中每秒恢复 4 点体力。多支战鼓不会叠加。"
							}) : null,
							/* @__PURE__ */ (0, L.jsx)(qt, {
								label: "当前近伤",
								value: Math.round(e.effectiveMeleeDamage),
								help: "当前每次近战的原始伤害，已计入伤害强化、敌我属性倍率与平均体力；命中后还会结算克制、护甲、盾牌和高地。"
							}),
							/* @__PURE__ */ (0, L.jsx)(qt, {
								label: "当前穿甲",
								value: e.effectiveArmorPierce.toFixed(1),
								help: "命中时直接从目标护甲中扣除。步兵英雄剑术与弓兵英雄极速射击期间，最终穿甲提高 50%；远程投射物使用发射时的实际穿甲。"
							}),
							o.rangedDamage ? /* @__PURE__ */ (0, L.jsx)(qt, {
								label: "当前远伤",
								value: Math.round(e.effectiveRangedDamage),
								help: "每枚命中投射物的当前原始伤害，已计入强化、属性倍率与体力；落地时再结算当前穿甲、目标护甲和正面盾牌。"
							}) : null,
							/* @__PURE__ */ (0, L.jsx)(qt, {
								label: "碰撞半径",
								value: o.collisionRadius,
								help: "纸牌实际参与地形、士兵分离与冲锋触碰判定的半径。冲锋使用整段移动轨迹检测，快速交叉也会触发。"
							}),
							/* @__PURE__ */ (0, L.jsx)(qt, {
								label: "当前速度",
								value: Math.round(a.speedNow),
								help: "当前军团中心速度，已经计入体力、坡度、浅滩、阵型、AI 移动倍率和英雄技能。盾墙与方阵更慢，纵列与楔形更快。"
							}),
							/* @__PURE__ */ (0, L.jsx)(qt, {
								label: "质量",
								value: o.mass.toFixed(2),
								help: "冲击力=质量×双方相对速度。双方迎面冲锋时相对速度更高，同向追击时显著降低。"
							}),
							/* @__PURE__ */ (0, L.jsx)(qt, {
								label: "当前稳定",
								value: Math.round(e.effectiveStability),
								help: "当前稳定=基础稳定×体力倍率×架枪倍率×队友支撑×当前阵型倍率。枪兵正面架枪提高至约 2.6 倍；盾墙、方阵更稳，松散阵和楔形更容易被冲散。"
							}),
							o.shield > 0 ? /* @__PURE__ */ (0, L.jsx)(qt, {
								label: "盾牌减伤",
								value: `远${o.shield}% · 近22%`,
								help: `仅在攻击从正面 120° 内命中时生效。远程伤害乘 ${(1 - o.shield / 100).toFixed(2)}，近战伤害乘 0.78；侧面和背面攻击不减伤。`
							}) : null,
							o.range ? /* @__PURE__ */ (0, L.jsx)(qt, {
								label: "有效射程",
								value: Math.round(e.effectiveRange),
								help: "基础射程加当前地形修正。处于高地且目标不在同一高地时，远程兵种有效射程提高 30%。"
							}) : null,
							o.key === "warDrum" ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
								/* @__PURE__ */ (0, L.jsx)(qt, {
									label: "乐曲范围",
									value: 420,
									help: "以战鼓队中心为圆心的实时影响半径。选中战鼓队时，战场上的金色虚线圆会显示这条精确边界。"
								}),
								/* @__PURE__ */ (0, L.jsx)(qt, {
									label: "重整战鼓",
									value: a.skillUses > 0 ? "本场已发动" : "待命",
									help: "每场自动发动一次：范围内尚未永久败退的友军溃逃时，立即恢复 30% 士气、停止逃跑并获得 8 秒重整保护。触发时战场顶部会显示醒目提示。"
								}),
								/* @__PURE__ */ (0, L.jsx)(qt, {
									label: "命中提升",
									value: "+6",
									help: "每名位于范围内的友军独立提高近战与远程命中率；同军团位于范围外的士兵不会获得效果。"
								}),
								/* @__PURE__ */ (0, L.jsx)(qt, {
									label: "攻击 / 破甲",
									value: "+2 / +2",
									help: "每名位于范围内的友军近战和远程攻击提高 2 点，破甲提高 2 点。"
								}),
								/* @__PURE__ */ (0, L.jsx)(qt, {
									label: "士气减损",
									value: `-${Math.round((1 - y) * 100)}%`,
									help: "范围内友军受到伤害、阵亡冲击、侧击和包围时的士气损失按此比例降低。"
								}),
								/* @__PURE__ */ (0, L.jsx)(qt, {
									label: "持续回体",
									value: "+4/秒",
									help: `范围内友军无需脱战也会持续缓慢恢复体力；停下休息时仍额外获得 ${Math.round((b - 1) * 100)}% 恢复速度。`
								})
							] }) : null,
							o.ammo ? /* @__PURE__ */ (0, L.jsx)(qt, {
								label: o.key === "skirmisher" ? "剩余标枪" : "剩余箭矢",
								value: `${a.ammo}/${o.ammo * o.soldiers}`,
								help: o.key === "skirmisher" ? "每名散兵独立携带 5 支标枪。全团标枪耗尽后才会改用短矛近战。" : "每名射手独立携带 40 支箭。个人弹药耗尽或无法脱离近敌时会改用较弱近战武器。"
							}) : null,
							!o.range || o.baseType === "horseArcher" ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
								/* @__PURE__ */ (0, L.jsx)(qt, {
									label: "相对速度",
									value: Math.round(e.impactRelativeSpeed),
									help: "相对速度=攻击者速度向量−目标速度向量的长度；迎面更高，同向更低。"
								}),
								/* @__PURE__ */ (0, L.jsx)(qt, {
									label: "当前冲击力",
									value: Math.round(e.impactForce),
									help: "冲击力=质量×相对速度；达到被撞士兵的实时稳定值时会击倒并冲散。枪兵正面架枪会同时削弱骑兵或战象的冲击力并大幅提高稳定。"
								}),
								/* @__PURE__ */ (0, L.jsx)(qt, {
									label: "冲锋伤害",
									value: Math.round(e.impactDamage),
									help: "冲锋伤害=兵种冲锋值×速度比例+冲击力×0.12；冲击骑兵再获得 60×速度比例，最后结算护甲与高地。"
								}),
								/* @__PURE__ */ (0, L.jsx)(qt, {
									label: "蓄势完成",
									value: `${e.impactReady}/${e.alive}`,
									help: "连续移动满 3 秒且体力不低于 55%即可蓄势；所有骑兵与战象在移动期间触碰敌人都会立即结算冲撞。"
								})
							] }) : null,
							o.baseType === "cavalry" || o.baseType === "horseArcher" ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [/* @__PURE__ */ (0, L.jsx)(qt, {
								label: "本轮冲击",
								value: `${a.chargeParticipantIds.length}/${Math.max(1, Math.ceil(e.alive * .75))}`,
								help: "冲击骑兵以及弹药耗尽的骑射手，至少需要 3/4 存活成员打出冲撞，才会凿穿或拉开重整。"
							}), /* @__PURE__ */ (0, L.jsx)(qt, {
								label: "完成冲锋",
								value: a.chargeCycles,
								help: "已完成的集体冲锋轮数；脱离、恢复体力并重新蓄势后可再次冲锋。"
							})] }) : null
						]
					}),
					o.heroSkill ? /* @__PURE__ */ (0, L.jsxs)("div", {
						className: `hero-skill-status ${e.skillActiveRemaining > 0 ? "is-active" : ""}`,
						children: [
							/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("small", { children: "自动技能" }), /* @__PURE__ */ (0, L.jsx)("strong", { children: o.heroSkill.name })] }),
							/* @__PURE__ */ (0, L.jsx)("b", { children: e.skillActiveRemaining > 0 ? `生效 ${Math.ceil(e.skillActiveRemaining)} 秒` : e.skillCooldownRemaining > 0 ? `冷却 ${Math.ceil(e.skillCooldownRemaining)} 秒` : "就绪" }),
							/* @__PURE__ */ (0, L.jsx)("span", { children: o.heroSkill.effect }),
							/* @__PURE__ */ (0, L.jsx)("em", { children: o.heroSkill.trigger })
						]
					}) : null,
					o.passiveSkill ? /* @__PURE__ */ (0, L.jsxs)("div", {
						className: `hero-skill-status ${c ? "is-active" : ""}`,
						children: [
							/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("small", { children: "自动被动" }), /* @__PURE__ */ (0, L.jsx)("strong", { children: o.passiveSkill.name })] }),
							/* @__PURE__ */ (0, L.jsx)("b", { children: c ? "生效中" : o.passiveSkill.key === "lastStandFrenzy" ? "等待半数触发" : o.passiveSkill.key === "warDrumAura" ? "等待友军进入范围" : "等待架枪" }),
							/* @__PURE__ */ (0, L.jsx)("span", { children: o.passiveSkill.effect }),
							/* @__PURE__ */ (0, L.jsx)("em", { children: o.passiveSkill.trigger })
						]
					}) : null,
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "selection-trait-skills",
						children: [/* @__PURE__ */ (0, L.jsx)("small", { children: "固有技能" }), o.traits.map((e) => /* @__PURE__ */ (0, L.jsxs)("article", { children: [
							/* @__PURE__ */ (0, L.jsx)("b", { children: e.name }),
							/* @__PURE__ */ (0, L.jsx)("span", { children: e.effect }),
							e.trigger ? /* @__PURE__ */ (0, L.jsx)("em", { children: e.trigger }) : null
						] }, e.name))]
					}),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: `terrain-effect terrain-effect--${e.terrainTone}`,
						children: [
							/* @__PURE__ */ (0, L.jsx)("small", { children: "当前地形" }),
							/* @__PURE__ */ (0, L.jsx)("strong", { children: e.terrainName }),
							/* @__PURE__ */ (0, L.jsx)("span", { children: e.terrainDetail })
						]
					}),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "target-note",
						children: [
							/* @__PURE__ */ (0, L.jsx)("small", { children: a.moveOrder ? "当前命令" : "当前目标" }),
							/* @__PURE__ */ (0, L.jsx)("strong", { children: a.moveOrder ? `${a.moveOrderArrived ? "坚守" : "移动"} · ${Math.round(a.moveOrder.x)}, ${Math.round(a.moveOrder.y)}` : `${e.orderedTarget ? "手动锁定 · " : ""}${e.targetName}` }),
							a.team === "player" && a.mode !== "部署" ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [/* @__PURE__ */ (0, L.jsx)("em", {
								className: "desktop-only",
								children: "右键地面移动并坚守；右键敌军或左键敌军可锁定攻击目标"
							}), /* @__PURE__ */ (0, L.jsx)("em", {
								className: "touch-only",
								children: "点地面移动并坚守；点敌军可锁定攻击目标"
							})] }) : null,
							a.mode === "溃逃" ? /* @__PURE__ */ (0, L.jsxs)("em", { children: [
								"正在溃逃 · 重整进度",
								" ",
								Math.round(a.rallyProgress / 4.5 * 100),
								"%"
							] }) : null,
							a.mode === "败退" ? /* @__PURE__ */ (0, L.jsx)("em", { children: "仅余 10% · 正在永久退出战场" }) : null,
							a.mode === "重整" ? /* @__PURE__ */ (0, L.jsx)("em", { children: "幸存者正在重整旗鼓" }) : null,
							e.rallyProtectionRemaining > 0 ? /* @__PURE__ */ (0, L.jsxs)("em", { children: [
								"重整保护 ",
								Math.ceil(e.rallyProtectionRemaining),
								" 秒"
							] }) : null,
							a.brace ? /* @__PURE__ */ (0, L.jsx)("em", { children: "枪阵已架好" }) : null,
							!o.range && e.impactReady > 0 ? /* @__PURE__ */ (0, L.jsxs)("em", { children: [e.impactReady, " 人已蓄满冲击"] }) : null,
							o.heroRetinue === void 0 ? null : /* @__PURE__ */ (0, L.jsxs)("em", { children: [
								"主帅",
								e.commanderAlive ? "健在" : "阵亡",
								" · 亲卫",
								" ",
								e.guardCount,
								"/",
								o.heroRetinue
							] }),
							/* @__PURE__ */ (0, L.jsx)("em", { children: o.heroRetinue === void 0 ? "阵亡 75% 时溃败 · 仅余 10% 时永久退场" : "主帅与亲卫永不因士气溃逃" })
						]
					}),
					/* @__PURE__ */ (0, L.jsxs)("p", {
						className: "ai-copy",
						children: [/* @__PURE__ */ (0, L.jsx)("span", { children: "AI" }), o.ai]
					})
				]
			})
		]
	});
}
function Zt({ team: e, regiments: t }) {
	let n = t.reduce((e, t) => e + t.damageDealt, 0), r = t.reduce((e, t) => e + t.kills, 0);
	return /* @__PURE__ */ (0, L.jsxs)("section", {
		className: `regiment-ledger regiment-ledger--${e}`,
		children: [/* @__PURE__ */ (0, L.jsxs)("header", {
			className: "regiment-ledger__heading",
			children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("p", {
				className: "eyebrow",
				children: e === "player" ? "蓝方" : "红方"
			}), /* @__PURE__ */ (0, L.jsx)("h2", { children: e === "player" ? "我方军团战报" : "敌方军团战报" })] }), /* @__PURE__ */ (0, L.jsxs)("span", { children: [
				"总伤害 ",
				n.toLocaleString("zh-CN"),
				" · 击杀",
				" ",
				r.toLocaleString("zh-CN")
			] })]
		}), /* @__PURE__ */ (0, L.jsx)("div", {
			className: "regiment-ledger__scroll",
			children: /* @__PURE__ */ (0, L.jsxs)("table", { children: [/* @__PURE__ */ (0, L.jsx)("thead", { children: /* @__PURE__ */ (0, L.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, L.jsx)("th", { children: "兵团" }),
				/* @__PURE__ */ (0, L.jsx)("th", { children: "造成伤害" }),
				/* @__PURE__ */ (0, L.jsx)("th", { children: "击杀" }),
				/* @__PURE__ */ (0, L.jsx)("th", { children: "击倒" }),
				/* @__PURE__ */ (0, L.jsx)("th", { children: "冲锋命中" }),
				/* @__PURE__ */ (0, L.jsx)("th", { children: "完整冲锋" }),
				/* @__PURE__ */ (0, L.jsx)("th", { children: "攻击尝试" }),
				/* @__PURE__ */ (0, L.jsx)("th", { children: "发箭" })
			] }) }), /* @__PURE__ */ (0, L.jsx)("tbody", { children: t.map((e, t) => {
				let n = S[e.type];
				return /* @__PURE__ */ (0, L.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, L.jsx)("td", { children: /* @__PURE__ */ (0, L.jsxs)("div", {
						className: "regiment-result-unit",
						children: [/* @__PURE__ */ (0, L.jsx)("img", {
							src: n.image,
							alt: ""
						}), /* @__PURE__ */ (0, L.jsxs)("span", { children: [/* @__PURE__ */ (0, L.jsxs)("b", { children: [
							t + 1,
							". ",
							n.name
						] }), /* @__PURE__ */ (0, L.jsxs)("small", { children: [
							"幸存 ",
							e.survivors,
							"/",
							e.initialSoldiers,
							" · 伤亡 ",
							e.casualties
						] })] })]
					}) }),
					/* @__PURE__ */ (0, L.jsx)("td", { children: e.damageDealt.toLocaleString("zh-CN") }),
					/* @__PURE__ */ (0, L.jsx)("td", { children: e.kills }),
					/* @__PURE__ */ (0, L.jsx)("td", { children: e.knockdowns }),
					/* @__PURE__ */ (0, L.jsx)("td", { children: e.chargeImpacts }),
					/* @__PURE__ */ (0, L.jsx)("td", { children: e.chargeCycles }),
					/* @__PURE__ */ (0, L.jsx)("td", { children: e.attackAttempts }),
					/* @__PURE__ */ (0, L.jsx)("td", { children: e.shotsFired })
				] }, e.id);
			}) })] })
		})]
	});
}
function Qt() {
	let [e, t] = (0, p.useState)("menu"), [n, r] = (0, p.useState)("campaign"), [i, a] = (0, p.useState)(0), [o, s] = (0, p.useState)(1200), [c, l] = (0, p.useState)([]), [u, d] = (0, p.useState)(73421), [f, h] = (0, p.useState)(), [g, _] = (0, p.useState)("river"), [v, y] = (0, p.useState)(() => Ht(zt)), [b, C] = (0, p.useState)(() => Ht(Bt)), [w, ee] = (0, p.useState)(), [T, te] = (0, p.useState)(!1), [k, A] = (0, p.useState)(), [se, ce] = (0, p.useState)(), [le, ue] = (0, p.useState)(), [de, j] = (0, p.useState)(!1), [fe, pe] = (0, p.useState)(1), [me, he] = (0, p.useState)(!1), [ge, _e] = (0, p.useState)(), ve = (0, p.useRef)(null);
	(0, p.useEffect)(() => {
		try {
			let e = localStorage.getItem("paper-war-campaign");
			e && _e(JSON.parse(e));
		} catch {
			localStorage.removeItem("paper-war-campaign");
		}
	}, []), (0, p.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [e]), (0, p.useEffect)(() => {
		if (n !== "campaign" || e === "menu" || !c.length) return;
		let t = {
			stage: i,
			coins: o,
			army: c,
			campaignSeed: u
		};
		localStorage.setItem("paper-war-campaign", JSON.stringify(t)), _e(t);
	}, [
		n,
		e,
		i,
		o,
		c,
		u
	]);
	let M = c.find((e) => e.id === f), ye = (0, p.useMemo)(() => ae(c), [c]), be = (0, p.useMemo)(() => Ut(v), [v]), xe = (0, p.useMemo)(() => Ut(b), [b]), Se = () => {
		let e = Math.floor(Date.now() % 1e6);
		r("campaign"), a(0), s(1200), l([]), d(e), h(void 0), t("builder"), localStorage.removeItem("paper-war-campaign");
	}, N = () => {
		ge && (r("campaign"), a(ge.stage), s(ge.coins), l(ge.army), d(ge.campaignSeed), t("builder"));
	}, Ce = (e) => {
		let t = S[e];
		if (o < t.cost || c.length >= 16) return;
		let n = ie(e);
		s((e) => e - t.cost), l((e) => [...e, n]), h(n.id);
	}, we = (e) => {
		i > 0 || (l((t) => t.filter((t) => t.id !== e.id)), s((t) => t + S[e.type].cost), f === e.id && h(void 0));
	}, P = (e) => {
		if (!M) return;
		let t = Object.values(M.upgrades).reduce((e, t) => e + (t ?? 0), 0), n = re[e];
		t >= 3 || o < n.cost || (s((e) => e - n.cost), l((t) => t.map((t) => t.id === M.id ? {
			...t,
			upgrades: {
				...t.upgrades,
				[e]: (t.upgrades[e] ?? 0) + 1
			}
		} : t)));
	}, F = () => {
		if (!c.length) return;
		let e = Rt[i], n = u + i * 9173;
		r("campaign"), ee({
			key: `campaign-${i}-${n}-${c.length}`,
			mapKey: e,
			playerArmy: c,
			enemyArmy: oe(D[i], e, n),
			seed: n,
			enemyStatMultiplier: i === 7 ? 1.15 : 1
		}), te(!1), j(!1), pe(1), he(!1), A(void 0), ce(void 0), t("battlefield");
	}, I = (e) => x.reduce((t, n) => t + e[n], 0), Te = (e, t, n) => {
		(e === "player" ? y : C)((e) => {
			let r = Ht(e);
			return n > 0 && I(e) >= 16 ? e : (r[t] = Math.max(0, Math.min(16, r[t] + n)), r);
		});
	}, Ee = (e) => {
		(e === "player" ? y : C)(Ht(ne));
	}, De = () => {
		if (!I(v) || !I(b)) return;
		let e = Math.floor(Date.now() % 1e6);
		r("sandbox"), ee({
			key: `sandbox-${e}`,
			mapKey: g,
			playerArmy: O(v, `sandbox-player-${e}`),
			enemyArmy: O(b, `sandbox-enemy-${e}`),
			seed: e,
			enemyStatMultiplier: 1
		}), te(!1), j(!1), pe(1), he(!1), A(void 0), ce(void 0), t("battlefield");
	}, Oe = (0, p.useCallback)((e) => {
		ue(e), t("result");
	}, []), ke = (0, p.useCallback)((e) => {
		A(e);
	}, []), Ae = (0, p.useCallback)((e) => {
		ce(e);
	}, []), je = () => {
		ve.current?.startBattle(), te(!0);
	}, Me = () => {
		j(ve.current?.togglePause() ?? !1);
	}, Ne = (e) => {
		pe(e), ve.current?.setSpeed(e);
	}, Pe = (e) => {
		ve.current?.zoomBy(e);
	};
	return /* @__PURE__ */ (0, L.jsxs)("main", {
		className: "game-shell",
		children: [
			e === "menu" ? /* @__PURE__ */ (0, L.jsxs)("section", {
				className: "menu-screen",
				children: [
					/* @__PURE__ */ (0, L.jsx)("img", {
						className: "menu-screen__background",
						src: m("concepts/formation.webp"),
						alt: ""
					}),
					/* @__PURE__ */ (0, L.jsx)("div", { className: "menu-wash" }),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "menu-card",
						children: [
							/* @__PURE__ */ (0, L.jsx)("p", {
								className: "eyebrow",
								children: "一个写在旧本子上的自动战争游戏"
							}),
							/* @__PURE__ */ (0, L.jsx)("h1", { children: "纸上军阵" }),
							/* @__PURE__ */ (0, L.jsx)("p", {
								className: "menu-card__lead",
								children: "买下纸片兵牌，拖到本子上排好队形，然后松开双手看他们自己打。 地形、朝向、碰撞、命中与每一支箭都会真实参与计算。"
							}),
							/* @__PURE__ */ (0, L.jsxs)("div", {
								className: "menu-actions",
								children: [
									/* @__PURE__ */ (0, L.jsx)("button", {
										className: "paper-button paper-button--primary",
										onClick: Se,
										children: "开始八关闯关"
									}),
									ge ? /* @__PURE__ */ (0, L.jsxs)("button", {
										className: "paper-button",
										onClick: N,
										children: [
											"继续第 ",
											ge.stage + 1,
											" 关"
										]
									}) : null,
									/* @__PURE__ */ (0, L.jsx)("button", {
										className: "paper-button",
										onClick: () => {
											r("sandbox"), t("sandbox");
										},
										children: "打开沙盒"
									})
								]
							}),
							/* @__PURE__ */ (0, L.jsxs)("div", {
								className: "menu-features",
								children: [
									/* @__PURE__ */ (0, L.jsx)("span", { children: "九类基础兵种" }),
									/* @__PURE__ */ (0, L.jsx)("span", { children: "八张地形图" }),
									/* @__PURE__ */ (0, L.jsx)("span", { children: "纯自动战斗" }),
									/* @__PURE__ */ (0, L.jsx)("span", { children: "实时弹道检视" })
								]
							})
						]
					})
				]
			}) : null,
			e === "builder" ? /* @__PURE__ */ (0, L.jsxs)("section", {
				className: "paper-page builder-screen",
				children: [
					/* @__PURE__ */ (0, L.jsxs)("header", {
						className: "page-header",
						children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [
							/* @__PURE__ */ (0, L.jsx)("button", {
								className: "text-button",
								onClick: () => t("menu"),
								children: "← 返回封面"
							}),
							/* @__PURE__ */ (0, L.jsx)("p", {
								className: "eyebrow",
								children: "闯关模式 · 每战自动补满人数"
							}),
							/* @__PURE__ */ (0, L.jsxs)("h1", { children: [
								"第 ",
								i + 1,
								" / 8 战 · 组建军阵"
							] })
						] }), /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "budget-note",
							children: [
								/* @__PURE__ */ (0, L.jsx)("small", { children: "可用经费" }),
								/* @__PURE__ */ (0, L.jsx)("strong", { children: o }),
								/* @__PURE__ */ (0, L.jsxs)("span", { children: ["军团价值 ", ye] })
							]
						})]
					}),
					/* @__PURE__ */ (0, L.jsx)("div", {
						className: "chapter-line",
						children: D.map((e, t) => /* @__PURE__ */ (0, L.jsx)("span", {
							className: t < i ? "is-done" : t === i ? "is-current" : "",
							children: t + 1
						}, e))
					}),
					/* @__PURE__ */ (0, L.jsx)("div", {
						className: "unit-catalogue",
						children: x.map((e) => /* @__PURE__ */ (0, L.jsx)(Jt, {
							type: e,
							action: () => Ce(e),
							disabled: o < S[e].cost || c.length >= 16
						}, e))
					}),
					/* @__PURE__ */ (0, L.jsxs)("section", {
						className: "roster-section",
						children: [
							/* @__PURE__ */ (0, L.jsxs)("div", {
								className: "section-heading",
								children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("p", {
									className: "eyebrow",
									children: "你的纸片军团"
								}), /* @__PURE__ */ (0, L.jsx)("h2", { children: "选择一队进行强化" })] }), /* @__PURE__ */ (0, L.jsxs)("span", { children: [c.length, "/16 个军团"] })]
							}),
							/* @__PURE__ */ (0, L.jsx)(Yt, {
								army: c,
								selectedId: f,
								onSelect: h,
								onRemove: i === 0 ? we : void 0
							}),
							/* @__PURE__ */ (0, L.jsx)("div", {
								className: "upgrade-row",
								children: Object.keys(re).map((e) => {
									let t = re[e], n = M ? Object.values(M.upgrades).reduce((e, t) => e + (t ?? 0), 0) : 0;
									return /* @__PURE__ */ (0, L.jsxs)("button", {
										className: "upgrade-card",
										disabled: !M || o < t.cost || n >= 3,
										onClick: () => P(e),
										children: [
											/* @__PURE__ */ (0, L.jsx)("b", { children: t.name }),
											/* @__PURE__ */ (0, L.jsx)("span", { children: t.summary }),
											/* @__PURE__ */ (0, L.jsx)("small", { children: t.cost })
										]
									}, e);
								})
							})
						]
					}),
					/* @__PURE__ */ (0, L.jsxs)("footer", {
						className: "sticky-action",
						children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsxs)("b", { children: ["下一战：", E[Rt[i]].name] }), /* @__PURE__ */ (0, L.jsxs)("span", { children: [
							"敌军预算 ",
							D[i],
							i === 7 ? " · 首领属性 +15%" : ""
						] })] }), /* @__PURE__ */ (0, L.jsx)("button", {
							className: "paper-button paper-button--primary",
							disabled: !c.length,
							onClick: F,
							children: "进入布阵"
						})]
					})
				]
			}) : null,
			e === "sandbox" ? /* @__PURE__ */ (0, L.jsxs)("section", {
				className: "paper-page sandbox-screen",
				children: [
					/* @__PURE__ */ (0, L.jsxs)("header", {
						className: "page-header",
						children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [
							/* @__PURE__ */ (0, L.jsx)("button", {
								className: "text-button",
								onClick: () => t("menu"),
								children: "← 返回封面"
							}),
							/* @__PURE__ */ (0, L.jsx)("p", {
								className: "eyebrow",
								children: "沙盒模式 · 经费 ∞ · 双方都可拖动"
							}),
							/* @__PURE__ */ (0, L.jsx)("h1", { children: "自由配置遭遇战" })
						] }), /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "budget-note budget-note--infinite",
							children: [
								/* @__PURE__ */ (0, L.jsx)("small", { children: "经费" }),
								/* @__PURE__ */ (0, L.jsx)("strong", { children: "∞" }),
								/* @__PURE__ */ (0, L.jsx)("span", { children: "每方最多 16 个军团" })
							]
						})]
					}),
					/* @__PURE__ */ (0, L.jsx)("div", {
						className: "map-picker",
						children: Object.keys(E).map((e) => /* @__PURE__ */ (0, L.jsxs)("button", {
							className: `map-card ${g === e ? "is-selected" : ""}`,
							onClick: () => _(e),
							children: [/* @__PURE__ */ (0, L.jsx)(It, { mapKey: e }), /* @__PURE__ */ (0, L.jsxs)("span", { children: [/* @__PURE__ */ (0, L.jsx)("b", { children: E[e].name }), /* @__PURE__ */ (0, L.jsx)("small", { children: E[e].subtitle })] })]
						}, e))
					}),
					/* @__PURE__ */ (0, L.jsx)("div", {
						className: "sandbox-columns",
						children: ["player", "enemy"].map((e) => {
							let t = e === "player" ? v : b;
							return /* @__PURE__ */ (0, L.jsxs)("section", {
								className: `army-config army-config--${e}`,
								children: [/* @__PURE__ */ (0, L.jsxs)("div", {
									className: "section-heading",
									children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("p", {
										className: "eyebrow",
										children: e === "player" ? "蓝方" : "红方"
									}), /* @__PURE__ */ (0, L.jsx)("h2", { children: e === "player" ? "玩家军队" : "电脑军队" })] }), /* @__PURE__ */ (0, L.jsxs)("div", {
										className: "army-config__actions",
										children: [/* @__PURE__ */ (0, L.jsxs)("span", { children: [I(t), "/16"] }), /* @__PURE__ */ (0, L.jsx)("button", {
											className: "reset-army-button",
											disabled: !I(t),
											onClick: () => Ee(e),
											children: "清空全部"
										})]
									})]
								}), x.map((n) => /* @__PURE__ */ (0, L.jsxs)("div", {
									className: "count-row",
									tabIndex: 0,
									"aria-describedby": `unit-config-${e}-${n}`,
									children: [
										/* @__PURE__ */ (0, L.jsx)("img", {
											src: S[n].image,
											alt: ""
										}),
										/* @__PURE__ */ (0, L.jsxs)("span", { children: [/* @__PURE__ */ (0, L.jsx)("b", { children: S[n].name }), /* @__PURE__ */ (0, L.jsxs)("small", { children: [
											S[n].soldiers,
											" 人/队 · ",
											S[n].cost,
											" 军力"
										] })] }),
										/* @__PURE__ */ (0, L.jsx)("button", {
											"aria-label": `减少一队${S[n].name}`,
											disabled: t[n] === 0,
											onClick: () => Te(e, n, -1),
											children: "−"
										}),
										/* @__PURE__ */ (0, L.jsx)("strong", { children: t[n] }),
										/* @__PURE__ */ (0, L.jsx)("button", {
											"aria-label": `增加一队${S[n].name}`,
											disabled: I(t) >= 16,
											onClick: () => Te(e, n, 1),
											children: "+"
										}),
										/* @__PURE__ */ (0, L.jsx)(Gt, {
											type: n,
											id: `unit-config-${e}-${n}`
										})
									]
								}, n))]
							}, e);
						})
					}),
					/* @__PURE__ */ (0, L.jsx)(Wt, {
						player: be,
						enemy: xe
					}),
					/* @__PURE__ */ (0, L.jsxs)("footer", {
						className: "sticky-action",
						children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("b", { children: E[g].name }), /* @__PURE__ */ (0, L.jsx)("span", { children: E[g].notes.join(" · ") })] }), /* @__PURE__ */ (0, L.jsx)("button", {
							className: "paper-button paper-button--primary",
							disabled: !I(v) || !I(b),
							onClick: De,
							children: "进入双方布阵"
						})]
					})
				]
			}) : null,
			e === "battlefield" && w ? /* @__PURE__ */ (0, L.jsxs)("section", {
				className: "battle-screen",
				children: [
					/* @__PURE__ */ (0, L.jsxs)("header", {
						className: "battle-toolbar",
						children: [
							/* @__PURE__ */ (0, L.jsxs)("div", {
								className: "battle-title",
								children: [/* @__PURE__ */ (0, L.jsx)("button", {
									className: "icon-button",
									onClick: () => {
										te(!1), j(!1), A(void 0), ce(void 0), t("menu");
									},
									"aria-label": "返回主页",
									title: "返回主页",
									children: "←"
								}), /* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("p", {
									className: "eyebrow",
									children: T ? "自动战斗中" : "战前布阵"
								}), /* @__PURE__ */ (0, L.jsx)("h1", { children: E[w.mapKey].name })] })]
							}),
							se ? /* @__PURE__ */ (0, L.jsx)(Lt, { overview: se }) : null,
							/* @__PURE__ */ (0, L.jsxs)("div", {
								className: "toolbar-actions",
								children: [
									/* @__PURE__ */ (0, L.jsx)("button", {
										className: me ? "is-active" : "",
										onClick: () => {
											he(ve.current?.toggleInspect() ?? !1);
										},
										title: "显示地形区域、纸片障碍边界、选中军团包围盒、冲击力和弓箭弹道",
										children: me ? "关闭检视" : "战术检视 I"
									}),
									/* @__PURE__ */ (0, L.jsx)("button", {
										className: "touch-only",
										onClick: () => Pe(.8),
										"aria-label": "缩小战场",
										children: "−"
									}),
									/* @__PURE__ */ (0, L.jsx)("button", {
										className: "touch-only",
										onClick: () => Pe(1.25),
										"aria-label": "放大战场",
										children: "+"
									}),
									T ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [/* @__PURE__ */ (0, L.jsx)("button", {
										className: de ? "is-active" : "",
										onClick: Me,
										children: de ? "继续" : "暂停 Space"
									}), [
										1,
										2,
										3
									].map((e) => /* @__PURE__ */ (0, L.jsxs)("button", {
										className: fe === e ? "is-active" : "",
										onClick: () => Ne(e),
										children: [e, "×"]
									}, e))] }) : /* @__PURE__ */ (0, L.jsx)("button", {
										className: "start-battle-button",
										onClick: je,
										children: "开战"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "battle-layout",
						children: [/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "canvas-wrap",
							children: [/* @__PURE__ */ (0, L.jsx)(Pt, {
								ref: ve,
								scenarioKey: w.key,
								mapKey: w.mapKey,
								playerArmy: w.playerArmy,
								enemyArmy: w.enemyArmy,
								seed: w.seed,
								allowEnemyDeployment: n === "sandbox",
								enemyStatMultiplier: w.enemyStatMultiplier,
								onSelection: ke,
								onOverview: Ae,
								onEnd: Oe
							}), /* @__PURE__ */ (0, L.jsxs)("div", {
								className: "camera-hint",
								children: [
									T ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
										/* @__PURE__ */ (0, L.jsx)("span", {
											className: "desktop-only",
											children: "左键选军团 · 右键地面移动 · 右键敌军攻击"
										}),
										/* @__PURE__ */ (0, L.jsx)("span", {
											className: "touch-only",
											children: "点己方军团，再点地面移动或点敌军攻击"
										}),
										/* @__PURE__ */ (0, L.jsx)("span", {
											className: "touch-only",
											children: "再点已选军团或点“取消选择”即可取消"
										})
									] }) : /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
										/* @__PURE__ */ (0, L.jsx)("span", { children: "拖动兵牌布阵 · 可重叠" }),
										n === "sandbox" ? /* @__PURE__ */ (0, L.jsx)("span", { children: "拖动纸片障碍调整地图" }) : null,
										/* @__PURE__ */ (0, L.jsx)("span", { children: "拖黄色圆点调朝向" }),
										/* @__PURE__ */ (0, L.jsx)("span", {
											className: "touch-only",
											children: "拖空白处平移 · 用上方 − / + 缩放"
										})
									] }),
									/* @__PURE__ */ (0, L.jsx)("span", {
										className: "desktop-only",
										children: "WASD / 中键移动镜头"
									}),
									/* @__PURE__ */ (0, L.jsx)("span", {
										className: "desktop-only",
										children: "滚轮缩放"
									})
								]
							})]
						}), /* @__PURE__ */ (0, L.jsx)(Xt, {
							selection: k,
							onFormationChange: (e) => {
								ve.current?.setFormation(e);
							},
							onDeselect: () => {
								ve.current?.clearSelection();
							}
						}, k?.regiment.id ?? "no-selection")]
					}),
					/* @__PURE__ */ (0, L.jsxs)("footer", {
						className: "terrain-notes",
						children: [E[w.mapKey].notes.map((e) => /* @__PURE__ */ (0, L.jsx)("span", { children: e }, e)), /* @__PURE__ */ (0, L.jsx)("b", { children: "移动命令会持续坚守目的地；阵型会实际改变速度、稳定、远程命中与骑兵冲击。" })]
					})
				]
			}) : null,
			e === "result" && le ? /* @__PURE__ */ (0, L.jsxs)("section", {
				className: "result-screen",
				children: [/* @__PURE__ */ (0, L.jsx)("img", {
					className: "result-screen__background",
					src: w?.mapKey === "river" ? m("concepts/river-battle.webp") : m("concepts/village-battle.webp"),
					alt: ""
				}), /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "result-card",
					children: [
						/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "result-heading",
							children: [
								/* @__PURE__ */ (0, L.jsx)("p", {
									className: "eyebrow",
									children: le.winner === "player" ? "蓝方守住了这一页" : le.winner === "enemy" ? "红方占领了这一页" : "墨水未干，胜负难分"
								}),
								/* @__PURE__ */ (0, L.jsx)("h1", { children: le.winner === "player" ? "胜利" : le.winner === "enemy" ? "战败" : "平局" }),
								/* @__PURE__ */ (0, L.jsx)("span", { children: "逐兵团战报 · 所有数值均来自本场实际交战" })
							]
						}),
						/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "result-stats",
							children: [
								/* @__PURE__ */ (0, L.jsx)(Kt, {
									label: "用时",
									value: Vt(le.duration)
								}),
								/* @__PURE__ */ (0, L.jsx)(Kt, {
									label: "我方剩余价值",
									value: le.playerRemaining,
									tone: "blue"
								}),
								/* @__PURE__ */ (0, L.jsx)(Kt, {
									label: "敌方剩余价值",
									value: le.enemyRemaining,
									tone: "red"
								}),
								/* @__PURE__ */ (0, L.jsx)(Kt, {
									label: "我方击杀",
									value: le.playerKills,
									tone: "blue"
								}),
								/* @__PURE__ */ (0, L.jsx)(Kt, {
									label: "敌方击杀",
									value: le.enemyKills,
									tone: "red"
								})
							]
						}),
						/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "battle-ledgers",
							children: [/* @__PURE__ */ (0, L.jsx)(Zt, {
								team: "player",
								regiments: le.regiments.filter((e) => e.team === "player")
							}), /* @__PURE__ */ (0, L.jsx)(Zt, {
								team: "enemy",
								regiments: le.regiments.filter((e) => e.team === "enemy")
							})]
						}),
						n === "campaign" && le.winner === "player" && i < 7 ? /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "reward-note",
							children: [/* @__PURE__ */ (0, L.jsx)("b", { children: "战后补给" }), /* @__PURE__ */ (0, L.jsx)("span", { children: "全部军团自动补满，并获得 400 经费。" })]
						}) : null,
						/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "menu-actions",
							children: [n === "campaign" ? /* @__PURE__ */ (0, L.jsx)("button", {
								className: "paper-button paper-button--primary",
								onClick: () => {
									if (le) {
										if (le.winner !== "player") {
											Se();
											return;
										}
										if (i >= 7) {
											localStorage.removeItem("paper-war-campaign"), _e(void 0), t("menu");
											return;
										}
										a((e) => e + 1), s((e) => e + 400), h(c[0]?.id), t("builder");
									}
								},
								children: le.winner === "player" ? i >= 7 ? "完成这一局" : "领取奖励并继续" : "重新开局"
							}) : /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [/* @__PURE__ */ (0, L.jsx)("button", {
								className: "paper-button paper-button--primary",
								onClick: De,
								children: "同配置重赛"
							}), /* @__PURE__ */ (0, L.jsx)("button", {
								className: "paper-button",
								onClick: () => t("sandbox"),
								children: "修改配置"
							})] }), /* @__PURE__ */ (0, L.jsx)("button", {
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
for (let e of Object.values(S)) e.image = m(e.image);
for (let e of Object.values(E)) {
	e.image = m(e.image);
	for (let t of e.obstacles) t.image = m(t.image);
	for (let t of e.terrain ?? []) t.image &&= m(t.image);
}
var $t = document.getElementById("root");
if (!$t) throw Error("Missing GitHub Pages root element");
(0, f.createRoot)($t).render(/* @__PURE__ */ (0, L.jsx)(Qt, {}));
//#endregion
