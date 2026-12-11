// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, s = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), c = (e, n) => {
	let r = {};
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n || t(r, Symbol.toStringTag, { value: "Module" }), r;
}, l = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, u = (n, r, o) => (o = n == null ? {} : e(i(n)), l(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n));
// node_modules/.pnpm/it-first@3.0.11/node_modules/it-first/dist/src/index.js
function d(e) {
	return e[Symbol.asyncIterator] != null;
}
function f(e) {
	if (d(e)) return (async () => {
		for await (let t of e) return t;
	})();
	for (let t of e) return t;
}
// node_modules/.pnpm/it-batch@3.0.11/node_modules/it-batch/dist/src/index.js
function p(e) {
	return e[Symbol.asyncIterator] != null;
}
function m(e, t = 1) {
	return t = Number(t), p(e) ? async function* () {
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
async function* h(e, t = 1) {
	for await (let n of m(e, t)) {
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
function g(e = 0) {
	return new Uint8Array(e);
}
function ee(e = 0) {
	return new Uint8Array(e);
}
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/util/as-uint8array.js
function te(e) {
	return e;
}
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/concat.js
function ne(e, t) {
	t ??= e.reduce((e, t) => e + t.length, 0);
	let n = ee(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return te(n);
}
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/equals.js
function re(e, t) {
	if (e === t) return !0;
	if (e.byteLength !== t.byteLength) return !1;
	for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
// node_modules/.pnpm/uint8arraylist@2.4.9/node_modules/uint8arraylist/dist/src/index.js
var ie = Symbol.for("@achingbrain/uint8arraylist");
function ae(e, t) {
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
function oe(e) {
	return !!e?.[ie];
}
var se = class e {
	bufs;
	length;
	[ie] = !0;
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
		else if (oe(n)) {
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
		else if (oe(n)) t += n.byteLength, this.bufs.unshift(...n.bufs);
		else throw Error("Could not prepend value, must be an Uint8Array or a Uint8ArrayList");
		this.length += t;
	}
	get(e) {
		let t = ae(this.bufs, e);
		return t.buf[t.index];
	}
	set(e, t) {
		let n = ae(this.bufs, e);
		n.buf[n.index] = t;
	}
	write(e, t = 0) {
		if (e instanceof Uint8Array) for (let n = 0; n < e.length; n++) this.set(t + n, e[n]);
		else if (oe(e)) for (let n = 0; n < e.length; n++) this.set(t + n, e.get(n));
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
		return ne(n, r);
	}
	subarray(e, t) {
		let { bufs: n, length: r } = this._subList(e, t);
		return n.length === 1 ? n[0] : ne(n, r);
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
		if (!oe(e) && !(e instanceof Uint8Array)) throw TypeError("The \"value\" argument must be a Uint8ArrayList or Uint8Array");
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
		let n = ee(1);
		new DataView(n.buffer, n.byteOffset, n.byteLength).setInt8(0, t), this.write(n, e);
	}
	getInt16(e, t) {
		let n = this.subarray(e, e + 2);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getInt16(0, t);
	}
	setInt16(e, t, n) {
		let r = g(2);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setInt16(0, t, n), this.write(r, e);
	}
	getInt32(e, t) {
		let n = this.subarray(e, e + 4);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getInt32(0, t);
	}
	setInt32(e, t, n) {
		let r = g(4);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setInt32(0, t, n), this.write(r, e);
	}
	getBigInt64(e, t) {
		let n = this.subarray(e, e + 8);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getBigInt64(0, t);
	}
	setBigInt64(e, t, n) {
		let r = g(8);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setBigInt64(0, t, n), this.write(r, e);
	}
	getUint8(e) {
		let t = this.subarray(e, e + 1);
		return new DataView(t.buffer, t.byteOffset, t.byteLength).getUint8(0);
	}
	setUint8(e, t) {
		let n = ee(1);
		new DataView(n.buffer, n.byteOffset, n.byteLength).setUint8(0, t), this.write(n, e);
	}
	getUint16(e, t) {
		let n = this.subarray(e, e + 2);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getUint16(0, t);
	}
	setUint16(e, t, n) {
		let r = g(2);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setUint16(0, t, n), this.write(r, e);
	}
	getUint32(e, t) {
		let n = this.subarray(e, e + 4);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getUint32(0, t);
	}
	setUint32(e, t, n) {
		let r = g(4);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setUint32(0, t, n), this.write(r, e);
	}
	getBigUint64(e, t) {
		let n = this.subarray(e, e + 8);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getBigUint64(0, t);
	}
	setBigUint64(e, t, n) {
		let r = g(8);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setBigUint64(0, t, n), this.write(r, e);
	}
	getFloat32(e, t) {
		let n = this.subarray(e, e + 4);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getFloat32(0, t);
	}
	setFloat32(e, t, n) {
		let r = g(4);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setFloat32(0, t, n), this.write(r, e);
	}
	getFloat64(e, t) {
		let n = this.subarray(e, e + 8);
		return new DataView(n.buffer, n.byteOffset, n.byteLength).getFloat64(0, t);
	}
	setFloat64(e, t, n) {
		let r = g(8);
		new DataView(r.buffer, r.byteOffset, r.byteLength).setFloat64(0, t, n), this.write(r, e);
	}
	equals(t) {
		if (t == null || !(t instanceof e) || t.bufs.length !== this.bufs.length) return !1;
		for (let e = 0; e < this.bufs.length; e++) if (!re(this.bufs[e], t.bufs[e])) return !1;
		return !0;
	}
	static fromUint8Arrays(t, n) {
		let r = new e();
		return r.bufs = t, n ??= t.reduce((e, t) => e + t.byteLength, 0), r.length = n, r;
	}
}, ce = BigInt(34), le = 262144, ue = 1048576, de = (e = {}) => {
	let t = e.chunkSize ?? 262144;
	return async function* (e) {
		let n = new se(), r = 0, i = !1;
		for await (let a of e) for (n.append(a), r += a.length; r >= t;) if (yield n.subarray(0, t), i = !0, t === n.length) n = new se(), r = 0;
		else {
			let e = new se();
			e.append(n.sublist(t)), n = e, r -= t;
		}
		(!i || r > 0) && (yield n.subarray(0, r));
	};
};
// node_modules/.pnpm/multiformats@14.0.5/node_modules/multiformats/dist/src/bytes.js
function fe(e, t) {
	if (e === t) return !0;
	if (e.byteLength !== t.byteLength) return !1;
	for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function pe(e) {
	if (e instanceof Uint8Array && e.constructor.name === "Uint8Array") return _e(e);
	if (e instanceof ArrayBuffer) return new Uint8Array(e);
	if (ArrayBuffer.isView(e)) return _e(new Uint8Array(e.buffer, e.byteOffset, e.byteLength));
	throw Error("Unknown type, must be binary type");
}
function me(e) {
	let t = new Uint8Array(e.length);
	for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
	return t;
}
var he = 4096;
function _(e) {
	let t = e.length;
	if (t <= he) return String.fromCharCode.apply(String, e);
	let n = "", r = 0;
	for (; r < t;) n += String.fromCharCode.apply(String, e.subarray(r, r += he));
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
		decode: (e) => pe(a(e))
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
function v({ name: e, prefix: t, bitsPerChar: n, alphabet: r, caseInsensitive: i = !1 }) {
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
var Ae = /* @__PURE__ */ c({
	base32: () => je,
	base32hex: () => Fe,
	base32hexpad: () => Le,
	base32hexpadupper: () => Re,
	base32hexupper: () => Ie,
	base32pad: () => Ne,
	base32padupper: () => Pe,
	base32upper: () => Me,
	base32z: () => ze
}), je = v({
	prefix: "b",
	name: "base32",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Me = v({
	prefix: "B",
	name: "base32upper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Ne = v({
	prefix: "c",
	name: "base32pad",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567=",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Pe = v({
	prefix: "C",
	name: "base32padupper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Fe = v({
	prefix: "v",
	name: "base32hex",
	alphabet: "0123456789abcdefghijklmnopqrstuv",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Ie = v({
	prefix: "V",
	name: "base32hexupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Le = v({
	prefix: "t",
	name: "base32hexpad",
	alphabet: "0123456789abcdefghijklmnopqrstuv=",
	bitsPerChar: 5,
	caseInsensitive: !0
}), Re = v({
	prefix: "T",
	name: "base32hexpadupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=",
	bitsPerChar: 5,
	caseInsensitive: !0
}), ze = v({
	prefix: "h",
	name: "base32z",
	alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769",
	bitsPerChar: 5
}), Be = /* @__PURE__ */ c({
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
}), Ue = /* @__PURE__ */ c({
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
	let t = pe(e), [n, r] = dt(t), [i, a] = dt(t.subarray(r)), o = t.subarray(r + a);
	if (o.byteLength !== i) throw Error("Incorrect length");
	return new _t(n, i, o, t);
}
function gt(e, t) {
	if (e === t) return !0;
	{
		let n = t;
		return e.code === n.code && e.size === n.size && n.bytes instanceof Uint8Array && fe(e.bytes, n.bytes);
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
		case 0: return St(n, bt(e), t ?? We.encoder);
		default: return Ct(n, bt(e), t ?? je.encoder);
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
var y = class e {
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
				if (t !== wt) throw Error("Cannot convert a non dag-pb CID to CIDv0");
				if (n.code !== Tt) throw Error("Cannot convert non sha2-256 multihash CID to CIDv0");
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
			return new e(t, r, i, a ?? Et(t, r, i.bytes));
		}
		if (n[Dt] === !0) {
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
				if (n !== wt) throw Error(`Version 0 CID must use dag-pb (code: ${wt}) block encoding`);
				return new e(t, n, r, r.bytes);
			case 1: {
				let i = Et(t, n, r.bytes);
				return new e(t, n, r, i);
			}
			default: throw Error("Invalid version");
		}
	}
	static createV0(t) {
		return e.create(0, wt, t);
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
		let n = e.inspectBytes(t), r = n.size - n.multihashSize, i = pe(t.subarray(r, r + n.multihashSize));
		if (i.byteLength !== n.multihashSize) throw Error("Incorrect length");
		let a = i.subarray(n.multihashSize - n.digestSize), o = new _t(n.multihashCode, n.digestSize, a, i);
		return [n.version === 0 ? e.createV0(o) : e.createV1(n.codec, o), t.subarray(n.size)];
	}
	static inspectBytes(e) {
		let t = 0, n = () => {
			let [n, r] = dt(e.subarray(t));
			return t += r, n;
		}, r = n(), i = wt;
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
		let [r, i] = xt(t, n), a = e.decode(i);
		if (a.version === 0 && t[0] !== "Q") throw Error("Version 0 CID string must not include multibase prefix");
		return bt(a).set(r, t), a;
	}
};
function xt(e, t) {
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
function St(e, t, n) {
	let { prefix: r } = n;
	if (r !== We.prefix) throw Error(`Cannot string encode V0 in ${n.name} encoding`);
	let i = t.get(r);
	if (i == null) {
		let i = n.encode(e).slice(1);
		return t.set(r, i), i;
	}
	return i;
}
function Ct(e, t, n) {
	let { prefix: r } = n, i = t.get(r);
	if (i == null) {
		let i = n.encode(e);
		return t.set(r, i), i;
	}
	return i;
}
var wt = 112, Tt = 18;
function Et(e, t, n) {
	let r = pt(e), i = r + pt(t), a = new Uint8Array(i + n.byteLength);
	return ft(e, a, 0), ft(t, a, r), a.set(n, i), a;
}
var Dt = Symbol.for("@ipld/js-cid/CID"), Ot = new TextDecoder();
function kt(e, t) {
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
function At(e, t) {
	let n;
	[n, t] = kt(e, t);
	let r = t + n;
	/* c8 ignore next 3 */
	if (n < 0 || r < 0) throw Error("protobuf: invalid length");
	/* c8 ignore next 3 */
	if (r > e.length) throw Error("protobuf: unexpected end of data");
	return [e.subarray(t, r), r];
}
function jt(e, t) {
	let n;
	return [n, t] = kt(e, t), [
		n & 7,
		n >> 3,
		t
	];
}
function Mt(e) {
	let t = {}, n = e.length, r = 0;
	for (; r < n;) {
		let n, i;
		if ([n, i, r] = jt(e, r), i === 1) {
			if (t.Hash) throw Error("protobuf: (PBLink) duplicate Hash section");
			if (n !== 2) throw Error(`protobuf: (PBLink) wrong wireType (${n}) for Hash`);
			if (t.Name !== void 0) throw Error("protobuf: (PBLink) invalid order, found Name before Hash");
			if (t.Tsize !== void 0) throw Error("protobuf: (PBLink) invalid order, found Tsize before Hash");
			[t.Hash, r] = At(e, r);
		} else if (i === 2) {
			if (t.Name !== void 0) throw Error("protobuf: (PBLink) duplicate Name section");
			if (n !== 2) throw Error(`protobuf: (PBLink) wrong wireType (${n}) for Name`);
			if (t.Tsize !== void 0) throw Error("protobuf: (PBLink) invalid order, found Tsize before Name");
			let i;
			[i, r] = At(e, r), t.Name = Ot.decode(i);
		} else if (i === 3) {
			if (t.Tsize !== void 0) throw Error("protobuf: (PBLink) duplicate Tsize section");
			if (n !== 0) throw Error(`protobuf: (PBLink) wrong wireType (${n}) for Tsize`);
			[t.Tsize, r] = kt(e, r);
		} else throw Error(`protobuf: (PBLink) invalid fieldNumber, expected 1, 2 or 3, got ${i}`);
	}
	/* c8 ignore next 3 */
	if (r > n) throw Error("protobuf: (PBLink) unexpected end of data");
	return t;
}
function Nt(e) {
	let t = e.length, n = 0, r, i = !1, a;
	for (; n < t;) {
		let t, o;
		if ([t, o, n] = jt(e, n), t !== 2) throw Error(`protobuf: (PBNode) invalid wireType, expected 2, got ${t}`);
		if (o === 1) {
			if (a) throw Error("protobuf: (PBNode) duplicate Data section");
			[a, n] = At(e, n), r && (i = !0);
		} else if (o === 2) {
			if (i) throw Error("protobuf: (PBNode) duplicate Links section");
			r ||= [];
			let t;
			[t, n] = At(e, n), r.push(Mt(t));
		} else throw Error(`protobuf: (PBNode) invalid fieldNumber, expected 1 or 2, got ${o}`);
	}
	/* c8 ignore next 3 */
	if (n > t) throw Error("protobuf: (PBNode) unexpected end of data");
	let o = {};
	return a && (o.Data = a), o.Links = r || [], o;
}
// node_modules/.pnpm/@ipld+dag-pb@4.2.0/node_modules/@ipld/dag-pb/src/pb-encode.js
var Pt = new TextEncoder(), Ft = 2 ** 32, It = 2 ** 31;
function Lt(e, t) {
	let n = t.length;
	if (typeof e.Tsize == "number") {
		if (e.Tsize < 0) throw Error("Tsize cannot be negative");
		if (!Number.isSafeInteger(e.Tsize)) throw Error("Tsize too large for encoding");
		n = Ht(t, n, e.Tsize) - 1, t[n] = 24;
	}
	if (typeof e.Name == "string") {
		let r = Pt.encode(e.Name);
		n -= r.length, t.set(r, n), n = Ht(t, n, r.length) - 1, t[n] = 18;
	}
	return e.Hash && (n -= e.Hash.length, t.set(e.Hash, n), n = Ht(t, n, e.Hash.length) - 1, t[n] = 10), t.length - n;
}
function Rt(e, t, n) {
	return e -= t.Data.length, n.set(t.Data, e), e = Ht(n, e, t.Data.length) - 1, n[e] = 10, e;
}
function zt(e, t) {
	let n = Vt(e), r = new Uint8Array(n), i = n, a = t?.fieldOrder === "data-first" ? t.fieldOrder : "links-first";
	if (e.Data && a === "links-first" && (i = Rt(i, e, r)), e.Links) for (let t = e.Links.length - 1; t >= 0; t--) {
		let n = Lt(e.Links[t], r.subarray(0, i));
		i -= n, i = Ht(r, i, n) - 1, r[i] = 18;
	}
	return e.Data && a === "data-first" && (i = Rt(i, e, r)), r;
}
function Bt(e) {
	let t = 0;
	if (e.Hash) {
		let n = e.Hash.length;
		t += 1 + n + Ut(n);
	}
	if (typeof e.Name == "string") {
		let n = Pt.encode(e.Name).length;
		t += 1 + n + Ut(n);
	}
	return typeof e.Tsize == "number" && (t += 1 + Ut(e.Tsize)), t;
}
function Vt(e) {
	let t = 0;
	if (e.Data) {
		let n = e.Data.length;
		t += 1 + n + Ut(n);
	}
	if (e.Links) for (let n of e.Links) {
		let e = Bt(n);
		t += 1 + e + Ut(e);
	}
	return t;
}
function Ht(e, t, n) {
	t -= Ut(n);
	let r = t;
	for (; n >= It;) e[t++] = n & 127 | 128, n /= 128;
	for (; n >= 128;) e[t++] = n & 127 | 128, n >>>= 7;
	return e[t] = n, r;
}
function Ut(e) {
	return e % 2 == 0 && e++, Math.floor((Wt(e) + 6) / 7);
}
function Wt(e) {
	let t = 0;
	return e >= Ft && (e = Math.floor(e / Ft), t = 32), e >= 65536 && (e >>>= 16, t += 16), e >= 256 && (e >>>= 8, t += 8), t + Gt[e];
}
var Gt = [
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
], Kt = ["Data", "Links"], qt = [
	"Hash",
	"Name",
	"Tsize"
], Jt = new TextEncoder();
function Yt(e, t) {
	if (e === t) return 0;
	let n = e.Name ? Jt.encode(e.Name) : [], r = t.Name ? Jt.encode(t.Name) : [], i = n.length, a = r.length;
	for (let e = 0, t = Math.min(i, a); e < t; ++e) if (n[e] !== r[e]) {
		i = n[e], a = r[e];
		break;
	}
	return i < a ? -1 : +(a < i);
}
function Xt(e, t) {
	return !Object.keys(e).some((e) => !t.includes(e));
}
function Zt(e) {
	if (typeof e.asCID == "object") {
		let t = y.asCID(e);
		if (!t) throw TypeError("Invalid DAG-PB form");
		return { Hash: t };
	}
	if (typeof e != "object" || Array.isArray(e)) throw TypeError("Invalid DAG-PB form");
	let t = {};
	if (e.Hash) {
		let n = y.asCID(e.Hash);
		try {
			n || (typeof e.Hash == "string" ? n = y.parse(e.Hash) : e.Hash instanceof Uint8Array && (n = y.decode(e.Hash)));
		} catch (e) {
			throw TypeError(`Invalid DAG-PB form: ${e.message}`);
		}
		n && (t.Hash = n);
	}
	if (!t.Hash) throw TypeError("Invalid DAG-PB form");
	return typeof e.Name == "string" && (t.Name = e.Name), typeof e.Tsize == "number" && (t.Tsize = e.Tsize), t;
}
function Qt(e) {
	if ((e instanceof Uint8Array || typeof e == "string") && (e = { Data: e }), typeof e != "object" || Array.isArray(e)) throw TypeError("Invalid DAG-PB form");
	let t = {};
	if (e.Data !== void 0) {
		if (typeof e.Data == "string") t.Data = Jt.encode(e.Data);
		else if (e.Data instanceof Uint8Array) t.Data = e.Data;
		else throw TypeError("Invalid DAG-PB form");
	}
	if (e.Links !== void 0) {
		if (Array.isArray(e.Links)) t.Links = e.Links.map(Zt), t.Links.sort(Yt);
		else throw TypeError("Invalid DAG-PB form");
	} else t.Links = [];
	return t;
}
function $t(e) {
	if (!e || typeof e != "object" || Array.isArray(e) || e instanceof Uint8Array || e["/"] && e["/"] === e.bytes) throw TypeError("Invalid DAG-PB form");
	if (!Xt(e, Kt)) throw TypeError("Invalid DAG-PB form (extraneous properties)");
	if (e.Data !== void 0 && !(e.Data instanceof Uint8Array)) throw TypeError("Invalid DAG-PB form (Data must be bytes)");
	if (!Array.isArray(e.Links)) throw TypeError("Invalid DAG-PB form (Links must be a list)");
	for (let t = 0; t < e.Links.length; t++) {
		let n = e.Links[t];
		if (!n || typeof n != "object" || Array.isArray(n) || n instanceof Uint8Array || n["/"] && n["/"] === n.bytes) throw TypeError("Invalid DAG-PB form (bad link)");
		if (!Xt(n, qt)) throw TypeError("Invalid DAG-PB form (extraneous properties on link)");
		if (n.Hash === void 0) throw TypeError("Invalid DAG-PB form (link must have a Hash)");
		if (n.Hash == null || !n.Hash["/"] || n.Hash["/"] !== n.Hash.bytes) throw TypeError("Invalid DAG-PB form (link Hash must be a CID)");
		if (n.Name !== void 0 && typeof n.Name != "string") throw TypeError("Invalid DAG-PB form (link Name must be a string)");
		if (n.Tsize !== void 0) {
			if (typeof n.Tsize != "number" || n.Tsize % 1 != 0) throw TypeError("Invalid DAG-PB form (link Tsize must be an integer)");
			if (n.Tsize < 0) throw TypeError("Invalid DAG-PB form (link Tsize cannot be negative)");
		}
		if (t > 0 && Yt(n, e.Links[t - 1]) === -1) throw TypeError("Invalid DAG-PB form (links must be sorted by Name bytes)");
	}
}
function en(e, t = []) {
	return Qt({
		Data: e,
		Links: t
	});
}
function tn(e, t, n) {
	return Zt({
		Hash: n,
		Name: e,
		Tsize: t
	});
}
function nn(e) {
	return e instanceof ArrayBuffer ? new Uint8Array(e, 0, e.byteLength) : e;
}
// node_modules/.pnpm/@ipld+dag-pb@4.2.0/node_modules/@ipld/dag-pb/src/index.js
var rn = /* @__PURE__ */ c({
	code: () => 112,
	createLink: () => tn,
	createNode: () => en,
	decode: () => x,
	encode: () => b,
	name: () => an,
	prepare: () => Qt,
	validate: () => $t
}), an = "dag-pb";
function b(e, t) {
	$t(e);
	let n = {};
	return e.Links && (n.Links = e.Links.map((e) => {
		let t = {};
		return e.Hash && (t.Hash = e.Hash.bytes), e.Name !== void 0 && (t.Name = e.Name), e.Tsize !== void 0 && (t.Tsize = e.Tsize), t;
	})), e.Data && (n.Data = e.Data), zt(n, t);
}
function x(e) {
	let t = Nt(nn(e)), n = {};
	return t.Data && (n.Data = t.Data), t.Links && (n.Links = t.Links.map((e) => {
		let t = {};
		try {
			t.Hash = y.decode(e.Hash);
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
}, sn = 128, cn = 2 ** 14, ln = 2 ** 21, un = 2 ** 28, dn = 2 ** 35, fn = 2 ** 42, pn = 2 ** 49, S = 128, mn = 127;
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
		case 8: t[n++] = e & 255 | S, e /= 128;
		case 7: t[n++] = e & 255 | S, e /= 128;
		case 6: t[n++] = e & 255 | S, e /= 128;
		case 5: t[n++] = e & 255 | S, e /= 128;
		case 4: t[n++] = e & 255 | S, e >>>= 7;
		case 3: t[n++] = e & 255 | S, e >>>= 7;
		case 2: t[n++] = e & 255 | S, e >>>= 7;
		case 1:
			t[n++] = e & 255, e >>>= 7;
			break;
		default: throw Error("unreachable");
	}
	return t;
}
function _n(e, t) {
	let n = e[t], r = 0;
	if (r += n & mn, n < S || (n = e[t + 1], r += (n & mn) << 7, n < S) || (n = e[t + 2], r += (n & mn) << 14, n < S) || (n = e[t + 3], r += (n & mn) << 21, n < S) || (n = e[t + 4], r += (n & mn) * un, n < S) || (n = e[t + 5], r += (n & mn) * dn, n < S) || (n = e[t + 6], r += (n & mn) * fn, n < S) || (n = e[t + 7], r += (n & mn) * pn, n < S)) return r;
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
var Sn = new Float64Array([-0]), C = new Uint8Array(Sn.buffer);
function Cn(e, t, n) {
	Sn[0] = e, t[n] = C[0], t[n + 1] = C[1], t[n + 2] = C[2], t[n + 3] = C[3], t[n + 4] = C[4], t[n + 5] = C[5], t[n + 6] = C[6], t[n + 7] = C[7];
}
function wn(e, t) {
	return C[0] = e[t], C[1] = e[t + 1], C[2] = e[t + 2], C[3] = e[t + 3], C[4] = e[t + 4], C[5] = e[t + 5], C[6] = e[t + 6], C[7] = e[t + 7], Sn[0];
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
function Nn(e, t) {
	return RangeError(`index out of range: ${e.pos} + ${t ?? 1} > ${e.len}`);
}
function Pn(e, t) {
	return (e[t - 4] | e[t - 3] << 8 | e[t - 2] << 16 | e[t - 1] << 24) >>> 0;
}
var Fn = class {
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
		if ((this.pos += 5) > this.len) throw this.pos = this.len, Nn(this, 10);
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
		if (this.pos + 4 > this.len) throw Nn(this, 4);
		return Pn(this.buf, this.pos += 4);
	}
	sfixed32() {
		if (this.pos + 4 > this.len) throw Nn(this, 4);
		return Pn(this.buf, this.pos += 4) | 0;
	}
	float() {
		if (this.pos + 4 > this.len) throw Nn(this, 4);
		let e = xn(this.buf, this.pos);
		return this.pos += 4, e;
	}
	double() {
		/* istanbul ignore if */
		if (this.pos + 8 > this.len) throw Nn(this, 4);
		let e = wn(this.buf, this.pos);
		return this.pos += 8, e;
	}
	bytes() {
		let e = this.uint32(), t = this.pos, n = this.pos + e;
		/* istanbul ignore if */
		if (n > this.len) throw Nn(this, e);
		return this.pos += e, t === n ? /* @__PURE__ */ new Uint8Array() : this.buf.subarray(t, n);
	}
	string() {
		let e = this.bytes();
		return jn(e, 0, e.length);
	}
	skip(e) {
		if (typeof e == "number") {
			/* istanbul ignore if */
			if (this.pos + e > this.len) throw Nn(this, e);
			this.pos += e;
		} else do
			/* istanbul ignore if */
			if (this.pos >= this.len) throw Nn(this);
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
				if (this.pos >= this.len) throw Nn(this);
				if (e.lo = (e.lo | (this.buf[this.pos] & 127) << t * 7) >>> 0, this.buf[this.pos++] < 128) return e;
			}
			return e.lo = (e.lo | (this.buf[this.pos++] & 127) << t * 7) >>> 0, e;
		}
		if (this.len - this.pos > 4) {
			for (; t < 5; ++t) if (e.hi = (e.hi | (this.buf[this.pos] & 127) << t * 7 + 3) >>> 0, this.buf[this.pos++] < 128) return e;
		} else for (; t < 5; ++t) {
			if (this.pos >= this.len) throw Nn(this);
			if (e.hi = (e.hi | (this.buf[this.pos] & 127) << t * 7 + 3) >>> 0, this.buf[this.pos++] < 128) return e;
		}
		throw Error("invalid varint encoding");
	}
	readFixed64() {
		if (this.pos + 8 > this.len) throw Nn(this, 8);
		return new Dn(Pn(this.buf, this.pos += 4), Pn(this.buf, this.pos += 4));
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
function In(e) {
	return new Fn(e instanceof Uint8Array ? e : e.subarray());
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/decode.js
function Ln(e, t, n) {
	let r = In(e);
	return t.decode(r, void 0, n);
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/bytes.js
function Rn(e, t) {
	if (e === t) return !0;
	if (e.byteLength !== t.byteLength) return !1;
	for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function zn(e) {
	if (e instanceof Uint8Array && e.constructor.name === "Uint8Array") return e;
	if (e instanceof ArrayBuffer) return new Uint8Array(e);
	if (ArrayBuffer.isView(e)) return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
	throw Error("Unknown type, must be binary type");
}
function Bn(e) {
	return new TextEncoder().encode(e);
}
function Vn(e) {
	return new TextDecoder().decode(e);
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/vendor/base-x.js
function Hn(e, t) {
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
var Un = Hn, Wn = class {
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
}, Gn = class {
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
		return qn(this, e);
	}
}, Kn = class {
	decoders;
	constructor(e) {
		this.decoders = e;
	}
	or(e) {
		return qn(this, e);
	}
	decode(e) {
		let t = e[0], n = this.decoders[t];
		if (n != null) return n.decode(e);
		throw RangeError(`Unable to decode multibase string ${JSON.stringify(e)}, only inputs prefixed with ${Object.keys(this.decoders)} are supported`);
	}
};
function qn(e, t) {
	return new Kn({
		...e.decoders ?? { [e.prefix]: e },
		...t.decoders ?? { [t.prefix]: t }
	});
}
var Jn = class {
	name;
	prefix;
	baseEncode;
	baseDecode;
	encoder;
	decoder;
	constructor(e, t, n, r) {
		this.name = e, this.prefix = t, this.baseEncode = n, this.baseDecode = r, this.encoder = new Wn(e, t, n), this.decoder = new Gn(e, t, r);
	}
	encode(e) {
		return this.encoder.encode(e);
	}
	decode(e) {
		return this.decoder.decode(e);
	}
};
function Yn({ name: e, prefix: t, encode: n, decode: r }) {
	return new Jn(e, t, n, r);
}
function Xn({ name: e, prefix: t, alphabet: n }) {
	let { encode: r, decode: i } = Un(n, e);
	return Yn({
		prefix: t,
		name: e,
		encode: r,
		decode: (e) => zn(i(e))
	});
}
function Zn(e, t, n, r) {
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
function Qn(e, t, n) {
	let r = t[t.length - 1] === "=", i = (1 << n) - 1, a = "", o = 0, s = 0;
	for (let r = 0; r < e.length; ++r) for (s = s << 8 | e[r], o += 8; o > n;) o -= n, a += t[i & s >> o];
	if (o !== 0 && (a += t[i & s << n - o]), r) for (; a.length * n & 7;) a += "=";
	return a;
}
function $n(e) {
	let t = {};
	for (let n = 0; n < e.length; ++n) t[e[n]] = n;
	return t;
}
function w({ name: e, prefix: t, bitsPerChar: n, alphabet: r }) {
	let i = $n(r);
	return Yn({
		prefix: t,
		name: e,
		encode(e) {
			return Qn(e, r, n);
		},
		decode(t) {
			return Zn(t, i, n, e);
		}
	});
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/bases/base10.js
var er = /* @__PURE__ */ c({ base10: () => tr }), tr = Xn({
	prefix: "9",
	name: "base10",
	alphabet: "0123456789"
}), nr = /* @__PURE__ */ c({
	base16: () => rr,
	base16upper: () => ir
}), rr = w({
	prefix: "f",
	name: "base16",
	alphabet: "0123456789abcdef",
	bitsPerChar: 4
}), ir = w({
	prefix: "F",
	name: "base16upper",
	alphabet: "0123456789ABCDEF",
	bitsPerChar: 4
}), ar = /* @__PURE__ */ c({ base2: () => or }), or = w({
	prefix: "0",
	name: "base2",
	alphabet: "01",
	bitsPerChar: 1
}), sr = /* @__PURE__ */ c({ base256emoji: () => pr }), cr = Array.from("🚀🪐☄🛰🌌🌑🌒🌓🌔🌕🌖🌗🌘🌍🌏🌎🐉☀💻🖥💾💿😂❤😍🤣😊🙏💕😭😘👍😅👏😁🔥🥰💔💖💙😢🤔😆🙄💪😉☺👌🤗💜😔😎😇🌹🤦🎉💞✌✨🤷😱😌🌸🙌😋💗💚😏💛🙂💓🤩😄😀🖤😃💯🙈👇🎶😒🤭❣😜💋👀😪😑💥🙋😞😩😡🤪👊🥳😥🤤👉💃😳✋😚😝😴🌟😬🙃🍀🌷😻😓⭐✅🥺🌈😈🤘💦✔😣🏃💐☹🎊💘😠☝😕🌺🎂🌻😐🖕💝🙊😹🗣💫💀👑🎵🤞😛🔴😤🌼😫⚽🤙☕🏆🤫👈😮🙆🍻🍃🐶💁😲🌿🧡🎁⚡🌞🎈❌✊👋😰🤨😶🤝🚶💰🍓💢🤟🙁🚨💨🤬✈🎀🍺🤓😙💟🌱😖👶🥴▶➡❓💎💸⬇😨🌚🦋😷🕺⚠🙅😟😵👎🤲🤠🤧📌🔵💅🧐🐾🍒😗🤑🌊🤯🐷☎💧😯💆👆🎤🙇🍑❄🌴💣🐸💌📍🥀🤢👅💡💩👐📸👻🤐🤮🎼🥵🚩🍎🍊👼💍📣🥂"), lr = cr.reduce((e, t, n) => (e[n] = t, e), []), ur = cr.reduce((e, t, n) => {
	let r = t.codePointAt(0);
	if (r == null) throw Error(`Invalid character: ${t}`);
	return e[r] = n, e;
}, []);
function dr(e) {
	return e.reduce((e, t) => (e += lr[t], e), "");
}
function fr(e) {
	let t = [];
	for (let n of e) {
		let e = n.codePointAt(0);
		if (e == null) throw Error(`Invalid character: ${n}`);
		let r = ur[e];
		if (r == null) throw Error(`Non-base256emoji character: ${n}`);
		t.push(r);
	}
	return new Uint8Array(t);
}
var pr = Yn({
	prefix: "🚀",
	name: "base256emoji",
	encode: dr,
	decode: fr
}), mr = /* @__PURE__ */ c({
	base32: () => hr,
	base32hex: () => yr,
	base32hexpad: () => xr,
	base32hexpadupper: () => Sr,
	base32hexupper: () => br,
	base32pad: () => _r,
	base32padupper: () => vr,
	base32upper: () => gr,
	base32z: () => Cr
}), hr = w({
	prefix: "b",
	name: "base32",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567",
	bitsPerChar: 5
}), gr = w({
	prefix: "B",
	name: "base32upper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",
	bitsPerChar: 5
}), _r = w({
	prefix: "c",
	name: "base32pad",
	alphabet: "abcdefghijklmnopqrstuvwxyz234567=",
	bitsPerChar: 5
}), vr = w({
	prefix: "C",
	name: "base32padupper",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=",
	bitsPerChar: 5
}), yr = w({
	prefix: "v",
	name: "base32hex",
	alphabet: "0123456789abcdefghijklmnopqrstuv",
	bitsPerChar: 5
}), br = w({
	prefix: "V",
	name: "base32hexupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV",
	bitsPerChar: 5
}), xr = w({
	prefix: "t",
	name: "base32hexpad",
	alphabet: "0123456789abcdefghijklmnopqrstuv=",
	bitsPerChar: 5
}), Sr = w({
	prefix: "T",
	name: "base32hexpadupper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=",
	bitsPerChar: 5
}), Cr = w({
	prefix: "h",
	name: "base32z",
	alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769",
	bitsPerChar: 5
}), wr = /* @__PURE__ */ c({
	base36: () => Tr,
	base36upper: () => Er
}), Tr = Xn({
	prefix: "k",
	name: "base36",
	alphabet: "0123456789abcdefghijklmnopqrstuvwxyz"
}), Er = Xn({
	prefix: "K",
	name: "base36upper",
	alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
}), Dr = /* @__PURE__ */ c({
	base58btc: () => Or,
	base58flickr: () => kr
}), Or = Xn({
	name: "base58btc",
	prefix: "z",
	alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
}), kr = Xn({
	name: "base58flickr",
	prefix: "Z",
	alphabet: "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"
}), Ar = /* @__PURE__ */ c({
	base64: () => jr,
	base64pad: () => Mr,
	base64url: () => Nr,
	base64urlpad: () => Pr
}), jr = w({
	prefix: "m",
	name: "base64",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
	bitsPerChar: 6
}), Mr = w({
	prefix: "M",
	name: "base64pad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
	bitsPerChar: 6
}), Nr = w({
	prefix: "u",
	name: "base64url",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
	bitsPerChar: 6
}), Pr = w({
	prefix: "U",
	name: "base64urlpad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=",
	bitsPerChar: 6
}), Fr = /* @__PURE__ */ c({ base8: () => Ir }), Ir = w({
	prefix: "7",
	name: "base8",
	alphabet: "01234567",
	bitsPerChar: 3
}), Lr = /* @__PURE__ */ c({ identity: () => Rr }), Rr = Yn({
	prefix: "\0",
	name: "identity",
	encode: (e) => Vn(e),
	decode: (e) => Bn(e)
});
new TextEncoder();
var zr = new TextDecoder();
function Br(e) {
	return JSON.parse(zr.decode(e));
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/codecs/raw.js
var Vr = /* @__PURE__ */ c({
	code: () => 85,
	decode: () => Ur,
	encode: () => Hr,
	name: () => "raw"
});
function Hr(e) {
	return zn(e);
}
function Ur(e) {
	return zn(e);
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/vendor/varint.js
var Wr = Jr, Gr = 128, Kr = -128, qr = 2 ** 31;
function Jr(e, t, n) {
	t ||= [], n ||= 0;
	for (var r = n; e >= qr;) t[n++] = e & 255 | Gr, e /= 128;
	for (; e & Kr;) t[n++] = e & 255 | Gr, e >>>= 7;
	return t[n] = e | 0, Jr.bytes = n - r + 1, t;
}
var Yr = Qr, Xr = 128, Zr = 127;
function Qr(e, t) {
	var n = 0, t = t || 0, r = 0, i = t, a, o = e.length;
	do {
		if (i >= o) throw Qr.bytes = 0, RangeError("Could not decode varint");
		a = e[i++], n += r < 28 ? (a & Zr) << r : (a & Zr) * 2 ** r, r += 7;
	} while (a >= Xr);
	return Qr.bytes = i - t, n;
}
var $r = 128, ei = 2 ** 14, ti = 2 ** 21, ni = 2 ** 28, ri = 2 ** 35, ii = 2 ** 42, ai = 2 ** 49, oi = 2 ** 56, si = 2 ** 63, ci = {
	encode: Wr,
	decode: Yr,
	encodingLength: function(e) {
		return e < $r ? 1 : e < ei ? 2 : e < ti ? 3 : e < ni ? 4 : e < ri ? 5 : e < ii ? 6 : e < ai ? 7 : e < oi ? 8 : e < si ? 9 : 10;
	}
};
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/varint.js
function li(e, t = 0) {
	return [ci.decode(e, t), ci.decode.bytes];
}
function ui(e, t, n = 0) {
	return ci.encode(e, t, n), t;
}
function di(e) {
	return ci.encodingLength(e);
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/hashes/digest.js
function fi(e, t) {
	let n = t.byteLength, r = di(e), i = r + di(n), a = new Uint8Array(i + n);
	return ui(e, a, 0), ui(n, a, r), a.set(t, i), new hi(e, n, t, a);
}
function pi(e) {
	let t = zn(e), [n, r] = li(t), [i, a] = li(t.subarray(r)), o = t.subarray(r + a);
	if (o.byteLength !== i) throw Error("Incorrect length");
	return new hi(n, i, o, t);
}
function mi(e, t) {
	if (e === t) return !0;
	{
		let n = t;
		return e.code === n.code && e.size === n.size && n.bytes instanceof Uint8Array && Rn(e.bytes, n.bytes);
	}
}
var hi = class {
	code;
	size;
	digest;
	bytes;
	constructor(e, t, n, r) {
		this.code = e, this.size = t, this.digest = n, this.bytes = r;
	}
}, gi = /* @__PURE__ */ c({ identity: () => xi }), _i = 0, vi = "identity", yi = zn;
function bi(e, t) {
	if (t?.truncate != null && t.truncate !== e.byteLength) {
		if (t.truncate < 0 || t.truncate > e.byteLength) throw Error(`Invalid truncate option, must be less than or equal to ${e.byteLength}`);
		e = e.subarray(0, t.truncate);
	}
	return fi(_i, yi(e));
}
var xi = {
	code: _i,
	name: vi,
	encode: yi,
	digest: bi
}, Si = 20;
function Ci({ name: e, code: t, encode: n, minDigestLength: r, maxDigestLength: i }) {
	return new wi(e, t, n, r, i);
}
var wi = class {
	name;
	code;
	encode;
	minDigestLength;
	maxDigestLength;
	constructor(e, t, n, r, i) {
		this.name = e, this.code = t, this.encode = n, this.minDigestLength = r ?? Si, this.maxDigestLength = i;
	}
	digest(e, t) {
		if (t?.truncate != null) {
			if (t.truncate < this.minDigestLength) throw Error(`Invalid truncate option, must be greater than or equal to ${this.minDigestLength}`);
			if (this.maxDigestLength != null && t.truncate > this.maxDigestLength) throw Error(`Invalid truncate option, must be less than or equal to ${this.maxDigestLength}`);
		}
		if (e instanceof Uint8Array) {
			let n = this.encode(e);
			return n instanceof Uint8Array ? Ti(n, this.code, t?.truncate) : n.then((e) => Ti(e, this.code, t?.truncate));
		}
		throw Error("Unknown type, must be binary type");
	}
};
function Ti(e, t, n) {
	if (n != null && n !== e.byteLength) {
		if (n > e.byteLength) throw Error(`Invalid truncate option, must be less than or equal to ${e.byteLength}`);
		e = e.subarray(0, n);
	}
	return fi(t, e);
}
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/hashes/sha2-browser.js
var Ei = /* @__PURE__ */ c({
	sha256: () => Oi,
	sha512: () => ki
});
function Di(e) {
	return async (t) => new Uint8Array(await crypto.subtle.digest(e, t));
}
var Oi = Ci({
	name: "sha2-256",
	code: 18,
	encode: Di("SHA-256")
}), ki = Ci({
	name: "sha2-512",
	code: 19,
	encode: Di("SHA-512")
});
// node_modules/.pnpm/multiformats@13.4.2/node_modules/multiformats/dist/src/cid.js
function Ai(e, t) {
	let { bytes: n, version: r } = e;
	switch (r) {
		case 0: return Pi(n, Mi(e), t ?? Or.encoder);
		default: return Fi(n, Mi(e), t ?? hr.encoder);
	}
}
var ji = /* @__PURE__ */ new WeakMap();
function Mi(e) {
	let t = ji.get(e);
	if (t == null) {
		let t = /* @__PURE__ */ new Map();
		return ji.set(e, t), t;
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
				if (t !== Ii) throw Error("Cannot convert a non dag-pb CID to CIDv0");
				if (n.code !== Li) throw Error("Cannot convert non sha2-256 multihash CID to CIDv0");
				return e.createV0(n);
			}
			default: throw Error(`Can not convert CID version ${this.version} to version 0. This is a bug please report`);
		}
	}
	toV1() {
		switch (this.version) {
			case 0: {
				let { code: t, digest: n } = this.multihash, r = fi(t, n);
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
		return n != null && e.code === n.code && e.version === n.version && mi(e.multihash, n.multihash);
	}
	toString(e) {
		return Ai(this, e);
	}
	toJSON() {
		return { "/": Ai(this) };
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
			return new e(t, r, i, a ?? Ri(t, r, i.bytes));
		}
		if (n[zi] === !0) {
			let { version: t, multihash: r, code: i } = n, a = pi(r);
			return e.create(t, i, a);
		}
		return null;
	}
	static create(t, n, r) {
		if (typeof n != "number") throw Error("String codecs are no longer supported");
		if (!(r.bytes instanceof Uint8Array)) throw Error("Invalid digest");
		switch (t) {
			case 0:
				if (n !== Ii) throw Error(`Version 0 CID must use dag-pb (code: ${Ii}) block encoding`);
				return new e(t, n, r, r.bytes);
			case 1: {
				let i = Ri(t, n, r.bytes);
				return new e(t, n, r, i);
			}
			default: throw Error("Invalid version");
		}
	}
	static createV0(t) {
		return e.create(0, Ii, t);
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
		let n = e.inspectBytes(t), r = n.size - n.multihashSize, i = zn(t.subarray(r, r + n.multihashSize));
		if (i.byteLength !== n.multihashSize) throw Error("Incorrect length");
		let a = i.subarray(n.multihashSize - n.digestSize), o = new hi(n.multihashCode, n.digestSize, a, i);
		return [n.version === 0 ? e.createV0(o) : e.createV1(n.codec, o), t.subarray(n.size)];
	}
	static inspectBytes(e) {
		let t = 0, n = () => {
			let [n, r] = li(e.subarray(t));
			return t += r, n;
		}, r = n(), i = Ii;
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
		let [r, i] = Ni(t, n), a = e.decode(i);
		if (a.version === 0 && t[0] !== "Q") throw Error("Version 0 CID string must not include multibase prefix");
		return Mi(a).set(r, t), a;
	}
};
function Ni(e, t) {
	switch (e[0]) {
		case "Q": {
			let n = t ?? Or;
			return [Or.prefix, n.decode(`${Or.prefix}${e}`)];
		}
		case Or.prefix: {
			let n = t ?? Or;
			return [Or.prefix, n.decode(e)];
		}
		case hr.prefix: {
			let n = t ?? hr;
			return [hr.prefix, n.decode(e)];
		}
		case Tr.prefix: {
			let n = t ?? Tr;
			return [Tr.prefix, n.decode(e)];
		}
		default:
			if (t == null) throw Error("To parse non base32, base36 or base58btc encoded CID multibase decoder must be provided");
			return [e[0], t.decode(e)];
	}
}
function Pi(e, t, n) {
	let { prefix: r } = n;
	if (r !== Or.prefix) throw Error(`Cannot string encode V0 in ${n.name} encoding`);
	let i = t.get(r);
	if (i == null) {
		let i = n.encode(e).slice(1);
		return t.set(r, i), i;
	}
	return i;
}
function Fi(e, t, n) {
	let { prefix: r } = n, i = t.get(r);
	if (i == null) {
		let i = n.encode(e);
		return t.set(r, i), i;
	}
	return i;
}
var Ii = 112, Li = 18;
function Ri(e, t, n) {
	let r = di(e), i = r + di(t), a = new Uint8Array(i + n.byteLength);
	return ui(e, a, 0), ui(t, a, r), a.set(n, i), a;
}
var zi = Symbol.for("@ipld/js-cid/CID"), Bi = {
	...Lr,
	...ar,
	...Fr,
	...er,
	...nr,
	...mr,
	...wr,
	...Dr,
	...Ar,
	...sr
};
({
	...Ei,
	...gi
});
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/util/bases.js
function Vi(e, t, n, r) {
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
var Hi = Vi("utf8", "u", (e) => "u" + new TextDecoder("utf8").decode(e), (e) => new TextEncoder().encode(e.substring(1))), Ui = Vi("ascii", "a", (e) => {
	let t = "a";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return t;
}, (e) => {
	e = e.substring(1);
	let t = ee(e.length);
	for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
	return t;
}), Wi = {
	utf8: Hi,
	"utf-8": Hi,
	hex: Bi.base16,
	latin1: Ui,
	ascii: Ui,
	binary: Ui,
	...Bi
};
// node_modules/.pnpm/uint8arrays@5.1.1/node_modules/uint8arrays/dist/src/from-string.js
function Gi(e, t = "utf8") {
	let n = Wi[t];
	if (n == null) throw Error(`Unsupported encoding "${t}"`);
	return n.decoder.decode(`${n.prefix}${e}`);
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/utils/pool.js
function Ki(e) {
	let t = e ?? 8192, n = t >>> 1, r, i = t;
	return function(e) {
		if (e < 1 || e > n) return ee(e);
		i + e > t && (r = ee(t), i = 0);
		let a = r.subarray(i, i += e);
		return i & 7 && (i = (i | 7) + 1), a;
	};
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/utils/writer.js
var qi = class {
	fn;
	len;
	next;
	val;
	constructor(e, t, n) {
		this.fn = e, this.len = t, this.next = void 0, this.val = n;
	}
};
/* istanbul ignore next */
function Ji() {}
var Yi = class {
	head;
	tail;
	len;
	next;
	constructor(e) {
		this.head = e.head, this.tail = e.tail, this.len = e.len, this.next = e.states;
	}
}, Xi = Ki();
function Zi(e) {
	return globalThis.Buffer == null ? Xi(e) : ee(e);
}
var Qi = class {
	len;
	head;
	tail;
	states;
	constructor() {
		this.len = 0, this.head = new qi(Ji, 0, 0), this.tail = this.head, this.states = null;
	}
	_push(e, t, n) {
		return this.tail = this.tail.next = new qi(e, t, n), this.len += t, this;
	}
	uint32(e) {
		return this.len += (this.tail = this.tail.next = new ta((e >>>= 0) < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 268435456 ? 4 : 5, e)).len, this;
	}
	int32(e) {
		return e < 0 ? this._push(na, 10, Dn.fromNumber(e)) : this.uint32(e);
	}
	sint32(e) {
		return this.uint32((e << 1 ^ e >> 31) >>> 0);
	}
	uint64(e) {
		let t = Dn.fromBigInt(e);
		return this._push(na, t.length(), t);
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
		return this._push(na, t.length(), t);
	}
	sint64Number(e) {
		let t = Dn.fromNumber(e).zzEncode();
		return this._push(na, t.length(), t);
	}
	sint64String(e) {
		return this.sint64(BigInt(e));
	}
	bool(e) {
		return this._push($i, 1, +!!e);
	}
	fixed32(e) {
		return this._push(ra, 4, e >>> 0);
	}
	sfixed32(e) {
		return this.fixed32(e);
	}
	fixed64(e) {
		let t = Dn.fromBigInt(e);
		return this._push(ra, 4, t.lo)._push(ra, 4, t.hi);
	}
	fixed64Number(e) {
		let t = Dn.fromNumber(e);
		return this._push(ra, 4, t.lo)._push(ra, 4, t.hi);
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
		return t === 0 ? this._push($i, 1, 0) : this.uint32(t)._push(ia, t, e);
	}
	string(e) {
		let t = An(e);
		return t === 0 ? this._push($i, 1, 0) : this.uint32(t)._push(Mn, t, e);
	}
	fork() {
		return this.states = new Yi(this), this.head = this.tail = new qi(Ji, 0, 0), this.len = 0, this;
	}
	reset() {
		return this.states == null ? (this.head = this.tail = new qi(Ji, 0, 0), this.len = 0) : (this.head = this.states.head, this.tail = this.states.tail, this.len = this.states.len, this.states = this.states.next), this;
	}
	ldelim() {
		let e = this.head, t = this.tail, n = this.len;
		return this.reset().uint32(n), n !== 0 && (this.tail.next = e.next, this.tail = t, this.len += n), this;
	}
	finish() {
		let e = this.head.next, t = Zi(this.len), n = 0;
		for (; e != null;) e.fn(e.val, t, n), n += e.len, e = e.next;
		return t;
	}
};
function $i(e, t, n) {
	t[n] = e & 255;
}
function ea(e, t, n) {
	for (; e > 127;) t[n++] = e & 127 | 128, e >>>= 7;
	t[n] = e;
}
var ta = class extends qi {
	next;
	constructor(e, t) {
		super(ea, e, t), this.next = void 0;
	}
};
function na(e, t, n) {
	for (; e.hi !== 0;) t[n++] = e.lo & 127 | 128, e.lo = (e.lo >>> 7 | e.hi << 25) >>> 0, e.hi >>>= 7;
	for (; e.lo > 127;) t[n++] = e.lo & 127 | 128, e.lo >>>= 7;
	t[n++] = e.lo;
}
function ra(e, t, n) {
	t[n] = e & 255, t[n + 1] = e >>> 8 & 255, t[n + 2] = e >>> 16 & 255, t[n + 3] = e >>> 24;
}
function ia(e, t, n) {
	t.set(e, n);
}
globalThis.Buffer != null && (Qi.prototype.bytes = function(e) {
	let t = e.length >>> 0;
	return this.uint32(t), t > 0 && this._push(aa, t, e), this;
}, Qi.prototype.string = function(e) {
	let t = globalThis.Buffer.byteLength(e);
	return this.uint32(t), t > 0 && this._push(oa, t, e), this;
});
function aa(e, t, n) {
	t.set(e, n);
}
function oa(e, t, n) {
	e.length < 40 ? Mn(e, t, n) : t.utf8Write == null ? t.set(Gi(e), n) : t.utf8Write(e, n);
}
function sa() {
	return new Qi();
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/encode.js
function ca(e, t) {
	let n = sa();
	return t.encode(e, n, { lengthDelimited: !1 }), n.finish();
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/stream.js
function* la(e, t, n) {
	let r = In(e);
	yield* t.stream(r, void 0, "$", n);
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/codec.js
var ua = {
	VARINT: 0,
	BIT64: 1,
	LENGTH_DELIMITED: 2,
	START_GROUP: 3,
	END_GROUP: 4,
	BIT32: 5
};
function da(e, t, n, r, i) {
	return {
		name: e,
		type: t,
		encode: n,
		decode: r,
		stream: i
	};
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/codecs/enum.js
function fa(e) {
	function t(t) {
		if (e[t.toString()] == null) throw Error("Invalid enum value");
		return e[t];
	}
	return da("enum", ua.VARINT, function(e, n) {
		let r = t(e);
		n.int32(r);
	}, function(e) {
		return t(e.int32());
	}, function* (e) {
		yield t(e.int32());
	});
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/codecs/message.js
function pa(e, t, n) {
	return da("message", ua.LENGTH_DELIMITED, e, t, n);
}
// node_modules/.pnpm/protons-runtime@6.0.2/node_modules/protons-runtime/dist/src/index.js
var ma = class extends Error {
	code = "ERR_MAX_LENGTH";
	name = "MaxLengthError";
}, ha;
(function(e) {
	(function(e) {
		e.Raw = "Raw", e.Directory = "Directory", e.File = "File", e.Metadata = "Metadata", e.Symlink = "Symlink", e.HAMTShard = "HAMTShard";
	})(e.DataType ||= {});
	let t;
	(function(e) {
		e[e.Raw = 0] = "Raw", e[e.Directory = 1] = "Directory", e[e.File = 2] = "File", e[e.Metadata = 3] = "Metadata", e[e.Symlink = 4] = "Symlink", e[e.HAMTShard = 5] = "HAMTShard";
	})(t ||= {}), (function(e) {
		e.codec = () => fa(t);
	})(e.DataType ||= {});
	let n;
	e.codec = () => (n ??= pa((t, n, r = {}) => {
		if (r.lengthDelimited !== !1 && n.fork(), t.Type != null && (n.uint32(8), e.DataType.codec().encode(t.Type, n)), t.Data != null && (n.uint32(18), n.bytes(t.Data)), t.filesize != null && (n.uint32(24), n.uint64(t.filesize)), t.blocksizes != null && t.blocksizes.length > 0) for (let e of t.blocksizes) n.uint32(32), n.uint64(e);
		t.hashType != null && (n.uint32(40), n.uint64(t.hashType)), t.fanout != null && (n.uint32(48), n.uint64(t.fanout)), t.mode != null && (n.uint32(56), n.uint32(t.mode)), t.mtime != null && (n.uint32(66), ga.codec().encode(t.mtime, n)), r.lengthDelimited !== !1 && n.ldelim();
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
					if (r.limits?.blocksizes != null && i.blocksizes.length === r.limits.blocksizes) throw new ma("Decode error - repeated field \"blocksizes\" had too many elements");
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
					i.mtime = ga.codec().decode(t, t.uint32(), { limits: r.limits?.mtime });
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
					if (i.limits?.blocksizes != null && a.blocksizes === i.limits.blocksizes) throw new ma("Streaming decode error - repeated field \"blocksizes\" had too many elements");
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
					yield* ga.codec().stream(t, t.uint32(), `${r}.mtime`, { limits: i.limits?.mtime });
					break;
				default: t.skipType(n & 7);
			}
		}
	}), n);
	function r(t) {
		return ca(t, e.codec());
	}
	e.encode = r;
	function i(t, n) {
		return Ln(t, e.codec(), n);
	}
	e.decode = i;
	function a(t, n) {
		return la(t, e.codec(), n);
	}
	e.stream = a;
})(ha ||= {});
var ga;
(function(e) {
	let t;
	e.codec = () => (t ??= pa((e, t, n = {}) => {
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
		return ca(t, e.codec());
	}
	e.encode = n;
	function r(t, n) {
		return Ln(t, e.codec(), n);
	}
	e.decode = r;
	function i(t, n) {
		return la(t, e.codec(), n);
	}
	e.stream = i;
})(ga ||= {});
var _a;
(function(e) {
	let t;
	e.codec = () => (t ??= pa((e, t, n = {}) => {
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
		return ca(t, e.codec());
	}
	e.encode = n;
	function r(t, n) {
		return Ln(t, e.codec(), n);
	}
	e.decode = r;
	function i(t, n) {
		return la(t, e.codec(), n);
	}
	e.stream = i;
})(_a ||= {});
// node_modules/.pnpm/ipfs-unixfs@12.0.2/node_modules/ipfs-unixfs/dist/src/index.js
var va = {
	Raw: "raw",
	Directory: "directory",
	File: "file",
	Metadata: "metadata",
	Symlink: "symlink",
	HAMTShard: "hamt-sharded-directory"
}, ya = ["directory", "hamt-sharded-directory"], ba = 420, xa = 493, E = class e {
	static unmarshal(t) {
		let n = ha.decode(t), r = new e({
			type: va[n.Type == null ? "File" : n.Type.toString()],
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
		if (t != null && !Object.values(va).includes(t)) throw new on("Type: " + t + " is not valid");
		this.type = t ?? "file", this.data = n, this.hashType = i, this.fanout = a, this.blockSizes = r ?? [], this._originalMode = 0, this.mode = s, this.mtime = o;
	}
	set mode(e) {
		this._mode = e == null ? this.isDirectory() ? xa : ba : e & 4095;
	}
	get mode() {
		return this._mode;
	}
	isDirectory() {
		return ya.includes(this.type);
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
				e = ha.DataType.Raw;
				break;
			case "directory":
				e = ha.DataType.Directory;
				break;
			case "file":
				e = ha.DataType.File;
				break;
			case "metadata":
				e = ha.DataType.Metadata;
				break;
			case "symlink":
				e = ha.DataType.Symlink;
				break;
			case "hamt-sharded-directory":
				e = ha.DataType.HAMTShard;
				break;
			default: throw new on(`Type: ${e} is not valid`);
		}
		let t = this.data;
		(this.data == null || this.data.length === 0) && (t = void 0);
		let n;
		this.mode != null && (n = this._originalMode & 4294963200 | (this.mode ?? 0), n === ba && !this.isDirectory() && (n = void 0), n === xa && this.isDirectory() && (n = void 0));
		let r;
		return this.mtime != null && (r = {
			Seconds: this.mtime.secs,
			FractionalNanoseconds: this.mtime.nsecs
		}), ha.encode({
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
}, Sa = class extends Event {
	type;
	detail;
	constructor(e, t) {
		super(e), this.type = e, this.detail = t;
	}
}, Ca = async (e, t, n) => {
	n.codec ??= rn;
	let r = await Oi.digest(e), i = T.create(n.cidVersion ?? 1, n.codec.code, r);
	return await t.put(i, e, n), i;
};
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dag-builder/buffer-importer.js
function wa(e) {
	return async function* (t, n) {
		let r = 0n;
		for await (let i of t.content) yield async () => {
			let a, o = {
				codec: rn,
				cidVersion: e.cidVersion,
				onProgress: e.onProgress
			};
			e.rawLeaves ? (o.codec = Vr, o.cidVersion = 1) : (a = new E({
				type: e.leafType,
				data: i
			}), i = b({
				Data: a.marshal(),
				Links: []
			}));
			let s = await Ca(i, n, o);
			return r += BigInt(i.byteLength), e.onProgress?.(new Sa("unixfs:importer:progress:file:write", {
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
var Ta = class e extends Error {
	static name = "InvalidParametersError";
	static code = "ERR_INVALID_PARAMS";
	name = e.name;
	code = e.code;
	constructor(e = "Invalid parameters") {
		super(e);
	}
}, Ea = class e extends Error {
	static name = "InvalidContentError";
	static code = "ERR_INVALID_CONTENT";
	name = e.name;
	code = e.code;
	constructor(e = "Invalid content") {
		super(e);
	}
}, Da = class extends Error {
	static name = "InvalidShardingStrategyError";
	static code = "ERR_SHARDING_STRATEGY";
	name = Ea.name;
	code = Ea.code;
}, Oa = async (e, t, n) => {
	let r = new E({
		type: "directory",
		mtime: e.mtime,
		mode: e.mode
	}), i = b(Qt({ Data: r.marshal() }));
	return {
		cid: await Ca(i, t, n),
		path: e.path,
		unixfs: r,
		size: BigInt(i.length),
		originalPath: e.originalPath,
		block: i
	};
};
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dag-builder/file.js
async function* ka(e, t, n) {
	let r = -1, i;
	for await (let a of h(n.bufferImporter(e, t), n.blockWriteConcurrency)) r++, r === 0 ? i = {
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
function Aa(e) {
	return e.single === !0;
}
var ja = (e, t, n) => async function(r) {
	if (r.length === 1 && Aa(r[0]) && n.reduceSingleLeafToSelf) {
		let i = r[0], a = i.block;
		return Aa(i) && (e.mtime !== void 0 || e.mode !== void 0) && (i.unixfs = new E({
			type: "file",
			mtime: e.mtime,
			mode: e.mode,
			data: i.block
		}), a = {
			Data: i.unixfs.marshal(),
			Links: []
		}, i.block = b(Qt(a)), i.cid = await Ca(i.block, t, {
			...n,
			cidVersion: n.cidVersion
		}), i.size = BigInt(i.block.length)), n.onProgress?.(new Sa("unixfs:importer:progress:file:layout", {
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
	}, s = b(Qt(o)), c = await Ca(s, t, n);
	return n.onProgress?.(new Sa("unixfs:importer:progress:file:layout", {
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
}, Ma = async (e, t, n) => n.layout(ka(e, t, n), ja(e, t, n));
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dag-builder/index.js
function Na(e) {
	return Symbol.iterator in e;
}
function Pa(e) {
	return Symbol.asyncIterator in e;
}
function Fa(e) {
	try {
		if (e instanceof Uint8Array) return (async function* () {
			yield e;
		})();
		if (Na(e)) return (async function* () {
			yield* e;
		})();
		if (Pa(e)) return e;
	} catch {
		throw new Ea("Content was invalid");
	}
	throw new Ea("Content was invalid");
}
function Ia(e) {
	return async function* (t, n) {
		for await (let r of t) {
			let t;
			if (r.path != null && (t = r.path, r.path = r.path.split("/").filter((e) => e != null && e !== ".").join("/")), La(r)) {
				let i = {
					path: r.path,
					mtime: r.mtime,
					mode: r.mode,
					content: (async function* () {
						let t = 0n;
						for await (let n of e.chunker(e.chunkValidator(Fa(r.content)))) {
							let i = BigInt(n.byteLength);
							t += i, e.onProgress?.(new Sa("unixfs:importer:progress:file:read", {
								bytesRead: t,
								chunkSize: i,
								path: r.path
							})), yield n;
						}
					})(),
					originalPath: t
				}, a = e.fileBuilder ?? Ma;
				yield async () => a(i, n, e);
			} else if (r.path != null) {
				let i = {
					path: r.path,
					mtime: r.mtime,
					mode: r.mode,
					originalPath: t
				}, a = e.dirBuilder ?? Oa;
				yield async () => a(i, n, e);
			} else throw Error("Import candidate must have content or path or both");
		}
	};
}
function La(e) {
	return e.content != null;
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dag-builder/validate-chunks.js
var Ra = () => async function* (e) {
	for await (let t of e) {
		if (t.length === void 0) throw new Ea("Content was invalid");
		if (typeof t == "string" || t instanceof String) yield Gi(t.toString());
		else if (Array.isArray(t)) yield Uint8Array.from(t);
		else if (t instanceof Uint8Array) yield t;
		else throw new Ea("Content was invalid");
	}
}, za = 174;
function Ba(e) {
	let t = e?.maxChildrenPerNode ?? za;
	return async function e(n, r) {
		let i = [];
		for await (let e of m(n, t)) i.push(await r(e));
		return i.length > 1 ? e(i, r) : i[0];
	};
}
// node_modules/.pnpm/it-all@3.0.11/node_modules/it-all/dist/src/index.js
function Va(e) {
	return e[Symbol.asyncIterator] != null;
}
function Ha(e) {
	if (Va(e)) return (async () => {
		let t = [];
		for await (let n of e) t.push(n);
		return t;
	})();
	let t = [];
	for (let n of e) t.push(n);
	return t;
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dir.js
var Ua = class {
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
}, Wa = 2 ** 32, Ga = [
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
function Ka(e) {
	let t = 0;
	return e >= Wa && (e = Math.floor(e / Wa), t = 32), e >= 65536 && (e >>>= 16, t += 16), e >= 256 && (e >>>= 8, t += 8), t + Ga[e];
}
function qa(e) {
	return e % 2 == 0 && e++, Math.floor((Ka(e) + 6) / 7);
}
function Ja(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		r < 128 ? t++ : r < 2048 ? t += 2 : r >= 55296 && r <= 56319 && n + 1 < e.length ? (n++, t += 4) : t += 3;
	}
	return t;
}
function Ya(e, t, n) {
	let r = 1 + qa(t) + t;
	return r += 1 + qa(e) + e, r += 1 + qa(n), 1 + qa(r) + r;
}
var Xa = 493;
function Za(e, t) {
	let n = 2;
	if (e !== void 0 && e !== Xa && (n += 1 + qa(e)), t != null) {
		let e = 0, r = Number(t.secs);
		e += r < 0 ? 11 : 1 + qa(r), t.nsecs != null && (e += 5), n += 1 + qa(e) + e;
	}
	return 1 + qa(n) + n;
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dir-flat.js
function Qa(e, t) {
	return t?.cid != null && t?.size != null ? e + t.cid.byteLength : 0;
}
function $a(e, t) {
	return t?.cid != null && t?.size != null ? Ya(e, t.cid.byteLength, Number(t.size)) : 0;
}
var eo = class extends Ua {
	_children;
	constructor(e, t) {
		super(e, t), this._children = /* @__PURE__ */ new Map();
	}
	async put(e, t) {
		if (this.nodeSize !== void 0) {
			let n = this._children.get(e), r = Ja(e), i = this.options?.shardSplitStrategy;
			if (i === "links-bytes") this.nodeSize -= Qa(r, n), this.nodeSize += Qa(r, t);
			else if (i === "block-bytes") this.nodeSize -= $a(r, n), this.nodeSize += $a(r, t);
			else throw new Da(`Invalid shardSplitStrategy: ${i}`);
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
		return b(Qt({
			Data: e.marshal(),
			Links: t
		}));
	}
	async estimateNodeSize() {
		if (this.nodeSize !== void 0) return this.nodeSize;
		let e = this.options?.shardSplitStrategy;
		if (e === "links-bytes") {
			this.nodeSize = 0;
			for (let [e, t] of this._children.entries()) this.nodeSize += Qa(Ja(e), t);
		} else if (e === "block-bytes") {
			this.nodeSize = Za(this.mode, this.mtime);
			for (let [e, t] of this._children.entries()) this.nodeSize += $a(Ja(e), t);
		} else throw new Da(`Invalid shardSplitStrategy: ${e}`);
		return this.nodeSize;
	}
	async *flush(e) {
		let t = [];
		for (let [n, r] of this._children.entries()) {
			let i = r;
			if (r instanceof Ua) for await (let t of r.flush(e)) i = t, yield t;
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
		}, i = b(Qt(r)), a = await Ca(i, e, this.options), o = i.length + r.Links.reduce((e, t) => e + (t.Tsize ?? 0), 0);
		this.cid = a, this.size = o, yield {
			cid: a,
			unixfs: n,
			path: this.path,
			size: BigInt(o)
		};
	}
}, to = 20;
function no({ name: e, code: t, encode: n, minDigestLength: r, maxDigestLength: i }) {
	return new ro(e, t, n, r, i);
}
var ro = class {
	name;
	code;
	encode;
	minDigestLength;
	maxDigestLength;
	constructor(e, t, n, r, i) {
		this.name = e, this.code = t, this.encode = n, this.minDigestLength = r ?? to, this.maxDigestLength = i;
	}
	digest(e, t) {
		if (t?.truncate != null) {
			if (t.truncate < this.minDigestLength) throw Error(`Invalid truncate option, must be greater than or equal to ${this.minDigestLength}`);
			if (this.maxDigestLength != null && t.truncate > this.maxDigestLength) throw Error(`Invalid truncate option, must be less than or equal to ${this.maxDigestLength}`);
		}
		if (e instanceof Uint8Array) {
			let n = this.encode(e);
			return n instanceof Uint8Array ? io(n, this.code, t?.truncate) : n.then((e) => io(e, this.code, t?.truncate));
		}
		throw Error("Unknown type, must be binary type");
	}
};
function io(e, t, n) {
	if (n != null && n !== e.byteLength) {
		if (n > e.byteLength) throw Error(`Invalid truncate option, must be less than or equal to ${e.byteLength}`);
		e = e.subarray(0, n);
	}
	return mt(t, e);
}
// node_modules/.pnpm/@multiformats+murmur3@2.2.8/node_modules/@multiformats/murmur3/src/vendor/murmur.js
function ao(e, t) {
	let n = e.lo + t.lo >>> 0;
	return {
		lo: n,
		hi: e.hi + t.hi + +(n < e.lo) >>> 0
	};
}
function oo(e, t) {
	return e + t >>> 0;
}
function D(e, t) {
	let n = e.lo & 65535, r = e.lo >>> 16, i = t.lo & 65535, a = t.lo >>> 16, o = n * i, s = n * a, c = r * i, l = r * a, u = (o >>> 16) + (s & 65535) + (c & 65535) >>> 0, d = (u << 16 | o & 65535) >>> 0, f = l + (s >>> 16) + (c >>> 16) + (u >>> 16), p = Math.imul(e.lo, t.hi), m = Math.imul(e.hi, t.lo);
	return {
		lo: d,
		hi: f + p + m >>> 0
	};
}
function so(e, t) {
	return Math.imul(e, t) >>> 0;
}
function co(e, t) {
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
function O(e, t) {
	return {
		lo: (e.lo ^ t.lo) >>> 0,
		hi: (e.hi ^ t.hi) >>> 0
	};
}
function lo(e, t) {
	return t === 0 ? e : t < 32 ? {
		lo: (e.lo >>> t | e.hi << 32 - t) >>> 0,
		hi: e.hi >>> t
	} : {
		lo: e.hi >>> t - 32,
		hi: 0
	};
}
function k(e, t) {
	return {
		lo: e >>> 0,
		hi: t >>> 0
	};
}
function uo(e, t) {
	return (e << t | e >>> 32 - t) >>> 0;
}
function fo(e, t) {
	let n = t * 8, r = e[n] | e[n + 1] << 8 | e[n + 2] << 16 | e[n + 3] << 24, i = e[n + 4] | e[n + 5] << 8 | e[n + 6] << 16 | e[n + 7] << 24;
	return {
		lo: r >>> 0,
		hi: i >>> 0
	};
}
function po(e, t) {
	let n = t * 4;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16 | e[n + 3] << 24) >>> 0;
}
function mo(e) {
	return e = O(e, lo(e, 33)), e = D(e, k(3981806797, 4283543511)), e = O(e, lo(e, 33)), e = D(e, k(444984403, 3301882366)), e = O(e, lo(e, 33)), e;
}
function ho(e) {
	return e ^= e >>> 16, e = so(e, 2246822507), e ^= e >>> 13, e = so(e, 3266489909), e ^= e >>> 16, e;
}
function go(e, t = 0) {
	let n = k(t, 0), r = k(t, 0), i = e.length, a = Math.floor(i / 16), o = k(289559509, 2277735313), s = k(658871167, 1291169091);
	for (let t = 0; t < a; t++) {
		let i = fo(e, t * 2), a = fo(e, t * 2 + 1);
		i = D(i, o), i = co(i, 31), i = D(i, s), n = O(n, i), n = co(n, 27), n = ao(n, r), n = ao(D(n, k(5, 0)), k(1390208809, 0)), a = D(a, s), a = co(a, 33), a = D(a, o), r = O(r, a), r = co(r, 31), r = ao(r, n), r = ao(D(r, k(5, 0)), k(944331445, 0));
	}
	let c = k(0, 0), l = k(0, 0), u = e.slice(a * 16);
	switch (u.length) {
		case 15: l = O(l, k(0, u[14] << 16));
		case 14: l = O(l, k(0, u[13] << 8));
		case 13: l = O(l, k(0, u[12]));
		case 12: l = O(l, k(u[11] << 24, 0));
		case 11: l = O(l, k(u[10] << 16, 0));
		case 10: l = O(l, k(u[9] << 8, 0));
		case 9: l = O(l, k(u[8], 0)), l = D(l, s), l = co(l, 33), l = D(l, o), r = O(r, l);
		case 8: c = O(c, k(0, u[7] << 24));
		case 7: c = O(c, k(0, u[6] << 16));
		case 6: c = O(c, k(0, u[5] << 8));
		case 5: c = O(c, k(0, u[4]));
		case 4: c = O(c, k(u[3] << 24, 0));
		case 3: c = O(c, k(u[2] << 16, 0));
		case 2: c = O(c, k(u[1] << 8, 0));
		case 1: c = O(c, k(u[0], 0)), c = D(c, o), c = co(c, 31), c = D(c, s), n = O(n, c);
	}
	let d = k(i, 0);
	return n = O(n, d), r = O(r, d), n = ao(n, r), r = ao(r, n), n = mo(n), r = mo(r), n = ao(n, r), r = ao(r, n), new Uint8Array([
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
function _o(e, t = 0) {
	let n = t >>> 0, r = e.length, i = Math.floor(r / 4), a = 3432918353, o = 461845907;
	for (let t = 0; t < i; t++) {
		let r = po(e, t);
		r = so(r, a), r = uo(r, 15), r = so(r, o), n ^= r, n = uo(n, 13), n = oo(so(n, 5), 3864292196);
	}
	let s = e.slice(i * 4), c = 0;
	switch (s.length) {
		case 3: c ^= s[2] << 16;
		case 2: c ^= s[1] << 8;
		case 1: c ^= s[0], c = so(c, a), c = uo(c, 15), c = so(c, o), n ^= c;
	}
	return n ^= r, n = ho(n), n;
}
// node_modules/.pnpm/@multiformats+murmur3@2.2.8/node_modules/@multiformats/murmur3/src/index.js
function vo(e) {
	let t = [
		,
		,
		,
		,
	];
	for (let n = 0; n < 4; n++) t[n] = e & 255, e >>= 8;
	return new Uint8Array(t);
}
no({
	name: "murmur3-32",
	code: 35,
	encode: (e) => vo(_o(e))
});
var yo = no({
	name: "murmur3-128",
	code: 34,
	encode: (e) => go(e)
});
no({
	name: "murmur3-x64-64",
	code: 34,
	encode: (e) => go(e).subarray(0, 8)
});
// node_modules/.pnpm/interface-store@7.0.2/node_modules/interface-store/dist/src/errors.js
var bo = class e extends Error {
	static name = "NotFoundError";
	name = e.name;
	static code = "ERR_NOT_FOUND";
	code = e.code;
	constructor(e = "Not Found") {
		super(e);
	}
}, xo = class {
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
}, So = class extends xo {
	put(e, t, n) {
		return n?.signal?.throwIfAborted(), e;
	}
	get(e, t) {
		throw t?.signal?.throwIfAborted(), new bo();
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
}, Co = /* @__PURE__ */ u((/* @__PURE__ */ s(((e, t) => {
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
})))(), 1), wo = /* @__PURE__ */ c({ base10: () => To }), To = Ee({
	prefix: "9",
	name: "base10",
	alphabet: "0123456789"
}), Eo = /* @__PURE__ */ c({
	base16: () => Do,
	base16upper: () => Oo
}), Do = v({
	prefix: "f",
	name: "base16",
	alphabet: "0123456789abcdef",
	bitsPerChar: 4,
	caseInsensitive: !0
}), Oo = v({
	prefix: "F",
	name: "base16upper",
	alphabet: "0123456789ABCDEF",
	bitsPerChar: 4,
	caseInsensitive: !0
}), ko = /* @__PURE__ */ c({ base2: () => Ao }), Ao = v({
	prefix: "0",
	name: "base2",
	alphabet: "01",
	bitsPerChar: 1
}), jo = /* @__PURE__ */ c({ base256emoji: () => Lo }), Mo = Array.from("🚀🪐☄🛰🌌🌑🌒🌓🌔🌕🌖🌗🌘🌍🌏🌎🐉☀💻🖥💾💿😂❤😍🤣😊🙏💕😭😘👍😅👏😁🔥🥰💔💖💙😢🤔😆🙄💪😉☺👌🤗💜😔😎😇🌹🤦🎉💞✌✨🤷😱😌🌸🙌😋💗💚😏💛🙂💓🤩😄😀🖤😃💯🙈👇🎶😒🤭❣😜💋👀😪😑💥🙋😞😩😡🤪👊🥳😥🤤👉💃😳✋😚😝😴🌟😬🙃🍀🌷😻😓⭐✅🥺🌈😈🤘💦✔😣🏃💐☹🎊💘😠☝😕🌺🎂🌻😐🖕💝🙊😹🗣💫💀👑🎵🤞😛🔴😤🌼😫⚽🤙☕🏆🤫👈😮🙆🍻🍃🐶💁😲🌿🧡🎁⚡🌞🎈❌✊👋😰🤨😶🤝🚶💰🍓💢🤟🙁🚨💨🤬✈🎀🍺🤓😙💟🌱😖👶🥴▶➡❓💎💸⬇😨🌚🦋😷🕺⚠🙅😟😵👎🤲🤠🤧📌🔵💅🧐🐾🍒😗🤑🌊🤯🐷☎💧😯💆👆🎤🙇🍑❄🌴💣🐸💌📍🥀🤢👅💡💩👐📸👻🤐🤮🎼🥵🚩🍎🍊👼💍📣🥂"), No = Mo.reduce((e, t, n) => (e[n] = t, e), []), Po = Mo.reduce((e, t, n) => {
	let r = t.codePointAt(0);
	if (r == null) throw Error(`Invalid character: ${t}`);
	return e[r] = n, e;
}, []);
function Fo(e) {
	return e.reduce((e, t) => (e += No[t], e), "");
}
function Io(e) {
	let t = [];
	for (let n of e) {
		let e = n.codePointAt(0);
		if (e == null) throw Error(`Invalid character: ${n}`);
		let r = Po[e];
		if (r == null) throw Error(`Non-base256emoji character: ${n}`);
		t.push(r);
	}
	return new Uint8Array(t);
}
var Lo = Te({
	prefix: "🚀",
	name: "base256emoji",
	encode: Fo,
	decode: Io
}), Ro = /* @__PURE__ */ c({
	base64: () => zo,
	base64pad: () => Bo,
	base64url: () => Vo,
	base64urlpad: () => Ho
}), zo = v({
	prefix: "m",
	name: "base64",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
	bitsPerChar: 6
}), Bo = v({
	prefix: "M",
	name: "base64pad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
	bitsPerChar: 6
}), Vo = v({
	prefix: "u",
	name: "base64url",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
	bitsPerChar: 6
}), Ho = v({
	prefix: "U",
	name: "base64urlpad",
	alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=",
	bitsPerChar: 6
}), Uo = /* @__PURE__ */ c({ base8: () => Wo }), Wo = v({
	prefix: "7",
	name: "base8",
	alphabet: "01234567",
	bitsPerChar: 3
}), Go = /* @__PURE__ */ c({ identity: () => Ko }), Ko = Te({
	prefix: "\0",
	name: "identity",
	encode: (e) => _(pe(e)),
	decode: (e) => pe(me(e))
});
new TextEncoder(), new TextDecoder();
// node_modules/.pnpm/multiformats@14.0.5/node_modules/multiformats/dist/src/hashes/identity.js
var qo = /* @__PURE__ */ c({ identity: () => Qo }), Jo = 0, Yo = "identity", Xo = pe;
function Zo(e, t) {
	if (t?.truncate != null && t.truncate !== e.byteLength) {
		if (t.truncate < 0 || t.truncate > e.byteLength) throw Error(`Invalid truncate option, must be less than or equal to ${e.byteLength}`);
		e = e.subarray(0, t.truncate);
	}
	return mt(Jo, Xo(e));
}
var Qo = {
	code: Jo,
	name: Yo,
	encode: Xo,
	digest: Zo
}, $o = /* @__PURE__ */ c({
	sha256: () => ts,
	sha512: () => ns
});
function es(e) {
	return async (t) => new Uint8Array(await crypto.subtle.digest(e, t));
}
var ts = no({
	name: "sha2-256",
	code: 18,
	encode: es("SHA-256")
}), ns = no({
	name: "sha2-512",
	code: 19,
	encode: es("SHA-512")
}), rs = {
	...Go,
	...ko,
	...Uo,
	...wo,
	...Eo,
	...Ae,
	...Be,
	...Ue,
	...Ro,
	...jo
};
({
	...$o,
	...qo
});
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/alloc.js
function is(e = 0) {
	return new Uint8Array(e);
}
function as(e = 0) {
	return new Uint8Array(e);
}
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/util/bases.js
function os(e, t, n, r) {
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
var ss = os("utf8", "u", (e) => "u" + new TextDecoder("utf8").decode(e), (e) => new TextEncoder().encode(e.substring(1))), cs = os("ascii", "a", (e) => {
	let t = "a";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return t;
}, (e) => {
	e = e.substring(1);
	let t = as(e.length);
	for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
	return t;
}), ls = {
	utf8: ss,
	"utf-8": ss,
	hex: rs.base16,
	latin1: cs,
	ascii: cs,
	binary: cs,
	...rs
};
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/from-string.js
function us(e, t = "utf8") {
	let n = ls[t];
	if (n == null) throw Error(`Unsupported encoding "${t}"`);
	return n.decoder.decode(`${n.prefix}${e}`);
}
// node_modules/.pnpm/hamt-sharding@3.0.8/node_modules/hamt-sharding/dist/src/bucket.js
var ds = class e {
	_options;
	_popCount;
	_parent;
	_posAtParent;
	_children;
	key;
	constructor(e, t, n = 0) {
		this._options = e, this._popCount = 0, this._parent = t, this._posAtParent = n, this._children = new Co.default(), this.key = null;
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
		return hs(this, e, t);
	}
	toJSON() {
		return this.serialize(ps, ms);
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
		let n = this._options.hash(typeof t == "string" ? us(t) : t), r = await n.take(this._options.bits), i = this._children.get(r);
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
				let t = this._children.find(fs);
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
function fs(e) {
	return !!e;
}
function ps(e, t) {
	return e.key;
}
function ms(e) {
	return e;
}
async function hs(e, t, n) {
	let r = [];
	for (let i of e._children.compactArray()) if (i instanceof ds) await hs(i, t, n);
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
function gs(e) {
	return e?.buffer instanceof ArrayBuffer;
}
function _s(e) {
	if (gs(e)) return e;
	let t = e.slice();
	return new Uint8Array(t.buffer, 0, t.byteLength);
}
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/concat.js
function vs(e, t) {
	t ??= e.reduce((e, t) => e + t.length, 0);
	let n = as(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return _s(n);
}
// node_modules/.pnpm/hamt-sharding@3.0.8/node_modules/hamt-sharding/dist/src/consumable-buffer.js
var ys = [
	255,
	254,
	252,
	248,
	240,
	224,
	192,
	128
], bs = [
	1,
	3,
	7,
	15,
	31,
	63,
	127,
	255
], xs = class {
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
			let e = this._value[this._currentBytePos], r = this._currentBitPos + 1, i = Math.min(r, t), a = Ss(e, r - i, i);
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
function Ss(e, t, n) {
	return (e & Cs(t, n)) >>> t;
}
function Cs(e, t) {
	return ys[e] & bs[Math.min(t + e - 1, 7)];
}
// node_modules/.pnpm/hamt-sharding@3.0.8/node_modules/hamt-sharding/dist/src/consumable-hash.js
function ws(e) {
	function t(t) {
		return t instanceof Ts ? t : new Ts(t, e);
	}
	return t;
}
var Ts = class {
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
		let e = this._depth > 0 ? vs([this._value, Uint8Array.from([this._depth])]) : this._value, t = new xs(await this._hashFn(e));
		this._buffers.push(t), this._availableBits += t.availableBits();
	}
};
// node_modules/.pnpm/hamt-sharding@3.0.8/node_modules/hamt-sharding/dist/src/index.js
function Es(e) {
	if (e == null || e.hashFn == null) throw Error("please define an options.hashFn");
	return new ds({
		bits: e.bits ?? 8,
		hash: ws(e.hashFn)
	});
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/dir-sharded.js
async function Ds(e) {
	return (await yo.encode(e)).slice(0, 8).reverse();
}
var Os = class extends Ua {
	bucket;
	constructor(e, t) {
		super(e, t), this.bucket = Es({
			hashFn: Ds,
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
		let e = new So(), t = await js(this.bucket, this, e, this.options);
		return this.nodeSize = t.size, this.nodeSize;
	}
	async *flush(e) {
		for await (let t of ks(this.bucket, e, this, this.options)) yield {
			...t,
			path: this.path
		};
	}
};
async function* ks(e, t, n, r) {
	let i = e._children, a = (e.tableSize() - 1).toString(16).length, o = [], s = 0n;
	for (let e = 0; e < i.length; e++) {
		let n = i.get(e);
		if (n == null) continue;
		let c = e.toString(16).toUpperCase().padStart(a, "0");
		if (n instanceof ds) {
			let e;
			for await (let i of ks(n, t, null, r)) e = i;
			if (e == null) throw Error("Could not flush sharded directory, no sub-shard found");
			o.push({
				Name: c,
				Tsize: Number(e.size),
				Hash: e.cid
			}), s += e.size;
		} else if (As(n.value)) {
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
		hashType: ce,
		mtime: n?.mtime,
		mode: n?.mode
	}), l = b(Qt({
		Data: c.marshal(),
		Links: o
	}));
	yield {
		cid: await Ca(l, t, r),
		unixfs: c,
		size: BigInt(l.byteLength) + s
	};
}
function As(e) {
	return typeof e.flush == "function";
}
async function js(e, t, n, r) {
	let i = e._children, a = (e.tableSize() - 1).toString(16).length, o = [], s = 0;
	for (let e = 0; e < i.length; e++) {
		let t = i.get(e);
		if (t == null) continue;
		let c = e.toString(16).toUpperCase().padStart(a, "0");
		if (t instanceof ds) {
			let { size: e, cid: i } = await js(t, null, n, r);
			o.push({
				Name: c,
				Tsize: Number(e),
				Hash: i
			}), s += c.length + i.byteLength;
		} else if (As(t.value)) {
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
	let c = b(Qt({
		Data: new E({
			type: "hamt-sharded-directory",
			data: Uint8Array.from(i.bitField().reverse()),
			fanout: BigInt(e.tableSize()),
			hashType: ce,
			mtime: t?.mtime,
			mode: t?.mode
		}).marshal(),
		Links: o
	}));
	return {
		cid: await Ca(c, n, r),
		size: r.shardSplitStrategy === "links-bytes" ? s : c.length
	};
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/flat-to-shard.js
async function Ms(e, t) {
	let n = t, r = t.options.shardSplitThresholdBytes ?? 262144;
	t instanceof eo && await t.estimateNodeSize() > r && (n = await Ns(t));
	let i = n.parent;
	if (i != null) {
		if (n !== t) {
			if (e != null && (e.parent = n), n.parentKey == null) throw Error("No parent key found");
			await i.put(n.parentKey, n);
		}
		return Ms(n, i);
	}
	return n;
}
async function Ns(e) {
	let t = new Os({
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
var Ps = (e = "") => e.split(/(?<!\\)\//).filter(Boolean);
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/tree-builder.js
async function Fs(e, t, n) {
	let r = Ps(e.path ?? ""), i = r.length - 1, a = t, o = "";
	for (let s = 0; s < r.length; s++) {
		let c = r[s];
		o += `${o === "" ? "" : "/"}${c}`;
		let l = s === i;
		if (a.dirty = !0, a.cid = void 0, a.size = void 0, l) await a.put(c, e), t = await Ms(null, a);
		else {
			let e = await a.get(c);
			e != null && e instanceof Ua || (e = new eo({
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
async function* Is(e, t) {
	e instanceof Ua ? yield* e.flush(t) : e.unixfs?.isDirectory() === !0 && (yield e);
}
function Ls(e) {
	return async function* (t, n) {
		let r = new eo({
			root: !0,
			dir: !0,
			path: "",
			dirty: !0,
			flat: !0
		}, e), i, a = !1;
		for await (let n of t) {
			if (n == null) continue;
			let t = `${n.originalPath ?? ""}`.split("/")[0];
			t != null && t !== "" && (i == null ? (i = t, a = !0) : i !== t && (a = !1)), r = await Fs(n, r, e), n.unixfs?.isDirectory() !== !0 && (yield n);
		}
		if (e.wrapWithDirectory || a && r.childCount() > 1) yield* Is(r, n);
		else for (let e of r.eachChildSeries()) e != null && (yield* Is(e.child, n));
	};
}
// node_modules/.pnpm/ipfs-unixfs-importer@16.1.5/node_modules/ipfs-unixfs-importer/dist/src/index.js
async function* Rs(e, t, n = {}) {
	let r;
	r = Symbol.asyncIterator in e || Symbol.iterator in e ? e : [e];
	let i, a;
	n.profile === "unixfs-v0-2015" ? (n.shardSplitStrategy = n.shardSplitStrategy ?? "links-bytes", n.cidVersion = n.cidVersion ?? 0, n.rawLeaves = n.rawLeaves ?? !1, i = le, a = 174) : n.profile === "unixfs-v1-2025" && (n.shardSplitStrategy = n.shardSplitStrategy ?? "block-bytes", n.cidVersion = n.cidVersion ?? 1, n.rawLeaves = n.rawLeaves ?? !0, i = ue, a = 1024);
	let o = n.wrapWithDirectory ?? !1, s = n.shardSplitThresholdBytes ?? 262144, c = n.shardSplitStrategy ?? "links-bytes", l = n.shardFanoutBits ?? 8, u = n.cidVersion ?? 1, d = n.rawLeaves ?? !0, f = n.leafType ?? "file", p = n.fileImportConcurrency ?? 50, m = n.blockWriteConcurrency ?? 10, g = n.reduceSingleLeafToSelf ?? !0, ee = n.chunker ?? de({ chunkSize: i }), te = n.chunkValidator ?? Ra(), ne = n.dagBuilder ?? Ia({
		chunker: ee,
		chunkValidator: te,
		wrapWithDirectory: o,
		layout: n.layout ?? Ba({ maxChildrenPerNode: a }),
		bufferImporter: n.bufferImporter ?? wa({
			cidVersion: u,
			rawLeaves: d,
			leafType: f,
			onProgress: n.onProgress
		}),
		blockWriteConcurrency: m,
		reduceSingleLeafToSelf: g,
		cidVersion: u,
		onProgress: n.onProgress,
		dirBuilder: n.dirBuilder,
		fileBuilder: n.fileBuilder
	}), re = n.treeBuilder ?? Ls({
		wrapWithDirectory: o,
		shardSplitThresholdBytes: s,
		shardSplitStrategy: c,
		shardFanoutBits: l,
		cidVersion: u,
		onProgress: n.onProgress
	});
	for await (let e of re(h(ne(r, t), p), t)) yield {
		cid: e.cid,
		path: e.path,
		unixfs: e.unixfs,
		size: e.size
	};
}
async function zs(e, t, n = {}) {
	let r = await f(Rs([e], t, n));
	if (r == null) throw new Ta("Nothing imported");
	return r;
}
// node_modules/.pnpm/it-last@3.0.11/node_modules/it-last/dist/src/index.js
function Bs(e) {
	return e[Symbol.asyncIterator] != null;
}
function Vs(e) {
	if (Bs(e)) return (async () => {
		let t;
		for await (let n of e) t = n;
		return t;
	})();
	let t;
	for (let n of e) t = n;
	return t;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/errors.js
var Hs = class extends Error {
	name;
	code;
	constructor(e, t, n) {
		super(e), this.name = t, this.code = n;
	}
}, Us = class extends Hs {
	constructor(e = "not a Unixfs node") {
		super(e, "NotUnixFSError", "ERR_NOT_UNIXFS");
	}
}, Ws = class extends Hs {
	constructor(e = "invalid PBNode") {
		super(e, "InvalidPBNodeError", "ERR_INVALID_PB_NODE");
	}
}, Gs = class extends Hs {
	constructor(e = "unknown error") {
		super(e, "InvalidPBNodeError", "ERR_UNKNOWN_ERROR");
	}
}, Ks = class extends Hs {
	constructor(e = "path already exists") {
		super(e, "AlreadyExistsError", "ERR_ALREADY_EXISTS");
	}
}, qs = class extends Hs {
	constructor(e = "path does not exist") {
		super(e, "DoesNotExistError", "ERR_DOES_NOT_EXIST");
	}
}, Js = class extends Hs {
	constructor(e = "no content") {
		super(e, "NoContentError", "ERR_NO_CONTENT");
	}
}, Ys = class extends Hs {
	constructor(e = "not a file") {
		super(e, "NotAFileError", "ERR_NOT_A_FILE");
	}
}, Xs = class extends Hs {
	constructor(e = "not a directory") {
		super(e, "NotADirectoryError", "ERR_NOT_A_DIRECTORY");
	}
}, Zs = class extends Hs {
	constructor(e = "invalid parameters") {
		super(e, "InvalidParametersError", "ERR_INVALID_PARAMETERS");
	}
}, Qs = {
	cidVersion: 1,
	rawLeaves: !0,
	layout: Ba({ maxChildrenPerNode: 1024 }),
	chunker: de({ chunkSize: 1048576 })
};
async function* $s(e, t, n = {}) {
	yield* Rs(e, t, {
		...Qs,
		...n
	});
}
async function ec(e, t, n = {}) {
	let { cid: r } = await zs({
		content: e,
		mode: n.mode,
		mtime: n.mtime
	}, t, {
		...Qs,
		...n
	});
	return r;
}
async function tc(e, t, n = {}) {
	let { cid: r } = await zs({
		content: e,
		mode: n.mode,
		mtime: n.mtime
	}, t, {
		...Qs,
		...n
	});
	return r;
}
async function nc(e, t, n = {}) {
	if (e.path == null) throw new Zs("path is required");
	if (e.content == null) throw new Zs("content is required");
	let r = await Vs($s([e], t, {
		...Qs,
		...n,
		wrapWithDirectory: !0
	}));
	if (r == null) throw new Zs("Nothing imported");
	return r.cid;
}
async function rc(e, t, n = {}) {
	if (e.content != null) throw new Zs("Directories cannot have content, use addFile instead");
	let r = await (e.path == null ? f : Vs)($s([{
		...e,
		path: e.path ?? "-"
	}], t, {
		...Qs,
		...n,
		wrapWithDirectory: e.path != null
	}));
	if (r == null) throw new Zs("Nothing imported");
	return r.cid;
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/errors.js
var ic = class e extends Error {
	static name = "BadPathError";
	static code = "ERR_BAD_PATH";
	name = e.name;
	code = e.code;
	constructor(e = "Bad path") {
		super(e);
	}
}, ac = class e extends Error {
	static name = "NotFoundError";
	static code = "ERR_NOT_FOUND";
	name = e.name;
	code = e.code;
	constructor(e = "Not found") {
		super(e);
	}
}, oc = class e extends Error {
	static name = "NoResolverError";
	static code = "ERR_NO_RESOLVER";
	name = e.name;
	code = e.code;
	constructor(e = "No resolver") {
		super(e);
	}
}, A = class e extends Error {
	static name = "NotUnixFSError";
	static code = "ERR_NOT_UNIXFS";
	name = e.name;
	code = e.code;
	constructor(e = "Not UnixFS") {
		super(e);
	}
}, sc = class e extends Error {
	static name = "OverReadError";
	static code = "ERR_OVER_READ";
	name = e.name;
	code = e.code;
	constructor(e = "Over read") {
		super(e);
	}
}, cc = class e extends Error {
	static name = "UnderReadError";
	static code = "ERR_UNDER_READ";
	name = e.name;
	code = e.code;
	constructor(e = "Under read") {
		super(e);
	}
}, lc = class e extends Error {
	static name = "InvalidParametersError";
	static code = "ERR_INVALID_PARAMS";
	name = e.name;
	code = e.code;
	constructor(e = "Invalid parameters") {
		super(e);
	}
}, uc = [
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
function dc(e) {
	if (e === null) return "null";
	if (e === void 0) return "undefined";
	if (e === !0 || e === !1) return "boolean";
	let t = typeof e;
	return t === "string" || t === "number" || t === "bigint" || t === "symbol" ? t : t === "function" ? "Function" : Array.isArray(e) ? "Array" : e instanceof Uint8Array ? "Uint8Array" : e.constructor === Object ? "Object" : fc(e) || "Object";
}
function fc(e) {
	let t = Object.prototype.toString.call(e).slice(8, -1);
	if (uc.includes(t)) return t;
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/token.js
var j = class {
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
j.uint = new j(0, "uint", !0), j.negint = new j(1, "negint", !0), j.bytes = new j(2, "bytes", !0), j.string = new j(3, "string", !0), j.array = new j(4, "array", !1), j.map = new j(5, "map", !1), j.tag = new j(6, "tag", !1), j.float = new j(7, "float", !0), j.false = new j(7, "false", !0), j.true = new j(7, "true", !0), j.null = new j(7, "null", !0), j.undefined = new j(7, "undefined", !0), j.break = new j(7, "break", !0);
var M = class {
	constructor(e, t, n) {
		this.type = e, this.value = t, this.encodedLength = n, this.encodedBytes = void 0, this.byteValue = void 0;
	}
	toString() {
		return `Token[${this.type}].${this.value}`;
	}
}, pc = globalThis.process && !globalThis.process.browser && globalThis.Buffer && typeof globalThis.Buffer.isBuffer == "function", mc = new TextEncoder();
function hc(e) {
	return pc && globalThis.Buffer.isBuffer(e);
}
function gc(e) {
	return e instanceof Uint8Array ? hc(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : e : Uint8Array.from(e);
}
var _c = 24, vc = 200, yc = pc ? (e) => e.length >= _c ? globalThis.Buffer.from(e) : Tc(e) : (e) => e.length >= vc ? mc.encode(e) : Tc(e), bc = (e) => Uint8Array.from(e), xc = pc ? (e, t, n) => hc(e) ? new Uint8Array(e.subarray(t, n)) : e.slice(t, n) : (e, t, n) => e.slice(t, n), Sc = pc ? (e, t) => (e = e.map((e) => e instanceof Uint8Array ? e : globalThis.Buffer.from(e)), gc(globalThis.Buffer.concat(e, t))) : (e, t) => {
	let n = new Uint8Array(t), r = 0;
	for (let t of e) r + t.length > n.length && (t = t.subarray(0, n.length - r)), n.set(t, r), r += t.length;
	return n;
}, Cc = pc ? (e) => globalThis.Buffer.allocUnsafe(e) : (e) => new Uint8Array(e);
function wc(e, t) {
	if (hc(e) && hc(t)) return e.compare(t);
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return e[n] < t[n] ? -1 : 1;
	return 0;
}
function Tc(e) {
	let t = [], n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r);
		i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = i >> 6 | 192, t[n++] = i & 63 | 128) : (i & 64512) == 55296 && r + 1 < e.length && (e.charCodeAt(r + 1) & 64512) == 56320 ? (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++r) & 1023), t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128) : (i >= 55296 && i <= 57343 && (i = 65533), t[n++] = i >> 12 | 224, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128);
	}
	return t;
}
var Ec = 4096;
function Dc(e) {
	let t = e.length;
	if (t <= Ec) return String.fromCharCode.apply(String, e);
	let n = "", r = 0;
	for (; r < t;) n += String.fromCharCode.apply(String, e.slice(r, r += Ec));
	return n;
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/bl.js
var Oc = 256, kc = class {
	constructor(e = Oc) {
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
			e.length < 64 && e.length < this.chunkSize ? (t = Cc(this.chunkSize), this.chunks.push(t), this.maxCursor += t.length, this._initReuseChunk === null && (this._initReuseChunk = t), t.set(e, 0)) : (this.chunks.push(e), this.maxCursor += e.length);
		}
		this.cursor += e.length;
	}
	toBytes(e = !1) {
		let t;
		if (this.chunks.length === 1) {
			let n = this.chunks[0];
			e && this.cursor > n.length / 2 ? (t = this.cursor === n.length ? n : n.subarray(0, this.cursor), this._initReuseChunk = null, this.chunks = []) : t = xc(n, 0, this.cursor);
		} else t = Sc(this.chunks, this.cursor);
		return e && this.reset(), t;
	}
}, Ac = class {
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
}, N = "CBOR decode error:", jc = "CBOR encode error:";
function Mc(e, t, n) {
	if (e.length - t < n) throw Error(`${N} not enough data for type`);
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/0uint.js
var P = [
	24,
	256,
	65536,
	4294967296,
	BigInt("18446744073709551616")
];
function Nc(e, t, n) {
	Mc(e, t, 1);
	let r = e[t];
	if (n.strict === !0 && r < P[0]) throw Error(`${N} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function Pc(e, t, n) {
	Mc(e, t, 2);
	let r = e[t] << 8 | e[t + 1];
	if (n.strict === !0 && r < P[1]) throw Error(`${N} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function Fc(e, t, n) {
	Mc(e, t, 4);
	let r = e[t] * 16777216 + (e[t + 1] << 16) + (e[t + 2] << 8) + e[t + 3];
	if (n.strict === !0 && r < P[2]) throw Error(`${N} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function Ic(e, t, n) {
	Mc(e, t, 8);
	let r = e[t] * 16777216 + (e[t + 1] << 16) + (e[t + 2] << 8) + e[t + 3], i = e[t + 4] * 16777216 + (e[t + 5] << 16) + (e[t + 6] << 8) + e[t + 7], a = (BigInt(r) << BigInt(32)) + BigInt(i);
	if (n.strict === !0 && a < P[3]) throw Error(`${N} integer encoded in more bytes than necessary (strict decode)`);
	if (a <= 2 ** 53 - 1) return Number(a);
	if (n.allowBigInt === !0) return a;
	throw Error(`${N} integers outside of the safe integer range are not supported`);
}
function Lc(e, t, n, r) {
	return new M(j.uint, Nc(e, t + 1, r), 2);
}
function Rc(e, t, n, r) {
	return new M(j.uint, Pc(e, t + 1, r), 3);
}
function zc(e, t, n, r) {
	return new M(j.uint, Fc(e, t + 1, r), 5);
}
function Bc(e, t, n, r) {
	return new M(j.uint, Ic(e, t + 1, r), 9);
}
function Vc(e, t) {
	return F(e, 0, t.value);
}
function F(e, t, n) {
	if (n < P[0]) {
		let r = Number(n);
		e.push([t | r]);
	} else if (n < P[1]) {
		let r = Number(n);
		e.push([t | 24, r]);
	} else if (n < P[2]) {
		let r = Number(n);
		e.push([
			t | 25,
			r >>> 8,
			r & 255
		]);
	} else if (n < P[3]) {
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
		if (r < P[4]) {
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
		} else throw Error(`${N} encountered BigInt larger than allowable range`);
	}
}
Vc.encodedSize = function(e) {
	return F.encodedSize(e.value);
}, F.encodedSize = function(e) {
	return e < P[0] ? 1 : e < P[1] ? 2 : e < P[2] ? 3 : e < P[3] ? 5 : 9;
}, Vc.compareTokens = function(e, t) {
	return e.value < t.value ? -1 : +(e.value > t.value);
};
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/1negint.js
function Hc(e, t, n, r) {
	return new M(j.negint, -1 - Nc(e, t + 1, r), 2);
}
function Uc(e, t, n, r) {
	return new M(j.negint, -1 - Pc(e, t + 1, r), 3);
}
function Wc(e, t, n, r) {
	return new M(j.negint, -1 - Fc(e, t + 1, r), 5);
}
var Gc = BigInt(-1), Kc = BigInt(1);
function qc(e, t, n, r) {
	let i = Ic(e, t + 1, r);
	if (typeof i != "bigint") {
		let e = -1 - i;
		if (e >= -(2 ** 53 - 1)) return new M(j.negint, e, 9);
	}
	if (r.allowBigInt !== !0) throw Error(`${N} integers outside of the safe integer range are not supported`);
	return new M(j.negint, Gc - BigInt(i), 9);
}
function Jc(e, t) {
	let n = t.value, r = typeof n == "bigint" ? n * Gc - Kc : n * -1 - 1;
	F(e, t.type.majorEncoded, r);
}
Jc.encodedSize = function(e) {
	let t = e.value, n = typeof t == "bigint" ? t * Gc - Kc : t * -1 - 1;
	return n < P[0] ? 1 : n < P[1] ? 2 : n < P[2] ? 3 : n < P[3] ? 5 : 9;
}, Jc.compareTokens = function(e, t) {
	return e.value < t.value ? 1 : e.value > t.value ? -1 : 0;
};
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/2bytes.js
function Yc(e, t, n, r) {
	Mc(e, t, n + r);
	let i = e.slice(t + n, t + n + r);
	return new M(j.bytes, i, n + r);
}
function Xc(e, t, n, r) {
	return Yc(e, t, 1, n);
}
function Zc(e, t, n, r) {
	return Yc(e, t, 2, Nc(e, t + 1, r));
}
function Qc(e, t, n, r) {
	return Yc(e, t, 3, Pc(e, t + 1, r));
}
function $c(e, t, n, r) {
	return Yc(e, t, 5, Fc(e, t + 1, r));
}
function el(e, t, n, r) {
	let i = Ic(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${N} 64-bit integer bytes lengths not supported`);
	return Yc(e, t, 9, i);
}
function tl(e) {
	return e.encodedBytes === void 0 && (e.encodedBytes = j.equals(e.type, j.string) ? yc(e.value) : e.value), e.encodedBytes;
}
function nl(e, t) {
	let n = tl(t);
	F(e, t.type.majorEncoded, n.length), e.push(n);
}
nl.encodedSize = function(e) {
	let t = tl(e);
	return F.encodedSize(t.length) + t.length;
}, nl.compareTokens = function(e, t) {
	return rl(tl(e), tl(t));
};
function rl(e, t) {
	return e.length < t.length ? -1 : e.length > t.length ? 1 : wc(e, t);
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/3string.js
var il = new TextDecoder(), al = 32;
function ol(e, t, n) {
	if (n - t < al) {
		let r = "";
		for (let i = t; i < n; i++) {
			let a = e[i];
			if (a & 128) return il.decode(e.subarray(t, n));
			r += String.fromCharCode(a);
		}
		return r;
	}
	return il.decode(e.subarray(t, n));
}
function sl(e, t, n, r, i) {
	let a = n + r;
	Mc(e, t, a);
	let o = new M(j.string, ol(e, t + n, t + a), a);
	return i.retainStringBytes === !0 && (o.byteValue = e.slice(t + n, t + a)), o;
}
function cl(e, t, n, r) {
	return sl(e, t, 1, n, r);
}
function ll(e, t, n, r) {
	return sl(e, t, 2, Nc(e, t + 1, r), r);
}
function ul(e, t, n, r) {
	return sl(e, t, 3, Pc(e, t + 1, r), r);
}
function dl(e, t, n, r) {
	return sl(e, t, 5, Fc(e, t + 1, r), r);
}
function fl(e, t, n, r) {
	let i = Ic(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${N} 64-bit integer string lengths not supported`);
	return sl(e, t, 9, i, r);
}
var pl = nl;
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/4array.js
function ml(e, t, n, r) {
	return new M(j.array, r, n);
}
function hl(e, t, n, r) {
	return ml(e, t, 1, n);
}
function gl(e, t, n, r) {
	return ml(e, t, 2, Nc(e, t + 1, r));
}
function _l(e, t, n, r) {
	return ml(e, t, 3, Pc(e, t + 1, r));
}
function vl(e, t, n, r) {
	return ml(e, t, 5, Fc(e, t + 1, r));
}
function yl(e, t, n, r) {
	let i = Ic(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${N} 64-bit integer array lengths not supported`);
	return ml(e, t, 9, i);
}
function bl(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${N} indefinite length items not allowed`);
	return ml(e, t, 1, Infinity);
}
function xl(e, t) {
	F(e, j.array.majorEncoded, t.value);
}
xl.compareTokens = Vc.compareTokens, xl.encodedSize = function(e) {
	return F.encodedSize(e.value);
};
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/5map.js
function Sl(e, t, n, r) {
	return new M(j.map, r, n);
}
function Cl(e, t, n, r) {
	return Sl(e, t, 1, n);
}
function wl(e, t, n, r) {
	return Sl(e, t, 2, Nc(e, t + 1, r));
}
function Tl(e, t, n, r) {
	return Sl(e, t, 3, Pc(e, t + 1, r));
}
function El(e, t, n, r) {
	return Sl(e, t, 5, Fc(e, t + 1, r));
}
function Dl(e, t, n, r) {
	let i = Ic(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${N} 64-bit integer map lengths not supported`);
	return Sl(e, t, 9, i);
}
function Ol(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${N} indefinite length items not allowed`);
	return Sl(e, t, 1, Infinity);
}
function kl(e, t) {
	F(e, j.map.majorEncoded, t.value);
}
kl.compareTokens = Vc.compareTokens, kl.encodedSize = function(e) {
	return F.encodedSize(e.value);
};
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/6tag.js
function Al(e, t, n, r) {
	return new M(j.tag, n, 1);
}
function jl(e, t, n, r) {
	return new M(j.tag, Nc(e, t + 1, r), 2);
}
function Ml(e, t, n, r) {
	return new M(j.tag, Pc(e, t + 1, r), 3);
}
function Nl(e, t, n, r) {
	return new M(j.tag, Fc(e, t + 1, r), 5);
}
function Pl(e, t, n, r) {
	return new M(j.tag, Ic(e, t + 1, r), 9);
}
function Fl(e, t) {
	F(e, j.tag.majorEncoded, t.value);
}
Fl.compareTokens = Vc.compareTokens, Fl.encodedSize = function(e) {
	return F.encodedSize(e.value);
};
function Il(e, t, n, r) {
	if (r.allowUndefined === !1) throw Error(`${N} undefined values are not supported`);
	return r.coerceUndefinedToNull === !0 ? new M(j.null, null, 1) : new M(j.undefined, void 0, 1);
}
function Ll(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${N} indefinite length items not allowed`);
	return new M(j.break, void 0, 1);
}
function Rl(e, t, n) {
	if (n) {
		if (n.allowNaN === !1 && Number.isNaN(e)) throw Error(`${N} NaN values are not supported`);
		if (n.allowInfinity === !1 && (e === Infinity || e === -Infinity)) throw Error(`${N} Infinity values are not supported`);
	}
	return new M(j.float, e, t);
}
function zl(e, t, n, r) {
	return Rl(Kl(e, t + 1), 3, r);
}
function Bl(e, t, n, r) {
	return Rl(Jl(e, t + 1), 5, r);
}
function Vl(e, t, n, r) {
	return Rl(Xl(e, t + 1), 9, r);
}
function Hl(e, t, n) {
	let r = t.value;
	if (r === !1) e.push([j.float.majorEncoded | 20]);
	else if (r === !0) e.push([j.float.majorEncoded | 21]);
	else if (r === null) e.push([j.float.majorEncoded | 22]);
	else if (r === void 0) e.push([j.float.majorEncoded | 23]);
	else {
		let t, i = !1;
		n && n.float64 === !0 || (Gl(r), t = Kl(Wl, 1), r === t || Number.isNaN(r) ? (Wl[0] = 249, e.push(Wl.slice(0, 3)), i = !0) : (ql(r), t = Jl(Wl, 1), r === t && (Wl[0] = 250, e.push(Wl.slice(0, 5)), i = !0))), i || (Yl(r), t = Xl(Wl, 1), Wl[0] = 251, e.push(Wl.slice(0, 9)));
	}
}
Hl.encodedSize = function(e, t) {
	let n = e.value;
	if (n === !1 || n === !0 || n == null) return 1;
	if (!t || t.float64 !== !0) {
		Gl(n);
		let e = Kl(Wl, 1);
		if (n === e || Number.isNaN(n)) return 3;
		if (ql(n), e = Jl(Wl, 1), n === e) return 5;
	}
	return 9;
};
var Ul = /* @__PURE__ */ new ArrayBuffer(9), I = new DataView(Ul, 1), Wl = new Uint8Array(Ul, 0);
function Gl(e) {
	if (e === Infinity) I.setUint16(0, 31744, !1);
	else if (e === -Infinity) I.setUint16(0, 64512, !1);
	else if (Number.isNaN(e)) I.setUint16(0, 32256, !1);
	else {
		I.setFloat32(0, e);
		let t = I.getUint32(0), n = (t & 2139095040) >> 23, r = t & 8388607;
		if (n === 255) I.setUint16(0, 31744, !1);
		else if (n === 0) I.setUint16(0, (t & 2147483648) >> 16 | r >> 13, !1);
		else {
			let e = n - 127;
			e < -24 ? I.setUint16(0, 0) : e < -14 ? I.setUint16(0, (t & 2147483648) >> 16 | 1 << 24 + e, !1) : I.setUint16(0, (t & 2147483648) >> 16 | e + 15 << 10 | r >> 13, !1);
		}
	}
}
function Kl(e, t) {
	if (e.length - t < 2) throw Error(`${N} not enough data for float16`);
	let n = (e[t] << 8) + e[t + 1];
	if (n === 31744) return Infinity;
	if (n === 64512) return -Infinity;
	if (n === 32256) return NaN;
	let r = n >> 10 & 31, i = n & 1023, a;
	return a = r === 0 ? i * 2 ** -24 : r === 31 ? i === 0 ? Infinity : NaN : (i + 1024) * 2 ** (r - 25), n & 32768 ? -a : a;
}
function ql(e) {
	I.setFloat32(0, e, !1);
}
function Jl(e, t) {
	if (e.length - t < 4) throw Error(`${N} not enough data for float32`);
	let n = (e.byteOffset || 0) + t;
	return new DataView(e.buffer, n, 4).getFloat32(0, !1);
}
function Yl(e) {
	I.setFloat64(0, e, !1);
}
function Xl(e, t) {
	if (e.length - t < 8) throw Error(`${N} not enough data for float64`);
	let n = (e.byteOffset || 0) + t;
	return new DataView(e.buffer, n, 8).getFloat64(0, !1);
}
Hl.compareTokens = Vc.compareTokens;
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/jump.js
function L(e, t, n) {
	throw Error(`${N} encountered invalid minor (${n}) for major ${e[t] >>> 5}`);
}
function Zl(e) {
	return () => {
		throw Error(`${N} ${e}`);
	};
}
var R = [];
for (let e = 0; e <= 23; e++) R[e] = L;
R[24] = Lc, R[25] = Rc, R[26] = zc, R[27] = Bc, R[28] = L, R[29] = L, R[30] = L, R[31] = L;
for (let e = 32; e <= 55; e++) R[e] = L;
R[56] = Hc, R[57] = Uc, R[58] = Wc, R[59] = qc, R[60] = L, R[61] = L, R[62] = L, R[63] = L;
for (let e = 64; e <= 87; e++) R[e] = Xc;
R[88] = Zc, R[89] = Qc, R[90] = $c, R[91] = el, R[92] = L, R[93] = L, R[94] = L, R[95] = Zl("indefinite length bytes/strings are not supported");
for (let e = 96; e <= 119; e++) R[e] = cl;
R[120] = ll, R[121] = ul, R[122] = dl, R[123] = fl, R[124] = L, R[125] = L, R[126] = L, R[127] = Zl("indefinite length bytes/strings are not supported");
for (let e = 128; e <= 151; e++) R[e] = hl;
R[152] = gl, R[153] = _l, R[154] = vl, R[155] = yl, R[156] = L, R[157] = L, R[158] = L, R[159] = bl;
for (let e = 160; e <= 183; e++) R[e] = Cl;
R[184] = wl, R[185] = Tl, R[186] = El, R[187] = Dl, R[188] = L, R[189] = L, R[190] = L, R[191] = Ol;
for (let e = 192; e <= 215; e++) R[e] = Al;
R[216] = jl, R[217] = Ml, R[218] = Nl, R[219] = Pl, R[220] = L, R[221] = L, R[222] = L, R[223] = L;
for (let e = 224; e <= 243; e++) R[e] = Zl("simple values are not supported");
R[244] = L, R[245] = L, R[246] = L, R[247] = Il, R[248] = Zl("simple values are not supported"), R[249] = zl, R[250] = Bl, R[251] = Vl, R[252] = L, R[253] = L, R[254] = L, R[255] = Ll;
var Ql = [];
for (let e = 0; e < 24; e++) Ql[e] = new M(j.uint, e, 1);
for (let e = -1; e >= -24; e--) Ql[31 - e] = new M(j.negint, e, 1);
Ql[64] = new M(j.bytes, /* @__PURE__ */ new Uint8Array(), 1), Ql[96] = new M(j.string, "", 1), Ql[128] = new M(j.array, 0, 1), Ql[160] = new M(j.map, 0, 1), Ql[244] = new M(j.false, !1, 1), Ql[245] = new M(j.true, !0, 1), Ql[246] = new M(j.null, null, 1);
function $l(e) {
	switch (e.type) {
		case j.false: return bc([244]);
		case j.true: return bc([245]);
		case j.null: return bc([246]);
		case j.bytes: return e.value.length ? void 0 : bc([64]);
		case j.string: return e.value === "" ? bc([96]) : void 0;
		case j.array: return e.value === 0 ? bc([128]) : void 0;
		case j.map: return e.value === 0 ? bc([160]) : void 0;
		case j.uint: return e.value < 24 ? bc([Number(e.value)]) : void 0;
		case j.negint: if (e.value >= -24) return bc([31 - Number(e.value)]);
	}
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/encode.js
var eu = Object.freeze({
	mapSorter: lu,
	quickEncodeToken: $l
});
function tu() {
	let e = [];
	return e[j.uint.major] = Vc, e[j.negint.major] = Jc, e[j.bytes.major] = nl, e[j.string.major] = pl, e[j.array.major] = xl, e[j.map.major] = kl, e[j.tag.major] = Fl, e[j.float.major] = Hl, e;
}
var nu = tu(), ru = new kc(), iu = class e {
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
		if (t && t.includes(n)) throw Error(`${jc} object contains circular references`);
		return new e(n, t);
	}
}, au = {
	null: new M(j.null, null),
	undefined: new M(j.undefined, void 0),
	true: new M(j.true, !0),
	false: new M(j.false, !1),
	emptyArray: new M(j.array, 0),
	emptyMap: new M(j.map, 0)
}, ou = {
	number(e, t, n, r) {
		return !Number.isInteger(e) || !Number.isSafeInteger(e) ? new M(j.float, e) : e >= 0 ? new M(j.uint, e) : new M(j.negint, e);
	},
	bigint(e, t, n, r) {
		return e >= BigInt(0) ? new M(j.uint, e) : new M(j.negint, e);
	},
	Uint8Array(e, t, n, r) {
		return new M(j.bytes, e);
	},
	string(e, t, n, r) {
		return new M(j.string, e);
	},
	boolean(e, t, n, r) {
		return e ? au.true : au.false;
	},
	null(e, t, n, r) {
		return au.null;
	},
	undefined(e, t, n, r) {
		return au.undefined;
	},
	ArrayBuffer(e, t, n, r) {
		return new M(j.bytes, new Uint8Array(e));
	},
	DataView(e, t, n, r) {
		return new M(j.bytes, new Uint8Array(e.buffer, e.byteOffset, e.byteLength));
	},
	Array(e, t, n, r) {
		if (!e.length) return n.addBreakTokens === !0 ? [au.emptyArray, new M(j.break)] : au.emptyArray;
		r = iu.createCheck(r, e);
		let i = [], a = 0;
		for (let t of e) i[a++] = su(t, n, r);
		return n.addBreakTokens ? [
			new M(j.array, e.length),
			i,
			new M(j.break)
		] : [new M(j.array, e.length), i];
	},
	Object(e, t, n, r) {
		let i = t !== "Object", a = i ? e.keys() : Object.keys(e), o = i ? e.size : a.length, s;
		if (o) {
			s = Array(o), r = iu.createCheck(r, e);
			let t = !i && n.ignoreUndefinedProperties, c = 0;
			for (let o of a) {
				let a = i ? e.get(o) : e[o];
				t && a === void 0 || (s[c++] = [su(o, n, r), su(a, n, r)]);
			}
			c < o && (s.length = c);
		}
		return s?.length ? (cu(s, n), n.addBreakTokens ? [
			new M(j.map, s.length),
			s,
			new M(j.break)
		] : [new M(j.map, s.length), s]) : n.addBreakTokens === !0 ? [au.emptyMap, new M(j.break)] : au.emptyMap;
	},
	Tagged(e, t, n, r) {
		return [new M(j.tag, e.tag), su(e.value, n, r)];
	}
};
ou.Map = ou.Object, ou.Buffer = ou.Uint8Array;
for (let e of "Uint8Clamped Uint16 Uint32 Int8 Int16 Int32 BigUint64 BigInt64 Float32 Float64".split(" ")) ou[`${e}Array`] = ou.DataView;
function su(e, t = {}, n) {
	let r = dc(e), i = t && t.typeEncoders && t.typeEncoders[r] || ou[r];
	if (typeof i == "function") {
		let a = i(e, r, t, n);
		if (a != null) return a;
	}
	let a = ou[r];
	if (!a) throw Error(`${jc} unsupported type: ${r}`);
	return a(e, r, t, n);
}
function cu(e, t) {
	t.mapSorter && e.sort(t.mapSorter);
}
function lu(e, t) {
	if (e[0] instanceof M && t[0] instanceof M) {
		let n = e[0], r = t[0];
		return n._keyBytes ||= uu(n.value), r._keyBytes ||= uu(r.value), wc(n._keyBytes, r._keyBytes);
	}
	throw Error("rfc8949MapSorter: complex key types are not supported yet");
}
function uu(e) {
	return fu(e, nu, eu);
}
function du(e, t, n, r) {
	if (Array.isArray(t)) for (let i of t) du(e, i, n, r);
	else n[t.type.major](e, t, r);
}
j.uint.majorEncoded, j.negint.majorEncoded, j.bytes.majorEncoded, j.string.majorEncoded, j.array.majorEncoded, j.float.majorEncoded | 20, j.float.majorEncoded | 21, j.float.majorEncoded | 22, j.float.majorEncoded | 23;
function fu(e, t, n, r) {
	let i = r instanceof Uint8Array, a = i ? new Ac(r) : ru, o = su(e, n);
	if (!Array.isArray(o) && n.quickEncodeToken) {
		let e = n.quickEncodeToken(o);
		if (e) return i ? (a.push(e), a.toBytes()) : e;
		let r = t[o.type.major];
		if (r.encodedSize) {
			let e = r.encodedSize(o, n);
			if (i || (a = new kc(e)), r(a, o, n), a.chunks.length !== 1) throw Error(`Unexpected error: pre-calculated length for ${o} was wrong`);
			return i ? a.toBytes() : gc(a.chunks[0]);
		}
	}
	return a.reset(), du(a, o, t, n), a.toBytes(!0);
}
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/decode.js
var pu = {
	strict: !1,
	allowIndefinite: !0,
	allowUndefined: !0,
	allowBigInt: !0
}, mu = class {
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
		let e = this.data[this._pos], t = Ql[e];
		if (t === void 0) {
			let n = R[e];
			if (!n) throw Error(`${N} no decoder for major type ${e >>> 5} (byte 0x${e.toString(16).padStart(2, "0")})`);
			let r = e & 31;
			t = n(this.data, this._pos, r, this.options);
		}
		return this._pos += t.encodedLength, t;
	}
}, hu = Symbol.for("DONE"), gu = Symbol.for("BREAK");
function _u(e, t, n) {
	let r = [];
	for (let i = 0; i < e.value; i++) {
		let a = xu(t, n);
		if (a === gu) {
			if (e.value === Infinity) break;
			throw Error(`${N} got unexpected break to lengthed array`);
		}
		if (a === hu) throw Error(`${N} found array but not enough entries (got ${i}, expected ${e.value})`);
		r[i] = a;
	}
	return r;
}
function vu(e, t, n) {
	let r = n.useMaps === !0, i = n.rejectDuplicateMapKeys === !0, a = r ? void 0 : {}, o = r ? /* @__PURE__ */ new Map() : void 0;
	for (let s = 0; s < e.value; s++) {
		let c = xu(t, n);
		if (c === gu) {
			if (e.value === Infinity) break;
			throw Error(`${N} got unexpected break to lengthed map`);
		}
		if (c === hu) throw Error(`${N} found map but not enough entries (got ${s} [no key], expected ${e.value})`);
		if (!r && typeof c != "string") throw Error(`${N} non-string keys not supported (got ${typeof c})`);
		if (i && (r && o.has(c) || !r && Object.hasOwn(a, c))) throw Error(`${N} found repeat map key "${c}"`);
		let l = xu(t, n);
		if (l === hu) throw Error(`${N} found map but not enough entries (got ${s} [no value], expected ${e.value})`);
		r ? o.set(c, l) : a[c] = l;
	}
	return r ? o : a;
}
function* yu(e, t, n) {
	for (let r = 0; r < e.value; r++) {
		let i = xu(t, n);
		if (i === gu) {
			if (e.value === Infinity) break;
			throw Error(`${N} got unexpected break to lengthed map`);
		}
		if (i === hu) throw Error(`${N} found map but not enough entries (got ${r} [no key], expected ${e.value})`);
		let a = xu(t, n);
		if (a === hu) throw Error(`${N} found map but not enough entries (got ${r} [no value], expected ${e.value})`);
		yield [i, a];
	}
}
function bu(e, t) {
	let n = !1, r = function() {
		if (n) throw Error(`${N} tag decode() may only be called once`);
		n = !0;
		let r = xu(e, t);
		if (r === hu) throw Error(`${N} tag content missing`);
		if (r === gu) throw Error(`${N} got unexpected break in tag content`);
		return r;
	};
	return r.entries = function() {
		if (n) throw Error(`${N} tag decode() may only be called once`);
		n = !0;
		let r = e.next();
		if (!j.equals(r.type, j.map)) throw Error(`${N} entries() requires map content, got ${r.type.name}`);
		let i = [];
		for (let n of yu(r, e, t)) i.push(n);
		return i;
	}, Object.defineProperty(r, "_called", {
		get() {
			return n;
		},
		enumerable: !1
	}), r;
}
function xu(e, t) {
	if (e.done()) return hu;
	let n = e.next();
	if (j.equals(n.type, j.break)) return gu;
	if (n.type.terminal) return n.value;
	if (j.equals(n.type, j.array)) return _u(n, e, t);
	if (j.equals(n.type, j.map)) return vu(n, e, t);
	if (j.equals(n.type, j.tag)) {
		if (t.tags && typeof t.tags[n.value] == "function") {
			let r = bu(e, t), i = t.tags[n.value](r);
			if (!r._called) throw Error(`${N} tag decoder must call decode() or entries()`);
			return i;
		}
		throw Error(`${N} tag not supported (${n.value})`);
	}
	throw Error("unsupported");
}
function Su(e, t) {
	if (!(e instanceof Uint8Array)) throw Error(`${N} data to decode must be a Uint8Array`);
	t = Object.assign({}, pu, t);
	let n = gc(e), r = t.tokenizer || new mu(n, t), i = xu(r, t);
	if (i === hu) throw Error(`${N} did not find any content to decode`);
	if (i === gu) throw Error(`${N} got unexpected break`);
	return [i, e.subarray(r.pos())];
}
function Cu(e, t) {
	let [n, r] = Su(e, t);
	if (r.length > 0) throw Error(`${N} too many terminals, data makes no sense`);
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
var wu = 42;
function Tu(e) {
	return e instanceof ArrayBuffer ? new Uint8Array(e, 0, e.byteLength) : e;
}
function Eu(e) {
	if (e.asCID !== e && e["/"] !== e.bytes) return null;
	let t = T.asCID(e);
	/* c8 ignore next 4 */
	if (!t) return null;
	let n = new Uint8Array(t.bytes.byteLength + 1);
	return n.set(t.bytes, 1), [new M(j.tag, wu), new M(j.bytes, n)];
}
function Du() {
	throw Error("`undefined` is not supported by the IPLD Data Model and cannot be encoded");
}
function Ou(e) {
	if (Number.isNaN(e)) throw Error("`NaN` is not supported by the IPLD Data Model and cannot be encoded");
	if (e === Infinity || e === -Infinity) throw Error("`Infinity` and `-Infinity` is not supported by the IPLD Data Model and cannot be encoded");
	return null;
}
function ku(e) {
	for (let t of e.keys()) if (typeof t != "string" || t.length === 0) throw Error("Non-string Map keys are not supported by the IPLD Data Model and cannot be encoded");
	return null;
}
var Au = {
	float64: !0,
	typeEncoders: {
		Map: ku,
		Object: Eu,
		undefined: Du,
		number: Ou
	}
};
({ ...Au }), { ...Au.typeEncoders };
function ju(e) {
	let t = e();
	if (t[0] !== 0) throw Error("Invalid CID for CBOR tag 42; expected leading 0x00");
	return T.decode(t.subarray(1));
}
var Mu = {
	allowIndefinite: !1,
	coerceUndefinedToNull: !0,
	allowNaN: !1,
	allowInfinity: !1,
	allowBigInt: !0,
	strict: !0,
	useMaps: !1,
	rejectDuplicateMapKeys: !0,
	tags: { [wu]: ju }
};
({ ...Mu }), { ...Mu.tags };
var Nu = (e) => Cu(Tu(e), Mu);
j.uint.major, j.negint.major, j.bytes.major, j.string.major, j.array.major, j.map.major, j.tag.major, j.float.major;
// node_modules/.pnpm/cborg@5.1.11/node_modules/cborg/lib/json/decode.js
var Pu = class {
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
		if (this.data.length - this._pos < e.length) throw Error(`${N} unexpected end of input at position ${this._pos}`);
		for (let t = 0; t < e.length; t++) if (this.data[this._pos++] !== e[t]) throw Error(`${N} unexpected token at position ${this._pos}, expected to find '${String.fromCharCode(...e)}'`);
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
			else return new M(j.uint, 0, this._pos - e);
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
		]), t && this._pos === e + 1) throw Error(`${N} unexpected token at position ${this._pos}`);
		if (!this.done() && this.ch() === 46) {
			if (n) throw Error(`${N} unexpected token at position ${this._pos}`);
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
		return n ? new M(j.float, a, this._pos - e) : this.options.allowBigInt !== !0 || Number.isSafeInteger(a) ? new M(a >= 0 ? j.uint : j.negint, a, this._pos - e) : new M(a >= 0 ? j.uint : j.negint, BigInt(i), this._pos - e);
	}
	parseString() {
		if (this.ch() !== 34) throw Error(`${N} unexpected character at position ${this._pos}; this shouldn't happen`);
		this._pos++;
		for (let e = this._pos, t = 0; e < this.data.length && t < 65536; e++, t++) {
			let n = this.data[e];
			if (n === 92 || n < 32 || n >= 128) break;
			if (n === 34) {
				let n = String.fromCharCode.apply(null, this.data.subarray(this._pos, e));
				return this._pos = e + 1, new M(j.string, n, t);
			}
		}
		let e = this._pos, t = [], n = () => {
			if (this._pos + 4 >= this.data.length) throw Error(`${N} unexpected end of unicode escape sequence at position ${this._pos}`);
			let e = 0;
			for (let t = 0; t < 4; t++) {
				let t = this.ch();
				if (t >= 48 && t <= 57) t -= 48;
				else if (t >= 97 && t <= 102) t = t - 97 + 10;
				else if (t >= 65 && t <= 70) t = t - 65 + 10;
				else throw Error(`${N} unexpected unicode escape character at position ${this._pos}`);
				e = e * 16 + t, this._pos++;
			}
			return e;
		}, r = () => {
			let e = this.ch(), n = null, r = e > 239 ? 4 : e > 223 ? 3 : e > 191 ? 2 : 1;
			if (this._pos + r > this.data.length) throw Error(`${N} unexpected unicode sequence at position ${this._pos}`);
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
					if (this._pos++, this.done()) throw Error(`${N} unexpected string termination at position ${this._pos}`);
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
						default: throw Error(`${N} unexpected string escape character at position ${this._pos}`);
					}
					break;
				case 34: return this._pos++, new M(j.string, Dc(t), this._pos - e);
				default:
					if (i < 32) throw Error(`${N} invalid control character at position ${this._pos}`);
					i < 128 ? (t.push(i), this._pos++) : r();
			}
		}
		throw Error(`${N} unexpected end of string at position ${this._pos}`);
	}
	parseValue() {
		switch (this.ch()) {
			case 123: return this.modeStack.push("obj-start"), this._pos++, new M(j.map, Infinity, 1);
			case 91: return this.modeStack.push("array-start"), this._pos++, new M(j.array, Infinity, 1);
			case 34: return this.parseString();
			case 110: return this.expect([
				110,
				117,
				108,
				108
			]), new M(j.null, null, 4);
			case 102: return this.expect([
				102,
				97,
				108,
				115,
				101
			]), new M(j.false, !1, 5);
			case 116: return this.expect([
				116,
				114,
				117,
				101
			]), new M(j.true, !0, 4);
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
			default: throw Error(`${N} unexpected character at position ${this._pos}`);
		}
	}
	next() {
		switch (this.skipWhitespace(), this.currentMode()) {
			case "value": return this.modeStack.pop(), this.parseValue();
			case "array-value":
				if (this.modeStack.pop(), this.ch() === 93) return this._pos++, this.skipWhitespace(), new M(j.break, void 0, 1);
				if (this.ch() !== 44) throw Error(`${N} unexpected character at position ${this._pos}, was expecting array delimiter but found '${String.fromCharCode(this.ch())}'`);
				return this._pos++, this.modeStack.push("array-value"), this.skipWhitespace(), this.parseValue();
			case "array-start": return this.modeStack.pop(), this.ch() === 93 ? (this._pos++, this.skipWhitespace(), new M(j.break, void 0, 1)) : (this.modeStack.push("array-value"), this.skipWhitespace(), this.parseValue());
			case "obj-key":
				if (this.ch() === 125) return this.modeStack.pop(), this._pos++, this.skipWhitespace(), new M(j.break, void 0, 1);
				if (this.ch() !== 44) throw Error(`${N} unexpected character at position ${this._pos}, was expecting object delimiter but found '${String.fromCharCode(this.ch())}'`);
				this._pos++, this.skipWhitespace();
			case "obj-start": {
				if (this.modeStack.pop(), this.ch() === 125) return this._pos++, this.skipWhitespace(), new M(j.break, void 0, 1);
				let e = this.parseString();
				if (this.skipWhitespace(), this.ch() !== 58) throw Error(`${N} unexpected character at position ${this._pos}, was expecting key/value delimiter ':' but found '${String.fromCharCode(this.ch())}'`);
				return this._pos++, this.modeStack.push("obj-value"), e;
			}
			case "obj-value": return this.modeStack.pop(), this.modeStack.push("obj-key"), this.skipWhitespace(), this.parseValue();
			default: throw Error(`${N} unexpected parse state at position ${this._pos}; this shouldn't happen`);
		}
	}
};
function Fu(e, t) {
	return t = Object.assign({ tokenizer: new Pu(e, t) }, t), Cu(e, t);
}
// node_modules/.pnpm/@ipld+dag-json@10.2.9/node_modules/@ipld/dag-json/src/index.js
function Iu(e) {
	return e instanceof ArrayBuffer ? new Uint8Array(e, 0, e.byteLength) : e;
}
var Lu = class extends Pu {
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
		if (j.equals(e.type, j.map)) {
			let e = this._next();
			if (j.equals(e.type, j.string) && e.value === "/") {
				let e = this._next();
				if (j.equals(e.type, j.string)) {
					let t = this._next();
					if (!j.equals(t.type, j.break)) throw Error("Invalid encoded CID form");
					return this.tokenBuffer.push(e), new M(j.tag, 42, 0);
				}
				if (j.equals(e.type, j.map)) {
					let e = this._next();
					if (j.equals(e.type, j.string) && e.value === "bytes") {
						let e = this._next();
						if (j.equals(e.type, j.string)) {
							for (let e = 0; e < 2; e++) {
								let e = this._next();
								if (!j.equals(e.type, j.break)) throw Error("Invalid encoded Bytes form");
							}
							let t = jr.decode(`m${e.value}`);
							return new M(j.bytes, t, e.value.length);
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
}, Ru = {
	allowIndefinite: !1,
	allowUndefined: !1,
	allowNaN: !1,
	allowInfinity: !1,
	allowBigInt: !0,
	strict: !0,
	useMaps: !1,
	rejectDuplicateMapKeys: !0,
	tags: { 42: (e) => T.parse(e()) }
}, zu = (e) => {
	let t = Iu(e);
	return Fu(t, Object.assign(Ru, { tokenizer: new Lu(t, Ru) }));
};
new TextDecoder(), new TextEncoder();
// node_modules/.pnpm/it-to-buffer@4.0.12/node_modules/it-to-buffer/dist/src/index.js
function Bu(e) {
	return e[Symbol.asyncIterator] != null;
}
function z(e) {
	if (Bu(e)) return (async () => {
		let t = /* @__PURE__ */ new Uint8Array();
		for await (let n of e) t = ne([t, n], t.length + n.length);
		return t;
	})();
	let t = [], n = 0;
	for (let r of e) t.push(r), n += r.byteLength;
	return ne(t, n);
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/utils/is-cid.js
function Vu(e) {
	return e != null && T.asCID(e) === e;
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/utils/resolve-object-path.js
function Hu(e, t) {
	let n, r = 0, i = "";
	for (; r < t.length;) {
		let a = t[r];
		if (r++, !Object.hasOwnProperty.call(e, a)) throw new ic(`Object did not have key "${a}"`);
		if (i += `/${a}`, n = e[a], e = n, Vu(n)) break;
	}
	return {
		value: n,
		rest: t.slice(r),
		path: i.substring(1)
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/dag-cbor.js
async function* Uu(e, t, n, r) {
	let i = Hu(Nu(await z(n.get(e, r))), t);
	yield {
		cid: Vu(i.value) ? i.value : e,
		name: i.path,
		rest: i.rest
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/dag-json.js
async function* Wu(e, t, n, r) {
	let i = Hu(zu(await z(n.get(e, r))), t);
	yield {
		cid: Vu(i.value) ? i.value : e,
		name: i.path,
		rest: i.rest
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/utils/find-cid-in-shard.js
var Gu = async function(e) {
	return (await yo.encode(e)).slice(0, 8).reverse();
}, Ku = async (e, t, n) => {
	let r = (t.tableSize() - 1).toString(16).length;
	await Promise.all(e.map(async (e) => {
		if (e.Name == null) throw Error("Unexpected Link without a Name");
		if (e.Name.length === r) {
			let r = parseInt(e.Name, 16);
			t._putObjectAt(r, new ds({
				hash: n._options.hash,
				bits: n._options.bits
			}, t, r));
		} else await n.put(e.Name.substring(2), !0);
	}));
}, qu = (e, t) => e.toString(16).toUpperCase().padStart(t, "0").substring(0, t), Ju = (e) => {
	let t = e.bucket, n = [];
	for (; t._parent != null;) n.push(t), t = t._parent;
	return n.push(t), n.reverse();
};
async function* Yu(e, t, n, r, i, a) {
	if (i == null) {
		if (e.Data == null) throw new A("No data in PBNode");
		let t;
		try {
			t = E.unmarshal(e.Data);
		} catch (e) {
			throw new A(e.message);
		}
		if (t.type !== "hamt-sharded-directory") throw new A("Not a HAMT");
		if (t.fanout == null) throw new A("Missing fanout");
		let n = Es({
			hashFn: Gu,
			bits: Math.log2(Number(t.fanout))
		});
		i = {
			rootBucket: n,
			hamtDepth: 1,
			lastBucket: n
		};
	}
	let o = (i.lastBucket.tableSize() - 1).toString(16).length;
	await Ku(e.Links, i.lastBucket, i.rootBucket);
	let s = await i.rootBucket._findNewBucketAndPos(t), c = qu(s.pos, o), l = Ju(s);
	l.length > i.hamtDepth && (i.lastBucket = l[i.hamtDepth], c = qu(i.lastBucket._posAtParent, o));
	let u = e.Links.find((e) => {
		if (e.Name == null) return !1;
		let n = e.Name.substring(0, o), r = e.Name.substring(o);
		return !(n !== c || r !== "" && r !== t);
	});
	u != null && (u.Name != null && u.Name.substring(o) === t ? yield {
		cid: u.Hash,
		name: u.Name.substring(o),
		rest: n
	} : (i.hamtDepth++, e = x(await z(r.get(u.Hash, a))), a?.yieldSubShards === !0 && (yield {
		cid: u.Hash,
		name: u.Name ?? "",
		rest: [t, ...n]
	}), yield* Yu(e, t, n, r, i, a)));
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/dag-pb.js
async function* Xu(e, t, n, r) {
	let i = await z(n.get(e, r)), a;
	try {
		a = x(i);
	} catch (e) {
		throw new A(e.message);
	}
	if (a.Data == null) throw new A("no data in PBNode");
	let o;
	try {
		o = E.unmarshal(a.Data);
	} catch (e) {
		throw new A(e.message);
	}
	if (o.type === "directory" || o.type === "hamt-sharded-directory" && r?.translateHAMTPath === !1) {
		let n = a.Links.find((e) => e.Name === t[0]);
		if (n == null) throw new ac(`No link "${t[0]}" found under ${e}`);
		yield {
			cid: n.Hash,
			name: t[0],
			rest: t.slice(1)
		};
	} else if (o.type === "hamt-sharded-directory") {
		let i = !1;
		for await (let e of Yu(a, t[0], t.slice(1), n, void 0, r)) e.name === t[0] && (i = !0), yield e;
		if (!i) throw new ac(`No link "${t[0]}" found under ${e}`);
	}
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/identity.js
async function* Zu(e, t, n, r) {
	if (t.length !== 0) throw new ic(`Cannot load path /${t.join("/")} from identity block`);
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/json.js
async function* Qu(e, t, n, r) {
	let i = Hu(Br(await z(n.get(e, r))), t);
	yield {
		cid: e,
		name: i.path,
		rest: i.rest
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/raw.js
async function* $u(e, t, n, r) {
	if (t.length !== 0) throw new ac(`Cannot load path /${t.join("/")} from raw block`);
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/walk-path/index.js
var ed = {
	112: Xu,
	85: $u,
	113: Uu,
	81: Uu,
	297: Wu,
	[xi.code]: Zu,
	512: Qu
};
async function* td(e, t, n = {}) {
	for (e = e.toString(), e.startsWith("/ipfs/") && (e = e.substring(6)); e.endsWith("/");) e = e.substring(0, e.length - 1);
	let [r, ...i] = e.split(/(?<!\\)\//g).filter(Boolean), a = T.parse(r), o = [a], s = `${a}`;
	for (yield {
		cid: a,
		name: s,
		path: s,
		roots: o,
		remainder: i
	}; i.length > 0;) {
		let e = ed[a.code];
		if (e == null) throw new oc(`No resolver for code ${a.code}`);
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
	if (n?.signal?.throwIfAborted(), i.length !== 0) throw new ac(`Could not resolve path /${i.join("/")} under ${e}`);
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/dag-cbor.js
async function nd(e, t, n, r, i) {
	let a = await z(r.get(e, i));
	return {
		type: "object",
		cid: e,
		name: t,
		path: n,
		object: Nu(a),
		node: a
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/dag-json.js
async function rd(e, t, n, r, i) {
	let a = await z(r.get(e, i));
	return {
		type: "object",
		cid: e,
		name: t,
		path: n,
		object: zu(a),
		node: a
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/utils/extract-data-from-block.js
function id(e, t, n, r) {
	let i = BigInt(e.length), a = BigInt(t + i);
	return n >= a || r < t ? /* @__PURE__ */ new Uint8Array() : (r >= t && r < a && (e = e.subarray(0, Number(r - t))), n >= t && n < a && (e = e.subarray(Number(n - t))), e);
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/utils/validate-offset-and-length.js
var ad = (e, t = 0, n = e) => {
	let r = BigInt(e), i = BigInt(t ?? 0), a = BigInt(n);
	if (a !== r && (a = i + a), a > r && (a = r), i < 0n) throw new lc("Offset must be greater than or equal to 0");
	if (i > r) throw new lc("Offset must be less than the file size");
	if (a < 0n) throw new lc("Length must be greater than or equal to 0");
	if (a > r) throw new lc("Length must be less than the file size");
	return {
		start: i,
		end: a
	};
};
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/utils/raw-content.js
function od(e, t) {
	async function* n(n = {}) {
		let { start: r, end: i } = ad(e.length, n.offset, n.length), a = id(e, 0n, r, i);
		n.onProgress?.(new Sa(t, {
			bytesRead: BigInt(a.byteLength),
			totalBytes: i - r,
			fileSize: BigInt(e.byteLength)
		})), yield a;
	}
	return n;
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/identity.js
async function sd(e, t, n, r, i) {
	let a = pi(e.multihash.bytes);
	return {
		type: "identity",
		cid: e,
		name: t,
		path: n,
		content: od(a.digest, "unixfs:exporter:progress:identity"),
		size: BigInt(a.bytes.length),
		node: a.bytes
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/json.js
async function cd(e, t, n, r, i) {
	let a = await z(r.get(e, i));
	return {
		type: "object",
		cid: e,
		name: t,
		path: n,
		object: Br(a),
		node: a
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/raw.js
async function ld(e, t, n, r, i) {
	let a = await z(r.get(e, i));
	return {
		type: "raw",
		cid: e,
		name: t,
		path: n,
		content: od(a, "unixfs:exporter:progress:raw"),
		size: BigInt(a.length),
		node: a
	};
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/unixfs-v1/content/directory.js
function ud(e, t, n, r) {
	async function* i(n = {}) {
		let i = n.offset ?? 0, a = n.length ?? t.Links.length, o = t.Links.slice(i, a);
		n.onProgress?.(new Sa("unixfs:exporter:walk:directory", { cid: e })), yield* o.map((e) => ({
			cid: e.Hash,
			name: e.Name ?? "",
			path: `${r}/${e.Name ?? ""}`
		}));
	}
	return i;
}
// node_modules/.pnpm/it-peekable@3.0.10/node_modules/it-peekable/dist/src/index.js
function dd(e) {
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
function fd(e) {
	return e[Symbol.asyncIterator] != null;
}
function pd(e, t) {
	let n = 0;
	if (fd(e)) return (async function* () {
		for await (let r of e) yield t(r, n++);
	})();
	let r = dd(e), { value: i, done: a } = r.next();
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
function md() {
	let e = {};
	return e.promise = new Promise((t, n) => {
		e.resolve = t, e.reject = n;
	}), e;
}
// node_modules/.pnpm/it-parallel@3.0.16/node_modules/it-parallel/dist/src/index.js
var hd = globalThis.CustomEvent ?? Event;
async function* gd(e, t = {}) {
	let n = t.concurrency ?? Infinity;
	n < 1 && (n = Infinity);
	let r = t.ordered ?? !1, i = new EventTarget(), a = [], o = md(), s = md(), c = !1, l, u = !1, d = !1;
	i.addEventListener("task-complete", () => {
		s.resolve();
	}), Promise.resolve().then(async () => {
		try {
			for await (let t of e) {
				if (a.length === n && (o = md(), await o.promise), u || d) break;
				let e = { done: !1 };
				a.push(e), t().then((t) => {
					e.done = !0, e.ok = !0, e.value = t, i.dispatchEvent(new hd("task-complete"));
				}, (t) => {
					e.done = !0, e.err = t, i.dispatchEvent(new hd("task-complete"));
				});
			}
			c = !0, i.dispatchEvent(new hd("task-complete"));
		} catch (e) {
			l = e, i.dispatchEvent(new hd("task-complete"));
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
			if (f() || (s = md(), await s.promise), l != null || (r ? yield* p() : yield* m(), l != null)) throw l;
			if (c && a.length === 0) break;
		}
	} finally {
		d = !0, o.resolve();
	}
}
// node_modules/.pnpm/it-pushable@3.2.4/node_modules/it-pushable/dist/src/fifo.js
var _d = class {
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
}, vd = class {
	size;
	hwm;
	head;
	tail;
	constructor(e = {}) {
		this.hwm = e.splitLimit ?? 16, this.head = new _d(this.hwm), this.tail = this.head, this.size = 0;
	}
	calculateSize(e) {
		return e?.byteLength == null ? 1 : e.byteLength;
	}
	push(e) {
		if (e?.value != null && (this.size += this.calculateSize(e.value)), !this.head.push(e)) {
			let t = this.head;
			this.head = t.next = new _d(2 * this.head.buffer.length), this.head.push(e);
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
}, yd = class extends Error {
	type;
	code;
	constructor(e, t) {
		super(e ?? "The operation was aborted"), this.type = "aborted", this.code = t ?? "ABORT_ERR";
	}
};
function bd(e = {}) {
	return xd((e) => {
		let t = e.shift();
		if (t == null) return { done: !0 };
		if (t.error != null) throw t.error;
		return {
			done: t.done === !0,
			value: t.value
		};
	}, e);
}
function xd(e, t) {
	t ??= {};
	let n = t.onEnd, r = new vd(), i, a, o, s = md(), c = async () => {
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
				s.resolve(), s = md();
			});
		}
	}, l = (e) => a == null ? (r.push(e), i) : a(e), u = (e) => (r = new vd(), a == null ? (r.push({ error: e }), i) : a({ error: e })), d = (e) => {
		if (o) return i;
		if (t?.objectMode !== !0 && e?.byteLength == null) throw Error("objectMode was not true but tried to push non-Uint8Array value");
		return l({
			done: !1,
			value: e
		});
	}, f = (e) => o ? i : (o = !0, e == null ? l({ done: !0 }) : u(e)), p = () => (r = new vd(), f(), { done: !0 }), m = (e) => (f(e), { done: !0 });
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
					n(new yd());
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
function Sd(e) {
	return e.reason;
}
function Cd(e, t, n) {
	if (t == null || e == null) return e;
	let r = n?.translateError ?? Sd;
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
var wd = class {
	readNext;
	haveNext;
	ended;
	nextResult;
	error;
	constructor() {
		this.ended = !1, this.readNext = md(), this.haveNext = md();
	}
	[Symbol.asyncIterator]() {
		return this;
	}
	async next() {
		if (this.nextResult ?? await this.haveNext.promise, this.nextResult == null) throw Error("HaveNext promise resolved but nextResult was undefined");
		let e = this.nextResult;
		return this.nextResult = void 0, this.readNext.resolve(), this.readNext = md(), e;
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
		}, this.haveNext.resolve(), this.haveNext = md(), await Cd(this.readNext.promise, t?.signal, t);
	}
};
function Td() {
	return new wd();
}
// node_modules/.pnpm/it-merge@3.0.15/node_modules/it-merge/dist/src/index.js
function Ed(e) {
	return e[Symbol.asyncIterator] != null;
}
async function Dd(e, t, n) {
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
async function* Od(e) {
	let t = new AbortController(), n = Td(), r = e.map((e) => Ed(e) ? e[Symbol.asyncIterator]() : e[Symbol.iterator]());
	Dd(r, n, t.signal).catch(() => {});
	try {
		yield* n;
	} finally {
		t.abort();
		for (let e of r) try {
			Promise.resolve(e.return?.()).catch(() => {});
		} catch {}
	}
}
function* kd(e) {
	for (let t of e) yield* t;
}
function Ad(...e) {
	let t = [];
	for (let n of e) Ed(n) || t.push(n);
	return t.length === e.length ? kd(t) : Od(e);
}
// node_modules/.pnpm/it-pipe@3.0.1/node_modules/it-pipe/dist/src/index.js
function jd(e, ...t) {
	if (e == null) throw Error("Empty pipeline");
	if (Fd(e)) {
		let t = e;
		e = () => t.source;
	} else if (Pd(e) || Nd(e)) {
		let t = e;
		e = () => t;
	}
	let n = [e, ...t];
	if (n.length > 1 && Fd(n[n.length - 1]) && (n[n.length - 1] = n[n.length - 1].sink), n.length > 2) for (let e = 1; e < n.length - 1; e++) Fd(n[e]) && (n[e] = Id(n[e]));
	return Md(...n);
}
var Md = (...e) => {
	let t;
	for (; e.length > 0;) t = e.shift()(t);
	return t;
}, Nd = (e) => e?.[Symbol.asyncIterator] != null, Pd = (e) => e?.[Symbol.iterator] != null, Fd = (e) => e != null && e.sink != null && e.source != null, Id = (e) => (t) => {
	let n = e.sink(t);
	if (n?.then != null) {
		let t = bd({ objectMode: !0 });
		n.then(() => {
			t.end();
		}, (e) => {
			t.end(e);
		});
		let r, i = e.source;
		if (Nd(i)) r = async function* () {
			yield* i, t.end();
		};
		else if (Pd(i)) r = function* () {
			yield* i, t.end();
		};
		else throw Error("Unknown duplex source type - must be Iterable or AsyncIterable");
		return Ad(t, r());
	}
	return e.source;
}, Ld = /* @__PURE__ */ u((/* @__PURE__ */ s(((e, t) => {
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
})))(), 1), Rd = class e extends Error {
	name = "TimeoutError";
	constructor(t, n) {
		super(t, n), Error.captureStackTrace?.(this, e);
	}
}, zd = (e) => e.reason ?? new DOMException("This operation was aborted.", "AbortError");
function Bd(e, t) {
	let { milliseconds: n, fallback: r, message: i, customTimers: a = {
		setTimeout,
		clearTimeout
	}, signal: o } = t, s, c, l = new Promise((t, l) => {
		if (typeof n != "number" || Math.sign(n) !== 1) throw TypeError(`Expected \`milliseconds\` to be a positive number, got \`${n}\``);
		if (o?.aborted) {
			l(zd(o)), e.then(t, l);
			return;
		}
		if (o && (c = () => {
			l(zd(o));
		}, o.addEventListener("abort", c, { once: !0 })), e.then(t, l), n === Infinity) return;
		let u = new Rd();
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
function Vd(e, t, n) {
	let r = 0, i = e.length;
	for (; i > 0;) {
		let a = Math.trunc(i / 2), o = r + a;
		n(e[o], t) <= 0 ? (r = ++o, i -= a + 1) : i = a;
	}
	return r;
}
// node_modules/.pnpm/p-queue@9.3.5/node_modules/p-queue/dist/priority-queue.js
var Hd = 100, Ud = class {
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
		let o = Vd(this.#e, a, (e, t) => t.priority - e.priority);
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
		return this.#t++, this.#t === this.#e.length ? (this.#e.length = 0, this.#t = 0) : this.#t > Hd && this.#t > this.#e.length / 2 && this.#n(), e?.run;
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
}, Wd = class extends Ld.default {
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
			queueClass: Ud,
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
					if (t.timeout !== void 0 && (r = Bd(Promise.resolve(r), {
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
				this.#p instanceof Ud ? this.#p.remove(o) : this.#p.remove?.(t.id);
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
async function Gd(e, t, n, r, i, a, o) {
	if (t instanceof Uint8Array) {
		let e = id(t, r, i, a);
		n.push(e);
		return;
	}
	if (t.Data == null) throw new A("no data in PBNode");
	let s;
	try {
		s = E.unmarshal(t.Data);
	} catch (e) {
		throw new A(e.message);
	}
	if (s.data != null) {
		let e = s.data, t = id(e, r, i, a);
		n.push(t), r += BigInt(t.byteLength);
	}
	let c = [];
	if (t.Links.length !== s.blockSizes.length) throw new A("Inconsistent block sizes and dag links");
	for (let e = 0; e < t.Links.length; e++) {
		let n = t.Links[e], o = r, l = o + s.blockSizes[e];
		if ((i >= o && i < l || a >= o && a <= l || i < o && a > l) && c.push({
			link: n,
			blockStart: r
		}), r = l, r > a) break;
	}
	await jd(c, (t) => pd(t, (t) => async () => {
		let n = await z(e.get(t.link.Hash, o));
		return {
			...t,
			block: n
		};
	}), (e) => gd(e, {
		ordered: !0,
		concurrency: o.blockReadConcurrency
	}), async (t) => {
		for await (let { link: r, block: s, blockStart: c } of t) {
			let t;
			switch (r.Hash.code) {
				case 112:
					t = x(s);
					break;
				case 85:
					t = s;
					break;
				default:
					n.end(new A(`Unsupported codec: ${r.Hash.code}`));
					return;
			}
			let l = new Wd({ concurrency: 1 });
			l.on("error", (e) => {
				n.end(e);
			}), l.add(async () => {
				o.onProgress?.(new Sa("unixfs:exporter:walk:file", { cid: r.Hash })), await Gd(e, t, n, c, i, a, o);
			}), await l.onIdle();
		}
	}), r >= a && n.end();
}
function Kd(e, t, n, r, i) {
	async function* a(r = {}) {
		let a = n.fileSize();
		if (a === void 0) throw Error("File was a directory");
		let { start: o, end: s } = ad(a, r.offset, r.length);
		if (s === 0n) return;
		let c = 0n, l = s - o, u = bd();
		r.onProgress?.(new Sa("unixfs:exporter:walk:file", { cid: e })), Gd(i, t, u, 0n, o, s, r).catch((e) => {
			u.end(e);
		});
		for await (let e of u) if (e != null) {
			if (c += BigInt(e.byteLength), c > l) throw u.end(), new sc("Read too many bytes - the file size reported by the UnixFS data in the root node may be incorrect");
			c === l && u.end(), r.onProgress?.(new Sa("unixfs:exporter:progress:unixfs:file", {
				bytesRead: c,
				totalBytes: l,
				fileSize: a
			})), yield e;
		}
		if (c < l) throw new cc("Traversed entire DAG but did not read enough bytes");
	}
	return a;
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/unixfs-v1/content/hamt-sharded-directory.js
async function* qd(e, t, n, r) {
	let i = e.Links;
	if (e.Data == null) throw new A("no data in PBNode");
	let a;
	try {
		a = E.unmarshal(e.Data);
	} catch (e) {
		throw new A(e.message);
	}
	if (a.fanout == null) throw new A("missing fanout");
	let o = (a.fanout - 1n).toString(16).length, s = jd(i, (i) => pd(i, (i) => async () => {
		let a = i.Name == null ? null : i.Name.substring(o);
		return a != null && a !== "" ? { entries: [{
			cid: i.Hash,
			name: a,
			path: `${t}/${a}`
		}] } : (e = x(await z(n.get(i.Hash, r))), r.onProgress?.(new Sa("unixfs:exporter:walk:hamt-sharded-directory", { cid: i.Hash })), { entries: qd(e, t, n, r) });
	}), (e) => gd(e, {
		ordered: !0,
		concurrency: r.blockReadConcurrency
	}));
	for await (let { entries: e } of s) yield* e;
}
function Jd(e, t, n, r, i) {
	function a(n = {}) {
		return n.onProgress?.(new Sa("unixfs:exporter:walk:hamt-sharded-directory", { cid: e })), qd(t, r, i, n);
	}
	return a;
}
// node_modules/.pnpm/ipfs-unixfs-exporter@15.0.4/node_modules/ipfs-unixfs-exporter/dist/src/exporters/unixfs-v1/index.js
var Yd = {
	raw: Kd,
	file: Kd,
	directory: ud,
	"hamt-sharded-directory": Jd,
	metadata: (e, t, n, r) => () => [],
	symlink: (e, t, n, r) => () => []
};
async function Xd(e, t, n, r, i) {
	let a = await z(r.get(e, i)), o;
	try {
		o = x(a);
	} catch (e) {
		throw new A(e.message);
	}
	if (o.Data == null) throw new A("no data in PBNode");
	let s;
	try {
		s = E.unmarshal(o.Data);
	} catch (e) {
		throw new A(e.message);
	}
	let c = Yd[s.type](e, o, s, n, r);
	if (c == null) throw new ac("could not find content exporter");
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
var Zd = {
	112: Xd,
	85: ld,
	113: nd,
	81: nd,
	297: rd,
	[xi.code]: sd,
	512: cd
};
async function B(e, t, n = {}) {
	let r, i;
	if (e instanceof String || typeof e == "string") {
		let a = await Vs(td(e, t, n));
		if (a == null) throw new ac(`Could not walk path to ${e}`);
		r = a.cid, i = a.name, e = a.path;
	} else if (T.asCID(e) === e || e instanceof T) r = e, i = e = r.toString();
	else throw new lc("Path must be string or CID");
	let a = Zd[r.code];
	if (a == null) throw new oc(`No resolver for code ${r.code}`);
	return a(r, i, e, t, n);
}
async function* Qd(e, t, n = {}) {
	let r = await B(e, t, n);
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
			let s = await B(o.cid, t, a);
			s.type === "directory" && (yield* i(s, n, e, a));
		}
	}
}
// node_modules/.pnpm/ms@4.0.0-nightly.202508271359/node_modules/ms/dist/index.js
var $d = 1e3, ef = $d * 60, tf = ef * 60, nf = tf * 24, rf = nf * 7, af = nf * 365.25, of = af / 12;
function sf(e, t) {
	if (typeof e == "string") return cf(e);
	if (typeof e == "number") return df(e, t);
	throw Error(`Value provided to ms() must be a string or number. value=${JSON.stringify(e)}`);
}
function cf(e) {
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
		case "y": return i * af;
		case "months":
		case "month":
		case "mo": return i * of;
		case "weeks":
		case "week":
		case "w": return i * rf;
		case "days":
		case "day":
		case "d": return i * nf;
		case "hours":
		case "hour":
		case "hrs":
		case "hr":
		case "h": return i * tf;
		case "minutes":
		case "minute":
		case "mins":
		case "min":
		case "m": return i * ef;
		case "seconds":
		case "second":
		case "secs":
		case "sec":
		case "s": return i * $d;
		case "milliseconds":
		case "millisecond":
		case "msecs":
		case "msec":
		case "ms": return i;
		default: throw Error(`Unknown unit "${a}" provided to ms.parse(). value=${JSON.stringify(e)}`);
	}
}
function lf(e) {
	let t = Math.abs(e);
	return t >= af ? `${Math.round(e / af)}y` : t >= of ? `${Math.round(e / of)}mo` : t >= rf ? `${Math.round(e / rf)}w` : t >= nf ? `${Math.round(e / nf)}d` : t >= tf ? `${Math.round(e / tf)}h` : t >= ef ? `${Math.round(e / ef)}m` : t >= $d ? `${Math.round(e / $d)}s` : `${e}ms`;
}
function uf(e) {
	let t = Math.abs(e);
	return t >= af ? ff(e, t, af, "year") : t >= of ? ff(e, t, of, "month") : t >= rf ? ff(e, t, rf, "week") : t >= nf ? ff(e, t, nf, "day") : t >= tf ? ff(e, t, tf, "hour") : t >= ef ? ff(e, t, ef, "minute") : t >= $d ? ff(e, t, $d, "second") : `${e} ms`;
}
function df(e, t) {
	if (typeof e != "number" || !Number.isFinite(e)) throw Error("Value provided to ms.format() must be of type number.");
	return t?.long ? uf(e) : lf(e);
}
function ff(e, t, n, r) {
	let i = t >= n * 1.5;
	return `${Math.round(e / n)} ${r}${i ? "s" : ""}`;
}
// node_modules/.pnpm/weald@1.1.3/node_modules/weald/dist/src/common.js
function pf(e) {
	n.debug = n, n.default = n, n.coerce = c, n.disable = a, n.enable = i, n.enabled = o, n.humanize = sf, n.destroy = l, Object.keys(e).forEach((t) => {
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
var mf = xf(), hf = /* @__PURE__ */ "#0000CC.#0000FF.#0033CC.#0033FF.#0066CC.#0066FF.#0099CC.#0099FF.#00CC00.#00CC33.#00CC66.#00CC99.#00CCCC.#00CCFF.#3300CC.#3300FF.#3333CC.#3333FF.#3366CC.#3366FF.#3399CC.#3399FF.#33CC00.#33CC33.#33CC66.#33CC99.#33CCCC.#33CCFF.#6600CC.#6600FF.#6633CC.#6633FF.#66CC00.#66CC33.#9900CC.#9900FF.#9933CC.#9933FF.#99CC00.#99CC33.#CC0000.#CC0033.#CC0066.#CC0099.#CC00CC.#CC00FF.#CC3300.#CC3333.#CC3366.#CC3399.#CC33CC.#CC33FF.#CC6600.#CC6633.#CC9900.#CC9933.#CCCC00.#CCCC33.#FF0000.#FF0033.#FF0066.#FF0099.#FF00CC.#FF00FF.#FF3300.#FF3333.#FF3366.#FF3399.#FF33CC.#FF33FF.#FF6600.#FF6633.#FF9900.#FF9933.#FFCC00.#FFCC33".split(".");
function gf() {
	return typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs) ? !0 : typeof navigator < "u" && navigator.userAgent?.toLowerCase().match(/(edge|trident)\/(\d+)/) != null ? !1 : typeof document < "u" && document.documentElement?.style?.WebkitAppearance || typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator < "u" && navigator.userAgent?.toLowerCase().match(/firefox\/(\d+)/) != null && parseInt(RegExp.$1, 10) >= 31 || typeof navigator < "u" && navigator.userAgent?.toLowerCase().match(/applewebkit\/(\d+)/);
}
function _f(e) {
	if (e[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + e[0] + (this.useColors ? "%c " : " ") + "+" + sf(this.diff), !this.useColors) return;
	let t = "color: " + this.color;
	e.splice(1, 0, t, "color: inherit");
	let n = 0, r = 0;
	e[0].replace(/%[a-zA-Z%]/g, (e) => {
		e !== "%%" && (n++, e === "%c" && (r = n));
	}), e.splice(r, 0, t);
}
var vf = console.debug ?? console.log ?? (() => {});
function yf(e) {
	try {
		e ? mf?.setItem("debug", e) : mf?.removeItem("debug");
	} catch {}
}
function bf() {
	let e;
	try {
		e = mf?.getItem("debug");
	} catch {}
	return !e && globalThis.process !== void 0 && "env" in globalThis.process && (e = globalThis.process.env.DEBUG), e;
}
function xf() {
	try {
		return localStorage;
	} catch {}
}
function Sf(e) {
	e.j = function(e) {
		try {
			return JSON.stringify(e);
		} catch (e) {
			return "[UnexpectedJSONParseError]: " + e.message;
		}
	};
}
// node_modules/.pnpm/weald@1.1.3/node_modules/weald/dist/src/index.js
var V = pf({
	formatArgs: _f,
	save: yf,
	load: bf,
	useColors: gf,
	setupFormatters: Sf,
	colors: hf,
	storage: mf,
	log: vf
});
V.formatters.b = (e) => e == null ? "undefined" : We.baseEncode(e), V.formatters.t = (e) => e == null ? "undefined" : je.baseEncode(e), V.formatters.m = (e) => e == null ? "undefined" : zo.baseEncode(e), V.formatters.p = (e) => e == null ? "undefined" : e.toString(), V.formatters.c = (e) => e == null ? "undefined" : e.toString(), V.formatters.k = (e) => e == null ? "undefined" : e.toString(), V.formatters.a = (e) => e == null ? "undefined" : e.toString();
function Cf(e, t = "") {
	let n = Of(e.message), r = Of(e.stack);
	return n != null && r != null ? r.includes(n) ? `${r.split("\n").join(`\n${t}`)}` : `${n}\n${t}${r.split("\n").join(`\n${t}`)}` : r == null ? n == null ? `${e.toString()}` : `${n}` : `${r.split("\n").join(`\n${t}`)}`;
}
function wf(e) {
	return e instanceof AggregateError || e?.name === "AggregateError" && Array.isArray(e.errors);
}
function Tf(e, t = "") {
	if (wf(e)) {
		let n = Cf(e, t);
		return e.errors.length > 0 ? (t = `${t}    `, n += `\n${t}${e.errors.map((e) => `${Tf(e, `${t}`)}`).join(`\n${t}`)}`) : n += `\n${t}[Error list was empty]`, n.trim();
	}
	return Cf(e, t);
}
V.formatters.e = (e) => e == null ? "undefined" : Tf(e);
function Ef(e) {
	let t = () => {};
	return t.enabled = !1, t.color = "", t.diff = 0, t.log = () => {}, t.namespace = e, t.destroy = () => !0, t.extend = () => t, t.useColors = () => !1, t;
}
function Df(e, t) {
	let n = Ef(`${e}:trace`);
	return V.enabled(`${e}:trace`) && V.names.map((e) => e.toString()).find((e) => e.includes(":trace")) != null && (n = V(`${e}:trace`, t)), Object.assign(V(e, t), {
		error: V(`${e}:error`, t),
		trace: n,
		newScope: (n) => Df(`${e}:${n}`, t)
	});
}
function Of(e) {
	if (e != null && (e = e.trim(), e.length !== 0)) return e;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/consumable-hash.js
function kf(e) {
	function t(t) {
		return t instanceof Af ? t : new Af(t, e);
	}
	return t;
}
var Af = class {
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
		let e = this._depth > 0 ? ne([this._value, Uint8Array.from([this._depth])]) : this._value, t = new Nf(await this._hashFn(e));
		this._buffers.push(t), this._availableBits += t.availableBits();
	}
}, jf = [
	255,
	254,
	252,
	248,
	240,
	224,
	192,
	128
], Mf = [
	1,
	3,
	7,
	15,
	31,
	63,
	127,
	255
], Nf = class {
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
			let e = this._value[this._currentBytePos], r = this._currentBitPos + 1, i = Math.min(r, t), a = Pf(e, r - i, i);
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
function Pf(e, t, n) {
	return (e & Ff(t, n)) >>> t;
}
function Ff(e, t) {
	return jf[e] & Mf[Math.min(t + e - 1, 7)];
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/hamt-constants.js
var If = BigInt(yo.code);
async function Lf(e) {
	return (await yo.encode(e)).subarray(0, 8).reverse();
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/persist.js
var Rf = async (e, t, n) => {
	n.codec ??= rn;
	let r = await Oi.digest(e), i = T.create(n.cidVersion ?? 1, n.codec.code, r);
	return await t.put(i, e, {
		...n,
		signal: n.signal
	}), i;
}, zf = Df("helia:unixfs:commands:utils:hamt-utils"), Bf = (e, t = 8) => {
	let n = (2 ** t - 1).toString(16).length;
	return e.toString(16).toUpperCase().padStart(n, "0").substring(0, n);
}, Vf = async (e, t, n) => {
	let r = new Os({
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
	let i = await Vs(r.flush(e));
	if (i == null) throw Error("Flushing shard yielded no result");
	return i;
}, Hf = async (e, t, n) => {
	let r = E.unmarshal(e[0].node.Data ?? /* @__PURE__ */ new Uint8Array()), i = BigInt(2 ** (n.shardFanoutBits ?? 8));
	e.reverse();
	let a, o;
	for (let s = 0; s < e.length; s++) {
		let c = s === e.length - 1, l = e[s], u = new E({
			type: "hamt-sharded-directory",
			data: Uint8Array.from(l.children.bitField().reverse()),
			fanout: i,
			hashType: If
		});
		c && (u.mtime = r.mtime, u.mode = r.mode), o = {
			Data: u.marshal(),
			Links: l.node.Links
		};
		let d = b(Qt(o));
		if (a = await Rf(d, t, n), !c) {
			let t = e[s + 1];
			if (t == null) throw Error("Was not operating on shard root but also had no parent?");
			zf("updating link in parent sub-shard with prefix %s", t.prefix), t.node.Links = t.node.Links.filter((e) => e.Name !== t.prefix), t.node.Links.push({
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
}, Uf = async (e, t, n, r) => {
	let i = kf(Lf)(Gi(t)), a = [], o = r.shardFanoutBits ?? 8;
	for (;;) {
		let s = x(await z(n.get(e, r))), c = new Co.default(), l = Bf(await i.take(o), o);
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
			zf("no link found with prefix %s for %s", l, t);
			break;
		}
		let d = u.Name ?? "";
		if (d.length < l.length) throw Error("Invalid HAMT - link name was too short");
		if (d.length === l.length) e = u.Hash, zf("descend into sub-shard with prefix %s", d);
		else break;
	}
	return {
		path: a,
		hash: i
	};
}, Wf = class extends Error {
	static name = "InvalidParametersError";
	constructor(e = "Invalid parameters") {
		super(e), this.name = "InvalidParametersError";
	}
};
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/is-over-shard-threshold.js
async function Gf(e, t, n) {
	if (e.Data == null) throw Error("DagPB node had no data");
	let r = n.shardSplitThresholdBytes ?? 262144, i = n.shardSplitStrategy ?? "links-bytes";
	n.profile === "unixfs-v0-2015" && (i = "links-bytes");
	let a = E.unmarshal(e.Data);
	if (!a.isDirectory()) throw Error("Can only estimate the size of directories or shards");
	if (i !== "links-bytes" && i !== "block-bytes") throw new Wf(`Invalid shard split threshold "${i}"`);
	let o = 0;
	return a.type === "directory" ? o = i === "links-bytes" ? Kf(e) : qf(a, e) : a.type === "hamt-sharded-directory" && (o = i === "links-bytes" ? await Jf(e, 0, r, t, n) : await Yf(e, Za(a.mode, a.mtime), r, t, n)), o > r;
}
function Kf(e) {
	let t = 0;
	for (let n of e.Links) t += Ja(n.Name ?? ""), t += n.Hash.byteLength;
	return t;
}
function qf(e, t) {
	let n = Za(e.mode, e.mtime);
	for (let e of t.Links) n += Ya(Ja(e.Name ?? ""), e.Hash.byteLength, Number(e.Tsize ?? 0));
	return n;
}
async function Jf(e, t, n, r, i) {
	if (t > n) return n;
	if (e.Data == null || !E.unmarshal(e.Data).isDirectory()) return t;
	let a = (2 ** (i.shardFanoutBits ?? 8) - 1).toString(16).length;
	for (let o of e.Links) {
		let e = o.Name ?? "";
		if (e = e.substring(a), t += Ja(e), t += o.Hash.bytes.byteLength, o.Hash.code === 112) {
			let e = x(await z(r.get(o.Hash, i)));
			t += await Jf(e, t, n, r, i);
		}
	}
	return t;
}
async function Yf(e, t, n, r, i) {
	if (t > n) return n;
	if (e.Data == null || !E.unmarshal(e.Data).isDirectory()) return t;
	let a = (2 ** (i.shardFanoutBits ?? 8) - 1).toString(16).length;
	for (let o of e.Links) {
		let e = o.Name ?? "";
		if (e = e.substring(a), t += Ya(Ja(e), o.Hash.byteLength, Number(o.Tsize ?? 0)), o.Hash.code === 112) {
			let e = x(await z(r.get(o.Hash, i)));
			t += await Yf(e, t, n, r, i);
		}
	}
	return t;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/add-link.js
var Xf = Df("helia:unixfs:components:utils:add-link");
async function Zf(e, t, n, r) {
	if (e.node.Data == null) throw new Zs("Invalid parent passed to addLink");
	if (E.unmarshal(e.node.Data).type === "hamt-sharded-directory") return Xf("adding link to sharded directory"), ep(e, t, n, r);
	Xf(`adding ${t.Name} (${t.Hash}) to regular directory`);
	let i = await $f(e, t, n, r);
	if (await Gf(i.node, n, r)) {
		Xf("converting directory to sharded directory");
		let e = await Qf(i, n, r);
		i.cid = e.cid, i.node = x(await z(n.get(e.cid, r)));
	}
	return i;
}
var Qf = async (e, t, n) => {
	if (e.node.Data == null) throw new Zs("Invalid parent passed to convertToShardedDirectory");
	let r = E.unmarshal(e.node.Data), i = await Vf(t, e.node.Links.map((e) => ({
		name: e.Name ?? "",
		size: BigInt(e.Tsize ?? 0),
		cid: e.Hash
	})), {
		...n,
		mode: r.mode,
		mtime: r.mtime,
		cidVersion: e.cid.version
	});
	return Xf(`converted directory to sharded directory ${i.cid}`), i;
}, $f = async (e, t, n, r) => {
	let i = e.node.Links.filter((e) => {
		let n = e.Name === t.Name;
		if (n && !r.allowOverwriting) throw new Ks();
		return !n;
	});
	if (i.push(t), e.node.Data == null) throw new Ws("Parent node with no data passed to addToDirectory");
	let a = E.unmarshal(e.node.Data), o;
	if (a.mtime != null) {
		let e = Date.now(), t = Math.floor(e / 1e3);
		a.mtime = {
			secs: BigInt(t),
			nsecs: (e - t * 1e3) * 1e3
		}, o = a.marshal();
	} else o = e.node.Data;
	e.node = Qt({
		Data: o,
		Links: i
	});
	let s = b(e.node), c = await Oi.digest(s);
	r?.signal?.throwIfAborted();
	let l = T.create(e.cid.version, 112, c);
	return await n.put(l, s, r), {
		node: e.node,
		cid: l
	};
}, ep = async (e, t, n, r) => {
	let { path: i, hash: a } = await Uf(e.cid, t.Name, n, r), o = i[i.length - 1];
	if (o == null) throw Error("Invalid HAMT, could not generate path");
	let s = o.prefix, c = parseInt(s, 16);
	Xf("next prefix for %s is %s", t.Name, s);
	let l = `${s}${t.Name}`, u = o.node.Links.find((e) => (e.Name ?? "").startsWith(s)), d = s.length;
	if (u != null) {
		if (Xf("link %s was present in shard", l), u.Name === l) {
			if (!r.allowOverwriting) throw new Ks();
			Xf("overwriting %s in sub-shard", t.Name), o.node.Links = o.node.Links.filter((e) => e.Name !== l), o.node.Links.push({
				Name: l,
				Hash: t.Hash,
				Tsize: t.Tsize
			});
		} else if (u.Name?.length === d) throw Error("Existing link was sub-shard?!");
		else {
			Xf("prefix %s already exists, creating new sub-shard", s);
			let e = o.node.Links.findIndex((e) => e.Name?.startsWith(s)), n = o.node.Links.splice(e, 1)[0], c = (n.Name ?? "").substring(d), l = kf(Lf)(Gi(c)), u = r.shardFanoutBits ?? 8;
			for (let e = 0; e < i.length; e++) await l.take(u), r?.signal?.throwIfAborted();
			for (;;) {
				let e = await l.take(u);
				r?.signal?.throwIfAborted();
				let o = Bf(e, u);
				n.Name = `${o}${c}`;
				let d = await a.take(u);
				r?.signal?.throwIfAborted();
				let f = Bf(d, u);
				if (o === f) {
					let e = new Co.default();
					e.set(d, !0), i.push({
						prefix: f,
						children: e,
						node: { Links: [] }
					});
					continue;
				}
				let p = new Co.default();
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
	} else Xf("link %s was not present in sub-shard", l), t.Name = l, o.node.Links.push(t), o.children.set(c, !0), Xf("adding %s to existing sub-shard", l);
	return Hf(i, n, r);
};
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/cid-to-directory.js
async function tp(e, t, n = {}) {
	let r = await B(e, t, n);
	if (r.type !== "directory") throw new Xs(`${e.toString()} was not a UnixFS directory`);
	return {
		cid: e,
		node: r.node
	};
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/cid-to-pblink.js
async function np(e, t, n, r) {
	let i = await B(e, n, r);
	if (i.type !== "directory" && i.type !== "file" && i.type !== "raw") throw new Us(`${e.toString()} was not a UnixFS node`);
	return {
		Name: t,
		Tsize: i.node instanceof Uint8Array ? i.node.byteLength : rp(i.node),
		Hash: e
	};
}
function rp(e) {
	let t = e.Links.reduce((e, t) => e + (t.Tsize ?? 0), 0);
	return b(e).byteLength + t;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/resolve.js
var ip = Df("helia:unixfs:components:utils:resolve");
async function ap(e, t, n, r) {
	if (t == null || t === "") return { cid: e };
	let i = await Ha(td(`/ipfs/${e}${t == null ? "" : `/${t}`}`, n, r));
	if (i.length === 0) throw new qs("Could not find path in directory");
	return ip("resolved %s to %c", t, e), {
		cid: i[i.length - 1].cid,
		path: t,
		segments: i
	};
}
async function op(e, t, n, r) {
	if (t.segments == null || t.segments.length === 0) return e;
	let i = t.segments.pop();
	if (i == null) throw Error("Insufficient segments");
	i.cid = e, t.segments.reverse();
	for (let a of t.segments) {
		let [t, o] = await Promise.all([tp(a.cid, n, r), np(i.cid, i.name, n, r)]);
		e = (await Zf(t, o, n, {
			...r,
			allowOverwriting: !0,
			cidVersion: e.version
		})).cid, a.cid = e, i = a;
	}
	return e;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/cat.js
async function* sp(e, t, n = {}) {
	let r = await B((await ap(e, n.path, t, n)).cid, t, n);
	if (r.type !== "file" && r.type !== "raw") throw new Ys();
	if (r.content == null) throw new Js();
	yield* r.content(n);
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/chmod.js
var cp = Df("helia:unixfs:chmod");
async function lp(e, t, n, r = {}) {
	let i = await ap(e, r.path, n, r);
	if (cp("chmod %c %d", i.cid, t), r.recursive === !0) {
		let a = await jd(async function* () {
			for await (let e of Qd(i.cid, n, r)) {
				let i, a = [], o = await B(e.cid, n, r);
				if (o.type === "raw") i = new E({
					type: "file",
					data: o.node
				});
				else if (o.type === "file" || o.type === "directory") i = o.unixfs, a = o.node.Links;
				else throw new Us();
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
		}, (t) => Rs(t, n, {
			...r,
			dagBuilder: async function* (t, n) {
				for await (let i of t) yield async function() {
					let t = i.content, a = b(t), o = await Rf(a, n, {
						...r,
						cidVersion: e.version
					});
					if (t.Data == null) throw new Ws(`${o} had no data`);
					let s = E.unmarshal(t.Data);
					return {
						cid: o,
						size: BigInt(a.length),
						path: i.path,
						unixfs: s
					};
				};
			}
		}), async (e) => Vs(e));
		if (a == null) throw new Gs(`Could not chmod ${i.cid.toString()}`);
		return op(a.cid, i, n, r);
	}
	let a = await z(n.get(i.cid, r)), o, s = [];
	if (i.cid.code === 85) o = new E({
		type: "file",
		data: a
	});
	else {
		let e = x(a);
		if (e.Data == null) throw new Ws(`${i.cid.toString()} had no data`);
		s = e.Links, o = E.unmarshal(e.Data);
	}
	o.mode = t;
	let c = b({
		Data: o.marshal(),
		Links: s
	}), l = await Oi.digest(c), u = T.create(i.cid.version, 112, l);
	return await n.put(u, c), op(u, i, n, r);
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/cp.js
var up = Df("helia:unixfs:cp");
async function dp(e, t, n, r, i = {}) {
	if (n.includes("/")) throw new Zs("Name must not have slashes");
	let [a, o] = await Promise.all([tp(t, r, i), np(e, n, r, i)]);
	return up("Adding %c as \"%s\" to %c", e, n, t), (await Zf(a, o, r, {
		allowOverwriting: i.force,
		cidVersion: t.version,
		...i
	})).cid;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/ls.js
async function* fp(e, t, n = {}) {
	let r = await B((await ap(e, n.path, t, n)).cid, t, n);
	r.type === "directory" ? yield* r.entries(n) : yield r;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/mkdir.js
var pp = Df("helia:unixfs:mkdir");
async function mp(e, t, n, r = {}) {
	if (t.includes("/")) throw new Zs("Path must not have slashes");
	if ((await B(e, n, r)).type !== "directory") throw new Xs(`${e.toString()} was not a UnixFS directory`);
	pp("creating %s", t);
	let i = b({
		Data: new E({
			type: "directory",
			mode: r.mode,
			mtime: r.mtime
		}).marshal(),
		Links: []
	}), a = await Oi.digest(i), o = T.create(r.cidVersion ?? 1, 112, a);
	await n.put(o, i);
	let [s, c] = await Promise.all([tp(e, n, r), np(o, t, n, r)]);
	return pp("adding empty dir called %s to %c", t, e), (await Zf(s, c, n, {
		...r,
		allowOverwriting: r.force
	})).cid;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/utils/remove-link.js
var hp = Df("helia:unixfs:utils:remove-link");
async function gp(e, t, n, r) {
	if (e.node.Data == null) throw new Ws("Parent node had no data");
	if (E.unmarshal(e.node.Data).type === "hamt-sharded-directory") {
		hp(`removing ${t} from sharded directory`);
		let i = await vp(e, t, n, r);
		return await Gf(i.node, n, r) ? i : (hp("converting shard to flat directory %c", e.cid), yp(i, n, r));
	}
	return hp(`removing link ${t} regular directory`), _p(e, t, n, r);
}
var _p = async (e, t, n, r) => {
	e.node.Links = e.node.Links.filter((e) => e.Name !== t);
	let i = await Rf(b(e.node), n, {
		...r,
		cidVersion: e.cid.version
	});
	return hp(`Updated regular directory ${i}`), {
		node: e.node,
		cid: i
	};
}, vp = async (e, t, n, r) => {
	let { path: i } = await Uf(e.cid, t, n, r), a = i[i.length - 1];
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
	return Hf(i, n, r);
}, yp = async (e, t, n) => {
	if (e.node.Data == null) throw new Zs("Invalid parent passed to convertToFlatDirectory");
	let r = { Links: [] }, i = await B(e.cid, t, n);
	if (i.type !== "directory") throw Error("Unexpected node type");
	for await (let e of i.entries()) {
		let i = 0, a = await B(e.cid, t, n);
		i = a.node instanceof Uint8Array ? a.node.byteLength : b(a.node).length, r.Links.push({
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
		cid: await Rf(b(Qt(r)), t, {
			codec: rn,
			cidVersion: e.cid.version,
			signal: n.signal
		}),
		node: r
	};
}, bp = Df("helia:unixfs:rm");
async function xp(e, t, n, r = {}) {
	if (t.includes("/")) throw new Zs("Name must not have slashes");
	let i = await tp(e, n, r);
	return bp("Removing %s from %c", t, e), (await gp(i, t, n, {
		...r,
		cidVersion: e.version
	})).cid;
}
// node_modules/.pnpm/uint8arrays@6.1.1/node_modules/uint8arrays/dist/src/equals.js
function Sp(e, t) {
	if (e === t) return !0;
	if (e.byteLength !== t.byteLength) return !1;
	for (let n = 0; n < e.byteLength; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
// node_modules/.pnpm/@sindresorhus+fnv1a@3.1.0/node_modules/@sindresorhus/fnv1a/index.js
var Cp = {
	32: 16777619n,
	64: 1099511628211n,
	128: 309485009821345068724781371n,
	256: 374144419156711147060143317175368453031918731002211n,
	512: 35835915874844867368919076489095108449946327955754392558399825615420669938882575126094039892345713852759n,
	1024: 5016456510113118655434598811035278955030765345404790744303017523831112055108147451509157692220295382716162651878526895249385292291816524375083746691371804094271873160484737966720260389217684476157468082573n
}, wp = {
	32: 2166136261n,
	64: 14695981039346656037n,
	128: 144066263297769815596495629667062367629n,
	256: 100029257958052580907070968620625704837092796014241193945225284501741471925557n,
	512: 9659303129496669498009435400716310466090418745672637896108374329434462657994582932197716438449813051892206539805784495328239340083876191928701583869517785n,
	1024: 14197795064947621068722070641403218320880622795441933960878474914617582723252296732303717722150864096521202355549365628174669108571814760471015076148029755969804077320157692458563003215304957150157403644460363550505412711285966361610267868082893823963790439336411086884584107735010676915n
}, Tp = new globalThis.TextEncoder();
function Ep(e, t) {
	let n = Cp[t], r = wp[t];
	for (let i = 0; i < e.length; i++) r ^= BigInt(e[i]), r = BigInt.asUintN(t, r * n);
	return r;
}
function Dp(e, t, n) {
	if (n.length === 0) throw Error("The `utf8Buffer` option must have a length greater than zero");
	let r = Cp[t], i = wp[t], a = e;
	for (; a.length > 0;) {
		let e = Tp.encodeInto(a, n);
		a = a.slice(e.read);
		for (let a = 0; a < e.written; a++) i ^= BigInt(n[a]), i = BigInt.asUintN(t, i * r);
	}
	return i;
}
function Op(e, { size: t = 32, utf8Buffer: n } = {}) {
	if (!Cp[t]) throw Error("The `size` option must be one of 32, 64, 128, 256, 512, or 1024");
	if (typeof e == "string") {
		if (n) return Dp(e, t, n);
		e = Tp.encode(e);
	}
	return Ep(e, t);
}
// node_modules/.pnpm/@libp2p+utils@7.4.5/node_modules/@libp2p/utils/dist/src/filters/hashes.js
var kp = {
	hash: (e) => Number(Op(e, { size: 32 })),
	hashV: (e, t) => Ap(kp.hash(e, t))
};
function Ap(e) {
	let t = e.toString(16);
	return t.length % 2 == 1 && (t = `0${t}`), us(t, "base16");
}
var jp = class {
	fp;
	h;
	seed;
	constructor(e, t, n, r = 2) {
		if (r > 64) throw TypeError("Invalid Fingerprint Size");
		let i = t.hashV(e, n), a = is(r);
		for (let e = 0; e < a.length; e++) a[e] = i[e];
		a.length === 0 && (a[0] = 7), this.fp = a, this.h = t, this.seed = n;
	}
	hash() {
		return this.h.hash(this.fp, this.seed);
	}
	equals(e) {
		return e?.fp instanceof Uint8Array && Sp(this.fp, e.fp);
	}
};
// node_modules/.pnpm/@libp2p+utils@7.4.5/node_modules/@libp2p/utils/dist/src/filters/utils.js
function Mp(e, t) {
	return Math.floor(Math.random() * (t - e)) + e;
}
// node_modules/.pnpm/@libp2p+utils@7.4.5/node_modules/@libp2p/utils/dist/src/filters/bucket.js
var Np = class {
	contents;
	constructor(e) {
		this.contents = Array(e).fill(null);
	}
	has(e) {
		if (!(e instanceof jp)) throw TypeError("Invalid Fingerprint");
		return this.contents.some((t) => e.equals(t));
	}
	add(e) {
		if (!(e instanceof jp)) throw TypeError("Invalid Fingerprint");
		for (let t = 0; t < this.contents.length; t++) if (this.contents[t] == null) return this.contents[t] = e, !0;
		return !0;
	}
	swap(e) {
		if (!(e instanceof jp)) throw TypeError("Invalid Fingerprint");
		let t = Mp(0, this.contents.length - 1), n = this.contents[t];
		return this.contents[t] = e, n;
	}
	remove(e) {
		if (!(e instanceof jp)) throw TypeError("Invalid Fingerprint");
		let t = this.contents.findIndex((t) => e.equals(t));
		return t > -1 && (this.contents[t] = null, !0);
	}
}, Pp = 500, Fp = class {
	bucketSize;
	filterSize;
	fingerprintSize;
	buckets;
	count;
	hash;
	seed;
	constructor(e) {
		this.filterSize = e.filterSize, this.bucketSize = e.bucketSize ?? 4, this.fingerprintSize = e.fingerprintSize ?? 2, this.count = 0, this.buckets = [], this.hash = e.hash ?? kp, this.seed = e.seed ?? Mp(0, 1024);
	}
	add(e) {
		typeof e == "string" && (e = us(e));
		let t = new jp(e, this.hash, this.seed, this.fingerprintSize), n = this.hash.hash(e, this.seed) % this.filterSize, r = (n ^ t.hash()) % this.filterSize;
		if (this.buckets[n] ?? (this.buckets[n] = new Np(this.bucketSize)), this.buckets[r] ?? (this.buckets[r] = new Np(this.bucketSize)), this.buckets[n].add(t) || this.buckets[r].add(t)) return this.count++, !0;
		let i = [n, r], a = i[Mp(0, i.length - 1)];
		this.buckets[a] ?? (this.buckets[a] = new Np(this.bucketSize));
		for (let e = 0; e < Pp; e++) {
			let e = this.buckets[a].swap(t);
			if (e != null && (a = (a ^ e.hash()) % this.filterSize, this.buckets[a] ?? (this.buckets[a] = new Np(this.bucketSize)), this.buckets[a].add(e))) return this.count++, !0;
		}
		return !1;
	}
	has(e) {
		typeof e == "string" && (e = us(e));
		let t = new jp(e, this.hash, this.seed, this.fingerprintSize), n = this.hash.hash(e, this.seed) % this.filterSize, r = this.buckets[n]?.has(t) ?? !1;
		if (r) return r;
		let i = (n ^ t.hash()) % this.filterSize;
		return this.buckets[i]?.has(t) ?? !1;
	}
	remove(e) {
		typeof e == "string" && (e = us(e));
		let t = new jp(e, this.hash, this.seed, this.fingerprintSize), n = this.hash.hash(e, this.seed) % this.filterSize, r = this.buckets[n]?.remove(t) ?? !1;
		if (r) return this.count--, r;
		let i = (n ^ t.hash()) % this.filterSize, a = this.buckets[i]?.remove(t) ?? !1;
		return a && this.count--, a;
	}
	get reliable() {
		return Math.floor(100 * (this.count / this.filterSize)) <= 90;
	}
}, Ip = class {
	filterSize;
	bucketSize;
	fingerprintSize;
	scale;
	filterSeries;
	hash;
	seed;
	constructor(e) {
		this.bucketSize = e.bucketSize ?? 4, this.filterSize = e.filterSize ?? (1 << 18) / this.bucketSize, this.fingerprintSize = e.fingerprintSize ?? 2, this.scale = e.scale ?? 2, this.hash = e.hash ?? kp, this.seed = e.seed ?? Mp(0, 1024), this.filterSeries = [new Fp({
			filterSize: this.filterSize,
			bucketSize: this.bucketSize,
			fingerprintSize: this.fingerprintSize,
			hash: this.hash,
			seed: this.seed
		})];
	}
	add(e) {
		if (typeof e == "string" && (e = us(e)), this.has(e)) return !0;
		let t = this.filterSeries.find((e) => e.reliable);
		return t ?? (t = new Fp({
			filterSize: this.filterSize * this.scale ** +this.filterSeries.length,
			bucketSize: this.bucketSize,
			fingerprintSize: this.fingerprintSize,
			hash: this.hash,
			seed: this.seed
		}), this.filterSeries.push(t)), t.add(e);
	}
	has(e) {
		typeof e == "string" && (e = us(e));
		for (let t = 0; t < this.filterSeries.length; t++) if (this.filterSeries[t].has(e)) return !0;
		return !1;
	}
	remove(e) {
		typeof e == "string" && (e = us(e));
		for (let t = 0; t < this.filterSeries.length; t++) if (this.filterSeries[t].remove(e)) return !0;
		return !1;
	}
	get count() {
		return this.filterSeries.reduce((e, t) => e + t.count, 0);
	}
}, Lp = /* @__PURE__ */ "Object.Uint8Array.RegExp.Date.Error.Map.Set.WeakMap.WeakSet.ArrayBuffer.SharedArrayBuffer.DataView.Promise.URL.HTMLElement.Int8Array.Uint8ClampedArray.Int16Array.Uint16Array.Int32Array.Uint32Array.Float32Array.Float64Array.BigInt64Array.BigUint64Array.Tagged".split(".");
function Rp(e) {
	if (e === null) return "null";
	if (e === void 0) return "undefined";
	if (e === !0 || e === !1) return "boolean";
	let t = typeof e;
	return t === "string" || t === "number" || t === "bigint" || t === "symbol" ? t : t === "function" ? "Function" : Array.isArray(e) ? "Array" : e instanceof Uint8Array ? "Uint8Array" : e.constructor === Object ? "Object" : zp(e) || "Object";
}
function zp(e) {
	let t = Object.prototype.toString.call(e).slice(8, -1);
	if (Lp.includes(t)) return t;
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/token.js
var H = class {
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
H.uint = new H(0, "uint", !0), H.negint = new H(1, "negint", !0), H.bytes = new H(2, "bytes", !0), H.string = new H(3, "string", !0), H.array = new H(4, "array", !1), H.map = new H(5, "map", !1), H.tag = new H(6, "tag", !1), H.float = new H(7, "float", !0), H.false = new H(7, "false", !0), H.true = new H(7, "true", !0), H.null = new H(7, "null", !0), H.undefined = new H(7, "undefined", !0), H.break = new H(7, "break", !0);
var U = class {
	constructor(e, t, n) {
		this.type = e, this.value = t, this.encodedLength = n, this.encodedBytes = void 0, this.byteValue = void 0;
	}
	toString() {
		return `Token[${this.type}].${this.value}`;
	}
}, Bp = globalThis.process && !globalThis.process.browser && globalThis.Buffer && typeof globalThis.Buffer.isBuffer == "function", Vp = new TextEncoder();
function Hp(e) {
	return Bp && globalThis.Buffer.isBuffer(e);
}
function Up(e) {
	return e instanceof Uint8Array ? Hp(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : e : Uint8Array.from(e);
}
var Wp = 24, Gp = 200, Kp = Bp ? (e) => e.length >= Wp ? globalThis.Buffer.from(e) : Qp(e) : (e) => e.length >= Gp ? Vp.encode(e) : Qp(e), qp = (e) => Uint8Array.from(e), Jp = Bp ? (e, t, n) => Hp(e) ? new Uint8Array(e.subarray(t, n)) : e.slice(t, n) : (e, t, n) => e.slice(t, n), Yp = Bp ? (e, t) => (e = e.map((e) => e instanceof Uint8Array ? e : globalThis.Buffer.from(e)), Up(globalThis.Buffer.concat(e, t))) : (e, t) => {
	let n = new Uint8Array(t), r = 0;
	for (let t of e) r + t.length > n.length && (t = t.subarray(0, n.length - r)), n.set(t, r), r += t.length;
	return n;
}, Xp = Bp ? (e) => globalThis.Buffer.allocUnsafe(e) : (e) => new Uint8Array(e);
function Zp(e, t) {
	if (Hp(e) && Hp(t)) return e.compare(t);
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return e[n] < t[n] ? -1 : 1;
	return 0;
}
function Qp(e) {
	let t = [], n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r);
		i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = i >> 6 | 192, t[n++] = i & 63 | 128) : (i & 64512) == 55296 && r + 1 < e.length && (e.charCodeAt(r + 1) & 64512) == 56320 ? (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++r) & 1023), t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128) : (i >= 55296 && i <= 57343 && (i = 65533), t[n++] = i >> 12 | 224, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128);
	}
	return t;
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/bl.js
var $p = 256, em = class {
	constructor(e = $p) {
		this.chunkSize = e, this.cursor = 0, this.maxCursor = -1, this.chunks = [], this._initReuseChunk = null;
	}
	reset() {
		this.cursor = 0, this.maxCursor = -1, this.chunks.length && (this.chunks = []), this._initReuseChunk !== null && (this.chunks.push(this._initReuseChunk), this.maxCursor = this._initReuseChunk.length - 1);
	}
	pushByte(e) {
		let t = this.chunks[this.chunks.length - 1];
		this.cursor > this.maxCursor && (t = Xp(this.chunkSize), this.chunks.push(t), this.maxCursor += t.length, this._initReuseChunk === null && (this._initReuseChunk = t));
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
			e.length < 64 && e.length < this.chunkSize ? (t = Xp(this.chunkSize), this.chunks.push(t), this.maxCursor += t.length, this._initReuseChunk === null && (this._initReuseChunk = t), t.set(e, 0)) : (this.chunks.push(e), this.maxCursor += e.length);
		}
		this.cursor += e.length;
	}
	toBytes(e = !1) {
		let t;
		if (this.chunks.length === 1) {
			let n = this.chunks[0];
			e && this.cursor > n.length / 2 ? (t = this.cursor === n.length ? n : n.subarray(0, this.cursor), this._initReuseChunk = null, this.chunks = []) : t = Jp(n, 0, this.cursor);
		} else t = Yp(this.chunks, this.cursor);
		return e && this.reset(), t;
	}
}, tm = class {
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
}, W = "CBOR decode error:", nm = "CBOR encode error:";
function rm(e, t, n) {
	if (e.length - t < n) throw Error(`${W} not enough data for type`);
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/0uint.js
var G = [
	24,
	256,
	65536,
	4294967296,
	BigInt("18446744073709551616")
];
function im(e, t, n) {
	rm(e, t, 1);
	let r = e[t];
	if (n.strict === !0 && r < G[0]) throw Error(`${W} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function am(e, t, n) {
	rm(e, t, 2);
	let r = e[t] << 8 | e[t + 1];
	if (n.strict === !0 && r < G[1]) throw Error(`${W} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function om(e, t, n) {
	rm(e, t, 4);
	let r = e[t] * 16777216 + (e[t + 1] << 16) + (e[t + 2] << 8) + e[t + 3];
	if (n.strict === !0 && r < G[2]) throw Error(`${W} integer encoded in more bytes than necessary (strict decode)`);
	return r;
}
function sm(e, t, n) {
	rm(e, t, 8);
	let r = e[t] * 16777216 + (e[t + 1] << 16) + (e[t + 2] << 8) + e[t + 3], i = e[t + 4] * 16777216 + (e[t + 5] << 16) + (e[t + 6] << 8) + e[t + 7], a = (BigInt(r) << BigInt(32)) + BigInt(i);
	if (n.strict === !0 && a < G[3]) throw Error(`${W} integer encoded in more bytes than necessary (strict decode)`);
	if (a <= 2 ** 53 - 1) return Number(a);
	if (n.allowBigInt === !0) return a;
	throw Error(`${W} integers outside of the safe integer range are not supported`);
}
function cm(e, t, n, r) {
	return new U(H.uint, im(e, t + 1, r), 2);
}
function lm(e, t, n, r) {
	return new U(H.uint, am(e, t + 1, r), 3);
}
function um(e, t, n, r) {
	return new U(H.uint, om(e, t + 1, r), 5);
}
function dm(e, t, n, r) {
	return new U(H.uint, sm(e, t + 1, r), 9);
}
function fm(e, t) {
	return K(e, 0, t.value);
}
function K(e, t, n) {
	if (n < G[0]) {
		let r = Number(n);
		e.pushByte(t | r);
	} else if (n < G[1]) {
		let r = Number(n);
		e.push([t | 24, r]);
	} else if (n < G[2]) {
		let r = Number(n);
		e.push([
			t | 25,
			r >>> 8,
			r & 255
		]);
	} else if (n < G[3]) {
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
		if (r < G[4]) {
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
		} else throw Error(`${W} encountered BigInt larger than allowable range`);
	}
}
fm.encodedSize = function(e) {
	return K.encodedSize(e.value);
}, K.encodedSize = function(e) {
	return e < G[0] ? 1 : e < G[1] ? 2 : e < G[2] ? 3 : e < G[3] ? 5 : 9;
}, fm.compareTokens = function(e, t) {
	return e.value < t.value ? -1 : +(e.value > t.value);
};
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/1negint.js
function pm(e, t, n, r) {
	return new U(H.negint, -1 - im(e, t + 1, r), 2);
}
function mm(e, t, n, r) {
	return new U(H.negint, -1 - am(e, t + 1, r), 3);
}
function hm(e, t, n, r) {
	return new U(H.negint, -1 - om(e, t + 1, r), 5);
}
var gm = BigInt(-1), _m = BigInt(1);
function vm(e, t, n, r) {
	let i = sm(e, t + 1, r);
	if (typeof i != "bigint") {
		let e = -1 - i;
		if (e >= -(2 ** 53 - 1)) return new U(H.negint, e, 9);
	}
	if (r.allowBigInt !== !0) throw Error(`${W} integers outside of the safe integer range are not supported`);
	return new U(H.negint, gm - BigInt(i), 9);
}
function ym(e, t) {
	let n = t.value, r = typeof n == "bigint" ? n * gm - _m : n * -1 - 1;
	K(e, t.type.majorEncoded, r);
}
ym.encodedSize = function(e) {
	let t = e.value, n = typeof t == "bigint" ? t * gm - _m : t * -1 - 1;
	return n < G[0] ? 1 : n < G[1] ? 2 : n < G[2] ? 3 : n < G[3] ? 5 : 9;
}, ym.compareTokens = function(e, t) {
	return e.value < t.value ? 1 : e.value > t.value ? -1 : 0;
};
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/2bytes.js
function bm(e, t, n, r) {
	rm(e, t, n + r);
	let i = e.slice(t + n, t + n + r);
	return new U(H.bytes, i, n + r);
}
function xm(e, t, n, r) {
	return bm(e, t, 1, n);
}
function Sm(e, t, n, r) {
	return bm(e, t, 2, im(e, t + 1, r));
}
function Cm(e, t, n, r) {
	return bm(e, t, 3, am(e, t + 1, r));
}
function wm(e, t, n, r) {
	return bm(e, t, 5, om(e, t + 1, r));
}
function Tm(e, t, n, r) {
	let i = sm(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${W} 64-bit integer bytes lengths not supported`);
	return bm(e, t, 9, i);
}
function Em(e) {
	return e.encodedBytes === void 0 && (e.encodedBytes = H.equals(e.type, H.string) ? Kp(e.value) : e.value), e.encodedBytes;
}
function Dm(e, t) {
	let n = Em(t);
	K(e, t.type.majorEncoded, n.length), e.push(n);
}
Dm.encodedSize = function(e) {
	let t = Em(e);
	return K.encodedSize(t.length) + t.length;
}, Dm.compareTokens = function(e, t) {
	return Om(Em(e), Em(t));
};
function Om(e, t) {
	return e.length < t.length ? -1 : e.length > t.length ? 1 : Zp(e, t);
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/3string.js
var km = new TextDecoder("utf-8", { ignoreBOM: !0 }), Am = new TextDecoder("utf-8", {
	ignoreBOM: !0,
	fatal: !0
}), jm = 32;
function Mm(e, t, n, r) {
	if (n - t < jm) {
		let i = "";
		for (let a = t; a < n; a++) {
			let o = e[a];
			if (o & 128) return r.strictUtf8 === !0 ? Nm(e, t, n) : km.decode(e.subarray(t, n));
			i += String.fromCharCode(o);
		}
		return i;
	}
	return r.strictUtf8 === !0 ? Nm(e, t, n) : km.decode(e.subarray(t, n));
}
function Nm(e, t, n) {
	try {
		return Am.decode(e.subarray(t, n));
	} catch {
		throw Error(`${W} invalid UTF-8 in text string`);
	}
}
function Pm(e, t, n, r, i) {
	let a = n + r;
	rm(e, t, a);
	let o = new U(H.string, Mm(e, t + n, t + a, i), a);
	return i.retainStringBytes === !0 && (o.byteValue = e.slice(t + n, t + a)), o;
}
function Fm(e, t, n, r) {
	return Pm(e, t, 1, n, r);
}
function Im(e, t, n, r) {
	return Pm(e, t, 2, im(e, t + 1, r), r);
}
function Lm(e, t, n, r) {
	return Pm(e, t, 3, am(e, t + 1, r), r);
}
function Rm(e, t, n, r) {
	return Pm(e, t, 5, om(e, t + 1, r), r);
}
function zm(e, t, n, r) {
	let i = sm(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${W} 64-bit integer string lengths not supported`);
	return Pm(e, t, 9, i, r);
}
var Bm = Dm;
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/4array.js
function Vm(e, t, n, r) {
	return new U(H.array, r, n);
}
function Hm(e, t, n, r) {
	return Vm(e, t, 1, n);
}
function Um(e, t, n, r) {
	return Vm(e, t, 2, im(e, t + 1, r));
}
function Wm(e, t, n, r) {
	return Vm(e, t, 3, am(e, t + 1, r));
}
function Gm(e, t, n, r) {
	return Vm(e, t, 5, om(e, t + 1, r));
}
function Km(e, t, n, r) {
	let i = sm(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${W} 64-bit integer array lengths not supported`);
	return Vm(e, t, 9, i);
}
function qm(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${W} indefinite length items not allowed`);
	return Vm(e, t, 1, Infinity);
}
function Jm(e, t) {
	K(e, H.array.majorEncoded, t.value);
}
Jm.compareTokens = fm.compareTokens, Jm.encodedSize = function(e) {
	return K.encodedSize(e.value);
};
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/5map.js
function Ym(e, t, n, r) {
	return new U(H.map, r, n);
}
function Xm(e, t, n, r) {
	return Ym(e, t, 1, n);
}
function Zm(e, t, n, r) {
	return Ym(e, t, 2, im(e, t + 1, r));
}
function Qm(e, t, n, r) {
	return Ym(e, t, 3, am(e, t + 1, r));
}
function $m(e, t, n, r) {
	return Ym(e, t, 5, om(e, t + 1, r));
}
function eh(e, t, n, r) {
	let i = sm(e, t + 1, r);
	if (typeof i == "bigint") throw Error(`${W} 64-bit integer map lengths not supported`);
	return Ym(e, t, 9, i);
}
function th(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${W} indefinite length items not allowed`);
	return Ym(e, t, 1, Infinity);
}
function nh(e, t) {
	K(e, H.map.majorEncoded, t.value);
}
nh.compareTokens = fm.compareTokens, nh.encodedSize = function(e) {
	return K.encodedSize(e.value);
};
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/6tag.js
function rh(e, t, n, r) {
	return new U(H.tag, n, 1);
}
function ih(e, t, n, r) {
	return new U(H.tag, im(e, t + 1, r), 2);
}
function ah(e, t, n, r) {
	return new U(H.tag, am(e, t + 1, r), 3);
}
function oh(e, t, n, r) {
	return new U(H.tag, om(e, t + 1, r), 5);
}
function sh(e, t, n, r) {
	return new U(H.tag, sm(e, t + 1, r), 9);
}
function ch(e, t) {
	K(e, H.tag.majorEncoded, t.value);
}
ch.compareTokens = fm.compareTokens, ch.encodedSize = function(e) {
	return K.encodedSize(e.value);
};
function lh(e, t, n, r) {
	if (r.allowUndefined === !1) throw Error(`${W} undefined values are not supported`);
	return r.coerceUndefinedToNull === !0 ? new U(H.null, null, 1) : new U(H.undefined, void 0, 1);
}
function uh(e, t, n, r) {
	if (r.allowIndefinite === !1) throw Error(`${W} indefinite length items not allowed`);
	return new U(H.break, void 0, 1);
}
function dh(e, t, n) {
	if (n) {
		if (n.allowNaN === !1 && Number.isNaN(e)) throw Error(`${W} NaN values are not supported`);
		if (n.allowInfinity === !1 && (e === Infinity || e === -Infinity)) throw Error(`${W} Infinity values are not supported`);
	}
	return new U(H.float, e, t);
}
function fh(e, t, n, r) {
	return dh(vh(e, t + 1), 3, r);
}
function ph(e, t, n, r) {
	return dh(bh(e, t + 1), 5, r);
}
function mh(e, t, n, r) {
	return dh(Sh(e, t + 1), 9, r);
}
function hh(e, t, n) {
	let r = t.value;
	if (r === !1) e.pushByte(H.float.majorEncoded | 20);
	else if (r === !0) e.pushByte(H.float.majorEncoded | 21);
	else if (r === null) e.pushByte(H.float.majorEncoded | 22);
	else if (r === void 0) e.pushByte(H.float.majorEncoded | 23);
	else {
		let t, i = !1;
		n && n.float64 === !0 || (_h(r), t = vh(J, 1), r === t || Number.isNaN(r) ? (J[0] = 249, e.push(J.slice(0, 3)), i = !0) : (yh(r), t = bh(J, 1), r === t && (J[0] = 250, e.push(J.slice(0, 5)), i = !0))), i || (xh(r), t = Sh(J, 1), J[0] = 251, e.push(J.slice(0, 9)));
	}
}
hh.encodedSize = function(e, t) {
	let n = e.value;
	if (n === !1 || n === !0 || n == null) return 1;
	if (!t || t.float64 !== !0) {
		_h(n);
		let e = vh(J, 1);
		if (n === e || Number.isNaN(n)) return 3;
		if (yh(n), e = bh(J, 1), n === e) return 5;
	}
	return 9;
};
var gh = /* @__PURE__ */ new ArrayBuffer(9), q = new DataView(gh, 1), J = new Uint8Array(gh, 0);
function _h(e) {
	if (e === Infinity) q.setUint16(0, 31744, !1);
	else if (e === -Infinity) q.setUint16(0, 64512, !1);
	else if (Number.isNaN(e)) q.setUint16(0, 32256, !1);
	else {
		q.setFloat32(0, e);
		let t = q.getUint32(0), n = (t & 2139095040) >> 23, r = t & 8388607;
		if (n === 255) q.setUint16(0, 31744, !1);
		else if (n === 0) q.setUint16(0, (t & 2147483648) >> 16 | r >> 13, !1);
		else {
			let e = n - 127;
			e < -24 ? q.setUint16(0, 0) : e < -14 ? q.setUint16(0, (t & 2147483648) >> 16 | 1 << 24 + e, !1) : q.setUint16(0, (t & 2147483648) >> 16 | e + 15 << 10 | r >> 13, !1);
		}
	}
}
function vh(e, t) {
	if (e.length - t < 2) throw Error(`${W} not enough data for float16`);
	let n = (e[t] << 8) + e[t + 1];
	if (n === 31744) return Infinity;
	if (n === 64512) return -Infinity;
	if (n === 32256) return NaN;
	let r = n >> 10 & 31, i = n & 1023, a;
	return a = r === 0 ? i * 2 ** -24 : r === 31 ? i === 0 ? Infinity : NaN : (i + 1024) * 2 ** (r - 25), n & 32768 ? -a : a;
}
function yh(e) {
	q.setFloat32(0, e, !1);
}
function bh(e, t) {
	if (e.length - t < 4) throw Error(`${W} not enough data for float32`);
	let n = (e.byteOffset || 0) + t;
	return new DataView(e.buffer, n, 4).getFloat32(0, !1);
}
function xh(e) {
	q.setFloat64(0, e, !1);
}
function Sh(e, t) {
	if (e.length - t < 8) throw Error(`${W} not enough data for float64`);
	let n = (e.byteOffset || 0) + t;
	return new DataView(e.buffer, n, 8).getFloat64(0, !1);
}
function Ch(e, t) {
	let n = e.value;
	if (n === !1) return Uint8Array.of(H.float.majorEncoded | 20);
	if (n === !0) return Uint8Array.of(H.float.majorEncoded | 21);
	if (n === null) return Uint8Array.of(H.float.majorEncoded | 22);
	if (n === void 0) return Uint8Array.of(H.float.majorEncoded | 23);
	if (!t) {
		if (_h(n), n === vh(J, 1) || Number.isNaN(n)) return J[0] = 249, J.slice(0, 3);
		if (yh(n), n === bh(J, 1)) return J[0] = 250, J.slice(0, 5);
	}
	return xh(n), J[0] = 251, J.slice(0, 9);
}
function wh(e, t) {
	let n = e, r = t?.float64 === !0, i = r ? n._keyBytesFloat64 : n._keyBytes;
	if (i !== void 0) return i;
	let a = Ch(e, r);
	return r ? n._keyBytesFloat64 = a : n._keyBytes = a, a;
}
hh.compareTokens = function(e, t, n) {
	let r = wh(e, n), i = wh(t, n);
	return r.length === i.length ? Zp(r, i) : r.length < i.length ? -1 : 1;
};
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/jump.js
function Y(e, t, n) {
	throw Error(`${W} encountered invalid minor (${n}) for major ${e[t] >>> 5}`);
}
function Th(e) {
	return () => {
		throw Error(`${W} ${e}`);
	};
}
var X = [];
for (let e = 0; e <= 23; e++) X[e] = Y;
X[24] = cm, X[25] = lm, X[26] = um, X[27] = dm, X[28] = Y, X[29] = Y, X[30] = Y, X[31] = Y;
for (let e = 32; e <= 55; e++) X[e] = Y;
X[56] = pm, X[57] = mm, X[58] = hm, X[59] = vm, X[60] = Y, X[61] = Y, X[62] = Y, X[63] = Y;
for (let e = 64; e <= 87; e++) X[e] = xm;
X[88] = Sm, X[89] = Cm, X[90] = wm, X[91] = Tm, X[92] = Y, X[93] = Y, X[94] = Y, X[95] = Th("indefinite length bytes/strings are not supported");
for (let e = 96; e <= 119; e++) X[e] = Fm;
X[120] = Im, X[121] = Lm, X[122] = Rm, X[123] = zm, X[124] = Y, X[125] = Y, X[126] = Y, X[127] = Th("indefinite length bytes/strings are not supported");
for (let e = 128; e <= 151; e++) X[e] = Hm;
X[152] = Um, X[153] = Wm, X[154] = Gm, X[155] = Km, X[156] = Y, X[157] = Y, X[158] = Y, X[159] = qm;
for (let e = 160; e <= 183; e++) X[e] = Xm;
X[184] = Zm, X[185] = Qm, X[186] = $m, X[187] = eh, X[188] = Y, X[189] = Y, X[190] = Y, X[191] = th;
for (let e = 192; e <= 215; e++) X[e] = rh;
X[216] = ih, X[217] = ah, X[218] = oh, X[219] = sh, X[220] = Y, X[221] = Y, X[222] = Y, X[223] = Y;
for (let e = 224; e <= 243; e++) X[e] = Th("simple values are not supported");
X[244] = Y, X[245] = Y, X[246] = Y, X[247] = lh, X[248] = Th("simple values are not supported"), X[249] = fh, X[250] = ph, X[251] = mh, X[252] = Y, X[253] = Y, X[254] = Y, X[255] = uh;
var Eh = [];
for (let e = 0; e < 24; e++) Eh[e] = new U(H.uint, e, 1);
for (let e = -1; e >= -24; e--) Eh[31 - e] = new U(H.negint, e, 1);
Eh[64] = new U(H.bytes, /* @__PURE__ */ new Uint8Array(), 1), Eh[96] = new U(H.string, "", 1), Eh[128] = new U(H.array, 0, 1), Eh[160] = new U(H.map, 0, 1), Eh[244] = new U(H.false, !1, 1), Eh[245] = new U(H.true, !0, 1), Eh[246] = new U(H.null, null, 1);
function Dh(e) {
	switch (e.type) {
		case H.false: return qp([244]);
		case H.true: return qp([245]);
		case H.null: return qp([246]);
		case H.bytes: return e.value.length ? void 0 : qp([64]);
		case H.string: return e.value === "" ? qp([96]) : void 0;
		case H.array: return e.value === 0 ? qp([128]) : void 0;
		case H.map: return e.value === 0 ? qp([160]) : void 0;
		case H.uint: return e.value < 24 ? qp([Number(e.value)]) : void 0;
		case H.negint: if (e.value >= -24) return qp([31 - Number(e.value)]);
	}
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/encode.js
var Oh = {
	float64: !1,
	mapSorter: zh,
	quickEncodeToken: Dh
}, kh = Object.freeze({
	mapSorter: Bh,
	quickEncodeToken: Dh
});
function Ah() {
	let e = [];
	return e[H.uint.major] = fm, e[H.negint.major] = ym, e[H.bytes.major] = Dm, e[H.string.major] = Bm, e[H.array.major] = Jm, e[H.map.major] = nh, e[H.tag.major] = ch, e[H.float.major] = hh, e;
}
var jh = Ah(), Mh = new em(), Nh = !1, Ph = class e {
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
		if (t && t.includes(n)) throw Error(`${nm} object contains circular references`);
		return new e(n, t);
	}
}, Fh = {
	null: new U(H.null, null),
	undefined: new U(H.undefined, void 0),
	true: new U(H.true, !0),
	false: new U(H.false, !1),
	emptyArray: new U(H.array, 0),
	emptyMap: new U(H.map, 0)
}, Ih = {
	number(e, t, n, r) {
		return !Number.isInteger(e) || !Number.isSafeInteger(e) ? new U(H.float, e) : e >= 0 ? new U(H.uint, e) : new U(H.negint, e);
	},
	bigint(e, t, n, r) {
		return e >= BigInt(0) ? new U(H.uint, e) : new U(H.negint, e);
	},
	Uint8Array(e, t, n, r) {
		return new U(H.bytes, e);
	},
	string(e, t, n, r) {
		return new U(H.string, e);
	},
	boolean(e, t, n, r) {
		return e ? Fh.true : Fh.false;
	},
	null(e, t, n, r) {
		return Fh.null;
	},
	undefined(e, t, n, r) {
		return Fh.undefined;
	},
	ArrayBuffer(e, t, n, r) {
		return new U(H.bytes, new Uint8Array(e));
	},
	DataView(e, t, n, r) {
		return new U(H.bytes, new Uint8Array(e.buffer, e.byteOffset, e.byteLength));
	},
	Array(e, t, n, r) {
		if (!e.length) return n.addBreakTokens === !0 ? [Fh.emptyArray, new U(H.break)] : Fh.emptyArray;
		r = Ph.createCheck(r, e);
		let i = [], a = 0;
		for (let t of e) i[a++] = Lh(t, n, r);
		return n.addBreakTokens ? [
			new U(H.array, e.length),
			i,
			new U(H.break)
		] : [new U(H.array, e.length), i];
	},
	Object(e, t, n, r) {
		let i = t !== "Object", a = i ? e.keys() : Object.keys(e), o = i ? e.size : a.length, s;
		if (o) {
			s = Array(o), r = Ph.createCheck(r, e);
			let t = !i && n.ignoreUndefinedProperties, c = 0;
			for (let o of a) {
				let a = i ? e.get(o) : e[o];
				t && a === void 0 || (s[c++] = [Lh(o, n, r), Lh(a, n, r)]);
			}
			c < o && (s.length = c);
		}
		return s?.length ? (Rh(s, n), n.addBreakTokens ? [
			new U(H.map, s.length),
			s,
			new U(H.break)
		] : [new U(H.map, s.length), s]) : n.addBreakTokens === !0 ? [Fh.emptyMap, new U(H.break)] : Fh.emptyMap;
	},
	Tagged(e, t, n, r) {
		return [new U(H.tag, e.tag), Lh(e.value, n, r)];
	}
};
Ih.Map = Ih.Object, Ih.Buffer = Ih.Uint8Array;
for (let e of "Uint8Clamped Uint16 Uint32 Int8 Int16 Int32 BigUint64 BigInt64 Float32 Float64".split(" ")) Ih[`${e}Array`] = Ih.DataView;
function Lh(e, t = {}, n) {
	let r = Rp(e), i = t && t.typeEncoders && t.typeEncoders[r] || Ih[r];
	if (typeof i == "function") {
		let a = i(e, r, t, n);
		if (a != null) return a;
	}
	let a = Ih[r];
	if (!a) throw Error(`${nm} unsupported type: ${r}`);
	return a(e, r, t, n);
}
function Rh(e, t) {
	let n = t.mapSorter;
	n && e.sort((e, r) => n(e, r, t));
}
function zh(e, t, n) {
	let r = Array.isArray(e[0]) ? e[0][0] : e[0], i = Array.isArray(t[0]) ? t[0][0] : t[0];
	if (r.type.major !== i.type.major) return r.type.compare(i.type);
	let a = jh[r.type.major].compareTokens(r, i, n);
	return a === 0 && console.warn("WARNING: complex key types used, CBOR key sorting guarantees are gone"), a;
}
function Bh(e, t) {
	if (e[0] instanceof U && t[0] instanceof U) {
		let n = e[0], r = t[0];
		return n._keyBytes ||= Vh(n.value), r._keyBytes ||= Vh(r.value), Zp(n._keyBytes, r._keyBytes);
	}
	throw Error("rfc8949MapSorter: complex key types are not supported yet");
}
function Vh(e) {
	return ag(e, jh, kh);
}
function Hh(e, t, n, r) {
	if (Array.isArray(t)) for (let i of t) Hh(e, i, n, r);
	else n[t.type.major](e, t, r);
}
var Uh = H.uint.majorEncoded, Wh = H.negint.majorEncoded, Gh = H.bytes.majorEncoded, Kh = H.string.majorEncoded, qh = H.array.majorEncoded, Jh = H.map.majorEncoded, Yh = H.float.majorEncoded | 20, Xh = H.float.majorEncoded | 21, Zh = H.float.majorEncoded | 22, Qh = H.float.majorEncoded | 23, $h = BigInt(-1), eg = BigInt(1);
function tg(e, t, n) {
	n < 24 ? e.pushByte(t | Number(n)) : K(e, t, n);
}
function ng(e) {
	return e.addBreakTokens !== !0;
}
function rg(e, t, n, r, i) {
	let a = n === "Map", o = a ? t.keys() : Object.keys(t), s = a ? t.size : o.length;
	if (!s) {
		e.pushByte(Jh);
		return;
	}
	i = Ph.createCheck(i, t);
	let c = !a && r.ignoreUndefinedProperties, l = Array(s), u = 0;
	for (let e of o) {
		let n = a ? t.get(e) : t[e];
		c && n === void 0 || (l[u++] = [Lh(e, r, i), n]);
	}
	if (u === 0) e.pushByte(Jh);
	else {
		u < s && (l.length = u), l.sort((e, t) => zh(e, t, r)), tg(e, Jh, u);
		for (let [t, n] of l) Hh(e, t, jh, r), ig(e, n, r, i);
	}
}
function ig(e, t, n, r) {
	let i = Rp(t), a = n.typeEncoders && n.typeEncoders[i];
	if (a) {
		let o = a(t, i, n, r);
		if (o != null) {
			Hh(e, o, jh, n);
			return;
		}
	}
	switch (i) {
		case "null":
			e.pushByte(Zh);
			return;
		case "undefined":
			e.pushByte(Qh);
			return;
		case "boolean":
			e.pushByte(t ? Xh : Yh);
			return;
		case "number":
			!Number.isInteger(t) || !Number.isSafeInteger(t) ? hh(e, new U(H.float, t), n) : t >= 0 ? tg(e, Uh, t) : tg(e, Wh, t * -1 - 1);
			return;
		case "bigint":
			t >= BigInt(0) ? tg(e, Uh, t) : tg(e, Wh, t * $h - eg);
			return;
		case "string": {
			let n = Kp(t);
			tg(e, Kh, n.length), e.push(n);
			return;
		}
		case "Uint8Array":
			tg(e, Gh, t.length), e.push(t);
			return;
		case "Array":
			if (!t.length) {
				e.pushByte(qh);
				return;
			}
			r = Ph.createCheck(r, t), tg(e, qh, t.length);
			for (let i of t) ig(e, i, n, r);
			return;
		case "Object":
		case "Map":
			n.mapSorter === zh ? rg(e, t, i, n, r) : Hh(e, Ih.Object(t, i, n, r), jh, n);
			return;
		default: {
			let a = Ih[i];
			if (!a) throw Error(`${nm} unsupported type: ${i}`);
			Hh(e, a(t, i, n, r), jh, n);
		}
	}
}
function ag(e, t, n, r) {
	let i = r instanceof Uint8Array, a = i ? new tm(r) : Nh ? new em() : Mh, o = Lh(e, n);
	if (!Array.isArray(o) && n.quickEncodeToken) {
		let e = n.quickEncodeToken(o);
		if (e) return i ? (a.push(e), a.toBytes()) : e;
		let r = t[o.type.major];
		if (r.encodedSize) {
			let e = r.encodedSize(o, n);
			if (i || (a = new em(e)), r(a, o, n), a.chunks.length !== 1) throw Error(`Unexpected error: pre-calculated length for ${o} was wrong`);
			return i ? a.toBytes() : Up(a.chunks[0]);
		}
	}
	return a.reset(), Hh(a, o, t, n), a.toBytes(!0);
}
function og(e, t) {
	if (t = Object.assign({}, Oh, t), ng(t)) {
		if (Nh) {
			let n = new em();
			return ig(n, e, t, void 0), n.toBytes();
		}
		Nh = !0;
		try {
			return Mh.reset(), ig(Mh, e, t, void 0), Mh.toBytes(!0);
		} finally {
			Nh = !1;
		}
	}
	return ag(e, jh, t);
}
// node_modules/.pnpm/cborg@6.2.1/node_modules/cborg/lib/decode.js
var sg = {
	strict: !1,
	allowIndefinite: !0,
	allowUndefined: !0,
	allowBigInt: !0
}, cg = class {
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
		let e = this.data[this._pos], t = Eh[e];
		if (t === void 0) {
			let n = X[e];
			if (!n) throw Error(e === void 0 ? `${W} not enough data` : `${W} no decoder for major type ${e >>> 5} (byte 0x${e.toString(16).padStart(2, "0")})`);
			let r = e & 31;
			t = n(this.data, this._pos, r, this.options);
		}
		return this._pos += t.encodedLength, t;
	}
}, lg = Symbol.for("DONE"), ug = Symbol.for("BREAK");
function dg(e, t, n) {
	let r = [];
	for (let i = 0; i < e.value; i++) {
		let a = hg(t, n);
		if (a === ug) {
			if (e.value === Infinity) break;
			throw Error(`${W} got unexpected break to lengthed array`);
		}
		if (a === lg) throw Error(`${W} found array but not enough entries (got ${i}, expected ${e.value})`);
		r[i] = a;
	}
	return r;
}
function fg(e, t, n) {
	let r = n.useMaps === !0, i = n.rejectDuplicateMapKeys === !0, a = r ? void 0 : {}, o = r ? /* @__PURE__ */ new Map() : void 0;
	for (let s = 0; s < e.value; s++) {
		let c = hg(t, n);
		if (c === ug) {
			if (e.value === Infinity) break;
			throw Error(`${W} got unexpected break to lengthed map`);
		}
		if (c === lg) throw Error(`${W} found map but not enough entries (got ${s} [no key], expected ${e.value})`);
		if (!r && typeof c != "string") throw Error(`${W} non-string keys not supported (got ${typeof c})`);
		if (i && (r && o.has(c) || !r && Object.hasOwn(a, c))) throw Error(`${W} found repeat map key "${c}"`);
		let l = hg(t, n);
		if (l === lg) throw Error(`${W} found map but not enough entries (got ${s} [no value], expected ${e.value})`);
		if (l === ug) throw Error(`${W} got unexpected break to map value`);
		r ? o.set(c, l) : c === "__proto__" ? Object.defineProperty(a, c, {
			value: l,
			configurable: !0,
			enumerable: !0,
			writable: !0
		}) : a[c] = l;
	}
	return r ? o : a;
}
function* pg(e, t, n) {
	for (let r = 0; r < e.value; r++) {
		let i = hg(t, n);
		if (i === ug) {
			if (e.value === Infinity) break;
			throw Error(`${W} got unexpected break to lengthed map`);
		}
		if (i === lg) throw Error(`${W} found map but not enough entries (got ${r} [no key], expected ${e.value})`);
		let a = hg(t, n);
		if (a === lg) throw Error(`${W} found map but not enough entries (got ${r} [no value], expected ${e.value})`);
		if (a === ug) throw Error(`${W} got unexpected break to map value`);
		yield [i, a];
	}
}
function mg(e, t) {
	let n = function() {
		if (n._called) throw Error(`${W} tag decode() may only be called once`);
		n._called = !0;
		let r = hg(e, t);
		if (r === lg) throw Error(`${W} tag content missing`);
		if (r === ug) throw Error(`${W} got unexpected break in tag content`);
		return r;
	};
	return n.entries = function() {
		if (n._called) throw Error(`${W} tag decode() may only be called once`);
		if (n._called = !0, e.done()) throw Error(`${W} tag content missing`);
		let r = e.next();
		if (!H.equals(r.type, H.map)) throw Error(`${W} entries() requires map content, got ${r.type.name}`);
		let i = [];
		for (let n of pg(r, e, t)) i.push(n);
		return i;
	}, n._called = !1, n;
}
function hg(e, t) {
	if (e.done()) return lg;
	let n = e.next();
	if (H.equals(n.type, H.break)) return ug;
	if (n.type.terminal) return n.value;
	if (H.equals(n.type, H.array)) return dg(n, e, t);
	if (H.equals(n.type, H.map)) return fg(n, e, t);
	if (H.equals(n.type, H.tag)) {
		if (t.tags && typeof t.tags[n.value] == "function") {
			let r = mg(e, t), i = t.tags[n.value](r);
			if (!r._called) throw Error(`${W} tag decoder must call decode() or entries()`);
			return i;
		}
		throw Error(`${W} tag not supported (${n.value})`);
	}
	throw Error("unsupported");
}
function gg(e, t) {
	if (!(e instanceof Uint8Array)) throw Error(`${W} data to decode must be a Uint8Array`);
	t = Object.assign({}, sg, t);
	let n = Up(e), r = t.tokenizer || new cg(n, t), i = hg(r, t);
	if (i === lg) throw Error(`${W} did not find any content to decode`);
	if (i === ug) throw Error(`${W} got unexpected break`);
	return [i, e.subarray(r.pos())];
}
function _g(e, t) {
	let [n, r] = gg(e, t);
	if (r.length > 0) throw Error(`${W} too many terminals, data makes no sense`);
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
var vg = 1877, yg = 1604, bg = Df("helia:unixfs:stat");
async function xg(e, t, n = {}) {
	let r = await ap(e, n.path, t, n);
	bg("stat %c", r.cid);
	let i = await B(r.cid, t, n);
	if (i.type === "raw") return n.extended === !0 ? Tg(i) : wg(i);
	if (i.type === "file" || i.type === "directory") return n.extended === !0 ? Cg(i, t, n.filter ?? new Ip({ filterSize: 1024 }), n) : Sg(i);
	throw new Us();
}
function Sg(e) {
	return {
		type: e.type,
		cid: e.cid,
		unixfs: e.unixfs,
		mode: e.unixfs.mode ?? (e.unixfs.isDirectory() ? vg : yg),
		mtime: e.unixfs.mtime,
		size: e.unixfs.fileSize()
	};
}
async function Cg(e, t, n, r) {
	let i = await Eg(e.cid, t, !1, n, r);
	return {
		type: e.type,
		cid: e.cid,
		unixfs: e.unixfs,
		size: e.unixfs.isDirectory() ? i.dirSize : e.unixfs.fileSize(),
		mode: e.unixfs.mode ?? (e.unixfs.isDirectory() ? vg : yg),
		mtime: e.unixfs.mtime,
		localSize: i.localSize,
		dagSize: i.dagSize,
		deduplicatedDagSize: i.deduplicatedDagSize,
		blocks: i.blocks,
		uniqueBlocks: i.uniqueBlocks
	};
}
function wg(e) {
	return {
		type: e.type,
		cid: e.cid,
		unixfs: void 0,
		mode: yg,
		mtime: void 0,
		size: BigInt(e.node.byteLength)
	};
}
function Tg(e) {
	return {
		type: e.type,
		cid: e.cid,
		unixfs: void 0,
		mode: yg,
		mtime: void 0,
		size: BigInt(e.node.byteLength),
		localSize: BigInt(e.node.byteLength),
		dagSize: BigInt(e.node.byteLength),
		deduplicatedDagSize: BigInt(e.node.byteLength),
		blocks: 1n,
		uniqueBlocks: 1n
	};
}
async function Eg(e, t, n, r, i) {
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
		let s = await z(t.get(e, i));
		if (a.blocks++, a.dagSize += BigInt(s.byteLength), o || (a.uniqueBlocks++, a.deduplicatedDagSize += BigInt(s.byteLength)), e.code === 85) a.localSize += BigInt(s.byteLength), n && (a.dirSize += BigInt(s.byteLength));
		else if (e.code === 112) {
			let o = x(s), c;
			if (o.Data != null && (c = E.unmarshal(o.Data)), o.Links.length > 0) {
				for (let e of o.Links) {
					let n = await Eg(e.Hash, t, Dg(e, c), r, i);
					a.localSize += n.localSize, a.dagSize += n.dagSize, a.deduplicatedDagSize += n.deduplicatedDagSize, a.blocks += n.blocks, a.uniqueBlocks += n.uniqueBlocks, a.dirSize += n.dirSize;
				}
				n && c != null && (a.dirSize += c.fileSize());
			} else {
				if (c == null) throw new Ws(`PBNode ${e.toString()} had no data`);
				c.data != null && (a.localSize += BigInt(c.data.byteLength ?? 0)), n && (a.dirSize += c.fileSize());
			}
		} else throw new Gs(`${e.toString()} was neither DAG_PB nor RAW`);
	} catch (e) {
		if (e.name !== "NotFoundError" && e.name !== "BlockNotFoundWhileOfflineError" || i.offline !== !0) throw e;
	}
	return a;
}
function Dg(e, t) {
	if (t == null) return !1;
	let n = e.Name;
	return n == null ? !1 : t.type === "directory" || t.type === "hamt-sharded-directory" && n.length > 2;
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/commands/touch.js
var Og = Df("helia:unixfs:touch");
async function kg(e, t, n = {}) {
	let r = await ap(e, n.path, t, n), i = n.mtime ?? {
		secs: BigInt(Math.round(Date.now() / 1e3)),
		nsecs: 0
	};
	if (Og("touch %c %o", r.cid, i), n.recursive) {
		let a = await jd(async function* () {
			for await (let e of Qd(r.cid, t)) {
				let r, a, o = await B(e.cid, t, n);
				if (o.type === "raw") r = new E({ data: o.node }), a = [];
				else if (o.type === "file" || o.type === "directory") r = o.unixfs, a = o.node.Links;
				else throw new Us();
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
		}, (r) => Rs(r, t, {
			...n,
			dagBuilder: async function* (t, r) {
				for await (let i of t) yield async function() {
					let t = i.content, a = b(t), o = await Rf(a, r, {
						...n,
						cidVersion: e.version
					});
					if (t.Data == null) throw new Ws(`${o} had no data`);
					let s = E.unmarshal(t.Data);
					return {
						cid: o,
						size: BigInt(a.length),
						path: i.path,
						unixfs: s
					};
				};
			}
		}), async (e) => Vs(e));
		if (a == null) throw new Gs(`Could not chmod ${r.cid.toString()}`);
		return op(a.cid, r, t, n);
	}
	let a = await z(t.get(r.cid, n)), o, s = [];
	if (r.cid.code === 85) o = new E({ data: a });
	else {
		let e = x(a);
		if (s = e.Links, e.Data == null) throw new Ws(`${r.cid.toString()} had no data`);
		o = E.unmarshal(e.Data);
	}
	o.mtime = i;
	let c = b({
		Data: o.marshal(),
		Links: s
	}), l = await Oi.digest(c), u = T.create(r.cid.version, 112, l);
	return await t.put(u, c), op(u, r, t, n);
}
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/unixfs.js
var Ag = class {
	components;
	constructor(e) {
		this.components = e;
	}
	async *addAll(e, t = {}) {
		yield* $s(e, this.components.blockstore, t);
	}
	async addBytes(e, t = {}) {
		return ec(e, this.components.blockstore, t);
	}
	async addByteStream(e, t = {}) {
		return tc(e, this.components.blockstore, t);
	}
	async addFile(e, t = {}) {
		return nc(e, this.components.blockstore, t);
	}
	async addDirectory(e = {}, t = {}) {
		return rc(e, this.components.blockstore, t);
	}
	async *cat(e, t = {}) {
		yield* sp(e, this.components.blockstore, t);
	}
	async chmod(e, t, n = {}) {
		return lp(e, t, this.components.blockstore, n);
	}
	async cp(e, t, n, r = {}) {
		return dp(e, t, n, this.components.blockstore, r);
	}
	async *ls(e, t = {}) {
		yield* fp(e, this.components.blockstore, t);
	}
	async mkdir(e, t, n = {}) {
		return mp(e, t, this.components.blockstore, n);
	}
	async rm(e, t, n = {}) {
		return xp(e, t, this.components.blockstore, n);
	}
	async stat(e, t = {}) {
		return xg(e, this.components.blockstore, t);
	}
	async touch(e, t = {}) {
		return kg(e, this.components.blockstore, t);
	}
};
// node_modules/.pnpm/@helia+unixfs@7.2.1/node_modules/@helia/unixfs/dist/src/index.js
function jg(e) {
	return new Ag(e);
}
// node_modules/.pnpm/@ipld+dag-cbor@10.0.2/node_modules/@ipld/dag-cbor/src/index.js
var Mg = 42;
function Ng(e) {
	return e instanceof ArrayBuffer ? new Uint8Array(e, 0, e.byteLength) : e;
}
function Pg(e) {
	if (e.asCID !== e && e["/"] !== e.bytes) return null;
	let t = y.asCID(e);
	/* c8 ignore next 4 */
	if (!t) return null;
	let n = new Uint8Array(t.bytes.byteLength + 1);
	return n.set(t.bytes, 1), [new U(H.tag, Mg), new U(H.bytes, n)];
}
function Fg() {
	throw Error("`undefined` is not supported by the IPLD Data Model and cannot be encoded");
}
function Ig(e) {
	if (Number.isNaN(e)) throw Error("`NaN` is not supported by the IPLD Data Model and cannot be encoded");
	if (e === Infinity || e === -Infinity) throw Error("`Infinity` and `-Infinity` is not supported by the IPLD Data Model and cannot be encoded");
	return null;
}
function Lg(e) {
	for (let t of e.keys()) if (typeof t != "string" || t.length === 0) throw Error("Non-string Map keys are not supported by the IPLD Data Model and cannot be encoded");
	return null;
}
var Rg = {
	float64: !0,
	typeEncoders: {
		Map: Lg,
		Object: Pg,
		undefined: Fg,
		number: Ig
	}
};
({ ...Rg }), { ...Rg.typeEncoders };
function zg(e) {
	let t = e();
	if (t[0] !== 0) throw Error("Invalid CID for CBOR tag 42; expected leading 0x00");
	return y.decode(t.subarray(1));
}
var Bg = {
	allowIndefinite: !1,
	coerceUndefinedToNull: !0,
	allowNaN: !1,
	allowInfinity: !1,
	allowBigInt: !0,
	strict: !0,
	useMaps: !1,
	rejectDuplicateMapKeys: !0,
	tags: { [Mg]: zg }
};
({ ...Bg }), { ...Bg.tags };
var Vg = (e) => og(e, Rg), Hg = (e) => _g(Ng(e), Bg), Ug = /* @__PURE__ */ s(((e, t) => {
	t.exports = a;
	var n = 128, r = -128, i = 2 ** 31;
	function a(e, t, o) {
		if (2 ** 53 - 1 && e > 2 ** 53 - 1) throw a.bytes = 0, RangeError("Could not encode varint");
		t ||= [], o ||= 0;
		for (var s = o; e >= i;) t[o++] = e & 255 | n, e /= 128;
		for (; e & r;) t[o++] = e & 255 | n, e >>>= 7;
		return t[o] = e | 0, a.bytes = o - s + 1, t;
	}
})), Wg = /* @__PURE__ */ s(((e, t) => {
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
})), Gg = /* @__PURE__ */ s(((e, t) => {
	var n = 2 ** 14, r = 2 ** 21, i = 2 ** 28, a = 2 ** 35, o = 2 ** 42, s = 2 ** 49, c = 2 ** 56, l = 2 ** 63;
	t.exports = function(e) {
		return e < 128 ? 1 : e < n ? 2 : e < r ? 3 : e < i ? 4 : e < a ? 5 : e < o ? 6 : e < s ? 7 : e < c ? 8 : e < l ? 9 : 10;
	};
})), Kg = /* @__PURE__ */ u((/* @__PURE__ */ s(((e, t) => {
	t.exports = {
		encode: Ug(),
		decode: Wg(),
		encodingLength: Gg()
	};
})))(), 1), qg = {
	SHA2_256: 18,
	LENGTH: 32,
	DAG_PB: 112
};
function Jg(e, t) {
	if (!e.length) throw Error("Unexpected end of data");
	let n = Kg.default.decode(e);
	return t.seek(Kg.default.decode.bytes), n;
}
function Yg(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = 0;
	return {
		version: 2,
		characteristics: [t.getBigUint64(n, !0), t.getBigUint64(n += 8, !0)],
		dataOffset: Number(t.getBigUint64(n += 8, !0)),
		dataSize: Number(t.getBigUint64(n += 8, !0)),
		indexOffset: Number(t.getBigUint64(n += 8, !0))
	};
}
function Xg(e) {
	Kg.default.decode(e);
	let t = Kg.default.decode.bytes, n = Kg.default.decode(e.subarray(Kg.default.decode.bytes));
	return t + Kg.default.decode.bytes + n;
}
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/header-validator.js
var Zg = {
	Null: (e) => e === null ? e : void 0,
	Int: (e) => Number.isInteger(e) ? e : void 0,
	Float: (e) => typeof e == "number" && Number.isFinite(e) ? e : void 0,
	String: (e) => typeof e == "string" ? e : void 0,
	Bool: (e) => typeof e == "boolean" ? e : void 0,
	Bytes: (e) => e instanceof Uint8Array ? e : void 0,
	Link: (e) => typeof e == "object" && e && e.asCID === e ? e : void 0,
	List: (e) => Array.isArray(e) ? e : void 0,
	Map: (e) => typeof e == "object" && e && e.asCID !== e && !Array.isArray(e) && !(e instanceof Uint8Array) ? e : void 0
}, Qg = {
	"CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)": Zg.Link,
	"CarV1HeaderOrV2Pragma > roots (anon)": (e) => {
		if (Zg.List(e) !== void 0) {
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (n = Qg["CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)"](n), n === void 0) return;
				if (n !== e[t]) {
					let n = e.slice(0, t);
					for (let r = t; r < e.length; r++) {
						let t = e[r];
						if (t = Qg["CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)"](t), t === void 0) return;
						n.push(t);
					}
					return n;
				}
			}
			return e;
		}
	},
	Int: Zg.Int,
	CarV1HeaderOrV2Pragma: (e) => {
		if (Zg.Map(e) === void 0) return;
		let t = Object.entries(e), n = e, r = 1;
		for (let i = 0; i < t.length; i++) {
			let [a, o] = t[i];
			switch (a) {
				case "roots":
					{
						let r = Qg["CarV1HeaderOrV2Pragma > roots (anon)"](e[a]);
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
						let s = Qg.Int(e[a]);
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
}, $g = {
	"CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)": Zg.Link,
	"CarV1HeaderOrV2Pragma > roots (anon)": (e) => {
		if (Zg.List(e) !== void 0) {
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (n = $g["CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)"](n), n === void 0) return;
				if (n !== e[t]) {
					let n = e.slice(0, t);
					for (let r = t; r < e.length; r++) {
						let t = e[r];
						if (t = $g["CarV1HeaderOrV2Pragma > roots (anon) > valueType (anon)"](t), t === void 0) return;
						n.push(t);
					}
					return n;
				}
			}
			return e;
		}
	},
	Int: Zg.Int,
	CarV1HeaderOrV2Pragma: (e) => {
		if (Zg.Map(e) === void 0) return;
		let t = Object.entries(e), n = e, r = 1;
		for (let i = 0; i < t.length; i++) {
			let [a, o] = t[i];
			switch (a) {
				case "roots":
					{
						let r = $g["CarV1HeaderOrV2Pragma > roots (anon)"](o);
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
						let a = $g.Int(o);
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
}, e_ = {
	toTyped: Qg.CarV1HeaderOrV2Pragma,
	toRepresentation: $g.CarV1HeaderOrV2Pragma
};
Ah(), new U(H.map, 2), new U(H.string, "version"), new U(H.uint, 1), new U(H.string, "roots"), new U(H.tag, 42);
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/decoder.js
async function t_(e, t) {
	let n = Jg(await e.upTo(8), e);
	if (n === 0) throw Error("Invalid CAR header (zero length)");
	let r = Hg(await e.exactly(n, !0));
	if (e_.toTyped(r) === void 0) throw Error("Invalid CAR header format");
	if (r.version !== 1 && r.version !== 2 || t !== void 0 && r.version !== t) throw Error(`Invalid CAR version: ${r.version}${t === void 0 ? "" : ` (expected ${t})`}`);
	if (r.version === 1) {
		if (!Array.isArray(r.roots)) throw Error("Invalid CAR header format");
		return r;
	}
	if (r.roots !== void 0) throw Error("Invalid CAR header format");
	let i = Yg(await e.exactly(40, !0));
	e.seek(i.dataOffset - e.pos);
	let a = await t_(e, 1);
	return Object.assign(a, i);
}
async function n_(e) {
	let t = await e.exactly(2, !1);
	if (t[0] === qg.SHA2_256 && t[1] === qg.LENGTH) {
		let t = ht(await e.exactly(34, !0));
		return y.create(0, qg.DAG_PB, t);
	}
	let n = Jg(await e.upTo(8), e);
	if (n !== 1) throw Error(`Unexpected CID version (${n})`);
	let r = Jg(await e.upTo(8), e), i = ht(await e.exactly(Xg(await e.upTo(8)), !0));
	return y.create(n, r, i);
}
async function r_(e) {
	let t = e.pos, n = Jg(await e.upTo(8), e);
	if (n === 0) throw Error("Invalid CAR section (zero length)");
	n += e.pos - t;
	let r = await n_(e), i = n - Number(e.pos - t);
	return {
		cid: r,
		length: n,
		blockLength: i
	};
}
async function i_(e) {
	let { cid: t, blockLength: n } = await r_(e);
	return {
		bytes: await e.exactly(n, !0),
		cid: t
	};
}
async function a_(e) {
	let t = e.pos, { cid: n, length: r, blockLength: i } = await r_(e), a = {
		cid: n,
		length: r,
		blockLength: i,
		offset: t,
		blockOffset: e.pos
	};
	return e.seek(a.blockLength), a;
}
function o_(e) {
	let t = (async () => {
		let t = await t_(e);
		if (t.version === 2) {
			let n = e.pos - t.dataOffset;
			e = u_(e, t.dataSize - n);
		}
		return t;
	})();
	return {
		header: () => t,
		async *blocks() {
			for (await t; (await e.upTo(8)).length > 0;) yield await i_(e);
		},
		async *blocksIndex() {
			for (await t; (await e.upTo(8)).length > 0;) yield await a_(e);
		}
	};
}
function s_(e) {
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
function c_(e) {
	let t = 0, n = 0, r = 0, i = /* @__PURE__ */ new Uint8Array(), a = async (t) => {
		n = i.length - r;
		let a = [i.subarray(r)];
		for (; n < t;) {
			let t = await e();
			if (t == null) break;
			n < 0 ? 
			/* c8 ignore next 4 */
			t.length > n && a.push(t.subarray(-n)) : a.push(t), n += t.length;
		}
		i = new Uint8Array(a.reduce((e, t) => e + t.length, 0));
		let o = 0;
		for (let e of a) i.set(e, o), o += e.length;
		r = 0;
	};
	return {
		async upTo(e) {
			return i.length - r < e && await a(e), i.subarray(r, r + Math.min(i.length - r, e));
		},
		async exactly(e, n = !1) {
			if (i.length - r < e && await a(e), i.length - r < e) throw Error("Unexpected end of data");
			let o = i.subarray(r, r + e);
			return n && (t += e, r += e), o;
		},
		seek(e) {
			t += e, r += e;
		},
		get pos() {
			return t;
		}
	};
}
function l_(e) {
	let t = e[Symbol.asyncIterator]();
	async function n() {
		let e = await t.next();
		return e.done ? null : e.value;
	}
	return c_(n);
}
function u_(e, t) {
	let n = 0;
	return {
		async upTo(r) {
			let i = await e.upTo(r);
			return i.length + n > t && (i = i.subarray(0, t - n)), i;
		},
		async exactly(r, i = !1) {
			let a = await e.exactly(r, i);
			if (a.length + n > t) throw Error("Unexpected end of data");
			return i && (n += r), a;
		},
		seek(t) {
			n += t, e.seek(t);
		},
		get pos() {
			return e.pos;
		}
	};
}
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/reader-browser.js
var d_ = class {
	constructor(e, t) {
		this._header = e, this._blocks = t, this._keys = t.map((e) => e.cid.toString());
	}
	get version() {
		return this._header.version;
	}
	async getRoots() {
		return this._header.roots;
	}
	async has(e) {
		return this._keys.indexOf(e.toString()) > -1;
	}
	async get(e) {
		let t = this._keys.indexOf(e.toString());
		return t > -1 ? this._blocks[t] : void 0;
	}
	async *blocks() {
		for (let e of this._blocks) yield e;
	}
	async *cids() {
		for (let e of this._blocks) yield e.cid;
	}
	static async fromBytes(e) {
		if (!(e instanceof Uint8Array)) throw TypeError("fromBytes() requires a Uint8Array");
		return f_(s_(e));
	}
	static async fromIterable(e) {
		if (!e || typeof e[Symbol.asyncIterator] != "function") throw TypeError("fromIterable() requires an async iterable");
		return f_(l_(e));
	}
};
async function f_(e) {
	let t = o_(e), n = await t.header(), r = [];
	for await (let e of t.blocks()) r.push(e);
	return new d_(n, r);
}
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/encoder.js
var p_ = 1;
function m_(e) {
	let t = Vg({
		version: p_,
		roots: e
	}), n = Kg.default.encode(t.length), r = new Uint8Array(n.length + t.length);
	return r.set(n, 0), r.set(t, n.length), r;
}
function h_(e) {
	return {
		async setRoots(t) {
			let n = m_(t);
			await e.write(n);
		},
		async writeBlock(t) {
			let { cid: n, bytes: r } = t;
			await e.write(new Uint8Array(Kg.default.encode(n.bytes.length + r.length))), await e.write(n.bytes), r.length && await e.write(r);
		},
		async close() {
			await e.end();
		},
		version() {
			return p_;
		}
	};
}
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/iterator-channel.js
function g_() {}
function __() {
	let e = [], t = null, n = g_, r = !1, i = null, a = g_, o = () => (t ||= new Promise((e) => {
		n = () => {
			t = null, n = g_, e();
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
			a = () => (i = null, a = g_, e(c.next()));
		}), i);
	} };
	return {
		writer: s,
		iterator: c
	};
}
// node_modules/.pnpm/@ipld+car@5.4.7/node_modules/@ipld/car/src/writer-browser.js
var v_ = class e {
	constructor(e, t) {
		this._encoder = t, this._mutex = t.setRoots(e), this._ended = !1;
	}
	async put(e) {
		if (!(e.bytes instanceof Uint8Array) || !e.cid) throw TypeError("Can only write {cid, bytes} objects");
		if (this._ended) throw Error("Already closed");
		let t = y.asCID(e.cid);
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
		t = x_(t);
		let { encoder: n, iterator: r } = b_();
		return {
			writer: new e(t, n),
			out: new y_(r)
		};
	}
	static createAppender() {
		let { encoder: t, iterator: n } = b_();
		return t.setRoots = () => Promise.resolve(), {
			writer: new e([], t),
			out: new y_(n)
		};
	}
	static async updateRootsInBytes(e, t) {
		let n = s_(e);
		await t_(n);
		let r = m_(t);
		if (Number(n.pos) !== r.length) throw Error(`updateRoots() can only overwrite a header of the same length (old header is ${n.pos} bytes, new header is ${r.length} bytes)`);
		return e.set(r, 0), e;
	}
}, y_ = class {
	constructor(e) {
		this._iterator = e;
	}
	[Symbol.asyncIterator]() {
		if (this._iterating) throw Error("Multiple iterator not supported");
		return this._iterating = !0, this._iterator;
	}
};
function b_() {
	let { writer: e, iterator: t } = __();
	return {
		encoder: h_(e),
		iterator: t
	};
}
function x_(e) {
	if (e === void 0) return [];
	if (!Array.isArray(e)) {
		let t = y.asCID(e);
		if (!t) throw TypeError("roots must be a single CID or an array of CIDs");
		return [t];
	}
	let t = [];
	for (let n of e) {
		let e = y.asCID(n);
		if (!e) throw TypeError("roots must be a single CID or an array of CIDs");
		t.push(e);
	}
	return t;
}
// node_modules/.pnpm/it-to-buffer@5.0.0/node_modules/it-to-buffer/dist/src/index.js
function S_(e) {
	return e[Symbol.asyncIterator] != null;
}
function C_(e) {
	if (S_(e)) return (async () => {
		let t = /* @__PURE__ */ new Uint8Array();
		for await (let n of e) t = vs([t, n], t.length + n.length);
		return t;
	})();
	let t = [], n = 0;
	for (let r of e) t.push(r), n += r.byteLength;
	return vs(t, n);
}
// src/transcript.ts
var w_ = (e) => e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`), T_ = (e) => `${e.slice(0, 8)}…`, E_ = (e) => `${(/* @__PURE__ */ new Date(e * 1e3)).toISOString().replace("T", " ").slice(0, 16)} UTC`, D_ = (e) => e.tags.map((e) => A_(e)).filter((e) => e !== null);
function O_(e, t) {
	let n = e.map((e) => {
		let t = D_(e).map((e) => {
			let t = `attachments/${e.sha256}`, n = w_(e.name ?? e.sha256);
			return e.mimeType?.startsWith("image/") ? `<p><a href="${t}"><img src="${t}" alt="${n}"></a></p>` : `<p><a href="${t}">${n}</a></p>`;
		});
		return `<article id="${w_(e.id)}"><header><b title="${w_(e.pubkey)}">${w_(T_(e.pubkey))}</b> <time>${E_(e.created_at)}</time></header><p>${w_(e.content)}</p>${t.join("")}</article>`;
	});
	return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Channel ${w_(t.channelId)}</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem}article{border-top:1px solid #ccc;padding:.5rem 0}time{color:#666;font-size:.85em}p{margin:.25rem 0;white-space:pre-wrap;overflow-wrap:anywhere}img{max-width:100%}</style></head><body>
<h1>Channel ${w_(t.channelId)}</h1>
<p>${e.length} messages, archived ${E_(Math.floor(t.exportedAt / 1e3))} by Filecoin Vault. Each message is stored with its author's signature in events.ndjson; Filecoin Vault checks them when you restore.</p>
${n.join("\n")}
</body></html>
`;
}
// src/export.ts
function k_(e) {
	return e.length === 0 ? "" : e.map((e) => JSON.stringify(e)).join("\n") + "\n";
}
function A_(e) {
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
function j_(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) if (t.tags) {
		for (let e of t.tags) if (Array.isArray(e) && e[0] === "imeta") {
			let t = A_(e);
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
function M_(e, t, n, r = {}) {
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
async function N_(e) {
	let t = /* @__PURE__ */ new Map(), n = jg({ blockstore: {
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
	let a = i.cid, { writer: o, out: s } = v_.create([a]), c = [], l = (async () => {
		for await (let e of s) c.push(e);
	})(), u = t.get(a.toString());
	u && await o.put(u);
	for (let [e, n] of t) e !== a.toString() && await o.put(n);
	return await o.close(), await l, {
		carBytes: await C_(c),
		rootCid: a.toString()
	};
}
async function P_(e, t, n = {}) {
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
async function F_(e) {
	let { channelId: t, session: n, attachments: r = [], auditHead: i, pageSize: a, exportedAt: o, signal: s } = e, c;
	if (n) c = await P_(n, t, {
		pageSize: a,
		signal: s,
		initialEvents: e.events
	});
	else if (e.events) c = [...e.events], c.sort((e, t) => e.created_at - t.created_at || e.id.localeCompare(t.id));
	else throw Error("Either session or events must be provided");
	let l = j_(c, r), u = {
		...M_(t, c, l, {
			auditHead: i,
			exportedAt: o
		}),
		transcript: "transcript.html"
	}, d = k_(c), f = JSON.stringify(u, null, 2), p = new TextEncoder(), m = [
		{
			path: "events.ndjson",
			content: p.encode(d)
		},
		{
			path: "manifest.json",
			content: p.encode(f)
		},
		{
			path: "transcript.html",
			content: p.encode(O_(c, u))
		}
	];
	for (let e of r) {
		let t = e.path ?? (e.name ? `attachments/${e.name}` : `attachments/${e.sha256}`);
		m.push({
			path: t,
			content: e.data
		});
	}
	let { carBytes: h, rootCid: g } = await N_(m);
	return {
		carBytes: h,
		rootCid: g,
		coverage: u
	};
}
// src/read-car.ts
async function I_(e) {
	let t = await d_.fromBytes(e), [n] = await t.getRoots();
	if (!n) throw Error("CAR has no roots");
	let r = /* @__PURE__ */ new Map();
	for await (let e of t.blocks()) r.set(e.cid.toString(), e.bytes);
	let i = jg({ blockstore: {
		async *get(e) {
			let t = r.get(e.toString());
			if (!t) throw Error(`Missing block ${e}`);
			yield t;
		},
		async *getBlocks(e) {
			for await (let t of e) {
				let e = r.get(t.toString());
				e && (yield e);
			}
		},
		async has(e) {
			return r.has(e.toString());
		}
	} });
	return async (e) => {
		let t = [];
		for await (let r of i.cat(`${n}/${e}`)) t.push(r);
		let r = new Uint8Array(t.reduce((e, t) => e + t.length, 0)), a = 0;
		for (let e of t) r.set(e, a), a += e.length;
		return r;
	};
}
var L_ = (e) => e.split("\n").filter(Boolean).map((e) => JSON.parse(e)), R_ = 16777216, z_ = "On mainnet this archive would cost about 0.022 USDFC in upload fees, plus storage at mainnet rates (2.5 USDFC per TiB a month, and 0.12 USDFC a month per data set).", B_ = "~/filecoin-vault-restores", V_ = (e) => `${(e / 1024 / 1024).toFixed(1)} MiB`;
async function H_(e) {
	let t = await crypto.subtle.digest("SHA-256", e);
	return Array.from(new Uint8Array(t), (e) => e.toString(16).padStart(2, "0")).join("");
}
var U_ = (e) => [
	"--network",
	e,
	"--no-update-check"
], W_ = (e) => e.trim().split("\n").slice(-6).join("\n");
async function G_(e, t, n, r) {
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
async function K_(e, t = "mainnet") {
	let n = t === "mainnet" ? "" : ` --network ${t}`;
	if (!e?.spawn || !e.saveBytes) throw Error("This Buzz does not offer saved files or processes to plugins. Update Buzz to 1.0 or later.");
	let r, i;
	try {
		i = (await G_(e, ["--version"])).out.trim(), r = await G_(e, ["balance", ...U_(t)]);
	} catch (e) {
		throw Error(`Could not start filecoin-pin (${e instanceof Error ? e.message : String(e)}). Install it with \`npm install -g filecoin-pin\`, then restart Buzz.`, { cause: e });
	}
	if (!(Number.parseInt(i) >= 3)) throw Error(`Filecoin Vault needs filecoin-pin 3.0.0 or later, and this is ${i || "an unknown version"}. Run \`npm install -g filecoin-pin@latest\`, then \`filecoin-pin login --scopes createDataSet,addPieces,encrypt${n}\` again, because a login from an older version cannot encrypt.`);
	let a = /The saved login is for (\w+), but this command runs on/.exec(r.out)?.[1];
	if (a) throw Error(`Your filecoin-pin login is for ${a}, but Filecoin Vault is set to store on ${t}. Run \`filecoin-pin login --fresh --network ${t} --scopes createDataSet,addPieces,encrypt\` in a terminal (it replaces the ${a} login), then try again.`);
	if (r.code !== 0) throw /No credentials found/.test(r.out) ? Error(`filecoin-pin is not logged in. Run \`filecoin-pin login --scopes createDataSet,addPieces,encrypt${n}\` in a terminal, then try again.`) : Error(`filecoin-pin could not check your account on ${t}:\n${W_(r.out)}`);
}
function q_(e) {
	let t = e.slice(Math.max(e.lastIndexOf("Add Complete"), e.lastIndexOf("Import Complete"))), n = /Root CID:\s*(\S+)/.exec(t)?.[1], r = /Piece CID:\s*(\S+)/.exec(t)?.[1];
	if (!n || !r) throw Error("filecoin-pin did not report a finished upload");
	return {
		rootCid: n,
		pieceCid: r,
		providers: [...t.matchAll(/\] Provider (\d+)/g)].map((e) => e[1]),
		dataSetIds: [...t.matchAll(/Data Set ID:\s*(\d+)/g)].map((e) => e[1])
	};
}
async function J_(e, t, { encrypt: n = !0, log: r, network: i = "mainnet" } = {}) {
	if (t.length > 16777216) throw Error(`The archive is ${V_(t.length)}. Buzz lets a plugin save at most 16 MiB, so this version cannot archive this channel. Nothing was uploaded.`);
	let a = await H_(t), o = await e.saveBytes(t, { sha256: a });
	try {
		let { code: t, out: s } = await G_(e, n ? [
			"add",
			o.path,
			...U_(i),
			"--encrypt"
		] : [
			"import",
			o.path,
			...U_(i)
		], r);
		if (t !== 0) throw Error(`filecoin-pin could not upload the archive:\n${W_(s)}`);
		return {
			...q_(s),
			sha256: a,
			network: i,
			encrypted: n
		};
	} finally {
		await e.deleteManagedFile?.(o.path).catch(() => {});
	}
}
async function Y_(e) {
	let t = JSON.parse(new TextDecoder().decode(await e("manifest.json"))), n = [
		"events.ndjson",
		"manifest.json",
		...t.transcript ? [t.transcript] : [],
		...t.attachments.map((e) => `attachments/${e.sha256}`)
	];
	return N_(await Promise.all(n.map(async (t) => ({
		path: t,
		content: await e(t)
	}))));
}
async function X_(e, t, n) {
	let { network: r } = t;
	if (r !== "mainnet" && r !== "calibration") throw Error(`This receipt is for ${r}, and Filecoin Vault only reads mainnet and calibration.`);
	let { code: i, out: a } = await G_(e, [
		"get",
		t.rootCid,
		".",
		...U_(r)
	], n, B_), o = /^Saved to (.+)$/m.exec(a)?.[1];
	if (i !== 0 || !o) throw Error(`filecoin-pin could not fetch the archive:\n${W_(a)}`);
	if (t.encrypted === !1) {
		let n = (t) => e.readFile(`${o}/${t}`, { cwd: B_ }), { carBytes: r, rootCid: i } = await Y_(n);
		if (i !== t.rootCid) throw Error(`The restored files do not match their receipt: they pack to Root CID ${i}, expected ${t.rootCid}.`);
		return {
			bytes: r,
			name: o,
			matched: "Root CID",
			read: n
		};
	}
	let s = await e.readFile(o, { cwd: B_ }), c = await H_(s);
	if (c !== t.sha256) throw Error(`The restored archive does not match its receipt: got SHA-256 ${c}, expected ${t.sha256}.`);
	let l;
	return {
		bytes: s,
		name: o,
		matched: "SHA-256",
		read: async (e) => (await (l ??= I_(s)))(e)
	};
}
// src/archive.ts
async function Z_(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`HTTP ${t.status}`);
	return new Uint8Array(await t.arrayBuffer());
}
async function Q_(e) {
	let { host: t, session: n, channelId: r, log: i, fetchBytes: a = Z_ } = e;
	await K_(t, e.network), i?.("Reading channel messages...\n");
	let o = await P_(n, r), s = j_(o), c = s.filter((e) => (e.size ?? 0) > R_);
	if (c.length > 0) {
		let e = c.map((e) => `${e.name ?? e.sha256} (${V_(e.size)})`).join(", ");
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
		if (await H_(s) !== e.sha256) throw Error(`Attachment ${t} does not match the hash in its message. Nothing was uploaded.`);
		l.push({
			...e,
			data: s,
			path: `attachments/${e.sha256}`
		});
	}
	let { carBytes: u, coverage: d } = await F_({
		channelId: r,
		events: o,
		attachments: l
	});
	return i?.(`Archive is ${V_(u.length)}: ${d.eventCount} messages, ${d.attachmentCount} attachments.\n\n`), {
		stored: await J_(t, u, {
			encrypt: e.encrypt,
			network: e.network,
			log: i
		}),
		coverage: d
	};
}
// src/receipt.ts
var $_ = (e, t) => e ? (/* @__PURE__ */ new Date(e * 1e3)).toISOString().split("T")[0] : t;
function ev(e) {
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
		`• **Coverage:** ${t.eventCount} messages (${$_(t.oldestCreatedAt, "start")} to ${$_(t.newestCreatedAt, "now")}), ${t.attachmentCount} attachments`,
		i ? `• **Providers (${r.providers.length} copies):** ${i}` : "",
		`• **PDP Proof Status:** ${r.proofStatus ?? "upload accepted, proving pending"}`,
		r.retrievalUrls && r.retrievalUrls[0] ? `• **Retrieval:** ${r.retrievalUrls[0]}` : "",
		r.sha256 ? `• **Archive SHA-256:** \`${r.sha256}\`` : "",
		"",
		r.encrypted === !1 ? "_Not encrypted. Anyone with this receipt can read it._" : "_Encrypted by filecoin-pin under the Filecoin account of the person who archived it. That account can restore it from the Filecoin Vault panel._"
	].filter(Boolean).join("\n");
}
function tv(e) {
	let t = /Root CID:\W*(\w+)/.exec(e)?.[1], n = /Archive SHA-256:\W*([0-9a-f]{64})/.exec(e)?.[1], r = /Network:\W*(\w+)/.exec(e)?.[1];
	if (!t || !n || !r) throw Error("This is not a Filecoin Vault receipt: it needs a Root CID, a Network and an Archive SHA-256 line.");
	return {
		rootCid: t,
		sha256: n,
		network: r,
		encrypted: !/Access:\W*public/.test(e)
	};
}
async function nv(e, t) {
	let n = e.relay?.snapshot?.()?.session;
	if (!n?.messages?.send) throw Error("Relay messaging session is not available");
	return n.messages.send(t.channelId, ev(t));
}
// node_modules/.pnpm/@noble+hashes@2.4.0/node_modules/@noble/hashes/_u64.js
var rv = (e) => e / 2 ** 32 | 0, iv = (e) => e >>> 0;
function av(e, t, n, r) {
	let i = rv(n), a = iv(n);
	e.setUint32(t, r ? a : i, r), e.setUint32(t + 4, r ? i : a, r);
}
// node_modules/.pnpm/@noble+hashes@2.4.0/node_modules/@noble/hashes/utils.js
function ov(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
var sv = (e) => e ? `"${e}" ` : "";
function cv(e, t = "") {
	if (typeof e != "number") throw TypeError(sv(t) + "expected number, got " + typeof e);
	if (!Number.isSafeInteger(e) || e < 0) throw RangeError(sv(t) + "expected integer >= 0, got " + e);
	return e;
}
function lv(e, t, n = "") {
	if (ov(e) && (t === void 0 || e.length === t)) return e;
	t !== void 0 && cv(t, "length");
	let r = ov(e), i = t === void 0 ? "" : ` of length ${t}`, a = r ? `length=${e.length}` : `type=${typeof e}`, o = sv(n) + "expected Uint8Array" + i + ", got " + a;
	throw r ? RangeError(o) : TypeError(o);
}
var uv = (e, t) => {
	if (typeof e != "object" || !e || Array.isArray(e)) throw TypeError((t === "object" ? "" : `"${t}" `) + "expected object, got type=" + typeof e);
}, dv = (e, t) => {
	uv(e, t);
	let n = Object.getPrototypeOf(e);
	if (n !== Object.prototype && n !== null) throw TypeError(`"${t}" expected plain object`);
	if (Object.hasOwn(e, "__proto__")) throw TypeError(`"${t}.__proto__" is not allowed`);
};
function fv(e, t = !0) {
	if (e.destroyed) throw Error("hash was destroyed");
	if (t && e.finished) throw Error("digest() was already called");
}
function pv(e, t) {
	lv(e, void 0, "output");
	let n = t.outputLen;
	if (!(e.length >= n)) throw RangeError("\"output\" expected length >= " + n);
}
function mv(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function hv(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function gv(e, t) {
	return e << 32 - t | e >>> t;
}
var _v = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", vv = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function yv(e) {
	if (lv(e), _v) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += vv[e[n]];
	return t;
}
function bv(e) {
	return e >= 48 && e <= 57 ? e - 48 : e >= 65 && e <= 70 ? e - 55 : e >= 97 && e <= 102 ? e - 87 : void 0;
}
function xv(e) {
	if (typeof e != "string") throw TypeError("hex string expected, got " + typeof e);
	if (_v) try {
		return Uint8Array.fromHex(e);
	} catch (e) {
		throw e instanceof SyntaxError ? RangeError(e.message) : e;
	}
	let t = e.length, n = t / 2;
	if (t % 2) throw RangeError("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = bv(e.charCodeAt(i)), a = bv(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw RangeError("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function Sv(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		lv(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function Cv(e, t, n = "opts") {
	return dv(e, "defaults"), t !== void 0 && dv(t, n), Object.assign(Object.create(null), e, t);
}
function wv(e, t = {}) {
	if (typeof e != "function") throw TypeError("\"hashCons\" expected function, got type=" + typeof e);
	t = Cv({}, t, "info");
	let n = (t, n) => e(n).update(t).digest(), r = e(void 0);
	return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.canXOF = r.canXOF, n.create = (t) => e(t), Object.assign(n, t), Object.freeze(n);
}
function Tv(e = 32) {
	cv(e, "bytesLength");
	let t = typeof globalThis == "object" ? globalThis.crypto : null;
	if (typeof t?.getRandomValues != "function") throw Error("crypto.getRandomValues must be defined");
	if (e > 65536) throw RangeError(`"bytesLength" expected <= 65536, got ${e}`);
	return t.getRandomValues(new Uint8Array(e));
}
var Ev = (e) => ({ oid: Uint8Array.from([
	6,
	9,
	96,
	134,
	72,
	1,
	101,
	3,
	4,
	2,
	e
]) });
// node_modules/.pnpm/@noble+hashes@2.4.0/node_modules/@noble/hashes/_md.js
function Dv(e, t, n) {
	return e & t ^ ~e & n;
}
function Ov(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var kv = class {
	blockLen;
	outputLen;
	canXOF = !1;
	padOffset;
	isLE;
	buffer;
	view;
	finished = !1;
	length = 0;
	pos = 0;
	destroyed = !1;
	constructor(e, t, n, r) {
		this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = hv(this.buffer);
	}
	update(e) {
		fv(this), lv(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length, a = !1;
		for (let o = 0; o < i;) {
			let s = Math.min(r - this.pos, i - o);
			if (s === r) {
				let t = hv(e);
				for (; r <= i - o; o += r) this.process(t, o);
				a = !0;
			} else n.set(o === 0 && s === i ? e : e.subarray(o, o + s), this.pos), this.pos += s, o += s, this.pos === r && (this.process(t, 0), this.pos = 0, a = !0);
		}
		return this.length += e.length, a && this.roundClean(), this;
	}
	digestInto(e) {
		fv(this), pv(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, t.fill(0, a), this.padOffset > r - a && (this.process(n, 0), t.fill(0)), av(n, r - 8, this.length * 8, i), this.process(n, 0), this.roundClean();
		let o = e === t ? n : hv(e), s = this.outputLen, c = s / 4, l = this.get();
		if (s % 4 || c > l.length) throw Error("invalid outputLen");
		for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneIntoMeta(e) {
		let { buffer: t, length: n, finished: r, destroyed: i, pos: a } = this;
		return e.destroyed = i, e.finished = r, e.length = n, e.pos = a, a && e.buffer.set(t), e;
	}
	clone() {
		return this._cloneInto();
	}
}, Av = /* @__PURE__ */ Uint32Array.from([
	1779033703,
	3144134277,
	1013904242,
	2773480762,
	1359893119,
	2600822924,
	528734635,
	1541459225
]), jv = /* @__PURE__ */ Uint32Array.from([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]), Mv = /* @__PURE__ */ new Uint32Array(64), Nv = class extends kv {
	A = 0;
	B = 0;
	C = 0;
	D = 0;
	E = 0;
	F = 0;
	G = 0;
	H = 0;
	constructor(e, t) {
		super(64, e, 8, !1), this.A = t[0] | 0, this.B = t[1] | 0, this.C = t[2] | 0, this.D = t[3] | 0, this.E = t[4] | 0, this.F = t[5] | 0, this.G = t[6] | 0, this.H = t[7] | 0;
	}
	get() {
		let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s
		];
	}
	set(e, t, n, r, i, a, o, s) {
		this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
	}
	_cloneInto(e) {
		return (e ||= new this.constructor()).set(...this.get()), this._cloneIntoMeta(e);
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) Mv[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = Mv[e - 15], n = Mv[e - 2], r = gv(t, 7) ^ gv(t, 18) ^ t >>> 3, i = gv(n, 17) ^ gv(n, 19) ^ n >>> 10;
			Mv[e] = i + Mv[e - 7] + r + Mv[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = gv(o, 6) ^ gv(o, 11) ^ gv(o, 25), u = l + t + Dv(o, s, c) + jv[e] + Mv[e] | 0, d = (gv(n, 2) ^ gv(n, 13) ^ gv(n, 22)) + Ov(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		mv(Mv);
	}
	destroy() {
		this.destroyed = !0, this.set(0, 0, 0, 0, 0, 0, 0, 0), mv(this.buffer);
	}
}, Pv = class extends Nv {
	constructor() {
		super(32, Av);
	}
}, Fv = /* @__PURE__ */ wv(() => new Pv(), /* @__PURE__ */ Ev(1));
// node_modules/.pnpm/@noble+curves@2.4.0/node_modules/@noble/curves/utils.js
function Iv(e, t, n = () => {}) {
	if (!Array.isArray(e)) throw TypeError(`"${t}" expected array, got type=${typeof e}`);
	for (let r = 0; r < e.length; r++) n(e[r], `${t}[${r}]`);
	return e;
}
var Z = (e, t, n) => lv(e, t, n), Lv = cv;
function Rv(e, t = "object") {
	if (typeof e != "object" || !e || Array.isArray(e)) throw TypeError(t === "object" ? "expected valid options object" : `"${t}" expected object, got type=${typeof e}`);
	return e;
}
function zv(e, t) {
	if (typeof e != "function") throw TypeError(`"${t}" is invalid: expected function, got ${typeof e}`);
	return e;
}
var Bv = yv, Vv = (...e) => Sv(...e), Hv = (e) => xv(e), Uv = ov, Wv = (e) => Tv(e), Gv = /* @__PURE__ */ BigInt(0), Kv = /* @__PURE__ */ BigInt(1), qv = (e) => e ? `"${e}" ` : "";
function Jv(e, t = "") {
	if (typeof e != "boolean") throw TypeError(qv(t) + "expected boolean, got type=" + typeof e);
	return e;
}
function Yv(e) {
	if (typeof e == "bigint") {
		if (!iy(e)) throw RangeError("positive bigint expected, got " + e);
	} else Lv(e);
	return e;
}
function Xv(e, t = "") {
	if (typeof e != "number") {
		let n = t && `"${t}" `;
		throw TypeError(n + "expected number, got type=" + typeof e);
	}
	if (!Number.isSafeInteger(e)) {
		let n = t && `"${t}" `;
		throw RangeError(n + "expected safe integer, got " + e);
	}
}
function Zv(e) {
	if (typeof e != "string") throw TypeError("hex string expected, got " + typeof e);
	return e === "" ? Gv : BigInt("0x" + e);
}
function Qv(e) {
	return Zv(yv(e));
}
function $v(e) {
	return Zv(yv(ny(lv(e)).reverse()));
}
function ey(e, t) {
	if (cv(t), t === 0) throw Error("zero output length is invalid");
	e = Yv(e);
	let n = t * 2, r = e.toString(16);
	if (r.length > n) throw RangeError("number is too large");
	return xv(r.padStart(n, "0"));
}
function ty(e, t) {
	return ey(e, t).reverse();
}
function ny(e) {
	return Uint8Array.from(Z(e));
}
function ry(e) {
	if (typeof e != "string") throw TypeError("ascii string expected, got " + typeof e);
	return Uint8Array.from(e, (t, n) => {
		let r = t.charCodeAt(0);
		if (t.length !== 1 || r > 127) throw RangeError(`string contains non-ASCII character "${e[n]}" with code ${r} at position ${n}`);
		return r;
	});
}
function iy(e) {
	return typeof e == "bigint" && Gv <= e;
}
function ay(e, t, n) {
	return iy(e) && iy(t) && iy(n) && t <= e && e < n;
}
function oy(e, t, n, r) {
	if (!ay(t, n, r)) throw RangeError("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function sy(e) {
	if (e < Gv) throw Error("expected non-negative bigint, got " + e);
	return e === Gv ? 0 : e.toString(2).length;
}
var cy = (e) => (Xv(e, "n"), (Kv << BigInt(e)) - Kv);
function ly(e, t = {}, n = {}, r = "object") {
	Rv(e, r), Rv(t, "fields"), Rv(n, "optFields");
	function i(t, n, i) {
		let a = r === "object" ? `param "${String(t)}"` : `"${r}.${String(t)}"`, o = e[t];
		if (!Object.hasOwn(e, t) && (i ? o !== void 0 : n !== "function")) throw TypeError(`${a} is invalid: expected own property`);
		if (i && o === void 0) return;
		let s = typeof o;
		if (s !== n || o === null) throw TypeError(`${a} is invalid: expected ${n}, got ${s}`);
	}
	let a = (e, t) => Object.entries(e).forEach(([e, n]) => i(e, n, t));
	a(t, !1), a(n, !0);
}
// node_modules/.pnpm/@noble+curves@2.4.0/node_modules/@noble/curves/abstract/modular.js
var Q = /* @__PURE__ */ BigInt(0), $ = /* @__PURE__ */ BigInt(1), uy = /* @__PURE__ */ BigInt(2), dy = /* @__PURE__ */ BigInt(3), fy = /* @__PURE__ */ BigInt(4), py = /* @__PURE__ */ BigInt(5), my = /* @__PURE__ */ BigInt(7), hy = /* @__PURE__ */ BigInt(8), gy = /* @__PURE__ */ BigInt(9), _y = /* @__PURE__ */ BigInt(15), vy = /* @__PURE__ */ BigInt(16), yy = /* @__PURE__ */ BigInt("0x10000000000000000");
function by(e, t) {
	if (t <= Q) throw Error("mod: expected positive modulus, got " + t);
	let n = e % t;
	return n >= Q ? n : t + n;
}
function xy(e, t, n) {
	if (n <= $) throw Error("pow: expected modulus > 1, got " + n);
	if (typeof t != "bigint") throw TypeError("invalid exponent: expected bigint, got " + typeof t);
	if (t < Q) throw Error("invalid exponent, negatives unsupported");
	if (t === Q) return $;
	if (t === $) return e;
	let r = e % n;
	if (r < Q && (r += n), t < yy) {
		let e = $;
		for (; t > Q;) t & $ && (e = e * r % n), r = r * r % n, t >>= $;
		return e;
	}
	let i = [];
	for (; t > Q;) i.push(Number(t & _y)), t >>= fy;
	let a = Array(16);
	a[0] = $, a[1] = r;
	for (let e = 2; e < 16; e++) a[e] = a[e - 1] * r % n;
	let o = a[i[i.length - 1]];
	for (let e = i.length - 2; e >= 0; e--) {
		o = o * o % n, o = o * o % n, o = o * o % n, o = o * o % n;
		let t = i[e];
		t !== 0 && (o = o * a[t] % n);
	}
	return o;
}
function Sy(e, t, n) {
	if (n <= $) throw Error("pow2: expected modulus > 1, got " + n);
	if (t < Q) throw Error("pow2: expected non-negative exponent, got " + t);
	let r = e;
	for (; t-- > Q;) r *= r, r %= n;
	return r;
}
function Cy(e, t) {
	if (e === Q) throw Error("invert: expected non-zero number");
	if (t <= $) throw Error("invert: expected modulus > 1, got " + t);
	let n = by(e, t), r = t, i = Q, a = $;
	for (; n !== Q;) {
		let e = r / n, t = r - n * e, o = i - a * e;
		r = n, n = t, i = a, a = o;
	}
	if (r !== $) throw Error("invert: does not exist");
	return by(i, t);
}
function wy(e, t, n) {
	let r = e;
	if (!r.eql(r.sqr(t), n)) throw Error("Cannot find square root");
}
function Ty(e, t) {
	if ((e & $) === Q) throw Error(t + ": expected odd modulus, got " + e);
}
function Ey(e, t) {
	let n = e, r = (n.ORDER + $) / fy, i = n.pow(t, r);
	return wy(n, i, t), i;
}
function Dy(e, t) {
	let n = e, r = (n.ORDER - py) / hy, i = n.mul(t, uy), a = n.pow(i, r), o = n.mul(t, a), s = n.mul(n.mul(o, uy), a), c = n.mul(o, n.sub(s, n.ONE));
	return wy(n, c, t), c;
}
function Oy(e) {
	let t = Ry(e), n = ky(e), r = n(t, t.neg(t.ONE)), i = n(t, r), a = n(t, t.neg(r)), o = (e + my) / vy;
	return ((e, t) => {
		let n = e, s = n.pow(t, o), c = n.mul(s, r), l = n.mul(s, i), u = n.mul(s, a), d = n.eql(n.sqr(c), t), f = n.eql(n.sqr(l), t);
		s = n.cmov(s, c, d), c = n.cmov(u, l, f);
		let p = n.eql(n.sqr(c), t), m = n.cmov(s, c, p);
		return wy(n, m, t), m;
	});
}
function ky(e) {
	if (e < dy) throw Error("sqrt is not defined for small field");
	Ty(e, "tonelliShanks");
	let t = e - $, n = 0;
	for (; t % uy === Q;) t /= uy, n++;
	let r = uy, i = Ry(e);
	for (; Py(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return Ey;
	let a = i.pow(r, t), o = (t + $) / uy;
	return function(e, r) {
		let i = e;
		if (i.is0(r)) return r;
		if (Py(i, r) !== 1) throw Error("Cannot find square root");
		let s = n, c = i.mul(i.ONE, a), l = i.pow(r, t), u = i.pow(r, o);
		for (; !i.eql(l, i.ONE);) {
			if (i.is0(l)) throw Error("Cannot find square root: probably non-prime P");
			let e = 1, t = i.sqr(l);
			for (; !i.eql(t, i.ONE);) if (e++, t = i.sqr(t), e === s) throw Error("Cannot find square root");
			let n = $ << BigInt(s - e - 1), r = i.pow(c, n);
			s = e, c = i.sqr(r), l = i.mul(l, c), u = i.mul(u, r);
		}
		return u;
	};
}
function Ay(e) {
	return Ty(e, "Fp.sqrt"), e % fy === dy ? Ey : e % hy === py ? Dy : e % vy === gy ? Oy(e) : ky(e);
}
var jy = [
	"create",
	"isValid",
	"is0",
	"neg",
	"inv",
	"sqrt",
	"sqr",
	"eql",
	"add",
	"sub",
	"mul",
	"pow",
	"div",
	"addN",
	"subN",
	"mulN",
	"sqrN"
];
function My(e) {
	if (Rv(e, "field"), typeof e.ORDER != "bigint") throw TypeError("param \"ORDER\" is invalid: expected bigint, got " + typeof e.ORDER);
	Xv(e.BYTES, "BYTES"), Xv(e.BITS, "BITS");
	for (let t of jy) zv(e[t], "field." + t);
	if (e.BYTES < 1 || e.BITS < 1) throw Error("invalid field: expected BYTES/BITS > 0");
	if (e.ORDER <= $) throw Error("invalid field: expected ORDER > 1, got " + e.ORDER);
	return e;
}
function Ny(e, t, n = !1) {
	My(e), Iv(t, "nums"), Jv(n, "passZero");
	let r = e, i = Array(t.length).fill(n ? r.ZERO : void 0), a = t.reduce((e, t, n) => r.is0(t) ? e : (i[n] = e, r.mul(e, t)), r.ONE), o = r.inv(a);
	return t.reduceRight((e, t, n) => r.is0(t) ? e : (i[n] = r.mul(e, i[n]), r.mul(e, t)), o), i;
}
function Py(e, t) {
	My(e);
	let n = e;
	Ty(n.ORDER, "FpLegendre");
	let r = (n.ORDER - $) / uy, i = n.pow(t, r), a = n.eql(i, n.ONE), o = n.eql(i, n.ZERO), s = n.eql(i, n.neg(n.ONE));
	if (!a && !o && !s) throw Error("invalid Legendre symbol result");
	return a ? 1 : o ? 0 : -1;
}
function Fy(e, t) {
	if (t !== void 0 && Lv(t), e <= Q) throw Error("invalid n length: expected positive n, got " + e);
	if (t !== void 0 && t < 1) throw Error("invalid n length: expected positive bit length, got " + t);
	let n = sy(e);
	if (t !== void 0 && t < n) throw Error(`invalid n length: expected nBitLength (${t}) >= bitLen(n) (${n})`);
	let r = t === void 0 ? n : t;
	return {
		nBitLength: r,
		nByteLength: Math.ceil(r / 8)
	};
}
var Iy = /* @__PURE__ */ new WeakMap(), Ly = class {
	ORDER;
	BITS;
	BYTES;
	isLE;
	ZERO = Q;
	ONE = $;
	_lengths;
	_mod;
	constructor(e, t = {}) {
		if (e <= $) throw Error("invalid field: expected ORDER > 1, got " + e);
		let n;
		this.isLE = !1, typeof t == "object" && t && (typeof t.BITS == "number" && (n = t.BITS), typeof t.sqrt == "function" && Object.defineProperty(this, "sqrt", {
			value: t.sqrt,
			enumerable: !0
		}), typeof t.isLE == "boolean" && (this.isLE = t.isLE), t.allowedLengths && (this._lengths = Object.freeze(t.allowedLengths.slice())), typeof t.modFromBytes == "boolean" && (this._mod = t.modFromBytes));
		let { nBitLength: r, nByteLength: i } = Fy(e, n);
		if (i > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
		this.ORDER = e, this.BITS = r, this.BYTES = i, Object.freeze(this);
	}
	create(e) {
		return by(e, this.ORDER);
	}
	isValid(e) {
		if (typeof e != "bigint") throw TypeError("invalid field element: expected bigint, got " + typeof e);
		return Q <= e && e < this.ORDER;
	}
	is0(e) {
		return e === Q;
	}
	isValidNot0(e) {
		return !this.is0(e) && this.isValid(e);
	}
	isOdd(e) {
		return (e & $) === $;
	}
	neg(e) {
		return by(-e, this.ORDER);
	}
	eql(e, t) {
		return e === t;
	}
	sqr(e) {
		return by(e * e, this.ORDER);
	}
	add(e, t) {
		return by(e + t, this.ORDER);
	}
	sub(e, t) {
		return by(e - t, this.ORDER);
	}
	mul(e, t) {
		return by(e * t, this.ORDER);
	}
	pow(e, t) {
		return xy(e, t, this.ORDER);
	}
	div(e, t) {
		return by(e * Cy(t, this.ORDER), this.ORDER);
	}
	sqrN(e) {
		return e * e;
	}
	addN(e, t) {
		return e + t;
	}
	subN(e, t) {
		return e - t;
	}
	mulN(e, t) {
		return e * t;
	}
	inv(e) {
		return Cy(e, this.ORDER);
	}
	sqrt(e) {
		let t = Iy.get(this);
		return t || Iy.set(this, t = Ay(this.ORDER)), t(this, e);
	}
	toBytes(e) {
		return this.isLE ? ty(e, this.BYTES) : ey(e, this.BYTES);
	}
	fromBytes(e, t = !1) {
		Z(e);
		let { _lengths: n, BYTES: r, isLE: i, ORDER: a, _mod: o } = this;
		if (n) {
			if (e.length < 1 || !n.includes(e.length) || e.length > r) throw Error("Field.fromBytes: expected " + n + " bytes, got " + e.length);
			let t = new Uint8Array(r);
			t.set(e, i ? 0 : t.length - e.length), e = t;
		}
		if (e.length !== r) throw Error("Field.fromBytes: expected " + r + " bytes, got " + e.length);
		let s = i ? $v(e) : Qv(e);
		if (o && (s = by(s, a)), !t && !this.isValid(s)) throw Error("invalid field element: outside of range 0..ORDER");
		return s;
	}
	invertBatch(e) {
		return Ny(this, e, !0);
	}
	cmov(e, t, n) {
		return Jv(n, "condition"), n ? t : e;
	}
};
function Ry(e, t = {}) {
	return Object.freeze(Ly.prototype), new Ly(e, t);
}
function zy(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	if (e <= $) throw Error("field order must be greater than 1");
	let t = sy(e - $);
	return Math.ceil(t / 8);
}
function By(e) {
	let t = zy(e);
	return t + Math.ceil(t / 2);
}
function Vy(e, t, n = !1) {
	Z(e);
	let r = e.length, i = zy(t), a = Math.max(By(t), 16);
	if (r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = by(n ? $v(e) : Qv(e), t - $) + $;
	return n ? ty(o, i) : ey(o, i);
}
// node_modules/.pnpm/@noble+curves@2.4.0/node_modules/@noble/curves/abstract/curve.js
var Hy = /* @__PURE__ */ BigInt(0), Uy = /* @__PURE__ */ BigInt(1), Wy = /* @__PURE__ */ BigInt(4), Gy = 16, Ky = 128, qy = 5, Jy = 2 ** 31;
function Yy(e) {
	let t = e;
	if (typeof t != "function") throw TypeError("\"Point\" expected constructor, got type=" + typeof e);
	zv(t.fromAffine, "Point.fromAffine"), zv(t.fromBytes, "Point.fromBytes"), zv(t.fromHex, "Point.fromHex"), Rv(t.BASE, "Point.BASE"), Rv(t.ZERO, "Point.ZERO"), My(t.Fp), My(t.Fn);
}
function Xy(e, t) {
	Yy(e), eb(t, e);
	let n = Ny(e.Fp, t.map((e) => e.Z));
	return t.map((t, r) => e.fromAffine(t.toAffine(n[r])));
}
function Zy(e, t, n = 1) {
	if (!Number.isSafeInteger(e) || e < n || e > t) throw Error("invalid window size, expected [" + n + ".." + t + "], got W=" + e);
}
function Qy(e, t) {
	let n = e * (4 * t + 128);
	if (n > Jy) throw Error("invalid window size: table would need ~" + Math.ceil(n / 2 ** 20) + " MiB, max " + Jy / 2 ** 20 + " MiB");
}
function $y(e, t) {
	if (e !== void 0) {
		zv(e, "randomBytes");
		try {
			let n = e(t);
			if (!Uv(n) || n.length !== t) return;
		} catch {
			return;
		}
		return e;
	}
}
function eb(e, t) {
	Iv(e, "points"), e.forEach((e, n) => {
		if (!(e instanceof t)) throw Error("invalid point at index " + n);
	});
}
function tb(e, t, n) {
	if (!Array.isArray(e)) throw Error("array of scalars expected");
	e.forEach((e, r) => {
		if (!(n === void 0 ? t.isValid(e) : iy(e) && e < n)) throw Error("invalid scalar at index " + r);
	});
}
var nb = /* @__PURE__ */ new WeakMap();
function rb(e) {
	return nb.get(e) || 1;
}
function ib(e, t) {
	let n = e.double(), r = [e];
	for (let e = 1; e < t; e++) r.push(r[e - 1].add(n));
	return r;
}
function ab(e, t) {
	let n = 2 ** t, r = n / 2, i = BigInt(n - 1), a = [];
	for (; e > Hy;) {
		let t = 0;
		e & Uy && (t = Number(e & i), t >= r && (t -= n), e -= BigInt(t)), a.push(t), e >>= Uy;
	}
	return a;
}
function ob(e, t, n) {
	let r = 2 ** t, i = r / 2, a = BigInt(r - 1), o = BigInt(t), s = [];
	for (let t = 0; t < n; t++) {
		let t = Number(e & a);
		e >>= o, t > i && (t -= r, e += Uy), s.push(t);
	}
	if (e !== Hy) throw Error("invalid wnaf");
	return s;
}
function sb(e, t, n) {
	let r = 0;
	for (let e of n) r = Math.max(r, e.length);
	let i = e;
	for (let e = r - 1; e >= 0; e--) {
		e !== r - 1 && (i = i.double());
		for (let r = 0; r < n.length; r++) {
			let a = n[r][e];
			if (a) {
				let e = t[r][Math.abs(a) - 1 >> 1];
				i = i.add(a < 0 ? e.negate() : e);
			}
		}
	}
	return i;
}
var cb = class {
	Point;
	BASE;
	ZERO;
	randomBytes;
	wnafPrecomputes = /* @__PURE__ */ new WeakMap();
	baseCanBeBlinded;
	bits;
	constructor(e, t) {
		Yy(e), this.randomBytes = $y(t, Gy), this.Point = e, this.BASE = e.BASE, this.ZERO = e.ZERO, this.bits = e.Fn.BITS;
	}
	buildWnafTable(e, t, n) {
		let r = Math.ceil(n / t) + 1, i = 2 ** (t - 1), a = [], o = e;
		for (let e = 0; e < r; e++) {
			let e = o;
			for (let t = 0; t < i; t++) a.push(e), e = e.add(o);
			o = a[a.length - 1].double();
		}
		return {
			W: t,
			bits: n,
			windows: r,
			comp: a
		};
	}
	wnafCachedCT(e, t) {
		let { W: n, windows: r, comp: i } = e, a = 2 ** (n - 1), o = ob(t, n, r), s = this.ZERO, c = this.BASE;
		for (let e = 0; e < r; e++) {
			let t = o[e], n = e * a, r = Math.abs(t) - 1, l = i[n];
			for (let e = 1; e < a; e++) l = e === r ? i[n + e] : l;
			let u = l.negate();
			t === 0 ? c = c.add(i[n]) : s = s.add(t < 0 ? u : l);
		}
		return {
			p: s,
			f: c
		};
	}
	getWnafPrecomputes(e, t, n, r) {
		let i = this.wnafPrecomputes.get(t), a = i?.find((t) => t.W === e && t.bits === n);
		return a || (a = this.buildWnafTable(t, e, n), typeof r == "function" && (a = {
			...a,
			comp: r(a.comp)
		}), i || (i = [], this.wnafPrecomputes.set(t, i)), i.push(a)), a;
	}
	assertPoint(e) {
		if (!(e instanceof this.Point)) throw TypeError("\"point\" expected Point instance, got type=" + typeof e);
	}
	validateMulInput(e, t) {
		if (this.assertPoint(e), !ay(t, Uy, this.Point.Fn.ORDER)) throw Error("invalid scalar");
	}
	runCT(e, t, n, r) {
		let i = rb(e);
		return i === 1 ? this.fixedWindowCT(e, t, n) : this.wnafCachedCT(this.getWnafPrecomputes(i, e, n, r), t);
	}
	mulCT(e, t, n) {
		return this.validateMulInput(e, t), this.runCT(e, t, this.bits, n);
	}
	mulCTBlinded(e, t, n) {
		if (this.validateMulInput(e, t), this.randomBytes === void 0) throw Error("randomBytes is required for scalar blinding");
		let r = this.Point.Fn.BITS + Ky, i = this.randomBytes(Gy);
		if (!Uv(i) || i.length !== Gy) throw Error("randomBytes returned invalid byte array");
		i[0] = i[0] & 63 | 128;
		let a = t + Qv(i) * this.Point.Fn.ORDER;
		return this.runCT(e, a, r, n);
	}
	fixedWindowCT(e, t, n) {
		let r = qy, i = cy(r), a = Array(32);
		a[0] = this.ZERO;
		for (let t = 1; t < 32; t++) a[t] = a[t - 1].add(e);
		let o = Math.ceil(n / r), s = this.ZERO;
		for (let e = o - 1; e >= 0; e--) {
			if (e !== o - 1) for (let e = 0; e < r; e++) s = s.double();
			let n = Number(t >> BigInt(e * r) & i), c = a[0];
			for (let e = 1; e < 32; e++) c = e === n ? a[e] : c;
			s = s.add(c);
		}
		return {
			p: s,
			f: s
		};
	}
	shouldBlind(e, t) {
		return this.randomBytes === void 0 ? !1 : t === Uy || e === this.BASE && (this.baseCanBeBlinded === void 0 && (this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0()), this.baseCanBeBlinded);
	}
	mulSecret(e, t, n, r) {
		return this.shouldBlind(e, n) ? this.mulCTBlinded(e, t, r) : this.mulCT(e, t, r);
	}
	mulUnsafe(e, t, n) {
		if (this.assertPoint(e), !iy(t)) throw Error("invalid scalar");
		let r = rb(e);
		if (r === 1 || t >= this.Point.Fn.ORDER) return lb(this.Point, [e], [t], !0);
		let i = this.getWnafPrecomputes(r, e, this.bits, n);
		return this.wnafCachedCT(i, t).p;
	}
	setWindowSize(e, t) {
		this.assertPoint(e), Zy(t, this.bits), Qy((Math.ceil((this.bits + Ky) / t) + 1) * 2 ** (t - 1), this.Point.Fp.BYTES), nb.set(e, t), this.wnafPrecomputes.delete(e);
	}
	hasWindowSize(e) {
		return rb(e) !== 1;
	}
};
function lb(e, t, n, r = !1) {
	if (Yy(e), eb(t, e), Jv(r, "allowOversized"), tb(n, e.Fn, r ? e.Fn.ORDER ** Wy : void 0), t.length !== n.length) throw Error("arrays of points and scalars must have equal length");
	let i = t.map((e) => ib(e, 4)), a = n.map((e) => ab(e, 4));
	return sb(e.ZERO, i, a);
}
function ub(e, t, n) {
	if (t) {
		if (t.ORDER !== e) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
		return My(t), t;
	}
	return Ry(e, { isLE: n });
}
function db(e, t, n = {}, r) {
	if (e !== "weierstrass" && e !== "edwards") throw Error("expected curve type \"weierstrass\" or \"edwards\"");
	if (r === void 0 && (r = e === "edwards"), !t || typeof t != "object") throw Error(`expected valid ${e} CURVE object`);
	ly(n);
	for (let e of [
		"p",
		"n",
		"h"
	]) {
		let n = t[e];
		if (!(iy(n) && n !== Hy)) throw Error(`CURVE.${e} must be positive bigint`);
	}
	let i = ub(t.p, n.Fp, r), a = ub(t.n, n.Fn, r), o = [
		"Gx",
		"Gy",
		"a",
		e === "weierstrass" ? "b" : "d"
	];
	for (let e of o) if (!i.isValid(t[e])) throw Error(`CURVE.${e} must be valid field element of CURVE.Fp`);
	return t = Object.freeze(Object.assign({}, t)), {
		CURVE: t,
		Fp: i,
		Fn: a
	};
}
function fb(e, t) {
	return function(n) {
		let r = e(n);
		return {
			secretKey: r,
			publicKey: t(r)
		};
	};
}
// node_modules/.pnpm/@noble+curves@2.4.0/node_modules/@noble/curves/abstract/weierstrass.js
var pb = (e, t) => (e + (e >= 0 ? t : -t) / _b) / t;
function mb(e, t, n) {
	oy("scalar", e, hb, n);
	let [[r, i], [a, o]] = t, s = pb(o * e, n), c = pb(-i * e, n), l = e - s * r - c * a, u = -s * i - c * o, d = l < hb, f = u < hb;
	d && (l = -l), f && (u = -u);
	let p = cy(Math.ceil(sy(n) / 2)) + gb;
	if (l < hb || l >= p || u < hb || u >= p) throw Error("splitScalar (endomorphism): failed for k");
	return {
		k1neg: d,
		k1: l,
		k2neg: f,
		k2: u
	};
}
var hb = /* @__PURE__ */ BigInt(0), gb = /* @__PURE__ */ BigInt(1), _b = /* @__PURE__ */ BigInt(2), vb = /* @__PURE__ */ BigInt(3), yb = /* @__PURE__ */ BigInt(4);
function bb(e, t = {}) {
	let n = db("weierstrass", e, t), r = n.Fp, i = n.Fn, a = n.CURVE, { h: o, n: s } = a;
	ly(t, {}, {
		allowInfinityPoint: "boolean",
		clearCofactor: "function",
		isTorsionFree: "function",
		fromBytes: "function",
		toBytes: "function",
		endo: "object",
		randomBytes: "function"
	});
	let { endo: c, allowInfinityPoint: l, clearCofactor: u, isTorsionFree: d, fromBytes: f, toBytes: p } = t, m = t.randomBytes === void 0 ? Wv : t.randomBytes;
	if (c && (!r.is0(a.a) || typeof c.beta != "bigint" || !Array.isArray(c.basises))) throw Error("invalid endo: expected \"beta\": bigint and \"basises\": array");
	let h = c ? {
		beta: c.beta,
		basises: c.basises.map((e) => [...e])
	} : void 0, g = Sb(r, i);
	function ee() {
		if (!r.isOdd) throw Error("compression is not supported: Field does not have .isOdd()");
	}
	function te(e, t, n) {
		if (t.is0()) {
			if (!l) throw Error("bad point: ZERO");
			return Uint8Array.of(0);
		}
		let { x: i, y: a } = t.toAffine(), o = r.toBytes(i);
		return Jv(n, "isCompressed"), n ? (ee(), Vv(xb(!r.isOdd(a)), o)) : Vv(Uint8Array.of(4), o, r.toBytes(a));
	}
	function ne(e) {
		Z(e, void 0, "Point");
		let { publicKey: t, publicKeyUncompressed: n } = g, i = e.length, a = e[0], o = e.subarray(1);
		if (l && i === 1 && a === 0) return {
			x: r.ZERO,
			y: r.ZERO
		};
		if (i === t && (a === 2 || a === 3)) {
			let e = r.fromBytes(o);
			if (!r.isValid(e)) throw Error("bad point: is not on curve, wrong x");
			let t = se(e), n;
			try {
				n = r.sqrt(t);
			} catch (e) {
				let t = e instanceof Error ? ": " + e.message : "";
				throw Error("bad point: is not on curve, sqrt error" + t);
			}
			ee();
			let i = r.isOdd(n);
			return (a & 1) == 1 !== i && (n = r.neg(n)), {
				x: e,
				y: n
			};
		}
		if (i === n && a === 4) {
			let e = r.BYTES, t = r.fromBytes(o.subarray(0, e)), n = r.fromBytes(o.subarray(e, e * 2));
			if (!ce(t, n)) throw Error("bad point: is not on curve");
			return {
				x: t,
				y: n
			};
		}
		throw Error(`bad point: got length ${i}, expected compressed=${t} or uncompressed=${n}`);
	}
	let re = p === void 0 ? te : p, ie = f === void 0 ? ne : f, ae = r.mul(a.b, vb), oe = r.is0(a.a) ? (e) => r.ZERO : (e) => r.mul(a.a, e);
	function se(e) {
		let t = r.sqr(e), n = r.mul(t, e);
		return r.add(r.add(n, r.mul(e, a.a)), a.b);
	}
	function ce(e, t) {
		let n = r.sqr(t), i = se(e);
		return r.eql(n, i);
	}
	if (!ce(a.Gx, a.Gy)) throw Error("bad curve params: generator point");
	let le = r.mul(r.pow(a.a, vb), yb), ue = r.mul(r.sqr(a.b), BigInt(27));
	if (r.is0(r.add(le, ue))) throw Error("bad curve params: a or b");
	function de(e, t, n = !1) {
		if (!r.isValid(t) || n && r.is0(t)) throw Error(`bad point coordinate ${e}`);
		return typeof t == "object" && t ? r.create(t) : t;
	}
	function fe(e) {
		if (!(e instanceof _)) throw Error("Weierstrass Point expected");
	}
	function pe(e) {
		if (!h || !h.basises) throw Error("no endo");
		return mb(e, h.basises, i.ORDER);
	}
	function me(e, t, n, a) {
		if (!i.isValid(a)) throw RangeError("invalid scalar: out of range");
		if (h) {
			let { k1neg: i, k1: o, k2neg: s, k2: c } = pe(a), l = new _(r.mul(n.X, h.beta), n.Y, n.Z);
			e.push(i ? n.negate() : n, s ? l.negate() : l), t.push(o, c);
		} else e.push(n), t.push(a);
	}
	let he = /* @__PURE__ */ new WeakSet();
	class _ {
		static BASE = new _(a.Gx, a.Gy, r.ONE);
		static ZERO = new _(r.ZERO, r.ONE, r.ZERO);
		static Fp = r;
		static Fn = i;
		X;
		Y;
		Z;
		constructor(e, t, n) {
			this.X = de("x", e), this.Y = de("y", t, !0), this.Z = de("z", n), Object.freeze(this);
		}
		static CURVE() {
			return a;
		}
		static fromAffine(e) {
			let { x: t, y: n } = e || {};
			if (!e || !r.isValid(t) || !r.isValid(n)) throw Error("invalid affine point");
			if (e instanceof _) throw Error("projective point not allowed");
			return r.is0(t) && r.is0(n) ? _.ZERO : new _(t, n, r.ONE);
		}
		static fromBytes(e) {
			let t = _.fromAffine(ie(Z(e, void 0, "point")));
			return t.assertValidity(), t;
		}
		static fromHex(e) {
			return _.fromBytes(Hv(e));
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		precompute(e = 6, t = !0) {
			return _e.setWindowSize(this, e), t || this.multiply(vb), this;
		}
		assertValidity() {
			let e = this;
			if (e.is0()) {
				if (l && r.is0(e.X) && r.eql(e.Y, r.ONE) && r.is0(e.Z)) return;
				throw Error("bad point: ZERO");
			}
			if (he.has(e)) return;
			let { x: t, y: n } = e.toAffine();
			if (!r.isValid(t) || !r.isValid(n)) throw Error("bad point: x or y not field elements");
			if (!ce(t, n)) throw Error("bad point: equation left != right");
			if (!e.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
			he.add(e);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (!r.isOdd) throw Error("Field doesn't support isOdd");
			return !r.isOdd(e);
		}
		equals(e) {
			fe(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.eql(r.mul(t, s), r.mul(a, i)), l = r.eql(r.mul(n, s), r.mul(o, i));
			return c && l;
		}
		negate() {
			return new _(this.X, r.neg(this.Y), this.Z);
		}
		double() {
			let { X: e, Y: t, Z: n } = this, i = r.ZERO, a = r.ZERO, o = r.ZERO, s = r.mul(e, e), c = r.mul(t, t), l = r.mul(n, n), u = r.mul(e, t);
			return u = r.add(u, u), o = r.mul(e, n), o = r.add(o, o), i = oe(o), a = r.mul(ae, l), a = r.add(i, a), i = r.sub(c, a), a = r.add(c, a), a = r.mul(i, a), i = r.mul(u, i), o = r.mul(ae, o), l = oe(l), u = r.sub(s, l), u = oe(u), u = r.add(u, o), o = r.add(s, s), s = r.add(o, s), s = r.add(s, l), s = r.mul(s, u), a = r.add(a, s), l = r.mul(t, n), l = r.add(l, l), s = r.mul(l, u), i = r.sub(i, s), o = r.mul(l, c), o = r.add(o, o), o = r.add(o, o), new _(i, a, o);
		}
		add(e) {
			fe(e);
			let { X: t, Y: n, Z: i } = this, { X: a, Y: o, Z: s } = e, c = r.ZERO, l = r.ZERO, u = r.ZERO, d = r.mul(t, a), f = r.mul(n, o), p = r.mul(i, s), m = r.add(t, n), h = r.add(a, o);
			m = r.mul(m, h), h = r.add(d, f), m = r.sub(m, h), h = r.add(t, i);
			let g = r.add(a, s);
			return h = r.mul(h, g), g = r.add(d, p), h = r.sub(h, g), g = r.add(n, i), c = r.add(o, s), g = r.mul(g, c), c = r.add(f, p), g = r.sub(g, c), u = oe(h), c = r.mul(ae, p), u = r.add(c, u), c = r.sub(f, u), u = r.add(f, u), l = r.mul(c, u), f = r.add(d, d), f = r.add(f, d), p = oe(p), h = r.mul(ae, h), f = r.add(f, p), p = r.sub(d, p), p = oe(p), h = r.add(h, p), d = r.mul(f, h), l = r.add(l, d), d = r.mul(g, h), c = r.mul(m, c), c = r.sub(c, d), d = r.mul(m, f), u = r.mul(g, u), u = r.add(u, d), new _(c, l, u);
		}
		subtract(e) {
			return fe(e), this.add(e.negate());
		}
		is0() {
			return this.equals(_.ZERO);
		}
		multiply(e) {
			if (!i.isValidNot0(e)) throw RangeError("invalid scalar: out of range");
			let { p: t, f: n } = _e.mulSecret(this, e, o, ge);
			return ge([t, n])[0];
		}
		multiplyUnsafe(e) {
			let t = this, n = e;
			if (!i.isValid(n)) throw RangeError("invalid scalar: out of range");
			if (n === hb || t.is0()) return _.ZERO;
			if (n === gb) return t;
			if (_e.hasWindowSize(this)) return _e.mulUnsafe(t, n, ge);
			let r = [], a = [];
			return me(r, a, t, n), lb(_, r, a);
		}
		mulAddUnsafe(e, t, n) {
			fe(t);
			let r = [], i = [];
			return me(r, i, this, e), me(r, i, t, n), lb(_, r, i);
		}
		toAffine(e) {
			let t = this, n = e;
			if (n != null && !r.isValid(n)) throw RangeError("\"invertedZ\" expected valid field element");
			let { X: i, Y: a, Z: o } = t;
			if (r.eql(o, r.ONE)) return {
				x: i,
				y: a
			};
			let s = t.is0();
			n ??= s ? r.ONE : r.inv(o);
			let c = r.mul(i, n), l = r.mul(a, n), u = r.mul(o, n);
			if (s) return {
				x: r.ZERO,
				y: r.ZERO
			};
			if (!r.eql(u, r.ONE)) throw Error("invZ was invalid");
			return {
				x: c,
				y: l
			};
		}
		isTorsionFree() {
			return o === gb ? !0 : d ? d(_, this) : _e.mulUnsafe(this, s).is0();
		}
		clearCofactor() {
			return o === gb ? this : u ? u(_, this) : this.multiplyUnsafe(o);
		}
		isSmallOrder() {
			return o === gb ? this.is0() : this.clearCofactor().is0();
		}
		toBytes(e = !0) {
			return Jv(e, "isCompressed"), this.assertValidity(), re(_, this, e);
		}
		toHex(e = !0) {
			return Bv(this.toBytes(e));
		}
		toString() {
			return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
		}
	}
	let ge = (e) => Xy(_, e), _e = new cb(_, m);
	return _e.bits >= 6 && _.BASE.precompute(6), Object.freeze(_.prototype), Object.freeze(_), _;
}
function xb(e) {
	return Uint8Array.of(e ? 2 : 3);
}
function Sb(e, t) {
	return {
		secretKey: t.BYTES,
		publicKey: 1 + e.BYTES,
		publicKeyUncompressed: 1 + 2 * e.BYTES,
		publicKeyHasPrefix: !0,
		signature: 2 * t.BYTES
	};
}
// node_modules/.pnpm/@noble+curves@2.4.0/node_modules/@noble/curves/secp256k1.js
var Cb = {
	p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
	n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
	h: BigInt(1),
	a: BigInt(0),
	b: BigInt(7),
	Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
	Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
}, wb = {
	beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
	basises: [[BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")], [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]
}, Tb = /* @__PURE__ */ BigInt(0), Eb = /* @__PURE__ */ BigInt(2);
function Db(e) {
	let t = Cb.p, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = Sy(Sy(Sy(u, n, t) * u % t, n, t) * u % t, Eb, t) * l % t, f = Sy(d, i, t) * d % t, p = Sy(f, a, t) * f % t, m = Sy(p, s, t) * p % t, h = Sy(Sy(Sy(Sy(Sy(Sy(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, Eb, t);
	if (!Ob.eql(Ob.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
var Ob = /* @__PURE__ */ Ry(Cb.p, { sqrt: Db }), kb = /* @__PURE__ */ bb(Cb, {
	Fp: Ob,
	endo: wb
}), Ab = Object.create(null);
function jb(e, ...t) {
	let n = Ab[e];
	if (n === void 0) {
		let t = Fv(ry(e));
		n = Vv(t, t), Ab[e] = n;
	}
	return Fv(Vv(n, ...t));
}
var Mb = (e) => e.toBytes(!0).slice(1), Nb = ({ x: e }) => Ob.toBytes(e), Pb = (e) => !Ob.isOdd(e);
function Fb(e) {
	let { Fn: t, BASE: n } = kb, r = t.fromBytes(Z(e, 32, "secretKey")), i = n.multiply(r).toAffine();
	return {
		scalar: Pb(i.y) ? r : t.neg(r),
		bytes: Nb(i)
	};
}
function Ib(e) {
	let t = Ob;
	if (!t.isValidNot0(e)) throw Error("invalid x: Fail if x ≥ p");
	let n = t.sqr(e), r = t.add(t.mulN(n, e), BigInt(7)), i = t.sqrt(r);
	Pb(i) || (i = t.neg(i));
	let a = kb.fromAffine({
		x: e,
		y: i
	});
	return a.assertValidity(), a;
}
var Lb = Qv;
function Rb(...e) {
	return kb.Fn.create(Lb(jb("BIP0340/challenge", ...e)));
}
function zb(e) {
	return Fb(e).bytes;
}
function Bb(e, t, n = Tv(32)) {
	let { Fn: r, BASE: i } = kb, a = ny(Z(e, void 0, "message")), { bytes: o, scalar: s } = Fb(t), c = Z(n, 32, "auxRand"), l = jb("BIP0340/nonce", r.toBytes(s ^ Lb(jb("BIP0340/aux", c))), o, a), u = r.create(Lb(l));
	if (u === Tb) throw Error("sign failed: k is zero");
	let d = i.multiply(u).toAffine(), f = Pb(d.y) ? u : r.neg(u), p = Nb(d), m = Rb(p, o, a), h = /* @__PURE__ */ new Uint8Array(64);
	if (h.set(p, 0), h.set(r.toBytes(r.create(f + m * s)), 32), !Vb(h, a, o)) throw Error("sign: Invalid signature produced");
	return h;
}
function Vb(e, t, n) {
	let { Fp: r, Fn: i, BASE: a } = kb, o = Z(e, 64, "signature"), s = Z(t, void 0, "message"), c = Z(n, 32, "publicKey");
	try {
		let e = Ib(Lb(c)), t = o.subarray(0, 32), n = Lb(t);
		if (!r.isValidNot0(n)) return !1;
		let l = Lb(o.subarray(32, 64));
		if (!i.isValidNot0(l)) return !1;
		let u = Rb(t, Mb(e), s), d = a.mulAddUnsafe(l, e, i.neg(u)), { x: f, y: p } = d.toAffine();
		return !(d.is0() || !Pb(p) || !r.eql(f, n));
	} catch {
		return !1;
	}
}
var Hb = /* @__PURE__ */ (() => {
	let e = (e) => (e = e === void 0 ? Tv(48) : e, Vy(Z(e, 48, "seed"), Cb.n));
	return Object.freeze({
		keygen: fb(e, zb),
		getPublicKey: zb,
		sign: Bb,
		verify: Vb,
		Point: kb,
		utils: Object.freeze({
			randomSecretKey: e,
			taggedHash: jb,
			lift_x: Ib,
			pointToBytes: Mb
		}),
		lengths: Object.freeze({
			secretKey: 32,
			publicKey: 32,
			publicKeyHasPrefix: !1,
			signature: 64,
			seed: 48
		})
	});
})();
// node_modules/.pnpm/viem@2.57.17_typescript@7.0.2_zod@4.4.3/node_modules/viem/_esm/utils/data/isHex.js
function Ub(e, { even: t = !1, strict: n = !0 } = {}) {
	return !e || typeof e != "string" || t && e.length % 2 != 0 ? !1 : n ? /^0x[0-9a-fA-F]*$/.test(e) : e.startsWith("0x");
}
var Wb = o((() => {}));
// node_modules/.pnpm/viem@2.57.17_typescript@7.0.2_zod@4.4.3/node_modules/viem/_esm/utils/data/size.js
function Gb(e) {
	return Ub(e, { strict: !1 }) ? Math.ceil((e.length - 2) / 2) : e.length;
}
var Kb = o((() => {
	Wb();
})), qb, Jb = o((() => {
	qb = "2.57.17";
}));
// node_modules/.pnpm/viem@2.57.17_typescript@7.0.2_zod@4.4.3/node_modules/viem/_esm/errors/base.js
function Yb(e, t) {
	return t?.(e) ? e : e && typeof e == "object" && "cause" in e && e.cause !== void 0 ? Yb(e.cause, t) : t ? null : e;
}
var Xb, Zb, Qb = o((() => {
	Jb(), Xb = {
		getDocsUrl: ({ docsBaseUrl: e, docsPath: t = "", docsSlug: n }) => t ? `${e ?? "https://viem.sh"}${t}${n ? `#${n}` : ""}` : void 0,
		version: `viem@${qb}`
	}, Zb = class e extends Error {
		constructor(t, n = {}) {
			let r = n.cause instanceof e ? n.cause.details : n.cause?.message ? n.cause.message : n.details, i = n.cause instanceof e && n.cause.docsPath || n.docsPath, a = Xb.getDocsUrl?.({
				...n,
				docsPath: i
			}), o = [
				t || "An error occurred.",
				"",
				...n.metaMessages ? [...n.metaMessages, ""] : [],
				...a ? [`Docs: ${a}`] : [],
				...r ? [`Details: ${r}`] : [],
				...Xb.version ? [`Version: ${Xb.version}`] : []
			].join("\n");
			super(o, n.cause ? { cause: n.cause } : void 0), Object.defineProperty(this, "details", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "docsPath", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "metaMessages", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "shortMessage", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "version", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "BaseError"
			}), this.details = r, this.docsPath = i, this.metaMessages = n.metaMessages, this.name = n.name ?? this.name, this.shortMessage = t, this.version = qb;
		}
		walk(e) {
			return Yb(this, e);
		}
	};
})), $b, ex = o((() => {
	Qb(), $b = class extends Zb {
		constructor({ size: e, targetSize: t, type: n }) {
			super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (${e}) exceeds padding size (${t}).`, { name: "SizeExceedsPaddingSizeError" });
		}
	};
}));
// node_modules/.pnpm/viem@2.57.17_typescript@7.0.2_zod@4.4.3/node_modules/viem/_esm/utils/data/pad.js
function tx(e, { dir: t, size: n = 32 } = {}) {
	return typeof e == "string" ? nx(e, {
		dir: t,
		size: n
	}) : rx(e, {
		dir: t,
		size: n
	});
}
function nx(e, { dir: t, size: n = 32 } = {}) {
	if (n === null) return e;
	let r = e.replace("0x", "");
	if (r.length > n * 2) throw new $b({
		size: Math.ceil(r.length / 2),
		targetSize: n,
		type: "hex"
	});
	return `0x${r[t === "right" ? "padEnd" : "padStart"](n * 2, "0")}`;
}
function rx(e, { dir: t, size: n = 32 } = {}) {
	if (n === null) return e;
	if (e.length > n) throw new $b({
		size: e.length,
		targetSize: n,
		type: "bytes"
	});
	let r = new Uint8Array(n);
	for (let i = 0; i < n; i++) {
		let a = t === "right";
		r[a ? i : n - i - 1] = e[a ? i : e.length - i - 1];
	}
	return r;
}
var ix = o((() => {
	ex();
})), ax, ox, sx = o((() => {
	Qb(), ax = class extends Zb {
		constructor({ max: e, min: t, signed: n, size: r, value: i }) {
			super(`Number "${i}" is not in safe ${r ? `${r * 8}-bit ${n ? "signed" : "unsigned"} ` : ""}integer range ${e ? `(${t} to ${e})` : `(above ${t})`}`, { name: "IntegerOutOfRangeError" });
		}
	}, ox = class extends Zb {
		constructor({ givenSize: e, maxSize: t }) {
			super(`Size cannot exceed ${t} bytes. Given size: ${e} bytes.`, { name: "SizeOverflowError" });
		}
	};
}));
// node_modules/.pnpm/viem@2.57.17_typescript@7.0.2_zod@4.4.3/node_modules/viem/_esm/utils/encoding/fromHex.js
function cx(e, { size: t }) {
	if (Gb(e) > t) throw new ox({
		givenSize: Gb(e),
		maxSize: t
	});
}
var lx = o((() => {
	sx(), Kb();
}));
// node_modules/.pnpm/viem@2.57.17_typescript@7.0.2_zod@4.4.3/node_modules/viem/_esm/utils/encoding/toHex.js
function ux(e, t = {}) {
	return typeof e == "number" || typeof e == "bigint" ? px(e, t) : typeof e == "string" ? mx(e, t) : typeof e == "boolean" ? dx(e, t) : fx(e, t);
}
function dx(e, t = {}) {
	let n = `0x${Number(e)}`;
	return typeof t.size == "number" ? (cx(n, { size: t.size }), tx(n, { size: t.size })) : n;
}
function fx(e, t = {}) {
	let n = "";
	for (let t = 0; t < e.length; t++) n += hx[e[t]];
	let r = `0x${n}`;
	return typeof t.size == "number" ? (cx(r, { size: t.size }), tx(r, {
		dir: "right",
		size: t.size
	})) : r;
}
function px(e, t = {}) {
	let { signed: n, size: r } = t, i = BigInt(e), a;
	r ? a = n ? (1n << BigInt(r) * 8n - 1n) - 1n : 2n ** (BigInt(r) * 8n) - 1n : typeof e == "number" && (a = BigInt(2 ** 53 - 1));
	let o = typeof a == "bigint" && n ? -a - 1n : 0;
	if (a && i > a || i < o) {
		let t = typeof e == "bigint" ? "n" : "";
		throw new ax({
			max: a ? `${a}${t}` : void 0,
			min: `${o}${t}`,
			signed: n,
			size: r,
			value: `${e}${t}`
		});
	}
	let s = `0x${(n && i < 0 ? (1n << BigInt(r * 8)) + BigInt(i) : i).toString(16)}`;
	return r ? tx(s, { size: r }) : s;
}
function mx(e, t = {}) {
	return fx(gx.encode(e), t);
}
var hx, gx, _x = o((() => {
	sx(), ix(), lx(), hx = /*#__PURE__*/ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0")), gx = /*#__PURE__*/ new TextEncoder();
}));
// node_modules/.pnpm/viem@2.57.17_typescript@7.0.2_zod@4.4.3/node_modules/viem/_esm/utils/encoding/toBytes.js
function vx(e, t = {}) {
	return typeof e == "number" || typeof e == "bigint" ? Sx(e, t) : typeof e == "boolean" ? yx(e, t) : Ub(e) ? xx(e, t) : Cx(e, t);
}
function yx(e, t = {}) {
	let n = /* @__PURE__ */ new Uint8Array(1);
	return n[0] = Number(e), typeof t.size == "number" ? (cx(n, { size: t.size }), tx(n, { size: t.size })) : n;
}
function bx(e) {
	if (e >= Tx.zero && e <= Tx.nine) return e - Tx.zero;
	if (e >= Tx.A && e <= Tx.F) return e - (Tx.A - 10);
	if (e >= Tx.a && e <= Tx.f) return e - (Tx.a - 10);
}
function xx(e, t = {}) {
	let n = e;
	t.size && (cx(n, { size: t.size }), n = tx(n, {
		dir: "right",
		size: t.size
	}));
	let r = n.slice(2);
	r.length % 2 && (r = `0${r}`);
	let i = r.length / 2, a = new Uint8Array(i);
	for (let e = 0, t = 0; e < i; e++) {
		let n = bx(r.charCodeAt(t++)), i = bx(r.charCodeAt(t++));
		if (n === void 0 || i === void 0) throw new Zb(`Invalid byte sequence ("${r[t - 2]}${r[t - 1]}" in "${r}").`);
		a[e] = n * 16 + i;
	}
	return a;
}
function Sx(e, t) {
	return xx(px(e, t));
}
function Cx(e, t = {}) {
	let n = wx.encode(e);
	return typeof t.size == "number" ? (cx(n, { size: t.size }), tx(n, {
		dir: "right",
		size: t.size
	})) : n;
}
var wx, Tx, Ex = o((() => {
	Qb(), Wb(), ix(), lx(), _x(), wx = /*#__PURE__*/ new TextEncoder(), Tx = {
		zero: 48,
		nine: 57,
		A: 65,
		F: 70,
		a: 97,
		f: 102
	};
}));
// node_modules/.pnpm/@noble+hashes@1.8.0/node_modules/@noble/hashes/esm/utils.js
function Dx(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Ox(e, ...t) {
	if (!Dx(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function kx(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function Ax(e, t) {
	Ox(e);
	let n = t.outputLen;
	if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
}
function jx(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function Mx(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function Nx(e, t) {
	return e << 32 - t | e >>> t;
}
function Px(e) {
	if (typeof e != "string") throw Error("string expected");
	return new Uint8Array(new TextEncoder().encode(e));
}
function Fx(e) {
	return typeof e == "string" && (e = Px(e)), Ox(e), e;
}
function Ix(e) {
	let t = (t) => e().update(Fx(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
var Lx, Rx = o((() => {
	Lx = class {};
}));
// node_modules/.pnpm/@noble+hashes@1.8.0/node_modules/@noble/hashes/esm/_md.js
function zx(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(4294967295), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
function Bx(e, t, n) {
	return e & t ^ ~e & n;
}
function Vx(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var Hx, Ux, Wx = o((() => {
	Rx(), Hx = class extends Lx {
		constructor(e, t, n, r) {
			super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = Mx(this.buffer);
		}
		update(e) {
			kx(this), e = Fx(e), Ox(e);
			let { view: t, buffer: n, blockLen: r } = this, i = e.length;
			for (let a = 0; a < i;) {
				let o = Math.min(r - this.pos, i - a);
				if (o === r) {
					let t = Mx(e);
					for (; r <= i - a; a += r) this.process(t, a);
				} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
			}
			return this.length += e.length, this.roundClean(), this;
		}
		digestInto(e) {
			kx(this), Ax(e, this), this.finished = !0;
			let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
			t[a++] = 128, jx(this.buffer.subarray(a)), this.padOffset > r - a && (this.process(n, 0), a = 0);
			for (let e = a; e < r; e++) t[e] = 0;
			zx(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
			let o = Mx(e), s = this.outputLen;
			if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
			let c = s / 4, l = this.get();
			if (c > l.length) throw Error("_sha2: outputLen bigger than state");
			for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
		}
		digest() {
			let { buffer: e, outputLen: t } = this;
			this.digestInto(e);
			let n = e.slice(0, t);
			return this.destroy(), n;
		}
		_cloneInto(e) {
			e ||= new this.constructor(), e.set(...this.get());
			let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
			return e.destroyed = a, e.finished = i, e.length = r, e.pos = o, r % t && e.buffer.set(n), e;
		}
		clone() {
			return this._cloneInto();
		}
	}, Ux = /* @__PURE__ */ Uint32Array.from([
		1779033703,
		3144134277,
		1013904242,
		2773480762,
		1359893119,
		2600822924,
		528734635,
		1541459225
	]);
})), Gx, Kx, qx, Jx;
// node_modules/.pnpm/@noble+hashes@1.8.0/node_modules/@noble/hashes/esm/sha256.js
o((() => {
	Wx(), Rx(), Gx = /* @__PURE__ */ Uint32Array.from([
		1116352408,
		1899447441,
		3049323471,
		3921009573,
		961987163,
		1508970993,
		2453635748,
		2870763221,
		3624381080,
		310598401,
		607225278,
		1426881987,
		1925078388,
		2162078206,
		2614888103,
		3248222580,
		3835390401,
		4022224774,
		264347078,
		604807628,
		770255983,
		1249150122,
		1555081692,
		1996064986,
		2554220882,
		2821834349,
		2952996808,
		3210313671,
		3336571891,
		3584528711,
		113926993,
		338241895,
		666307205,
		773529912,
		1294757372,
		1396182291,
		1695183700,
		1986661051,
		2177026350,
		2456956037,
		2730485921,
		2820302411,
		3259730800,
		3345764771,
		3516065817,
		3600352804,
		4094571909,
		275423344,
		430227734,
		506948616,
		659060556,
		883997877,
		958139571,
		1322822218,
		1537002063,
		1747873779,
		1955562222,
		2024104815,
		2227730452,
		2361852424,
		2428436474,
		2756734187,
		3204031479,
		3329325298
	]), Kx = /* @__PURE__ */ new Uint32Array(64), qx = class extends Hx {
		constructor(e = 32) {
			super(64, e, 8, !1), this.A = Ux[0] | 0, this.B = Ux[1] | 0, this.C = Ux[2] | 0, this.D = Ux[3] | 0, this.E = Ux[4] | 0, this.F = Ux[5] | 0, this.G = Ux[6] | 0, this.H = Ux[7] | 0;
		}
		get() {
			let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
			return [
				e,
				t,
				n,
				r,
				i,
				a,
				o,
				s
			];
		}
		set(e, t, n, r, i, a, o, s) {
			this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
		}
		process(e, t) {
			for (let n = 0; n < 16; n++, t += 4) Kx[n] = e.getUint32(t, !1);
			for (let e = 16; e < 64; e++) {
				let t = Kx[e - 15], n = Kx[e - 2], r = Nx(t, 7) ^ Nx(t, 18) ^ t >>> 3, i = Nx(n, 17) ^ Nx(n, 19) ^ n >>> 10;
				Kx[e] = i + Kx[e - 7] + r + Kx[e - 16] | 0;
			}
			let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
			for (let e = 0; e < 64; e++) {
				let t = Nx(o, 6) ^ Nx(o, 11) ^ Nx(o, 25), u = l + t + Bx(o, s, c) + Gx[e] + Kx[e] | 0, d = (Nx(n, 2) ^ Nx(n, 13) ^ Nx(n, 22)) + Vx(n, r, i) | 0;
				l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
			}
			n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
		}
		roundClean() {
			jx(Kx);
		}
		destroy() {
			this.set(0, 0, 0, 0, 0, 0, 0, 0), jx(this.buffer);
		}
	}, Jx = /* @__PURE__ */ Ix(() => new qx());
}))();
var Yx = Jx;
Wb(), Ex(), _x();
function Xx(e, t) {
	let n = t || "hex", r = Yx(Ub(e, { strict: !1 }) ? vx(e) : e);
	return n === "bytes" ? r : ux(r);
}
// src/verify.ts
Ex();
var Zx = (e) => xx(`0x${e}`), Qx = (e) => Cx(e);
function $x(e) {
	return Xx(Qx(JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]))).slice(2);
}
function eS(e) {
	let t = $x(e) === e.id, n = !1;
	try {
		n = t && Hb.verify(Zx(e.sig), Zx(e.id), Zx(e.pubkey));
	} catch {
		n = !1;
	}
	return {
		id: e.id,
		idMatches: t,
		signatureValid: n
	};
}
// src/ui/VaultPanel.tsx
function tS(e) {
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
var nS = !1;
function rS(e) {
	let t = e.react;
	return function({ channelContext: n }) {
		let [r, i] = t.useState(!1), [a, o] = t.useState(""), [s, c] = t.useState(""), [l, u] = t.useState(!0), [d, f] = t.useState(nS), [p, m] = t.useState(null), h = d ? "calibration" : "mainnet", g = (e) => o((t) => t + e), ee = (e) => async () => {
			i(!0), o("");
			try {
				await e();
			} catch (e) {
				g(`\nFAILED: ${e instanceof Error ? e.message : String(e)}\n`);
			} finally {
				i(!1);
			}
		}, te = ee(async () => {
			let t = e.relay?.snapshot?.()?.session;
			if (!n || !t) throw Error("Open Filecoin Vault from a channel to archive it.");
			let { channelId: r } = n, { stored: i, coverage: a } = await Q_({
				host: e.host,
				session: t,
				channelId: r,
				encrypt: l,
				network: h,
				log: g
			}), o = {
				channelId: r,
				coverage: a,
				upload: i
			};
			c(ev(o));
			try {
				await nv(e, o), g("\nARCHIVED. The receipt is posted in the channel.\n");
			} catch (e) {
				g(`\nARCHIVED, but the receipt could not be posted (${e instanceof Error ? e.message : String(e)}). Copy it from the box below and keep it: Restore needs it.\n`);
			}
			h !== "mainnet" && g(`\n${z_}\n`);
		}), ne = ee(async () => {
			let t = tv(s);
			await K_(e.host, t.network === "calibration" ? "calibration" : "mainnet"), m(null);
			let { bytes: n, name: r, matched: i, read: a } = await X_(e.host, t, g);
			g(`\nRESTORED. ${n.length} bytes, ${i} matches the receipt.\nSaved as ${B_}/${r}\n`);
			let o = L_(new TextDecoder().decode(await a("events.ndjson"))).map((e) => {
				let t = eS(e);
				return {
					event: e,
					signed: t.idMatches && t.signatureValid
				};
			}), c = o.filter((e) => e.signed).length;
			g(`${c} of ${o.length} messages carry a valid signature from their author.\n`), !t.encrypted && await a("transcript.html").then(() => !0, () => !1) && g(`To read it outside Buzz, open ${B_}/${r}/transcript.html\n`), m(o);
		});
		return /* @__PURE__ */ t.createElement("section", { style: {
			display: "flex",
			flexDirection: "column",
			gap: "var(--space-2)",
			padding: "var(--space-panel-inset)"
		} }, d && /* @__PURE__ */ t.createElement("p", { role: "alert" }, /* @__PURE__ */ t.createElement("strong", null, "TEST MODE."), " Archives go to the Calibration test network and are not permanent storage. Use mainnet for anything you want to keep. This turns off when Buzz restarts.", " ", /* @__PURE__ */ t.createElement("button", {
			type: "button",
			disabled: r,
			onClick: () => f(nS = !1)
		}, "Switch to mainnet")), /* @__PURE__ */ t.createElement("p", null, "Saves this channel's messages and attachments as one archive on Filecoin ", h, ", paid for by your own filecoin-pin login, and posts a receipt here."), /* @__PURE__ */ t.createElement("label", null, /* @__PURE__ */ t.createElement("input", {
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
			onClick: te
		}, "Archive", n ? ` #${n.channelName}` : ""), /* @__PURE__ */ t.createElement("label", { htmlFor: "vault-receipt" }, "Receipt to restore"), /* @__PURE__ */ t.createElement("textarea", {
			id: "vault-receipt",
			rows: 6,
			value: s,
			placeholder: "Paste a Filecoin Vault receipt from the channel",
			onChange: (e) => c(e.target.value)
		}), /* @__PURE__ */ t.createElement("button", {
			type: "button",
			disabled: r || !s.trim(),
			onClick: ne
		}, "Restore"), /* @__PURE__ */ t.createElement("details", null, /* @__PURE__ */ t.createElement("summary", null, "Advanced"), /* @__PURE__ */ t.createElement("label", null, /* @__PURE__ */ t.createElement("input", {
			type: "checkbox",
			checked: d,
			disabled: r,
			onChange: (e) => f(nS = e.target.checked)
		}), " ", "Use Calibration test network")), /* @__PURE__ */ t.createElement("pre", {
			"aria-live": "polite",
			style: {
				whiteSpace: "pre-wrap",
				userSelect: "text"
			}
		}, a), p && /* @__PURE__ */ t.createElement("section", {
			"aria-label": "Restored messages",
			style: { userSelect: "text" }
		}, p.map(({ event: e, signed: n }) => /* @__PURE__ */ t.createElement("article", { key: e.id }, /* @__PURE__ */ t.createElement("strong", { title: e.pubkey }, T_(e.pubkey)), " ", /* @__PURE__ */ t.createElement("small", null, E_(e.created_at)), !n && /* @__PURE__ */ t.createElement("small", null, " SIGNATURE NOT VALID"), /* @__PURE__ */ t.createElement("p", { style: { whiteSpace: "pre-wrap" } }, e.content), D_(e).map((e) => /* @__PURE__ */ t.createElement("p", { key: e.sha256 }, "Attachment: ", e.name ?? e.sha256))))));
	};
}
// src/index.tsx
var iS = [
	"react",
	"panels",
	"host",
	"relay"
];
function aS(e) {
	e.panels.register({
		id: "buzz-vault",
		title: "Filecoin Vault",
		matches: (e) => e.startsWith("buzz://vault") || e === "vault",
		channelPlacement: "side",
		channelLauncher: tS(e),
		component: rS(e)
	});
}
export { aS as apply, iS as inject };
