//#region lib/types/invariant.js
/** Package-owned invariant companion. @module dsh-background/invariant */
const PACKAGE_NAME = "dsh-background";
/** Cordis companion plugin name. */
const name = "dsh-background-invariant";
/** Service required before the companion can reserve package ownership. */
const inject = ["invariants"];
/** No runtime invariant: this package owns a remote-backed Settings contribution. */
const install = () => {};
/** Register this package's invariant companion. */
const apply = (ctx) => Promise.resolve(ctx.invariants.register(PACKAGE_NAME, install));
//#endregion
export { apply, inject, name };
