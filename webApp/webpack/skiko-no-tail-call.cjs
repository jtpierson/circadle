// TEMPORARY workaround for the Safari 27.2 white-page bug (WebKit bug 329421).
//
// Skiko (Compose's graphics library) exposes ~1000 wrappers in skiko.mjs shaped like:
//   export let NAME = (...a) => (NAME = loadedWasm._["NAME"])(...a)
// That call is a JS tail call into WebAssembly. In Safari 27.2, once the JIT optimizes the
// caller, float arguments passed through such a tail call can arrive as NaN, so Compose
// lays out and draws at NaN sizes and the page stays white.
//
// This webpack loader wraps each call in try { return ... } catch (e) { throw e }.
// A call inside try is never a tail call, and behavior is otherwise identical.
//
// Remove this file and webpack.config.d/skiko-no-tail-call.js once Safari ships the fix.

const WRAPPER = /\(\.\.\.(\w+)\)\s*=>\s*\((\w+)\s*=\s*loadedWasm\._\["(\w+)"\]\)\(\.\.\.\1\)/g;

module.exports = function skikoNoTailCall(source) {
    let count = 0;
    const result = source.replace(WRAPPER, (_match, args, name, exportName) => {
        count++;
        return `(...${args}) => { try { return (${name} = loadedWasm._["${exportName}"])(...${args}) } catch (e) { throw e } }`;
    });
    if (count === 0) {
        // Fail loudly if a Skiko update changes the wrapper shape, instead of silently
        // shipping the white-page bug again.
        throw new Error("skiko-no-tail-call: found no wrappers to rewrite in skiko.mjs. " +
            "Skiko's format changed; update or remove this workaround.");
    }
    return result;
};
