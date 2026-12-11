// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, n) => {
	let r = {};
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n || t(r, Symbol.toStringTag, { value: "Module" }), r;
}, c = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, l = (n, r, o) => (o = n == null ? {} : e(i(n)), c(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n));
// node_modules/.pnpm/it-first@3.0.11/node_modules/it-first/dist/src/index.js
function u(e) {
	return e[Symbol.asyncIterator] != null;
}
function d(e) {
	if (u(e)) return (async () => {
		for await (let t of e) return t;
	})();
	for (let t of e) return t;
}
// node_modules/.pnpm/it-batch@3.0.11/node_modules/it-batch/dist/src/index.js
function f(e) {
	return e[Symbol.asyncIterator] != null;
}
function p(e, t = 1) {
	return t = Number(t), f(e) ? async function* () {
		let n = [];
		if (t < 1 && (t = 1), t !== Math.round(t)) throw Error("Batch size must be an integer");
		for await (let r of e) for (n.push(r); n.length >= t;) yield n.slice(0, t), n = n.slice(t);
		for (; n.length > 0;) yield n.slice(0, t), n = n.slice(t);
	}() : function* () {
		let n = [];
		if (t < 1 && (t = 1), t !== Math.round(t)) throw Error("Batch size must be an integer");
		for (let r of e) for (n.push(r); n.length >= t;) yield n.slice(0, t), n = n.slice(t);
		for (; n.length > 0;) yield n.slice(0, t), n = n.slice(t);
	}();
}
// node_modules/.pnpm/it-parallel-batch@3.0.11/node_modules/it-parallel-batch/dist/src/index.js
async function* m(e, t = 1) {
	for await (let n of p(e, t)) {
		let e = n.map(async (e) => e().then((e) => ({
			ok: !0,
			value: e
		}), (e) => ({
			ok: !1,
			err: e
		})));
		for (let t = 0; t < e.length; t++) {
			let n = await e[t];
			if (n.ok) yield n.value;
			else throw n.err;
		}
	}
}
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/alloc.js
function h(e = 0) {
	return new Uint8Array(e);
}
function g(e = 0) {
	return new Uint8Array(e);
}
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/util/as-uint8array.js
function ee(e) {
	return e;
}
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/concat.js
function te(e, t) {
	t ??= e.reduce((e, t) => e + t.length, 0);
	let n = g(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return ee(n);
}
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/equals.js
function ne(e, t) {
	if (e === t) return !0;
	if (e.byteLength !== t.byteLength) return !1;
	for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
// node_modules/.pnpm/uint8arraylist@2.4.9/node_modules/uint8arraylist/dist/src/index.js
var re = Symbol.for("@achingbrain/uint8arraylist");
function ie(e, t) {
	if (t == null || t < 0) throw RangeError("index is out of bounds");
	let n = 0;
	for (let r of e) {
		let e = n + r.byteLength;
		if (t < e) return {
			buf: r,
			index: t - n
		};
		n = e;
	}
	throw RangeError("index is out of bounds");
}
function ae(e) {
	return !!e?.[re];
}
var oe = class e {
	bufs;
	length;
	[re] = !0;
	constructor(...e) {
		this.bufs = [], this.length = 0, e.length > 0 && this.appendAll(e);
	}
	*[Symbol.iterator]() {
		yield* this.bufs;
	}
	get byteLength() {
		return this.length;
	}
	append(...e) {
		this.appendAll(e);
	}
	appendAll(e) {
		let t = 0;
		for (let n of e) if (n instanceof Uint8Array) t += n.byteLength, this.bufs.push(n);
		else if (ae(n)) {
			t += n.byteLength;
			for (let e of n.bufs) this.bufs.push(e);
		} else throw Error("Could not append value, must be an Uint8Array or a Uint8ArrayList");
		this.length += t;
	}
	prepend(...e) {
		this.prependAll(e);
	}
	prependAll(e) {
		let t = 0;
		for (let n of e.reverse()) if (n instanceof Uint8Array) t += n.byteLength, this.bufs.unshift(n);
		else if (ae(n)) t += n.byteLength, this.bufs.unshift(...n.bufs);
		else throw Error("Could not prepend value, must be an Uint8Array or a Uint8ArrayList");
		this.length += t;
	}
	get(e) {
		let t = ie(this.bufs, e);
		return t.buf[t.index];
	}
	set(e, t) {
		let n = ie(this.bufs, e);
		n.buf[n.index] = t;
	}
	write(e, t = 0) {
		if (e instanceof Uint8Array) for (let n = 0; n < e.length; n++) this.set(t + n, e[n]);
		else if (ae(e)) for (let n = 0; n < e.length; n++) this.set(t + n, e.get(n));
		else throw Error("Could not write value, must be an Uint8Array or a Uint8ArrayList");
	}
	consume(e) {
		if (e = Math.trunc(e), !(Number.isNaN(e) || e <= 0)) {
			if (e === this.byteLength) this.bufs = [], this.length = 0;
			else for (; this.bufs.length > 0;) if (e >= this.bufs[0].byteLength) e -= this.bufs[0].byteLength, this.length -= this.bufs[0].byteLength, this.bufs.shift();
			else {
				this.bufs[0] = this.bufs[0].subarray(e), this.length -= e;
				break;
			}
		}
	}
	slice(e, t) {
		let { bufs: n, length: r } = this._subList(e, t);
		return te(n, r);
	}
	subarray(e, t) {
		let { bufs: n, length: r } = this._subList(e, t);
		return n.length === 1 ? n[0] : te(n, r);
	}
	sublist(t, n) {
		let { bufs: r, length: i } = this._subList(t, n), a = new e();
		return a.length = i, a.bufs = r, a;
	}
	_subList(e, t) {
		if (e ??= 0, t ??= this.length, e < 0 && (e = this.length + e), t < 0 && (t = this.length + t), e < 0 || t > this.length) throw RangeError("index is out of bounds");
		if (e === t) return {
			bufs: [],
			length: 0
		};
		if (e === 0 && t === this.length) return {
			bufs: [...this.bufs],
			length: this.length
		};
		let n = [], r = 0;
		for (let i = 0; i < this.bufs.length; i++) {
			let a = this.bufs[i], o = r, s = o + a.byteLength;
			if (r = s, e >= s) continue;
			let c = e >= o && e < s, l = t > o && t <= s;
			if (c && l) {
				if (e === o && t === s) {
					n.push(a);
					break;
				}
				let r = e - o;
				n.push(a.subarray(r, r + (t - e)));
				break;
			}
			if (c) {
				if (e === 0) {
					n.push(a);
					continue;
				}
				n.push(a.subarray(e - o));
			} else {
				if (l) {
					if (t === s) {
						n.push(a);
						break;
					}
					n.push(a.subarray(0, t - o));
					break;
				}
				n.push(a);
			}
		}
		return {
			bufs: n,
			length: t - e
		};
	}
	indexOf(e, t = 0) {
		if (!ae(e) && !(e instanceof Uint8Array)) throw TypeError("The \"value\" argument must be a Uint8ArrayList or Uint8Array");
		let n = e instanceof Uint8Array ? e : e.subarray();
		if (t = Number(t ?? 0), isNaN(t) && (t = 0), t < 0 && (t = this.length + t), t < 0 && (t = 0), e.length === 0) return t > this.length ? this.length : t;
		let r = n.byteLength;
		if (r === 0) throw TypeError("search must be at least 1 byte long");
		let i = /* @__PURE__ */ new Int32Array(256);
		for (let e = 0; e < 256; e++) i[e] = -1;
		for (let e = 0; e < r; e++) i[n[e]] = e;
		let a = i, o = this.byteLength - n.byteLength, s = n.byteLength - 1, c;
		for (let e = t; e <= o; e += c) {
			c = 0;
			for (let t = s; t >= 0; t--) {
				let r = this.get(e + t);
				if (n[t] !== r) {
					c = Math.max(1, t - a[r]);
					break;
				}
			}
			if (c === 0) return e;
		}
		return -1;
	}
	getInt8(e) {
		let t = this.subarray(e, e + 1);
		return new DataView(t.buffer, t.byteOffset, t.byteLength).getInt8(0);
	}
	setInt8(e, t) {
		let n = g(1);
		new DataView(n.buffer, n.byteOffset, n.byteLength).setInt8(0, t), this.write(n, e);
	}
	getInt16(e, t) {
		let n = this.subarray(e, e + 2);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getInt16(0, t);
	}
	setInt16(e, t, n) {
		let r = h(2);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setInt16(0, t, n), this.write(r, e);
	}
	getInt32(e, t) {
		let n = this.subarray(e, e + 4);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getInt32(0, t);
	}
	setInt32(e, t, n) {
		let r = h(4);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setInt32(0, t, n), this.write(r, e);
	}
	getBigInt64(e, t) {
		let n = this.subarray(e, e + 8);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getBigInt64(0, t);
	}
	setBigInt64(e, t, n) {
		let r = h(8);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setBigInt64(0, t, n), this.write(r, e);
	}
	getUint8(e) {
		let t = this.subarray(e, e + 1);
		return new DataView(t.buffer, t.byteOffset, t.byteLength).getUint8(0);
	}
	setUint8(e, t) {
		let n = g(1);
		new DataView(n.buffer, n.byteOffset, n.byteLength).setUint8(0, t), this.write(n, e);
	}
	getUint16(e, t) {
		let n = this.subarray(e, e + 2);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getUint16(0, t);
	}
	setUint16(e, t, n) {
		let r = h(2);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setUint16(0, t, n), this.write(r, e);
	}
	getUint32(e, t) {
		let n = this.subarray(e, e + 4);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getUint32(0, t);
	}
	setUint32(e, t, n) {
		let r = h(4);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setUint32(0, t, n), this.write(r, e);
	}
	getBigUint64(e, t) {
		let n = this.subarray(e, e + 8);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getBigUint64(0, t);
	}
	setBigUint64(e, t, n) {
		let r = h(8);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setBigUint64(0, t, n), this.write(r, e);
	}
	getFloat32(e, t) {
		let n = this.subarray(e, e + 4);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getFloat32(0, t);
	}
	setFloat32(e, t, n) {
		let r = h(4);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setFloat32(0, t, n), this.write(r, e);
	}
	getFloat64(e, t) {
		let n = this.subarray(e, e + 8);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getFloat64(0, t);
	}
	setFloat64(e, t, n) {
		let r = h(8);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setFloat64(0, t, n), this.write(r, e);
	}
	equals(t) {
		if (t == null || !(t instanceof e) || t.bufs.length !== this.bufs.length) return !1;
		for (let e = 0; e < this.bufs.length; e++) if (!ne(this.bufs[e], t.bufs[e])) return !1;
		return !0;
	}
	static fromUint8Arrays(t, n) {
		let r = new e();
		return r.bufs = t, n ??= t.reduce((e, t) => e + t.byteLength, 0), r.length = n, r;
	}
}, se = BigInt(34), ce = 262144, le = 1048576, ue = (e = {}) => {
	let t = e.chunkSize ?? 262144;
	return async function* (e) {
		let n = new oe(), r = 0, i = !1;
		for await (let a of e) for (n.append(a), r += a.length; r >= t;) if (yield n.subarray(0, t), i = !0, t === n.length) n = new oe(), r = 0;
		else {
			let e = new oe();
			e.append(n.sublist(t)), n = e, r -= t;
		}
		(!i || r > 0) && (yield n.subarray(0, r));
	};
};
// node_modules/.pnpm/multiformats@14.0.5/node_modules/multiformats/dist/src/bytes.js
function de(e, t) {
	if (e === t) return !0;
	if (e.byteLength !== t.byteLength) return !1;
	for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function fe(e) {
	if (e instanceof Uint8Array && e.constructor.name === "Uint8Array") return _e(e);
	if (e instanceof ArrayBuffer) return new Uint8Array(e);
	if (ArrayBuffer.isView(e)) return _e(new Uint8Array(e.buffer, e.byteOffset, e.byteLength));
	throw Error("Unknown type, must be binary type");
}
function pe(e) {
	let t = new Uint8Array(e.length);
	for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
	return t;
}
var me = 4096;
function he(e) {
	let t = e.length;
	if (t <= me) return String.fromCharCode.apply(String, e);
	let n = "", r = 0;
	for (; r < t;) n += String.fromCharCode.apply(String, e.subarray(r, r += me));
	return n;
}
function ge(e) {
	return e?.buffer instanceof ArrayBuffer;
}
function _e(e) {
	return ge(e) ? e : e.slice();
}
// node_modules/.pnpm/multiformats@14.0.5/node_modules/multiformats/dist/src/vendor/base-x.js
function ve(e, t, n) {
	if (e.length >= 255) throw TypeError("Alphabet too long");
	for (var r = /* @__PURE__ */ new Uint8Array(256), i = 0; i < r.length; i++) r[i] = 255;
	for (var a = 0; a < e.length; a++) {
		var o = e.charAt(a), s = o.charCodeAt(0);
		if (r[s] !== 255) throw TypeError(o + " is ambiguous");
		if (r[s] = a, n) {
			var c = o.toLowerCase().charCodeAt(0), l = o.toUpperCase().charCodeAt(0);
			c !== s && (r[c] = a), l !== s && (r[l] = a);
		}
	}
	var u = e.length, d = e.charAt(0), f = Math.log(u) / Math.log(256), p = Math.log(256) / Math.log(u);
	function m(t) {
		if (t instanceof Uint8Array || (ArrayBuffer.isView(t) ? t = new Uint8Array(t.buffer, t.byteOffset, t.byteLength) : Array.isArray(t) && (t = Uint8Array.from(t))), !(t instanceof Uint8Array)) throw TypeError("Expected Uint8Array");
		if (t.length === 0) return "";
		for (var n = 0, r = 0, i = 0, a = t.length; i !== a && t[i] === 0;) i++, n++;
		for (var o = (a - i) * p + 1 >>> 0, s = new Uint8Array(o); i !== a;) {
			for (var c = t[i], l = 0, f = o - 1; (c !== 0 || l < r) && f !== -1; f--, l++) c += 256 * s[f] >>> 0, s[f] = c % u >>> 0, c = c / u >>> 0;
			if (c !== 0) throw Error("Non-zero carry");
			r = l, i++;
		}
		for (var m = o - r; m !== o && s[m] === 0;) m++;
		for (var h = d.repeat(n); m < o; ++m) h += e.charAt(s[m]);
		return h;
	}
	function h(e) {
		if (typeof e != "string") throw TypeError("Expected String");
		if (e.length === 0) return /* @__PURE__ */ new Uint8Array();
		var t = 0;
		if (e[t] !== " ") {
			for (var n = 0, i = 0; e[t] === d;) n++, t++;
			for (var a = (e.length - t) * f + 1 >>> 0, o = new Uint8Array(a); e[t];) {
				var s = r[e.charCodeAt(t)];
				if (s === 255) return;
				for (var c = 0, l = a - 1; (s !== 0 || c < i) && l !== -1; l--, c++) s += u * o[l] >>> 0, o[l] = s % 256 >>> 0, s = s / 256 >>> 0;
				if (s !== 0) throw Error("Non-zero carry");
				i = c, t++;
			}
			if (e[t] !== " ") {
				for (var p = a - i; p !== a && o[p] === 0;) p++;
				for (var m = new Uint8Array(n + (a - p)), h = n; p !== a;) m[h++] = o[p++];
				return m;
			}
		}
	}
	function g(e) {
		var n = h(e);
		if (n) return n;
		throw Error(`Non-${t} character`);
	}
	return {
		encode: m,
		decodeUnsafe: h,
		decode: g
	};
}
var ye = ve, be = class {
	name;
	prefix;
	baseEncode;
	constructor(e, t, n) {
		this.name = e, this.prefix = t, this.baseEncode = n;
	}
	encode(e) {
		if (e instanceof Uint8Array) return `${this.prefix}${this.baseEncode(e)}`;
		throw Error("Unknown type, must be binary type");
	}
}, xe = class {
	name;
	prefix;
	baseDecode;
	prefixCodePoint;
	constructor(e, t, n) {
		this.name = e, this.prefix = t;
		let r = t.codePointAt(0);
		/* c8 ignore next 3 */
		if (r === void 0) throw Error("Invalid prefix character");
		this.prefixCodePoint = r, this.baseDecode = n;
	}
	decode(e) {
		if (typeof e == "string") {
			if (e.codePointAt(0) !== this.prefixCodePoint) throw Error(`Unable to decode multibase string ${JSON.stringify(e)}, ${this.name} decoder only supports inputs prefixed with ${this.prefix}`);
			return this.baseDecode(e.slice(this.prefix.length));
		}
		throw Error("Can only multibase decode strings");
	}
	or(e) {
		return Ce(this, e);
	}
}, Se = class {
	decoders;
	constructor(e) {
		this.decoders = e;
	}
	or(e) {
		return Ce(this, e);
	}
	decode(e) {
		let t = e[0], n = this.decoders[t];
		if (n != null) return n.decode(e);
		throw RangeError(`Unable to decode multibase string ${JSON.stringify(e)}, only inputs prefixed with ${Object.keys(this.decoders)} are supported`);
	}
};
function Ce(e, t) {
	return new Se({
		...e.decoders ?? { [e.prefix]: e },
		...t.decoders ?? { [t.prefix]: t }
	});
}
var we = class {
	name;
	prefix;
	baseEncode;
	baseDecode;
	encoder;
	decoder;
	constructor(e, t, n, r) {
		this.name = e, this.prefix = t, this.baseEncode = n, this.baseDecode = r, this.encoder = new be(e, t, n), this.decoder = new xe(e, t, r);
	}
	encode(e) {
		return this.encoder.encode(e);
	}
	decode(e) {
		return this.decoder.decode(e);
	}
};
function Te({ name: e, prefix: t, encode: n, decode: r }) {
	return new we(e, t, n, r);
}
function Ee({ name: e, prefix: t, alphabet: n, caseInsensitive: r = !1 }) {
	let { encode: i, decode: a } = ye(n, e, r);
	return Te({
		prefix: t,
		name: e,
		encode: i,
		decode: (e) => fe(a(e))
	});
}
function De(e, t, n, r) {
	let i = e.length;
	for (; e[i - 1] === "=";) --i;
	let a = new Uint8Array(i * n / 8 | 0), o = 0, s = 0, c = 0;
	for (let l = 0; l < i; ++l) {
		let i = t[e[l]];
		if (i === void 0) throw SyntaxError(`Non-${r} character`);
		s = s << n | i, o += n, o >= 8 && (o -= 8, a[c++] = 255 & s >> o);
	}
	if (o >= n || 255 & s << 8 - o) throw SyntaxError("Unexpected end of data");
	return a;
}
function Oe(e, t, n) {
	let r = t[t.length - 1] === "=", i = (1 << n) - 1, a = "", o = 0, s = 0;
	for (let r = 0; r < e.length; ++r) for (s = s << 8 | e[r], o += 8; o > n;) o -= n, a += t[i & s >> o];
	if (o !== 0 && (a += t[i & s << n - o]), r) for (; a.length * n & 7;) a += "=";
	return a;
}
function ke(e, t) {
	let n = {};
	for (let r = 0; r < e.length; ++r) if (n[e[r]] = r, t) {
		let t = e[r].toLowerCase(), i = e[r].toUpperCase();
		t !== e[r] && (n[t] = r), i !== e[r] && (n[i] = r);
	}
	return n;
}
function _({ name: e, prefix: t, bitsPerChar: n, alphabet: r, caseInsensitive: i = !1 }) {
	let a = ke(r, i);
	return Te({
		prefix: t,
		name: e,
		encode(e) {
			return Oe(e, r, n);
		},
		decode(t) {
			return De(t, a, n, e);
		}
	});
}
// node_modules/.pnpm/multiformats@14.0.5/node_modules/multiformats/dist/src/bases/base32.js
var Ae = /* @__PURE__ */ s({
	base32: () => je,
	base32hex: () => Fe,
	base32hexpad: () => Le,
	base32hexpadupper: () => Re,
	base32hexupper: () => Ie,
	base32pad: () => Ne,
	base32padupper: () => Pe,
	base32upper: () => Me,
	base32z: () => ze
}), je = _({
	prefix: "b",
	name: "base32",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Me = _({
	prefix: "B",
	name: "base32upper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Ne = _({
	prefix: "c",
	name: "base32pad",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567=",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Pe = _({
	prefix: "C",
	name: "base32padupper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Fe = _({
	prefix: "v",
	name: "base32hex",
	alphabet: "0123456789abcdefghijklmnopqrstuv",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Ie = _({
	prefix: "V",
	name: "base32hexupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Le = _({
	prefix: "t",
	name: "base32hexpad",
	alphabet: "0123456789abcdefghijklmnopqrstuv=",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Re = _({
	prefix: "T",
	name: "base32hexpadupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=",
	bitsPerChar: 5,
	caseInsensitive: !0
}), ze = _({
	prefix: "h",
	name: "base32z",
	alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769",
	bitsPerChar: 5
}), Be = /* @__PURE__ */ s({
	base36: () => Ve,
	base36upper: () => He
}), Ve = Ee({
	prefix: "k",
	name: "base36",
	alphabet: "0123456789abcdefghijklmnopqrstuvwxyz",
	caseInsensitive: !0
}), He = Ee({
	prefix: "K",
	name: "base36upper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",
	caseInsensitive: !0
}), Ue = /* @__PURE__ */ s({
	base58btc: () => We,
	base58flickr: () => Ge
}), We = Ee({
	name: "base58btc",
	prefix: "z",
	alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
}), Ge = Ee({
	name: "base58flickr",
	prefix: "Z",
	alphabet: "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"
}), Ke = Xe, qe = 128, Je = -128, Ye = 2 ** 31;
function Xe(e, t, n) {
	t ||= [], n ||= 0;
	for (var r = n; e >= Ye;) t[n++] = e & 255 | qe, e /= 128;
	for (; e & Je;) t[n++] = e & 255 | qe, e >>>= 7;
	return t[n] = e | 0, Xe.bytes = n - r + 1, t;
}
var Ze = et, Qe = 128, $e = 127;
function et(e, t) {
	var n = 0, t = t || 0, r = 0, i = t, a, o = e.length;
	do {
		if (i >= o) throw et.bytes = 0, RangeError("Could not decode varint");
		a = e[i++], n += r < 28 ? (a & $e) << r : (a & $e) * 2 ** r, r += 7;
	} while (a >= Qe);
	return et.bytes = i - t, n;
}
var tt = 128, nt = 2 ** 14, rt = 2 ** 21, it = 2 ** 28, at = 2 ** 35, ot = 2 ** 42, st = 2 ** 49, ct = 2 ** 56, lt = 2 ** 63, ut = {
	encode: Ke,
	decode: Ze,
	encodingLength: function(e) {
		return e < tt ? 1 : e < nt ? 2 : e < rt ? 3 : e < it ? 4 : e < at ? 5 : e < ot ? 6 : e < st ? 7 : e < ct ? 8 : e < lt ? 9 : 10;
	}
};
// node_modules/.pnpm/multiformats@14.0.5/node_modules/multiformats/dist/src/varint.js
function dt(e, t = 0) {
	let n = ut.decode(e, t), r = ut.decode.bytes;
	if (r > 9) throw RangeError("Invalid varint: too long");
	if (r > 1 && e[t + r - 1] === 0) throw RangeError("Invalid varint: not minimally encoded");
	return [n, r];
}
function ft(e, t, n = 0) {
	return ut.encode(e, t, n), t;
}
function pt(e) {
	return ut.encodingLength(e);
}
// node_modules/.pnpm/multiformats@14.0.5/node_modules/multiformats/dist/src/hashes/digest.js
function mt(e, t) {
	let n = t.byteLength, r = pt(e), i = r + pt(n), a = new Uint8Array(i + n);
	return ft(e, a, 0), ft(n, a, r), a.set(t, i), new _t(e, n, t, a);
}
function ht(e) {
	let t = fe(e), [n, r] = dt(t), [i, a] = dt(t.subarray(r)), o = t.subarray(r + a);
	if (o.byteLength !== i) throw Error("Incorrect length");
	return new _t(n, i, o, t);
}
function gt(e, t) {
	if (e === t) return !0;
	{
		let n = t;
		return e.code === n.code && e.size === n.size && n.bytes instanceof Uint8Array && de(e.bytes, n.bytes);
	}
}
var _t = class {
	code;
	size;
	digest;
	bytes;
	constructor(e, t, n, r) {
		this.code = e, this.size = t, this.digest = _e(n), this.bytes = _e(r);
	}
};
// node_modules/.pnpm/multiformats@14.0.5/node_modules/multiformats/dist/src/cid.js
function vt(e, t) {
	let { bytes: n, version: r } = e;
	switch (r) {
		case 0: return Ct(n, bt(e), t ?? We.encoder);
		default: return wt(n, bt(e), t ?? je.encoder);
	}
}
var yt = /* @__PURE__ */ new WeakMap();
function bt(e) {
	let t = yt.get(e);
	if (t == null) {
		let t = /* @__PURE__ */ new Map();
		return yt.set(e, t), t;
	}
	return t;
}
var xt = class e {
	code;
	version;
	multihash;
	bytes;
	"/";
	constructor(e, t, n, r) {
		this.code = t, this.version = e, this.multihash = n, this.bytes = _e(r), this["/"] = this.bytes;
	}
	get asCID() {
		return this;
	}
	get byteOffset() {
		return this.bytes.byteOffset;
	}
	get byteLength() {
		return this.bytes.byteLength;
	}
	toV0() {
		switch (this.version) {
			case 0: return this;
			case 1: {
				let { code: t, multihash: n } = this;
				if (t !== Tt) throw Error("Cannot convert a non dag-pb CID to CIDv0");
				if (n.code !== Et) throw Error("Cannot convert non sha2-256 multihash CID to CIDv0");
				return e.createV0(n);
			}
			default: throw Error(`Can not convert CID version ${this.version} to version 0. This is a bug please report`);
		}
	}
	toV1() {
		switch (this.version) {
			case 0: {
				let { code: t, digest: n } = this.multihash, r = mt(t, n);
				return e.createV1(this.code, r);
			}
			case 1: return this;
			default: throw Error(`Can not convert CID version ${this.version} to version 1. This is a bug please report`);
		}
	}
	equals(t) {
		return e.equals(this, t);
	}
	static equals(e, t) {
		let n = t;
		return n != null && e.code === n.code && e.version === n.version && gt(e.multihash, n.multihash);
	}
	toString(e) {
		return vt(this, e);
	}
	toJSON() {
		return { "/": vt(this) };
	}
	link() {
		return this;
	}
	[Symbol.toStringTag] = "CID";
	[Symbol.for("nodejs.util.inspect.custom")]() {
		return `CID(${this.toString()})`;
	}
	static asCID(t) {
		if (t == null) return null;
		let n = t;
		if (n instanceof e) return n;
		if (n["/"] != null && n["/"] === n.bytes || n.asCID === n) {
			let { version: t, code: r, multihash: i, bytes: a } = n;
			return new e(t, r, i, a ?? Dt(t, r, i.bytes));
		}
		if (n[Ot] === !0) {
			let { version: t, multihash: r, code: i } = n, a = ht(r);
			return e.create(t, i, a);
		}
		return null;
	}
	static create(t, n, r) {
		if (typeof n != "number") throw Error("String codecs are no longer supported");
		if (!(r.bytes instanceof Uint8Array)) throw Error("Invalid digest");
		switch (t) {
			case 0:
				if (n !== Tt) throw Error(`Version 0 CID must use dag-pb (code: ${Tt}) block encoding`);
				return new e(t, n, r, r.bytes);
			case 1: {
				let i = Dt(t, n, r.bytes);
				return new e(t, n, r, i);
			}
			default: throw Error("Invalid version");
		}
	}
	static createV0(t) {
		return e.create(0, Tt, t);
	}
	static createV1(t, n) {
		return e.create(1, t, n);
	}
	static decode(t) {
		let [n, r] = e.decodeFirst(t);
		if (r.length !== 0) throw Error("Incorrect length");
		return n;
	}
	static decodeFirst(t) {
		let n = e.inspectBytes(t), r = n.size - n.multihashSize, i = fe(t.subarray(r, r + n.multihashSize));
		if (i.byteLength !== n.multihashSize) throw Error("Incorrect length");
		let a = i.subarray(n.multihashSize - n.digestSize), o = new _t(n.multihashCode, n.digestSize, a, i);
		return [n.version === 0 ? e.createV0(o) : e.createV1(n.codec, o), t.subarray(n.size)];
	}
	static inspectBytes(e) {
		let t = 0, n = () => {
			let [n, r] = dt(e.subarray(t));
			return t += r, n;
		}, r = n(), i = Tt;
		if (r === 18 ? (r = 0, t = 0) : i = n(), r !== 0 && r !== 1) throw RangeError(`Invalid CID version ${r}`);
		let a = t, o = n(), s = n(), c = t + s, l = c - a;
		return {
			version: r,
			codec: i,
			multihashCode: o,
			digestSize: s,
			multihashSize: l,
			size: c
		};
	}
	static parse(t, n) {
		let [r, i] = St(t, n), a = e.decode(i);
		if (a.version === 0 && t[0] !== "Q") throw Error("Version 0 CID string must not include multibase prefix");
		return bt(a).set(r, t), a;
	}
};
function St(e, t) {
	switch (e[0]) {
		case "Q": {
			let n = t ?? We;
			return [We.prefix, n.decode(`${We.prefix}${e}`)];
		}
		case We.prefix: {
			let n = t ?? We;
			return [We.prefix, n.decode(e)];
		}
		case je.prefix: {
			let n = t ?? je;
			return [je.prefix, n.decode(e)];
		}
		case Ve.prefix: {
			let n = t ?? Ve;
			return [Ve.prefix, n.decode(e)];
		}
		default:
			if (t == null) throw Error("To parse non base32, base36 or base58btc encoded CID multibase decoder must be provided");
			return [e[0], t.decode(e)];
	}
}
function Ct(e, t, n) {
	let { prefix: r } = n;
	if (r !== We.prefix) throw Error(`Cannot string encode V0 in ${n.name} encoding`);
	let i = t.get(r);
	if (i == null) {
		let i = n.encode(e).slice(1);
		return t.set(r, i), i;
	}
	return i;
}
function wt(e, t, n) {
	let { prefix: r } = n, i = t.get(r);
	if (i == null) {
		let i = n.encode(e);
		return t.set(r, i), i;
	}
	return i;
}
var Tt = 112, Et = 18;
function Dt(e, t, n) {
	let r = pt(e), i = r + pt(t), a = new Uint8Array(i + n.byteLength);
	return ft(e, a, 0), ft(t, a, r), a.set(n, i), a;
}
var Ot = Symbol.for("@ipld/js-cid/CID"), kt = new TextDecoder();
function At(e, t) {
	let n = 0;
	for (let r = 0;; r += 7) {
		/* c8 ignore next 3 */
		if (r >= 64) throw Error("protobuf: varint overflow");
		/* c8 ignore next 3 */
		if (t >= e.length) throw Error("protobuf: unexpected end of data");
		let i = e[t++];
		if (n += r < 28 ? (i & 127) << r : (i & 127) * 2 ** r, i < 128) break;
	}
	return [n, t];
}
function jt(e, t) {
	let n;
	[n, t] = At(e, t);
	let r = t + n;
	/* c8 ignore next 3 */
	if (n < 0 || r < 0) throw Error("protobuf: invalid length");
	/* c8 ignore next 3 */
	if (r > e.length) throw Error("protobuf: unexpected end of data");
	return [e.subarray(t, r), r];
}
function Mt(e, t) {
	let n;
	return [n, t] = At(e, t), [
		n & 7,
		n >> 3,
		t
	];
}
function Nt(e) {
	let t = {}, n = e.length, r = 0;
	for (; r < n;) {
		let n, i;
		if ([n, i, r] = Mt(e, r), i === 1) {
			if (t.Hash) throw Error("protobuf: (PBLink) duplicate Hash section");
			if (n !== 2) throw Error(`protobuf: (PBLink) wrong wireType (${n}) for Hash`);
			if (t.Name !== void 0) throw Error("protobuf: (PBLink) invalid order, found Name before Hash");
			if (t.Tsize !== void 0) throw Error("protobuf: (PBLink) invalid order, found Tsize before Hash");
			[t.Hash, r] = jt(e, r);
		} else if (i === 2) {
			if (t.Name !== void 0) throw Error("protobuf: (PBLink) duplicate Name section");
			if (n !== 2) throw Error(`protobuf: (PBLink) wrong wireType (${n}) for Name`);
			if (t.Tsize !== void 0) throw Error("protobuf: (PBLink) invalid order, found Tsize before Name");
			let i;
			[i, r] = jt(e, r), t.Name = kt.decode(i);
		} else if (i === 3) {
			if (t.Tsize !== void 0) throw Error("protobuf: (PBLink) duplicate Tsize section");
			if (n !== 0) throw Error(`protobuf: (PBLink) wrong wireType (${n}) for Tsize`);
			[t.Tsize, r] = At(e, r);
		} else throw Error(`protobuf: (PBLink) invalid fieldNumber, expected 1, 2 or 3, got ${i}`);
	}
	/* c8 ignore next 3 */
	if (r > n) throw Error("protobuf: (PBLink) unexpected end of data");
	return t;
}
function Pt(e) {
	let t = e.length, n = 0, r, i = !1, a;
	for (; n < t;) {
		let t, o;
		if ([t, o, n] = Mt(e, n), t !== 2) throw Error(`protobuf: (PBNode) invalid wireType, expected 2, got ${t}`);
		if (o === 1) {
			if (a) throw Error("protobuf: (PBNode) duplicate Data section");
			[a, n] = jt(e, n), r && (i = !0);
		} else if (o === 2) {
			if (i) throw Error("protobuf: (PBNode) duplicate Links section");
			r ||= [];
			let t;
			[t, n] = jt(e, n), r.push(Nt(t));
		} else throw Error(`protobuf: (PBNode) invalid fieldNumber, expected 1 or 2, got ${o}`);
	}
	/* c8 ignore next 3 */
	if (n > t) throw Error("protobuf: (PBNode) unexpected end of data");
	let o = {};
	return a && (o.Data = a), o.Links = r || [], o;
}
// node_modules/.pnpm/@ipld+dag-pb@4.2.0/node_modules/@ipld/dag-pb/src/pb-encode.js
var Ft = new TextEncoder(), It = 2 ** 32, Lt = 2 ** 31;
function Rt(e, t) {
	let n = t.length;
	if (typeof e.Tsize == "number") {
		if (e.Tsize < 0) throw Error("Tsize cannot be negative");
		if (!Number.isSafeInteger(e.Tsize)) throw Error("Tsize too large for encoding");
		n = Ut(t, n, e.Tsize) - 1, t[n] = 24;
	}
	if (typeof e.Name == "string") {
		let r = Ft.encode(e.Name);
		n -= r.length, t.set(r, n), n = Ut(t, n, r.length) - 1, t[n] = 18;
	}
	return e.Hash && (n -= e.Hash.length, t.set(e.Hash, n), n = Ut(t, n, e.Hash.length) - 1, t[n] = 10), t.length - n;
}
function zt(e, t, n) {
	return e -= t.Data.length, n.set(t.Data, e), e = Ut(n, e, t.Data.length) - 1, n[e] = 10, e;
}
function Bt(e, t) {
	let n = Ht(e), r = new Uint8Array(n), i = n, a = t?.fieldOrder === "data-first" ? t.fieldOrder : "links-first";
	if (e.Data && a === "links-first" && (i = zt(i, e, r)), e.Links) for (let t = e.Links.length - 1; t >= 0; t--) {
		let n = Rt(e.Links[t], r.subarray(0, i));
		i -= n, i = Ut(r, i, n) - 1, r[i] = 18;
	}
	return e.Data && a === "data-first" && (i = zt(i, e, r)), r;
}
function Vt(e) {
	let t = 0;
	if (e.Hash) {
		let n = e.Hash.length;
		t += 1 + n + Wt(n);
	}
	if (typeof e.Name == "string") {
		let n = Ft.encode(e.Name).length;
		t += 1 + n + Wt(n);
	}
	return typeof e.Tsize == "number" && (t += 1 + Wt(e.Tsize)), t;
}
function Ht(e) {
	let t = 0;
	if (e.Data) {
		let n = e.Data.length;
		t += 1 + n + Wt(n);
	}
	if (e.Links) for (let n of e.Links) {
		let e = Vt(n);
		t += 1 + e + Wt(e);
	}
	return t;
}
function Ut(e, t, n) {
	t -= Wt(n);
	let r = t;
	for (; n >= Lt;) e[t++] = n & 127 | 128, n /= 128;
	for (; n >= 128;) e[t++] = n & 127 | 128, n >>>= 7;
	return e[t] = n, r;
}
function Wt(e) {
	return e % 2 == 0 && e++, Math.floor((Gt(e) + 6) / 7);
}
function Gt(e) {
	let t = 0;
	return e >= It && (e = Math.floor(e / It), t = 32), e >= 65536 && (e >>>= 16, t += 16), e >= 256 && (e >>>= 8, t += 8), t + Kt[e];
}
var Kt = [
	0,
	1,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8
], qt = ["Data", "Links"], Jt = [
	"Hash",
	"Name",
	"Tsize"
], Yt = new TextEncoder();
function Xt(e, t) {
	if (e === t) return 0;
	let n = e.Name ? Yt.encode(e.Name) : [], r = t.Name ? Yt.encode(t.Name) : [], i = n.length, a = r.length;
	for (let e = 0, t = Math.min(i, a); e < t; ++e) if (n[e] !== r[e]) {
		i = n[e], a = r[e];
		break;
	}
	return i < a ? -1 : +(a < i);
}
function Zt(e, t) {
	return !Object.keys(e).some((e) => !t.includes(e));
}
function Qt(e) {
	if (typeof e.asCID == "object") {
		let t = xt.asCID(e);
		if (!t) throw TypeError("Invalid DAG-PB form");
		return { Hash: t };
	}
	if (typeof e != "object" || Array.isArray(e)) throw TypeError("Invalid DAG-PB form");
	let t = {};
	if (e.Hash) {
		let n = xt.asCID(e.Hash);
		try {
			n || (typeof e.Hash == "string" ? n = xt.parse(e.Hash) : e.Hash instanceof Uint8Array && (n = xt.decode(e.Hash)));
		} catch (e) {
			throw TypeError(`Invalid DAG-PB form: ${e.message}`);
		}
		n && (t.Hash = n);
	}
	if (!t.Hash) throw TypeError("Invalid DAG-PB form");
	return typeof e.Name == "string" && (t.Name = e.Name), typeof e.Tsize == "number" && (t.Tsize = e.Tsize), t;
}
function v(e) {
	if ((e instanceof Uint8Array || typeof e == "string") && (e = { Data: e }), typeof e != "object" || Array.isArray(e)) throw TypeError("Invalid DAG-PB form");
	let t = {};
	if (e.Data !== void 0) {
		if (typeof e.Data == "string") t.Data = Yt.encode(e.Data);
		else if (e.Data instanceof Uint8Array) t.Data = e.Data;
		else throw TypeError("Invalid DAG-PB form");
	}
	if (e.Links !== void 0) {
		if (Array.isArray(e.Links)) t.Links = e.Links.map(Qt), t.Links.sort(Xt);
		else throw TypeError("Invalid DAG-PB form");
	} else t.Links = [];
	return t;
}
function $t(e) {
	if (!e || typeof e != "object" || Array.isArray(e) || e instanceof Uint8Array || e["/"] && e["/"] === e.bytes) throw TypeError("Invalid DAG-PB form");
	if (!Zt(e, qt)) throw TypeError("Invalid DAG-PB form (extraneous properties)");
	if (e.Data !== void 0 && !(e.Data instanceof Uint8Array)) throw TypeError("Invalid DAG-PB form (Data must be bytes)");
	if (!Array.isArray(e.Links)) throw TypeError("Invalid DAG-PB form (Links must be a list)");
	for (let t = 0; t < e.Links.length; t++) {
		let n = e.Links[t];
		if (!n || typeof n != "object" || Array.isArray(n) || n instanceof Uint8Array || n["/"] && n["/"] === n.bytes) throw TypeError("Invalid DAG-PB form (bad link)");
		if (!Zt(n, Jt)) throw TypeError("Invalid DAG-PB form (extraneous properties on link)");
		if (n.Hash === void 0) throw TypeError("Invalid DAG-PB form (link must have a Hash)");
		if (n.Hash == null || !n.Hash["/"] || n.Hash["/"] !== n.Hash.bytes) throw TypeError("Invalid DAG-PB form (link Hash must be a CID)");
		if (n.Name !== void 0 && typeof n.Name != "string") throw TypeError("Invalid DAG-PB form (link Name must be a string)");
		if (n.Tsize !== void 0) {
			if (typeof n.Tsize != "number" || n.Tsize % 1 != 0) throw TypeError("Invalid DAG-PB form (link Tsize must be an integer)");
			if (n.Tsize < 0) throw TypeError("Invalid DAG-PB form (link Tsize cannot be negative)");
		}
		if (t > 0 && Xt(n, e.Links[t - 1]) === -1) throw TypeError("Invalid DAG-PB form (links must be sorted by Name bytes)");
	}
}
function en(e, t = []) {
	return v({
		Data: e,
		Links: t
	});
}
function tn(e, t, n) {
	return Qt({
		Hash: n,
		Name: e,
		Tsize: t
	});
}
function nn(e) {
	return e instanceof ArrayBuffer ? new Uint8Array(e, 0, e.byteLength) : e;
}
// node_modules/.pnpm/@ipld+dag-pb@4.2.0/node_modules/@ipld/dag-pb/src/index.js
var rn = /* @__PURE__ */ s({
	code: () => 112,
	createLink: () => tn,
	createNode: () => en,
	decode: () => b,
	encode: () => y,
	name: () => an,
	prepare: () => v,
	validate: () => $t
}), an = "dag-pb";
function y(e, t) {
	$t(e);
	let n = {};
	return e.Links && (n.Links = e.Links.map((e) => {
		let t = {};
		return e.Hash && (t.Hash = e.Hash.bytes), e.Name !== void 0 && (t.Name = e.Name), e.Tsize !== void 0 && (t.Tsize = e.Tsize), t;
	})), e.Data && (n.Data = e.Data), Bt(n, t);
}
function b(e) {
	let t = Pt(nn(e)), n = {};
	return t.Data && (n.Data = t.Data), t.Links && (n.Links = t.Links.map((e) => {
		let t = {};
		try {
			t.Hash = xt.decode(e.Hash);
		} catch {}
		if (!t.Hash) throw Error("Invalid Hash field found in link, expected CID");
		return e.Name !== void 0 && (t.Name = e.Name), e.Tsize !== void 0 && (t.Tsize = e.Tsize), t;
	})), n;
}
// node_modules/.pnpm/ipfs-unixfs@12.0.2/node_modules/ipfs-unixfs/dist/src/errors.js
var on = class e extends Error {
	static name = "InvalidTypeError";
	static code = "ERR_INVALID_TYPE";
	name = e.name;
	code = e.code;
	constructor(e = "Invalid type") {
		super(e);
	}
}, sn = 128, cn = 2 ** 14, ln = 2 ** 21, un = 2 ** 28, dn = 2 ** 35, fn = 2 ** 42, pn = 2 ** 49, x = 128, mn = 127;
function hn(e) {
	if (e < sn) return 1;
	if (e < cn) return 2;
	if (e < ln) return 3;
	if (e < un) return 4;
	if (e < dn) return 5;
	if (e < fn) return 6;
	if (e < pn) return 7;
	if (e > 2 ** 53 - 1) throw RangeError("Could not encode varint");
	return 8;
}
function gn(e, t, n = 0) {
	switch (hn(e)) {
		case 8: t[n++] = e & 255 | x, e /= 128;
		case 7: t[n++] = e & 255 | x, e /= 128;
		case 6: t[n++] = e & 255 | x, e /= 128;
		case 5: t[n++] = e & 255 | x, e /= 128;
		case 4: t[n++] = e & 255 | x, e >>>= 7;
		case 3: t[n++] = e & 255 | x, e >>>= 7;
		case 2: t[n++] = e & 255 | x, e >>>= 7;
		case 1:
			t[n++] = e & 255, e >>>= 7;
			break;
		default: throw Error("unreachable");
	}
	return t;
}
function _n(e, t) {
	let n = e[t], r = 0;
	if (r += n & mn, n < x || (n = e[t + 1], r += (n & mn) << 7, n < x) || (n = e[t + 2], r += (n & mn) << 14, n < x) || (n = e[t + 3], r += (n & mn) << 21, n < x) || (n = e[t + 4], r += (n & mn) * un, n < x) || (n = e[t + 5], r += (n & mn) * dn, n < x) || (n = e[t + 6], r += (n & mn) * fn, n < x) || (n = e[t + 7], r += (n & mn) * pn, n < x)) return r;
	throw RangeError("Could not decode varint");
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/utils/float.js
var vn = new Float32Array([-0]), yn = new Uint8Array(vn.buffer);
function bn(e, t, n) {
	vn[0] = e, t[n] = yn[0], t[n + 1] = yn[1], t[n + 2] = yn[2], t[n + 3] = yn[3];
}
function xn(e, t) {
	return yn[0] = e[t], yn[1] = e[t + 1], yn[2] = e[t + 2], yn[3] = e[t + 3], vn[0];
}
var Sn = new Float64Array([-0]), S = new Uint8Array(Sn.buffer);
function Cn(e, t, n) {
	Sn[0] = e, t[n] = S[0], t[n + 1] = S[1], t[n + 2] = S[2], t[n + 3] = S[3], t[n + 4] = S[4], t[n + 5] = S[5], t[n + 6] = S[6], t[n + 7] = S[7];
}
function wn(e, t) {
	return S[0] = e[t], S[1] = e[t + 1], S[2] = e[t + 2], S[3] = e[t + 3], S[4] = e[t + 4], S[5] = e[t + 5], S[6] = e[t + 6], S[7] = e[t + 7], Sn[0];
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/utils/longbits.js
var Tn = BigInt(2 ** 53 - 1), En = BigInt(-(2 ** 53 - 1)), Dn = class e {
	lo;
	hi;
	constructor(e, t) {
		this.lo = e | 0, this.hi = t | 0;
	}
	toNumber(e = !1) {
		if (!e && this.hi >>> 31 > 0) {
			let e = ~this.lo + 1 >>> 0, t = ~this.hi >>> 0;
			return e === 0 && (t = t + 1 >>> 0), -(e + t * 4294967296);
		}
		return this.lo + this.hi * 4294967296;
	}
	toBigInt(e = !1) {
		if (e) return BigInt(this.lo >>> 0) + (BigInt(this.hi >>> 0) << 32n);
		if (this.hi >>> 31) {
			let e = ~this.lo + 1 >>> 0, t = ~this.hi >>> 0;
			return e === 0 && (t = t + 1 >>> 0), -(BigInt(e) + (BigInt(t) << 32n));
		}
		return BigInt(this.lo >>> 0) + (BigInt(this.hi >>> 0) << 32n);
	}
	toString(e = !1) {
		return this.toBigInt(e).toString();
	}
	zzEncode() {
		let e = this.hi >> 31;
		return this.hi = ((this.hi << 1 | this.lo >>> 31) ^ e) >>> 0, this.lo = (this.lo << 1 ^ e) >>> 0, this;
	}
	zzDecode() {
		let e = -(this.lo & 1);
		return this.lo = ((this.lo >>> 1 | this.hi << 31) ^ e) >>> 0, this.hi = (this.hi >>> 1 ^ e) >>> 0, this;
	}
	length() {
		let e = this.lo, t = (this.lo >>> 28 | this.hi << 4) >>> 0, n = this.hi >>> 24;
		return n === 0 ? t === 0 ? e < 16384 ? e < 128 ? 1 : 2 : e < 2097152 ? 3 : 4 : t < 16384 ? t < 128 ? 5 : 6 : t < 2097152 ? 7 : 8 : n < 128 ? 9 : 10;
	}
	static fromBigInt(t) {
		if (t === 0n) return On;
		if (t < Tn && t > En) return this.fromNumber(Number(t));
		let n = t < 0n;
		n && (t = -t);
		let r = t >> 32n, i = t - (r << 32n);
		return n && (r = ~r | 0n, i = ~i | 0n, ++i > kn && (i = 0n, ++r > kn && (r = 0n))), new e(Number(i), Number(r));
	}
	static fromNumber(t) {
		if (t === 0) return On;
		let n = t < 0;
		n && (t = -t);
		let r = t >>> 0, i = (t - r) / 4294967296 >>> 0;
		return n && (i = ~i >>> 0, r = ~r >>> 0, ++r > 4294967295 && (r = 0, ++i > 4294967295 && (i = 0))), new e(r, i);
	}
	static from(t) {
		return typeof t == "number" ? e.fromNumber(t) : typeof t == "bigint" ? e.fromBigInt(t) : typeof t == "string" ? e.fromBigInt(BigInt(t)) : t.low != null || t.high != null ? new e(t.low >>> 0, t.high >>> 0) : On;
	}
}, On = new Dn(0, 0);
On.toBigInt = function() {
	return 0n;
}, On.zzEncode = On.zzDecode = function() {
	return this;
}, On.length = function() {
	return 1;
};
var kn = 4294967296n;
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/utils/utf8.js
function An(e) {
	let t = 0, n = 0;
	for (let r = 0; r < e.length; ++r) n = e.charCodeAt(r), n < 128 ? t += 1 : n < 2048 ? t += 2 : (n & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 ? (++r, t += 4) : t += 3;
	return t;
}
function jn(e, t, n) {
	if (n - t < 1) return "";
	let r, i = [], a = 0, o;
	for (; t < n;) o = e[t++], o < 128 ? i[a++] = o : o > 191 && o < 224 ? i[a++] = (o & 31) << 6 | e[t++] & 63 : o > 239 && o < 365 ? (o = ((o & 7) << 18 | (e[t++] & 63) << 12 | (e[t++] & 63) << 6 | e[t++] & 63) - 65536, i[a++] = 55296 + (o >> 10), i[a++] = 56320 + (o & 1023)) : i[a++] = (o & 15) << 12 | (e[t++] & 63) << 6 | e[t++] & 63, a > 8191 && ((r ??= []).push(String.fromCharCode.apply(String, i)), a = 0);
	return r == null ? String.fromCharCode.apply(String, i.slice(0, a)) : (a > 0 && r.push(String.fromCharCode.apply(String, i.slice(0, a))), r.join(""));
}
function Mn(e, t, n) {
	let r = n, i, a;
	for (let r = 0; r < e.length; ++r) i = e.charCodeAt(r), i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = i >> 6 | 192, t[n++] = i & 63 | 128) : (i & 64512) == 55296 && ((a = e.charCodeAt(r + 1)) & 64512) == 56320 ? (i = 65536 + ((i & 1023) << 10) + (a & 1023), ++r, t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128) : (t[n++] = i >> 12 | 224, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128);
	return n - r;
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/utils/reader.js
/* istanbul ignore next */
function C(e, t) {
	return RangeError(`index out of range: ${e.pos} + ${t ?? 1} > ${e.len}`);
}
function Nn(e, t) {
	return (e[t - 4] | e[t - 3] << 8 | e[t - 2] << 16 | e[t - 1] << 24) >>> 0;
}
var Pn = class {
	buf;
	pos;
	len;
	_slice = Uint8Array.prototype.subarray;
	constructor(e) {
		this.buf = e, this.pos = 0, this.len = e.length;
	}
	uint32() {
		let e = 4294967295;
		if (e = (this.buf[this.pos] & 127) >>> 0, this.buf[this.pos++] < 128 || (e = (e | (this.buf[this.pos] & 127) << 7) >>> 0, this.buf[this.pos++] < 128) || (e = (e | (this.buf[this.pos] & 127) << 14) >>> 0, this.buf[this.pos++] < 128) || (e = (e | (this.buf[this.pos] & 127) << 21) >>> 0, this.buf[this.pos++] < 128) || (e = (e | (this.buf[this.pos] & 15) << 28) >>> 0, this.buf[this.pos++] < 128)) return e;
		if ((this.pos += 5) > this.len) throw this.pos = this.len, C(this, 10);
		return e;
	}
	int32() {
		return this.uint32() | 0;
	}
	sint32() {
		let e = this.uint32();
		return e >>> 1 ^ -(e & 1);
	}
	bool() {
		return this.uint32() !== 0;
	}
	fixed32() {
		if (this.pos + 4 > this.len) throw C(this, 4);
		return Nn(this.buf, this.pos += 4);
	}
	sfixed32() {
		if (this.pos + 4 > this.len) throw C(this, 4);
		return Nn(this.buf, this.pos += 4) | 0;
	}
	float() {
		if (this.pos + 4 > this.len) throw C(this, 4);
		let e = xn(this.buf, this.pos);
		return this.pos += 4, e;
	}
	double() {
		/* istanbul ignore if */
		if (this.pos + 8 > this.len) throw C(this, 4);
		let e = wn(this.buf, this.pos);
		return this.pos += 8, e;
	}
	bytes() {
		let e = this.uint32(), t = this.pos, n = this.pos + e;
		/* istanbul ignore if */
		if (n > this.len) throw C(this, e);
		return this.pos += e, t === n ? /* @__PURE__ */ new Uint8Array() : this.buf.subarray(t, n);
	}
	string() {
		let e = this.bytes();
		return jn(e, 0, e.length);
	}
	skip(e) {
		if (typeof e == "number") {
			/* istanbul ignore if */
			if (this.pos + e > this.len) throw C(this, e);
			this.pos += e;
		} else do
			/* istanbul ignore if */
			if (this.pos >= this.len) throw C(this);
		while (this.buf[this.pos++] & 128);
		return this;
	}
	skipType(e) {
		switch (e) {
			case 0:
				this.skip();
				break;
			case 1:
				this.skip(8);
				break;
			case 2:
				this.skip(this.uint32());
				break;
			case 3:
				for (; (e = this.uint32() & 7) != 4;) this.skipType(e);
				break;
			case 5:
				this.skip(4);
				break;
			/* istanbul ignore next */
			default: throw Error(`invalid wire type ${e} at offset ${this.pos}`);
		}
		return this;
	}
	readLongVarint() {
		let e = new Dn(0, 0), t = 0;
		if (this.len - this.pos > 4) {
			for (; t < 4; ++t) if (e.lo = (e.lo | (this.buf[this.pos] & 127) << t * 7) >>> 0, this.buf[this.pos++] < 128) return e;
			if (e.lo = (e.lo | (this.buf[this.pos] & 127) << 28) >>> 0, e.hi = (e.hi | (this.buf[this.pos] & 127) >> 4) >>> 0, this.buf[this.pos++] < 128) return e;
			t = 0;
		} else {
			for (; t < 3; ++t) {
				/* istanbul ignore if */
				if (this.pos >= this.len) throw C(this);
				if (e.lo = (e.lo | (this.buf[this.pos] & 127) << t * 7) >>> 0, this.buf[this.pos++] < 128) return e;
			}
			return e.lo = (e.lo | (this.buf[this.pos++] & 127) << t * 7) >>> 0, e;
		}
		if (this.len - this.pos > 4) {
			for (; t < 5; ++t) if (e.hi = (e.hi | (this.buf[this.pos] & 127) << t * 7 + 3) >>> 0, this.buf[this.pos++] < 128) return e;
		} else for (; t < 5; ++t) {
			if (this.pos >= this.len) throw C(this);
			if (e.hi = (e.hi | (this.buf[this.pos] & 127) << t * 7 + 3) >>> 0, this.buf[this.pos++] < 128) return e;
		}
		throw Error("invalid varint encoding");
	}
	readFixed64() {
		if (this.pos + 8 > this.len) throw C(this, 8);
		return new Dn(Nn(this.buf, this.pos += 4), Nn(this.buf, this.pos += 4));
	}
	int64() {
		return this.readLongVarint().toBigInt();
	}
	int64Number() {
		return this.readLongVarint().toNumber();
	}
	int64String() {
		return this.readLongVarint().toString();
	}
	uint64() {
		return this.readLongVarint().toBigInt(!0);
	}
	uint64Number() {
		let e = _n(this.buf, this.pos);
		return this.pos += hn(e), e;
	}
	uint64String() {
		return this.readLongVarint().toString(!0);
	}
	sint64() {
		return this.readLongVarint().zzDecode().toBigInt();
	}
	sint64Number() {
		return this.readLongVarint().zzDecode().toNumber();
	}
	sint64String() {
		return this.readLongVarint().zzDecode().toString();
	}
	fixed64() {
		return this.readFixed64().toBigInt();
	}
	fixed64Number() {
		return this.readFixed64().toNumber();
	}
	fixed64String() {
		return this.readFixed64().toString();
	}
	sfixed64() {
		return this.readFixed64().toBigInt();
	}
	sfixed64Number() {
		return this.readFixed64().toNumber();
	}
	sfixed64String() {
		return this.readFixed64().toString();
	}
};
function Fn(e) {
	return new Pn(e instanceof Uint8Array ? e : e.subarray());
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/decode.js
function In(e, t, n) {
	let r = Fn(e);
	return t.decode(r, void 0, n);
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/bytes.js
function Ln(e, t) {
	if (e === t) return !0;
	if (e.byteLength !== t.byteLength) return !1;
	for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function Rn(e) {
	if (e instanceof Uint8Array && e.constructor.name === "Uint8Array") return e;
	if (e instanceof ArrayBuffer) return new Uint8Array(e);
	if (ArrayBuffer.isView(e)) return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
	throw Error("Unknown type, must be binary type");
}
function zn(e) {
	return new TextEncoder().encode(e);
}
function Bn(e) {
	return new TextDecoder().decode(e);
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/vendor/base-x.js
function Vn(e, t) {
	if (e.length >= 255) throw TypeError("Alphabet too long");
	for (var n = /* @__PURE__ */ new Uint8Array(256), r = 0; r < n.length; r++) n[r] = 255;
	for (var i = 0; i < e.length; i++) {
		var a = e.charAt(i), o = a.charCodeAt(0);
		if (n[o] !== 255) throw TypeError(a + " is ambiguous");
		n[o] = i;
	}
	var s = e.length, c = e.charAt(0), l = Math.log(s) / Math.log(256), u = Math.log(256) / Math.log(s);
	function d(t) {
		if (t instanceof Uint8Array || (ArrayBuffer.isView(t) ? t = new Uint8Array(t.buffer, t.byteOffset, t.byteLength) : Array.isArray(t) && (t = Uint8Array.from(t))), !(t instanceof Uint8Array)) throw TypeError("Expected Uint8Array");
		if (t.length === 0) return "";
		for (var n = 0, r = 0, i = 0, a = t.length; i !== a && t[i] === 0;) i++, n++;
		for (var o = (a - i) * u + 1 >>> 0, l = new Uint8Array(o); i !== a;) {
			for (var d = t[i], f = 0, p = o - 1; (d !== 0 || f < r) && p !== -1; p--, f++) d += 256 * l[p] >>> 0, l[p] = d % s >>> 0, d = d / s >>> 0;
			if (d !== 0) throw Error("Non-zero carry");
			r = f, i++;
		}
		for (var m = o - r; m !== o && l[m] === 0;) m++;
		for (var h = c.repeat(n); m < o; ++m) h += e.charAt(l[m]);
		return h;
	}
	function f(e) {
		if (typeof e != "string") throw TypeError("Expected String");
		if (e.length === 0) return /* @__PURE__ */ new Uint8Array();
		var t = 0;
		if (e[t] !== " ") {
			for (var r = 0, i = 0; e[t] === c;) r++, t++;
			for (var a = (e.length - t) * l + 1 >>> 0, o = new Uint8Array(a); e[t];) {
				var u = n[e.charCodeAt(t)];
				if (u === 255) return;
				for (var d = 0, f = a - 1; (u !== 0 || d < i) && f !== -1; f--, d++) u += s * o[f] >>> 0, o[f] = u % 256 >>> 0, u = u / 256 >>> 0;
				if (u !== 0) throw Error("Non-zero carry");
				i = d, t++;
			}
			if (e[t] !== " ") {
				for (var p = a - i; p !== a && o[p] === 0;) p++;
				for (var m = new Uint8Array(r + (a - p)), h = r; p !== a;) m[h++] = o[p++];
				return m;
			}
		}
	}
	function p(e) {
		var n = f(e);
		if (n) return n;
		throw Error(`Non-${t} character`);
	}
	return {
		encode: d,
		decodeUnsafe: f,
		decode: p
	};
}
var Hn = Vn, Un = class {
	name;
	prefix;
	baseEncode;
	constructor(e, t, n) {
		this.name = e, this.prefix = t, this.baseEncode = n;
	}
	encode(e) {
		if (e instanceof Uint8Array) return `${this.prefix}${this.baseEncode(e)}`;
		throw Error("Unknown type, must be binary type");
	}
}, Wn = class {
	name;
	prefix;
	baseDecode;
	prefixCodePoint;
	constructor(e, t, n) {
		this.name = e, this.prefix = t;
		let r = t.codePointAt(0);
		/* c8 ignore next 3 */
		if (r === void 0) throw Error("Invalid prefix character");
		this.prefixCodePoint = r, this.baseDecode = n;
	}
	decode(e) {
		if (typeof e == "string") {
			if (e.codePointAt(0) !== this.prefixCodePoint) throw Error(`Unable to decode multibase string ${JSON.stringify(e)}, ${this.name} decoder only supports inputs prefixed with ${this.prefix}`);
			return this.baseDecode(e.slice(this.prefix.length));
		}
		throw Error("Can only multibase decode strings");
	}
	or(e) {
		return Kn(this, e);
	}
}, Gn = class {
	decoders;
	constructor(e) {
		this.decoders = e;
	}
	or(e) {
		return Kn(this, e);
	}
	decode(e) {
		let t = e[0], n = this.decoders[t];
		if (n != null) return n.decode(e);
		throw RangeError(`Unable to decode multibase string ${JSON.stringify(e)}, only inputs prefixed with ${Object.keys(this.decoders)} are supported`);
	}
};
function Kn(e, t) {
	return new Gn({
		...e.decoders ?? { [e.prefix]: e },
		...t.decoders ?? { [t.prefix]: t }
	});
}
var qn = class {
	name;
	prefix;
	baseEncode;
	baseDecode;
	encoder;
	decoder;
	constructor(e, t, n, r) {
		this.name = e, this.prefix = t, this.baseEncode = n, this.baseDecode = r, this.encoder = new Un(e, t, n), this.decoder = new Wn(e, t, r);
	}
	encode(e) {
		return this.encoder.encode(e);
	}
	decode(e) {
		return this.decoder.decode(e);
	}
};
function Jn({ name: e, prefix: t, encode: n, decode: r }) {
	return new qn(e, t, n, r);
}
function Yn({ name: e, prefix: t, alphabet: n }) {
	let { encode: r, decode: i } = Hn(n, e);
	return Jn({
		prefix: t,
		name: e,
		encode: r,
		decode: (e) => Rn(i(e))
	});
}
function Xn(e, t, n, r) {
	let i = e.length;
	for (; e[i - 1] === "=";) --i;
	let a = new Uint8Array(i * n / 8 | 0), o = 0, s = 0, c = 0;
	for (let l = 0; l < i; ++l) {
		let i = t[e[l]];
		if (i === void 0) throw SyntaxError(`Non-${r} character`);
		s = s << n | i, o += n, o >= 8 && (o -= 8, a[c++] = 255 & s >> o);
	}
	if (o >= n || 255 & s << 8 - o) throw SyntaxError("Unexpected end of data");
	return a;
}
function Zn(e, t, n) {
	let r = t[t.length - 1] === "=", i = (1 << n) - 1, a = "", o = 0, s = 0;
	for (let r = 0; r < e.length; ++r) for (s = s << 8 | e[r], o += 8; o > n;) o -= n, a += t[i & s >> o];
	if (o !== 0 && (a += t[i & s << n - o]), r) for (; a.length * n & 7;) a += "=";
	return a;
}
function Qn(e) {
	let t = {};
	for (let n = 0; n < e.length; ++n) t[e[n]] = n;
	return t;
}
function w({ name: e, prefix: t, bitsPerChar: n, alphabet: r }) {
	let i = Qn(r);
	return Jn({
		prefix: t,
		name: e,
		encode(e) {
			return Zn(e, r, n);
		},
		decode(t) {
			return Xn(t, i, n, e);
		}
	});
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/bases/base10.js
var $n = /* @__PURE__ */ s({ base10: () => er }), er = Yn({
	prefix: "9",
	name: "base10",
	alphabet: "0123456789"
}), tr = /* @__PURE__ */ s({
	base16: () => nr,
	base16upper: () => rr
}), nr = w({
	prefix: "f",
	name: "base16",
	alphabet: "0123456789abcdef",
	bitsPerChar: 4
}), rr = w({
	prefix: "F",
	name: "base16upper",
	alphabet: "0123456789ABCDEF",
	bitsPerChar: 4
}), ir = /* @__PURE__ */ s({ base2: () => ar }), ar = w({
	prefix: "0",
	name: "base2",
	alphabet: "01",
	bitsPerChar: 1
}), or = /* @__PURE__ */ s({ base256emoji: () => fr }), sr = Array.from("🚀🪐☄🛰🌌🌑🌒🌓🌔🌕🌖🌗🌘🌍🌏🌎🐉☀💻🖥💾💿😂❤😍🤣😊🙏💕😭😘👍😅👏😁🔥🥰💔💖💙😢🤔😆🙄💪😉☺👌🤗💜😔😎😇🌹🤦🎉💞✌✨🤷😱😌🌸🙌😋💗💚😏💛🙂💓🤩😄😀🖤😃💯🙈👇🎶😒🤭❣😜💋👀😪😑💥🙋😞😩😡🤪👊🥳😥🤤👉💃😳✋😚😝😴🌟😬🙃🍀🌷😻😓⭐✅🥺🌈😈🤘💦✔😣🏃💐☹🎊💘😠☝😕🌺🎂🌻😐🖕💝🙊😹🗣💫💀👑🎵🤞😛🔴😤🌼😫⚽🤙☕🏆🤫👈😮🙆🍻🍃🐶💁😲🌿🧡🎁⚡🌞🎈❌✊👋😰🤨😶🤝🚶💰🍓💢🤟🙁🚨💨🤬✈🎀🍺🤓😙💟🌱😖👶🥴▶➡❓💎💸⬇😨🌚🦋😷🕺⚠🙅😟😵👎🤲🤠🤧📌🔵💅🧐🐾🍒😗🤑🌊🤯🐷☎💧😯💆👆🎤🙇🍑❄🌴💣🐸💌📍🥀🤢👅💡💩👐📸👻🤐🤮🎼🥵🚩🍎🍊👼💍📣🥂"), cr = sr.reduce((e, t, n) => (e[n] = t, e), []), lr = sr.reduce((e, t, n) => {
	let r = t.codePointAt(0);
	if (r == null) throw Error(`Invalid character: ${t}`);
	return e[r] = n, e;
}, []);
function ur(e) {
	return e.reduce((e, t) => (e += cr[t], e), "");
}
function dr(e) {
	let t = [];
	for (let n of e) {
		let e = n.codePointAt(0);
		if (e == null) throw Error(`Invalid character: ${n}`);
		let r = lr[e];
		if (r == null) throw Error(`Non-base256emoji character: ${n}`);
		t.push(r);
	}
	return new Uint8Array(t);
}
var fr = Jn({
	prefix: "🚀",
	name: "base256emoji",
	encode: ur,
	decode: dr
}), pr = /* @__PURE__ */ s({
	base32: () => mr,
	base32hex: () => vr,
	base32hexpad: () => br,
	base32hexpadupper: () => xr,
	base32hexupper: () => yr,
	base32pad: () => gr,
	base32padupper: () => _r,
	base32upper: () => hr,
	base32z: () => Sr
}), mr = w({
	prefix: "b",
	name: "base32",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567",
	bitsPerChar: 5
}), hr = w({
	prefix: "B",
	name: "base32upper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",
	bitsPerChar: 5
}), gr = w({
	prefix: "c",
	name: "base32pad",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567=",
	bitsPerChar: 5
}), _r = w({
	prefix: "C",
	name: "base32padupper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=",
	bitsPerChar: 5
}), vr = w({
	prefix: "v",
	name: "base32hex",
	alphabet: "0123456789abcdefghijklmnopqrstuv",
	bitsPerChar: 5
}), yr = w({
	prefix: "V",
	name: "base32hexupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV",
	bitsPerChar: 5
}), br = w({
	prefix: "t",
	name: "base32hexpad",
	alphabet: "0123456789abcdefghijklmnopqrstuv=",
	bitsPerChar: 5
}), xr = w({
	prefix: "T",
	name: "base32hexpadupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=",
	bitsPerChar: 5
}), Sr = w({
	prefix: "h",
	name: "base32z",
	alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769",
	bitsPerChar: 5
}), Cr = /* @__PURE__ */ s({
	base36: () => wr,
	base36upper: () => Tr
}), wr = Yn({
	prefix: "k",
	name: "base36",
	alphabet: "0123456789abcdefghijklmnopqrstuvwxyz"
}), Tr = Yn({
	prefix: "K",
	name: "base36upper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
}), Er = /* @__PURE__ */ s({
	base58btc: () => Dr,
	base58flickr: () => Or
}), Dr = Yn({
	name: "base58btc",
	prefix: "z",
	alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
}), Or = Yn({
	name: "base58flickr",
	prefix: "Z",
	alphabet: "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"
}), kr = /* @__PURE__ */ s({
	base64: () => Ar,
	base64pad: () => jr,
	base64url: () => Mr,
	base64urlpad: () => Nr
}), Ar = w({
	prefix: "m",
	name: "base64",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
	bitsPerChar: 6
}), jr = w({
	prefix: "M",
	name: "base64pad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
	bitsPerChar: 6
}), Mr = w({
	prefix: "u",
	name: "base64url",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
	bitsPerChar: 6
}), Nr = w({
	prefix: "U",
	name: "base64urlpad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=",
	bitsPerChar: 6
}), Pr = /* @__PURE__ */ s({ base8: () => Fr }), Fr = w({
	prefix: "7",
	name: "base8",
	alphabet: "01234567",
	bitsPerChar: 3
}), Ir = /* @__PURE__ */ s({ identity: () => Lr }), Lr = Jn({
	prefix: "\0",
	name: "identity",
	encode: (e) => Bn(e),
	decode: (e) => zn(e)
});
new TextEncoder();
var Rr = new TextDecoder();
function zr(e) {
	return JSON.parse(Rr.decode(e));
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/codecs/raw.js
var Br = /* @__PURE__ */ s({
	code: () => 85,
	decode: () => Hr,
	encode: () => Vr,
	name: () => "raw"
});
function Vr(e) {
	return Rn(e);
}
function Hr(e) {
	return Rn(e);
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/vendor/varint.js
var Ur = qr, Wr = 128, Gr = -128, Kr = 2 ** 31;
function qr(e, t, n) {
	t ||= [], n ||= 0;
	for (var r = n; e >= Kr;) t[n++] = e & 255 | Wr, e /= 128;
	for (; e & Gr;) t[n++] = e & 255 | Wr, e >>>= 7;
	return t[n] = e | 0, qr.bytes = n - r + 1, t;
}
var Jr = Zr, Yr = 128, Xr = 127;
function Zr(e, t) {
	var n = 0, t = t || 0, r = 0, i = t, a, o = e.length;
	do {
		if (i >= o) throw Zr.bytes = 0, RangeError("Could not decode varint");
		a = e[i++], n += r < 28 ? (a & Xr) << r : (a & Xr) * 2 ** r, r += 7;
	} while (a >= Yr);
	return Zr.bytes = i - t, n;
}
var Qr = 128, $r = 2 ** 14, ei = 2 ** 21, ti = 2 ** 28, ni = 2 ** 35, ri = 2 ** 42, ii = 2 ** 49, ai = 2 ** 56, oi = 2 ** 63, si = {
	encode: Ur,
	decode: Jr,
	encodingLength: function(e) {
		return e < Qr ? 1 : e < $r ? 2 : e < ei ? 3 : e < ti ? 4 : e < ni ? 5 : e < ri ? 6 : e < ii ? 7 : e < ai ? 8 : e < oi ? 9 : 10;
	}
};
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/varint.js
function ci(e, t = 0) {
	return [si.decode(e, t), si.decode.bytes];
}
function li(e, t, n = 0) {
	return si.encode(e, t, n), t;
}
function ui(e) {
	return si.encodingLength(e);
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/hashes/digest.js
function di(e, t) {
	let n = t.byteLength, r = ui(e), i = r + ui(n), a = new Uint8Array(i + n);
	return li(e, a, 0), li(n, a, r), a.set(t, i), new mi(e, n, t, a);
}
function fi(e) {
	let t = Rn(e), [n, r] = ci(t), [i, a] = ci(t.subarray(r)), o = t.subarray(r + a);
	if (o.byteLength !== i) throw Error("Incorrect length");
	return new mi(n, i, o, t);
}
function pi(e, t) {
	if (e === t) return !0;
	{
		let n = t;
		return e.code === n.code && e.size === n.size && n.bytes instanceof Uint8Array && Ln(e.bytes, n.bytes);
	}
}
var mi = class {
	code;
	size;
	digest;
	bytes;
	constructor(e, t, n, r) {
		this.code = e, this.size = t, this.digest = n, this.bytes = r;
	}
}, hi = /* @__PURE__ */ s({ identity: () => bi }), gi = 0, _i = "identity", vi = Rn;
function yi(e, t) {
	if (t?.truncate != null && t.truncate !== e.byteLength) {
		if (t.truncate < 0 || t.truncate > e.byteLength) throw Error(`Invalid truncate option, must be less than or equal to ${e.byteLength}`);
		e = e.subarray(0, t.truncate);
	}
	return di(gi, vi(e));
}
var bi = {
	code: gi,
	name: _i,
	encode: vi,
	digest: yi
}, xi = 20;
function Si({ name: e, code: t, encode: n, minDigestLength: r, maxDigestLength: i }) {
	return new Ci(e, t, n, r, i);
}
var Ci = class {
	name;
	code;
	encode;
	minDigestLength;
	maxDigestLength;
	constructor(e, t, n, r, i) {
		this.name = e, this.code = t, this.encode = n, this.minDigestLength = r ?? xi, this.maxDigestLength = i;
	}
	digest(e, t) {
		if (t?.truncate != null) {
			if (t.truncate < this.minDigestLength) throw Error(`Invalid truncate option, must be greater than or equal to ${this.minDigestLength}`);
			if (this.maxDigestLength != null && t.truncate > this.maxDigestLength) throw Error(`Invalid truncate option, must be less than or equal to ${this.maxDigestLength}`);
		}
		if (e instanceof Uint8Array) {
			let n = this.encode(e);
			return n instanceof Uint8Array ? wi(n, this.code, t?.truncate) : n.then((e) => wi(e, this.code, t?.truncate));
		}
		throw Error("Unknown type, must be binary type");
	}
};
function wi(e, t, n) {
	if (n != null && n !== e.byteLength) {
		if (n > e.byteLength) throw Error(`Invalid truncate option, must be less than or equal to ${e.byteLength}`);
		e = e.subarray(0, n);
	}
	return di(t, e);
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/hashes/sha2-browser.js
var Ti = /* @__PURE__ */ s({
	sha256: () => Di,
	sha512: () => Oi
});
function Ei(e) {
	return async (t) => new Uint8Array(await crypto.subtle.digest(e, t));
}
var Di = Si({
	name: "sha2-256",
	code: 18,
	encode: Ei("SHA-256")
}), Oi = Si({
	name: "sha2-512",
	code: 19,
	encode: Ei("SHA-512")
});
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/cid.js
function ki(e, t) {
	let { bytes: n, version: r } = e;
	switch (r) {
		case 0: return Ni(n, ji(e), t ?? Dr.encoder);
		default: return Pi(n, ji(e), t ?? mr.encoder);
	}
}
var Ai = /* @__PURE__ */ new WeakMap();
function ji(e) {
	let t = Ai.get(e);
	if (t == null) {
		let t = /* @__PURE__ */ new Map();
		return Ai.set(e, t), t;
	}
	return t;
}
var T = class e {
	code;
	version;
	multihash;
	bytes;
	"/";
	constructor(e, t, n, r) {
		this.code = t, this.version = e, this.multihash = n, this.bytes = r, this["/"] = r;
	}
	get asCID() {
		return this;
	}
	get byteOffset() {
		return this.bytes.byteOffset;
	}
	get byteLength() {
		return this.bytes.byteLength;
	}
	toV0() {
		switch (this.version) {
			case 0: return this;
			case 1: {
				let { code: t, multihash: n } = this;
				if (t !== Fi) throw Error("Cannot convert a non dag-pb CID to CIDv0");
				if (n.code !== Ii) throw Error("Cannot convert non sha2-256 multihash CID to CIDv0");
				return e.createV0(n);
			}
			default: throw Error(`Can not convert CID version ${this.version} to version 0. This is a bug please report`);
		}
	}
	toV1() {
		switch (this.version) {
			case 0: {
				let { code: t, digest: n } = this.multihash, r = di(t, n);
				return e.createV1(this.code, r);
			}
			case 1: return this;
			default: throw Error(`Can not convert CID version ${this.version} to version 1. This is a bug please report`);
		}
	}
	equals(t) {
		return e.equals(this, t);
	}
	static equals(e, t) {
		let n = t;
		return n != null && e.code === n.code && e.version === n.version && pi(e.multihash, n.multihash);
	}
	toString(e) {
		return ki(this, e);
	}
	toJSON() {
		return { "/": ki(this) };
	}
	link() {
		return this;
	}
	[Symbol.toStringTag] = "CID";
	[Symbol.for("nodejs.util.inspect.custom")]() {
		return `CID(${this.toString()})`;
	}
	static asCID(t) {
		if (t == null) return null;
		let n = t;
		if (n instanceof e) return n;
		if (n["/"] != null && n["/"] === n.bytes || n.asCID === n) {
			let { version: t, code: r, multihash: i, bytes: a } = n;
			return new e(t, r, i, a ?? Li(t, r, i.bytes));
		}
		if (n[Ri] === !0) {
			let { version: t, multihash: r, code: i } = n, a = fi(r);
			return e.create(t, i, a);
		}
		return null;
	}
	static create(t, n, r) {
		if (typeof n != "number") throw Error("String codecs are no longer supported");
		if (!(r.bytes instanceof Uint8Array)) throw Error("Invalid digest");
		switch (t) {
			case 0:
				if (n !== Fi) throw Error(`Version 0 CID must use dag-pb (code: ${Fi}) block encoding`);
				return new e(t, n, r, r.bytes);
			case 1: {
				let i = Li(t, n, r.bytes);
				return new e(t, n, r, i);
			}
			default: throw Error("Invalid version");
		}
	}
	static createV0(t) {
		return e.create(0, Fi, t);
	}
	static createV1(t, n) {
		return e.create(1, t, n);
	}
	static decode(t) {
		let [n, r] = e.decodeFirst(t);
		if (r.length !== 0) throw Error("Incorrect length");
		return n;
	}
	static decodeFirst(t) {
		let n = e.inspectBytes(t), r = n.size - n.multihashSize, i = Rn(t.subarray(r, r + n.multihashSize));
		if (i.byteLength !== n.multihashSize) throw Error("Incorrect length");
		let a = i.subarray(n.multihashSize - n.digestSize), o = new mi(n.multihashCode, n.digestSize, a, i);
		return [n.version === 0 ? e.createV0(o) : e.createV1(n.codec, o), t.subarray(n.size)];
	}
	static inspectBytes(e) {
		let t = 0, n = () => {
			let [n, r] = ci(e.subarray(t));
			return t += r, n;
		}, r = n(), i = Fi;
		if (r === 18 ? (r = 0, t = 0) : i = n(), r !== 0 && r !== 1) throw RangeError(`Invalid CID version ${r}`);
		let a = t, o = n(), s = n(), c = t + s, l = c - a;
		return {
			version: r,
			codec: i,
			multihashCode: o,
			digestSize: s,
			multihashSize: l,
			size: c
		};
	}
	static parse(t, n) {
		let [r, i] = Mi(t, n), a = e.decode(i);
		if (a.version === 0 && t[0] !== "Q") throw Error("Version 0 CID string must not include multibase prefix");
		return ji(a).set(r, t), a;
	}
};
function Mi(e, t) {
	switch (e[0]) {
		case "Q": {
			let n = t ?? Dr;
			return [Dr.prefix, n.decode(`${Dr.prefix}${e}`)];
		}
		case Dr.prefix: {
			let n = t ?? Dr;
			return [Dr.prefix, n.decode(e)];
		}
		case mr.prefix: {
			let n = t ?? mr;
			return [mr.prefix, n.decode(e)];
		}
		case wr.prefix: {
			let n = t ?? wr;
			return [wr.prefix, n.decode(e)];
		}
		default:
			if (t == null) throw Error("To parse non base32, base36 or base58btc encoded CID multibase decoder must be provided");
			return [e[0], t.decode(e)];
	}
}
function Ni(e, t, n) {
	let { prefix: r } = n;
	if (r !== Dr.prefix) throw Error(`Cannot string encode V0 in ${n.name} encoding`);
	let i = t.get(r);
	if (i == null) {
		let i = n.encode(e).slice(1);
		return t.set(r, i), i;
	}
	return i;
}
function Pi(e, t, n) {
	let { prefix: r } = n, i = t.get(r);
	if (i == null) {
		let i = n.encode(e);
		return t.set(r, i), i;
	}
	return i;
}
var Fi = 112, Ii = 18;
function Li(e, t, n) {
	let r = ui(e), i = r + ui(t), a = new Uint8Array(i + n.byteLength);
	return li(e, a, 0), li(t, a, r), a.set(n, i), a;
}
var Ri = Symbol.for("@ipld/js-cid/CID"), zi = {
	...Ir,
	...ir,
	...Pr,
	...$n,
	...tr,
	...pr,
	...Cr,
	...Er,
	...kr,
	...or
};
({
	...Ti,
	...hi
});
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/util/bases.js
function Bi(e, t, n, r) {
	return {
		name: e,
		prefix: t,
		encoder: {
			name: e,
			prefix: t,
			encode: n
		},
		decoder: { decode: r }
	};
}
var Vi = Bi("utf8", "u", (e) => "u" + new TextDecoder("utf8").decode(e), (e) => new TextEncoder().encode(e.substring(1))), Hi = Bi("ascii", "a", (e) => {
	let t = "a";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return t;
}, (e) => {
	e = e.substring(1);
	let t = g(e.length);
	for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
	return t;
}), Ui = {
	utf8: Vi,
	"utf-8": Vi,
	hex: zi.base16,
	latin1: Hi,
	ascii: Hi,
	binary: Hi,
	...zi
};
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/from-string.js
function Wi(e, t = "utf8") {
	let n = Ui[t];
	if (n == null) throw Error(`Unsupported encoding "${t}"`);
	return n.decoder.decode(`${n.prefix}${e}`);
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/utils/pool.js
function Gi(e) {
	let t = e ?? 8192, n = t >>> 1, r, i = t;
	return function(e) {
		if (e < 1 || e > n) return g(e);
		i + e > t && (r = g(t), i = 0);
		let a = r.subarray(i, i += e);
		return i & 7 && (i = (i | 7) + 1), a;
	};
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/utils/writer.js
var Ki = class {
	fn;
	len;
	next;
	val;
	constructor(e, t, n) {
		this.fn = e, this.len = t, this.next = void 0, this.val = n;
	}
};
/* istanbul ignore next */
function qi() {}
var Ji = class {
	head;
	tail;
	len;
	next;
	constructor(e) {
		this.head = e.head, this.tail = e.tail, this.len = e.len, this.next = e.states;
	}
}, Yi = Gi();
function Xi(e) {
	return globalThis.Buffer == null ? Yi(e) : g(e);
}
var Zi = class {
	len;
	head;
	tail;
	states;
	constructor() {
		this.len = 0, this.head = new Ki(qi, 0, 0), this.tail = this.head, this.states = null;
	}
	_push(e, t, n) {
		return this.tail = this.tail.next = new Ki(e, t, n), this.len += t, this;
	}
	uint32(e) {
		return this.len += (this.tail = this.tail.next = new ea((e >>>= 0) < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 268435456 ? 4 : 5, e)).len, this;
	}
	int32(e) {
		return e < 0 ? this._push(ta, 10, Dn.fromNumber(e)) : this.uint32(e);
	}
	sint32(e) {
		return this.uint32((e << 1 ^ e >> 31) >>> 0);
	}
	uint64(e) {
		let t = Dn.fromBigInt(e);
		return this._push(ta, t.length(), t);
	}
	uint64Number(e) {
		return this._push(gn, hn(e), e);
	}
	uint64String(e) {
		return this.uint64(BigInt(e));
	}
	int64(e) {
		return this.uint64(e);
	}
	int64Number(e) {
		return this.uint64Number(e);
	}
	int64String(e) {
		return this.uint64String(e);
	}
	sint64(e) {
		let t = Dn.fromBigInt(e).zzEncode();
		return this._push(ta, t.length(), t);
	}
	sint64Number(e) {
		let t = Dn.fromNumber(e).zzEncode();
		return this._push(ta, t.length(), t);
	}
	sint64String(e) {
		return this.sint64(BigInt(e));
	}
	bool(e) {
		return this._push(Qi, 1, +!!e);
	}
	fixed32(e) {
		return this._push(na, 4, e >>> 0);
	}
	sfixed32(e) {
		return this.fixed32(e);
	}
	fixed64(e) {
		let t = Dn.fromBigInt(e);
		return this._push(na, 4, t.lo)._push(na, 4, t.hi);
	}
	fixed64Number(e) {
		let t = Dn.fromNumber(e);
		return this._push(na, 4, t.lo)._push(na, 4, t.hi);
	}
	fixed64String(e) {
		return this.fixed64(BigInt(e));
	}
	sfixed64(e) {
		return this.fixed64(e);
	}
	sfixed64Number(e) {
		return this.fixed64Number(e);
	}
	sfixed64String(e) {
		return this.fixed64String(e);
	}
	float(e) {
		return this._push(bn, 4, e);
	}
	double(e) {
		return this._push(Cn, 8, e);
	}
	bytes(e) {
		let t = e.length >>> 0;
		return t === 0 ? this._push(Qi, 1, 0) : this.uint32(t)._push(ra, t, e);
	}
	string(e) {
		let t = An(e);
		return t === 0 ? this._push(Qi, 1, 0) : this.uint32(t)._push(Mn, t, e);
	}
	fork() {
		return this.states = new Ji(this), this.head = this.tail = new Ki(qi, 0, 0), this.len = 0, this;
	}
	reset() {
		return this.states == null ? (this.head = this.tail = new Ki(qi, 0, 0), this.len = 0) : (this.head = this.states.head, this.tail = this.states.tail, this.len = this.states.len, this.states = this.states.next), this;
	}
	ldelim() {
		let e = this.head, t = this.tail, n = this.len;
		return this.reset().uint32(n), n !== 0 && (this.tail.next = e.next, this.tail = t, this.len += n), this;
	}
	finish() {
		let e = this.head.next, t = Xi(this.len), n = 0;
		for (; e != null;) e.fn(e.val, t, n), n += e.len, e = e.next;
		return t;
	}
};
function Qi(e, t, n) {
	t[n] = e & 255;
}
function $i(e, t, n) {
	for (; e > 127;) t[n++] = e & 127 | 128, e >>>= 7;
	t[n] = e;
}
var ea = class extends Ki {
	next;
	constructor(e, t) {
		super($i, e, t), this.next = void 0;
	}
};
function ta(e, t, n) {
	for (; e.hi !== 0;) t[n++] = e.lo & 127 | 128, e.lo = (e.lo >>> 7 | e.hi << 25) >>> 0, e.hi >>>= 7;
	for (; e.lo > 127;) t[n++] = e.lo & 127 | 128, e.lo >>>= 7;
	t[n++] = e.lo;
}
function na(e, t, n) {
	t[n] = e & 255, t[n + 1] = e >>> 8 & 255, t[n + 2] = e >>> 16 & 255, t[n + 3] = e >>> 24;
}
function ra(e, t, n) {
	t.set(e, n);
}
globalThis.Buffer != null && (Zi.prototype.bytes = function(e) {
	let t = e.length >>> 0;
	return this.uint32(t), t > 0 && this._push(ia, t, e), this;
}, Zi.prototype.string = function(e) {
	let t = globalThis.Buffer.byteLength(e);
	return this.uint32(t), t > 0 && this._push(aa, t, e), this;
});
function ia(e, t, n) {
	t.set(e, n);
}
function aa(e, t, n) {
	e.length < 40 ? Mn(e, t, n) : t.utf8Write == null ? t.set(Wi(e), n) : t.utf8Write(e, n);
}
function oa() {
	return new Zi();
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/encode.js
function sa(e, t) {
	let n = oa();
	return t.encode(e, n, { lengthDelimited: !1 }), n.finish();
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/stream.js
function* ca(e, t, n) {
	let r = Fn(e);
	yield* t.stream(r, void 0, "$", n);
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/codec.js
var la = {
	VARINT: 0,
	BIT64: 1,
	LENGTH_DELIMITED: 2,
	START_GROUP: 3,
	END_GROUP: 4,
	BIT32: 5
};
function ua(e, t, n, r, i) {
	return {
		name: e,
		type: t,
		encode: n,
		decode: r,
		stream: i
	};
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/codecs/enum.js
function da(e) {
	function t(t) {
		if (e[t.toString()] == null) throw Error("Invalid enum value");
		return e[t];
	}
	return ua("enum", la.VARINT, function(e, n) {
		let r = t(e);
		n.int32(r);
	}, function(e) {
		return t(e.int32());
	}, function* (e) {
		yield t(e.int32());
	});
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/codecs/message.js
function fa(e, t, n) {
	return ua("message", la.LENGTH_DELIMITED, e, t, n);
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/index.js
var pa = class extends Error {
	code = "ERR_MAX_LENGTH";
	name = "MaxLengthError";
}, ma;
(function(e) {
	(function(e) {
		e.Raw = "Raw", e.Directory = "Directory", e.File = "File", e.Metadata = "Metadata", e.Symlink = "Symlink", e.HAMTShard = "HAMTShard";
	})(e.DataType ||= {});
	let t;
	(function(e) {
		e[e.Raw = 0] = "Raw", e[e.Directory = 1] = "Directory", e[e.File = 2] = "File", e[e.Metadata = 3] = "Metadata", e[e.Symlink = 4] = "Symlink", e[e.HAMTShard = 5] = "HAMTShard";
	})(t ||= {}), (function(e) {
		e.codec = () => da(t);
	})(e.DataType ||= {});
	let n;
	e.codec = () => (n ??= fa((t, n, r = {}) => {
		if (r.lengthDelimited !== !1 && n.fork(), t.Type != null && (n.uint32(8), e.DataType.codec().encode(t.Type, n)), t.Data != null && (n.uint32(18), n.bytes(t.Data)), t.filesize != null && (n.uint32(24), n.uint64(t.filesize)), t.blocksizes != null && t.blocksizes.length > 0) for (let e of t.blocksizes) n.uint32(32), n.uint64(e);
		t.hashType != null && (n.uint32(40), n.uint64(t.hashType)), t.fanout != null && (n.uint32(48), n.uint64(t.fanout)), t.mode != null && (n.uint32(56), n.uint32(t.mode)), t.mtime != null && (n.uint32(66), ha.codec().encode(t.mtime, n)), r.lengthDelimited !== !1 && n.ldelim();
	}, (t, n, r = {}) => {
		let i = { blocksizes: [] }, a = n == null ? t.len : t.pos + n;
		for (; t.pos < a;) {
			let n = t.uint32();
			switch (n >>> 3) {
				case 1:
					i.Type = e.DataType.codec().decode(t);
					break;
				case 2:
					i.Data = t.bytes();
					break;
				case 3:
					i.filesize = t.uint64();
					break;
				case 4:
					if (r.limits?.blocksizes != null && i.blocksizes.length === r.limits.blocksizes) throw new pa("Decode error - repeated field \"blocksizes\" had too many elements");
					i.blocksizes.push(t.uint64());
					break;
				case 5:
					i.hashType = t.uint64();
					break;
				case 6:
					i.fanout = t.uint64();
					break;
				case 7:
					i.mode = t.uint32();
					break;
				case 8:
					i.mtime = ha.codec().decode(t, t.uint32(), { limits: r.limits?.mtime });
					break;
				default: t.skipType(n & 7);
			}
		}
		return i;
	}, function* (t, n, r, i = {}) {
		let a = { blocksizes: 0 }, o = n == null ? t.len : t.pos + n;
		for (; t.pos < o;) {
			let n = t.uint32();
			switch (n >>> 3) {
				case 1:
					yield {
						field: `${r}.Type`,
						value: e.DataType.codec().decode(t)
					};
					break;
				case 2:
					yield {
						field: `${r}.Data`,
						value: t.bytes()
					};
					break;
				case 3:
					yield {
						field: `${r}.filesize`,
						value: t.uint64()
					};
					break;
				case 4:
					if (i.limits?.blocksizes != null && a.blocksizes === i.limits.blocksizes) throw new pa("Streaming decode error - repeated field \"blocksizes\" had too many elements");
					yield {
						field: `${r}.blocksizes[]`,
						index: a.blocksizes,
						value: t.uint64()
					}, a.blocksizes++;
					break;
				case 5:
					yield {
						field: `${r}.hashType`,
						value: t.uint64()
					};
					break;
				case 6:
					yield {
						field: `${r}.fanout`,
						value: t.uint64()
					};
					break;
				case 7:
					yield {
						field: `${r}.mode`,
						value: t.uint32()
					};
					break;
				case 8:
					yield* ha.codec().stream(t, t.uint32(), `${r}.mtime`, { limits: i.limits?.mtime });
					break;
				default: t.skipType(n & 7);
			}
		}
	}), n);
	function r(t) {
		return sa(t, e.codec());
	}
	e.encode = r;
	function i(t, n) {
		return In(t, e.codec(), n);
	}
	e.decode = i;
	function a(t, n) {
		return ca(t, e.codec(), n);
	}
	e.stream = a;
})(ma ||= {});
var ha;
(function(e) {
	let t;
	e.codec = () => (t ??= fa((e, t, n = {}) => {
		n.lengthDelimited !== !1 && t.fork(), e.Seconds != null && (t.uint32(8), t.int64(e.Seconds)), e.FractionalNanoseconds != null && (t.uint32(21), t.fixed32(e.FractionalNanoseconds)), n.lengthDelimited !== !1 && t.ldelim();
	}, (e, t, n = {}) => {
		let r = {}, i = t == null ? e.len : e.pos + t;
		for (; e.pos < i;) {
			let t = e.uint32();
			switch (t >>> 3) {
				case 1:
					r.Seconds = e.int64();
					break;
				case 2:
					r.FractionalNanoseconds = e.fixed32();
					break;
				default: e.skipType(t & 7);
			}
		}
		return r;
	}, function* (e, t, n, r = {}) {
		let i = t == null ? e.len : e.pos + t;
		for (; e.pos < i;) {
			let t = e.uint32();
			switch (t >>> 3) {
				case 1:
					yield {
						field: `${n}.Seconds`,
						value: e.int64()
					};
					break;
				case 2:
					yield {
						field: `${n}.FractionalNanoseconds`,
						value: e.fixed32()
					};
					break;
				default: e.skipType(t & 7);
			}
		}
	}), t);
	function n(t) {
		return sa(t, e.codec());
	}
	e.encode = n;
	function r(t, n) {
		return In(t, e.codec(), n);
	}
	e.decode = r;
	function i(t, n) {
		return ca(t, e.codec(), n);
	}
	e.stream = i;
})(ha ||= {});
var ga;
(function(e) {
	let t;
	e.codec = () => (t ??= fa((e, t, n = {}) => {
		n.lengthDelimited !== !1 && t.fork(), e.MimeType != null && (t.uint32(10), t.string(e.MimeType)), n.lengthDelimited !== !1 && t.ldelim();
	}, (e, t, n = {}) => {
		let r = {}, i = t == null ? e.len : e.pos + t;
		for (; e.pos < i;) {
			let t = e.uint32();
			switch (t >>> 3) {
				case 1:
					r.MimeType = e.string();
					break;
				default: e.skipType(t & 7);
			}
		}
		return r;
	}, function* (e, t, n, r = {}) {
		let i = t == null ? e.len : e.pos + t;
		for (; e.pos < i;) {
			let t = e.uint32();
			switch (t >>> 3) {
				case 1:
					yield {
						field: `${n}.MimeType`,
						value: e.string()
					};
					break;
				default: e.skipType(t & 7);
			}
		}
	}), t);
	function n(t) {
		return sa(t, e.codec());
	}
	e.encode = n;
	function r(t, n) {
		return In(t, e.codec(), n);
	}
	e.decode = r;
	function i(t, n) {
		return ca(t, e.codec(), n);
	}
	e.stream = i;
})(ga ||= {});
// node_modules/.pnpm/ipfs-unixfs@12.0.2/node_modules/ipfs-unixfs/dist/src/index.js
var _a = {
	Raw: "raw",
	Directory: "directory",
	File: "file",
	Metadata: "metadata",
	Symlink: "symlink",
	HAMTShard: "hamt-sharded-directory"
}, va = ["directory", "hamt-sharded-directory"], ya = 420, ba = 493, E = class e {
	static unmarshal(t) {
		let n = ma.decode(t), r = new e({
			type: _a[n.Type == null ? "File" : n.Type.toString()],
			data: n.Data,
			blockSizes: n.blocksizes,
			mode: n.mode,
			mtime: n.mtime == null ? void 0 : {
				secs: n.mtime.Seconds ?? 0n,
				nsecs: n.mtime.FractionalNanoseconds
			},
			fanout: n.fanout
		});
		return r._originalMode = n.mode ?? 0, r;
	}
	type;
	data;
	blockSizes;
	hashType;
	fanout;
	mtime;
	_mode;
	_originalMode;
	constructor(e = { type: "file" }) {
		let { type: t, data: n, blockSizes: r, hashType: i, fanout: a, mtime: o, mode: s } = e;
		if (t != null && !Object.values(_a).includes(t)) throw new on("Type: " + t + " is not valid");
		this.type = t ?? "file", this.data = n, this.hashType = i, this.fanout = a, this.blockSizes = r ?? [], this._originalMode = 0, this.mode = s, this.mtime = o;
	}
	set mode(e) {
		this._mode = e == null ? this.isDirectory() ? ba : ya : e & 4095;
	}
	get mode() {
		return this._mode;
	}
	isDirectory() {
		return va.includes(this.type);
	}
	addBlockSize(e) {
		this.blockSizes.push(e);
	}
	removeBlockSize(e) {
		this.blockSizes.splice(e, 1);
	}
	fileSize() {
		if (this.isDirectory()) return 0n;
		let e = 0n;
		return this.blockSizes.forEach((t) => {
			e += t;
		}), this.data != null && (e += BigInt(this.data.length)), e;
	}
	marshal() {
		let e;
		switch (this.type) {
			case "raw":
				e = ma.DataType.Raw;
				break;
			case "directory":
				e = ma.DataType.Directory;
				break;
			case "file":
				e = ma.DataType.File;
				break;
			case "metadata":
				e = ma.DataType.Metadata;
				break;
			case "symlink":
				e = ma.DataType.Symlink;
				break;
			case "hamt-sharded-directory":
				e = ma.DataType.HAMTShard;
				break;
			default: throw new on(`Type: ${e} is not valid`);
		}
		let t = this.data;
		(this.data == null || this.data.length === 0) && (t = void 0);
		let n;
		this.mode != null && (n = this._originalMode & 4294963200 | (this.mode ?? 0), n === ya && !this.isDirectory() && (n = void 0), n === ba && this.isDirectory() && (n = void 0));
		let r;
		return this.mtime != null && (r = {
			Seconds: this.mtime.secs,
			FractionalNanoseconds: this.mtime.nsecs
		}), ma.encode({
			Type: e,
			Data: t,
			filesize: this.isDirectory() ? void 0 : this.fileSize(),
			blocksizes: this.blockSizes,
			hashType: this.hashType,
			fanout: this.fanout,
			mode: n,
			mtime: r
		});
	}
}, D = class extends Event {
	type;
	detail;
	constructor(e, t) {
		super(e), this.type = e, this.detail = t;
	}
}, xa = async (e, t, n) => {
	n.codec ??= rn;
	let r = await Di.digest(e), i = T.create(n.cidVersion ?? 1, n.codec.code, r);
	return await t.put(i, e, n), i;
};
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dag-builder/buffer-importer.js
function Sa(e) {
	return async function* (t, n) {
		let r = 0n;
		for await (let i of t.content) yield async () => {
			let a, o = {
				codec: rn,
				cidVersion: e.cidVersion,
				onProgress: e.onProgress
			};
			e.rawLeaves ? (o.codec = Br, o.cidVersion = 1) : (a = new E({
				type: e.leafType,
				data: i
			}), i = y({
				Data: a.marshal(),
				Links: []
			}));
			let s = await xa(i, n, o);
			return r += BigInt(i.byteLength), e.onProgress?.(new D("unixfs:importer:progress:file:write", {
				bytesWritten: r,
				cid: s,
				path: t.path
			})), {
				cid: s,
				unixfs: a,
				size: BigInt(i.length),
				block: i
			};
		};
	};
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/errors.js
var Ca = class e extends Error {
	static name = "InvalidParametersError";
	static code = "ERR_INVALID_PARAMS";
	name = e.name;
	code = e.code;
	constructor(e = "Invalid parameters") {
		super(e);
	}
}, wa = class e extends Error {
	static name = "InvalidContentError";
	static code = "ERR_INVALID_CONTENT";
	name = e.name;
	code = e.code;
	constructor(e = "Invalid content") {
		super(e);
	}
}, Ta = class extends Error {
	static name = "InvalidShardingStrategyError";
	static code = "ERR_SHARDING_STRATEGY";
	name = wa.name;
	code = wa.code;
}, Ea = async (e, t, n) => {
	let r = new E({
		type: "directory",
		mtime: e.mtime,
		mode: e.mode
	}), i = y(v({ Data: r.marshal() }));
	return {
		cid: await xa(i, t, n),
		path: e.path,
		unixfs: r,
		size: BigInt(i.length),
		originalPath: e.originalPath,
		block: i
	};
};
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dag-builder/file.js
async function* Da(e, t, n) {
	let r = -1, i;
	for await (let a of m(n.bufferImporter(e, t), n.blockWriteConcurrency)) r++, r === 0 ? i = {
		...a,
		single: !0
	} : (r === 1 && i != null && (yield {
		...i,
		block: void 0,
		single: void 0
	}, i = void 0), yield {
		...a,
		block: void 0
	});
	i != null && (yield i);
}
function Oa(e) {
	return e.single === !0;
}
var ka = (e, t, n) => async function(r) {
	if (r.length === 1 && Oa(r[0]) && n.reduceSingleLeafToSelf) {
		let i = r[0], a = i.block;
		return Oa(i) && (e.mtime !== void 0 || e.mode !== void 0) && (i.unixfs = new E({
			type: "file",
			mtime: e.mtime,
			mode: e.mode,
			data: i.block
		}), a = {
			Data: i.unixfs.marshal(),
			Links: []
		}, i.block = y(v(a)), i.cid = await xa(i.block, t, {
			...n,
			cidVersion: n.cidVersion
		}), i.size = BigInt(i.block.length)), n.onProgress?.(new D("unixfs:importer:progress:file:layout", {
			cid: i.cid,
			path: e.originalPath
		})), {
			cid: i.cid,
			path: e.path,
			unixfs: i.unixfs,
			size: i.size,
			originalPath: e.originalPath
		};
	}
	let i = new E({
		type: "file",
		mtime: e.mtime,
		mode: e.mode
	}), a = r.filter((e) => e.cid.code === 85 && e.size > 0 || e.unixfs != null && e.unixfs.data == null && e.unixfs.fileSize() > 0n || !!e.unixfs?.data?.length).map((e) => e.cid.code === 85 ? (i.addBlockSize(e.size), {
		Name: "",
		Tsize: Number(e.size),
		Hash: e.cid
	}) : (e.unixfs?.data == null ? i.addBlockSize(e.unixfs?.fileSize() ?? 0n) : i.addBlockSize(BigInt(e.unixfs.data.length)), {
		Name: "",
		Tsize: Number(e.size),
		Hash: e.cid
	})), o = {
		Data: i.marshal(),
		Links: a
	}, s = y(v(o)), c = await xa(s, t, n);
	return n.onProgress?.(new D("unixfs:importer:progress:file:layout", {
		cid: c,
		path: e.originalPath
	})), {
		cid: c,
		path: e.path,
		unixfs: i,
		size: BigInt(s.length + o.Links.reduce((e, t) => e + (t.Tsize ?? 0), 0)),
		originalPath: e.originalPath,
		block: s
	};
}, Aa = async (e, t, n) => n.layout(Da(e, t, n), ka(e, t, n));
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dag-builder/index.js
function ja(e) {
	return Symbol.iterator in e;
}
function Ma(e) {
	return Symbol.asyncIterator in e;
}
function Na(e) {
	try {
		if (e instanceof Uint8Array) return (async function* () {
			yield e;
		})();
		if (ja(e)) return (async function* () {
			yield* e;
		})();
		if (Ma(e)) return e;
	} catch {
		throw new wa("Content was invalid");
	}
	throw new wa("Content was invalid");
}
function Pa(e) {
	return async function* (t, n) {
		for await (let r of t) {
			let t;
			if (r.path != null && (t = r.path, r.path = r.path.split("/").filter((e) => e != null && e !== ".").join("/")), Fa(r)) {
				let i = {
					path: r.path,
					mtime: r.mtime,
					mode: r.mode,
					content: (async function* () {
						let t = 0n;
						for await (let n of e.chunker(e.chunkValidator(Na(r.content)))) {
							let i = BigInt(n.byteLength);
							t += i, e.onProgress?.(new D("unixfs:importer:progress:file:read", {
								bytesRead: t,
								chunkSize: i,
								path: r.path
							})), yield n;
						}
					})(),
					originalPath: t
				}, a = e.fileBuilder ?? Aa;
				yield async () => a(i, n, e);
			} else if (r.path != null) {
				let i = {
					path: r.path,
					mtime: r.mtime,
					mode: r.mode,
					originalPath: t
				}, a = e.dirBuilder ?? Ea;
				yield async () => a(i, n, e);
			} else throw Error("Import candidate must have content or path or both");
		}
	};
}
function Fa(e) {
	return e.content != null;
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dag-builder/validate-chunks.js
var Ia = () => async function* (e) {
	for await (let t of e) {
		if (t.length === void 0) throw new wa("Content was invalid");
		if (typeof t == "string" || t instanceof String) yield Wi(t.toString());
		else if (Array.isArray(t)) yield Uint8Array.from(t);
		else if (t instanceof Uint8Array) yield t;
		else throw new wa("Content was invalid");
	}
}, La = 174;
function Ra(e) {
	let t = e?.maxChildrenPerNode ?? La;
	return async function e(n, r) {
		let i = [];
		for await (let e of p(n, t)) i.push(await r(e));
		return i.length > 1 ? e(i, r) : i[0];
	};
}
// node_modules/.pnpm/it-all@3.0.11/node_modules/it-all/dist/src/index.js
function za(e) {
	return e[Symbol.asyncIterator] != null;
}
function Ba(e) {
	if (za(e)) return (async () => {
		let t = [];
		for await (let n of e) t.push(n);
		return t;
	})();
	let t = [];
	for (let n of e) t.push(n);
	return t;
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dir.js
var Va = class {
	options;
	root;
	dir;
	path;
	dirty;
	flat;
	parent;
	parentKey;
	unixfs;
	mode;
	mtime;
	cid;
	size;
	nodeSize;
	constructor(e, t) {
		this.options = t ?? {}, this.root = e.root, this.dir = e.dir, this.path = e.path, this.dirty = e.dirty, this.flat = e.flat, this.parent = e.parent, this.parentKey = e.parentKey, this.unixfs = e.unixfs, this.mode = e.mode, this.mtime = e.mtime;
	}
}, Ha = 2 ** 32, Ua = [
	0,
	1,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	5,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	6,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	7,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8,
	8
];
function Wa(e) {
	let t = 0;
	return e >= Ha && (e = Math.floor(e / Ha), t = 32), e >= 65536 && (e >>>= 16, t += 16), e >= 256 && (e >>>= 8, t += 8), t + Ua[e];
}
function Ga(e) {
	return e % 2 == 0 && e++, Math.floor((Wa(e) + 6) / 7);
}
function Ka(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		r < 128 ? t++ : r < 2048 ? t += 2 : r >= 55296 && r <= 56319 && n + 1 < e.length ? (n++, t += 4) : t += 3;
	}
	return t;
}
function qa(e, t, n) {
	let r = 1 + Ga(t) + t;
	return r += 1 + Ga(e) + e, r += 1 + Ga(n), 1 + Ga(r) + r;
}
var Ja = 493;
function Ya(e, t) {
	let n = 2;
	if (e !== void 0 && e !== Ja && (n += 1 + Ga(e)), t != null) {
		let e = 0, r = Number(t.secs);
		e += r < 0 ? 11 : 1 + Ga(r), t.nsecs != null && (e += 5), n += 1 + Ga(e) + e;
	}
	return 1 + Ga(n) + n;
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dir-flat.js
function Xa(e, t) {
	return t?.cid != null && t?.size != null ? e + t.cid.byteLength : 0;
}
function Za(e, t) {
	return t?.cid != null && t?.size != null ? qa(e, t.cid.byteLength, Number(t.size)) : 0;
}
var Qa = class extends Va {
	_children;
	constructor(e, t) {
		super(e, t), this._children = /* @__PURE__ */ new Map();
	}
	async put(e, t) {
		if (this.nodeSize !== void 0) {
			let n = this._children.get(e), r = Ka(e), i = this.options?.shardSplitStrategy;
			if (i === "links-bytes") this.nodeSize -= Xa(r, n), this.nodeSize += Xa(r, t);
			else if (i === "block-bytes") this.nodeSize -= Za(r, n), this.nodeSize += Za(r, t);
			else throw new Ta(`Invalid shardSplitStrategy: ${i}`);
			this.nodeSize < 0 && (this.nodeSize = void 0);
		}
		this.cid = void 0, this.size = void 0, this._children.set(e, t);
	}
	async get(e) {
		return Promise.resolve(this._children.get(e));
	}
	childCount() {
		return this._children.size;
	}
	directChildrenCount() {
		return this.childCount();
	}
	onlyChild() {
		return this._children.values().next().value;
	}
	*eachChildSeries() {
		for (let [e, t] of this._children.entries()) yield {
			key: e,
			child: t
		};
	}
	marshal() {
		let e = new E({
			type: "directory",
			mtime: this.mtime,
			mode: this.mode
		}), t = [];
		for (let [e, n] of this._children.entries()) if (n.size != null && n.cid != null) {
			if (n.cid == null) throw Error("Directory contents must be flushed before marshaling");
			t.push({
				Hash: n.cid,
				Name: e,
				Tsize: n.size == null ? void 0 : Number(n.size)
			});
		}
		return y(v({
			Data: e.marshal(),
			Links: t
		}));
	}
	async estimateNodeSize() {
		if (this.nodeSize !== void 0) return this.nodeSize;
		let e = this.options?.shardSplitStrategy;
		if (e === "links-bytes") {
			this.nodeSize = 0;
			for (let [e, t] of this._children.entries()) this.nodeSize += Xa(Ka(e), t);
		} else if (e === "block-bytes") {
			this.nodeSize = Ya(this.mode, this.mtime);
			for (let [e, t] of this._children.entries()) this.nodeSize += Za(Ka(e), t);
		} else throw new Ta(`Invalid shardSplitStrategy: ${e}`);
		return this.nodeSize;
	}
	async *flush(e) {
		let t = [];
		for (let [n, r] of this._children.entries()) {
			let i = r;
			if (r instanceof Va) for await (let t of r.flush(e)) i = t, yield t;
			i.size != null && i.cid != null && t.push({
				Name: n,
				Tsize: Number(i.size),
				Hash: i.cid
			});
		}
		let n = new E({
			type: "directory",
			mtime: this.mtime,
			mode: this.mode
		}), r = {
			Data: n.marshal(),
			Links: t
		}, i = y(v(r)), a = await xa(i, e, this.options), o = i.length + r.Links.reduce((e, t) => e + (t.Tsize ?? 0), 0);
		this.cid = a, this.size = o, yield {
			cid: a,
			unixfs: n,
			path: this.path,
			size: BigInt(o)
		};
	}
}, $a = 20;
function eo({ name: e, code: t, encode: n, minDigestLength: r, maxDigestLength: i }) {
	return new to(e, t, n, r, i);
}
var to = class {
	name;
	code;
	encode;
	minDigestLength;
	maxDigestLength;
	constructor(e, t, n, r, i) {
		this.name = e, this.code = t, this.encode = n, this.minDigestLength = r ?? $a, this.maxDigestLength = i;
	}
	digest(e, t) {
		if (t?.truncate != null) {
			if (t.truncate < this.minDigestLength) throw Error(`Invalid truncate option, must be greater than or equal to ${this.minDigestLength}`);
			if (this.maxDigestLength != null && t.truncate > this.maxDigestLength) throw Error(`Invalid truncate option, must be less than or equal to ${this.maxDigestLength}`);
		}
		if (e instanceof Uint8Array) {
			let n = this.encode(e);
			return n instanceof Uint8Array ? no(n, this.code, t?.truncate) : n.then((e) => no(e, this.code, t?.truncate));
		}
		throw Error("Unknown type, must be binary type");
	}
};
function no(e, t, n) {
	if (n != null && n !== e.byteLength) {
		if (n > e.byteLength) throw Error(`Invalid truncate option, must be less than or equal to ${e.byteLength}`);
		e = e.subarray(0, n);
	}
	return mt(t, e);
}
// node_modules/.pnpm/@multiformats+murmur3@2.2.8/node_modules/@multiformats/murmur3/src/vendor/murmur.js
function ro(e, t) {
	let n = e.lo + t.lo >>> 0;
	return {
		lo: n,
		hi: e.hi + t.hi + +(n < e.lo) >>> 0
	};
}
function io(e, t) {
	return e + t >>> 0;
}
function O(e, t) {
	let n = e.lo & 65535, r = e.lo >>> 16, i = t.lo & 65535, a = t.lo >>> 16, o = n * i, s = n * a, c = r * i, l = r * a, u = (o >>> 16) + (s & 65535) + (c & 65535) >>> 0, d = (u << 16 | o & 65535) >>> 0, f = l + (s >>> 16) + (c >>> 16) + (u >>> 16), p = Math.imul(e.lo, t.hi), m = Math.imul(e.hi, t.lo);
	return {
		lo: d,
		hi: f + p + m >>> 0
	};
}
function ao(e, t) {
	return Math.imul(e, t) >>> 0;
}
function oo(e, t) {
	return t === 0 ? e : t === 32 ? {
		lo: e.hi,
		hi: e.lo
	} : t < 32 ? {
		lo: (e.lo << t | e.hi >>> 32 - t) >>> 0,
		hi: (e.hi << t | e.lo >>> 32 - t) >>> 0
	} : (t -= 32, {
		lo: (e.hi << t | e.lo >>> 32 - t) >>> 0,
		hi: (e.lo << t | e.hi >>> 32 - t) >>> 0
	});
}
function k(e, t) {
	return {
		lo: (e.lo ^ t.lo) >>> 0,
		hi: (e.hi ^ t.hi) >>> 0
	};
}
function so(e, t) {
	return t === 0 ? e : t < 32 ? {
		lo: (e.lo >>> t | e.hi << 32 - t) >>> 0,
		hi: e.hi >>> t
	} : {
		lo: e.hi >>> t - 32,
		hi: 0
	};
}
function A(e, t) {
	return {
		lo: e >>> 0,
		hi: t >>> 0
	};
}
function co(e, t) {
	return (e << t | e >>> 32 - t) >>> 0;
}
function lo(e, t) {
	let n = t * 8, r = e[n] | e[n + 1] << 8 | e[n + 2] << 16 | e[n + 3] << 24, i = e[n + 4] | e[n + 5] << 8 | e[n + 6] << 16 | e[n + 7] << 24;
	return {
		lo: r >>> 0,
		hi: i >>> 0
	};
}
function uo(e, t) {
	let n = t * 4;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16 | e[n + 3] << 24) >>> 0;
}
function fo(e) {
	return e = k(e, so(e, 33)), e = O(e, A(3981806797, 4283543511)), e = k(e, so(e, 33)), e = O(e, A(444984403, 3301882366)), e = k(e, so(e, 33)), e;
}
function po(e) {
	return e ^= e >>> 16, e = ao(e, 2246822507), e ^= e >>> 13, e = ao(e, 3266489909), e ^= e >>> 16, e;
}
function mo(e, t = 0) {
	let n = A(t, 0), r = A(t, 0), i = e.length, a = Math.floor(i / 16), o = A(289559509, 2277735313), s = A(658871167, 1291169091);
	for (let t = 0; t < a; t++) {
		let i = lo(e, t * 2), a = lo(e, t * 2 + 1);
		i = O(i, o), i = oo(i, 31), i = O(i, s), n = k(n, i), n = oo(n, 27), n = ro(n, r), n = ro(O(n, A(5, 0)), A(1390208809, 0)), a = O(a, s), a = oo(a, 33), a = O(a, o), r = k(r, a), r = oo(r, 31), r = ro(r, n), r = ro(O(r, A(5, 0)), A(944331445, 0));
	}
	let c = A(0, 0), l = A(0, 0), u = e.slice(a * 16);
	switch (u.length) {
		case 15: l = k(l, A(0, u[14] << 16));
		case 14: l = k(l, A(0, u[13] << 8));
		case 13: l = k(l, A(0, u[12]));
		case 12: l = k(l, A(u[11] << 24, 0));
		case 11: l = k(l, A(u[10] << 16, 0));
		case 10: l = k(l, A(u[9] << 8, 0));
		case 9: l = k(l, A(u[8], 0)), l = O(l, s), l = oo(l, 33), l = O(l, o), r = k(r, l);
		case 8: c = k(c, A(0, u[7] << 24));
		case 7: c = k(c, A(0, u[6] << 16));
		case 6: c = k(c, A(0, u[5] << 8));
		case 5: c = k(c, A(0, u[4]));
		case 4: c = k(c, A(u[3] << 24, 0));
		case 3: c = k(c, A(u[2] << 16, 0));
		case 2: c = k(c, A(u[1] << 8, 0));
		case 1: c = k(c, A(u[0], 0)), c = O(c, o), c = oo(c, 31), c = O(c, s), n = k(n, c);
	}
	let d = A(i, 0);
	return n = k(n, d), r = k(r, d), n = ro(n, r), r = ro(r, n), n = fo(n), r = fo(r), n = ro(n, r), r = ro(r, n), new Uint8Array([
		n.hi >>> 24 & 255,
		n.hi >>> 16 & 255,
		n.hi >>> 8 & 255,
		n.hi & 255,
		n.lo >>> 24 & 255,
		n.lo >>> 16 & 255,
		n.lo >>> 8 & 255,
		n.lo & 255,
		r.hi >>> 24 & 255,
		r.hi >>> 16 & 255,
		r.hi >>> 8 & 255,
		r.hi & 255,
		r.lo >>> 24 & 255,
		r.lo >>> 16 & 255,
		r.lo >>> 8 & 255,
		r.lo & 255
	]);
}
function ho(e, t = 0) {
	let n = t >>> 0, r = e.length, i = Math.floor(r / 4), a = 3432918353, o = 461845907;
	for (let t = 0; t < i; t++) {
		let r = uo(e, t);
		r = ao(r, a), r = co(r, 15), r = ao(r, o), n ^= r, n = co(n, 13), n = io(ao(n, 5), 3864292196);
	}
	let s = e.slice(i * 4), c = 0;
	switch (s.length) {
		case 3: c ^= s[2] << 16;
		case 2: c ^= s[1] << 8;
		case 1: c ^= s[0], c = ao(c, a), c = co(c, 15), c = ao(c, o), n ^= c;
	}
	return n ^= r, n = po(n), n;
}
// node_modules/.pnpm/@multiformats+murmur3@2.2.8/node_modules/@multiformats/murmur3/src/index.js
function go(e) {
	let t = [
		,
		,
		,
		,
	];
	for (let n = 0; n < 4; n++) t[n] = e & 255, e >>= 8;
	return new Uint8Array(t);
}
eo({
	name: "murmur3-32",
	code: 35,
	encode: (e) => go(ho(e))
});
var _o = eo({
	name: "murmur3-128",
	code: 34,
	encode: (e) => mo(e)
});
eo({
	name: "murmur3-x64-64",
	code: 34,
	encode: (e) => mo(e).subarray(0, 8)
});
// node_modules/.pnpm/interface-store@7.0.2/node_modules/interface-store/dist/src/errors.js
var vo = class e extends Error {
	static name = "NotFoundError";
	name = e.name;
	static code = "ERR_NOT_FOUND";
	code = e.code;
	constructor(e = "Not Found") {
		super(e);
	}
}, yo = class {
	has(e, t) {
		return Promise.reject(/* @__PURE__ */ Error(".has is not implemented"));
	}
	put(e, t, n) {
		return Promise.reject(/* @__PURE__ */ Error(".put is not implemented"));
	}
	async *putMany(e, t) {
		for await (let { cid: n, bytes: r } of e) await this.put(n, r, t), yield n;
	}
	get(e, t) {
		throw Error(".get is not implemented");
	}
	async *getMany(e, t) {
		for await (let n of e) yield {
			cid: n,
			bytes: this.get(n, t)
		};
	}
	delete(e, t) {
		return Promise.reject(/* @__PURE__ */ Error(".delete is not implemented"));
	}
	async *deleteMany(e, t) {
		for await (let n of e) await this.delete(n, t), yield n;
	}
	async *getAll(e) {
		throw Error(".getAll is not implemented");
	}
}, bo = class extends yo {
	put(e, t, n) {
		return n?.signal?.throwIfAborted(), e;
	}
	get(e, t) {
		throw t?.signal?.throwIfAborted(), new vo();
	}
	has(e, t) {
		return t?.signal?.throwIfAborted(), !1;
	}
	async delete(e, t) {
		t?.signal?.throwIfAborted();
	}
	async *getAll(e) {
		e?.signal?.throwIfAborted();
	}
}, xo = /* @__PURE__ */ l((/* @__PURE__ */ o(((e, t) => {
	t.exports = class {
		constructor() {
			this._bitArrays = [], this._data = [], this._length = 0, this._changedLength = !1, this._changedData = !1;
		}
		set(e, t) {
			let n = this._internalPositionFor(e, !1);
			if (t === void 0) n !== -1 && (this._unsetInternalPos(n), this._unsetBit(e), this._changedLength = !0, this._changedData = !0);
			else {
				let r = !1;
				n === -1 ? (n = this._data.length, this._setBit(e), this._changedData = !0) : r = !0, this._setInternalPos(n, e, t, r), this._changedLength = !0;
			}
		}
		unset(e) {
			this.set(e, void 0);
		}
		get(e) {
			this._sortData();
			let t = this._internalPositionFor(e, !0);
			if (t !== -1) return this._data[t][1];
		}
		push(e) {
			return this.set(this.length, e), this.length;
		}
		get length() {
			if (this._sortData(), this._changedLength) {
				let e = this._data[this._data.length - 1];
				this._length = e ? e[0] + 1 : 0, this._changedLength = !1;
			}
			return this._length;
		}
		forEach(e) {
			let t = 0;
			for (; t < this.length;) e(this.get(t), t, this), t++;
		}
		map(e) {
			let t = 0, n = Array(this.length);
			for (; t < this.length;) n[t] = e(this.get(t), t, this), t++;
			return n;
		}
		reduce(e, t) {
			let n = 0, r = t;
			for (; n < this.length;) {
				let t = this.get(n);
				r = e(r, t, n), n++;
			}
			return r;
		}
		find(e) {
			let t = 0, n, r;
			for (; t < this.length && !n;) r = this.get(t), n = e(r), t++;
			return n ? r : void 0;
		}
		_internalPositionFor(e, t) {
			let i = this._bytePosFor(e, t);
			if (i >= this._bitArrays.length) return -1;
			let a = this._bitArrays[i], o = e - i * 7;
			return (a & 1 << o) > 0 ? this._bitArrays.slice(0, i).reduce(n, 0) + r(a & ~(4294967295 << o + 1)) - 1 : -1;
		}
		_bytePosFor(e, t) {
			let n = Math.floor(e / 7), r = n + 1;
			for (; !t && this._bitArrays.length < r;) this._bitArrays.push(0);
			return n;
		}
		_setBit(e) {
			let t = this._bytePosFor(e, !1);
			this._bitArrays[t] |= 1 << e - t * 7;
		}
		_unsetBit(e) {
			let t = this._bytePosFor(e, !1);
			this._bitArrays[t] &= ~(1 << e - t * 7);
		}
		_setInternalPos(e, t, n, r) {
			let i = this._data, a = [t, n];
			if (r) this._sortData(), i[e] = a;
			else {
				if (i.length) {
					if (i[i.length - 1][0] >= t) i.push(a);
					else if (i[0][0] <= t) i.unshift(a);
					else {
						let e = Math.round(i.length / 2);
						this._data = i.slice(0, e).concat(a).concat(i.slice(e));
					}
				} else this._data.push(a);
				this._changedData = !0, this._changedLength = !0;
			}
		}
		_unsetInternalPos(e) {
			this._data.splice(e, 1);
		}
		_sortData() {
			this._changedData && this._data.sort(i), this._changedData = !1;
		}
		bitField() {
			let e = [], t = 8, n = 0, r = 0, i, a = this._bitArrays.slice();
			for (; a.length || n;) {
				n === 0 && (i = a.shift(), n = 7);
				let o = Math.min(n, t), s = ~(255 << o), c = i & s;
				r |= c << 8 - t, i >>>= o, n -= o, t -= o, t && (n || a.length) || (e.push(r), r = 0, t = 8);
			}
			for (var o = e.length - 1; o > 0 && e[o] === 0; o--) e.pop();
			return e;
		}
		compactArray() {
			return this._sortData(), this._data.map(a);
		}
	};
	function n(e, t) {
		return e + r(t);
	}
	function r(e) {
		let t = e;
		return t -= t >> 1 & 1431655765, t = (t & 858993459) + (t >> 2 & 858993459), (t + (t >> 4) & 252645135) * 16843009 >> 24;
	}
	function i(e, t) {
		return e[0] - t[0];
	}
	function a(e) {
		return e[1];
	}
})))(), 1), So = /* @__PURE__ */ s({ base10: () => Co }), Co = Ee({
	prefix: "9",
	name: "base10",
	alphabet: "0123456789"
}), wo = /* @__PURE__ */ s({
	base16: () => To,
	base16upper: () => Eo
}), To = _({
	prefix: "f",
	name: "base16",
	alphabet: "0123456789abcdef",
	bitsPerChar: 4,
	caseInsensitive: !0
}), Eo = _({
	prefix: "F",
	name: "base16upper",
	alphabet: "0123456789ABCDEF",
	bitsPerChar: 4,
	caseInsensitive: !0
}), Do = /* @__PURE__ */ s({ base2: () => Oo }), Oo = _({
	prefix: "0",
	name: "base2",
	alphabet: "01",
	bitsPerChar: 1
}), ko = /* @__PURE__ */ s({ base256emoji: () => Fo }), Ao = Array.from("🚀🪐☄🛰🌌🌑🌒🌓🌔🌕🌖🌗🌘🌍🌏🌎🐉☀💻🖥💾💿😂❤😍🤣😊🙏💕😭😘👍😅👏😁🔥🥰💔💖💙😢🤔😆🙄💪😉☺👌🤗💜😔😎😇🌹🤦🎉💞✌✨🤷😱😌🌸🙌😋💗💚😏💛🙂💓🤩😄😀🖤😃💯🙈👇🎶😒🤭❣😜💋👀😪😑💥🙋😞😩😡🤪👊🥳😥🤤👉💃😳✋😚😝😴🌟😬🙃🍀🌷😻😓⭐✅🥺🌈😈🤘💦✔😣🏃💐☹🎊💘😠☝😕🌺🎂🌻😐🖕💝🙊😹🗣💫💀👑🎵🤞😛🔴😤🌼😫⚽🤙☕🏆🤫👈😮🙆🍻🍃🐶💁😲🌿🧡🎁⚡🌞🎈❌✊👋😰🤨😶🤝🚶💰🍓💢🤟🙁🚨💨🤬✈🎀🍺🤓😙💟🌱😖👶🥴▶➡❓💎💸⬇😨🌚🦋😷🕺⚠🙅😟😵👎🤲🤠🤧📌🔵💅🧐🐾🍒😗🤑🌊🤯🐷☎💧😯💆👆🎤🙇🍑❄🌴💣🐸💌📍🥀🤢👅💡💩👐📸👻🤐🤮🎼🥵🚩🍎🍊👼💍📣🥂"), jo = Ao.reduce((e, t, n) => (e[n] = t, e), []), Mo = Ao.reduce((e, t, n) => {
	let r = t.codePointAt(0);
	if (r == null) throw Error(`Invalid character: ${t}`);
	return e[r] = n, e;
}, []);
function No(e) {
	return e.reduce((e, t) => (e += jo[t], e), "");
}
function Po(e) {
	let t = [];
	for (let n of e) {
		let e = n.codePointAt(0);
		if (e == null) throw Error(`Invalid character: ${n}`);
		let r = Mo[e];
		if (r == null) throw Error(`Non-base256emoji character: ${n}`);
		t.push(r);
	}
	return new Uint8Array(t);
}
var Fo = Te({
	prefix: "🚀",
	name: "base256emoji",
	encode: No,
	decode: Po
}), Io = /* @__PURE__ */ s({
	base64: () => Lo,
	base64pad: () => Ro,
	base64url: () => zo,
	base64urlpad: () => Bo
}), Lo = _({
	prefix: "m",
	name: "base64",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
	bitsPerChar: 6
}), Ro = _({
	prefix: "M",
	name: "base64pad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
	bitsPerChar: 6
}), zo = _({
	prefix: "u",
	name: "base64url",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
	bitsPerChar: 6
}), Bo = _({
	prefix: "U",
	name: "base64urlpad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=",
	bitsPerChar: 6
}), Vo = /* @__PURE__ */ s({ base8: () => Ho }), Ho = _({
	prefix: "7",
	name: "base8",
	alphabet: "01234567",
	bitsPerChar: 3
}), Uo = /* @__PURE__ */ s({ identity: () => Wo }), Wo = Te({
	prefix: "\0",
	name: "identity",
	encode: (e) => he(fe(e)),
	decode: (e) => fe(pe(e))
});
new TextEncoder(), new TextDecoder();
// node_modules/.pnpm/multiformats@14.0.5/node_modules/multiformats/dist/src/hashes/identity.js
var Go = /* @__PURE__ */ s({ identity: () => Xo }), Ko = 0, qo = "identity", Jo = fe;
function Yo(e, t) {
	if (t?.truncate != null && t.truncate !== e.byteLength) {
		if (t.truncate < 0 || t.truncate > e.byteLength) throw Error(`Invalid truncate option, must be less than or equal to ${e.byteLength}`);
		e = e.subarray(0, t.truncate);
	}
	return mt(Ko, Jo(e));
}
var Xo = {
	code: Ko,
	name: qo,
	encode: Jo,
	digest: Yo
}, Zo = /* @__PURE__ */ s({
	sha256: () => $o,
	sha512: () => es
});
function Qo(e) {
	return async (t) => new Uint8Array(await crypto.subtle.digest(e, t));
}
var $o = eo({
	name: "sha2-256",
	code: 18,
	encode: Qo("SHA-256")
}), es = eo({
	name: "sha2-512",
	code: 19,
	encode: Qo("SHA-512")
}), ts = {
	...Uo,
	...Do,
	...Vo,
	...So,
	...wo,
	...Ae,
	...Be,
	...Ue,
	...Io,
	...ko
};
({
	...Zo,
	...Go
});
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/alloc.js
function ns(e = 0) {
	return new Uint8Array(e);
}
function rs(e = 0) {
	return new Uint8Array(e);
}
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/util/bases.js
function is(e, t, n, r) {
	return {
		name: e,
		prefix: t,
		encoder: {
			name: e,
			prefix: t,
			encode: n
		},
		decoder: { decode: r }
	};
}
var as = is("utf8", "u", (e) => "u" + new TextDecoder("utf8").decode(e), (e) => new TextEncoder().encode(e.substring(1))), os = is("ascii", "a", (e) => {
	let t = "a";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return t;
}, (e) => {
	e = e.substring(1);
	let t = rs(e.length);
	for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
	return t;
}), ss = {
	utf8: as,
	"utf-8": as,
	hex: ts.base16,
	latin1: os,
	ascii: os,
	binary: os,
	...ts
};
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/from-string.js
function cs(e, t = "utf8") {
	let n = ss[t];
	if (n == null) throw Error(`Unsupported encoding "${t}"`);
	return n.decoder.decode(`${n.prefix}${e}`);
}
// node_modules/.pnpm/hamt-sharding@3.0.8/node_modules/hamt-sharding/dist/src/bucket.js
var ls = class e {
	_options;
	_popCount;
	_parent;
	_posAtParent;
	_children;
	key;
	constructor(e, t, n = 0) {
		this._options = e, this._popCount = 0, this._parent = t, this._posAtParent = n, this._children = new xo.default(), this.key = null;
	}
	async put(e, t) {
		let n = await this._findNewBucketAndPos(e);
		n.bucket._putAt(n, e, t);
	}
	async get(e) {
		let t = await this._findChild(e);
		if (t != null) return t.value;
	}
	async del(e) {
		let t = await this._findPlace(e), n = t.bucket._at(t.pos);
		n != null && n.key === e && t.bucket._delAt(t.pos);
	}
	leafCount() {
		return this._children.compactArray().reduce((t, n) => n instanceof e ? t + n.leafCount() : t + 1, 0);
	}
	childrenCount() {
		return this._children.length;
	}
	onlyChild() {
		return this._children.get(0);
	}
	*eachLeafSeries() {
		let t = this._children.compactArray();
		for (let n of t) n instanceof e ? yield* n.eachLeafSeries() : yield n;
	}
	serialize(t, n) {
		return n(this._children.reduce((r, i, a) => (i != null && (i instanceof e ? r.push(i.serialize(t, n)) : r.push(t(i, a))), r), []));
	}
	async asyncTransform(e, t) {
		return ps(this, e, t);
	}
	toJSON() {
		return this.serialize(ds, fs);
	}
	prettyPrint() {
		return JSON.stringify(this.toJSON(), null, "  ");
	}
	tableSize() {
		return 2 ** this._options.bits;
	}
	async _findChild(t) {
		let n = await this._findPlace(t), r = n.bucket._at(n.pos);
		if (!(r instanceof e) && r != null && r.key === t) return r;
	}
	async _findPlace(t) {
		let n = this._options.hash(typeof t == "string" ? cs(t) : t), r = await n.take(this._options.bits), i = this._children.get(r);
		return i instanceof e ? i._findPlace(n) : {
			bucket: this,
			pos: r,
			hash: n,
			existingChild: i
		};
	}
	async _findNewBucketAndPos(t) {
		let n = await this._findPlace(t);
		if (n.existingChild != null && n.existingChild.key !== t) {
			let t = new e(this._options, n.bucket, n.pos);
			n.bucket._putObjectAt(n.pos, t);
			let r = await t._findPlace(n.existingChild.hash);
			return r.bucket._putAt(r, n.existingChild.key, n.existingChild.value), t._findNewBucketAndPos(n.hash);
		}
		return n;
	}
	_putAt(e, t, n) {
		this._putObjectAt(e.pos, {
			key: t,
			value: n,
			hash: e.hash
		});
	}
	_putObjectAt(e, t) {
		this._children.get(e) ?? this._popCount++, this._children.set(e, t);
	}
	_delAt(e) {
		if (e === -1) throw Error("Invalid position");
		this._children.get(e) != null && this._popCount--, this._children.unset(e), this._level();
	}
	_level() {
		if (this._parent != null && this._popCount <= 1) {
			if (this._popCount === 1) {
				let t = this._children.find(us);
				if (t != null && !(t instanceof e)) {
					let e = t.hash;
					e.untake(this._options.bits);
					let n = {
						pos: this._posAtParent,
						hash: e,
						bucket: this._parent
					};
					this._parent._putAt(n, t.key, t.value);
				}
			} else this._parent._delAt(this._posAtParent);
		}
	}
	_at(e) {
		return this._children.get(e);
	}
};
function us(e) {
	return !!e;
}
function ds(e, t) {
	return e.key;
}
function fs(e) {
	return e;
}
async function ps(e, t, n) {
	let r = [];
	for (let i of e._children.compactArray()) if (i instanceof ls) await ps(i, t, n);
	else {
		let n = await t(i);
		r.push({
			bitField: e._children.bitField(),
			children: n
		});
	}
	return n(r);
}
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/util/as-uint8array.js
function ms(e) {
	return e?.buffer instanceof ArrayBuffer;
}
function hs(e) {
	if (ms(e)) return e;
	let t = e.slice();
	return new Uint8Array(t.buffer, 0, t.byteLength);
}
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/concat.js
function gs(e, t) {
	t ??= e.reduce((e, t) => e + t.length, 0);
	let n = rs(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return hs(n);
}
// node_modules/.pnpm/hamt-sharding@3.0.8/node_modules/hamt-sharding/dist/src/consumable-buffer.js
var _s = [
	255,
	254,
	252,
	248,
	240,
	224,
	192,
	128
], vs = [
	1,
	3,
	7,
	15,
	31,
	63,
	127,
	255
], ys = class {
	_value;
	_currentBytePos;
	_currentBitPos;
	constructor(e) {
		this._value = e, this._currentBytePos = e.length - 1, this._currentBitPos = 7;
	}
	availableBits() {
		return this._currentBitPos + 1 + this._currentBytePos * 8;
	}
	totalBits() {
		return this._value.length * 8;
	}
	take(e) {
		let t = e, n = 0;
		for (; t > 0 && this._haveBits();) {
			let e = this._value[this._currentBytePos], r = this._currentBitPos + 1, i = Math.min(r, t), a = bs(e, r - i, i);
			n = (n << i) + a, t -= i, this._currentBitPos -= i, this._currentBitPos < 0 && (this._currentBitPos = 7, this._currentBytePos--);
		}
		return n;
	}
	untake(e) {
		for (this._currentBitPos += e; this._currentBitPos > 7;) this._currentBitPos -= 8, this._currentBytePos += 1;
	}
	_haveBits() {
		return this._currentBytePos >= 0;
	}
};
function bs(e, t, n) {
	return (e & xs(t, n)) >>> t;
}
function xs(e, t) {
	return _s[e] & vs[Math.min(t + e - 1, 7)];
}
// node_modules/.pnpm/hamt-sharding@3.0.8/node_modules/hamt-sharding/dist/src/consumable-hash.js
function Ss(e) {
	function t(t) {
		return t instanceof Cs ? t : new Cs(t, e);
	}
	return t;
}
var Cs = class {
	_value;
	_hashFn;
	_depth;
	_availableBits;
	_currentBufferIndex;
	_buffers;
	constructor(e, t) {
		if (!(e instanceof Uint8Array)) throw Error("can only hash Uint8Arrays");
		this._value = e, this._hashFn = t, this._depth = -1, this._availableBits = 0, this._currentBufferIndex = 0, this._buffers = [];
	}
	async take(e) {
		let t = e;
		for (; this._availableBits < t;) await this._produceMoreBits();
		let n = 0;
		for (; t > 0;) {
			let e = this._buffers[this._currentBufferIndex], r = Math.min(e.availableBits(), t), i = e.take(r);
			n = (n << r) + i, t -= r, this._availableBits -= r, e.availableBits() === 0 && this._currentBufferIndex++;
		}
		return n;
	}
	untake(e) {
		let t = e;
		for (; t > 0;) {
			let e = this._buffers[this._currentBufferIndex], n = Math.min(e.totalBits() - e.availableBits(), t);
			e.untake(n), t -= n, this._availableBits += n, this._currentBufferIndex > 0 && e.totalBits() === e.availableBits() && (this._depth--, this._currentBufferIndex--);
		}
	}
	async _produceMoreBits() {
		this._depth++;
		let e = this._depth > 0 ? gs([this._value, Uint8Array.from([this._depth])]) : this._value, t = new ys(await this._hashFn(e));
		this._buffers.push(t), this._availableBits += t.availableBits();
	}
};
// node_modules/.pnpm/hamt-sharding@3.0.8/node_modules/hamt-sharding/dist/src/index.js
function ws(e) {
	if (e == null || e.hashFn == null) throw Error("please define an options.hashFn");
	return new ls({
		bits: e.bits ?? 8,
		hash: Ss(e.hashFn)
	});
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dir-sharded.js
async function Ts(e) {
	return (await _o.encode(e)).slice(0, 8).reverse();
}
var Es = class extends Va {
	bucket;
	constructor(e, t) {
		super(e, t), this.bucket = ws({
			hashFn: Ts,
			bits: t.shardFanoutBits ?? 8
		});
	}
	async put(e, t) {
		this.cid = void 0, this.size = void 0, this.nodeSize = void 0, await this.bucket.put(e, t);
	}
	async get(e) {
		return this.bucket.get(e);
	}
	childCount() {
		return this.bucket.leafCount();
	}
	directChildrenCount() {
		return this.bucket.childrenCount();
	}
	onlyChild() {
		return this.bucket.onlyChild();
	}
	*eachChildSeries() {
		for (let { key: e, value: t } of this.bucket.eachLeafSeries()) yield {
			key: e,
			child: t
		};
	}
	async estimateNodeSize() {
		if (this.nodeSize !== void 0) return this.nodeSize;
		let e = new bo(), t = await ks(this.bucket, this, e, this.options);
		return this.nodeSize = t.size, this.nodeSize;
	}
	async *flush(e) {
		for await (let t of Ds(this.bucket, e, this, this.options)) yield {
			...t,
			path: this.path
		};
	}
};
async function* Ds(e, t, n, r) {
	let i = e._children, a = (e.tableSize() - 1).toString(16).length, o = [], s = 0n;
	for (let e = 0; e < i.length; e++) {
		let n = i.get(e);
		if (n == null) continue;
		let c = e.toString(16).toUpperCase().padStart(a, "0");
		if (n instanceof ls) {
			let e;
			for await (let i of Ds(n, t, null, r)) e = i;
			if (e == null) throw Error("Could not flush sharded directory, no sub-shard found");
			o.push({
				Name: c,
				Tsize: Number(e.size),
				Hash: e.cid
			}), s += e.size;
		} else if (Os(n.value)) {
			let e = n.value, r;
			for await (let n of e.flush(t)) r = n, yield r;
			if (r == null) throw Error("Did not flush dir");
			let i = c + n.key;
			o.push({
				Name: i,
				Tsize: Number(r.size),
				Hash: r.cid
			}), s += r.size;
		} else {
			let e = n.value;
			if (e.cid == null) continue;
			let t = c + n.key, r = e.size;
			o.push({
				Name: t,
				Tsize: Number(r),
				Hash: e.cid
			}), s += BigInt(r ?? 0);
		}
	}
	let c = new E({
		type: "hamt-sharded-directory",
		data: Uint8Array.from(i.bitField().reverse()),
		fanout: BigInt(e.tableSize()),
		hashType: se,
		mtime: n?.mtime,
		mode: n?.mode
	}), l = y(v({
		Data: c.marshal(),
		Links: o
	}));
	yield {
		cid: await xa(l, t, r),
		unixfs: c,
		size: BigInt(l.byteLength) + s
	};
}
function Os(e) {
	return typeof e.flush == "function";
}
async function ks(e, t, n, r) {
	let i = e._children, a = (e.tableSize() - 1).toString(16).length, o = [], s = 0;
	for (let e = 0; e < i.length; e++) {
		let t = i.get(e);
		if (t == null) continue;
		let c = e.toString(16).toUpperCase().padStart(a, "0");
		if (t instanceof ls) {
			let { size: e, cid: i } = await ks(t, null, n, r);
			o.push({
				Name: c,
				Tsize: Number(e),
				Hash: i
			}), s += c.length + i.byteLength;
		} else if (Os(t.value)) {
			let e = t.value, n = e.nodeSize;
			if (e.cid == null) throw Error("Child directory has not been persisted");
			o.push({
				Name: c + t.key,
				Tsize: Number(n),
				Hash: e.cid
			}), s += c.length + e.cid.byteLength;
		} else {
			let e = t.value, n = c + t.key, r = e.size;
			o.push({
				Name: n,
				Tsize: Number(r),
				Hash: e.cid
			}), s += c.length + e.cid.byteLength;
		}
	}
	let c = y(v({
		Data: new E({
			type: "hamt-sharded-directory",
			data: Uint8Array.from(i.bitField().reverse()),
			fanout: BigInt(e.tableSize()),
			hashType: se,
			mtime: t?.mtime,
			mode: t?.mode
		}).marshal(),
		Links: o
	}));
	return {
		cid: await xa(c, n, r),
		size: r.shardSplitStrategy === "links-bytes" ? s : c.length
	};
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/flat-to-shard.js
async function As(e, t) {
	let n = t, r = t.options.shardSplitThresholdBytes ?? 262144;
	t instanceof Qa && await t.estimateNodeSize() > r && (n = await js(t));
	let i = n.parent;
	if (i != null) {
		if (n !== t) {
			if (e != null && (e.parent = n), n.parentKey == null) throw Error("No parent key found");
			await i.put(n.parentKey, n);
		}
		return As(n, i);
	}
	return n;
}
async function js(e) {
	let t = new Es({
		root: e.root,
		dir: !0,
		parent: e.parent,
		parentKey: e.parentKey,
		path: e.path,
		dirty: e.dirty,
		flat: !1,
		mtime: e.mtime,
		mode: e.mode
	}, e.options);
	for (let { key: n, child: r } of e.eachChildSeries()) await t.put(n, r);
	return t;
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/utils/to-path-components.js
var Ms = (e = "") => e.split(/(?<!\\)\//).filter(Boolean);
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/tree-builder.js
async function Ns(e, t, n) {
	let r = Ms(e.path ?? ""), i = r.length - 1, a = t, o = "";
	for (let s = 0; s < r.length; s++) {
		let c = r[s];
		o += `${o === "" ? "" : "/"}${c}`;
		let l = s === i;
		if (a.dirty = !0, a.cid = void 0, a.size = void 0, l) await a.put(c, e), t = await As(null, a);
		else {
			let e = await a.get(c);
			e != null && e instanceof Va || (e = new Qa({
				root: !1,
				dir: !0,
				parent: a,
				parentKey: c,
				path: o,
				dirty: !0,
				flat: !0,
				mtime: e?.unixfs?.mtime,
				mode: e?.unixfs?.mode
			}, n)), await a.put(c, e), a = e;
		}
	}
	return t;
}
async function* Ps(e, t) {
	e instanceof Va ? yield* e.flush(t) : e.unixfs?.isDirectory() === !0 && (yield e);
}
function Fs(e) {
	return async function* (t, n) {
		let r = new Qa({
			root: !0,
			dir: !0,
			path: "",
			dirty: !0,
			flat: !0
		}, e), i, a = !1;
		for await (let n of t) {
			if (n == null) continue;
			let t = `${n.originalPath ?? ""}`.split("/")[0];
			t != null && t !== "" && (i == null ? (i = t, a = !0) : i !== t && (a = !1)), r = await Ns(n, r, e), n.unixfs?.isDirectory() !== !0 && (yield n);
		}
		if (e.wrapWithDirectory || a && r.childCount() > 1) yield* Ps(r, n);
		else for (let e of r.eachChildSeries()) e != null && (yield* Ps(e.child, n));
	};
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/index.js
async function* Is(e, t, n = {}) {
	let r;
	r = Symbol.asyncIterator in e || Symbol.iterator in e ? e : [e];
	let i, a;
	n.profile === "unixfs-v0-2015" ? (n.shardSplitStrategy = n.shardSplitStrategy ?? "links-bytes", n.cidVersion = n.cidVersion ?? 0, n.rawLeaves = n.rawLeaves ?? !1, i = ce, a = 174) : n.profile === "unixfs-v1-2025" && (n.shardSplitStrategy = n.shardSplitStrategy ?? "block-bytes", n.cidVersion = n.cidVersion ?? 1, n.rawLeaves = n.rawLeaves ?? !0, i = le, a = 1024);
	let o = n.wrapWithDirectory ?? !1, s = n.shardSplitThresholdBytes ?? 262144, c = n.shardSplitStrategy ?? "links-bytes", l = n.shardFanoutBits ?? 8, u = n.cidVersion ?? 1, d = n.rawLeaves ?? !0, f = n.leafType ?? "file", p = n.fileImportConcurrency ?? 50, h = n.blockWriteConcurrency ?? 10, g = n.reduceSingleLeafToSelf ?? !0, ee = n.chunker ?? ue({ chunkSize: i }), te = n.chunkValidator ?? Ia(), ne = n.dagBuilder ?? Pa({
		chunker: ee,
		chunkValidator: te,
		wrapWithDirectory: o,
		layout: n.layout ?? Ra({ maxChildrenPerNode: a }),
		bufferImporter: n.bufferImporter ?? Sa({
			cidVersion: u,
			rawLeaves: d,
			leafType: f,
			onProgress: n.onProgress
		}),
		blockWriteConcurrency: h,
		reduceSingleLeafToSelf: g,
		cidVersion: u,
		onProgress: n.onProgress,
		dirBuilder: n.dirBuilder,
		fileBuilder: n.fileBuilder
	}), re = n.treeBuilder ?? Fs({
		wrapWithDirectory: o,
		shardSplitThresholdBytes: s,
		shardSplitStrategy: c,
		shardFanoutBits: l,
		cidVersion: u,
		onProgress: n.onProgress
	});
	for await (let e of re(m(ne(r, t), p), t)) yield {
		cid: e.cid,
		path: e.path,
		unixfs: e.unixfs,
		size: e.size
	};
}
async function Ls(e, t, n = {}) {
	let r = await d(Is([e], t, n));
	if (r == null) throw new Ca("Nothing imported");
	return r;
}
// node_modules/.pnpm/it-last@3.0.11/node_modules/it-last/dist/src/index.js
function Rs(e) {
	return e[Symbol.asyncIterator] != null;
}
function zs(e) {
	if (Rs(e)) return (async () => {
		let t;
		for await (let n of e) t = n;
		return t;
	})();
	let t;
	for (let n of e) t = n;
	return t;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/errors.js
var Bs = class extends Error {
	name;
	code;
	constructor(e, t, n) {
		super(e), this.name = t, this.code = n;
	}
}, Vs = class extends Bs {
	constructor(e = "not a Unixfs node") {
		super(e, "NotUnixFSError", "ERR_NOT_UNIXFS");
	}
}, Hs = class extends Bs {
	constructor(e = "invalid PBNode") {
		super(e, "InvalidPBNodeError", "ERR_INVALID_PB_NODE");
	}
}, Us = class extends Bs {
	constructor(e = "unknown error") {
		super(e, "InvalidPBNodeError", "ERR_UNKNOWN_ERROR");
	}
}, Ws = class extends Bs {
	constructor(e = "path already exists") {
		super(e, "AlreadyExistsError", "ERR_ALREADY_EXISTS");
	}
}, Gs = class extends Bs {
	constructor(e = "path does not exist") {
		super(e, "DoesNotExistError", "ERR_DOES_NOT_EXIST");
	}
}, Ks = class extends Bs {
	constructor(e = "no content") {
		super(e, "NoContentError", "ERR_NO_CONTENT");
	}
}, qs = class extends Bs {
	constructor(e = "not a file") {
		super(e, "NotAFileError", "ERR_NOT_A_FILE");
	}
}, Js = class extends Bs {
	constructor(e = "not a directory") {
		super(e, "NotADirectoryError", "ERR_NOT_A_DIRECTORY");
	}
}, j = class extends Bs {
	constructor(e = "invalid parameters") {
		super(e, "InvalidParametersError", "ERR_INVALID_PARAMETERS");
	}
}, Ys = {
	cidVersion: 1,
	rawLeaves: !0,
	layout: Ra({ maxChildrenPerNode: 1024 }),
	chunker: ue({ chunkSize: 1048576 })
};
async function* Xs(e, t, n = {}) {
	yield* Is(e, t, {
		...Ys,
		...n
	});
}
async function Zs(e, t, n = {}) {
	let { cid: r } = await Ls({
		content: e,
		mode: n.mode,
		mtime: n.mtime
	}, t, {
		...Ys,
		...n
	});
	return r;
}
async function Qs(e, t, n = {}) {
	let { cid: r } = await Ls({
		content: e,
		mode: n.mode,
		mtime: n.mtime
	}, t, {
		...Ys,
		...n
	});
	return r;
}
async function $s(e, t, n = {}) {
	if (e.path == null) throw new j("path is required");
	if (e.content == null) throw new j("content is required");
	let r = await zs(Xs([e], t, {
		...Ys,
		...n,
		wrapWithDirectory: !0
	}));
	if (r == null) throw new j("Nothing imported");
	return r.cid;
}
async function ec(e, t, n = {}) {
	if (e.content != null) throw new j("Directories cannot have content, use addFile instead");
	let r = await (e.path == null ? d : zs)(Xs([{
		...e,
		path: e.path ?? "-"
	}], t, {
		...Ys,
		...n,
		wrapWithDirectory: e.path != null
	}));
	if (r == null) throw new j("Nothing imported");
	return r.cid;
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/errors.js
var tc = class e extends Error {
	static name = "BadPathError";
	static code = "ERR_BAD_PATH";
	name = e.name;
	code = e.code;
	constructor(e = "Bad path") {
		super(e);
	}
}, nc = class e extends Error {
	static name = "NotFoundError";
	static code = "ERR_NOT_FOUND";
	name = e.name;
	code = e.code;
	constructor(e = "Not found") {
		super(e);
	}
}, rc = class e extends Error {
	static name = "NoResolverError";
	static code = "ERR_NO_RESOLVER";
	name = e.name;
	code = e.code;
	constructor(e = "No resolver") {
		super(e);
	}
}, M = class e extends Error {
	static name = "NotUnixFSError";
	static code = "ERR_NOT_UNIXFS";
	name = e.name;
	code = e.code;
	constructor(e = "Not UnixFS") {
		super(e);
	}
}, ic = class e extends Error {
	static name = "OverReadError";
	static code = "ERR_OVER_READ";
	name = e.name;
	code = e.code;
	constructor(e = "Over read") {
		super(e);
	}
}, ac = class e extends Error {
	static name = "UnderReadError";
	static code = "ERR_UNDER_READ";
	name = e.name;
	code = e.code;
	constructor(e = "Under read") {
		super(e);
	}
}, oc = class e extends Error {
	static name = "InvalidParametersError";
	static code = "ERR_INVALID_PARAMS";
	name = e.name;
	code = e.code;
	constructor(e = "Invalid parameters") {
		super(e);
	}
}, sc = [
	"Object",
	"RegExp",
	"Date",
	"Error",
	"Map",
	"Set",
	"WeakMap",
	"WeakSet",
	"ArrayBuffer",
	"SharedArrayBuffer",
	"DataView",
	"Promise",
	"URL",
	"HTMLElement",
	"Int8Array",
	"Uint8ClampedArray",
	"Int16Array",
	"Uint16Array",
	"Int32Array",
	"Uint32Array",
	"Float32Array",
	"Float64Array",
	"BigInt64Array",
	"BigUint64Array",
	"Tagged"
];
function cc(e) {
	if (e === null) return "null";
	if (e === void 0) return "undefined";
	if (e === !0 || e === !1) return "boolean";
	let t = typeof e;
	return t === "string" || t === "number" || t === "bigint" || t === "symbol" ? t : t === "function" ? "Function" : Array.isArray(e) ? "Array" : e instanceof Uint8Array ? "Uint8Array" : e.constructor === Object ? "Object" : lc(e) || "Object";
}
function lc(e) {
	let t = Object.prototype.toString.call(e).slice(8, -1);
	if (sc.includes(t)) return t;
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/token.js
var N = class {
	constructor(e, t, n) {
		this.major = e, this.majorEncoded = e << 5, this.name = t, this.terminal = n;
	}
	toString() {
		return `Type[${this.major}].${this.name}`;
	}
	compare(e) {
		return this.major < e.major ? -1 : +(this.major > e.major);
	}
	static equals(e, t) {
		return e === t || e.major === t.major && e.name === t.name;
	}
};
N.uint = new N(0, "uint", !0), N.negint = new N(1, "negint", !0), N.bytes = new N(2, "bytes", !0), N.string = new N(3, "string", !0), N.array = new N(4, "array", !1), N.map = new N(5, "map", !1), N.tag = new N(6, "tag", !1), N.float = new N(7, "float", !0), N.false = new N(7, "false", !0), N.true = new N(7, "true", !0), N.null = new N(7, "null", !0), N.undefined = new N(7, "undefined", !0), N.break = new N(7, "break", !0);
var P = class {
	constructor(e, t, n) {
		this.type = e, this.value = t, this.encodedLength = n, this.encodedBytes = void 0, this.byteValue = void 0;
	}
	toString() {
		return `Token[${this.type}].${this.value}`;
	}
}, uc = globalThis.process && !globalThis.process.browser && globalThis.Buffer && typeof globalThis.Buffer.isBuffer == "function", dc = new TextEncoder();
function fc(e) {
	return uc && globalThis.Buffer.isBuffer(e);
}
function pc(e) {
	return e instanceof Uint8Array ? fc(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : e : Uint8Array.from(e);
}
var mc = 24, hc = 200, gc = uc ? (e) => e.length >= mc ? globalThis.Buffer.from(e) : Sc(e) : (e) => e.length >= hc ? dc.encode(e) : Sc(e), _c = (e) => Uint8Array.from(e), vc = uc ? (e, t, n) => fc(e) ? new Uint8Array(e.subarray(t, n)) : e.slice(t, n) : (e, t, n) => e.slice(t, n), yc = uc ? (e, t) => (e = e.map((e) => e instanceof Uint8Array ? e : globalThis.Buffer.from(e)), pc(globalThis.Buffer.concat(e, t))) : (e, t) => {
	let n = new Uint8Array(t), r = 0;
	for (let t of e) r + t.length > n.length && (t = t.subarray(0, n.length - r)), n.set(t, r), r += t.length;
	return n;
}, bc = uc ? (e) => globalThis.Buffer.allocUnsafe(e) : (e) => new Uint8Array(e);
function xc(e, t) {
	if (fc(e) && fc(t)) return e.compare(t);
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return e[n] < t[n] ? -1 : 1;
	return 0;
}
function Sc(e) {
	let t = [], n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r);
		i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = i >> 6 | 192, t[n++] = i & 63 | 128) : (i & 64512) == 55296 && r + 1 < e.length && (e.charCodeAt(r + 1) & 64512) == 56320 ? (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++r) & 1023), t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128) : (i >= 55296 && i <= 57343 && (i = 65533), t[n++] = i >> 12 | 224, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128);
	}
	return t;
}
var Cc = 4096;
function wc(e) {
	let t = e.length;
	if (t <= Cc) return String.fromCharCode.apply(String, e);
	let n = "", r = 0;
	for (; r < t;) n += String.fromCharCode.apply(String, e.slice(r, r += Cc));
	return n;
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/bl.js
var Tc = 256, Ec = class {
	constructor(e = Tc) {
		this.chunkSize = e, this.cursor = 0, this.maxCursor = -1, this.chunks = [], this._initReuseChunk = null;
	}
	reset() {
		this.cursor = 0, this.maxCursor = -1, this.chunks.length && (this.chunks = []), this._initReuseChunk !== null && (this.chunks.push(this._initReuseChunk), this.maxCursor = this._initReuseChunk.length - 1);
	}
	push(e) {
		let t = this.chunks[this.chunks.length - 1];
		if (this.cursor + e.length <= this.maxCursor + 1) {
			let n = t.length - (this.maxCursor - this.cursor) - 1;
			t.set(e, n);
		} else {
			if (t) {
				let e = t.length - (this.maxCursor - this.cursor) - 1;
				e < t.length && (this.chunks[this.chunks.length - 1] = t.subarray(0, e), this.maxCursor = this.cursor - 1);
			}
			e.length < 64 && e.length < this.chunkSize ? (t = bc(this.chunkSize), this.chunks.push(t), this.maxCursor += t.length, this._initReuseChunk === null && (this._initReuseChunk = t), t.set(e, 0)) : (this.chunks.push(e), this.maxCursor += e.length);
		}
		this.cursor += e.length;
	}
	toBytes(e = !1) {
		let t;
		if (this.chunks.length === 1) {
			let n = this.chunks[0];
			e && this.cursor > n.length / 2 ? (t = this.cursor === n.length ? n : n.subarray(0, this.cursor), this._initReuseChunk = null, this.chunks = []) : t = vc(n, 0, this.cursor);
		} else t = yc(this.chunks, this.cursor);
		return e && this.reset(), t;
	}
}, Dc = class {
	constructor(e) {
		this.dest = e, this.cursor = 0, this.chunks = [e];
	}
	reset() {
		this.cursor = 0;
	}
	push(e) {
		if (this.cursor + e.length > this.dest.length) throw Error("write out of bounds, destination buffer is too small");
		this.dest.set(e, this.cursor), this.cursor += e.length;
	}
	toBytes(e = !1) {
		let t = this.dest.subarray(0, this.cursor);
		return e && this.reset(), t;
	}
}, F = "CBOR decode error:", Oc = "CBOR encode error:";
function kc(e, t, n) {
	if (e.length - t < n) throw Error(`${F} not enough data for type`);
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/0uint.js
var I = [
	24,
	256,
	65536,
	4294967296,
	BigInt("18446744073709551616")
];
function Ac(e, t, n) {
	kc(e, t, 1);
	let r = e[t];
	if (n.strict === !0 && r < I[0]) throw Error(`${F} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function jc(e, t, n) {
	kc(e, t, 2);
	let r = e[t] << 8 | e[t + 1];
	if (n.strict === !0 && r < I[1]) throw Error(`${F} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function Mc(e, t, n) {
	kc(e, t, 4);
	let r = e[t] * 16777216 + (e[t + 1] << 16) + (e[t + 2] << 8) + e[t + 3];
	if (n.strict === !0 && r < I[2]) throw Error(`${F} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function Nc(e, t, n) {
	kc(e, t, 8);
	let r = e[t] * 16777216 + (e[t + 1] << 16) + (e[t + 2] << 8) + e[t + 3], i = e[t + 4] * 16777216 + (e[t + 5] << 16) + (e[t + 6] << 8) + e[t + 7], a = (BigInt(r) << BigInt(32)) + BigInt(i);
	if (n.strict === !0 && a < I[3]) throw Error(`${F} integer encoded in more bytes than necessary (strict decode)`);
	if (a <= 2 ** 53 - 1) return Number(a);
	if (n.allowBigInt === !0) return a;
	throw Error(`${F} integers outside of the safe integer range are not supported`);
}
function Pc(e, t, n, r) {
	return new P(N.uint, Ac(e, t + 1, r), 2);
}
function Fc(e, t, n, r) {
	return new P(N.uint, jc(e, t + 1, r), 3);
}
function Ic(e, t, n, r) {
	return new P(N.uint, Mc(e, t + 1, r), 5);
}
function Lc(e, t, n, r) {
	return new P(N.uint, Nc(e, t + 1, r), 9);
}
function Rc(e, t) {
	return L(e, 0, t.value);
}
function L(e, t, n) {
	if (n < I[0]) {
		let r = Number(n);
		e.push([t | r]);
	} else if (n < I[1]) {
		let r = Number(n);
		e.push([t | 24, r]);
	} else if (n < I[2]) {
		let r = Number(n);
		e.push([
			t | 25,
			r >>> 8,
			r & 255
		]);
	} else if (n < I[3]) {
		let r = Number(n);
		e.push([
			t | 26,
			r >>> 24 & 255,
			r >>> 16 & 255,
			r >>> 8 & 255,
			r & 255
		]);
	} else {
		let r = BigInt(n);
		if (r < I[4]) {
			let n = [
				t | 27,
				0,
				0,
				0,
				0,
				0,
				0,
				0
			], i = Number(r & BigInt(4294967295)), a = Number(r >> BigInt(32) & BigInt(4294967295));
			n[8] = i & 255, i >>= 8, n[7] = i & 255, i >>= 8, n[6] = i & 255, i >>= 8, n[5] = i & 255, n[4] = a & 255, a >>= 8, n[3] = a & 255, a >>= 8, n[2] = a & 255, a >>= 8, n[1] = a & 255, e.push(n);
		} else throw Error(`${F} encountered BigInt larger than allowable range`);
	}
}
Rc.encodedSize = function(e) {
	return L.encodedSize(e.value);
}, L.encodedSize = function(e) {
	return e < I[0] ? 1 : e < I[1] ? 2 : e < I[2] ? 3 : e < I[3] ? 5 : 9;
}, Rc.compareTokens = function(e, t) {
	return e.value < t.value ? -1 : +(e.value > t.value);
};
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/1negint.js
function zc(e, t, n, r) {
	return new P(N.negint, -1 - Ac(e, t + 1, r), 2);
}
function Bc(e, t, n, r) {
	return new P(N.negint, -1 - jc(e, t + 1, r), 3);
}
function Vc(e, t, n, r) {
	return new P(N.negint, -1 - Mc(e, t + 1, r), 5);
}
var Hc = BigInt(-1), Uc = BigInt(1);
function Wc(e, t, n, r) {
	let i = Nc(e, t + 1, r);
	if (typeof i != "bigint") {
		let e = -1 - i;
		if (e >= -(2 ** 53 - 1)) return new P(N.negint, e, 9);
	}
	if (r.allowBigInt !== !0) throw Error(`${F} integers outside of the safe integer range are not supported`);
	return new P(N.negint, Hc - BigInt(i), 9);
}
function Gc(e, t) {
	let n = t.value, r = typeof n == "bigint" ? n * Hc - Uc : n * -1 - 1;
	L(e, t.type.majorEncoded, r);
}
Gc.encodedSize = function(e) {
	let t = e.value, n = typeof t == "bigint" ? t * Hc - Uc : t * -1 - 1;
	return n < I[0] ? 1 : n < I[1] ? 2 : n < I[2] ? 3 : n < I[3] ? 5 : 9;
}, Gc.compareTokens = function(e, t) {
	return e.value < t.value ? 1 : e.value > t.value ? -1 : 0;
};
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/2bytes.js
function Kc(e, t, n, r) {
	kc(e, t, n + r);
	let i = e.slice(t + n, t + n + r);
	return new P(N.bytes, i, n + r);
}
function qc(e, t, n, r) {
	return Kc(e, t, 1, n);
}
function Jc(e, t, n, r) {
	return Kc(e, t, 2, Ac(e, t + 1, r));
}
function Yc(e, t, n, r) {
	return Kc(e, t, 3, jc(e, t + 1, r));
}
function Xc(e, t, n, r) {
	return Kc(e, t, 5, Mc(e, t + 1, r));
}
function Zc(e, t, n, r) {
	let i = Nc(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${F} 64-bit integer bytes lengths not supported`);
	return Kc(e, t, 9, i);
}
function Qc(e) {
	return e.encodedBytes === void 0 && (e.encodedBytes = N.equals(e.type, N.string) ? gc(e.value) : e.value), e.encodedBytes;
}
function $c(e, t) {
	let n = Qc(t);
	L(e, t.type.majorEncoded, n.length), e.push(n);
}
$c.encodedSize = function(e) {
	let t = Qc(e);
	return L.encodedSize(t.length) + t.length;
}, $c.compareTokens = function(e, t) {
	return el(Qc(e), Qc(t));
};
function el(e, t) {
	return e.length < t.length ? -1 : e.length > t.length ? 1 : xc(e, t);
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/3string.js
var tl = new TextDecoder(), nl = 32;
function rl(e, t, n) {
	if (n - t < nl) {
		let r = "";
		for (let i = t; i < n; i++) {
			let a = e[i];
			if (a & 128) return tl.decode(e.subarray(t, n));
			r += String.fromCharCode(a);
		}
		return r;
	}
	return tl.decode(e.subarray(t, n));
}
function il(e, t, n, r, i) {
	let a = n + r;
	kc(e, t, a);
	let o = new P(N.string, rl(e, t + n, t + a), a);
	return i.retainStringBytes === !0 && (o.byteValue = e.slice(t + n, t + a)), o;
}
function al(e, t, n, r) {
	return il(e, t, 1, n, r);
}
function ol(e, t, n, r) {
	return il(e, t, 2, Ac(e, t + 1, r), r);
}
function sl(e, t, n, r) {
	return il(e, t, 3, jc(e, t + 1, r), r);
}
function cl(e, t, n, r) {
	return il(e, t, 5, Mc(e, t + 1, r), r);
}
function ll(e, t, n, r) {
	let i = Nc(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${F} 64-bit integer string lengths not supported`);
	return il(e, t, 9, i, r);
}
var ul = $c;
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/4array.js
function dl(e, t, n, r) {
	return new P(N.array, r, n);
}
function fl(e, t, n, r) {
	return dl(e, t, 1, n);
}
function pl(e, t, n, r) {
	return dl(e, t, 2, Ac(e, t + 1, r));
}
function ml(e, t, n, r) {
	return dl(e, t, 3, jc(e, t + 1, r));
}
function hl(e, t, n, r) {
	return dl(e, t, 5, Mc(e, t + 1, r));
}
function gl(e, t, n, r) {
	let i = Nc(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${F} 64-bit integer array lengths not supported`);
	return dl(e, t, 9, i);
}
function _l(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${F} indefinite length items not allowed`);
	return dl(e, t, 1, Infinity);
}
function vl(e, t) {
	L(e, N.array.majorEncoded, t.value);
}
vl.compareTokens = Rc.compareTokens, vl.encodedSize = function(e) {
	return L.encodedSize(e.value);
};
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/5map.js
function yl(e, t, n, r) {
	return new P(N.map, r, n);
}
function bl(e, t, n, r) {
	return yl(e, t, 1, n);
}
function xl(e, t, n, r) {
	return yl(e, t, 2, Ac(e, t + 1, r));
}
function Sl(e, t, n, r) {
	return yl(e, t, 3, jc(e, t + 1, r));
}
function Cl(e, t, n, r) {
	return yl(e, t, 5, Mc(e, t + 1, r));
}
function wl(e, t, n, r) {
	let i = Nc(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${F} 64-bit integer map lengths not supported`);
	return yl(e, t, 9, i);
}
function Tl(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${F} indefinite length items not allowed`);
	return yl(e, t, 1, Infinity);
}
function El(e, t) {
	L(e, N.map.majorEncoded, t.value);
}
El.compareTokens = Rc.compareTokens, El.encodedSize = function(e) {
	return L.encodedSize(e.value);
};
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/6tag.js
function Dl(e, t, n, r) {
	return new P(N.tag, n, 1);
}
function Ol(e, t, n, r) {
	return new P(N.tag, Ac(e, t + 1, r), 2);
}
function kl(e, t, n, r) {
	return new P(N.tag, jc(e, t + 1, r), 3);
}
function Al(e, t, n, r) {
	return new P(N.tag, Mc(e, t + 1, r), 5);
}
function jl(e, t, n, r) {
	return new P(N.tag, Nc(e, t + 1, r), 9);
}
function Ml(e, t) {
	L(e, N.tag.majorEncoded, t.value);
}
Ml.compareTokens = Rc.compareTokens, Ml.encodedSize = function(e) {
	return L.encodedSize(e.value);
};
function Nl(e, t, n, r) {
	if (r.allowUndefined === !1) throw Error(`${F} undefined values are not supported`);
	return r.coerceUndefinedToNull === !0 ? new P(N.null, null, 1) : new P(N.undefined, void 0, 1);
}
function Pl(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${F} indefinite length items not allowed`);
	return new P(N.break, void 0, 1);
}
function Fl(e, t, n) {
	if (n) {
		if (n.allowNaN === !1 && Number.isNaN(e)) throw Error(`${F} NaN values are not supported`);
		if (n.allowInfinity === !1 && (e === Infinity || e === -Infinity)) throw Error(`${F} Infinity values are not supported`);
	}
	return new P(N.float, e, t);
}
function Il(e, t, n, r) {
	return Fl(Ul(e, t + 1), 3, r);
}
function Ll(e, t, n, r) {
	return Fl(Gl(e, t + 1), 5, r);
}
function Rl(e, t, n, r) {
	return Fl(ql(e, t + 1), 9, r);
}
function zl(e, t, n) {
	let r = t.value;
	if (r === !1) e.push([N.float.majorEncoded | 20]);
	else if (r === !0) e.push([N.float.majorEncoded | 21]);
	else if (r === null) e.push([N.float.majorEncoded | 22]);
	else if (r === void 0) e.push([N.float.majorEncoded | 23]);
	else {
		let t, i = !1;
		n && n.float64 === !0 || (Hl(r), t = Ul(Vl, 1), r === t || Number.isNaN(r) ? (Vl[0] = 249, e.push(Vl.slice(0, 3)), i = !0) : (Wl(r), t = Gl(Vl, 1), r === t && (Vl[0] = 250, e.push(Vl.slice(0, 5)), i = !0))), i || (Kl(r), t = ql(Vl, 1), Vl[0] = 251, e.push(Vl.slice(0, 9)));
	}
}
zl.encodedSize = function(e, t) {
	let n = e.value;
	if (n === !1 || n === !0 || n == null) return 1;
	if (!t || t.float64 !== !0) {
		Hl(n);
		let e = Ul(Vl, 1);
		if (n === e || Number.isNaN(n)) return 3;
		if (Wl(n), e = Gl(Vl, 1), n === e) return 5;
	}
	return 9;
};
var Bl = /* @__PURE__ */ new ArrayBuffer(9), R = new DataView(Bl, 1), Vl = new Uint8Array(Bl, 0);
function Hl(e) {
	if (e === Infinity) R.setUint16(0, 31744, !1);
	else if (e === -Infinity) R.setUint16(0, 64512, !1);
	else if (Number.isNaN(e)) R.setUint16(0, 32256, !1);
	else {
		R.setFloat32(0, e);
		let t = R.getUint32(0), n = (t & 2139095040) >> 23, r = t & 8388607;
		if (n === 255) R.setUint16(0, 31744, !1);
		else if (n === 0) R.setUint16(0, (t & 2147483648) >> 16 | r >> 13, !1);
		else {
			let e = n - 127;
			e < -24 ? R.setUint16(0, 0) : e < -14 ? R.setUint16(0, (t & 2147483648) >> 16 | 1 << 24 + e, !1) : R.setUint16(0, (t & 2147483648) >> 16 | e + 15 << 10 | r >> 13, !1);
		}
	}
}
function Ul(e, t) {
	if (e.length - t < 2) throw Error(`${F} not enough data for float16`);
	let n = (e[t] << 8) + e[t + 1];
	if (n === 31744) return Infinity;
	if (n === 64512) return -Infinity;
	if (n === 32256) return NaN;
	let r = n >> 10 & 31, i = n & 1023, a;
	return a = r === 0 ? i * 2 ** -24 : r === 31 ? i === 0 ? Infinity : NaN : (i + 1024) * 2 ** (r - 25), n & 32768 ? -a : a;
}
function Wl(e) {
	R.setFloat32(0, e, !1);
}
function Gl(e, t) {
	if (e.length - t < 4) throw Error(`${F} not enough data for float32`);
	let n = (e.byteOffset || 0) + t;
	return new DataView(e.buffer, n, 4).getFloat32(0, !1);
}
function Kl(e) {
	R.setFloat64(0, e, !1);
}
function ql(e, t) {
	if (e.length - t < 8) throw Error(`${F} not enough data for float64`);
	let n = (e.byteOffset || 0) + t;
	return new DataView(e.buffer, n, 8).getFloat64(0, !1);
}
zl.compareTokens = Rc.compareTokens;
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/jump.js
function z(e, t, n) {
	throw Error(`${F} encountered invalid minor (${n}) for major ${e[t] >>> 5}`);
}
function Jl(e) {
	return () => {
		throw Error(`${F} ${e}`);
	};
}
var B = [];
for (let e = 0; e <= 23; e++) B[e] = z;
B[24] = Pc, B[25] = Fc, B[26] = Ic, B[27] = Lc, B[28] = z, B[29] = z, B[30] = z, B[31] = z;
for (let e = 32; e <= 55; e++) B[e] = z;
B[56] = zc, B[57] = Bc, B[58] = Vc, B[59] = Wc, B[60] = z, B[61] = z, B[62] = z, B[63] = z;
for (let e = 64; e <= 87; e++) B[e] = qc;
B[88] = Jc, B[89] = Yc, B[90] = Xc, B[91] = Zc, B[92] = z, B[93] = z, B[94] = z, B[95] = Jl("indefinite length bytes/strings are not supported");
for (let e = 96; e <= 119; e++) B[e] = al;
B[120] = ol, B[121] = sl, B[122] = cl, B[123] = ll, B[124] = z, B[125] = z, B[126] = z, B[127] = Jl("indefinite length bytes/strings are not supported");
for (let e = 128; e <= 151; e++) B[e] = fl;
B[152] = pl, B[153] = ml, B[154] = hl, B[155] = gl, B[156] = z, B[157] = z, B[158] = z, B[159] = _l;
for (let e = 160; e <= 183; e++) B[e] = bl;
B[184] = xl, B[185] = Sl, B[186] = Cl, B[187] = wl, B[188] = z, B[189] = z, B[190] = z, B[191] = Tl;
for (let e = 192; e <= 215; e++) B[e] = Dl;
B[216] = Ol, B[217] = kl, B[218] = Al, B[219] = jl, B[220] = z, B[221] = z, B[222] = z, B[223] = z;
for (let e = 224; e <= 243; e++) B[e] = Jl("simple values are not supported");
B[244] = z, B[245] = z, B[246] = z, B[247] = Nl, B[248] = Jl("simple values are not supported"), B[249] = Il, B[250] = Ll, B[251] = Rl, B[252] = z, B[253] = z, B[254] = z, B[255] = Pl;
var Yl = [];
for (let e = 0; e < 24; e++) Yl[e] = new P(N.uint, e, 1);
for (let e = -1; e >= -24; e--) Yl[31 - e] = new P(N.negint, e, 1);
Yl[64] = new P(N.bytes, /* @__PURE__ */ new Uint8Array(), 1), Yl[96] = new P(N.string, "", 1), Yl[128] = new P(N.array, 0, 1), Yl[160] = new P(N.map, 0, 1), Yl[244] = new P(N.false, !1, 1), Yl[245] = new P(N.true, !0, 1), Yl[246] = new P(N.null, null, 1);
function Xl(e) {
	switch (e.type) {
		case N.false: return _c([244]);
		case N.true: return _c([245]);
		case N.null: return _c([246]);
		case N.bytes: return e.value.length ? void 0 : _c([64]);
		case N.string: return e.value === "" ? _c([96]) : void 0;
		case N.array: return e.value === 0 ? _c([128]) : void 0;
		case N.map: return e.value === 0 ? _c([160]) : void 0;
		case N.uint: return e.value < 24 ? _c([Number(e.value)]) : void 0;
		case N.negint: if (e.value >= -24) return _c([31 - Number(e.value)]);
	}
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/encode.js
var Zl = Object.freeze({
	mapSorter: ou,
	quickEncodeToken: Xl
});
function Ql() {
	let e = [];
	return e[N.uint.major] = Rc, e[N.negint.major] = Gc, e[N.bytes.major] = $c, e[N.string.major] = ul, e[N.array.major] = vl, e[N.map.major] = El, e[N.tag.major] = Ml, e[N.float.major] = zl, e;
}
var $l = Ql(), eu = new Ec(), tu = class e {
	constructor(e, t) {
		this.obj = e, this.parent = t;
	}
	includes(e) {
		let t = this;
		do
			if (t.obj === e) return !0;
		while (t = t.parent);
		return !1;
	}
	static createCheck(t, n) {
		if (t && t.includes(n)) throw Error(`${Oc} object contains circular references`);
		return new e(n, t);
	}
}, nu = {
	null: new P(N.null, null),
	undefined: new P(N.undefined, void 0),
	true: new P(N.true, !0),
	false: new P(N.false, !1),
	emptyArray: new P(N.array, 0),
	emptyMap: new P(N.map, 0)
}, ru = {
	number(e, t, n, r) {
		return !Number.isInteger(e) || !Number.isSafeInteger(e) ? new P(N.float, e) : e >= 0 ? new P(N.uint, e) : new P(N.negint, e);
	},
	bigint(e, t, n, r) {
		return e >= BigInt(0) ? new P(N.uint, e) : new P(N.negint, e);
	},
	Uint8Array(e, t, n, r) {
		return new P(N.bytes, e);
	},
	string(e, t, n, r) {
		return new P(N.string, e);
	},
	boolean(e, t, n, r) {
		return e ? nu.true : nu.false;
	},
	null(e, t, n, r) {
		return nu.null;
	},
	undefined(e, t, n, r) {
		return nu.undefined;
	},
	ArrayBuffer(e, t, n, r) {
		return new P(N.bytes, new Uint8Array(e));
	},
	DataView(e, t, n, r) {
		return new P(N.bytes, new Uint8Array(e.buffer, e.byteOffset, e.byteLength));
	},
	Array(e, t, n, r) {
		if (!e.length) return n.addBreakTokens === !0 ? [nu.emptyArray, new P(N.break)] : nu.emptyArray;
		r = tu.createCheck(r, e);
		let i = [], a = 0;
		for (let t of e) i[a++] = iu(t, n, r);
		return n.addBreakTokens ? [
			new P(N.array, e.length),
			i,
			new P(N.break)
		] : [new P(N.array, e.length), i];
	},
	Object(e, t, n, r) {
		let i = t !== "Object", a = i ? e.keys() : Object.keys(e), o = i ? e.size : a.length, s;
		if (o) {
			s = Array(o), r = tu.createCheck(r, e);
			let t = !i && n.ignoreUndefinedProperties, c = 0;
			for (let o of a) {
				let a = i ? e.get(o) : e[o];
				t && a === void 0 || (s[c++] = [iu(o, n, r), iu(a, n, r)]);
			}
			c < o && (s.length = c);
		}
		return s?.length ? (au(s, n), n.addBreakTokens ? [
			new P(N.map, s.length),
			s,
			new P(N.break)
		] : [new P(N.map, s.length), s]) : n.addBreakTokens === !0 ? [nu.emptyMap, new P(N.break)] : nu.emptyMap;
	},
	Tagged(e, t, n, r) {
		return [new P(N.tag, e.tag), iu(e.value, n, r)];
	}
};
ru.Map = ru.Object, ru.Buffer = ru.Uint8Array;
for (let e of "Uint8Clamped Uint16 Uint32 Int8 Int16 Int32 BigUint64 BigInt64 Float32 Float64".split(" ")) ru[`${e}Array`] = ru.DataView;
function iu(e, t = {}, n) {
	let r = cc(e), i = t && t.typeEncoders && t.typeEncoders[r] || ru[r];
	if (typeof i == "function") {
		let a = i(e, r, t, n);
		if (a != null) return a;
	}
	let a = ru[r];
	if (!a) throw Error(`${Oc} unsupported type: ${r}`);
	return a(e, r, t, n);
}
function au(e, t) {
	t.mapSorter && e.sort(t.mapSorter);
}
function ou(e, t) {
	if (e[0] instanceof P && t[0] instanceof P) {
		let n = e[0], r = t[0];
		return n._keyBytes ||= su(n.value), r._keyBytes ||= su(r.value), xc(n._keyBytes, r._keyBytes);
	}
	throw Error("rfc8949MapSorter: complex key types are not supported yet");
}
function su(e) {
	return lu(e, $l, Zl);
}
function cu(e, t, n, r) {
	if (Array.isArray(t)) for (let i of t) cu(e, i, n, r);
	else n[t.type.major](e, t, r);
}
N.uint.majorEncoded, N.negint.majorEncoded, N.bytes.majorEncoded, N.string.majorEncoded, N.array.majorEncoded, N.float.majorEncoded | 20, N.float.majorEncoded | 21, N.float.majorEncoded | 22, N.float.majorEncoded | 23;
function lu(e, t, n, r) {
	let i = r instanceof Uint8Array, a = i ? new Dc(r) : eu, o = iu(e, n);
	if (!Array.isArray(o) && n.quickEncodeToken) {
		let e = n.quickEncodeToken(o);
		if (e) return i ? (a.push(e), a.toBytes()) : e;
		let r = t[o.type.major];
		if (r.encodedSize) {
			let e = r.encodedSize(o, n);
			if (i || (a = new Ec(e)), r(a, o, n), a.chunks.length !== 1) throw Error(`Unexpected error: pre-calculated length for ${o} was wrong`);
			return i ? a.toBytes() : pc(a.chunks[0]);
		}
	}
	return a.reset(), cu(a, o, t, n), a.toBytes(!0);
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/decode.js
var uu = {
	strict: !1,
	allowIndefinite: !0,
	allowUndefined: !0,
	allowBigInt: !0
}, du = class {
	constructor(e, t = {}) {
		this._pos = 0, this.data = e, this.options = t;
	}
	pos() {
		return this._pos;
	}
	done() {
		return this._pos >= this.data.length;
	}
	next() {
		let e = this.data[this._pos], t = Yl[e];
		if (t === void 0) {
			let n = B[e];
			if (!n) throw Error(`${F} no decoder for major type ${e >>> 5} (byte 0x${e.toString(16).padStart(2, "0")})`);
			let r = e & 31;
			t = n(this.data, this._pos, r, this.options);
		}
		return this._pos += t.encodedLength, t;
	}
}, fu = Symbol.for("DONE"), pu = Symbol.for("BREAK");
function mu(e, t, n) {
	let r = [];
	for (let i = 0; i < e.value; i++) {
		let a = vu(t, n);
		if (a === pu) {
			if (e.value === Infinity) break;
			throw Error(`${F} got unexpected break to lengthed array`);
		}
		if (a === fu) throw Error(`${F} found array but not enough entries (got ${i}, expected ${e.value})`);
		r[i] = a;
	}
	return r;
}
function hu(e, t, n) {
	let r = n.useMaps === !0, i = n.rejectDuplicateMapKeys === !0, a = r ? void 0 : {}, o = r ? /* @__PURE__ */ new Map() : void 0;
	for (let s = 0; s < e.value; s++) {
		let c = vu(t, n);
		if (c === pu) {
			if (e.value === Infinity) break;
			throw Error(`${F} got unexpected break to lengthed map`);
		}
		if (c === fu) throw Error(`${F} found map but not enough entries (got ${s} [no key], expected ${e.value})`);
		if (!r && typeof c != "string") throw Error(`${F} non-string keys not supported (got ${typeof c})`);
		if (i && (r && o.has(c) || !r && Object.hasOwn(a, c))) throw Error(`${F} found repeat map key "${c}"`);
		let l = vu(t, n);
		if (l === fu) throw Error(`${F} found map but not enough entries (got ${s} [no value], expected ${e.value})`);
		r ? o.set(c, l) : a[c] = l;
	}
	return r ? o : a;
}
function* gu(e, t, n) {
	for (let r = 0; r < e.value; r++) {
		let i = vu(t, n);
		if (i === pu) {
			if (e.value === Infinity) break;
			throw Error(`${F} got unexpected break to lengthed map`);
		}
		if (i === fu) throw Error(`${F} found map but not enough entries (got ${r} [no key], expected ${e.value})`);
		let a = vu(t, n);
		if (a === fu) throw Error(`${F} found map but not enough entries (got ${r} [no value], expected ${e.value})`);
		yield [i, a];
	}
}
function _u(e, t) {
	let n = !1, r = function() {
		if (n) throw Error(`${F} tag decode() may only be called once`);
		n = !0;
		let r = vu(e, t);
		if (r === fu) throw Error(`${F} tag content missing`);
		if (r === pu) throw Error(`${F} got unexpected break in tag content`);
		return r;
	};
	return r.entries = function() {
		if (n) throw Error(`${F} tag decode() may only be called once`);
		n = !0;
		let r = e.next();
		if (!N.equals(r.type, N.map)) throw Error(`${F} entries() requires map content, got ${r.type.name}`);
		let i = [];
		for (let n of gu(r, e, t)) i.push(n);
		return i;
	}, Object.defineProperty(r, "_called", {
		get() {
			return n;
		},
		enumerable: !1
	}), r;
}
function vu(e, t) {
	if (e.done()) return fu;
	let n = e.next();
	if (N.equals(n.type, N.break)) return pu;
	if (n.type.terminal) return n.value;
	if (N.equals(n.type, N.array)) return mu(n, e, t);
	if (N.equals(n.type, N.map)) return hu(n, e, t);
	if (N.equals(n.type, N.tag)) {
		if (t.tags && typeof t.tags[n.value] == "function") {
			let r = _u(e, t), i = t.tags[n.value](r);
			if (!r._called) throw Error(`${F} tag decoder must call decode() or entries()`);
			return i;
		}
		throw Error(`${F} tag not supported (${n.value})`);
	}
	throw Error("unsupported");
}
function yu(e, t) {
	if (!(e instanceof Uint8Array)) throw Error(`${F} data to decode must be a Uint8Array`);
	t = Object.assign({}, uu, t);
	let n = pc(e), r = t.tokenizer || new du(n, t), i = vu(r, t);
	if (i === fu) throw Error(`${F} did not find any content to decode`);
	if (i === pu) throw Error(`${F} got unexpected break`);
	return [i, e.subarray(r.pos())];
}
function bu(e, t) {
	let [n, r] = yu(e, t);
	if (r.length > 0) throw Error(`${F} too many terminals, data makes no sense`);
	return n;
}
Object.defineProperty(class e {
	constructor(e, t) {
		if (typeof e != "number" || !Number.isInteger(e) || e < 0) throw TypeError("Tagged: tag must be a non-negative integer");
		this.tag = e, this.value = t;
	}
	static decoder(t) {
		return (n) => new e(t, n());
	}
	static preserve(...t) {
		let n = {};
		for (let r of t) n[r] = e.decoder(r);
		return n;
	}
}.prototype, Symbol.toStringTag, { value: "Tagged" });
// node_modules/.pnpm/@ipld+dag-cbor@9.2.7/node_modules/@ipld/dag-cbor/src/index.js
var xu = 42;
function Su(e) {
	return e instanceof ArrayBuffer ? new Uint8Array(e, 0, e.byteLength) : e;
}
function Cu(e) {
	if (e.asCID !== e && e["/"] !== e.bytes) return null;
	let t = T.asCID(e);
	/* c8 ignore next 4 */
	if (!t) return null;
	let n = new Uint8Array(t.bytes.byteLength + 1);
	return n.set(t.bytes, 1), [new P(N.tag, xu), new P(N.bytes, n)];
}
function wu() {
	throw Error("`undefined` is not supported by the IPLD Data Model and cannot be encoded");
}
function Tu(e) {
	if (Number.isNaN(e)) throw Error("`NaN` is not supported by the IPLD Data Model and cannot be encoded");
	if (e === Infinity || e === -Infinity) throw Error("`Infinity` and `-Infinity` is not supported by the IPLD Data Model and cannot be encoded");
	return null;
}
function Eu(e) {
	for (let t of e.keys()) if (typeof t != "string" || t.length === 0) throw Error("Non-string Map keys are not supported by the IPLD Data Model and cannot be encoded");
	return null;
}
var Du = {
	float64: !0,
	typeEncoders: {
		Map: Eu,
		Object: Cu,
		undefined: wu,
		number: Tu
	}
};
({ ...Du }), { ...Du.typeEncoders };
function Ou(e) {
	let t = e();
	if (t[0] !== 0) throw Error("Invalid CID for CBOR tag 42; expected leading 0x00");
	return T.decode(t.subarray(1));
}
var ku = {
	allowIndefinite: !1,
	coerceUndefinedToNull: !0,
	allowNaN: !1,
	allowInfinity: !1,
	allowBigInt: !0,
	strict: !0,
	useMaps: !1,
	rejectDuplicateMapKeys: !0,
	tags: { [xu]: Ou }
};
({ ...ku }), { ...ku.tags };
var Au = (e) => bu(Su(e), ku);
N.uint.major, N.negint.major, N.bytes.major, N.string.major, N.array.major, N.map.major, N.tag.major, N.float.major;
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/json/decode.js
var ju = class {
	constructor(e, t = {}) {
		this._pos = 0, this.data = e, this.options = t, this.modeStack = ["value"], this.lastToken = "";
	}
	pos() {
		return this._pos;
	}
	done() {
		return this._pos >= this.data.length;
	}
	ch() {
		return this.data[this._pos];
	}
	currentMode() {
		return this.modeStack[this.modeStack.length - 1];
	}
	skipWhitespace() {
		let e = this.ch();
		for (; e === 32 || e === 9 || e === 13 || e === 10;) e = this.data[++this._pos];
	}
	expect(e) {
		if (this.data.length - this._pos < e.length) throw Error(`${F} unexpected end of input at position ${this._pos}`);
		for (let t = 0; t < e.length; t++) if (this.data[this._pos++] !== e[t]) throw Error(`${F} unexpected token at position ${this._pos}, expected to find '${String.fromCharCode(...e)}'`);
	}
	parseNumber() {
		let e = this._pos, t = !1, n = !1, r = (e) => {
			for (; !this.done();) {
				let t = this.ch();
				if (e.includes(t)) this._pos++;
				else break;
			}
		};
		if (this.ch() === 45 && (t = !0, this._pos++), this.ch() === 48) {
			if (this._pos++, this.ch() === 46) this._pos++, n = !0;
			else return new P(N.uint, 0, this._pos - e);
		}
		if (r([
			48,
			49,
			50,
			51,
			52,
			53,
			54,
			55,
			56,
			57
		]), t && this._pos === e + 1) throw Error(`${F} unexpected token at position ${this._pos}`);
		if (!this.done() && this.ch() === 46) {
			if (n) throw Error(`${F} unexpected token at position ${this._pos}`);
			n = !0, this._pos++, r([
				48,
				49,
				50,
				51,
				52,
				53,
				54,
				55,
				56,
				57
			]);
		}
		this.done() || this.ch() !== 101 && this.ch() !== 69 || (n = !0, this._pos++, this.done() || this.ch() !== 43 && this.ch() !== 45 || this._pos++, r([
			48,
			49,
			50,
			51,
			52,
			53,
			54,
			55,
			56,
			57
		]));
		let i = String.fromCharCode.apply(null, this.data.subarray(e, this._pos)), a = parseFloat(i);
		return n ? new P(N.float, a, this._pos - e) : this.options.allowBigInt !== !0 || Number.isSafeInteger(a) ? new P(a >= 0 ? N.uint : N.negint, a, this._pos - e) : new P(a >= 0 ? N.uint : N.negint, BigInt(i), this._pos - e);
	}
	parseString() {
		if (this.ch() !== 34) throw Error(`${F} unexpected character at position ${this._pos}; this shouldn't happen`);
		this._pos++;
		for (let e = this._pos, t = 0; e < this.data.length && t < 65536; e++, t++) {
			let n = this.data[e];
			if (n === 92 || n < 32 || n >= 128) break;
			if (n === 34) {
				let n = String.fromCharCode.apply(null, this.data.subarray(this._pos, e));
				return this._pos = e + 1, new P(N.string, n, t);
			}
		}
		let e = this._pos, t = [], n = () => {
			if (this._pos + 4 >= this.data.length) throw Error(`${F} unexpected end of unicode escape sequence at position ${this._pos}`);
			let e = 0;
			for (let t = 0; t < 4; t++) {
				let t = this.ch();
				if (t >= 48 && t <= 57) t -= 48;
				else if (t >= 97 && t <= 102) t = t - 97 + 10;
				else if (t >= 65 && t <= 70) t = t - 65 + 10;
				else throw Error(`${F} unexpected unicode escape character at position ${this._pos}`);
				e = e * 16 + t, this._pos++;
			}
			return e;
		}, r = () => {
			let e = this.ch(), n = null, r = e > 239 ? 4 : e > 223 ? 3 : e > 191 ? 2 : 1;
			if (this._pos + r > this.data.length) throw Error(`${F} unexpected unicode sequence at position ${this._pos}`);
			let i, a, o, s;
			switch (r) {
				case 1:
					e < 128 && (n = e);
					break;
				case 2:
					i = this.data[this._pos + 1], (i & 192) == 128 && (s = (e & 31) << 6 | i & 63, s > 127 && (n = s));
					break;
				case 3:
					i = this.data[this._pos + 1], a = this.data[this._pos + 2], (i & 192) == 128 && (a & 192) == 128 && (s = (e & 15) << 12 | (i & 63) << 6 | a & 63, s > 2047 && (s < 55296 || s > 57343) && (n = s));
					break;
				case 4: i = this.data[this._pos + 1], a = this.data[this._pos + 2], o = this.data[this._pos + 3], (i & 192) == 128 && (a & 192) == 128 && (o & 192) == 128 && (s = (e & 15) << 18 | (i & 63) << 12 | (a & 63) << 6 | o & 63, s > 65535 && s < 1114112 && (n = s));
			}
			n === null ? (n = 65533, r = 1) : n > 65535 && (n -= 65536, t.push(n >>> 10 & 1023 | 55296), n = 56320 | n & 1023), t.push(n), this._pos += r;
		};
		for (; !this.done();) {
			let i = this.ch(), a;
			switch (i) {
				case 92:
					if (this._pos++, this.done()) throw Error(`${F} unexpected string termination at position ${this._pos}`);
					switch (a = this.ch(), this._pos++, a) {
						case 34:
						case 39:
						case 92:
						case 47:
							t.push(a);
							break;
						case 98:
							t.push(8);
							break;
						case 116:
							t.push(9);
							break;
						case 110:
							t.push(10);
							break;
						case 102:
							t.push(12);
							break;
						case 114:
							t.push(13);
							break;
						case 117:
							t.push(n());
							break;
						default: throw Error(`${F} unexpected string escape character at position ${this._pos}`);
					}
					break;
				case 34: return this._pos++, new P(N.string, wc(t), this._pos - e);
				default:
					if (i < 32) throw Error(`${F} invalid control character at position ${this._pos}`);
					i < 128 ? (t.push(i), this._pos++) : r();
			}
		}
		throw Error(`${F} unexpected end of string at position ${this._pos}`);
	}
	parseValue() {
		switch (this.ch()) {
			case 123: return this.modeStack.push("obj-start"), this._pos++, new P(N.map, Infinity, 1);
			case 91: return this.modeStack.push("array-start"), this._pos++, new P(N.array, Infinity, 1);
			case 34: return this.parseString();
			case 110: return this.expect([
				110,
				117,
				108,
				108
			]), new P(N.null, null, 4);
			case 102: return this.expect([
				102,
				97,
				108,
				115,
				101
			]), new P(N.false, !1, 5);
			case 116: return this.expect([
				116,
				114,
				117,
				101
			]), new P(N.true, !0, 4);
			case 45:
			case 48:
			case 49:
			case 50:
			case 51:
			case 52:
			case 53:
			case 54:
			case 55:
			case 56:
			case 57: return this.parseNumber();
			default: throw Error(`${F} unexpected character at position ${this._pos}`);
		}
	}
	next() {
		switch (this.skipWhitespace(), this.currentMode()) {
			case "value": return this.modeStack.pop(), this.parseValue();
			case "array-value":
				if (this.modeStack.pop(), this.ch() === 93) return this._pos++, this.skipWhitespace(), new P(N.break, void 0, 1);
				if (this.ch() !== 44) throw Error(`${F} unexpected character at position ${this._pos}, was expecting array delimiter but found '${String.fromCharCode(this.ch())}'`);
				return this._pos++, this.modeStack.push("array-value"), this.skipWhitespace(), this.parseValue();
			case "array-start": return this.modeStack.pop(), this.ch() === 93 ? (this._pos++, this.skipWhitespace(), new P(N.break, void 0, 1)) : (this.modeStack.push("array-value"), this.skipWhitespace(), this.parseValue());
			case "obj-key":
				if (this.ch() === 125) return this.modeStack.pop(), this._pos++, this.skipWhitespace(), new P(N.break, void 0, 1);
				if (this.ch() !== 44) throw Error(`${F} unexpected character at position ${this._pos}, was expecting object delimiter but found '${String.fromCharCode(this.ch())}'`);
				this._pos++, this.skipWhitespace();
			case "obj-start": {
				if (this.modeStack.pop(), this.ch() === 125) return this._pos++, this.skipWhitespace(), new P(N.break, void 0, 1);
				let e = this.parseString();
				if (this.skipWhitespace(), this.ch() !== 58) throw Error(`${F} unexpected character at position ${this._pos}, was expecting key/value delimiter ':' but found '${String.fromCharCode(this.ch())}'`);
				return this._pos++, this.modeStack.push("obj-value"), e;
			}
			case "obj-value": return this.modeStack.pop(), this.modeStack.push("obj-key"), this.skipWhitespace(), this.parseValue();
			default: throw Error(`${F} unexpected parse state at position ${this._pos}; this shouldn't happen`);
		}
	}
};
function Mu(e, t) {
	return t = Object.assign({ tokenizer: new ju(e, t) }, t), bu(e, t);
}
// node_modules/.pnpm/@ipld+dag-json@10.2.9/node_modules/@ipld/dag-json/src/index.js
function Nu(e) {
	return e instanceof ArrayBuffer ? new Uint8Array(e, 0, e.byteLength) : e;
}
var Pu = class extends ju {
	constructor(e, t) {
		super(e, t), this.tokenBuffer = [];
	}
	done() {
		return this.tokenBuffer.length === 0 && super.done();
	}
	_next() {
		return this.tokenBuffer.length > 0 ? this.tokenBuffer.pop() : super.next();
	}
	next() {
		let e = this._next();
		if (N.equals(e.type, N.map)) {
			let e = this._next();
			if (N.equals(e.type, N.string) && e.value === "/") {
				let e = this._next();
				if (N.equals(e.type, N.string)) {
					let t = this._next();
					if (!N.equals(t.type, N.break)) throw Error("Invalid encoded CID form");
					return this.tokenBuffer.push(e), new P(N.tag, 42, 0);
				}
				if (N.equals(e.type, N.map)) {
					let e = this._next();
					if (N.equals(e.type, N.string) && e.value === "bytes") {
						let e = this._next();
						if (N.equals(e.type, N.string)) {
							for (let e = 0; e < 2; e++) {
								let e = this._next();
								if (!N.equals(e.type, N.break)) throw Error("Invalid encoded Bytes form");
							}
							let t = Ar.decode(`m${e.value}`);
							return new P(N.bytes, t, e.value.length);
						}
						this.tokenBuffer.push(e);
					}
					this.tokenBuffer.push(e);
				}
				this.tokenBuffer.push(e);
			}
			this.tokenBuffer.push(e);
		}
		return e;
	}
}, Fu = {
	allowIndefinite: !1,
	allowUndefined: !1,
	allowNaN: !1,
	allowInfinity: !1,
	allowBigInt: !0,
	strict: !0,
	useMaps: !1,
	rejectDuplicateMapKeys: !0,
	tags: { 42: (e) => T.parse(e()) }
}, Iu = (e) => {
	let t = Nu(e);
	return Mu(t, Object.assign(Fu, { tokenizer: new Pu(t, Fu) }));
};
new TextDecoder(), new TextEncoder();
// node_modules/.pnpm/it-to-buffer@4.0.12/node_modules/it-to-buffer/dist/src/index.js
function Lu(e) {
	return e[Symbol.asyncIterator] != null;
}
function V(e) {
	if (Lu(e)) return (async () => {
		let t = /* @__PURE__ */ new Uint8Array();
		for await (let n of e) t = te([t, n], t.length + n.length);
		return t;
	})();
	let t = [], n = 0;
	for (let r of e) t.push(r), n += r.byteLength;
	return te(t, n);
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/utils/is-cid.js
function Ru(e) {
	return e != null && T.asCID(e) === e;
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/utils/resolve-object-path.js
function zu(e, t) {
	let n, r = 0, i = "";
	for (; r < t.length;) {
		let a = t[r];
		if (r++, !Object.hasOwnProperty.call(e, a)) throw new tc(`Object did not have key "${a}"`);
		if (i += `/${a}`, n = e[a], e = n, Ru(n)) break;
	}
	return {
		value: n,
		rest: t.slice(r),
		path: i.substring(1)
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/dag-cbor.js
async function* Bu(e, t, n, r) {
	let i = zu(Au(await V(n.get(e, r))), t);
	yield {
		cid: Ru(i.value) ? i.value : e,
		name: i.path,
		rest: i.rest
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/dag-json.js
async function* Vu(e, t, n, r) {
	let i = zu(Iu(await V(n.get(e, r))), t);
	yield {
		cid: Ru(i.value) ? i.value : e,
		name: i.path,
		rest: i.rest
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/utils/find-cid-in-shard.js
var Hu = async function(e) {
	return (await _o.encode(e)).slice(0, 8).reverse();
}, Uu = async (e, t, n) => {
	let r = (t.tableSize() - 1).toString(16).length;
	await Promise.all(e.map(async (e) => {
		if (e.Name == null) throw Error("Unexpected Link without a Name");
		if (e.Name.length === r) {
			let r = parseInt(e.Name, 16);
			t._putObjectAt(r, new ls({
				hash: n._options.hash,
				bits: n._options.bits
			}, t, r));
		} else await n.put(e.Name.substring(2), !0);
	}));
}, Wu = (e, t) => e.toString(16).toUpperCase().padStart(t, "0").substring(0, t), Gu = (e) => {
	let t = e.bucket, n = [];
	for (; t._parent != null;) n.push(t), t = t._parent;
	return n.push(t), n.reverse();
};
async function* Ku(e, t, n, r, i, a) {
	if (i == null) {
		if (e.Data == null) throw new M("No data in PBNode");
		let t;
		try {
			t = E.unmarshal(e.Data);
		} catch (e) {
			throw new M(e.message);
		}
		if (t.type !== "hamt-sharded-directory") throw new M("Not a HAMT");
		if (t.fanout == null) throw new M("Missing fanout");
		let n = ws({
			hashFn: Hu,
			bits: Math.log2(Number(t.fanout))
		});
		i = {
			rootBucket: n,
			hamtDepth: 1,
			lastBucket: n
		};
	}
	let o = (i.lastBucket.tableSize() - 1).toString(16).length;
	await Uu(e.Links, i.lastBucket, i.rootBucket);
	let s = await i.rootBucket._findNewBucketAndPos(t), c = Wu(s.pos, o), l = Gu(s);
	l.length > i.hamtDepth && (i.lastBucket = l[i.hamtDepth], c = Wu(i.lastBucket._posAtParent, o));
	let u = e.Links.find((e) => {
		if (e.Name == null) return !1;
		let n = e.Name.substring(0, o), r = e.Name.substring(o);
		return !(n !== c || r !== "" && r !== t);
	});
	u != null && (u.Name != null && u.Name.substring(o) === t ? yield {
		cid: u.Hash,
		name: u.Name.substring(o),
		rest: n
	} : (i.hamtDepth++, e = b(await V(r.get(u.Hash, a))), a?.yieldSubShards === !0 && (yield {
		cid: u.Hash,
		name: u.Name ?? "",
		rest: [t, ...n]
	}), yield* Ku(e, t, n, r, i, a)));
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/dag-pb.js
async function* qu(e, t, n, r) {
	let i = await V(n.get(e, r)), a;
	try {
		a = b(i);
	} catch (e) {
		throw new M(e.message);
	}
	if (a.Data == null) throw new M("no data in PBNode");
	let o;
	try {
		o = E.unmarshal(a.Data);
	} catch (e) {
		throw new M(e.message);
	}
	if (o.type === "directory" || o.type === "hamt-sharded-directory" && r?.translateHAMTPath === !1) {
		let n = a.Links.find((e) => e.Name === t[0]);
		if (n == null) throw new nc(`No link "${t[0]}" found under ${e}`);
		yield {
			cid: n.Hash,
			name: t[0],
			rest: t.slice(1)
		};
	} else if (o.type === "hamt-sharded-directory") {
		let i = !1;
		for await (let e of Ku(a, t[0], t.slice(1), n, void 0, r)) e.name === t[0] && (i = !0), yield e;
		if (!i) throw new nc(`No link "${t[0]}" found under ${e}`);
	}
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/identity.js
async function* Ju(e, t, n, r) {
	if (t.length !== 0) throw new tc(`Cannot load path /${t.join("/")} from identity block`);
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/json.js
async function* Yu(e, t, n, r) {
	let i = zu(zr(await V(n.get(e, r))), t);
	yield {
		cid: e,
		name: i.path,
		rest: i.rest
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/raw.js
async function* Xu(e, t, n, r) {
	if (t.length !== 0) throw new nc(`Cannot load path /${t.join("/")} from raw block`);
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/index.js
var Zu = {
	112: qu,
	85: Xu,
	113: Bu,
	81: Bu,
	297: Vu,
	[bi.code]: Ju,
	512: Yu
};
async function* Qu(e, t, n = {}) {
	for (e = e.toString(), e.startsWith("/ipfs/") && (e = e.substring(6)); e.endsWith("/");) e = e.substring(0, e.length - 1);
	let [r, ...i] = e.split(/(?<!\\)\//g).filter(Boolean), a = T.parse(r), o = [a], s = `${a}`;
	for (yield {
		cid: a,
		name: s,
		path: s,
		roots: o,
		remainder: i
	}; i.length > 0;) {
		let e = Zu[a.code];
		if (e == null) throw new rc(`No resolver for code ${a.code}`);
		let r = !1;
		for await (let c of e(a, i, t, n)) {
			if (a = c.cid, r = !o[o.length - 1].equals(a), i = c.rest, !r) break;
			o = [...o, c.cid], s = `${s}/${c.name}`, yield {
				cid: c.cid,
				name: c.name,
				path: s,
				roots: o,
				remainder: c.rest
			};
		}
		if (!r) break;
	}
	if (n?.signal?.throwIfAborted(), i.length !== 0) throw new nc(`Could not resolve path /${i.join("/")} under ${e}`);
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/dag-cbor.js
async function $u(e, t, n, r, i) {
	let a = await V(r.get(e, i));
	return {
		type: "object",
		cid: e,
		name: t,
		path: n,
		object: Au(a),
		node: a
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/dag-json.js
async function ed(e, t, n, r, i) {
	let a = await V(r.get(e, i));
	return {
		type: "object",
		cid: e,
		name: t,
		path: n,
		object: Iu(a),
		node: a
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/utils/extract-data-from-block.js
function td(e, t, n, r) {
	let i = BigInt(e.length), a = BigInt(t + i);
	return n >= a || r < t ? /* @__PURE__ */ new Uint8Array() : (r >= t && r < a && (e = e.subarray(0, Number(r - t))), n >= t && n < a && (e = e.subarray(Number(n - t))), e);
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/utils/validate-offset-and-length.js
var nd = (e, t = 0, n = e) => {
	let r = BigInt(e), i = BigInt(t ?? 0), a = BigInt(n);
	if (a !== r && (a = i + a), a > r && (a = r), i < 0n) throw new oc("Offset must be greater than or equal to 0");
	if (i > r) throw new oc("Offset must be less than the file size");
	if (a < 0n) throw new oc("Length must be greater than or equal to 0");
	if (a > r) throw new oc("Length must be less than the file size");
	return {
		start: i,
		end: a
	};
};
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/utils/raw-content.js
function rd(e, t) {
	async function* n(n = {}) {
		let { start: r, end: i } = nd(e.length, n.offset, n.length), a = td(e, 0n, r, i);
		n.onProgress?.(new D(t, {
			bytesRead: BigInt(a.byteLength),
			totalBytes: i - r,
			fileSize: BigInt(e.byteLength)
		})), yield a;
	}
	return n;
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/identity.js
async function id(e, t, n, r, i) {
	let a = fi(e.multihash.bytes);
	return {
		type: "identity",
		cid: e,
		name: t,
		path: n,
		content: rd(a.digest, "unixfs:exporter:progress:identity"),
		size: BigInt(a.bytes.length),
		node: a.bytes
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/json.js
async function ad(e, t, n, r, i) {
	let a = await V(r.get(e, i));
	return {
		type: "object",
		cid: e,
		name: t,
		path: n,
		object: zr(a),
		node: a
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/raw.js
async function od(e, t, n, r, i) {
	let a = await V(r.get(e, i));
	return {
		type: "raw",
		cid: e,
		name: t,
		path: n,
		content: rd(a, "unixfs:exporter:progress:raw"),
		size: BigInt(a.length),
		node: a
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/unixfs-v1/content/directory.js
function sd(e, t, n, r) {
	async function* i(n = {}) {
		let i = n.offset ?? 0, a = n.length ?? t.Links.length, o = t.Links.slice(i, a);
		n.onProgress?.(new D("unixfs:exporter:walk:directory", { cid: e })), yield* o.map((e) => ({
			cid: e.Hash,
			name: e.Name ?? "",
			path: `${r}/${e.Name ?? ""}`
		}));
	}
	return i;
}
// node_modules/.pnpm/it-peekable@3.0.10/node_modules/it-peekable/dist/src/index.js
function cd(e) {
	let [t, n] = e[Symbol.asyncIterator] == null ? [e[Symbol.iterator](), Symbol.iterator] : [e[Symbol.asyncIterator](), Symbol.asyncIterator], r = [];
	return {
		peek: () => t.next(),
		push: (e) => {
			r.push(e);
		},
		next: () => r.length > 0 ? {
			done: !1,
			value: r.shift()
		} : t.next(),
		[n]() {
			return this;
		}
	};
}
// node_modules/.pnpm/it-map@3.1.6/node_modules/it-map/dist/src/index.js
function ld(e) {
	return e[Symbol.asyncIterator] != null;
}
function ud(e, t) {
	let n = 0;
	if (ld(e)) return (async function* () {
		for await (let r of e) yield t(r, n++);
	})();
	let r = cd(e), { value: i, done: a } = r.next();
	if (a === !0) return function* () {}();
	let o = t(i, n++);
	if (typeof o.then == "function") return (async function* () {
		yield await o;
		for (let e of r) yield t(e, n++);
	})();
	let s = t;
	return (function* () {
		yield o;
		for (let e of r) yield s(e, n++);
	})();
}
// node_modules/.pnpm/p-defer@4.0.1/node_modules/p-defer/index.js
function dd() {
	let e = {};
	return e.promise = new Promise((t, n) => {
		e.resolve = t, e.reject = n;
	}), e;
}
// node_modules/.pnpm/it-parallel@3.0.16/node_modules/it-parallel/dist/src/index.js
var fd = globalThis.CustomEvent ?? Event;
async function* pd(e, t = {}) {
	let n = t.concurrency ?? Infinity;
	n < 1 && (n = Infinity);
	let r = t.ordered ?? !1, i = new EventTarget(), a = [], o = dd(), s = dd(), c = !1, l, u = !1, d = !1;
	i.addEventListener("task-complete", () => {
		s.resolve();
	}), Promise.resolve().then(async () => {
		try {
			for await (let t of e) {
				if (a.length === n && (o = dd(), await o.promise), u || d) break;
				let e = { done: !1 };
				a.push(e), t().then((t) => {
					e.done = !0, e.ok = !0, e.value = t, i.dispatchEvent(new fd("task-complete"));
				}, (t) => {
					e.done = !0, e.err = t, i.dispatchEvent(new fd("task-complete"));
				});
			}
			c = !0, i.dispatchEvent(new fd("task-complete"));
		} catch (e) {
			l = e, i.dispatchEvent(new fd("task-complete"));
		}
	});
	function f() {
		return r ? a[0]?.done : !!a.find((e) => e.done);
	}
	function* p() {
		for (; a.length > 0 && a[0].done;) {
			let e = a[0];
			if (a.shift(), e.ok) yield e.value;
			else throw u = !0, o.resolve(), e.err;
			o.resolve();
		}
	}
	function* m() {
		for (; f();) for (let e = 0; e < a.length; e++) if (a[e].done) {
			let t = a[e];
			if (a.splice(e, 1), e--, t.ok) yield t.value;
			else throw u = !0, o.resolve(), t.err;
			o.resolve();
		}
	}
	try {
		for (;;) {
			if (f() || (s = dd(), await s.promise), l != null || (r ? yield* p() : yield* m(), l != null)) throw l;
			if (c && a.length === 0) break;
		}
	} finally {
		d = !0, o.resolve();
	}
}
// node_modules/.pnpm/it-pushable@3.2.4/node_modules/it-pushable/dist/src/fifo.js
var md = class {
	buffer;
	mask;
	top;
	btm;
	next;
	constructor(e) {
		if (!(e > 0) || e - 1 & e) throw Error("Max size for a FixedFIFO should be a power of two");
		this.buffer = Array(e), this.mask = e - 1, this.top = 0, this.btm = 0, this.next = null;
	}
	push(e) {
		return this.buffer[this.top] === void 0 && (this.buffer[this.top] = e, this.top = this.top + 1 & this.mask, !0);
	}
	shift() {
		let e = this.buffer[this.btm];
		if (e !== void 0) return this.buffer[this.btm] = void 0, this.btm = this.btm + 1 & this.mask, e;
	}
	isEmpty() {
		return this.buffer[this.btm] === void 0;
	}
}, hd = class {
	size;
	hwm;
	head;
	tail;
	constructor(e = {}) {
		this.hwm = e.splitLimit ?? 16, this.head = new md(this.hwm), this.tail = this.head, this.size = 0;
	}
	calculateSize(e) {
		return e?.byteLength == null ? 1 : e.byteLength;
	}
	push(e) {
		if (e?.value != null && (this.size += this.calculateSize(e.value)), !this.head.push(e)) {
			let t = this.head;
			this.head = t.next = new md(2 * this.head.buffer.length), this.head.push(e);
		}
	}
	shift() {
		let e = this.tail.shift();
		if (e === void 0 && this.tail.next != null) {
			let t = this.tail.next;
			this.tail.next = null, this.tail = t, e = this.tail.shift();
		}
		return e?.value != null && (this.size -= this.calculateSize(e.value)), e;
	}
	isEmpty() {
		return this.head.isEmpty();
	}
}, gd = class extends Error {
	type;
	code;
	constructor(e, t) {
		super(e ?? "The operation was aborted"), this.type = "aborted", this.code = t ?? "ABORT_ERR";
	}
};
function _d(e = {}) {
	return vd((e) => {
		let t = e.shift();
		if (t == null) return { done: !0 };
		if (t.error != null) throw t.error;
		return {
			done: t.done === !0,
			value: t.value
		};
	}, e);
}
function vd(e, t) {
	t ??= {};
	let n = t.onEnd, r = new hd(), i, a, o, s = dd(), c = async () => {
		try {
			return r.isEmpty() ? o ? { done: !0 } : await new Promise((t, n) => {
				a = (o) => {
					a = null, r.push(o);
					try {
						t(e(r));
					} catch (e) {
						n(e);
					}
					return i;
				};
			}) : e(r);
		} finally {
			r.isEmpty() && queueMicrotask(() => {
				s.resolve(), s = dd();
			});
		}
	}, l = (e) => a == null ? (r.push(e), i) : a(e), u = (e) => (r = new hd(), a == null ? (r.push({ error: e }), i) : a({ error: e })), d = (e) => {
		if (o) return i;
		if (t?.objectMode !== !0 && e?.byteLength == null) throw Error("objectMode was not true but tried to push non-Uint8Array value");
		return l({
			done: !1,
			value: e
		});
	}, f = (e) => o ? i : (o = !0, e == null ? l({ done: !0 }) : u(e)), p = () => (r = new hd(), f(), { done: !0 }), m = (e) => (f(e), { done: !0 });
	if (i = {
		[Symbol.asyncIterator]() {
			return this;
		},
		next: c,
		return: p,
		throw: m,
		push: d,
		end: f,
		get readableLength() {
			return r.size;
		},
		onEmpty: async (e) => {
			let t = e?.signal;
			if (t?.throwIfAborted(), r.isEmpty()) return;
			let n, i;
			t != null && (n = new Promise((e, n) => {
				i = () => {
					n(new gd());
				}, t.addEventListener("abort", i);
			}));
			try {
				await Promise.race([s.promise, n]);
			} finally {
				i != null && t != null && t?.removeEventListener("abort", i);
			}
		}
	}, n == null) return i;
	let h = i;
	return i = {
		[Symbol.asyncIterator]() {
			return this;
		},
		next() {
			return h.next();
		},
		throw(e) {
			return h.throw(e), n != null && (n(e), n = void 0), { done: !0 };
		},
		return() {
			return h.return(), n != null && (n(), n = void 0), { done: !0 };
		},
		push: d,
		end(e) {
			return h.end(e), n != null && (n(e), n = void 0), i;
		},
		get readableLength() {
			return h.readableLength;
		},
		onEmpty: (e) => h.onEmpty(e)
	}, i;
}
// node_modules/.pnpm/race-signal@2.0.2/node_modules/race-signal/dist/src/index.js
function yd(e) {
	return e.reason;
}
function bd(e, t, n) {
	if (t == null || e == null) return e;
	let r = n?.translateError ?? yd;
	if (t.aborted) return e.catch(() => {}), Promise.reject(r(t));
	let i;
	return Promise.race([e, new Promise((e, n) => {
		i = () => {
			n(r(t));
		}, t.addEventListener("abort", i);
	})]).finally(() => {
		i != null && t.removeEventListener("abort", i);
	});
}
// node_modules/.pnpm/it-queueless-pushable@2.0.5/node_modules/it-queueless-pushable/dist/src/index.js
var xd = class {
	readNext;
	haveNext;
	ended;
	nextResult;
	error;
	constructor() {
		this.ended = !1, this.readNext = dd(), this.haveNext = dd();
	}
	[Symbol.asyncIterator]() {
		return this;
	}
	async next() {
		if (this.nextResult ?? await this.haveNext.promise, this.nextResult == null) throw Error("HaveNext promise resolved but nextResult was undefined");
		let e = this.nextResult;
		return this.nextResult = void 0, this.readNext.resolve(), this.readNext = dd(), e;
	}
	async throw(e) {
		return this.ended = !0, this.error = e, e != null && (this.haveNext.promise.catch(() => {}), this.haveNext.reject(e)), {
			done: !0,
			value: void 0
		};
	}
	async return() {
		let e = {
			done: !0,
			value: void 0
		};
		return this.ended = !0, this.nextResult = e, this.haveNext.resolve(), e;
	}
	async push(e, t) {
		await this._push(e, t);
	}
	async end(e, t) {
		e == null ? await this._push(void 0, t) : await this.throw(e);
	}
	async _push(e, t) {
		if (e != null && this.ended) throw this.error ?? /* @__PURE__ */ Error("Cannot push value onto an ended pushable");
		for (; this.nextResult != null;) await this.readNext.promise;
		e == null ? (this.ended = !0, this.nextResult = {
			done: !0,
			value: void 0
		}) : this.nextResult = {
			done: !1,
			value: e
		}, this.haveNext.resolve(), this.haveNext = dd(), await bd(this.readNext.promise, t?.signal, t);
	}
};
function Sd() {
	return new xd();
}
// node_modules/.pnpm/it-merge@3.0.15/node_modules/it-merge/dist/src/index.js
function Cd(e) {
	return e[Symbol.asyncIterator] != null;
}
async function wd(e, t, n) {
	try {
		await Promise.all(e.map(async (e) => {
			for (;;) {
				let { value: r, done: i } = await e.next();
				if (i === !0) break;
				await t.push(r, { signal: n }), n.throwIfAborted();
			}
		})), await t.end(void 0, { signal: n });
	} catch (e) {
		await t.end(e, { signal: n }).catch(() => {});
	}
}
async function* Td(e) {
	let t = new AbortController(), n = Sd(), r = e.map((e) => Cd(e) ? e[Symbol.asyncIterator]() : e[Symbol.iterator]());
	wd(r, n, t.signal).catch(() => {});
	try {
		yield* n;
	} finally {
		t.abort();
		for (let e of r) try {
			Promise.resolve(e.return?.()).catch(() => {});
		} catch {}
	}
}
function* Ed(e) {
	for (let t of e) yield* t;
}
function Dd(...e) {
	let t = [];
	for (let n of e) Cd(n) || t.push(n);
	return t.length === e.length ? Ed(t) : Td(e);
}
// node_modules/.pnpm/it-pipe@3.0.1/node_modules/it-pipe/dist/src/index.js
function Od(e, ...t) {
	if (e == null) throw Error("Empty pipeline");
	if (Md(e)) {
		let t = e;
		e = () => t.source;
	} else if (jd(e) || Ad(e)) {
		let t = e;
		e = () => t;
	}
	let n = [e, ...t];
	if (n.length > 1 && Md(n[n.length - 1]) && (n[n.length - 1] = n[n.length - 1].sink), n.length > 2) for (let e = 1; e < n.length - 1; e++) Md(n[e]) && (n[e] = Nd(n[e]));
	return kd(...n);
}
var kd = (...e) => {
	let t;
	for (; e.length > 0;) t = e.shift()(t);
	return t;
}, Ad = (e) => e?.[Symbol.asyncIterator] != null, jd = (e) => e?.[Symbol.iterator] != null, Md = (e) => e != null && e.sink != null && e.source != null, Nd = (e) => (t) => {
	let n = e.sink(t);
	if (n?.then != null) {
		let t = _d({ objectMode: !0 });
		n.then(() => {
			t.end();
		}, (e) => {
			t.end(e);
		});
		let r, i = e.source;
		if (Ad(i)) r = async function* () {
			yield* i, t.end();
		};
		else if (jd(i)) r = function* () {
			yield* i, t.end();
		};
		else throw Error("Unknown duplex source type - must be Iterable or AsyncIterable");
		return Dd(t, r());
	}
	return e.source;
}, Pd = /* @__PURE__ */ l((/* @__PURE__ */ o(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = "~";
	function i() {}
	Object.create && (i.prototype = Object.create(null), new i().__proto__ || (r = !1));
	function a(e, t, n) {
		this.fn = e, this.context = t, this.once = n || !1;
	}
	function o(e, t, n, i, o) {
		if (typeof n != "function") throw TypeError("The listener must be a function");
		var s = new a(n, i || e, o), c = r ? r + t : t;
		return e._events[c] ? e._events[c].fn ? e._events[c] = [e._events[c], s] : e._events[c].push(s) : (e._events[c] = s, e._eventsCount++), e;
	}
	function s(e, t) {
		--e._eventsCount === 0 ? e._events = new i() : delete e._events[t];
	}
	function c() {
		this._events = new i(), this._eventsCount = 0;
	}
	c.prototype.eventNames = function() {
		var e = [], t, i;
		if (this._eventsCount === 0) return e;
		for (i in t = this._events) n.call(t, i) && e.push(r ? i.slice(1) : i);
		return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
	}, c.prototype.listeners = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		if (!n) return [];
		if (n.fn) return [n.fn];
		for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
		return o;
	}, c.prototype.listenerCount = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		return n ? n.fn ? 1 : n.length : 0;
	}, c.prototype.emit = function(e, t, n, i, a, o) {
		var s = r ? r + e : e;
		if (!this._events[s]) return !1;
		var c = this._events[s], l = arguments.length, u, d;
		if (c.fn) {
			switch (c.once && this.removeListener(e, c.fn, void 0, !0), l) {
				case 1: return c.fn.call(c.context), !0;
				case 2: return c.fn.call(c.context, t), !0;
				case 3: return c.fn.call(c.context, t, n), !0;
				case 4: return c.fn.call(c.context, t, n, i), !0;
				case 5: return c.fn.call(c.context, t, n, i, a), !0;
				case 6: return c.fn.call(c.context, t, n, i, a, o), !0;
			}
			for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
			c.fn.apply(c.context, u);
		} else {
			var f = c.length, p;
			for (d = 0; d < f; d++) switch (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l) {
				case 1:
					c[d].fn.call(c[d].context);
					break;
				case 2:
					c[d].fn.call(c[d].context, t);
					break;
				case 3:
					c[d].fn.call(c[d].context, t, n);
					break;
				case 4:
					c[d].fn.call(c[d].context, t, n, i);
					break;
				default:
					if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
					c[d].fn.apply(c[d].context, u);
			}
		}
		return !0;
	}, c.prototype.on = function(e, t, n) {
		return o(this, e, t, n, !1);
	}, c.prototype.once = function(e, t, n) {
		return o(this, e, t, n, !0);
	}, c.prototype.removeListener = function(e, t, n, i) {
		var a = r ? r + e : e;
		if (!this._events[a]) return this;
		if (!t) return s(this, a), this;
		var o = this._events[a];
		if (o.fn) o.fn !== t || i && !o.once || n && o.context !== n || s(this, a);
		else {
			for (var c = 0, l = [], u = o.length; c < u; c++) (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) && l.push(o[c]);
			l.length ? this._events[a] = l.length === 1 ? l[0] : l : s(this, a);
		}
		return this;
	}, c.prototype.removeAllListeners = function(e) {
		var t;
		return e ? (t = r ? r + e : e, this._events[t] && s(this, t)) : (this._events = new i(), this._eventsCount = 0), this;
	}, c.prototype.off = c.prototype.removeListener, c.prototype.addListener = c.prototype.on, c.prefixed = r, c.EventEmitter = c, t !== void 0 && (t.exports = c);
})))(), 1), Fd = class e extends Error {
	name = "TimeoutError";
	constructor(t, n) {
		super(t, n), Error.captureStackTrace?.(this, e);
	}
}, Id = (e) => e.reason ?? new DOMException("This operation was aborted.", "AbortError");
function Ld(e, t) {
	let { milliseconds: n, fallback: r, message: i, customTimers: a = {
		setTimeout,
		clearTimeout
	}, signal: o } = t, s, c, l = new Promise((t, l) => {
		if (typeof n != "number" || Math.sign(n) !== 1) throw TypeError(`Expected \`milliseconds\` to be a positive number, got \`${n}\``);
		if (o?.aborted) {
			l(Id(o)), e.then(t, l);
			return;
		}
		if (o && (c = () => {
			l(Id(o));
		}, o.addEventListener("abort", c, { once: !0 })), e.then(t, l), n === Infinity) return;
		let u = new Fd();
		s = a.setTimeout.call(void 0, () => {
			if (r) try {
				t(r());
			} catch (e) {
				l(e);
			}
			else typeof e.cancel == "function" && e.cancel(), i === !1 ? t() : i instanceof Error ? l(i) : (u.message = i ?? `Promise timed out after ${n} milliseconds`, l(u));
		}, n);
	}).finally(() => {
		l.clear(), c && o && o.removeEventListener("abort", c);
	});
	return l.clear = () => {
		a.clearTimeout.call(void 0, s), s = void 0;
	}, l;
}
// node_modules/.pnpm/p-queue@9.3.5/node_modules/p-queue/dist/lower-bound.js
function Rd(e, t, n) {
	let r = 0, i = e.length;
	for (; i > 0;) {
		let a = Math.trunc(i / 2), o = r + a;
		n(e[o], t) <= 0 ? (r = ++o, i -= a + 1) : i = a;
	}
	return r;
}
// node_modules/.pnpm/p-queue@9.3.5/node_modules/p-queue/dist/priority-queue.js
var zd = 100, Bd = class {
	#e = [];
	#t = 0;
	enqueue(e, t) {
		let { priority: n = 0, id: r } = t ?? {}, { size: i } = this, a = {
			priority: n,
			id: r,
			run: e
		};
		if (i === 0) {
			this.#e.length = 0, this.#t = 0, this.#e.push(a);
			return;
		}
		if (this.#e.at(-1).priority >= n) {
			this.#e.push(a);
			return;
		}
		this.#n();
		let o = Rd(this.#e, a, (e, t) => t.priority - e.priority);
		this.#e.splice(o, 0, a);
	}
	setPriority(e, t) {
		let n = this.#e.findIndex((t, n) => n >= this.#t && t.id === e);
		if (n === -1) throw ReferenceError(`No promise function with the id "${e}" exists in the queue.`);
		let [r] = this.#e.splice(n, 1);
		this.enqueue(r.run, {
			priority: t,
			id: e
		});
	}
	remove(e) {
		let t = this.#e.findIndex((t, n) => n < this.#t ? !1 : typeof e == "string" ? t.id === e : t.run === e);
		t !== -1 && this.#e.splice(t, 1);
	}
	dequeue() {
		if (this.#t === this.#e.length) return;
		let e = this.#e[this.#t];
		return this.#t++, this.#t === this.#e.length ? (this.#e.length = 0, this.#t = 0) : this.#t > zd && this.#t > this.#e.length / 2 && this.#n(), e?.run;
	}
	filter(e) {
		let t = [];
		for (let n = this.#t; n < this.#e.length; n++) {
			let r = this.#e[n];
			r.priority === e.priority && t.push(r.run);
		}
		return t;
	}
	get size() {
		return this.#e.length - this.#t;
	}
	#n() {
		this.#t !== 0 && (this.#e.splice(0, this.#t), this.#t = 0);
	}
}, Vd = class extends Pd.default {
	#e;
	#t;
	#n = 0;
	#r;
	#i = !1;
	#a = !1;
	#o;
	#s = 0;
	#c;
	#l;
	#u;
	#d = [];
	#f = 0;
	#p;
	#m;
	#h = 0;
	#g;
	#_;
	#v = 1n;
	#y = /* @__PURE__ */ new Map();
	#b = /* @__PURE__ */ new Set();
	timeout;
	constructor(e) {
		if (super(), e = {
			carryoverIntervalCount: !1,
			intervalCap: Infinity,
			interval: 0,
			concurrency: Infinity,
			autoStart: !0,
			queueClass: Bd,
			strict: !1,
			...e
		}, !(typeof e.intervalCap == "number" && e.intervalCap >= 1)) throw TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${e.intervalCap?.toString() ?? ""}\` (${typeof e.intervalCap})`);
		if (e.interval === void 0 || !(Number.isFinite(e.interval) && e.interval >= 0)) throw TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${e.interval?.toString() ?? ""}\` (${typeof e.interval})`);
		if (e.strict && e.interval === 0) throw TypeError("The `strict` option requires a non-zero `interval`");
		if (e.strict && e.intervalCap === Infinity) throw TypeError("The `strict` option requires a finite `intervalCap`");
		if (this.#e = e.carryoverIntervalCount ?? e.carryoverConcurrencyCount ?? !1, this.#t = e.intervalCap === Infinity || e.interval === 0, this.#r = e.intervalCap, this.#o = e.interval, this.#u = e.strict, this.#p = new e.queueClass(), this.#m = e.queueClass, this.concurrency = e.concurrency, e.timeout !== void 0 && !(Number.isFinite(e.timeout) && e.timeout > 0)) throw TypeError(`Expected \`timeout\` to be a positive finite number, got \`${e.timeout}\` (${typeof e.timeout})`);
		this.timeout = e.timeout, this.#_ = e.autoStart === !1, this.#R();
	}
	#x(e) {
		for (; this.#f < this.#d.length;) {
			let t = this.#d[this.#f];
			if (t !== void 0 && e - t >= this.#o) this.#f++;
			else break;
		}
		(this.#f > 100 && this.#f > this.#d.length / 2 || this.#f === this.#d.length) && (this.#d = this.#d.slice(this.#f), this.#f = 0);
	}
	#S(e) {
		this.#u ? this.#d.push(e) : this.#n++;
	}
	#C() {
		this.#u ? this.#d.length > this.#f && this.#d.pop() : this.#n > 0 && this.#n--;
	}
	#w() {
		return this.#d.length - this.#f;
	}
	get #T() {
		return this.#t ? !0 : this.#u ? this.#w() < this.#r : this.#n < this.#r;
	}
	get #E() {
		return this.#h < this.#g;
	}
	#D() {
		this.#h--, this.#h === 0 && this.emit("pendingZero"), this.#N(), this.emit("next");
	}
	#O() {
		this.#l = void 0, this.#F(), this.#P();
	}
	#k(e) {
		if (this.#u) {
			if (this.#x(e), this.#w() >= this.#r) {
				let t = this.#d[this.#f], n = this.#o - (e - t);
				return this.#A(n), !0;
			}
			return !1;
		}
		if (this.#c === void 0) {
			let t = this.#s - e;
			if (t < 0) this.#n = this.#e ? this.#h : 0;
			else return this.#A(t), !0;
		}
		return !1;
	}
	#A(e) {
		this.#l === void 0 && (this.#l = setTimeout(() => {
			this.#O();
		}, e));
	}
	#j() {
		this.#c &&= (clearInterval(this.#c), void 0);
	}
	#M() {
		this.#l &&= (clearTimeout(this.#l), void 0);
	}
	#N() {
		if (this.#p.size === 0) {
			if (this.#j(), this.emit("empty"), this.#h === 0) {
				if (this.#M(), this.#u && this.#f > 0) {
					let e = Date.now();
					this.#x(e);
				}
				this.emit("idle");
			}
			return !1;
		}
		let e = !1;
		if (!this.#_) {
			let t = Date.now(), n = !this.#k(t);
			if (this.#T && this.#E) {
				let r = this.#p.dequeue();
				this.#t || (this.#S(t), this.#z()), n && this.#P(), r(), this.emit("active"), e = !0;
			}
		}
		return e;
	}
	#P() {
		this.#t || this.#c !== void 0 || this.#u || (this.#c = setInterval(() => {
			this.#F();
		}, this.#o), this.#s = Date.now() + this.#o);
	}
	#F() {
		this.#u || (this.#c !== void 0 && (this.#n === 0 && this.#h === 0 ? this.#j() : this.#s = Date.now() + this.#o), this.#n = this.#e ? this.#h : 0), this.#I(), this.#z();
	}
	#I() {
		for (; this.#N(););
	}
	get concurrency() {
		return this.#g;
	}
	set concurrency(e) {
		if (!(typeof e == "number" && e >= 1)) throw TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${e}\` (${typeof e})`);
		this.#g = e, this.#I();
	}
	setPriority(e, t) {
		if (typeof t != "number" || !Number.isFinite(t)) throw TypeError(`Expected \`priority\` to be a finite number, got \`${t}\` (${typeof t})`);
		this.#p.setPriority(e, t);
	}
	async add(e, t = {}) {
		if (t = {
			timeout: this.timeout,
			...t,
			id: t.id ?? (this.#v++).toString()
		}, t.timeout !== void 0 && !(Number.isFinite(t.timeout) && t.timeout > 0)) throw TypeError(`Expected \`timeout\` to be a positive finite number, got \`${t.timeout}\` (${typeof t.timeout})`);
		return new Promise((n, r) => {
			let i = Symbol(`task-${t.id}`), a = () => void 0, o = async () => {
				a(), this.#h++, this.#y.set(i, {
					id: t.id,
					priority: t.priority ?? 0,
					startTime: Date.now(),
					timeout: t.timeout
				});
				let o;
				try {
					try {
						t.signal?.throwIfAborted();
					} catch (e) {
						throw this.#B(), this.#y.delete(i), e;
					}
					let r = e({ signal: t.signal });
					if (t.timeout !== void 0 && (r = Ld(Promise.resolve(r), {
						milliseconds: t.timeout,
						message: `Task timed out after ${t.timeout}ms (queue has ${this.#h} running, ${this.#p.size} waiting)`
					})), t.signal) {
						let { signal: e } = t;
						r = Promise.race([r, new Promise((t, n) => {
							o = () => {
								n(e.reason);
							}, e.addEventListener("abort", o, { once: !0 }), e.aborted && o();
						})]);
					}
					let a = await r;
					n(a), this.emit("completed", a);
				} catch (e) {
					r(e), this.emit("error", e);
				} finally {
					o && t.signal?.removeEventListener("abort", o), this.#y.delete(i), queueMicrotask(() => {
						this.#D();
					});
				}
			};
			this.#p.enqueue(o, t);
			let s = () => {
				this.#p instanceof Bd ? this.#p.remove(o) : this.#p.remove?.(t.id);
			};
			if (t.signal) {
				let { signal: e } = t, n = () => {
					a(), s(), r(e.reason), this.#N(), this.emit("next");
				};
				if (a = () => {
					e.removeEventListener("abort", n), this.#b.delete(a);
				}, e.aborted) {
					n();
					return;
				}
				e.addEventListener("abort", n, { once: !0 }), this.#b.add(a);
			}
			this.emit("add"), this.#N();
		});
	}
	async addAll(e, t) {
		return Promise.all(e.map(async (e) => this.add(e, t)));
	}
	start() {
		return this.#_ && (this.#_ = !1, this.#I()), this;
	}
	pause() {
		this.#_ = !0;
	}
	clear() {
		for (let e of this.#b) e();
		this.#p = new this.#m(), this.#j(), this.#V(), this.emit("empty"), this.#h === 0 && (this.#M(), this.emit("idle")), this.emit("next");
	}
	async onEmpty() {
		this.#p.size !== 0 && await this.#L("empty");
	}
	async onSizeLessThan(e) {
		this.#p.size < e || await this.#L(["next", "active"], () => this.#p.size < e);
	}
	async onIdle() {
		(this.#h !== 0 || this.#p.size !== 0) && await this.#L("idle");
	}
	async onPendingZero() {
		this.#h !== 0 && await this.#L("pendingZero");
	}
	async onRateLimit() {
		this.isRateLimited || await this.#L("rateLimit");
	}
	async onRateLimitCleared() {
		this.isRateLimited && await this.#L("rateLimitCleared");
	}
	onError() {
		return new Promise((e, t) => {
			let n = (e) => {
				this.off("error", n), t(e);
			};
			this.on("error", n);
		});
	}
	async #L(e, t) {
		let n = Array.isArray(e) ? e : [e];
		return new Promise((e) => {
			let r = () => {
				if (!t || t()) {
					for (let e of n) this.off(e, r);
					e();
				}
			};
			for (let e of n) this.on(e, r);
		});
	}
	get size() {
		return this.#p.size;
	}
	sizeBy(e) {
		return this.#p.filter(e).length;
	}
	get pending() {
		return this.#h;
	}
	get isPaused() {
		return this.#_;
	}
	#R() {
		this.#t || (this.on("add", () => {
			this.#p.size > 0 && this.#z();
		}), this.on("next", () => {
			this.#z();
		}));
	}
	#z() {
		this.#t || this.#a || (this.#a = !0, queueMicrotask(() => {
			this.#a = !1, this.#V();
		}));
	}
	#B() {
		this.#t || (this.#C(), this.#z());
	}
	#V() {
		let e = this.#i;
		if (this.#t || this.#p.size === 0) {
			e && (this.#i = !1, this.emit("rateLimitCleared"));
			return;
		}
		let t;
		if (this.#u) {
			let e = Date.now();
			this.#x(e), t = this.#w();
		} else t = this.#n;
		let n = t >= this.#r;
		n !== e && (this.#i = n, this.emit(n ? "rateLimit" : "rateLimitCleared"));
	}
	get isRateLimited() {
		return this.#i;
	}
	get isSaturated() {
		return this.#h === this.#g && this.#p.size > 0 || this.isRateLimited && this.#p.size > 0;
	}
	get runningTasks() {
		return [...this.#y.values()].map((e) => ({
			...e,
			timeoutRemaining: e.timeout ? Math.max(0, e.startTime + e.timeout - Date.now()) : void 0
		}));
	}
};
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/unixfs-v1/content/file.js
async function Hd(e, t, n, r, i, a, o) {
	if (t instanceof Uint8Array) {
		let e = td(t, r, i, a);
		n.push(e);
		return;
	}
	if (t.Data == null) throw new M("no data in PBNode");
	let s;
	try {
		s = E.unmarshal(t.Data);
	} catch (e) {
		throw new M(e.message);
	}
	if (s.data != null) {
		let e = s.data, t = td(e, r, i, a);
		n.push(t), r += BigInt(t.byteLength);
	}
	let c = [];
	if (t.Links.length !== s.blockSizes.length) throw new M("Inconsistent block sizes and dag links");
	for (let e = 0; e < t.Links.length; e++) {
		let n = t.Links[e], o = r, l = o + s.blockSizes[e];
		if ((i >= o && i < l || a >= o && a <= l || i < o && a > l) && c.push({
			link: n,
			blockStart: r
		}), r = l, r > a) break;
	}
	await Od(c, (t) => ud(t, (t) => async () => {
		let n = await V(e.get(t.link.Hash, o));
		return {
			...t,
			block: n
		};
	}), (e) => pd(e, {
		ordered: !0,
		concurrency: o.blockReadConcurrency
	}), async (t) => {
		for await (let { link: r, block: s, blockStart: c } of t) {
			let t;
			switch (r.Hash.code) {
				case 112:
					t = b(s);
					break;
				case 85:
					t = s;
					break;
				default:
					n.end(new M(`Unsupported codec: ${r.Hash.code}`));
					return;
			}
			let l = new Vd({ concurrency: 1 });
			l.on("error", (e) => {
				n.end(e);
			}), l.add(async () => {
				o.onProgress?.(new D("unixfs:exporter:walk:file", { cid: r.Hash })), await Hd(e, t, n, c, i, a, o);
			}), await l.onIdle();
		}
	}), r >= a && n.end();
}
function Ud(e, t, n, r, i) {
	async function* a(r = {}) {
		let a = n.fileSize();
		if (a === void 0) throw Error("File was a directory");
		let { start: o, end: s } = nd(a, r.offset, r.length);
		if (s === 0n) return;
		let c = 0n, l = s - o, u = _d();
		r.onProgress?.(new D("unixfs:exporter:walk:file", { cid: e })), Hd(i, t, u, 0n, o, s, r).catch((e) => {
			u.end(e);
		});
		for await (let e of u) if (e != null) {
			if (c += BigInt(e.byteLength), c > l) throw u.end(), new ic("Read too many bytes - the file size reported by the UnixFS data in the root node may be incorrect");
			c === l && u.end(), r.onProgress?.(new D("unixfs:exporter:progress:unixfs:file", {
				bytesRead: c,
				totalBytes: l,
				fileSize: a
			})), yield e;
		}
		if (c < l) throw new ac("Traversed entire DAG but did not read enough bytes");
	}
	return a;
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/unixfs-v1/content/hamt-sharded-directory.js
async function* Wd(e, t, n, r) {
	let i = e.Links;
	if (e.Data == null) throw new M("no data in PBNode");
	let a;
	try {
		a = E.unmarshal(e.Data);
	} catch (e) {
		throw new M(e.message);
	}
	if (a.fanout == null) throw new M("missing fanout");
	let o = (a.fanout - 1n).toString(16).length, s = Od(i, (i) => ud(i, (i) => async () => {
		let a = i.Name == null ? null : i.Name.substring(o);
		return a != null && a !== "" ? { entries: [{
			cid: i.Hash,
			name: a,
			path: `${t}/${a}`
		}] } : (e = b(await V(n.get(i.Hash, r))), r.onProgress?.(new D("unixfs:exporter:walk:hamt-sharded-directory", { cid: i.Hash })), { entries: Wd(e, t, n, r) });
	}), (e) => pd(e, {
		ordered: !0,
		concurrency: r.blockReadConcurrency
	}));
	for await (let { entries: e } of s) yield* e;
}
function Gd(e, t, n, r, i) {
	function a(n = {}) {
		return n.onProgress?.(new D("unixfs:exporter:walk:hamt-sharded-directory", { cid: e })), Wd(t, r, i, n);
	}
	return a;
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/unixfs-v1/index.js
var Kd = {
	raw: Ud,
	file: Ud,
	directory: sd,
	"hamt-sharded-directory": Gd,
	metadata: (e, t, n, r) => () => [],
	symlink: (e, t, n, r) => () => []
};
async function qd(e, t, n, r, i) {
	let a = await V(r.get(e, i)), o;
	try {
		o = b(a);
	} catch (e) {
		throw new M(e.message);
	}
	if (o.Data == null) throw new M("no data in PBNode");
	let s;
	try {
		s = E.unmarshal(o.Data);
	} catch (e) {
		throw new M(e.message);
	}
	let c = Kd[s.type](e, o, s, n, r);
	if (c == null) throw new nc("could not find content exporter");
	return s.isDirectory() ? {
		type: "directory",
		cid: e,
		name: t,
		path: n,
		entries: c,
		unixfs: s,
		node: o
	} : {
		type: "file",
		cid: e,
		name: t,
		path: n,
		content: c,
		unixfs: s,
		node: o,
		size: s.fileSize()
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/index.js
var Jd = {
	112: qd,
	85: od,
	113: $u,
	81: $u,
	297: ed,
	[bi.code]: id,
	512: ad
};
async function H(e, t, n = {}) {
	let r, i;
	if (e instanceof String || typeof e == "string") {
		let a = await zs(Qu(e, t, n));
		if (a == null) throw new nc(`Could not walk path to ${e}`);
		r = a.cid, i = a.name, e = a.path;
	} else if (T.asCID(e) === e || e instanceof T) r = e, i = e = r.toString();
	else throw new oc("Path must be string or CID");
	let a = Jd[r.code];
	if (a == null) throw new rc(`No resolver for code ${r.code}`);
	return a(r, i, e, t, n);
}
async function* Yd(e, t, n = {}) {
	let r = await H(e, t, n);
	if (r == null) return;
	if (yield {
		cid: r.cid,
		name: r.name,
		path: r.path,
		depth: 0
	}, r.type === "directory") for await (let t of i(r, 0, `${e}`, n)) yield t;
	async function* i(e, n, r, a) {
		n++;
		for await (let o of e.entries(a)) {
			let e = `${r}/${o.name}`;
			yield {
				...o,
				depth: n,
				path: e
			};
			let s = await H(o.cid, t, a);
			s.type === "directory" && (yield* i(s, n, e, a));
		}
	}
}
// node_modules/.pnpm/ms@4.0.0-nightly.202508271359/node_modules/ms/dist/index.js
var Xd = 1e3, Zd = Xd * 60, Qd = Zd * 60, $d = Qd * 24, ef = $d * 7, tf = $d * 365.25, nf = tf / 12;
function rf(e, t) {
	if (typeof e == "string") return af(e);
	if (typeof e == "number") return cf(e, t);
	throw Error(`Value provided to ms() must be a string or number. value=${JSON.stringify(e)}`);
}
function af(e) {
	if (typeof e != "string" || e.length === 0 || e.length > 100) throw Error(`Value provided to ms.parse() must be a string with length between 1 and 99. value=${JSON.stringify(e)}`);
	let t = /^(?<value>-?\d*\.?\d+) *(?<unit>milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|months?|mo|years?|yrs?|y)?$/i.exec(e);
	if (!t?.groups) return NaN;
	let { value: n, unit: r = "ms" } = t.groups, i = parseFloat(n), a = r.toLowerCase();
	/* istanbul ignore next - istanbul doesn't understand, but thankfully the TypeScript the exhaustiveness check in the default case keeps us type safe here */
	switch (a) {
		case "years":
		case "year":
		case "yrs":
		case "yr":
		case "y": return i * tf;
		case "months":
		case "month":
		case "mo": return i * nf;
		case "weeks":
		case "week":
		case "w": return i * ef;
		case "days":
		case "day":
		case "d": return i * $d;
		case "hours":
		case "hour":
		case "hrs":
		case "hr":
		case "h": return i * Qd;
		case "minutes":
		case "minute":
		case "mins":
		case "min":
		case "m": return i * Zd;
		case "seconds":
		case "second":
		case "secs":
		case "sec":
		case "s": return i * Xd;
		case "milliseconds":
		case "millisecond":
		case "msecs":
		case "msec":
		case "ms": return i;
		default: throw Error(`Unknown unit "${a}" provided to ms.parse(). value=${JSON.stringify(e)}`);
	}
}
function of(e) {
	let t = Math.abs(e);
	return t >= tf ? `${Math.round(e / tf)}y` : t >= nf ? `${Math.round(e / nf)}mo` : t >= ef ? `${Math.round(e / ef)}w` : t >= $d ? `${Math.round(e / $d)}d` : t >= Qd ? `${Math.round(e / Qd)}h` : t >= Zd ? `${Math.round(e / Zd)}m` : t >= Xd ? `${Math.round(e / Xd)}s` : `${e}ms`;
}
function sf(e) {
	let t = Math.abs(e);
	return t >= tf ? lf(e, t, tf, "year") : t >= nf ? lf(e, t, nf, "month") : t >= ef ? lf(e, t, ef, "week") : t >= $d ? lf(e, t, $d, "day") : t >= Qd ? lf(e, t, Qd, "hour") : t >= Zd ? lf(e, t, Zd, "minute") : t >= Xd ? lf(e, t, Xd, "second") : `${e} ms`;
}
function cf(e, t) {
	if (typeof e != "number" || !Number.isFinite(e)) throw Error("Value provided to ms.format() must be of type number.");
	return t?.long ? sf(e) : of(e);
}
function lf(e, t, n, r) {
	let i = t >= n * 1.5;
	return `${Math.round(e / n)} ${r}${i ? "s" : ""}`;
}
// node_modules/.pnpm/weald@1.1.3/node_modules/weald/dist/src/common.js
function uf(e) {
	n.debug = n, n.default = n, n.coerce = c, n.disable = a, n.enable = i, n.enabled = o, n.humanize = rf, n.destroy = l, Object.keys(e).forEach((t) => {
		n[t] = e[t];
	}), n.names = [], n.skips = [], n.formatters = {};
	function t(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) t = (t << 5) - t + e.charCodeAt(n), t |= 0;
		return n.colors[Math.abs(t) % n.colors.length];
	}
	n.selectColor = t;
	function n(e, t) {
		let i, a = null, o, s;
		function c(...e) {
			if (!c.enabled) return;
			let r = c, a = Number(/* @__PURE__ */ new Date());
			r.diff = a - (i || a), r.prev = i, r.curr = a, i = a, e[0] = n.coerce(e[0]), typeof e[0] != "string" && e.unshift("%O");
			let o = 0;
			e[0] = e[0].replace(/%([a-zA-Z%])/g, (t, i) => {
				if (t === "%%") return "%";
				o++;
				let a = n.formatters[i];
				if (typeof a == "function") {
					let n = e[o];
					t = a.call(r, n), e.splice(o, 1), o--;
				}
				return t;
			}), n.formatArgs.call(r, e), t?.onLog != null && t.onLog(...e), (r.log || n.log).apply(r, e);
		}
		return c.namespace = e, c.useColors = n.useColors(), c.color = n.selectColor(e), c.extend = r, c.destroy = n.destroy, Object.defineProperty(c, "enabled", {
			enumerable: !0,
			configurable: !1,
			get: () => a === null ? (o !== n.namespaces && (o = n.namespaces, s = n.enabled(e)), s) : a,
			set: (e) => {
				a = e;
			}
		}), typeof n.init == "function" && n.init(c), c;
	}
	function r(e, t) {
		let r = n(this.namespace + (t === void 0 ? ":" : t) + e);
		return r.log = this.log, r;
	}
	function i(e) {
		n.save(e), n.namespaces = e, n.names = [], n.skips = [];
		let t, r = (typeof e == "string" ? e : "").split(/[\s,]+/), i = r.length;
		for (t = 0; t < i; t++) r[t] && (e = r[t].replace(/\*/g, ".*?"), e[0] === "-" ? n.skips.push(RegExp("^" + e.substr(1) + "$")) : n.names.push(RegExp("^" + e + "$")));
	}
	function a() {
		let e = [...n.names.map(s), ...n.skips.map(s).map((e) => "-" + e)].join(",");
		return n.enable(""), e;
	}
	function o(e) {
		if (e[e.length - 1] === "*") return !0;
		let t, r;
		for (t = 0, r = n.skips.length; t < r; t++) if (n.skips[t].test(e)) return !1;
		for (t = 0, r = n.names.length; t < r; t++) if (n.names[t].test(e)) return !0;
		return !1;
	}
	function s(e) {
		return e.toString().substring(2, e.toString().length - 2).replace(/\.\*\?$/, "*");
	}
	function c(e) {
		return e instanceof Error ? e.stack ?? e.message : e;
	}
	function l() {
		console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
	}
	return n.setupFormatters(n.formatters), n.enable(n.load()), n;
}
// node_modules/.pnpm/weald@1.1.3/node_modules/weald/dist/src/browser.js
var df = vf(), ff = /* @__PURE__ */ "#0000CC.#0000FF.#0033CC.#0033FF.#0066CC.#0066FF.#0099CC.#0099FF.#00CC00.#00CC33.#00CC66.#00CC99.#00CCCC.#00CCFF.#3300CC.#3300FF.#3333CC.#3333FF.#3366CC.#3366FF.#3399CC.#3399FF.#33CC00.#33CC33.#33CC66.#33CC99.#33CCCC.#33CCFF.#6600CC.#6600FF.#6633CC.#6633FF.#66CC00.#66CC33.#9900CC.#9900FF.#9933CC.#9933FF.#99CC00.#99CC33.#CC0000.#CC0033.#CC0066.#CC0099.#CC00CC.#CC00FF.#CC3300.#CC3333.#CC3366.#CC3399.#CC33CC.#CC33FF.#CC6600.#CC6633.#CC9900.#CC9933.#CCCC00.#CCCC33.#FF0000.#FF0033.#FF0066.#FF0099.#FF00CC.#FF00FF.#FF3300.#FF3333.#FF3366.#FF3399.#FF33CC.#FF33FF.#FF6600.#FF6633.#FF9900.#FF9933.#FFCC00.#FFCC33".split(".");
function pf() {
	return typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs) ? !0 : typeof navigator < "u" && navigator.userAgent?.toLowerCase().match(/(edge|trident)\/(\d+)/) != null ? !1 : typeof document < "u" && document.documentElement?.style?.WebkitAppearance || typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator < "u" && navigator.userAgent?.toLowerCase().match(/firefox\/(\d+)/) != null && parseInt(RegExp.$1, 10) >= 31 || typeof navigator < "u" && navigator.userAgent?.toLowerCase().match(/applewebkit\/(\d+)/);
}
function mf(e) {
	if (e[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + e[0] + (this.useColors ? "%c " : " ") + "+" + rf(this.diff), !this.useColors) return;
	let t = "color: " + this.color;
	e.splice(1, 0, t, "color: inherit");
	let n = 0, r = 0;
	e[0].replace(/%[a-zA-Z%]/g, (e) => {
		e !== "%%" && (n++, e === "%c" && (r = n));
	}), e.splice(r, 0, t);
}
var hf = console.debug ?? console.log ?? (() => {});
function gf(e) {
	try {
		e ? df?.setItem("debug", e) : df?.removeItem("debug");
	} catch {}
}
function _f() {
	let e;
	try {
		e = df?.getItem("debug");
	} catch {}
	return !e && globalThis.process !== void 0 && "env" in globalThis.process && (e = globalThis.process.env.DEBUG), e;
}
function vf() {
	try {
		return localStorage;
	} catch {}
}
function yf(e) {
	e.j = function(e) {
		try {
			return JSON.stringify(e);
		} catch (e) {
			return "[UnexpectedJSONParseError]: " + e.message;
		}
	};
}
// node_modules/.pnpm/weald@1.1.3/node_modules/weald/dist/src/index.js
var U = uf({
	formatArgs: mf,
	save: gf,
	load: _f,
	useColors: pf,
	setupFormatters: yf,
	colors: ff,
	storage: df,
	log: hf
});
U.formatters.b = (e) => e == null ? "undefined" : We.baseEncode(e), U.formatters.t = (e) => e == null ? "undefined" : je.baseEncode(e), U.formatters.m = (e) => e == null ? "undefined" : Lo.baseEncode(e), U.formatters.p = (e) => e == null ? "undefined" : e.toString(), U.formatters.c = (e) => e == null ? "undefined" : e.toString(), U.formatters.k = (e) => e == null ? "undefined" : e.toString(), U.formatters.a = (e) => e == null ? "undefined" : e.toString();
function bf(e, t = "") {
	let n = wf(e.message), r = wf(e.stack);
	return n != null && r != null ? r.includes(n) ? `${r.split("\n").join(`\n${t}`)}` : `${n}\n${t}${r.split("\n").join(`\n${t}`)}` : r == null ? n == null ? `${e.toString()}` : `${n}` : `${r.split("\n").join(`\n${t}`)}`;
}
function xf(e) {
	return e instanceof AggregateError || e?.name === "AggregateError" && Array.isArray(e.errors);
}
function Sf(e, t = "") {
	if (xf(e)) {
		let n = bf(e, t);
		return e.errors.length > 0 ? (t = `${t}    `, n += `\n${t}${e.errors.map((e) => `${Sf(e, `${t}`)}`).join(`\n${t}`)}`) : n += `\n${t}[Error list was empty]`, n.trim();
	}
	return bf(e, t);
}
U.formatters.e = (e) => e == null ? "undefined" : Sf(e);
function Cf(e) {
	let t = () => {};
	return t.enabled = !1, t.color = "", t.diff = 0, t.log = () => {}, t.namespace = e, t.destroy = () => !0, t.extend = () => t, t.useColors = () => !1, t;
}
function W(e, t) {
	let n = Cf(`${e}:trace`);
	return U.enabled(`${e}:trace`) && U.names.map((e) => e.toString()).find((e) => e.includes(":trace")) != null && (n = U(`${e}:trace`, t)), Object.assign(U(e, t), {
		error: U(`${e}:error`, t),
		trace: n,
		newScope: (n) => W(`${e}:${n}`, t)
	});
}
function wf(e) {
	if (e != null && (e = e.trim(), e.length !== 0)) return e;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/consumable-hash.js
function Tf(e) {
	function t(t) {
		return t instanceof Ef ? t : new Ef(t, e);
	}
	return t;
}
var Ef = class {
	_value;
	_hashFn;
	_depth;
	_availableBits;
	_currentBufferIndex;
	_buffers;
	constructor(e, t) {
		if (!(e instanceof Uint8Array)) throw Error("can only hash Uint8Arrays");
		this._value = e, this._hashFn = t, this._depth = -1, this._availableBits = 0, this._currentBufferIndex = 0, this._buffers = [];
	}
	async take(e) {
		let t = e;
		for (; this._availableBits < t;) await this._produceMoreBits();
		let n = 0;
		for (; t > 0;) {
			let e = this._buffers[this._currentBufferIndex], r = Math.min(e.availableBits(), t), i = e.take(r);
			n = (n << r) + i, t -= r, this._availableBits -= r, e.availableBits() === 0 && this._currentBufferIndex++;
		}
		return n;
	}
	untake(e) {
		let t = e;
		for (; t > 0;) {
			let e = this._buffers[this._currentBufferIndex], n = Math.min(e.totalBits() - e.availableBits(), t);
			e.untake(n), t -= n, this._availableBits += n, this._currentBufferIndex > 0 && e.totalBits() === e.availableBits() && (this._depth--, this._currentBufferIndex--);
		}
	}
	async _produceMoreBits() {
		this._depth++;
		let e = this._depth > 0 ? te([this._value, Uint8Array.from([this._depth])]) : this._value, t = new kf(await this._hashFn(e));
		this._buffers.push(t), this._availableBits += t.availableBits();
	}
}, Df = [
	255,
	254,
	252,
	248,
	240,
	224,
	192,
	128
], Of = [
	1,
	3,
	7,
	15,
	31,
	63,
	127,
	255
], kf = class {
	_value;
	_currentBytePos;
	_currentBitPos;
	constructor(e) {
		this._value = e, this._currentBytePos = e.length - 1, this._currentBitPos = 7;
	}
	availableBits() {
		return this._currentBitPos + 1 + this._currentBytePos * 8;
	}
	totalBits() {
		return this._value.length * 8;
	}
	take(e) {
		let t = e, n = 0;
		for (; t > 0 && this._haveBits();) {
			let e = this._value[this._currentBytePos], r = this._currentBitPos + 1, i = Math.min(r, t), a = Af(e, r - i, i);
			n = (n << i) + a, t -= i, this._currentBitPos -= i, this._currentBitPos < 0 && (this._currentBitPos = 7, this._currentBytePos--);
		}
		return n;
	}
	untake(e) {
		for (this._currentBitPos += e; this._currentBitPos > 7;) this._currentBitPos -= 8, this._currentBytePos += 1;
	}
	_haveBits() {
		return this._currentBytePos >= 0;
	}
};
function Af(e, t, n) {
	return (e & jf(t, n)) >>> t;
}
function jf(e, t) {
	return Df[e] & Of[Math.min(t + e - 1, 7)];
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/hamt-constants.js
var Mf = BigInt(_o.code);
async function Nf(e) {
	return (await _o.encode(e)).subarray(0, 8).reverse();
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/persist.js
var Pf = async (e, t, n) => {
	n.codec ??= rn;
	let r = await Di.digest(e), i = T.create(n.cidVersion ?? 1, n.codec.code, r);
	return await t.put(i, e, {
		...n,
		signal: n.signal
	}), i;
}, Ff = W("helia:unixfs:commands:utils:hamt-utils"), If = (e, t = 8) => {
	let n = (2 ** t - 1).toString(16).length;
	return e.toString(16).toUpperCase().padStart(n, "0").substring(0, n);
}, Lf = async (e, t, n) => {
	let r = new Es({
		root: !0,
		dir: !0,
		parent: void 0,
		parentKey: void 0,
		path: "",
		dirty: !0,
		flat: !1,
		mtime: n.mtime,
		mode: n.mode
	}, n);
	for (let e = 0; e < t.length; e++) await r.bucket.put(t[e].name, {
		size: t[e].size,
		cid: t[e].cid
	});
	let i = await zs(r.flush(e));
	if (i == null) throw Error("Flushing shard yielded no result");
	return i;
}, Rf = async (e, t, n) => {
	let r = E.unmarshal(e[0].node.Data ?? /* @__PURE__ */ new Uint8Array()), i = BigInt(2 ** (n.shardFanoutBits ?? 8));
	e.reverse();
	let a, o;
	for (let s = 0; s < e.length; s++) {
		let c = s === e.length - 1, l = e[s], u = new E({
			type: "hamt-sharded-directory",
			data: Uint8Array.from(l.children.bitField().reverse()),
			fanout: i,
			hashType: Mf
		});
		c && (u.mtime = r.mtime, u.mode = r.mode), o = {
			Data: u.marshal(),
			Links: l.node.Links
		};
		let d = y(v(o));
		if (a = await Pf(d, t, n), !c) {
			let t = e[s + 1];
			if (t == null) throw Error("Was not operating on shard root but also had no parent?");
			Ff("updating link in parent sub-shard with prefix %s", t.prefix), t.node.Links = t.node.Links.filter((e) => e.Name !== t.prefix), t.node.Links.push({
				Name: t.prefix,
				Hash: a,
				Tsize: l.node.Links.reduce((e, t) => e + (t.Tsize ?? 0), d.byteLength)
			});
		}
	}
	if (a == null || o == null) throw Error("Noting persisted");
	return {
		cid: a,
		node: o
	};
}, zf = async (e, t, n, r) => {
	let i = Tf(Nf)(Wi(t)), a = [], o = r.shardFanoutBits ?? 8;
	for (;;) {
		let s = b(await V(n.get(e, r))), c = new xo.default(), l = If(await i.take(o), o);
		a.push({
			prefix: l,
			children: c,
			node: s
		});
		let u;
		for (let e of s.Links) {
			let t = e.Name ?? "";
			if (t.length < l.length) throw Error("Invalid HAMT - link name was too short");
			let n = parseInt(t.substring(0, l.length), 16);
			c.set(n, !0), t.startsWith(l) && (u = e);
		}
		if (u == null) {
			Ff("no link found with prefix %s for %s", l, t);
			break;
		}
		let d = u.Name ?? "";
		if (d.length < l.length) throw Error("Invalid HAMT - link name was too short");
		if (d.length === l.length) e = u.Hash, Ff("descend into sub-shard with prefix %s", d);
		else break;
	}
	return {
		path: a,
		hash: i
	};
}, Bf = class extends Error {
	static name = "InvalidParametersError";
	constructor(e = "Invalid parameters") {
		super(e), this.name = "InvalidParametersError";
	}
};
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/is-over-shard-threshold.js
async function Vf(e, t, n) {
	if (e.Data == null) throw Error("DagPB node had no data");
	let r = n.shardSplitThresholdBytes ?? 262144, i = n.shardSplitStrategy ?? "links-bytes";
	n.profile === "unixfs-v0-2015" && (i = "links-bytes");
	let a = E.unmarshal(e.Data);
	if (!a.isDirectory()) throw Error("Can only estimate the size of directories or shards");
	if (i !== "links-bytes" && i !== "block-bytes") throw new Bf(`Invalid shard split threshold "${i}"`);
	let o = 0;
	return a.type === "directory" ? o = i === "links-bytes" ? Hf(e) : Uf(a, e) : a.type === "hamt-sharded-directory" && (o = i === "links-bytes" ? await Wf(e, 0, r, t, n) : await Gf(e, Ya(a.mode, a.mtime), r, t, n)), o > r;
}
function Hf(e) {
	let t = 0;
	for (let n of e.Links) t += Ka(n.Name ?? ""), t += n.Hash.byteLength;
	return t;
}
function Uf(e, t) {
	let n = Ya(e.mode, e.mtime);
	for (let e of t.Links) n += qa(Ka(e.Name ?? ""), e.Hash.byteLength, Number(e.Tsize ?? 0));
	return n;
}
async function Wf(e, t, n, r, i) {
	if (t > n) return n;
	if (e.Data == null || !E.unmarshal(e.Data).isDirectory()) return t;
	let a = (2 ** (i.shardFanoutBits ?? 8) - 1).toString(16).length;
	for (let o of e.Links) {
		let e = o.Name ?? "";
		if (e = e.substring(a), t += Ka(e), t += o.Hash.bytes.byteLength, o.Hash.code === 112) {
			let e = b(await V(r.get(o.Hash, i)));
			t += await Wf(e, t, n, r, i);
		}
	}
	return t;
}
async function Gf(e, t, n, r, i) {
	if (t > n) return n;
	if (e.Data == null || !E.unmarshal(e.Data).isDirectory()) return t;
	let a = (2 ** (i.shardFanoutBits ?? 8) - 1).toString(16).length;
	for (let o of e.Links) {
		let e = o.Name ?? "";
		if (e = e.substring(a), t += qa(Ka(e), o.Hash.byteLength, Number(o.Tsize ?? 0)), o.Hash.code === 112) {
			let e = b(await V(r.get(o.Hash, i)));
			t += await Gf(e, t, n, r, i);
		}
	}
	return t;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/add-link.js
var Kf = W("helia:unixfs:components:utils:add-link");
async function qf(e, t, n, r) {
	if (e.node.Data == null) throw new j("Invalid parent passed to addLink");
	if (E.unmarshal(e.node.Data).type === "hamt-sharded-directory") return Kf("adding link to sharded directory"), Xf(e, t, n, r);
	Kf(`adding ${t.Name} (${t.Hash}) to regular directory`);
	let i = await Yf(e, t, n, r);
	if (await Vf(i.node, n, r)) {
		Kf("converting directory to sharded directory");
		let e = await Jf(i, n, r);
		i.cid = e.cid, i.node = b(await V(n.get(e.cid, r)));
	}
	return i;
}
var Jf = async (e, t, n) => {
	if (e.node.Data == null) throw new j("Invalid parent passed to convertToShardedDirectory");
	let r = E.unmarshal(e.node.Data), i = await Lf(t, e.node.Links.map((e) => ({
		name: e.Name ?? "",
		size: BigInt(e.Tsize ?? 0),
		cid: e.Hash
	})), {
		...n,
		mode: r.mode,
		mtime: r.mtime,
		cidVersion: e.cid.version
	});
	return Kf(`converted directory to sharded directory ${i.cid}`), i;
}, Yf = async (e, t, n, r) => {
	let i = e.node.Links.filter((e) => {
		let n = e.Name === t.Name;
		if (n && !r.allowOverwriting) throw new Ws();
		return !n;
	});
	if (i.push(t), e.node.Data == null) throw new Hs("Parent node with no data passed to addToDirectory");
	let a = E.unmarshal(e.node.Data), o;
	if (a.mtime != null) {
		let e = Date.now(), t = Math.floor(e / 1e3);
		a.mtime = {
			secs: BigInt(t),
			nsecs: (e - t * 1e3) * 1e3
		}, o = a.marshal();
	} else o = e.node.Data;
	e.node = v({
		Data: o,
		Links: i
	});
	let s = y(e.node), c = await Di.digest(s);
	r?.signal?.throwIfAborted();
	let l = T.create(e.cid.version, 112, c);
	return await n.put(l, s, r), {
		node: e.node,
		cid: l
	};
}, Xf = async (e, t, n, r) => {
	let { path: i, hash: a } = await zf(e.cid, t.Name, n, r), o = i[i.length - 1];
	if (o == null) throw Error("Invalid HAMT, could not generate path");
	let s = o.prefix, c = parseInt(s, 16);
	Kf("next prefix for %s is %s", t.Name, s);
	let l = `${s}${t.Name}`, u = o.node.Links.find((e) => (e.Name ?? "").startsWith(s)), d = s.length;
	if (u != null) {
		if (Kf("link %s was present in shard", l), u.Name === l) {
			if (!r.allowOverwriting) throw new Ws();
			Kf("overwriting %s in sub-shard", t.Name), o.node.Links = o.node.Links.filter((e) => e.Name !== l), o.node.Links.push({
				Name: l,
				Hash: t.Hash,
				Tsize: t.Tsize
			});
		} else if (u.Name?.length === d) throw Error("Existing link was sub-shard?!");
		else {
			Kf("prefix %s already exists, creating new sub-shard", s);
			let e = o.node.Links.findIndex((e) => e.Name?.startsWith(s)), n = o.node.Links.splice(e, 1)[0], c = (n.Name ?? "").substring(d), l = Tf(Nf)(Wi(c)), u = r.shardFanoutBits ?? 8;
			for (let e = 0; e < i.length; e++) await l.take(u), r?.signal?.throwIfAborted();
			for (;;) {
				let e = await l.take(u);
				r?.signal?.throwIfAborted();
				let o = If(e, u);
				n.Name = `${o}${c}`;
				let d = await a.take(u);
				r?.signal?.throwIfAborted();
				let f = If(d, u);
				if (o === f) {
					let e = new xo.default();
					e.set(d, !0), i.push({
						prefix: f,
						children: e,
						node: { Links: [] }
					});
					continue;
				}
				let p = new xo.default();
				p.set(d, !0), p.set(e, !0), i.push({
					prefix: s,
					children: p,
					node: { Links: [n, {
						Name: `${f}${t.Name}`,
						Hash: t.Hash,
						Tsize: t.Tsize
					}] }
				});
				break;
			}
		}
	} else Kf("link %s was not present in sub-shard", l), t.Name = l, o.node.Links.push(t), o.children.set(c, !0), Kf("adding %s to existing sub-shard", l);
	return Rf(i, n, r);
};
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/cid-to-directory.js
async function Zf(e, t, n = {}) {
	let r = await H(e, t, n);
	if (r.type !== "directory") throw new Js(`${e.toString()} was not a UnixFS directory`);
	return {
		cid: e,
		node: r.node
	};
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/cid-to-pblink.js
async function Qf(e, t, n, r) {
	let i = await H(e, n, r);
	if (i.type !== "directory" && i.type !== "file" && i.type !== "raw") throw new Vs(`${e.toString()} was not a UnixFS node`);
	return {
		Name: t,
		Tsize: i.node instanceof Uint8Array ? i.node.byteLength : $f(i.node),
		Hash: e
	};
}
function $f(e) {
	let t = e.Links.reduce((e, t) => e + (t.Tsize ?? 0), 0);
	return y(e).byteLength + t;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/resolve.js
var ep = W("helia:unixfs:components:utils:resolve");
async function tp(e, t, n, r) {
	if (t == null || t === "") return { cid: e };
	let i = await Ba(Qu(`/ipfs/${e}${t == null ? "" : `/${t}`}`, n, r));
	if (i.length === 0) throw new Gs("Could not find path in directory");
	return ep("resolved %s to %c", t, e), {
		cid: i[i.length - 1].cid,
		path: t,
		segments: i
	};
}
async function np(e, t, n, r) {
	if (t.segments == null || t.segments.length === 0) return e;
	let i = t.segments.pop();
	if (i == null) throw Error("Insufficient segments");
	i.cid = e, t.segments.reverse();
	for (let a of t.segments) {
		let [t, o] = await Promise.all([Zf(a.cid, n, r), Qf(i.cid, i.name, n, r)]);
		e = (await qf(t, o, n, {
			...r,
			allowOverwriting: !0,
			cidVersion: e.version
		})).cid, a.cid = e, i = a;
	}
	return e;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/cat.js
async function* rp(e, t, n = {}) {
	let r = await H((await tp(e, n.path, t, n)).cid, t, n);
	if (r.type !== "file" && r.type !== "raw") throw new qs();
	if (r.content == null) throw new Ks();
	yield* r.content(n);
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/chmod.js
var ip = W("helia:unixfs:chmod");
async function ap(e, t, n, r = {}) {
	let i = await tp(e, r.path, n, r);
	if (ip("chmod %c %d", i.cid, t), r.recursive === !0) {
		let a = await Od(async function* () {
			for await (let e of Yd(i.cid, n, r)) {
				let i, a = [], o = await H(e.cid, n, r);
				if (o.type === "raw") i = new E({
					type: "file",
					data: o.node
				});
				else if (o.type === "file" || o.type === "directory") i = o.unixfs, a = o.node.Links;
				else throw new Vs();
				i.mode = t;
				let s = {
					Data: i.marshal(),
					Links: a
				};
				yield {
					path: e.path,
					content: s
				};
			}
		}, (t) => Is(t, n, {
			...r,
			dagBuilder: async function* (t, n) {
				for await (let i of t) yield async function() {
					let t = i.content, a = y(t), o = await Pf(a, n, {
						...r,
						cidVersion: e.version
					});
					if (t.Data == null) throw new Hs(`${o} had no data`);
					let s = E.unmarshal(t.Data);
					return {
						cid: o,
						size: BigInt(a.length),
						path: i.path,
						unixfs: s
					};
				};
			}
		}), async (e) => zs(e));
		if (a == null) throw new Us(`Could not chmod ${i.cid.toString()}`);
		return np(a.cid, i, n, r);
	}
	let a = await V(n.get(i.cid, r)), o, s = [];
	if (i.cid.code === 85) o = new E({
		type: "file",
		data: a
	});
	else {
		let e = b(a);
		if (e.Data == null) throw new Hs(`${i.cid.toString()} had no data`);
		s = e.Links, o = E.unmarshal(e.Data);
	}
	o.mode = t;
	let c = y({
		Data: o.marshal(),
		Links: s
	}), l = await Di.digest(c), u = T.create(i.cid.version, 112, l);
	return await n.put(u, c), np(u, i, n, r);
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/cp.js
var op = W("helia:unixfs:cp");
async function sp(e, t, n, r, i = {}) {
	if (n.includes("/")) throw new j("Name must not have slashes");
	let [a, o] = await Promise.all([Zf(t, r, i), Qf(e, n, r, i)]);
	return op("Adding %c as \"%s\" to %c", e, n, t), (await qf(a, o, r, {
		allowOverwriting: i.force,
		cidVersion: t.version,
		...i
	})).cid;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/ls.js
async function* cp(e, t, n = {}) {
	let r = await H((await tp(e, n.path, t, n)).cid, t, n);
	r.type === "directory" ? yield* r.entries(n) : yield r;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/mkdir.js
var lp = W("helia:unixfs:mkdir");
async function up(e, t, n, r = {}) {
	if (t.includes("/")) throw new j("Path must not have slashes");
	if ((await H(e, n, r)).type !== "directory") throw new Js(`${e.toString()} was not a UnixFS directory`);
	lp("creating %s", t);
	let i = y({
		Data: new E({
			type: "directory",
			mode: r.mode,
			mtime: r.mtime
		}).marshal(),
		Links: []
	}), a = await Di.digest(i), o = T.create(r.cidVersion ?? 1, 112, a);
	await n.put(o, i);
	let [s, c] = await Promise.all([Zf(e, n, r), Qf(o, t, n, r)]);
	return lp("adding empty dir called %s to %c", t, e), (await qf(s, c, n, {
		...r,
		allowOverwriting: r.force
	})).cid;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/remove-link.js
var dp = W("helia:unixfs:utils:remove-link");
async function fp(e, t, n, r) {
	if (e.node.Data == null) throw new Hs("Parent node had no data");
	if (E.unmarshal(e.node.Data).type === "hamt-sharded-directory") {
		dp(`removing ${t} from sharded directory`);
		let i = await mp(e, t, n, r);
		return await Vf(i.node, n, r) ? i : (dp("converting shard to flat directory %c", e.cid), hp(i, n, r));
	}
	return dp(`removing link ${t} regular directory`), pp(e, t, n, r);
}
var pp = async (e, t, n, r) => {
	e.node.Links = e.node.Links.filter((e) => e.Name !== t);
	let i = await Pf(y(e.node), n, {
		...r,
		cidVersion: e.cid.version
	});
	return dp(`Updated regular directory ${i}`), {
		node: e.node,
		cid: i
	};
}, mp = async (e, t, n, r) => {
	let { path: i } = await zf(e.cid, t, n, r), a = i[i.length - 1];
	if (a == null) throw Error("Invalid HAMT, could not generate path");
	let o = (2 ** (r.shardFanoutBits ?? 8) - 1).toString(16).length, s = a.node.Links.filter((e) => (e.Name ?? "").substring(o) === t).map((e) => e.Name).pop();
	if (s == null) throw Error("File not found");
	let c = s.substring(0, o), l = parseInt(c, 16);
	if (a.node.Links = a.node.Links.filter((e) => e.Name !== s), a.children.unset(l), a.node.Links.length === 1) for (; i.length !== 1;) {
		let e = i[i.length - 1];
		if (e == null || e.node.Links.length > 1) break;
		i.pop();
		let t = i[i.length - 1];
		if (t == null) break;
		let n = e.node.Links[0];
		t.node.Links = t.node.Links.filter((e) => !(e.Name ?? "").startsWith(t.prefix)), t.node.Links.push({
			Hash: n.Hash,
			Name: `${t.prefix}${(n.Name ?? "").substring(o)}`,
			Tsize: n.Tsize
		});
	}
	return Rf(i, n, r);
}, hp = async (e, t, n) => {
	if (e.node.Data == null) throw new j("Invalid parent passed to convertToFlatDirectory");
	let r = { Links: [] }, i = await H(e.cid, t, n);
	if (i.type !== "directory") throw Error("Unexpected node type");
	for await (let e of i.entries()) {
		let i = 0, a = await H(e.cid, t, n);
		i = a.node instanceof Uint8Array ? a.node.byteLength : y(a.node).length, r.Links.push({
			Hash: e.cid,
			Name: e.name,
			Tsize: i
		});
	}
	let a = E.unmarshal(e.node.Data);
	return r.Data = new E({
		type: "directory",
		mode: a.mode,
		mtime: a.mtime
	}).marshal(), {
		cid: await Pf(y(v(r)), t, {
			codec: rn,
			cidVersion: e.cid.version,
			signal: n.signal
		}),
		node: r
	};
}, gp = W("helia:unixfs:rm");
async function _p(e, t, n, r = {}) {
	if (t.includes("/")) throw new j("Name must not have slashes");
	let i = await Zf(e, n, r);
	return gp("Removing %s from %c", t, e), (await fp(i, t, n, {
		...r,
		cidVersion: e.version
	})).cid;
}
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/equals.js
function vp(e, t) {
	if (e === t) return !0;
	if (e.byteLength !== t.byteLength) return !1;
	for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
// node_modules/.pnpm/@sindresorhus+fnv1a@3.1.0/node_modules/@sindresorhus/fnv1a/index.js
var yp = {
	32: 16777619n,
	64: 1099511628211n,
	128: 309485009821345068724781371n,
	256: 374144419156711147060143317175368453031918731002211n,
	512: 35835915874844867368919076489095108449946327955754392558399825615420669938882575126094039892345713852759n,
	1024: 5016456510113118655434598811035278955030765345404790744303017523831112055108147451509157692220295382716162651878526895249385292291816524375083746691371804094271873160484737966720260389217684476157468082573n
}, bp = {
	32: 2166136261n,
	64: 14695981039346656037n,
	128: 144066263297769815596495629667062367629n,
	256: 100029257958052580907070968620625704837092796014241193945225284501741471925557n,
	512: 9659303129496669498009435400716310466090418745672637896108374329434462657994582932197716438449813051892206539805784495328239340083876191928701583869517785n,
	1024: 14197795064947621068722070641403218320880622795441933960878474914617582723252296732303717722150864096521202355549365628174669108571814760471015076148029755969804077320157692458563003215304957150157403644460363550505412711285966361610267868082893823963790439336411086884584107735010676915n
}, xp = new globalThis.TextEncoder();
function Sp(e, t) {
	let n = yp[t], r = bp[t];
	for (let i = 0; i < e.length; i++) r ^= BigInt(e[i]), r = BigInt.asUintN(t, r * n);
	return r;
}
function Cp(e, t, n) {
	if (n.length === 0) throw Error("The `utf8Buffer` option must have a length greater than zero");
	let r = yp[t], i = bp[t], a = e;
	for (; a.length > 0;) {
		let e = xp.encodeInto(a, n);
		a = a.slice(e.read);
		for (let a = 0; a < e.written; a++) i ^= BigInt(n[a]), i = BigInt.asUintN(t, i * r);
	}
	return i;
}
function wp(e, { size: t = 32, utf8Buffer: n } = {}) {
	if (!yp[t]) throw Error("The `size` option must be one of 32, 64, 128, 256, 512, or 1024");
	if (typeof e == "string") {
		if (n) return Cp(e, t, n);
		e = xp.encode(e);
	}
	return Sp(e, t);
}
// node_modules/.pnpm/@libp2p+utils@7.4.5/node_modules/@libp2p/utils/dist/src/filters/hashes.js
var Tp = {
	hash: (e) => Number(wp(e, { size: 32 })),
	hashV: (e, t) => Ep(Tp.hash(e, t))
};
function Ep(e) {
	let t = e.toString(16);
	return t.length % 2 == 1 && (t = `0${t}`), cs(t, "base16");
}
var Dp = class {
	fp;
	h;
	seed;
	constructor(e, t, n, r = 2) {
		if (r > 64) throw TypeError("Invalid Fingerprint Size");
		let i = t.hashV(e, n), a = ns(r);
		for (let e = 0; e < a.length; e++) a[e] = i[e];
		a.length === 0 && (a[0] = 7), this.fp = a, this.h = t, this.seed = n;
	}
	hash() {
		return this.h.hash(this.fp, this.seed);
	}
	equals(e) {
		return e?.fp instanceof Uint8Array && vp(this.fp, e.fp);
	}
};
// node_modules/.pnpm/@libp2p+utils@7.4.5/node_modules/@libp2p/utils/dist/src/filters/utils.js
function Op(e, t) {
	return Math.floor(Math.random() * (t - e)) + e;
}
// node_modules/.pnpm/@libp2p+utils@7.4.5/node_modules/@libp2p/utils/dist/src/filters/bucket.js
var kp = class {
	contents;
	constructor(e) {
		this.contents = Array(e).fill(null);
	}
	has(e) {
		if (!(e instanceof Dp)) throw TypeError("Invalid Fingerprint");
		return this.contents.some((t) => e.equals(t));
	}
	add(e) {
		if (!(e instanceof Dp)) throw TypeError("Invalid Fingerprint");
		for (let t = 0; t < this.contents.length; t++) if (this.contents[t] == null) return this.contents[t] = e, !0;
		return !0;
	}
	swap(e) {
		if (!(e instanceof Dp)) throw TypeError("Invalid Fingerprint");
		let t = Op(0, this.contents.length - 1), n = this.contents[t];
		return this.contents[t] = e, n;
	}
	remove(e) {
		if (!(e instanceof Dp)) throw TypeError("Invalid Fingerprint");
		let t = this.contents.findIndex((t) => e.equals(t));
		return t > -1 && (this.contents[t] = null, !0);
	}
}, Ap = 500, jp = class {
	bucketSize;
	filterSize;
	fingerprintSize;
	buckets;
	count;
	hash;
	seed;
	constructor(e) {
		this.filterSize = e.filterSize, this.bucketSize = e.bucketSize ?? 4, this.fingerprintSize = e.fingerprintSize ?? 2, this.count = 0, this.buckets = [], this.hash = e.hash ?? Tp, this.seed = e.seed ?? Op(0, 1024);
	}
	add(e) {
		typeof e == "string" && (e = cs(e));
		let t = new Dp(e, this.hash, this.seed, this.fingerprintSize), n = this.hash.hash(e, this.seed) % this.filterSize, r = (n ^ t.hash()) % this.filterSize;
		if (this.buckets[n] ?? (this.buckets[n] = new kp(this.bucketSize)), this.buckets[r] ?? (this.buckets[r] = new kp(this.bucketSize)), this.buckets[n].add(t) || this.buckets[r].add(t)) return this.count++, !0;
		let i = [n, r], a = i[Op(0, i.length - 1)];
		this.buckets[a] ?? (this.buckets[a] = new kp(this.bucketSize));
		for (let e = 0; e < Ap; e++) {
			let e = this.buckets[a].swap(t);
			if (e != null && (a = (a ^ e.hash()) % this.filterSize, this.buckets[a] ?? (this.buckets[a] = new kp(this.bucketSize)), this.buckets[a].add(e))) return this.count++, !0;
		}
		return !1;
	}
	has(e) {
		typeof e == "string" && (e = cs(e));
		let t = new Dp(e, this.hash, this.seed, this.fingerprintSize), n = this.hash.hash(e, this.seed) % this.filterSize, r = this.buckets[n]?.has(t) ?? !1;
		if (r) return r;
		let i = (n ^ t.hash()) % this.filterSize;
		return this.buckets[i]?.has(t) ?? !1;
	}
	remove(e) {
		typeof e == "string" && (e = cs(e));
		let t = new Dp(e, this.hash, this.seed, this.fingerprintSize), n = this.hash.hash(e, this.seed) % this.filterSize, r = this.buckets[n]?.remove(t) ?? !1;
		if (r) return this.count--, r;
		let i = (n ^ t.hash()) % this.filterSize, a = this.buckets[i]?.remove(t) ?? !1;
		return a && this.count--, a;
	}
	get reliable() {
		return Math.floor(100 * (this.count / this.filterSize)) <= 90;
	}
}, Mp = class {
	filterSize;
	bucketSize;
	fingerprintSize;
	scale;
	filterSeries;
	hash;
	seed;
	constructor(e) {
		this.bucketSize = e.bucketSize ?? 4, this.filterSize = e.filterSize ?? (1 << 18) / this.bucketSize, this.fingerprintSize = e.fingerprintSize ?? 2, this.scale = e.scale ?? 2, this.hash = e.hash ?? Tp, this.seed = e.seed ?? Op(0, 1024), this.filterSeries = [new jp({
			filterSize: this.filterSize,
			bucketSize: this.bucketSize,
			fingerprintSize: this.fingerprintSize,
			hash: this.hash,
			seed: this.seed
		})];
	}
	add(e) {
		if (typeof e == "string" && (e = cs(e)), this.has(e)) return !0;
		let t = this.filterSeries.find((e) => e.reliable);
		return t ?? (t = new jp({
			filterSize: this.filterSize * this.scale ** +this.filterSeries.length,
			bucketSize: this.bucketSize,
			fingerprintSize: this.fingerprintSize,
			hash: this.hash,
			seed: this.seed
		}), this.filterSeries.push(t)), t.add(e);
	}
	has(e) {
		typeof e == "string" && (e = cs(e));
		for (let t = 0; t < this.filterSeries.length; t++) if (this.filterSeries[t].has(e)) return !0;
		return !1;
	}
	remove(e) {
		typeof e == "string" && (e = cs(e));
		for (let t = 0; t < this.filterSeries.length; t++) if (this.filterSeries[t].remove(e)) return !0;
		return !1;
	}
	get count() {
		return this.filterSeries.reduce((e, t) => e + t.count, 0);
	}
}, Np = /* @__PURE__ */ "Object.Uint8Array.RegExp.Date.Error.Map.Set.WeakMap.WeakSet.ArrayBuffer.SharedArrayBuffer.DataView.Promise.URL.HTMLElement.Int8Array.Uint8ClampedArray.Int16Array.Uint16Array.Int32Array.Uint32Array.Float32Array.Float64Array.BigInt64Array.BigUint64Array.Tagged".split(".");
function Pp(e) {
	if (e === null) return "null";
	if (e === void 0) return "undefined";
	if (e === !0 || e === !1) return "boolean";
	let t = typeof e;
	return t === "string" || t === "number" || t === "bigint" || t === "symbol" ? t : t === "function" ? "Function" : Array.isArray(e) ? "Array" : e instanceof Uint8Array ? "Uint8Array" : e.constructor === Object ? "Object" : Fp(e) || "Object";
}
function Fp(e) {
	let t = Object.prototype.toString.call(e).slice(8, -1);
	if (Np.includes(t)) return t;
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/token.js
var G = class {
	constructor(e, t, n) {
		this.major = e, this.majorEncoded = e << 5, this.name = t, this.terminal = n;
	}
	toString() {
		return `Type[${this.major}].${this.name}`;
	}
	compare(e) {
		return this.major < e.major ? -1 : +(this.major > e.major);
	}
	static equals(e, t) {
		return e === t || e.major === t.major && e.name === t.name;
	}
};
G.uint = new G(0, "uint", !0), G.negint = new G(1, "negint", !0), G.bytes = new G(2, "bytes", !0), G.string = new G(3, "string", !0), G.array = new G(4, "array", !1), G.map = new G(5, "map", !1), G.tag = new G(6, "tag", !1), G.float = new G(7, "float", !0), G.false = new G(7, "false", !0), G.true = new G(7, "true", !0), G.null = new G(7, "null", !0), G.undefined = new G(7, "undefined", !0), G.break = new G(7, "break", !0);
var K = class {
	constructor(e, t, n) {
		this.type = e, this.value = t, this.encodedLength = n, this.encodedBytes = void 0, this.byteValue = void 0;
	}
	toString() {
		return `Token[${this.type}].${this.value}`;
	}
}, Ip = globalThis.process && !globalThis.process.browser && globalThis.Buffer && typeof globalThis.Buffer.isBuffer == "function", Lp = new TextEncoder();
function Rp(e) {
	return Ip && globalThis.Buffer.isBuffer(e);
}
function zp(e) {
	return e instanceof Uint8Array ? Rp(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : e : Uint8Array.from(e);
}
var Bp = 24, Vp = 200, Hp = Ip ? (e) => e.length >= Bp ? globalThis.Buffer.from(e) : Jp(e) : (e) => e.length >= Vp ? Lp.encode(e) : Jp(e), Up = (e) => Uint8Array.from(e), Wp = Ip ? (e, t, n) => Rp(e) ? new Uint8Array(e.subarray(t, n)) : e.slice(t, n) : (e, t, n) => e.slice(t, n), Gp = Ip ? (e, t) => (e = e.map((e) => e instanceof Uint8Array ? e : globalThis.Buffer.from(e)), zp(globalThis.Buffer.concat(e, t))) : (e, t) => {
	let n = new Uint8Array(t), r = 0;
	for (let t of e) r + t.length > n.length && (t = t.subarray(0, n.length - r)), n.set(t, r), r += t.length;
	return n;
}, Kp = Ip ? (e) => globalThis.Buffer.allocUnsafe(e) : (e) => new Uint8Array(e);
function qp(e, t) {
	if (Rp(e) && Rp(t)) return e.compare(t);
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return e[n] < t[n] ? -1 : 1;
	return 0;
}
function Jp(e) {
	let t = [], n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r);
		i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = i >> 6 | 192, t[n++] = i & 63 | 128) : (i & 64512) == 55296 && r + 1 < e.length && (e.charCodeAt(r + 1) & 64512) == 56320 ? (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++r) & 1023), t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128) : (i >= 55296 && i <= 57343 && (i = 65533), t[n++] = i >> 12 | 224, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128);
	}
	return t;
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/bl.js
var Yp = 256, Xp = class {
	constructor(e = Yp) {
		this.chunkSize = e, this.cursor = 0, this.maxCursor = -1, this.chunks = [], this._initReuseChunk = null;
	}
	reset() {
		this.cursor = 0, this.maxCursor = -1, this.chunks.length && (this.chunks = []), this._initReuseChunk !== null && (this.chunks.push(this._initReuseChunk), this.maxCursor = this._initReuseChunk.length - 1);
	}
	pushByte(e) {
		let t = this.chunks[this.chunks.length - 1];
		this.cursor > this.maxCursor && (t = Kp(this.chunkSize), this.chunks.push(t), this.maxCursor += t.length, this._initReuseChunk === null && (this._initReuseChunk = t));
		let n = t.length - (this.maxCursor - this.cursor) - 1;
		t[n] = e, this.cursor++;
	}
	push(e) {
		let t = this.chunks[this.chunks.length - 1];
		if (this.cursor + e.length <= this.maxCursor + 1) {
			let n = t.length - (this.maxCursor - this.cursor) - 1;
			t.set(e, n);
		} else {
			if (t) {
				let e = t.length - (this.maxCursor - this.cursor) - 1;
				e < t.length && (this.chunks[this.chunks.length - 1] = t.subarray(0, e), this.maxCursor = this.cursor - 1);
			}
			e.length < 64 && e.length < this.chunkSize ? (t = Kp(this.chunkSize), this.chunks.push(t), this.maxCursor += t.length, this._initReuseChunk === null && (this._initReuseChunk = t), t.set(e, 0)) : (this.chunks.push(e), this.maxCursor += e.length);
		}
		this.cursor += e.length;
	}
	toBytes(e = !1) {
		let t;
		if (this.chunks.length === 1) {
			let n = this.chunks[0];
			e && this.cursor > n.length / 2 ? (t = this.cursor === n.length ? n : n.subarray(0, this.cursor), this._initReuseChunk = null, this.chunks = []) : t = Wp(n, 0, this.cursor);
		} else t = Gp(this.chunks, this.cursor);
		return e && this.reset(), t;
	}
}, Zp = class {
	constructor(e) {
		this.dest = e, this.cursor = 0, this.chunks = [e];
	}
	reset() {
		this.cursor = 0;
	}
	pushByte(e) {
		if (this.cursor >= this.dest.length) throw Error("write out of bounds, destination buffer is too small");
		this.dest[this.cursor++] = e;
	}
	push(e) {
		if (this.cursor + e.length > this.dest.length) throw Error("write out of bounds, destination buffer is too small");
		this.dest.set(e, this.cursor), this.cursor += e.length;
	}
	toBytes(e = !1) {
		let t = this.dest.subarray(0, this.cursor);
		return e && this.reset(), t;
	}
}, q = "CBOR decode error:", Qp = "CBOR encode error:";
function $p(e, t, n) {
	if (e.length - t < n) throw Error(`${q} not enough data for type`);
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/0uint.js
var J = [
	24,
	256,
	65536,
	4294967296,
	BigInt("18446744073709551616")
];
function em(e, t, n) {
	$p(e, t, 1);
	let r = e[t];
	if (n.strict === !0 && r < J[0]) throw Error(`${q} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function tm(e, t, n) {
	$p(e, t, 2);
	let r = e[t] << 8 | e[t + 1];
	if (n.strict === !0 && r < J[1]) throw Error(`${q} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function nm(e, t, n) {
	$p(e, t, 4);
	let r = e[t] * 16777216 + (e[t + 1] << 16) + (e[t + 2] << 8) + e[t + 3];
	if (n.strict === !0 && r < J[2]) throw Error(`${q} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function rm(e, t, n) {
	$p(e, t, 8);
	let r = e[t] * 16777216 + (e[t + 1] << 16) + (e[t + 2] << 8) + e[t + 3], i = e[t + 4] * 16777216 + (e[t + 5] << 16) + (e[t + 6] << 8) + e[t + 7], a = (BigInt(r) << BigInt(32)) + BigInt(i);
	if (n.strict === !0 && a < J[3]) throw Error(`${q} integer encoded in more bytes than necessary (strict decode)`);
	if (a <= 2 ** 53 - 1) return Number(a);
	if (n.allowBigInt === !0) return a;
	throw Error(`${q} integers outside of the safe integer range are not supported`);
}
function im(e, t, n, r) {
	return new K(G.uint, em(e, t + 1, r), 2);
}
function am(e, t, n, r) {
	return new K(G.uint, tm(e, t + 1, r), 3);
}
function om(e, t, n, r) {
	return new K(G.uint, nm(e, t + 1, r), 5);
}
function sm(e, t, n, r) {
	return new K(G.uint, rm(e, t + 1, r), 9);
}
function cm(e, t) {
	return Y(e, 0, t.value);
}
function Y(e, t, n) {
	if (n < J[0]) {
		let r = Number(n);
		e.pushByte(t | r);
	} else if (n < J[1]) {
		let r = Number(n);
		e.push([t | 24, r]);
	} else if (n < J[2]) {
		let r = Number(n);
		e.push([
			t | 25,
			r >>> 8,
			r & 255
		]);
	} else if (n < J[3]) {
		let r = Number(n);
		e.push([
			t | 26,
			r >>> 24 & 255,
			r >>> 16 & 255,
			r >>> 8 & 255,
			r & 255
		]);
	} else {
		let r = BigInt(n);
		if (r < J[4]) {
			let n = [
				t | 27,
				0,
				0,
				0,
				0,
				0,
				0,
				0
			], i = Number(r & BigInt(4294967295)), a = Number(r >> BigInt(32) & BigInt(4294967295));
			n[8] = i & 255, i >>= 8, n[7] = i & 255, i >>= 8, n[6] = i & 255, i >>= 8, n[5] = i & 255, n[4] = a & 255, a >>= 8, n[3] = a & 255, a >>= 8, n[2] = a & 255, a >>= 8, n[1] = a & 255, e.push(n);
		} else throw Error(`${q} encountered BigInt larger than allowable range`);
	}
}
cm.encodedSize = function(e) {
	return Y.encodedSize(e.value);
}, Y.encodedSize = function(e) {
	return e < J[0] ? 1 : e < J[1] ? 2 : e < J[2] ? 3 : e < J[3] ? 5 : 9;
}, cm.compareTokens = function(e, t) {
	return e.value < t.value ? -1 : +(e.value > t.value);
};
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/1negint.js
function lm(e, t, n, r) {
	return new K(G.negint, -1 - em(e, t + 1, r), 2);
}
function um(e, t, n, r) {
	return new K(G.negint, -1 - tm(e, t + 1, r), 3);
}
function dm(e, t, n, r) {
	return new K(G.negint, -1 - nm(e, t + 1, r), 5);
}
var fm = BigInt(-1), pm = BigInt(1);
function mm(e, t, n, r) {
	let i = rm(e, t + 1, r);
	if (typeof i != "bigint") {
		let e = -1 - i;
		if (e >= -(2 ** 53 - 1)) return new K(G.negint, e, 9);
	}
	if (r.allowBigInt !== !0) throw Error(`${q} integers outside of the safe integer range are not supported`);
	return new K(G.negint, fm - BigInt(i), 9);
}
function hm(e, t) {
	let n = t.value, r = typeof n == "bigint" ? n * fm - pm : n * -1 - 1;
	Y(e, t.type.majorEncoded, r);
}
hm.encodedSize = function(e) {
	let t = e.value, n = typeof t == "bigint" ? t * fm - pm : t * -1 - 1;
	return n < J[0] ? 1 : n < J[1] ? 2 : n < J[2] ? 3 : n < J[3] ? 5 : 9;
}, hm.compareTokens = function(e, t) {
	return e.value < t.value ? 1 : e.value > t.value ? -1 : 0;
};
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/2bytes.js
function gm(e, t, n, r) {
	$p(e, t, n + r);
	let i = e.slice(t + n, t + n + r);
	return new K(G.bytes, i, n + r);
}
function _m(e, t, n, r) {
	return gm(e, t, 1, n);
}
function vm(e, t, n, r) {
	return gm(e, t, 2, em(e, t + 1, r));
}
function ym(e, t, n, r) {
	return gm(e, t, 3, tm(e, t + 1, r));
}
function bm(e, t, n, r) {
	return gm(e, t, 5, nm(e, t + 1, r));
}
function xm(e, t, n, r) {
	let i = rm(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${q} 64-bit integer bytes lengths not supported`);
	return gm(e, t, 9, i);
}
function Sm(e) {
	return e.encodedBytes === void 0 && (e.encodedBytes = G.equals(e.type, G.string) ? Hp(e.value) : e.value), e.encodedBytes;
}
function Cm(e, t) {
	let n = Sm(t);
	Y(e, t.type.majorEncoded, n.length), e.push(n);
}
Cm.encodedSize = function(e) {
	let t = Sm(e);
	return Y.encodedSize(t.length) + t.length;
}, Cm.compareTokens = function(e, t) {
	return wm(Sm(e), Sm(t));
};
function wm(e, t) {
	return e.length < t.length ? -1 : e.length > t.length ? 1 : qp(e, t);
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/3string.js
var Tm = new TextDecoder("utf-8", { ignoreBOM: !0 }), Em = new TextDecoder("utf-8", {
	ignoreBOM: !0,
	fatal: !0
}), Dm = 32;
function Om(e, t, n, r) {
	if (n - t < Dm) {
		let i = "";
		for (let a = t; a < n; a++) {
			let o = e[a];
			if (o & 128) return r.strictUtf8 === !0 ? km(e, t, n) : Tm.decode(e.subarray(t, n));
			i += String.fromCharCode(o);
		}
		return i;
	}
	return r.strictUtf8 === !0 ? km(e, t, n) : Tm.decode(e.subarray(t, n));
}
function km(e, t, n) {
	try {
		return Em.decode(e.subarray(t, n));
	} catch {
		throw Error(`${q} invalid UTF-8 in text string`);
	}
}
function Am(e, t, n, r, i) {
	let a = n + r;
	$p(e, t, a);
	let o = new K(G.string, Om(e, t + n, t + a, i), a);
	return i.retainStringBytes === !0 && (o.byteValue = e.slice(t + n, t + a)), o;
}
function jm(e, t, n, r) {
	return Am(e, t, 1, n, r);
}
function Mm(e, t, n, r) {
	return Am(e, t, 2, em(e, t + 1, r), r);
}
function Nm(e, t, n, r) {
	return Am(e, t, 3, tm(e, t + 1, r), r);
}
function Pm(e, t, n, r) {
	return Am(e, t, 5, nm(e, t + 1, r), r);
}
function Fm(e, t, n, r) {
	let i = rm(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${q} 64-bit integer string lengths not supported`);
	return Am(e, t, 9, i, r);
}
var Im = Cm;
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/4array.js
function Lm(e, t, n, r) {
	return new K(G.array, r, n);
}
function Rm(e, t, n, r) {
	return Lm(e, t, 1, n);
}
function zm(e, t, n, r) {
	return Lm(e, t, 2, em(e, t + 1, r));
}
function Bm(e, t, n, r) {
	return Lm(e, t, 3, tm(e, t + 1, r));
}
function Vm(e, t, n, r) {
	return Lm(e, t, 5, nm(e, t + 1, r));
}
function Hm(e, t, n, r) {
	let i = rm(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${q} 64-bit integer array lengths not supported`);
	return Lm(e, t, 9, i);
}
function Um(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${q} indefinite length items not allowed`);
	return Lm(e, t, 1, Infinity);
}
function Wm(e, t) {
	Y(e, G.array.majorEncoded, t.value);
}
Wm.compareTokens = cm.compareTokens, Wm.encodedSize = function(e) {
	return Y.encodedSize(e.value);
};
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/5map.js
function Gm(e, t, n, r) {
	return new K(G.map, r, n);
}
function Km(e, t, n, r) {
	return Gm(e, t, 1, n);
}
function qm(e, t, n, r) {
	return Gm(e, t, 2, em(e, t + 1, r));
}
function Jm(e, t, n, r) {
	return Gm(e, t, 3, tm(e, t + 1, r));
}
function Ym(e, t, n, r) {
	return Gm(e, t, 5, nm(e, t + 1, r));
}
function Xm(e, t, n, r) {
	let i = rm(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${q} 64-bit integer map lengths not supported`);
	return Gm(e, t, 9, i);
}
function Zm(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${q} indefinite length items not allowed`);
	return Gm(e, t, 1, Infinity);
}
function Qm(e, t) {
	Y(e, G.map.majorEncoded, t.value);
}
Qm.compareTokens = cm.compareTokens, Qm.encodedSize = function(e) {
	return Y.encodedSize(e.value);
};
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/6tag.js
function $m(e, t, n, r) {
	return new K(G.tag, n, 1);
}
function eh(e, t, n, r) {
	return new K(G.tag, em(e, t + 1, r), 2);
}
function th(e, t, n, r) {
	return new K(G.tag, tm(e, t + 1, r), 3);
}
function nh(e, t, n, r) {
	return new K(G.tag, nm(e, t + 1, r), 5);
}
function rh(e, t, n, r) {
	return new K(G.tag, rm(e, t + 1, r), 9);
}
function ih(e, t) {
	Y(e, G.tag.majorEncoded, t.value);
}
ih.compareTokens = cm.compareTokens, ih.encodedSize = function(e) {
	return Y.encodedSize(e.value);
};
function ah(e, t, n, r) {
	if (r.allowUndefined === !1) throw Error(`${q} undefined values are not supported`);
	return r.coerceUndefinedToNull === !0 ? new K(G.null, null, 1) : new K(G.undefined, void 0, 1);
}
function oh(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${q} indefinite length items not allowed`);
	return new K(G.break, void 0, 1);
}
function sh(e, t, n) {
	if (n) {
		if (n.allowNaN === !1 && Number.isNaN(e)) throw Error(`${q} NaN values are not supported`);
		if (n.allowInfinity === !1 && (e === Infinity || e === -Infinity)) throw Error(`${q} Infinity values are not supported`);
	}
	return new K(G.float, e, t);
}
function ch(e, t, n, r) {
	return sh(mh(e, t + 1), 3, r);
}
function lh(e, t, n, r) {
	return sh(gh(e, t + 1), 5, r);
}
function uh(e, t, n, r) {
	return sh(vh(e, t + 1), 9, r);
}
function dh(e, t, n) {
	let r = t.value;
	if (r === !1) e.pushByte(G.float.majorEncoded | 20);
	else if (r === !0) e.pushByte(G.float.majorEncoded | 21);
	else if (r === null) e.pushByte(G.float.majorEncoded | 22);
	else if (r === void 0) e.pushByte(G.float.majorEncoded | 23);
	else {
		let t, i = !1;
		n && n.float64 === !0 || (ph(r), t = mh(Z, 1), r === t || Number.isNaN(r) ? (Z[0] = 249, e.push(Z.slice(0, 3)), i = !0) : (hh(r), t = gh(Z, 1), r === t && (Z[0] = 250, e.push(Z.slice(0, 5)), i = !0))), i || (_h(r), t = vh(Z, 1), Z[0] = 251, e.push(Z.slice(0, 9)));
	}
}
dh.encodedSize = function(e, t) {
	let n = e.value;
	if (n === !1 || n === !0 || n == null) return 1;
	if (!t || t.float64 !== !0) {
		ph(n);
		let e = mh(Z, 1);
		if (n === e || Number.isNaN(n)) return 3;
		if (hh(n), e = gh(Z, 1), n === e) return 5;
	}
	return 9;
};
var fh = /* @__PURE__ */ new ArrayBuffer(9), X = new DataView(fh, 1), Z = new Uint8Array(fh, 0);
function ph(e) {
	if (e === Infinity) X.setUint16(0, 31744, !1);
	else if (e === -Infinity) X.setUint16(0, 64512, !1);
	else if (Number.isNaN(e)) X.setUint16(0, 32256, !1);
	else {
		X.setFloat32(0, e);
		let t = X.getUint32(0), n = (t & 2139095040) >> 23, r = t & 8388607;
		if (n === 255) X.setUint16(0, 31744, !1);
		else if (n === 0) X.setUint16(0, (t & 2147483648) >> 16 | r >> 13, !1);
		else {
			let e = n - 127;
			e < -24 ? X.setUint16(0, 0) : e < -14 ? X.setUint16(0, (t & 2147483648) >> 16 | 1 << 24 + e, !1) : X.setUint16(0, (t & 2147483648) >> 16 | e + 15 << 10 | r >> 13, !1);
		}
	}
}
function mh(e, t) {
	if (e.length - t < 2) throw Error(`${q} not enough data for float16`);
	let n = (e[t] << 8) + e[t + 1];
	if (n === 31744) return Infinity;
	if (n === 64512) return -Infinity;
	if (n === 32256) return NaN;
	let r = n >> 10 & 31, i = n & 1023, a;
	return a = r === 0 ? i * 2 ** -24 : r === 31 ? i === 0 ? Infinity : NaN : (i + 1024) * 2 ** (r - 25), n & 32768 ? -a : a;
}
function hh(e) {
	X.setFloat32(0, e, !1);
}
function gh(e, t) {
	if (e.length - t < 4) throw Error(`${q} not enough data for float32`);
	let n = (e.byteOffset || 0) + t;
	return new DataView(e.buffer, n, 4).getFloat32(0, !1);
}
function _h(e) {
	X.setFloat64(0, e, !1);
}
function vh(e, t) {
	if (e.length - t < 8) throw Error(`${q} not enough data for float64`);
	let n = (e.byteOffset || 0) + t;
	return new DataView(e.buffer, n, 8).getFloat64(0, !1);
}
function yh(e, t) {
	let n = e.value;
	if (n === !1) return Uint8Array.of(G.float.majorEncoded | 20);
	if (n === !0) return Uint8Array.of(G.float.majorEncoded | 21);
	if (n === null) return Uint8Array.of(G.float.majorEncoded | 22);
	if (n === void 0) return Uint8Array.of(G.float.majorEncoded | 23);
	if (!t) {
		if (ph(n), n === mh(Z, 1) || Number.isNaN(n)) return Z[0] = 249, Z.slice(0, 3);
		if (hh(n), n === gh(Z, 1)) return Z[0] = 250, Z.slice(0, 5);
	}
	return _h(n), Z[0] = 251, Z.slice(0, 9);
}
function bh(e, t) {
	let n = e, r = t?.float64 === !0, i = r ? n._keyBytesFloat64 : n._keyBytes;
	if (i !== void 0) return i;
	let a = yh(e, r);
	return r ? n._keyBytesFloat64 = a : n._keyBytes = a, a;
}
dh.compareTokens = function(e, t, n) {
	let r = bh(e, n), i = bh(t, n);
	return r.length === i.length ? qp(r, i) : r.length < i.length ? -1 : 1;
};
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/jump.js
function Q(e, t, n) {
	throw Error(`${q} encountered invalid minor (${n}) for major ${e[t] >>> 5}`);
}
function xh(e) {
	return () => {
		throw Error(`${q} ${e}`);
	};
}
var $ = [];
for (let e = 0; e <= 23; e++) $[e] = Q;
$[24] = im, $[25] = am, $[26] = om, $[27] = sm, $[28] = Q, $[29] = Q, $[30] = Q, $[31] = Q;
for (let e = 32; e <= 55; e++) $[e] = Q;
$[56] = lm, $[57] = um, $[58] = dm, $[59] = mm, $[60] = Q, $[61] = Q, $[62] = Q, $[63] = Q;
for (let e = 64; e <= 87; e++) $[e] = _m;
$[88] = vm, $[89] = ym, $[90] = bm, $[91] = xm, $[92] = Q, $[93] = Q, $[94] = Q, $[95] = xh("indefinite length bytes/strings are not supported");
for (let e = 96; e <= 119; e++) $[e] = jm;
$[120] = Mm, $[121] = Nm, $[122] = Pm, $[123] = Fm, $[124] = Q, $[125] = Q, $[126] = Q, $[127] = xh("indefinite length bytes/strings are not supported");
for (let e = 128; e <= 151; e++) $[e] = Rm;
$[152] = zm, $[153] = Bm, $[154] = Vm, $[155] = Hm, $[156] = Q, $[157] = Q, $[158] = Q, $[159] = Um;
for (let e = 160; e <= 183; e++) $[e] = Km;
$[184] = qm, $[185] = Jm, $[186] = Ym, $[187] = Xm, $[188] = Q, $[189] = Q, $[190] = Q, $[191] = Zm;
for (let e = 192; e <= 215; e++) $[e] = $m;
$[216] = eh, $[217] = th, $[218] = nh, $[219] = rh, $[220] = Q, $[221] = Q, $[222] = Q, $[223] = Q;
for (let e = 224; e <= 243; e++) $[e] = xh("simple values are not supported");
$[244] = Q, $[245] = Q, $[246] = Q, $[247] = ah, $[248] = xh("simple values are not supported"), $[249] = ch, $[250] = lh, $[251] = uh, $[252] = Q, $[253] = Q, $[254] = Q, $[255] = oh;
var Sh = [];
for (let e = 0; e < 24; e++) Sh[e] = new K(G.uint, e, 1);
for (let e = -1; e >= -24; e--) Sh[31 - e] = new K(G.negint, e, 1);
Sh[64] = new K(G.bytes, /* @__PURE__ */ new Uint8Array(), 1), Sh[96] = new K(G.string, "", 1), Sh[128] = new K(G.array, 0, 1), Sh[160] = new K(G.map, 0, 1), Sh[244] = new K(G.false, !1, 1), Sh[245] = new K(G.true, !0, 1), Sh[246] = new K(G.null, null, 1);
function Ch(e) {
	switch (e.type) {
		case G.false: return Up([244]);
		case G.true: return Up([245]);
		case G.null: return Up([246]);
		case G.bytes: return e.value.length ? void 0 : Up([64]);
		case G.string: return e.value === "" ? Up([96]) : void 0;
		case G.array: return e.value === 0 ? Up([128]) : void 0;
		case G.map: return e.value === 0 ? Up([160]) : void 0;
		case G.uint: return e.value < 24 ? Up([Number(e.value)]) : void 0;
		case G.negint: if (e.value >= -24) return Up([31 - Number(e.value)]);
	}
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/encode.js
var wh = {
	float64: !1,
	mapSorter: Fh,
	quickEncodeToken: Ch
}, Th = Object.freeze({
	mapSorter: Ih,
	quickEncodeToken: Ch
});
function Eh() {
	let e = [];
	return e[G.uint.major] = cm, e[G.negint.major] = hm, e[G.bytes.major] = Cm, e[G.string.major] = Im, e[G.array.major] = Wm, e[G.map.major] = Qm, e[G.tag.major] = ih, e[G.float.major] = dh, e;
}
var Dh = Eh(), Oh = new Xp(), kh = !1, Ah = class e {
	constructor(e, t) {
		this.obj = e, this.parent = t;
	}
	includes(e) {
		let t = this;
		do
			if (t.obj === e) return !0;
		while (t = t.parent);
		return !1;
	}
	static createCheck(t, n) {
		if (t && t.includes(n)) throw Error(`${Qp} object contains circular references`);
		return new e(n, t);
	}
}, jh = {
	null: new K(G.null, null),
	undefined: new K(G.undefined, void 0),
	true: new K(G.true, !0),
	false: new K(G.false, !1),
	emptyArray: new K(G.array, 0),
	emptyMap: new K(G.map, 0)
}, Mh = {
	number(e, t, n, r) {
		return !Number.isInteger(e) || !Number.isSafeInteger(e) ? new K(G.float, e) : e >= 0 ? new K(G.uint, e) : new K(G.negint, e);
	},
	bigint(e, t, n, r) {
		return e >= BigInt(0) ? new K(G.uint, e) : new K(G.negint, e);
	},
	Uint8Array(e, t, n, r) {
		return new K(G.bytes, e);
	},
	string(e, t, n, r) {
		return new K(G.string, e);
	},
	boolean(e, t, n, r) {
		return e ? jh.true : jh.false;
	},
	null(e, t, n, r) {
		return jh.null;
	},
	undefined(e, t, n, r) {
		return jh.undefined;
	},
	ArrayBuffer(e, t, n, r) {
		return new K(G.bytes, new Uint8Array(e));
	},
	DataView(e, t, n, r) {
		return new K(G.bytes, new Uint8Array(e.buffer, e.byteOffset, e.byteLength));
	},
	Array(e, t, n, r) {
		if (!e.length) return n.addBreakTokens === !0 ? [jh.emptyArray, new K(G.break)] : jh.emptyArray;
		r = Ah.createCheck(r, e);
		let i = [], a = 0;
		for (let t of e) i[a++] = Nh(t, n, r);
		return n.addBreakTokens ? [
			new K(G.array, e.length),
			i,
			new K(G.break)
		] : [new K(G.array, e.length), i];
	},
	Object(e, t, n, r) {
		let i = t !== "Object", a = i ? e.keys() : Object.keys(e), o = i ? e.size : a.length, s;
		if (o) {
			s = Array(o), r = Ah.createCheck(r, e);
			let t = !i && n.ignoreUndefinedProperties, c = 0;
			for (let o of a) {
				let a = i ? e.get(o) : e[o];
				t && a === void 0 || (s[c++] = [Nh(o, n, r), Nh(a, n, r)]);
			}
			c < o && (s.length = c);
		}
		return s?.length ? (Ph(s, n), n.addBreakTokens ? [
			new K(G.map, s.length),
			s,
			new K(G.break)
		] : [new K(G.map, s.length), s]) : n.addBreakTokens === !0 ? [jh.emptyMap, new K(G.break)] : jh.emptyMap;
	},
	Tagged(e, t, n, r) {
		return [new K(G.tag, e.tag), Nh(e.value, n, r)];
	}
};
Mh.Map = Mh.Object, Mh.Buffer = Mh.Uint8Array;
for (let e of "Uint8Clamped Uint16 Uint32 Int8 Int16 Int32 BigUint64 BigInt64 Float32 Float64".split(" ")) Mh[`${e}Array`] = Mh.DataView;
function Nh(e, t = {}, n) {
	let r = Pp(e), i = t && t.typeEncoders && t.typeEncoders[r] || Mh[r];
	if (typeof i == "function") {
		let a = i(e, r, t, n);
		if (a != null) return a;
	}
	let a = Mh[r];
	if (!a) throw Error(`${Qp} unsupported type: ${r}`);
	return a(e, r, t, n);
}
function Ph(e, t) {
	let n = t.mapSorter;
	n && e.sort((e, r) => n(e, r, t));
}
function Fh(e, t, n) {
	let r = Array.isArray(e[0]) ? e[0][0] : e[0], i = Array.isArray(t[0]) ? t[0][0] : t[0];
	if (r.type.major !== i.type.major) return r.type.compare(i.type);
	let a = Dh[r.type.major].compareTokens(r, i, n);
	return a === 0 && console.warn("WARNING: complex key types used, CBOR key sorting guarantees are gone"), a;
}
function Ih(e, t) {
	if (e[0] instanceof K && t[0] instanceof K) {
		let n = e[0], r = t[0];
		return n._keyBytes ||= Lh(n.value), r._keyBytes ||= Lh(r.value), qp(n._keyBytes, r._keyBytes);
	}
	throw Error("rfc8949MapSorter: complex key types are not supported yet");
}
function Lh(e) {
	return tg(e, Dh, Th);
}
function Rh(e, t, n, r) {
	if (Array.isArray(t)) for (let i of t) Rh(e, i, n, r);
	else n[t.type.major](e, t, r);
}
var zh = G.uint.majorEncoded, Bh = G.negint.majorEncoded, Vh = G.bytes.majorEncoded, Hh = G.string.majorEncoded, Uh = G.array.majorEncoded, Wh = G.map.majorEncoded, Gh = G.float.majorEncoded | 20, Kh = G.float.majorEncoded | 21, qh = G.float.majorEncoded | 22, Jh = G.float.majorEncoded | 23, Yh = BigInt(-1), Xh = BigInt(1);
function Zh(e, t, n) {
	n < 24 ? e.pushByte(t | Number(n)) : Y(e, t, n);
}
function Qh(e) {
	return e.addBreakTokens !== !0;
}
function $h(e, t, n, r, i) {
	let a = n === "Map", o = a ? t.keys() : Object.keys(t), s = a ? t.size : o.length;
	if (!s) {
		e.pushByte(Wh);
		return;
	}
	i = Ah.createCheck(i, t);
	let c = !a && r.ignoreUndefinedProperties, l = Array(s), u = 0;
	for (let e of o) {
		let n = a ? t.get(e) : t[e];
		c && n === void 0 || (l[u++] = [Nh(e, r, i), n]);
	}
	if (u === 0) e.pushByte(Wh);
	else {
		u < s && (l.length = u), l.sort((e, t) => Fh(e, t, r)), Zh(e, Wh, u);
		for (let [t, n] of l) Rh(e, t, Dh, r), eg(e, n, r, i);
	}
}
function eg(e, t, n, r) {
	let i = Pp(t), a = n.typeEncoders && n.typeEncoders[i];
	if (a) {
		let o = a(t, i, n, r);
		if (o != null) {
			Rh(e, o, Dh, n);
			return;
		}
	}
	switch (i) {
		case "null":
			e.pushByte(qh);
			return;
		case "undefined":
			e.pushByte(Jh);
			return;
		case "boolean":
			e.pushByte(t ? Kh : Gh);
			return;
		case "number":
			!Number.isInteger(t) || !Number.isSafeInteger(t) ? dh(e, new K(G.float, t), n) : t >= 0 ? Zh(e, zh, t) : Zh(e, Bh, t * -1 - 1);
			return;
		case "bigint":
			t >= BigInt(0) ? Zh(e, zh, t) : Zh(e, Bh, t * Yh - Xh);
			return;
		case "string": {
			let n = Hp(t);
			Zh(e, Hh, n.length), e.push(n);
			return;
		}
		case "Uint8Array":
			Zh(e, Vh, t.length), e.push(t);
			return;
		case "Array":
			if (!t.length) {
				e.pushByte(Uh);
				return;
			}
			r = Ah.createCheck(r, t), Zh(e, Uh, t.length);
			for (let i of t) eg(e, i, n, r);
			return;
		case "Object":
		case "Map":
			n.mapSorter === Fh ? $h(e, t, i, n, r) : Rh(e, Mh.Object(t, i, n, r), Dh, n);
			return;
		default: {
			let a = Mh[i];
			if (!a) throw Error(`${Qp} unsupported type: ${i}`);
			Rh(e, a(t, i, n, r), Dh, n);
		}
	}
}
function tg(e, t, n, r) {
	let i = r instanceof Uint8Array, a = i ? new Zp(r) : kh ? new Xp() : Oh, o = Nh(e, n);
	if (!Array.isArray(o) && n.quickEncodeToken) {
		let e = n.quickEncodeToken(o);
		if (e) return i ? (a.push(e), a.toBytes()) : e;
		let r = t[o.type.major];
		if (r.encodedSize) {
			let e = r.encodedSize(o, n);
			if (i || (a = new Xp(e)), r(a, o, n), a.chunks.length !== 1) throw Error(`Unexpected error: pre-calculated length for ${o} was wrong`);
			return i ? a.toBytes() : zp(a.chunks[0]);
		}
	}
	return a.reset(), Rh(a, o, t, n), a.toBytes(!0);
}
function ng(e, t) {
	if (t = Object.assign({}, wh, t), Qh(t)) {
		if (kh) {
			let n = new Xp();
			return eg(n, e, t, void 0), n.toBytes();
		}
		kh = !0;
		try {
			return Oh.reset(), eg(Oh, e, t, void 0), Oh.toBytes(!0);
		} finally {
			kh = !1;
		}
	}
	return tg(e, Dh, t);
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/decode.js
var rg = {
	strict: !1,
	allowIndefinite: !0,
	allowUndefined: !0,
	allowBigInt: !0
}, ig = class {
	constructor(e, t = {}) {
		this._pos = 0, this.data = e, this.options = t;
	}
	pos() {
		return this._pos;
	}
	done() {
		return this._pos >= this.data.length;
	}
	next() {
		let e = this.data[this._pos], t = Sh[e];
		if (t === void 0) {
			let n = $[e];
			if (!n) throw Error(e === void 0 ? `${q} not enough data` : `${q} no decoder for major type ${e >>> 5} (byte 0x${e.toString(16).padStart(2, "0")})`);
			let r = e & 31;
			t = n(this.data, this._pos, r, this.options);
		}
		return this._pos += t.encodedLength, t;
	}
}, ag = Symbol.for("DONE"), og = Symbol.for("BREAK");
function sg(e, t, n) {
	let r = [];
	for (let i = 0; i < e.value; i++) {
		let a = dg(t, n);
		if (a === og) {
			if (e.value === Infinity) break;
			throw Error(`${q} got unexpected break to lengthed array`);
		}
		if (a === ag) throw Error(`${q} found array but not enough entries (got ${i}, expected ${e.value})`);
		r[i] = a;
	}
	return r;
}
function cg(e, t, n) {
	let r = n.useMaps === !0, i = n.rejectDuplicateMapKeys === !0, a = r ? void 0 : {}, o = r ? /* @__PURE__ */ new Map() : void 0;
	for (let s = 0; s < e.value; s++) {
		let c = dg(t, n);
		if (c === og) {
			if (e.value === Infinity) break;
			throw Error(`${q} got unexpected break to lengthed map`);
		}
		if (c === ag) throw Error(`${q} found map but not enough entries (got ${s} [no key], expected ${e.value})`);
		if (!r && typeof c != "string") throw Error(`${q} non-string keys not supported (got ${typeof c})`);
		if (i && (r && o.has(c) || !r && Object.hasOwn(a, c))) throw Error(`${q} found repeat map key "${c}"`);
		let l = dg(t, n);
		if (l === ag) throw Error(`${q} found map but not enough entries (got ${s} [no value], expected ${e.value})`);
		if (l === og) throw Error(`${q} got unexpected break to map value`);
		r ? o.set(c, l) : c === "__proto__" ? Object.defineProperty(a, c, {
			value: l,
			configurable: !0,
			enumerable: !0,
			writable: !0
		}) : a[c] = l;
	}
	return r ? o : a;
}
function* lg(e, t, n) {
	for (let r = 0; r < e.value; r++) {
		let i = dg(t, n);
		if (i === og) {
			if (e.value === Infinity) break;
			throw Error(`${q} got unexpected break to lengthed map`);
		}
		if (i === ag) throw Error(`${q} found map but not enough entries (got ${r} [no key], expected ${e.value})`);
		let a = dg(t, n);
		if (a === ag) throw Error(`${q} found map but not enough entries (got ${r} [no value], expected ${e.value})`);
		if (a === og) throw Error(`${q} got unexpected break to map value`);
		yield [i, a];
	}
}
function ug(e, t) {
	let n = function() {
		if (n._called) throw Error(`${q} tag decode() may only be called once`);
		n._called = !0;
		let r = dg(e, t);
		if (r === ag) throw Error(`${q} tag content missing`);
		if (r === og) throw Error(`${q} got unexpected break in tag content`);
		return r;
	};
	return n.entries = function() {
		if (n._called) throw Error(`${q} tag decode() may only be called once`);
		if (n._called = !0, e.done()) throw Error(`${q} tag content missing`);
		let r = e.next();
		if (!G.equals(r.type, G.map)) throw Error(`${q} entries() requires map content, got ${r.type.name}`);
		let i = [];
		for (let n of lg(r, e, t)) i.push(n);
		return i;
	}, n._called = !1, n;
}
function dg(e, t) {
	if (e.done()) return ag;
	let n = e.next();
	if (G.equals(n.type, G.break)) return og;
	if (n.type.terminal) return n.value;
	if (G.equals(n.type, G.array)) return sg(n, e, t);
	if (G.equals(n.type, G.map)) return cg(n, e, t);
	if (G.equals(n.type, G.tag)) {
		if (t.tags && typeof t.tags[n.value] == "function") {
			let r = ug(e, t), i = t.tags[n.value](r);
			if (!r._called) throw Error(`${q} tag decoder must call decode() or entries()`);
			return i;
		}
		throw Error(`${q} tag not supported (${n.value})`);
	}
	throw Error("unsupported");
}
function fg(e, t) {
	if (!(e instanceof Uint8Array)) throw Error(`${q} data to decode must be a Uint8Array`);
	t = Object.assign({}, rg, t);
	let n = zp(e), r = t.tokenizer || new ig(n, t), i = dg(r, t);
	if (i === ag) throw Error(`${q} did not find any content to decode`);
	if (i === og) throw Error(`${q} got unexpected break`);
	return [i, e.subarray(r.pos())];
}
function pg(e, t) {
	let [n, r] = fg(e, t);
	if (r.length > 0) throw Error(`${q} too many terminals, data makes no sense`);
	return n;
}
Object.defineProperty(class e {
	constructor(e, t) {
		if (typeof e != "number" || !Number.isInteger(e) || e < 0) throw TypeError("Tagged: tag must be a non-negative integer");
		this.tag = e, this.value = t;
	}
	static decoder(t) {
		return (n) => new e(t, n());
	}
	static preserve(...t) {
		let n = {};
		for (let r of t) n[r] = e.decoder(r);
		return n;
	}
}.prototype, Symbol.toStringTag, { value: "Tagged" });
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/stat.js
var mg = 1877, hg = 1604, gg = W("helia:unixfs:stat");
async function _g(e, t, n = {}) {
	let r = await tp(e, n.path, t, n);
	gg("stat %c", r.cid);
	let i = await H(r.cid, t, n);
	if (i.type === "raw") return n.extended === !0 ? xg(i) : bg(i);
	if (i.type === "file" || i.type === "directory") return n.extended === !0 ? yg(i, t, n.filter ?? new Mp({ filterSize: 1024 }), n) : vg(i);
	throw new Vs();
}
function vg(e) {
	return {
		type: e.type,
		cid: e.cid,
		unixfs: e.unixfs,
		mode: e.unixfs.mode ?? (e.unixfs.isDirectory() ? mg : hg),
		mtime: e.unixfs.mtime,
		size: e.unixfs.fileSize()
	};
}
async function yg(e, t, n, r) {
	let i = await Sg(e.cid, t, !1, n, r);
	return {
		type: e.type,
		cid: e.cid,
		unixfs: e.unixfs,
		size: e.unixfs.isDirectory() ? i.dirSize : e.unixfs.fileSize(),
		mode: e.unixfs.mode ?? (e.unixfs.isDirectory() ? mg : hg),
		mtime: e.unixfs.mtime,
		localSize: i.localSize,
		dagSize: i.dagSize,
		deduplicatedDagSize: i.deduplicatedDagSize,
		blocks: i.blocks,
		uniqueBlocks: i.uniqueBlocks
	};
}
function bg(e) {
	return {
		type: e.type,
		cid: e.cid,
		unixfs: void 0,
		mode: hg,
		mtime: void 0,
		size: BigInt(e.node.byteLength)
	};
}
function xg(e) {
	return {
		type: e.type,
		cid: e.cid,
		unixfs: void 0,
		mode: hg,
		mtime: void 0,
		size: BigInt(e.node.byteLength),
		localSize: BigInt(e.node.byteLength),
		dagSize: BigInt(e.node.byteLength),
		deduplicatedDagSize: BigInt(e.node.byteLength),
		blocks: 1n,
		uniqueBlocks: 1n
	};
}
async function Sg(e, t, n, r, i) {
	let a = {
		dirSize: 0n,
		localSize: 0n,
		dagSize: 0n,
		deduplicatedDagSize: 0n,
		blocks: 0n,
		uniqueBlocks: 0n
	};
	try {
		let o = r.has(e.bytes);
		r.add(e.bytes);
		let s = await V(t.get(e, i));
		if (a.blocks++, a.dagSize += BigInt(s.byteLength), o || (a.uniqueBlocks++, a.deduplicatedDagSize += BigInt(s.byteLength)), e.code === 85) a.localSize += BigInt(s.byteLength), n && (a.dirSize += BigInt(s.byteLength));
		else if (e.code === 112) {
			let o = b(s), c;
			if (o.Data != null && (c = E.unmarshal(o.Data)), o.Links.length > 0) {
				for (let e of o.Links) {
					let n = await Sg(e.Hash, t, Cg(e, c), r, i);
					a.localSize += n.localSize, a.dagSize += n.dagSize, a.deduplicatedDagSize += n.deduplicatedDagSize, a.blocks += n.blocks, a.uniqueBlocks += n.uniqueBlocks, a.dirSize += n.dirSize;
				}
				n && c != null && (a.dirSize += c.fileSize());
			} else {
				if (c == null) throw new Hs(`PBNode ${e.toString()} had no data`);
				c.data != null && (a.localSize += BigInt(c.data.byteLength ?? 0)), n && (a.dirSize += c.fileSize());
			}
		} else throw new Us(`${e.toString()} was neither DAG_PB nor RAW`);
	} catch (e) {
		if (e.name !== "NotFoundError" && e.name !== "BlockNotFoundWhileOfflineError" || i.offline !== !0) throw e;
	}
	return a;
}
function Cg(e, t) {
	if (t == null) return !1;
	let n = e.Name;
	return n == null ? !1 : t.type === "directory" || t.type === "hamt-sharded-directory" && n.length > 2;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/touch.js
var wg = W("helia:unixfs:touch");
async function Tg(e, t, n = {}) {
	let r = await tp(e, n.path, t, n), i = n.mtime ?? {
		secs: BigInt(Math.round(Date.now() / 1e3)),
		nsecs: 0
	};
	if (wg("touch %c %o", r.cid, i), n.recursive) {
		let a = await Od(async function* () {
			for await (let e of Yd(r.cid, t)) {
				let r, a, o = await H(e.cid, t, n);
				if (o.type === "raw") r = new E({ data: o.node }), a = [];
				else if (o.type === "file" || o.type === "directory") r = o.unixfs, a = o.node.Links;
				else throw new Vs();
				r.mtime = i;
				let s = {
					Data: r.marshal(),
					Links: a
				};
				yield {
					path: e.path,
					content: s
				};
			}
		}, (r) => Is(r, t, {
			...n,
			dagBuilder: async function* (t, r) {
				for await (let i of t) yield async function() {
					let t = i.content, a = y(t), o = await Pf(a, r, {
						...n,
						cidVersion: e.version
					});
					if (t.Data == null) throw new Hs(`${o} had no data`);
					let s = E.unmarshal(t.Data);
					return {
						cid: o,
						size: BigInt(a.length),
						path: i.path,
						unixfs: s
					};
				};
			}
		}), async (e) => zs(e));
		if (a == null) throw new Us(`Could not chmod ${r.cid.toString()}`);
		return np(a.cid, r, t, n);
	}
	let a = await V(t.get(r.cid, n)), o, s = [];
	if (r.cid.code === 85) o = new E({ data: a });
	else {
		let e = b(a);
		if (s = e.Links, e.Data == null) throw new Hs(`${r.cid.toString()} had no data`);
		o = E.unmarshal(e.Data);
	}
	o.mtime = i;
	let c = y({
		Data: o.marshal(),
		Links: s
	}), l = await Di.digest(c), u = T.create(r.cid.version, 112, l);
	return await t.put(u, c), np(u, r, t, n);
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/unixfs.js
var Eg = class {
	components;
	constructor(e) {
		this.components = e;
	}
	async *addAll(e, t = {}) {
		yield* Xs(e, this.components.blockstore, t);
	}
	async addBytes(e, t = {}) {
		return Zs(e, this.components.blockstore, t);
	}
	async addByteStream(e, t = {}) {
		return Qs(e, this.components.blockstore, t);
	}
	async addFile(e, t = {}) {
		return $s(e, this.components.blockstore, t);
	}
	async addDirectory(e = {}, t = {}) {
		return ec(e, this.components.blockstore, t);
	}
	async *cat(e, t = {}) {
		yield* rp(e, this.components.blockstore, t);
	}
	async chmod(e, t, n = {}) {
		return ap(e, t, this.components.blockstore, n);
	}
	async cp(e, t, n, r = {}) {
		return sp(e, t, n, this.components.blockstore, r);
	}
	async *ls(e, t = {}) {
		yield* cp(e, this.components.blockstore, t);
	}
	async mkdir(e, t, n = {}) {
		return up(e, t, this.components.blockstore, n);
	}
	async rm(e, t, n = {}) {
		return _p(e, t, this.components.blockstore, n);
	}
	async stat(e, t = {}) {
		return _g(e, this.components.blockstore, t);
	}
	async touch(e, t = {}) {
		return Tg(e, this.components.blockstore, t);
	}
};
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/index.js
function Dg(e) {
	return new Eg(e);
}
// node_modules/.pnpm/@ipld+dag-cbor@10.0.2/node_modules/@ipld/dag-cbor/src/index.js
var Og = 42;
function kg(e) {
	return e instanceof ArrayBuffer ? new Uint8Array(e, 0, e.byteLength) : e;
}
function Ag(e) {
	if (e.asCID !== e && e["/"] !== e.bytes) return null;
	let t = xt.asCID(e);
	/* c8 ignore next 4 */
	if (!t) return null;
	let n = new Uint8Array(t.bytes.byteLength + 1);
	return n.set(t.bytes, 1), [new K(G.tag, Og), new K(G.bytes, n)];
}
function jg() {
	throw Error("`undefined` is not supported by the IPLD Data Model and cannot be encoded");
}
function Mg(e) {
	if (Number.isNaN(e)) throw Error("`NaN` is not supported by the IPLD Data Model and cannot be encoded");
	if (e === Infinity || e === -Infinity) throw Error("`Infinity` and `-Infinity` is not supported by the IPLD Data Model and cannot be encoded");
	return null;
}
function Ng(e) {
	for (let t of e.keys()) if (typeof t != "string" || t.length === 0) throw Error("Non-string Map keys are not supported by the IPLD Data Model and cannot be encoded");
	return null;
}
var Pg = {
	float64: !0,
	typeEncoders: {
		Map: Ng,
		Object: Ag,
		undefined: jg,
		number: Mg
	}
};
({ ...Pg }), { ...Pg.typeEncoders };
function Fg(e) {
	let t = e();
	if (t[0] !== 0) throw Error("Invalid CID for CBOR tag 42; expected leading 0x00");
	return xt.decode(t.subarray(1));
}
var Ig = {
	allowIndefinite: !1,
	coerceUndefinedToNull: !0,
	allowNaN: !1,
	allowInfinity: !1,
	allowBigInt: !0,
	strict: !0,
	useMaps: !1,
	rejectDuplicateMapKeys: !0,
	tags: { [Og]: Fg }
};
({ ...Ig }), { ...Ig.tags };
var Lg = (e) => ng(e, Pg), Rg = (e) => pg(kg(e), Ig), zg = /* @__PURE__ */ o(((e, t) => {
	t.exports = a;
	var n = 128, r = -128, i = 2 ** 31;
	function a(e, t, o) {
		if (2 ** 53 - 1 && e > 2 ** 53 - 1) throw a.bytes = 0, RangeError("Could not encode varint");
		t ||= [], o ||= 0;
		for (var s = o; e >= i;) t[o++] = e & 255 | n, e /= 128;
		for (; e & r;) t[o++] = e & 255 | n, e >>>= 7;
		return t[o] = e | 0, a.bytes = o - s + 1, t;
	}
})), Bg = /* @__PURE__ */ o(((e, t) => {
	t.exports = i;
	var n = 128, r = 127;
	function i(e, t) {
		var a = 0, t = t || 0, o = 0, s = t, c, l = e.length;
		do {
			if (s >= l || o > 49) throw i.bytes = 0, RangeError("Could not decode varint");
			c = e[s++], a += o < 28 ? (c & r) << o : (c & r) * 2 ** o, o += 7;
		} while (c >= n);
		return i.bytes = s - t, a;
	}
})), Vg = /* @__PURE__ */ o(((e, t) => {
	var n = 2 ** 14, r = 2 ** 21, i = 2 ** 28, a = 2 ** 35, o = 2 ** 42, s = 2 ** 49, c = 2 ** 56, l = 2 ** 63;
	t.exports = function(e) {
		return e < 128 ? 1 : e < n ? 2 : e < r ? 3 : e < i ? 4 : e < a ? 5 : e < o ? 6 : e < s ? 7 : e < c ? 8 : e < l ? 9 : 10;
	};
})), Hg = /* @__PURE__ */ l((/* @__PURE__ */ o(((e, t) => {
	t.exports = {
		encode: zg(),
		decode: Bg(),
		encodingLength: Vg()
	};
})))(), 1);
function Ug(e, t) {
	if (!e.length) throw Error("Unexpected end of data");
	let n = Hg.default.decode(e);
	return t.seek(Hg.default.decode.bytes), n;
}
function Wg(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = 0;
	return {
		version: 2,
		characteristics: [t.getBigUint64(n, !0), t.getBigUint64(n += 8, !0)],
		dataOffset: Number(t.getBigUint64(n += 8, !0)),
		dataSize: Number(t.getBigUint64(n += 8, !0)),
		indexOffset: Number(t.getBigUint64(n += 8, !0))
	};
}
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/header-validator.js
var Gg = {
	Null: (e) => e === null ? e : void 0,
	Int: (e) => Number.isInteger(e) ? e : void 0,
	Float: (e) => typeof e == "number" && Number.isFinite(e) ? e : void 0,
	String: (e) => typeof e == "string" ? e : void 0,
	Bool: (e) => typeof e == "boolean" ? e : void 0,
	Bytes: (e) => e instanceof Uint8Array ? e : void 0,
	Link: (e) => typeof e == "object" && e && e.asCID === e ? e : void 0,
	List: (e) => Array.isArray(e) ? e : void 0,
	Map: (e) => typeof e == "object" && e && e.asCID !== e && !Array.isArray(e) && !(e instanceof Uint8Array) ? e : void 0
}, Kg = {
	"CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)": Gg.Link,
	"CarV1HeaderOrV2Pragma > roots (anon)": (e) => {
		if (Gg.List(e) !== void 0) {
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (n = Kg["CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)"](n), n === void 0) return;
				if (n !== e[t]) {
					let n = e.slice(0, t);
					for (let r = t; r < e.length; r++) {
						let t = e[r];
						if (t = Kg["CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)"](t), t === void 0) return;
						n.push(t);
					}
					return n;
				}
			}
			return e;
		}
	},
	Int: Gg.Int,
	CarV1HeaderOrV2Pragma: (e) => {
		if (Gg.Map(e) === void 0) return;
		let t = Object.entries(e), n = e, r = 1;
		for (let i = 0; i < t.length; i++) {
			let [a, o] = t[i];
			switch (a) {
				case "roots":
					{
						let r = Kg["CarV1HeaderOrV2Pragma > roots (anon)"](e[a]);
						if (r === void 0) return;
						if (r !== o || n !== e) {
							if (n === e) {
								n = {};
								for (let e = 0; e < i; e++) n[t[e][0]] = t[e][1];
							}
							n.roots = r;
						}
					}
					break;
				case "version":
					{
						r--;
						let s = Kg.Int(e[a]);
						if (s === void 0) return;
						if (s !== o || n !== e) {
							if (n === e) {
								n = {};
								for (let e = 0; e < i; e++) n[t[e][0]] = t[e][1];
							}
							n.version = s;
						}
					}
					break;
				default: return;
			}
		}
		if (!(r > 0)) return n;
	}
}, qg = {
	"CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)": Gg.Link,
	"CarV1HeaderOrV2Pragma > roots (anon)": (e) => {
		if (Gg.List(e) !== void 0) {
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (n = qg["CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)"](n), n === void 0) return;
				if (n !== e[t]) {
					let n = e.slice(0, t);
					for (let r = t; r < e.length; r++) {
						let t = e[r];
						if (t = qg["CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)"](t), t === void 0) return;
						n.push(t);
					}
					return n;
				}
			}
			return e;
		}
	},
	Int: Gg.Int,
	CarV1HeaderOrV2Pragma: (e) => {
		if (Gg.Map(e) === void 0) return;
		let t = Object.entries(e), n = e, r = 1;
		for (let i = 0; i < t.length; i++) {
			let [a, o] = t[i];
			switch (a) {
				case "roots":
					{
						let r = qg["CarV1HeaderOrV2Pragma > roots (anon)"](o);
						if (r === void 0) return;
						if (r !== o || n !== e) {
							if (n === e) {
								n = {};
								for (let e = 0; e < i; e++) n[t[e][0]] = t[e][1];
							}
							n.roots = r;
						}
					}
					break;
				case "version":
					{
						r--;
						let a = qg.Int(o);
						if (a === void 0) return;
						if (a !== o || n !== e) {
							if (n === e) {
								n = {};
								for (let e = 0; e < i; e++) n[t[e][0]] = t[e][1];
							}
							n.version = a;
						}
					}
					break;
				default: return;
			}
		}
		if (!(r > 0)) return n;
	}
}, Jg = {
	toTyped: Kg.CarV1HeaderOrV2Pragma,
	toRepresentation: qg.CarV1HeaderOrV2Pragma
};
Eh(), new K(G.map, 2), new K(G.string, "version"), new K(G.uint, 1), new K(G.string, "roots"), new K(G.tag, 42);
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/decoder.js
async function Yg(e, t) {
	let n = Ug(await e.upTo(8), e);
	if (n === 0) throw Error("Invalid CAR header (zero length)");
	let r = Rg(await e.exactly(n, !0));
	if (Jg.toTyped(r) === void 0) throw Error("Invalid CAR header format");
	if (r.version !== 1 && r.version !== 2 || t !== void 0 && r.version !== t) throw Error(`Invalid CAR version: ${r.version}${t === void 0 ? "" : ` (expected ${t})`}`);
	if (r.version === 1) {
		if (!Array.isArray(r.roots)) throw Error("Invalid CAR header format");
		return r;
	}
	if (r.roots !== void 0) throw Error("Invalid CAR header format");
	let i = Wg(await e.exactly(40, !0));
	e.seek(i.dataOffset - e.pos);
	let a = await Yg(e, 1);
	return Object.assign(a, i);
}
function Xg(e) {
	let t = 0;
	return {
		async upTo(n) {
			return e.subarray(t, t + Math.min(n, e.length - t));
		},
		async exactly(n, r = !1) {
			if (n > e.length - t) throw Error("Unexpected end of data");
			let i = e.subarray(t, t + n);
			return r && (t += n), i;
		},
		seek(e) {
			t += e;
		},
		get pos() {
			return t;
		}
	};
}
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/encoder.js
var Zg = 1;
function Qg(e) {
	let t = Lg({
		version: Zg,
		roots: e
	}), n = Hg.default.encode(t.length), r = new Uint8Array(n.length + t.length);
	return r.set(n, 0), r.set(t, n.length), r;
}
function $g(e) {
	return {
		async setRoots(t) {
			let n = Qg(t);
			await e.write(n);
		},
		async writeBlock(t) {
			let { cid: n, bytes: r } = t;
			await e.write(new Uint8Array(Hg.default.encode(n.bytes.length + r.length))), await e.write(n.bytes), r.length && await e.write(r);
		},
		async close() {
			await e.end();
		},
		version() {
			return Zg;
		}
	};
}
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/iterator-channel.js
function e_() {}
function t_() {
	let e = [], t = null, n = e_, r = !1, i = null, a = e_, o = () => (t ||= new Promise((e) => {
		n = () => {
			t = null, n = e_, e();
		};
	}), t), s = {
		write(t) {
			e.push(t);
			let n = o();
			return a(), n;
		},
		async end() {
			r = !0;
			let e = o();
			a(), await e;
		}
	}, c = { async next() {
		let t = e.shift();
		return t ? (e.length === 0 && n(), {
			done: !1,
			value: t
		}) : r ? (n(), {
			done: !0,
			value: void 0
		}) : (i ||= new Promise((e) => {
			a = () => (i = null, a = e_, e(c.next()));
		}), i);
	} };
	return {
		writer: s,
		iterator: c
	};
}
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/writer-browser.js
var n_ = class e {
	constructor(e, t) {
		this._encoder = t, this._mutex = t.setRoots(e), this._ended = !1;
	}
	async put(e) {
		if (!(e.bytes instanceof Uint8Array) || !e.cid) throw TypeError("Can only write {cid, bytes} objects");
		if (this._ended) throw Error("Already closed");
		let t = xt.asCID(e.cid);
		if (!t) throw TypeError("Can only write {cid, bytes} objects");
		return this._mutex = this._mutex.then(() => this._encoder.writeBlock({
			cid: t,
			bytes: e.bytes
		})), this._mutex;
	}
	async close() {
		if (this._ended) throw Error("Already closed");
		return await this._mutex, this._ended = !0, this._encoder.close();
	}
	version() {
		return this._encoder.version();
	}
	static create(t) {
		t = a_(t);
		let { encoder: n, iterator: r } = i_();
		return {
			writer: new e(t, n),
			out: new r_(r)
		};
	}
	static createAppender() {
		let { encoder: t, iterator: n } = i_();
		return t.setRoots = () => Promise.resolve(), {
			writer: new e([], t),
			out: new r_(n)
		};
	}
	static async updateRootsInBytes(e, t) {
		let n = Xg(e);
		await Yg(n);
		let r = Qg(t);
		if (Number(n.pos) !== r.length) throw Error(`updateRoots() can only overwrite a header of the same length (old header is ${n.pos} bytes, new header is ${r.length} bytes)`);
		return e.set(r, 0), e;
	}
}, r_ = class {
	constructor(e) {
		this._iterator = e;
	}
	[Symbol.asyncIterator]() {
		if (this._iterating) throw Error("Multiple iterator not supported");
		return this._iterating = !0, this._iterator;
	}
};
function i_() {
	let { writer: e, iterator: t } = t_();
	return {
		encoder: $g(e),
		iterator: t
	};
}
function a_(e) {
	if (e === void 0) return [];
	if (!Array.isArray(e)) {
		let t = xt.asCID(e);
		if (!t) throw TypeError("roots must be a single CID or an array of CIDs");
		return [t];
	}
	let t = [];
	for (let n of e) {
		let e = xt.asCID(n);
		if (!e) throw TypeError("roots must be a single CID or an array of CIDs");
		t.push(e);
	}
	return t;
}
// node_modules/.pnpm/it-to-buffer@5.0.0/node_modules/it-to-buffer/dist/src/index.js
function o_(e) {
	return e[Symbol.asyncIterator] != null;
}
function s_(e) {
	if (o_(e)) return (async () => {
		let t = /* @__PURE__ */ new Uint8Array();
		for await (let n of e) t = gs([t, n], t.length + n.length);
		return t;
	})();
	let t = [], n = 0;
	for (let r of e) t.push(r), n += r.byteLength;
	return gs(t, n);
}
// src/export.ts
function c_(e) {
	return e.length === 0 ? "" : e.map((e) => JSON.stringify(e)).join("\n") + "\n";
}
function l_(e) {
	if (!e || e[0] !== "imeta") return null;
	let t = { sha256: "" }, n = [], r = 1;
	for (; r < e.length;) {
		let t = e[r];
		if (typeof t != "string") {
			r++;
			continue;
		}
		let i = t.indexOf(" ");
		i > 0 ? (n.push([t.slice(0, i).trim(), t.slice(i + 1).trim()]), r++) : (n.push([t.trim(), e[r + 1]?.trim() ?? ""]), r += 2);
	}
	for (let [e, r] of n) {
		let n = e.toLowerCase();
		if (n === "x" || n === "sha256" || n === "hash") t.sha256 = r.toLowerCase();
		else if (n === "url") t.url = r;
		else if (n === "m" || n === "mime" || n === "type") t.mimeType = r;
		else if (n === "size") {
			let e = parseInt(r, 10);
			Number.isNaN(e) || (t.size = e);
		} else n === "dim" ? t.dim = r : (n === "name" || n === "filename") && (t.name = r);
	}
	if (!t.sha256 && t.url) {
		let e = t.url.match(/([a-fA-F0-9]{64})/);
		e && (t.sha256 = e[1].toLowerCase());
	}
	if (!t.name && t.url) try {
		let e = t.url.startsWith("http") ? new URL(t.url).pathname : t.url, n = e.lastIndexOf("/"), r = n >= 0 ? e.slice(n + 1) : e;
		r && (t.name = r);
	} catch {}
	return t.sha256 ? t : null;
}
function u_(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) if (t.tags) {
		for (let e of t.tags) if (Array.isArray(e) && e[0] === "imeta") {
			let t = l_(e);
			if (t && t.sha256) {
				let e = n.get(t.sha256);
				e ? n.set(t.sha256, {
					...e,
					url: e.url ?? t.url,
					name: e.name ?? t.name,
					size: e.size ?? t.size,
					mimeType: e.mimeType ?? t.mimeType,
					dim: e.dim ?? t.dim
				}) : n.set(t.sha256, t);
			}
		}
	}
	if (t) for (let e of t) {
		let t = e.sha256.toLowerCase(), r = n.get(t);
		n.set(t, {
			sha256: t,
			url: e.url ?? r?.url,
			name: e.name ?? r?.name,
			size: e.size ?? e.data.byteLength ?? r?.size,
			mimeType: e.mimeType ?? r?.mimeType,
			dim: e.dim ?? r?.dim
		});
	}
	return [...n.values()];
}
function d_(e, t, n, r = {}) {
	let i = null, a = null;
	for (let e of t) typeof e.created_at == "number" && ((i === null || e.created_at < i) && (i = e.created_at), (a === null || e.created_at > a) && (a = e.created_at));
	return {
		channelId: e,
		exportedAt: r.exportedAt ?? Date.now(),
		eventCount: t.length,
		oldestCreatedAt: i,
		newestCreatedAt: a,
		attachmentCount: n.length,
		attachments: n.map((e) => ({
			sha256: e.sha256,
			...e.url ? { url: e.url } : {},
			...e.name ? { name: e.name } : {},
			...e.size === void 0 ? {} : { size: e.size },
			...e.mimeType ? { mimeType: e.mimeType } : {}
		})),
		auditHead: r.auditHead ?? null
	};
}
async function f_(e) {
	let t = /* @__PURE__ */ new Map(), n = Dg({ blockstore: {
		async *get(e) {
			let n = t.get(e.toString());
			if (!n) throw Error(`Block not found: ${e}`);
			yield n.bytes;
		},
		async put(e, n) {
			return t.set(e.toString(), {
				cid: e,
				bytes: n
			}), e;
		},
		async has(e) {
			return t.has(e.toString());
		}
	} }), r = [];
	for await (let t of n.addAll(e, { wrapWithDirectory: !0 })) r.push({
		cid: t.cid,
		path: t.path
	});
	let i = r[r.length - 1];
	if (!i) throw Error("Failed to create UnixFS root");
	let a = i.cid, { writer: o, out: s } = n_.create([a]), c = [], l = (async () => {
		for await (let e of s) c.push(e);
	})(), u = t.get(a.toString());
	u && await o.put(u);
	for (let [e, n] of t) e !== a.toString() && await o.put(n);
	return await o.close(), await l, {
		carBytes: await s_(c),
		rootCid: a.toString()
	};
}
async function p_(e, t, n = {}) {
	let r = n.pageSize ?? 100, i = [], a = /* @__PURE__ */ new Set();
	if (n.initialEvents) for (let e of n.initialEvents) a.has(e.id) || (a.add(e.id), i.push(e));
	let o;
	if (i.length > 0) {
		let e = i[0];
		for (let t of i) (t.created_at < e.created_at || t.created_at === e.created_at && t.id < e.id) && (e = t);
		o = {
			until: e.created_at,
			before_id: e.id
		};
	}
	for (;;) {
		n.signal?.throwIfAborted();
		let s = {
			kinds: [9],
			"#h": [t],
			limit: r
		};
		o?.until !== void 0 && (s.until = o.until, o.before_id !== void 0 && (s.before_id = o.before_id));
		let c = await e.readPage([s], { signal: n.signal }), l = c?.events ?? [];
		if (l.length === 0) break;
		let u = 0, d = null;
		for (let e of l) {
			let t = {
				id: String(e.id),
				pubkey: String(e.pubkey),
				created_at: Number(e.created_at),
				kind: Number(e.kind),
				tags: e.tags ?? [],
				content: String(e.content ?? ""),
				sig: String(e.sig ?? ""),
				...typeof e == "object" ? e : {}
			};
			a.has(t.id) || (a.add(t.id), i.push(t), u++), (!d || t.created_at < d.created_at || t.created_at === d.created_at && t.id < d.id) && (d = t);
		}
		if (u === 0 || !d || (c.relayCount ?? l.length) < r) break;
		o = {
			until: d.created_at,
			before_id: d.id
		};
	}
	return i.sort((e, t) => e.created_at - t.created_at || e.id.localeCompare(t.id)), i;
}
async function m_(e) {
	let { channelId: t, session: n, attachments: r = [], auditHead: i, pageSize: a, exportedAt: o, signal: s } = e, c;
	if (n) c = await p_(n, t, {
		pageSize: a,
		signal: s,
		initialEvents: e.events
	});
	else if (e.events) c = [...e.events], c.sort((e, t) => e.created_at - t.created_at || e.id.localeCompare(t.id));
	else throw Error("Either session or events must be provided");
	let l = u_(c, r), u = d_(t, c, l, {
		auditHead: i,
		exportedAt: o
	}), d = c_(c), f = JSON.stringify(u, null, 2), p = new TextEncoder(), m = [{
		path: "events.ndjson",
		content: p.encode(d)
	}, {
		path: "manifest.json",
		content: p.encode(f)
	}];
	for (let e of r) {
		let t = e.path ?? (e.name ? `attachments/${e.name}` : `attachments/${e.sha256}`);
		m.push({
			path: t,
			content: e.data
		});
	}
	let { carBytes: h, rootCid: g } = await f_(m);
	return {
		carBytes: h,
		rootCid: g,
		coverage: u
	};
}
// src/pin.ts
var h_ = 16777216, g_ = "On mainnet this archive would cost about 0.022 USDFC in upload fees, plus storage at mainnet rates (2.5 USDFC per TiB a month, and 0.12 USDFC a month per data set).", __ = "~/filecoin-vault-restores", v_ = (e) => `${(e / 1024 / 1024).toFixed(1)} MiB`;
async function y_(e) {
	let t = await crypto.subtle.digest("SHA-256", e);
	return Array.from(new Uint8Array(t), (e) => e.toString(16).padStart(2, "0")).join("");
}
var b_ = (e) => [
	"--network",
	e,
	"--no-update-check"
], x_ = (e) => e.trim().split("\n").slice(-6).join("\n");
async function S_(e, t, n, r) {
	let i = "", a = (e) => {
		let t = e.replace(/\x1b\[[0-9;]*m/g, "");
		i += t, n?.(t);
	}, o = await e.spawn("pin", {
		args: t,
		env: { NO_COLOR: "1" },
		onStdout: a,
		onStderr: a,
		...r ? { cwd: r } : {}
	});
	return await o.end(), {
		code: await o.exited,
		out: i
	};
}
async function C_(e, t = "mainnet") {
	let n = t === "mainnet" ? "" : ` --network ${t}`;
	if (!e?.spawn || !e.saveBytes) throw Error("This Buzz does not offer saved files or processes to plugins. Update Buzz to 1.0 or later.");
	let r, i;
	try {
		i = (await S_(e, ["--version"])).out.trim(), r = await S_(e, ["balance", ...b_(t)]);
	} catch (e) {
		throw Error(`Could not start filecoin-pin (${e instanceof Error ? e.message : String(e)}). Install it with \`npm install -g filecoin-pin\`, then restart Buzz.`, { cause: e });
	}
	if (!(Number.parseInt(i) >= 3)) throw Error(`Filecoin Vault needs filecoin-pin 3.0.0 or later, and this is ${i || "an unknown version"}. Run \`npm install -g filecoin-pin@latest\`, then \`filecoin-pin login --scopes createDataSet,addPieces,encrypt${n}\` again, because a login from an older version cannot encrypt.`);
	let a = /The saved login is for (\w+), but this command runs on/.exec(r.out)?.[1];
	if (a) throw Error(`Your filecoin-pin login is for ${a}, but Filecoin Vault is set to store on ${t}. Run \`filecoin-pin login --fresh --network ${t} --scopes createDataSet,addPieces,encrypt\` in a terminal (it replaces the ${a} login), then try again.`);
	if (r.code !== 0) throw /No credentials found/.test(r.out) ? Error(`filecoin-pin is not logged in. Run \`filecoin-pin login --scopes createDataSet,addPieces,encrypt${n}\` in a terminal, then try again.`) : Error(`filecoin-pin could not check your account on ${t}:\n${x_(r.out)}`);
}
function w_(e) {
	let t = e.slice(Math.max(e.lastIndexOf("Add Complete"), e.lastIndexOf("Import Complete"))), n = /Root CID:\s*(\S+)/.exec(t)?.[1], r = /Piece CID:\s*(\S+)/.exec(t)?.[1];
	if (!n || !r) throw Error("filecoin-pin did not report a finished upload");
	return {
		rootCid: n,
		pieceCid: r,
		providers: [...t.matchAll(/\] Provider (\d+)/g)].map((e) => e[1]),
		dataSetIds: [...t.matchAll(/Data Set ID:\s*(\d+)/g)].map((e) => e[1])
	};
}
async function T_(e, t, { encrypt: n = !0, log: r, network: i = "mainnet" } = {}) {
	if (t.length > 16777216) throw Error(`The archive is ${v_(t.length)}. Buzz lets a plugin save at most 16 MiB, so this version cannot archive this channel. Nothing was uploaded.`);
	let a = await y_(t), o = await e.saveBytes(t, { sha256: a });
	try {
		let { code: t, out: s } = await S_(e, n ? [
			"add",
			o.path,
			...b_(i),
			"--encrypt"
		] : [
			"import",
			o.path,
			...b_(i)
		], r);
		if (t !== 0) throw Error(`filecoin-pin could not upload the archive:\n${x_(s)}`);
		return {
			...w_(s),
			sha256: a,
			network: i,
			encrypted: n
		};
	} finally {
		await e.deleteManagedFile?.(o.path).catch(() => {});
	}
}
async function E_(e) {
	let t = [
		"events.ndjson",
		"manifest.json",
		...JSON.parse(new TextDecoder().decode(await e("manifest.json"))).attachments.map((e) => `attachments/${e.sha256}`)
	];
	return f_(await Promise.all(t.map(async (t) => ({
		path: t,
		content: await e(t)
	}))));
}
async function D_(e, t, n) {
	let { network: r } = t;
	if (r !== "mainnet" && r !== "calibration") throw Error(`This receipt is for ${r}, and Filecoin Vault only reads mainnet and calibration.`);
	let { code: i, out: a } = await S_(e, [
		"get",
		t.rootCid,
		".",
		...b_(r)
	], n, __), o = /^Saved to (.+)$/m.exec(a)?.[1];
	if (i !== 0 || !o) throw Error(`filecoin-pin could not fetch the archive:\n${x_(a)}`);
	if (t.encrypted === !1) {
		let { carBytes: n, rootCid: r } = await E_((t) => e.readFile(`${o}/${t}`, { cwd: __ }));
		if (r !== t.rootCid) throw Error(`The restored files do not match their receipt: they pack to Root CID ${r}, expected ${t.rootCid}.`);
		return {
			bytes: n,
			name: o,
			matched: "Root CID"
		};
	}
	let s = await e.readFile(o, { cwd: __ }), c = await y_(s);
	if (c !== t.sha256) throw Error(`The restored archive does not match its receipt: got SHA-256 ${c}, expected ${t.sha256}.`);
	return {
		bytes: s,
		name: o,
		matched: "SHA-256"
	};
}
// src/archive.ts
async function O_(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`HTTP ${t.status}`);
	return new Uint8Array(await t.arrayBuffer());
}
async function k_(e) {
	let { host: t, session: n, channelId: r, log: i, fetchBytes: a = O_ } = e;
	await C_(t, e.network), i?.("Reading channel messages...\n");
	let o = await p_(n, r), s = u_(o), c = s.filter((e) => (e.size ?? 0) > h_);
	if (c.length > 0) {
		let e = c.map((e) => `${e.name ?? e.sha256} (${v_(e.size)})`).join(", ");
		throw Error(`Too big to archive: ${e}. Buzz lets a plugin save at most 16 MiB, so this version cannot archive a channel holding these attachments. Nothing was uploaded.`);
	}
	let l = [];
	for (let e of s) {
		let t = e.name ?? e.sha256;
		i?.(`Reading attachment ${t}...\n`);
		let o = e.url && n.media(e.url, void 0, r), s;
		try {
			if (!o) throw Error("Buzz cannot read this address");
			s = await a(o);
		} catch (e) {
			throw Error(`Could not read attachment ${t} (${e instanceof Error ? e.message : String(e)}). Nothing was uploaded.`, { cause: e });
		}
		if (await y_(s) !== e.sha256) throw Error(`Attachment ${t} does not match the hash in its message. Nothing was uploaded.`);
		l.push({
			...e,
			data: s,
			path: `attachments/${e.sha256}`
		});
	}
	let { carBytes: u, coverage: d } = await m_({
		channelId: r,
		events: o,
		attachments: l
	});
	return i?.(`Archive is ${v_(u.length)}: ${d.eventCount} messages, ${d.attachmentCount} attachments.\n\n`), {
		stored: await T_(t, u, {
			encrypt: e.encrypt,
			network: e.network,
			log: i
		}),
		coverage: d
	};
}
// src/receipt.ts
var A_ = (e, t) => e ? (/* @__PURE__ */ new Date(e * 1e3)).toISOString().split("T")[0] : t;
function j_(e) {
	let { coverage: t, rootCid: n, upload: r } = e, i = r.providers.map((e) => `Provider ${e}`).join(", "), a = r.dataSetIds ?? (r.dataSetId ? [r.dataSetId] : []);
	return [
		"**Filecoin Vault: channel archive saved to Filecoin**",
		"",
		r.network && r.network !== "mainnet" ? `**TEST ARCHIVE.** Stored on the ${r.network} test network, which is not permanent storage. Do not rely on it.` : "",
		`• **Root CID:** \`${r.rootCid ?? n}\``,
		`• **Piece CID:** \`${r.pieceCid}\``,
		r.network ? `• **Network:** ${r.network}` : "",
		r.encrypted === void 0 ? "" : `• **Access:** ${r.encrypted ? "encrypted" : "public"}`,
		a.length > 0 ? `• **Data Set IDs:** ${a.join(", ")}` : "",
		r.txHash ? `• **Transaction Hash:** \`${r.txHash}\`` : "",
		`• **Coverage:** ${t.eventCount} messages (${A_(t.oldestCreatedAt, "start")} to ${A_(t.newestCreatedAt, "now")}), ${t.attachmentCount} attachments`,
		i ? `• **Providers (${r.providers.length} copies):** ${i}` : "",
		`• **PDP Proof Status:** ${r.proofStatus ?? "upload accepted, proving pending"}`,
		r.retrievalUrls && r.retrievalUrls[0] ? `• **Retrieval:** ${r.retrievalUrls[0]}` : "",
		r.sha256 ? `• **Archive SHA-256:** \`${r.sha256}\`` : "",
		"",
		r.encrypted === !1 ? "_Not encrypted. Anyone with this receipt can read it._" : "_Encrypted by filecoin-pin under the Filecoin account of the person who archived it. That account can restore it from the Filecoin Vault panel._"
	].filter(Boolean).join("\n");
}
function M_(e) {
	let t = /Root CID:\W*(\w+)/.exec(e)?.[1], n = /Archive SHA-256:\W*([0-9a-f]{64})/.exec(e)?.[1], r = /Network:\W*(\w+)/.exec(e)?.[1];
	if (!t || !n || !r) throw Error("This is not a Filecoin Vault receipt: it needs a Root CID, a Network and an Archive SHA-256 line.");
	return {
		rootCid: t,
		sha256: n,
		network: r,
		encrypted: !/Access:\W*public/.test(e)
	};
}
async function N_(e, t) {
	let n = e.relay?.snapshot?.()?.session;
	if (!n?.messages?.send) throw Error("Relay messaging session is not available");
	return n.messages.send(t.channelId, j_(t));
}
// src/ui/VaultPanel.tsx
function P_(e) {
	let t = e.react;
	return function({ context: e, toggle: n, pressed: r }) {
		return /* @__PURE__ */ t.createElement("button", {
			type: "button",
			"aria-pressed": r,
			title: "Filecoin Vault: archive this channel to Filecoin",
			onClick: () => n(`buzz://vault?channel=${e.channelId}`)
		}, "Vault");
	};
}
var F_ = !1;
function I_(e) {
	let t = e.react;
	return function({ channelContext: n }) {
		let [r, i] = t.useState(!1), [a, o] = t.useState(""), [s, c] = t.useState(""), [l, u] = t.useState(!0), [d, f] = t.useState(F_), p = d ? "calibration" : "mainnet", m = (e) => o((t) => t + e), h = (e) => async () => {
			i(!0), o("");
			try {
				await e();
			} catch (e) {
				m(`\nFAILED: ${e instanceof Error ? e.message : String(e)}\n`);
			} finally {
				i(!1);
			}
		}, g = h(async () => {
			let t = e.relay?.snapshot?.()?.session;
			if (!n || !t) throw Error("Open Filecoin Vault from a channel to archive it.");
			let { channelId: r } = n, { stored: i, coverage: a } = await k_({
				host: e.host,
				session: t,
				channelId: r,
				encrypt: l,
				network: p,
				log: m
			}), o = {
				channelId: r,
				coverage: a,
				upload: i
			};
			c(j_(o));
			try {
				await N_(e, o), m("\nARCHIVED. The receipt is posted in the channel.\n");
			} catch (e) {
				m(`\nARCHIVED, but the receipt could not be posted (${e instanceof Error ? e.message : String(e)}). Copy it from the box below and keep it: Restore needs it.\n`);
			}
			p !== "mainnet" && m(`\n${g_}\n`);
		}), ee = h(async () => {
			let t = M_(s);
			await C_(e.host, t.network === "calibration" ? "calibration" : "mainnet");
			let { bytes: n, name: r, matched: i } = await D_(e.host, t, m);
			m(`\nRESTORED. ${n.length} bytes, ${i} matches the receipt.\nSaved as ${__}/${r}\n`);
		});
		return /* @__PURE__ */ t.createElement("section", { style: {
			display: "flex",
			flexDirection: "column",
			gap: "var(--space-2)",
			padding: "var(--space-panel-inset)"
		} }, d && /* @__PURE__ */ t.createElement("p", { role: "alert" }, /* @__PURE__ */ t.createElement("strong", null, "TEST MODE."), " Archives go to the Calibration test network and are not permanent storage. Use mainnet for anything you want to keep. This turns off when Buzz restarts.", " ", /* @__PURE__ */ t.createElement("button", {
			type: "button",
			disabled: r,
			onClick: () => f(F_ = !1)
		}, "Switch to mainnet")), /* @__PURE__ */ t.createElement("p", null, "Saves this channel's messages and attachments as one archive on Filecoin ", p, ", paid for by your own filecoin-pin login, and posts a receipt here."), /* @__PURE__ */ t.createElement("label", null, /* @__PURE__ */ t.createElement("input", {
			type: "radio",
			name: "vault-access",
			checked: l,
			disabled: r,
			onChange: () => u(!0)
		}), " ", "Encrypted: only your filecoin-pin login can restore it"), /* @__PURE__ */ t.createElement("label", null, /* @__PURE__ */ t.createElement("input", {
			type: "radio",
			name: "vault-access",
			checked: !l,
			disabled: r,
			onChange: () => u(!1)
		}), " ", "Public: anyone with the receipt can read it, with no login. This cannot be undone."), /* @__PURE__ */ t.createElement("button", {
			type: "button",
			disabled: r || !n,
			onClick: g
		}, "Archive", n ? ` #${n.channelName}` : ""), /* @__PURE__ */ t.createElement("label", { htmlFor: "vault-receipt" }, "Receipt to restore"), /* @__PURE__ */ t.createElement("textarea", {
			id: "vault-receipt",
			rows: 6,
			value: s,
			placeholder: "Paste a Filecoin Vault receipt from the channel",
			onChange: (e) => c(e.target.value)
		}), /* @__PURE__ */ t.createElement("button", {
			type: "button",
			disabled: r || !s.trim(),
			onClick: ee
		}, "Restore"), /* @__PURE__ */ t.createElement("details", null, /* @__PURE__ */ t.createElement("summary", null, "Advanced"), /* @__PURE__ */ t.createElement("label", null, /* @__PURE__ */ t.createElement("input", {
			type: "checkbox",
			checked: d,
			disabled: r,
			onChange: (e) => f(F_ = e.target.checked)
		}), " ", "Use Calibration test network")), /* @__PURE__ */ t.createElement("pre", {
			"aria-live": "polite",
			style: {
				whiteSpace: "pre-wrap",
				userSelect: "text"
			}
		}, a));
	};
}
// src/index.tsx
var L_ = [
	"react",
	"panels",
	"host",
	"relay"
];
function R_(e) {
	e.panels.register({
		id: "buzz-vault",
		title: "Filecoin Vault",
		matches: (e) => e.startsWith("buzz://vault") || e === "vault",
		channelPlacement: "side",
		channelLauncher: P_(e),
		component: I_(e)
	});
}
export { R_ as apply, L_ as inject };
