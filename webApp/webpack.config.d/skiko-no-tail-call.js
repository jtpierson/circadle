// TEMPORARY: Safari 27.2 white-page workaround. See webApp/webpack/skiko-no-tail-call.cjs.
// The Kotlin Gradle plugin appends every file in this folder to its generated webpack config,
// where `config` is in scope. That generated config lives under build/, so we walk up from
// it to find the loader in the project.
;(function () {
    const fs = require("fs");
    const path = require("path");

    let dir = __dirname;
    let loaderPath = null;
    while (true) {
        const candidate = path.join(dir, "webApp", "webpack", "skiko-no-tail-call.cjs");
        if (fs.existsSync(candidate)) { loaderPath = candidate; break; }
        const parent = path.dirname(dir);
        if (parent === dir) break;
        dir = parent;
    }
    if (!loaderPath) throw new Error("skiko-no-tail-call: couldn't find webApp/webpack/skiko-no-tail-call.cjs");

    config.module = config.module || {};
    config.module.rules = config.module.rules || [];
    config.module.rules.push({ test: /[\\/]skiko\.mjs$/, loader: loaderPath });
})();
