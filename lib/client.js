window.__ModuleLoader__.load({
	id: "dsh-background",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		let _deepseek_ai_dsh_client_runtime_client = require("@deepseek-ai/dsh-client-runtime/client");
		//#region ../node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
		function r(e) {
			var t, f, n = "";
			if ("string" == typeof e || "number" == typeof e) n += e;
			else if ("object" == typeof e) if (Array.isArray(e)) {
				var o = e.length;
				for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
			} else for (f in e) e[f] && (n && (n += " "), n += f);
			return n;
		}
		function clsx() {
			for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
			return n;
		}
		//#endregion
		//#region ../vendor/cosmokit/src/misc.ts
		/** Return true when a value is `null` or `undefined`. */
		function isNullable(value) {
			return value === null || value === void 0;
		}
		/** Return true for non-array object values. */
		function isPlainObject(data) {
			return data && typeof data === "object" && !Array.isArray(data);
		}
		/** Filter object entries and return a new object. */
		function filterKeys(object, filter) {
			return Object.fromEntries(Object.entries(object).filter(([key, value]) => filter(key, value)));
		}
		/** Map object values while preserving the original key set. */
		function mapValues(object, transform) {
			return Object.fromEntries(Object.entries(object).map(([key, value]) => [key, transform(value, key)]));
		}
		/** Pick selected keys from an object, optionally including `undefined` values. */
		function pick(source, keys, forced) {
			if (!keys) return { ...source };
			const result = {};
			for (const key of keys) if (forced || source[key] !== void 0) result[key] = source[key];
			return result;
		}
		//#endregion
		//#region ../vendor/cosmokit/src/types.ts
		/** Test values using `instanceof` with a `toStringTag` fallback. */
		function is(type, value) {
			if (arguments.length === 1) return (value) => is(type, value);
			return type in globalThis && value instanceof globalThis[type] || Object.prototype.toString.call(value).slice(8, -1) === type;
		}
		function isArrayBufferLike(value) {
			return is("ArrayBuffer", value) || is("SharedArrayBuffer", value);
		}
		function isArrayBufferSource(value) {
			return isArrayBufferLike(value) || ArrayBuffer.isView(value);
		}
		let Binary;
		(function(_Binary) {
			_Binary.is = isArrayBufferLike;
			_Binary.isSource = isArrayBufferSource;
			function fromSource(source) {
				if (ArrayBuffer.isView(source)) return source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength);
				else return source;
			}
			_Binary.fromSource = fromSource;
			function toBase64(source) {
				source = fromSource(source);
				if (typeof Buffer !== "undefined") return Buffer.from(source).toString("base64");
				let binary = "";
				const bytes = new Uint8Array(source);
				for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
				return btoa(binary);
			}
			_Binary.toBase64 = toBase64;
			function fromBase64(source) {
				if (typeof Buffer !== "undefined") return fromSource(Buffer.from(source, "base64"));
				return Uint8Array.from(atob(source), (c) => c.charCodeAt(0));
			}
			_Binary.fromBase64 = fromBase64;
			function toHex(source) {
				source = fromSource(source);
				if (typeof Buffer !== "undefined") return Buffer.from(source).toString("hex");
				return Array.from(new Uint8Array(source), (byte) => byte.toString(16).padStart(2, "0")).join("");
			}
			_Binary.toHex = toHex;
			function fromHex(source) {
				if (typeof Buffer !== "undefined") return fromSource(Buffer.from(source, "hex"));
				const hex = source.length % 2 === 0 ? source : source.slice(0, source.length - 1);
				const buffer = [];
				for (let i = 0; i < hex.length; i += 2) buffer.push(parseInt(`${hex[i]}${hex[i + 1]}`, 16));
				return Uint8Array.from(buffer).buffer;
			}
			_Binary.fromHex = fromHex;
		})(Binary || (Binary = {}));
		Binary.fromBase64;
		Binary.toBase64;
		Binary.fromHex;
		Binary.toHex;
		/** Deep-clone common JavaScript values while preserving prototypes and cycles. */
		function clone(source, refs = /* @__PURE__ */ new Map()) {
			if (!source || typeof source !== "object") return source;
			if (is("Date", source)) return new Date(source.valueOf());
			if (is("RegExp", source)) return new RegExp(source.source, source.flags);
			if (isArrayBufferLike(source)) return source.slice(0);
			if (ArrayBuffer.isView(source)) return source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength);
			const cached = refs.get(source);
			if (cached) return cached;
			if (Array.isArray(source)) {
				const result = [];
				refs.set(source, result);
				source.forEach((value, index) => {
					result[index] = Reflect.apply(clone, null, [value, refs]);
				});
				return result;
			}
			const result = Object.create(Object.getPrototypeOf(source));
			refs.set(source, result);
			for (const key of Reflect.ownKeys(source)) {
				const descriptor = { ...Reflect.getOwnPropertyDescriptor(source, key) };
				if ("value" in descriptor) descriptor.value = Reflect.apply(clone, null, [descriptor.value, refs]);
				Reflect.defineProperty(result, key, descriptor);
			}
			return result;
		}
		/** Deeply compare arrays, dates, regexps, buffers, and plain object fields. */
		function deepEqual(a, b, strict) {
			if (a === b) return true;
			if (!strict && isNullable(a) && isNullable(b)) return true;
			if (typeof a !== typeof b) return false;
			if (typeof a !== "object") return false;
			if (!a || !b) return false;
			function check(test, then) {
				return test(a) ? test(b) ? then(a, b) : false : test(b) ? false : void 0;
			}
			return check(Array.isArray, (a, b) => a.length === b.length && a.every((item, index) => deepEqual(item, b[index]))) ?? check(is("Date"), (a, b) => a.valueOf() === b.valueOf()) ?? check(is("RegExp"), (a, b) => a.source === b.source && a.flags === b.flags) ?? check(isArrayBufferLike, (a, b) => {
				if (a.byteLength !== b.byteLength) return false;
				const viewA = new Uint8Array(a);
				const viewB = new Uint8Array(b);
				for (let i = 0; i < viewA.length; i++) if (viewA[i] !== viewB[i]) return false;
				return true;
			}) ?? Object.keys({
				...a,
				...b
			}).every((key) => deepEqual(a[key], b[key], strict));
		}
		//#endregion
		//#region ../vendor/cosmokit/src/time.ts
		let Time;
		(function(_Time) {
			_Time.millisecond = 1;
			const second = _Time.second = 1e3;
			const minute = _Time.minute = second * 60;
			const hour = _Time.hour = minute * 60;
			const day = _Time.day = hour * 24;
			const week = _Time.week = day * 7;
			let timezoneOffset = (/* @__PURE__ */ new Date()).getTimezoneOffset();
			function setTimezoneOffset(offset) {
				timezoneOffset = offset;
			}
			_Time.setTimezoneOffset = setTimezoneOffset;
			function getTimezoneOffset() {
				return timezoneOffset;
			}
			_Time.getTimezoneOffset = getTimezoneOffset;
			function getDateNumber(date = /* @__PURE__ */ new Date(), offset) {
				if (typeof date === "number") date = new Date(date);
				if (offset === void 0) offset = timezoneOffset;
				return Math.floor((date.valueOf() / minute - offset) / 1440);
			}
			_Time.getDateNumber = getDateNumber;
			function fromDateNumber(value, offset) {
				const date = new Date(value * day);
				if (offset === void 0) offset = timezoneOffset;
				return new Date(+date + offset * minute);
			}
			_Time.fromDateNumber = fromDateNumber;
			const numeric = /\d+(?:\.\d+)?/.source;
			const timeRegExp = new RegExp(`^${[
				"w(?:eek(?:s)?)?",
				"d(?:ay(?:s)?)?",
				"h(?:our(?:s)?)?",
				"m(?:in(?:ute)?(?:s)?)?",
				"s(?:ec(?:ond)?(?:s)?)?"
			].map((unit) => `(${numeric}${unit})?`).join("")}$`);
			function parseTime(source) {
				const capture = timeRegExp.exec(source);
				if (!capture) return 0;
				return (parseFloat(capture[1]) * week || 0) + (parseFloat(capture[2]) * day || 0) + (parseFloat(capture[3]) * hour || 0) + (parseFloat(capture[4]) * minute || 0) + (parseFloat(capture[5]) * second || 0);
			}
			_Time.parseTime = parseTime;
			function parseDate(date) {
				const parsed = parseTime(date);
				if (parsed) date = Date.now() + parsed;
				else if (/^\d{1,2}(:\d{1,2}){1,2}$/.test(date)) date = `${(/* @__PURE__ */ new Date()).toLocaleDateString()}-${date}`;
				else if (/^\d{1,2}-\d{1,2}-\d{1,2}(:\d{1,2}){1,2}$/.test(date)) date = `${(/* @__PURE__ */ new Date()).getFullYear()}-${date}`;
				return date ? new Date(date) : /* @__PURE__ */ new Date();
			}
			_Time.parseDate = parseDate;
			function format(ms) {
				const abs = Math.abs(ms);
				if (abs >= day - hour / 2) return Math.round(ms / day) + "d";
				else if (abs >= hour - minute / 2) return Math.round(ms / hour) + "h";
				else if (abs >= minute - second / 2) return Math.round(ms / minute) + "m";
				else if (abs >= second) return Math.round(ms / second) + "s";
				return ms + "ms";
			}
			_Time.format = format;
			function toDigits(source, length = 2) {
				return source.toString().padStart(length, "0");
			}
			_Time.toDigits = toDigits;
			function template(template, time = /* @__PURE__ */ new Date()) {
				return template.replace("yyyy", time.getFullYear().toString()).replace("yy", time.getFullYear().toString().slice(2)).replace("MM", toDigits(time.getMonth() + 1)).replace("dd", toDigits(time.getDate())).replace("hh", toDigits(time.getHours())).replace("mm", toDigits(time.getMinutes())).replace("ss", toDigits(time.getSeconds())).replace("SSS", toDigits(time.getMilliseconds(), 3));
			}
			_Time.template = template;
		})(Time || (Time = {}));
		//#endregion
		//#region ../vendor/schemastery/src/index.ts
		const kSchema = Symbol.for("schemastery");
		const kValidationError = Symbol.for("ValidationError");
		globalThis.__schemastery_index__ ??= 0;
		globalThis.__schemastery_refs__ = void 0;
		var ValidationError = class extends TypeError {
			options;
			name = "ValidationError";
			constructor(message, options) {
				let prefix = "$";
				for (const segment of options.path || []) if (typeof segment === "string") prefix += "." + segment;
				else if (typeof segment === "number") prefix += "[" + segment + "]";
				else if (typeof segment === "symbol") prefix += `[Symbol(${segment.toString()})]`;
				if (prefix.startsWith(".")) prefix = prefix.slice(1);
				super((prefix === "$" ? "" : `${prefix} `) + message);
				this.options = options;
			}
			static is(error) {
				return !!error?.[kValidationError];
			}
		};
		Object.defineProperty(ValidationError.prototype, kValidationError, { value: true });
		const Schema = function(options) {
			const schema = function(data, options = {}) {
				return Schema.resolve(data, schema, options)[0];
			};
			if (options.refs) {
				const refs = mapValues(options.refs, (options) => new Schema(options));
				const getRef = (uid) => refs[uid];
				for (const key in refs) {
					const options = refs[key];
					options.sKey = getRef(options.sKey);
					options.inner = getRef(options.inner);
					options.list = options.list && options.list.map(getRef);
					options.dict = options.dict && mapValues(options.dict, getRef);
				}
				return refs[options.uid];
			}
			Object.assign(schema, options);
			if (typeof schema.callback === "string") try {
				schema.callback = new Function("return " + schema.callback)();
			} catch {}
			Object.defineProperty(schema, "uid", { value: globalThis.__schemastery_index__++ });
			Object.setPrototypeOf(schema, Schema.prototype);
			schema.meta ||= {};
			schema.toString = schema.toString.bind(schema);
			return schema;
		};
		Schema.prototype = Object.create(Function.prototype);
		Schema.prototype[kSchema] = true;
		Object.defineProperty(Schema.prototype, "~standard", { get() {
			return {
				version: 1,
				vendor: "schemastery",
				validate: (value) => {
					try {
						return { value: Schema.resolve(value, this, {})[0] };
					} catch (error) {
						if (ValidationError.is(error)) return { issues: [{
							message: error.message,
							path: error.options.path
						}] };
						throw error;
					}
				}
			};
		} });
		Schema.ValidationError = ValidationError;
		Schema.prototype.toJSON = function toJSON() {
			if (globalThis.__schemastery_refs__) {
				globalThis.__schemastery_refs__[this.uid] ??= JSON.parse(JSON.stringify({ ...this }));
				return this.uid;
			}
			globalThis.__schemastery_refs__ = { [this.uid]: { ...this } };
			globalThis.__schemastery_refs__[this.uid] = JSON.parse(JSON.stringify({ ...this }));
			const result = {
				uid: this.uid,
				refs: globalThis.__schemastery_refs__
			};
			globalThis.__schemastery_refs__ = void 0;
			return result;
		};
		Schema.prototype.set = function set(key, value) {
			this.dict[key] = value;
			return this;
		};
		Schema.prototype.push = function push(value) {
			this.list.push(value);
			return this;
		};
		function mergeDesc(original, messages) {
			const result = typeof original === "string" ? { "": original } : { ...original };
			for (const locale in messages) {
				const value = messages[locale];
				if (value?.$description || value?.$desc) result[locale] = value.$description || value.$desc;
				else if (typeof value === "string") result[locale] = value;
			}
			return result;
		}
		function getInner(value) {
			return value?.$value ?? value?.$inner;
		}
		function extractKeys(data) {
			return filterKeys(data ?? {}, (key) => !key.startsWith("$"));
		}
		Schema.prototype.i18n = function i18n(messages) {
			const schema = Schema(this);
			const desc = mergeDesc(schema.meta.description, messages);
			if (Object.keys(desc).length) schema.meta.description = desc;
			if (schema.dict) schema.dict = mapValues(schema.dict, (inner, key) => {
				return inner.i18n(mapValues(messages, (data) => getInner(data)?.[key] ?? data?.[key]));
			});
			if (schema.list) schema.list = schema.list.map((inner, index) => {
				return inner.i18n(mapValues(messages, (data = {}) => {
					if (Array.isArray(getInner(data))) return getInner(data)[index];
					if (Array.isArray(data)) return data[index];
					return extractKeys(data);
				}));
			});
			if (schema.inner) schema.inner = schema.inner.i18n(mapValues(messages, (data) => {
				if (getInner(data)) return getInner(data);
				return extractKeys(data);
			}));
			if (schema.sKey) schema.sKey = schema.sKey.i18n(mapValues(messages, (data) => data?.$key));
			return schema;
		};
		Schema.prototype.extra = function extra(key, value) {
			const schema = Schema(this);
			schema.meta = {
				...schema.meta,
				[key]: value
			};
			return schema;
		};
		for (const key of [
			"required",
			"disabled",
			"collapse",
			"hidden",
			"loose"
		]) Object.assign(Schema.prototype, { [key](value = true) {
			const schema = Schema(this);
			schema.meta = {
				...schema.meta,
				[key]: value
			};
			return schema;
		} });
		Schema.prototype.deprecated = function deprecated() {
			const schema = Schema(this);
			schema.meta.badges ||= [];
			schema.meta.badges.push({
				text: "deprecated",
				type: "danger"
			});
			return schema;
		};
		Schema.prototype.experimental = function experimental() {
			const schema = Schema(this);
			schema.meta.badges ||= [];
			schema.meta.badges.push({
				text: "experimental",
				type: "warning"
			});
			return schema;
		};
		Schema.prototype.pattern = function pattern(regexp) {
			const schema = Schema(this);
			const pattern = pick(regexp, ["source", "flags"]);
			schema.meta = {
				...schema.meta,
				pattern
			};
			return schema;
		};
		Schema.prototype.simplify = function simplify(value) {
			if (deepEqual(value, this.meta.default, this.type === "dict")) return null;
			if (isNullable(value)) return value;
			if (this.type === "object" || this.type === "dict") {
				const result = {};
				for (const key in value) {
					const item = (this.type === "object" ? this.dict[key] : this.inner)?.simplify(value[key]);
					if (this.type === "dict" || !isNullable(item)) result[key] = item;
				}
				if (deepEqual(result, this.meta.default, this.type === "dict")) return null;
				return result;
			} else if (this.type === "array" || this.type === "tuple") {
				const result = [];
				value.forEach((value, index) => {
					const schema = this.type === "array" ? this.inner : this.list[index];
					const item = schema ? schema.simplify(value) : value;
					result.push(item);
				});
				return result;
			} else if (this.type === "intersect") {
				const result = {};
				for (const item of this.list) Object.assign(result, item.simplify(value));
				return result;
			} else if (this.type === "union") for (const schema of this.list) try {
				Schema.resolve(value, schema, {});
				return schema.simplify(value);
			} catch {}
			return value;
		};
		Schema.prototype.toString = function toString(inline) {
			return formatters[this.type]?.(this, inline) ?? `Schema<${this.type}>`;
		};
		Schema.prototype.role = function role(role, extra) {
			const schema = Schema(this);
			schema.meta = {
				...schema.meta,
				role,
				extra
			};
			return schema;
		};
		for (const key of [
			"default",
			"link",
			"comment",
			"description",
			"max",
			"min",
			"step"
		]) Object.assign(Schema.prototype, { [key](value) {
			const schema = Schema(this);
			schema.meta = {
				...schema.meta,
				[key]: value
			};
			return schema;
		} });
		const resolvers = {};
		Schema.extend = function extend(type, resolve) {
			resolvers[type] = resolve;
		};
		Schema.resolve = function resolve(data, schema, options = {}, strict = false) {
			if (!schema) return [data];
			if (options.ignore?.(data, schema)) return [data];
			if (isNullable(data) && schema.type !== "lazy") {
				if (schema.meta.required) throw new ValidationError(`missing required value`, options);
				let current = schema;
				let fallback = schema.meta.default;
				while (current?.type === "intersect" && isNullable(fallback)) {
					current = current.list[0];
					fallback = current?.meta.default;
				}
				if (isNullable(fallback)) return [data];
				data = clone(fallback);
			}
			const callback = resolvers[schema.type];
			if (!callback) throw new ValidationError(`unsupported type "${schema.type}"`, options);
			try {
				return callback(data, schema, options, strict);
			} catch (error) {
				if (!schema.meta.loose) throw error;
				return [schema.meta.default];
			}
		};
		Schema.from = function from(source) {
			if (isNullable(source)) return Schema.any();
			else if ([
				"string",
				"number",
				"boolean"
			].includes(typeof source)) return Schema.const(source).required();
			else if (source[kSchema]) return source;
			else if (typeof source === "function") switch (source) {
				case String: return Schema.string().required();
				case Number: return Schema.number().required();
				case Boolean: return Schema.boolean().required();
				case Function: return Schema.function().required();
				default: return Schema.is(source).required();
			}
			else throw new TypeError(`cannot infer schema from ${source}`);
		};
		Schema.lazy = function lazy(builder) {
			const toJSON = () => {
				if (!schema.inner[kSchema]) {
					schema.inner = schema.builder();
					schema.inner.meta = {
						...schema.meta,
						...schema.inner.meta
					};
				}
				return schema.inner.toJSON();
			};
			const schema = new Schema({
				type: "lazy",
				builder,
				inner: { toJSON }
			});
			return schema;
		};
		Schema.natural = function natural() {
			return Schema.number().step(1).min(0);
		};
		Schema.percent = function percent() {
			return Schema.number().step(.01).min(0).max(1).role("slider");
		};
		Schema.date = function date() {
			return Schema.union([Schema.is(Date), Schema.transform(Schema.string().role("datetime"), (value, options) => {
				const date = new Date(value);
				if (isNaN(+date)) throw new ValidationError(`invalid date "${value}"`, options);
				return date;
			}, true)]);
		};
		Schema.regExp = function regExp(flag = "") {
			return Schema.union([Schema.is(RegExp), Schema.transform(Schema.string().role("regexp", { flag }), (value, options) => {
				try {
					return new RegExp(value, flag);
				} catch (e) {
					throw new ValidationError(e.message, options);
				}
			}, true)]);
		};
		Schema.arrayBuffer = function arrayBuffer(encoding) {
			return Schema.union([
				Schema.is(ArrayBuffer),
				Schema.is(SharedArrayBuffer),
				Schema.transform(Schema.any(), (value, options) => {
					if (Binary.isSource(value)) return Binary.fromSource(value);
					throw new ValidationError(`expected ArrayBufferSource but got ${value}`, options);
				}, true),
				...encoding ? [Schema.transform(Schema.string(), (value, options) => {
					try {
						return encoding === "base64" ? Binary.fromBase64(value) : Binary.fromHex(value);
					} catch (e) {
						throw new ValidationError(e.message, options);
					}
				}, true)] : []
			]);
		};
		Schema.extend("lazy", (data, schema, options, strict) => {
			if (!schema.inner[kSchema]) {
				schema.inner = schema.builder();
				schema.inner.meta = {
					...schema.meta,
					...schema.inner.meta
				};
			}
			return Schema.resolve(data, schema.inner, options, strict);
		});
		Schema.extend("any", (data) => {
			return [data];
		});
		Schema.extend("never", (data, _, options) => {
			throw new ValidationError(`expected nullable but got ${data}`, options);
		});
		Schema.extend("const", (data, { value }, options) => {
			if (deepEqual(data, value)) return [value];
			throw new ValidationError(`expected ${value} but got ${data}`, options);
		});
		function checkWithinRange(data, meta, description, options, skipMin = false) {
			const { max = Infinity, min = -Infinity } = meta;
			if (data > max) throw new ValidationError(`expected ${description} <= ${max} but got ${data}`, options);
			if (data < min && !skipMin) throw new ValidationError(`expected ${description} >= ${min} but got ${data}`, options);
		}
		Schema.extend("string", (data, { meta }, options) => {
			if (typeof data !== "string") throw new ValidationError(`expected string but got ${data}`, options);
			if (meta.pattern) {
				const regexp = new RegExp(meta.pattern.source, meta.pattern.flags);
				if (!regexp.test(data)) throw new ValidationError(`expect string to match regexp ${regexp}`, options);
			}
			checkWithinRange(data.length, meta, "string length", options);
			return [data];
		});
		function decimalShift(data, digits) {
			const str = data.toString();
			if (str.includes("e")) return data * Math.pow(10, digits);
			const index = str.indexOf(".");
			if (index === -1) return data * Math.pow(10, digits);
			const frac = str.slice(index + 1);
			const integer = str.slice(0, index);
			if (frac.length <= digits) return +(integer + frac.padEnd(digits, "0"));
			return +(integer + frac.slice(0, digits) + "." + frac.slice(digits));
		}
		function isMultipleOf(data, min, step) {
			step = Math.abs(step);
			if (!/^\d+\.\d+$/.test(step.toString())) return (data - min) % step === 0;
			const index = step.toString().indexOf(".");
			const digits = step.toString().slice(index + 1).length;
			return Math.abs(decimalShift(data, digits) - decimalShift(min, digits)) % decimalShift(step, digits) === 0;
		}
		Schema.extend("number", (data, { meta }, options) => {
			if (typeof data !== "number") throw new ValidationError(`expected number but got ${data}`, options);
			checkWithinRange(data, meta, "number", options);
			const { step } = meta;
			if (step && !isMultipleOf(data, meta.min ?? 0, step)) throw new ValidationError(`expected number multiple of ${step} but got ${data}`, options);
			return [data];
		});
		Schema.extend("boolean", (data, _, options) => {
			if (typeof data === "boolean") return [data];
			throw new ValidationError(`expected boolean but got ${data}`, options);
		});
		Schema.extend("bitset", (data, { bits, meta }, options) => {
			let value = 0, keys = [];
			if (typeof data === "number") {
				value = data;
				for (const key in bits) if (data & bits[key]) keys.push(key);
			} else if (Array.isArray(data)) {
				keys = data;
				for (const key of keys) {
					if (typeof key !== "string") throw new ValidationError(`expected string but got ${key}`, options);
					if (key in bits) value |= bits[key];
				}
			} else throw new ValidationError(`expected number or array but got ${data}`, options);
			if (value === meta.default) return [value];
			return [value, keys];
		});
		Schema.extend("function", (data, _, options) => {
			if (typeof data === "function") return [data];
			throw new ValidationError(`expected function but got ${data}`, options);
		});
		Schema.extend("is", (data, { constructor }, options) => {
			if (typeof constructor === "function") {
				if (data instanceof constructor) return [data];
				throw new ValidationError(`expected ${constructor.name} but got ${data}`, options);
			} else {
				if (isNullable(data)) throw new ValidationError(`expected ${constructor} but got ${data}`, options);
				let prototype = Object.getPrototypeOf(data);
				while (prototype) {
					if (prototype.constructor?.name === constructor) return [data];
					prototype = Object.getPrototypeOf(prototype);
				}
				throw new ValidationError(`expected ${constructor} but got ${data}`, options);
			}
		});
		function property(data, key, schema, options) {
			try {
				const [value, adapted] = Schema.resolve(data[key], schema, {
					...options,
					path: [...options.path || [], key]
				});
				if (adapted !== void 0) data[key] = adapted;
				return value;
			} catch (e) {
				if (!options?.autofix) throw e;
				delete data[key];
				return schema.meta.default;
			}
		}
		Schema.extend("array", (data, { inner, meta }, options) => {
			if (!Array.isArray(data)) throw new ValidationError(`expected array but got ${data}`, options);
			checkWithinRange(data.length, meta, "array length", options, !isNullable(inner.meta.default));
			return [data.map((_, index) => property(data, index, inner, options))];
		});
		Schema.extend("dict", (data, { inner, sKey }, options, strict) => {
			if (!isPlainObject(data)) throw new ValidationError(`expected object but got ${data}`, options);
			const result = {};
			for (const key in data) {
				let rKey;
				try {
					rKey = Schema.resolve(key, sKey, options)[0];
				} catch (error) {
					if (strict) continue;
					throw error;
				}
				result[rKey] = property(data, key, inner, options);
				data[rKey] = data[key];
				if (key !== rKey) delete data[key];
			}
			return [result];
		});
		Schema.extend("tuple", (data, { list }, options, strict) => {
			if (!Array.isArray(data)) throw new ValidationError(`expected array but got ${data}`, options);
			const result = list.map((inner, index) => property(data, index, inner, options));
			if (strict) return [result];
			result.push(...data.slice(list.length));
			return [result];
		});
		function merge(result, data) {
			for (const key in data) {
				if (key in result) continue;
				result[key] = data[key];
			}
		}
		Schema.extend("object", (data, { dict }, options, strict) => {
			if (!isPlainObject(data)) throw new ValidationError(`expected object but got ${data}`, options);
			const result = {};
			for (const key in dict) {
				const value = property(data, key, dict[key], options);
				if (!isNullable(value) || key in data) result[key] = value;
			}
			if (!strict) merge(result, data);
			return [result];
		});
		Schema.extend("union", (data, { list, toString }, options, strict) => {
			const messages = [];
			for (const inner of list) try {
				return Schema.resolve(data, inner, options, strict);
			} catch (error) {
				messages.push(error);
			}
			throw new ValidationError(`expected ${toString()} but got ${JSON.stringify(data)}`, options);
		});
		Schema.extend("intersect", (data, { list, toString }, options, strict) => {
			if (!list.length) return [data];
			let result;
			for (const inner of list) {
				const value = Schema.resolve(data, inner, options, true)[0];
				if (isNullable(value)) continue;
				if (isNullable(result)) result = value;
				else if (typeof result !== typeof value) throw new ValidationError(`expected ${toString()} but got ${JSON.stringify(data)}`, options);
				else if (typeof value === "object") merge(result ??= {}, value);
				else if (result !== value) throw new ValidationError(`expected ${toString()} but got ${JSON.stringify(data)}`, options);
			}
			if (!strict && isPlainObject(data)) merge(result, data);
			return [result];
		});
		Schema.extend("transform", (data, { inner, callback, preserve }, options) => {
			const [result, adapted = data] = Schema.resolve(data, inner, options, true);
			if (preserve) return [callback(result)];
			else return [callback(result), callback(adapted)];
		});
		const formatters = {};
		function defineMethod(name, keys, format) {
			formatters[name] = format;
			Object.assign(Schema, { [name](...args) {
				const schema = new Schema({ type: name });
				keys.forEach((key, index) => {
					switch (key) {
						case "sKey":
							schema.sKey = args[index] ?? Schema.string();
							break;
						case "inner":
							schema.inner = Schema.from(args[index]);
							break;
						case "list":
							schema.list = args[index].map(Schema.from);
							break;
						case "dict":
							schema.dict = mapValues(args[index], Schema.from);
							break;
						case "bits":
							schema.bits = {};
							for (const key in args[index]) {
								if (typeof args[index][key] !== "number") continue;
								schema.bits[key] = args[index][key];
							}
							break;
						case "callback": {
							const callback = schema.callback = args[index];
							callback["toJSON"] ||= () => callback.toString();
							break;
						}
						case "constructor": {
							const constructor = schema.constructor = args[index];
							if (typeof constructor === "function") constructor["toJSON"] ||= () => constructor["name"];
							break;
						}
						default: schema[key] = args[index];
					}
				});
				if (name === "object" || name === "dict") schema.meta.default = {};
				else if (name === "array" || name === "tuple") schema.meta.default = [];
				else if (name === "bitset") schema.meta.default = 0;
				return schema;
			} });
		}
		defineMethod("is", ["constructor"], ({ constructor }) => {
			if (typeof constructor === "function") return constructor.name;
			else return constructor;
		});
		defineMethod("any", [], () => "any");
		defineMethod("never", [], () => "never");
		defineMethod("const", ["value"], ({ value }) => typeof value === "string" ? JSON.stringify(value) : value);
		defineMethod("string", [], () => "string");
		defineMethod("number", [], () => "number");
		defineMethod("boolean", [], () => "boolean");
		defineMethod("bitset", ["bits"], () => "bitset");
		defineMethod("function", [], () => "function");
		defineMethod("array", ["inner"], ({ inner }) => `${inner.toString(true)}[]`);
		defineMethod("dict", ["inner", "sKey"], ({ inner, sKey }) => `{ [key: ${sKey.toString()}]: ${inner.toString()} }`);
		defineMethod("tuple", ["list"], ({ list }) => `[${list.map((inner) => inner.toString()).join(", ")}]`);
		defineMethod("object", ["dict"], ({ dict }) => {
			if (Object.keys(dict).length === 0) return "{}";
			return `{ ${Object.entries(dict).map(([key, inner]) => {
				return `${key}${inner.meta.required ? "" : "?"}: ${inner.toString()}`;
			}).join(", ")} }`;
		});
		defineMethod("union", ["list"], ({ list }, inline) => {
			const result = list.map(({ toString: format }) => format()).join(" | ");
			return inline ? `(${result})` : result;
		});
		defineMethod("intersect", ["list"], ({ list }) => {
			return `${list.map((inner) => inner.toString(true)).join(" & ")}`;
		});
		defineMethod("transform", [
			"inner",
			"callback",
			"preserve"
		], ({ inner }, isInner) => inner.toString(isInner));
		//#endregion
		//#region lib/types/background-settings.js
		/** Background preferences stored in the Host user-settings document. */
		/** Settings namespace owned by the background plugin. */
		const BACKGROUND_SETTINGS_NAMESPACE = "ui-background";
		/** Field carrying the background image URL ('' = none). */
		const BACKGROUND_IMAGE_FIELD = "image";
		/** Field carrying the background video URL ('' = none). */
		const BACKGROUND_VIDEO_FIELD = "video";
		/** Field carrying the sidebar background opacity (0 = transparent, 1 = opaque). */
		const BACKGROUND_SIDEBAR_OPACITY_FIELD = "sidebarOpacity";
		/** Field carrying the composer surface opacity (0 = transparent, 1 = opaque). */
		const BACKGROUND_COMPOSER_OPACITY_FIELD = "composerOpacity";
		/** Default sidebar background opacity while a background is active. */
		const DEFAULT_SIDEBAR_OPACITY = .8;
		/** Default composer surface opacity while a background is active. */
		const DEFAULT_COMPOSER_OPACITY = .8;
		/** Upload endpoint receiving background media POST bodies (raw file bytes). */
		const BACKGROUND_MEDIA_UPLOAD = `/bg/upload`;
		Schema.object({
			[BACKGROUND_IMAGE_FIELD]: Schema.string().default(""),
			[BACKGROUND_VIDEO_FIELD]: Schema.string().default(""),
			[BACKGROUND_SIDEBAR_OPACITY_FIELD]: Schema.number().min(0).max(1).default(DEFAULT_SIDEBAR_OPACITY),
			[BACKGROUND_COMPOSER_OPACITY_FIELD]: Schema.number().min(0).max(1).default(DEFAULT_COMPOSER_OPACITY)
		});
		//#endregion
		//#region lib/types/client/media.js
		/**
		* Browser half of the background media transport: upload a picked local file
		* to the Host media store and best-effort delete stored files no longer
		* referenced. Both use plain same-origin fetch against the webserver routes
		* the node half registers; failures surface through the settings row.
		*/
		/**
		* True when a settings URL points at this plugin's own served media mount
		* (the only URLs a stored file backs; remote URLs are never deleted).
		* @param url - background image or video URL.
		* @returns whether the URL names a stored media file.
		*/
		function isLocalMediaUrl(url) {
			return url.startsWith(`/bg/`);
		}
		/**
		* Best-effort delete of one stored background media file. Fire-and-forget:
		* cleanup must never surface through the settings flow, so network failures
		* are swallowed.
		* @param url - background media URL; no-op unless it names a stored file.
		*/
		function deleteLocalMedia(url) {
			if (!isLocalMediaUrl(url)) return;
			fetch(url, { method: "DELETE" }).catch(() => {});
		}
		/**
		* Upload one picked file as background media to the Host media store and
		* resolve the served URL path to persist. A 413 (body over the Host cap)
		* reports `too-large`; any other failure reports `failed`.
		* @param file - the browser-picked media file.
		* @returns the upload outcome.
		*/
		async function uploadMedia(file) {
			try {
				const response = await fetch(BACKGROUND_MEDIA_UPLOAD, {
					method: "POST",
					headers: { "content-type": file.type },
					body: file
				});
				if (response.status === 413) return {
					ok: false,
					reason: "too-large"
				};
				if (!response.ok) return {
					ok: false,
					reason: "failed"
				};
				const body = await response.json();
				if (typeof body.url !== "string" || body.url === "") return {
					ok: false,
					reason: "failed"
				};
				return {
					ok: true,
					url: body.url
				};
			} catch {
				return {
					ok: false,
					reason: "failed"
				};
			}
		}
		//#endregion
		//#region \0dsh-css:D:\code\deepseek_H\deepseek-harness-master\deepseek-harness\background-plugin\src\client\BackgroundRow.module.css.mjs
		const css = ".QX7ZGW_group{flex-direction:column;gap:10px;display:flex}.QX7ZGW_title{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:600;line-height:22px}.QX7ZGW_modeRow{border:1px solid var(--dsw-alias-border-l1);border-radius:8px;align-self:flex-start;display:inline-flex;overflow:hidden}.QX7ZGW_mode{color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:0;padding:5px 14px;font-size:12px;line-height:18px}.QX7ZGW_mode+.QX7ZGW_mode{border-left:1px solid var(--dsw-alias-border-l1)}.QX7ZGW_modeActive{background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-label-primary)}.QX7ZGW_field{flex-direction:column;gap:4px;display:flex}.QX7ZGW_fieldLabel{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}.QX7ZGW_field input{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);width:100%;color:var(--dsw-alias-label-primary);border-radius:6px;padding:6px 10px;font-size:13px;line-height:20px}.QX7ZGW_actions{align-items:center;gap:8px;display:flex}.QX7ZGW_fileButton{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);cursor:pointer;border-radius:6px;padding:4px 10px;font-size:12px;line-height:18px}.QX7ZGW_fileButton:hover{background:var(--dsw-alias-interactive-bg-hover)}.QX7ZGW_clear{border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border-radius:6px;margin-left:auto;padding:4px 10px;font-size:12px;line-height:18px}.QX7ZGW_clear:disabled{opacity:.5;cursor:default}.QX7ZGW_opacityRow{flex-direction:column;gap:4px;display:flex}.QX7ZGW_opacityLabel{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}.QX7ZGW_opacityControl{align-items:center;gap:10px;display:flex}.QX7ZGW_opacityControl input[type=range]{min-width:0;accent-color:var(--dsw-alias-interactive-bg-active);flex:1}.QX7ZGW_opacityValue{text-align:right;min-width:36px;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;flex:none;font-size:12px;line-height:18px}.QX7ZGW_hint{color:var(--dsw-alias-label-tertiary);margin:0;font-size:12px;line-height:18px}.QX7ZGW_pickError{color:var(--dsw-alias-state-error-primary);margin:0;font-size:12px;line-height:18px}.QX7ZGW_fileInput{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}";
		const tagId = "dsh-background/BackgroundRow.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-background";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var BackgroundRow_module_css_default = {
			"group": "QX7ZGW_group",
			"modeRow": "QX7ZGW_modeRow",
			"fieldLabel": "QX7ZGW_fieldLabel",
			"actions": "QX7ZGW_actions",
			"fileInput": "QX7ZGW_fileInput",
			"title": "QX7ZGW_title",
			"fileButton": "QX7ZGW_fileButton",
			"modeActive": "QX7ZGW_modeActive",
			"field": "QX7ZGW_field",
			"opacityLabel": "QX7ZGW_opacityLabel",
			"opacityControl": "QX7ZGW_opacityControl",
			"opacityRow": "QX7ZGW_opacityRow",
			"mode": "QX7ZGW_mode",
			"hint": "QX7ZGW_hint",
			"pickError": "QX7ZGW_pickError",
			"opacityValue": "QX7ZGW_opacityValue",
			"clear": "QX7ZGW_clear"
		};
		//#endregion
		//#region lib/types/client/BackgroundRow.js
		/**
		* Background preference row registered into the General section item slot: a
		* one-of-two media choice (image or video) with a URL input and a local file
		* picker. Drafts commit on blur (or Enter) so every keystroke does not write
		* the durable settings document; picking a file uploads it to the Host media
		* store and commits the served URL. Selection follows the persisted snapshot,
		* never a transient draft.
		*/
		/**
		* Render the Background row.
		* @param props - composed slot props.
		* @returns the row element tree.
		*/
		function BackgroundRow({ t, setMedia, setOpacity, setComposerOpacity, clear, useStore }) {
			const state = useStore((s) => s);
			const [kind, setKind] = (0, react.useState)(state.video !== "" ? "video" : "image");
			const [draft, setDraft] = (0, react.useState)(kind === "video" ? state.video : state.image);
			const [pickError, setPickError] = (0, react.useState)(false);
			const fileInputRef = (0, react.useRef)(null);
			const empty = state.image === "" && state.video === "";
			const active = kind === "video" ? state.video : state.image;
			(0, react.useEffect)(() => {
				setDraft(kind === "video" ? state.video : state.image);
			}, [
				state.image,
				state.video,
				kind
			]);
			const commit = () => {
				if (draft !== active) setMedia(kind, draft);
			};
			const onFileChange = (event) => {
				const file = event.currentTarget.files?.[0];
				event.currentTarget.value = "";
				if (file === void 0) return;
				(async () => {
					const result = await uploadMedia(file);
					if (!result.ok) {
						setPickError(result.reason);
						return;
					}
					setPickError(false);
					setMedia(kind, result.url);
				})();
			};
			return (0, react_jsx_runtime.jsxs)("div", {
				className: BackgroundRow_module_css_default.group,
				children: [
					(0, react_jsx_runtime.jsx)("div", {
						className: BackgroundRow_module_css_default.title,
						children: t("background.title")
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: BackgroundRow_module_css_default.modeRow,
						role: "group",
						"aria-label": t("background.title"),
						children: [(0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: clsx(BackgroundRow_module_css_default.mode, kind === "image" && BackgroundRow_module_css_default.modeActive),
							"aria-pressed": kind === "image",
							onClick: () => {
								setKind("image");
							},
							children: t("background.image")
						}), (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: clsx(BackgroundRow_module_css_default.mode, kind === "video" && BackgroundRow_module_css_default.modeActive),
							"aria-pressed": kind === "video",
							onClick: () => {
								setKind("video");
							},
							children: t("background.video")
						})]
					}),
					(0, react_jsx_runtime.jsxs)("label", {
						className: BackgroundRow_module_css_default.field,
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: BackgroundRow_module_css_default.fieldLabel,
							children: kind === "video" ? t("background.video") : t("background.image")
						}), (0, react_jsx_runtime.jsx)("input", {
							type: "url",
							value: draft,
							placeholder: kind === "video" ? t("background.videoPlaceholder") : t("background.imagePlaceholder"),
							"aria-label": kind === "video" ? t("background.video") : t("background.image"),
							onChange: (event) => {
								setDraft(event.currentTarget.value);
							},
							onBlur: commit,
							onKeyDown: (event) => {
								if (event.key === "Enter") event.currentTarget.blur();
							}
						})]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: BackgroundRow_module_css_default.actions,
						children: [(0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: BackgroundRow_module_css_default.fileButton,
							onClick: () => {
								fileInputRef.current?.click();
							},
							children: kind === "video" ? t("background.pickVideo") : t("background.pickImage")
						}), (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: BackgroundRow_module_css_default.clear,
							disabled: empty,
							onClick: clear,
							children: t("background.clear")
						})]
					}),
					(0, react_jsx_runtime.jsxs)("label", {
						className: BackgroundRow_module_css_default.opacityRow,
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: BackgroundRow_module_css_default.opacityLabel,
							children: t("background.sidebarOpacity")
						}), (0, react_jsx_runtime.jsxs)("span", {
							className: BackgroundRow_module_css_default.opacityControl,
							children: [(0, react_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 100,
								step: 5,
								value: Math.round(state.sidebarOpacity * 100),
								"aria-label": t("background.sidebarOpacity"),
								onChange: (event) => {
									setOpacity(Number(event.currentTarget.value) / 100);
								}
							}), (0, react_jsx_runtime.jsxs)("span", {
								className: BackgroundRow_module_css_default.opacityValue,
								children: [Math.round(state.sidebarOpacity * 100), "%"]
							})]
						})]
					}),
					(0, react_jsx_runtime.jsxs)("label", {
						className: BackgroundRow_module_css_default.opacityRow,
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: BackgroundRow_module_css_default.opacityLabel,
							children: t("background.composerOpacity")
						}), (0, react_jsx_runtime.jsxs)("span", {
							className: BackgroundRow_module_css_default.opacityControl,
							children: [(0, react_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 100,
								step: 5,
								value: Math.round(state.composerOpacity * 100),
								"aria-label": t("background.composerOpacity"),
								onChange: (event) => {
									setComposerOpacity(Number(event.currentTarget.value) / 100);
								}
							}), (0, react_jsx_runtime.jsxs)("span", {
								className: BackgroundRow_module_css_default.opacityValue,
								children: [Math.round(state.composerOpacity * 100), "%"]
							})]
						})]
					}),
					pickError === false ? null : (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: BackgroundRow_module_css_default.pickError,
						children: t(pickError === "too-large" ? "background.fileTooLarge" : "background.uploadFailed")
					}),
					(0, react_jsx_runtime.jsx)("p", {
						className: BackgroundRow_module_css_default.hint,
						children: t("background.hint")
					}),
					(0, react_jsx_runtime.jsx)("input", {
						ref: fileInputRef,
						type: "file",
						accept: kind === "video" ? "video/*" : "image/*",
						className: BackgroundRow_module_css_default.fileInput,
						tabIndex: -1,
						"aria-hidden": "true",
						onChange: onFileChange
					})
				]
			});
		}
		//#endregion
		//#region lib/types/client/background-runtime.js
		/** Background preference owner: holds the durable section and re-emits it. */
		var BackgroundRuntime = class {
			ctx;
			host;
			image = "";
			video = "";
			sidebarOpacity = DEFAULT_SIDEBAR_OPACITY;
			composerOpacity = DEFAULT_COMPOSER_OPACITY;
			revision = 0;
			snapshot;
			/**
			* @param ctx - owning context (change events are emitted on it; the scope
			* listener is released through ctx.effect on dispose).
			* @param host - durable background scope owned by the same plugin.
			*/
			constructor(ctx, host) {
				this.ctx = ctx;
				this.host = host;
				this.snapshot = this.buildSnapshot();
				ctx.effect(() => host.subscribe(() => {
					this.adopt();
				}), "ui-background: settings scope adoption");
				this.adopt();
			}
			/**
			* Read the current immutable background snapshot.
			* @returns the current snapshot (stable reference until the next change).
			*/
			getBackground() {
				return this.snapshot;
			}
			/**
			* Replace one background media URL or the sidebar opacity; empty strings
			* clear that media field. Image and video are mutually exclusive: setting
			* one clears the other, so at most one background shows at a time. Only the
			* changed fields are written through the durable scope, and every accepted
			* write emits `background/change`.
			* @param background - the fields to replace; absent fields keep their value.
			*/
			update(background) {
				const wantsImage = background.image !== void 0;
				const wantsVideo = background.video !== void 0;
				const wantsOpacity = background.sidebarOpacity !== void 0;
				const wantsComposerOpacity = background.composerOpacity !== void 0;
				const image = wantsImage ? background.image : wantsVideo ? "" : this.image;
				const video = wantsVideo ? background.video : wantsImage ? "" : this.video;
				const sidebarOpacity = wantsOpacity ? background.sidebarOpacity : this.sidebarOpacity;
				const composerOpacity = wantsComposerOpacity ? background.composerOpacity : this.composerOpacity;
				if (image === this.image && video === this.video && sidebarOpacity === this.sidebarOpacity && composerOpacity === this.composerOpacity) return;
				if (image !== this.image) this.host.set(BACKGROUND_IMAGE_FIELD, image);
				if (video !== this.video) this.host.set(BACKGROUND_VIDEO_FIELD, video);
				if (sidebarOpacity !== this.sidebarOpacity) this.host.set(BACKGROUND_SIDEBAR_OPACITY_FIELD, sidebarOpacity);
				if (composerOpacity !== this.composerOpacity) this.host.set(BACKGROUND_COMPOSER_OPACITY_FIELD, composerOpacity);
				this.image = image;
				this.video = video;
				this.sidebarOpacity = sidebarOpacity;
				this.composerOpacity = composerOpacity;
				this.publish();
			}
			/** Clear the background media and reset the sidebar opacity to its default. */
			clear() {
				if (this.image === "" && this.video === "" && this.sidebarOpacity === .8 && this.composerOpacity === .8) return;
				this.host.unset(BACKGROUND_IMAGE_FIELD);
				this.host.unset(BACKGROUND_VIDEO_FIELD);
				this.host.unset(BACKGROUND_SIDEBAR_OPACITY_FIELD);
				this.host.unset(BACKGROUND_COMPOSER_OPACITY_FIELD);
				this.image = "";
				this.video = "";
				this.sidebarOpacity = DEFAULT_SIDEBAR_OPACITY;
				this.composerOpacity = DEFAULT_COMPOSER_OPACITY;
				this.publish();
			}
			/** Adopt the scope's accepted durable section without writing it back. */
			adopt() {
				const section = this.host.getSnapshot().value;
				if (section === void 0) return;
				const image = section.image ?? "";
				const video = section.video ?? "";
				const sidebarOpacity = section.sidebarOpacity ?? .8;
				const composerOpacity = section.composerOpacity ?? .8;
				if (image === this.image && video === this.video && sidebarOpacity === this.sidebarOpacity && composerOpacity === this.composerOpacity) return;
				this.image = image;
				this.video = video;
				this.sidebarOpacity = sidebarOpacity;
				this.composerOpacity = composerOpacity;
				this.publish();
			}
			buildSnapshot() {
				return Object.freeze({
					image: this.image,
					video: this.video,
					sidebarOpacity: this.sidebarOpacity,
					composerOpacity: this.composerOpacity,
					revision: this.revision
				});
			}
			publish() {
				this.revision += 1;
				this.snapshot = this.buildSnapshot();
				this.ctx.emit("background/change", this.snapshot);
			}
		};
		//#endregion
		//#region lib/types/client/presenter.js
		/** Body variable the app frame reads to let the background layer show through. */
		const BACKGROUND_LAYER_VARIABLE = "--dsw-app-bg-layer";
		/** Body variable the left sidebar surfaces read for their own background share. */
		const SIDEBAR_LAYER_VARIABLE = "--dsw-sidebar-bg-layer";
		/** Body variable the right-sidebar surface reads for its own background share. */
		const DETAILS_LAYER_VARIABLE = "--dsw-details-bg-layer";
		/** Body variable the composer surface reads for its own background share. */
		const COMPOSER_LAYER_VARIABLE = "--dsw-composer-bg-layer";
		/** Semi-transparent scrim over the media that keeps foreground content readable. */
		const BACKGROUND_SCRIM = "rgba(0, 0, 0, 0.35)";
		const LAYER_STYLE = {
			position: "fixed",
			inset: "0",
			zIndex: "-1",
			pointerEvents: "none",
			overflow: "hidden"
		};
		const MEDIA_STYLE = {
			position: "absolute",
			inset: "0",
			width: "100%",
			height: "100%",
			objectFit: "cover",
			objectPosition: "center top"
		};
		/** The scrim stacks above the media (z-index 1) while the layer stays below the app. */
		const SCRIM_STYLE = {
			position: "absolute",
			inset: "0",
			zIndex: "1",
			background: BACKGROUND_SCRIM
		};
		function applyStyle(element, styles) {
			for (const [property, value] of Object.entries(styles)) element.style[property] = value;
		}
		/** Applies background snapshots to the document; one instance per plugin fiber. */
		var BackgroundPresenter = class {
			layer;
			media;
			/**
			* Project a snapshot onto the document: retract or set the frame
			* transparency switch, then mount the video when one is set (video wins over
			* image), otherwise the image, otherwise nothing. While a background is
			* active the sidebars and the composer keep a configurable share of their
			* own theme background (instead of going fully transparent), so their
			* content stays readable over the media.
			* @param snapshot - resolved background snapshot from ctx.background.
			*/
			apply(snapshot) {
				if (snapshot.image !== "" || snapshot.video !== "") {
					document.body.style.setProperty(BACKGROUND_LAYER_VARIABLE, "transparent");
					const percent = Math.round(snapshot.sidebarOpacity * 100);
					document.body.style.setProperty(SIDEBAR_LAYER_VARIABLE, `color-mix(in srgb, var(--dsw-specific-sidebar-fill) ${String(percent)}%, transparent)`);
					document.body.style.setProperty(DETAILS_LAYER_VARIABLE, `color-mix(in srgb, var(--dsw-alias-bg-base) ${String(percent)}%, transparent)`);
					const composerPercent = Math.round(snapshot.composerOpacity * 100);
					document.body.style.setProperty(COMPOSER_LAYER_VARIABLE, `color-mix(in srgb, var(--dsw-specific-input-major) ${String(composerPercent)}%, transparent)`);
				} else {
					document.body.style.removeProperty(BACKGROUND_LAYER_VARIABLE);
					document.body.style.removeProperty(SIDEBAR_LAYER_VARIABLE);
					document.body.style.removeProperty(DETAILS_LAYER_VARIABLE);
					document.body.style.removeProperty(COMPOSER_LAYER_VARIABLE);
				}
				if (snapshot.video !== "") this.showVideo(snapshot.video);
				else if (snapshot.image !== "") this.showImage(snapshot.image);
				else this.teardown();
			}
			/** Retract the layer, its media, and the transparency switches. */
			dispose() {
				this.teardown();
				document.body.style.removeProperty(BACKGROUND_LAYER_VARIABLE);
				document.body.style.removeProperty(SIDEBAR_LAYER_VARIABLE);
				document.body.style.removeProperty(DETAILS_LAYER_VARIABLE);
				document.body.style.removeProperty(COMPOSER_LAYER_VARIABLE);
			}
			ensureLayer() {
				if (this.layer !== void 0) return this.layer;
				const layer = document.createElement("div");
				layer.id = "dsh-background-layer";
				layer.setAttribute("aria-hidden", "true");
				applyStyle(layer, LAYER_STYLE);
				const scrim = document.createElement("div");
				scrim.setAttribute("data-dsh-scrim", "");
				applyStyle(scrim, SCRIM_STYLE);
				layer.append(scrim);
				document.body.append(layer);
				this.layer = layer;
				return layer;
			}
			showImage(url) {
				const layer = this.ensureLayer();
				if (this.media instanceof HTMLImageElement) {
					this.media.src = url;
					return;
				}
				this.teardownMedia();
				const image = document.createElement("img");
				image.alt = "";
				applyStyle(image, MEDIA_STYLE);
				image.src = url;
				layer.append(image);
				this.media = image;
			}
			showVideo(url) {
				const layer = this.ensureLayer();
				if (this.media instanceof HTMLVideoElement) {
					if (this.media.src !== url) this.media.src = url;
					return;
				}
				this.teardownMedia();
				const video = document.createElement("video");
				video.autoplay = true;
				video.muted = true;
				video.loop = true;
				video.playsInline = true;
				applyStyle(video, MEDIA_STYLE);
				video.src = url;
				layer.append(video);
				this.media = video;
			}
			teardownMedia() {
				if (this.media === void 0) return;
				this.media.remove();
				this.media = void 0;
			}
			teardown() {
				this.teardownMedia();
				this.layer?.remove();
				this.layer = void 0;
			}
		};
		//#endregion
		//#region lib/types/client/settings-store.js
		/**
		* Background row slot store: a mirror of the background service snapshot. The
		* plugin's apply-world change listener is the only writer; the row component
		* reads via props.useStore.
		*/
		/**
		* Declares the Background row state and write surface.
		* @returns the store handle.
		*/
		function createBackgroundRowStore() {
			return (0, _deepseek_ai_dsh_client_runtime_client.defineStore)({
				init: () => ({
					image: "",
					video: "",
					sidebarOpacity: DEFAULT_SIDEBAR_OPACITY,
					composerOpacity: DEFAULT_COMPOSER_OPACITY,
					revision: -1
				}),
				actions: { sync: (d, image, video, sidebarOpacity, composerOpacity, revision) => {
					if (revision <= d.revision) return;
					d.image = image;
					d.video = video;
					d.sidebarOpacity = sidebarOpacity;
					d.composerOpacity = composerOpacity;
					d.revision = revision;
				} }
			});
		}
		//#endregion
		//#region lib/types/client/locales.js
		/** Background settings-row dictionaries. */
		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			"background.title": "背景",
			"background.image": "背景图片",
			"background.imagePlaceholder": "输入图片 URL，或选择本地图片",
			"background.video": "背景视频",
			"background.videoPlaceholder": "输入视频 URL，或选择本地视频",
			"background.hint": "图片与视频二选一",
			"background.pickImage": "选择本地图片",
			"background.pickVideo": "选择本地视频",
			"background.fileTooLarge": "文件过大（超过限制），请改用 URL 或更小的文件。",
			"background.uploadFailed": "上传失败，请重试或改用 URL。",
			"background.sidebarOpacity": "侧边栏不透明度",
			"background.composerOpacity": "输入框不透明度",
			"background.clear": "清除背景"
		};
		/** English dictionary, checked complete against the zh key set. */
		const en = {
			"background.title": "Background",
			"background.image": "Background image",
			"background.imagePlaceholder": "Image URL, or pick a local image",
			"background.video": "Background video",
			"background.videoPlaceholder": "Video URL, or pick a local video",
			"background.hint": "Pick one: image or video",
			"background.pickImage": "Pick local image",
			"background.pickVideo": "Pick local video",
			"background.fileTooLarge": "File is too large. Use a URL or a smaller file.",
			"background.uploadFailed": "Upload failed. Try again or use a URL.",
			"background.sidebarOpacity": "Sidebar opacity",
			"background.composerOpacity": "Composer opacity",
			"background.clear": "Clear background"
		};
		//#endregion
		//#region lib/types/client/index.js
		/** Namespace owning this feature's settings-row copy. */
		const SETTINGS_NS = "settings.background";
		/** Required services (cordis fiber inject). */
		const inject = [
			"slots",
			"locale",
			"settingsScope"
		];
		/**
		* Client plugin body: provide the background service and register the
		* feature-owned Background preference row into the General section's item
		* slot (a feature owns its settings surface).
		* @param ctx - client cordis context.
		*/
		function apply(ctx) {
			const background = new BackgroundRuntime(ctx, ctx.settingsScope.bind({ namespace: BACKGROUND_SETTINGS_NAMESPACE }));
			ctx.provide("background", background);
			ctx.effect(() => ctx.locale.register(SETTINGS_NS, {
				zh,
				en
			}), "ui-background: settings row dictionaries");
			ctx.effect(() => {
				const presenter = new BackgroundPresenter();
				const off = ctx.on("background/change", (snapshot) => {
					presenter.apply(snapshot);
				});
				presenter.apply(background.getBackground());
				return () => {
					off();
					presenter.dispose();
				};
			}, "ui-background: document presenter");
			const store = createBackgroundRowStore();
			let bound;
			const sync = (snapshot) => {
				bound?.sync(snapshot.image, snapshot.video, snapshot.sidebarOpacity, snapshot.composerOpacity, snapshot.revision);
			};
			ctx.on("background/change", sync);
			const injected = (actions) => {
				bound = actions;
				sync(background.getBackground());
				return {
					setMedia: (kind, value) => {
						const current = background.getBackground();
						const replaced = kind === "image" ? current.video : current.image;
						if (replaced !== "") deleteLocalMedia(replaced);
						const same = kind === "image" ? current.image : current.video;
						if (same !== "" && same !== value) deleteLocalMedia(same);
						background.update(kind === "image" ? { image: value } : { video: value });
					},
					setOpacity: (opacity) => {
						background.update({ sidebarOpacity: opacity });
					},
					setComposerOpacity: (opacity) => {
						background.update({ composerOpacity: opacity });
					},
					clear: () => {
						const current = background.getBackground();
						if (current.image !== "") deleteLocalMedia(current.image);
						if (current.video !== "") deleteLocalMedia(current.video);
						background.clear();
					}
				};
			};
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "background",
				order: 20,
				store,
				locale: SETTINGS_NS,
				inject: injected
			}, BackgroundRow));
		}
		//#endregion
		exports.SETTINGS_NS = SETTINGS_NS;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map