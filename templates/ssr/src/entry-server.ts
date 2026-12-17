import { Component } from 'rasti';
import App from './App.ts';
{{#if ROUTER}}
import { route, getTitleForUrl, loadPages } from './router-setup.ts';
{{#endif}}
{{#if CSSFUN}}
import { theme } from './theme.js';
import { StyleSheet } from 'cssfun';
{{#endif}}
{{#if ROUTER}}

// Every page is in memory before the first render.
await loadPages();
{{#endif}}

/** The pieces `app.js` injects into the `index.html` template. */
export interface RenderResult {
    html: string;
    head?: string;
    title?: string;
    bodyClassName?: string;
    /** HTTP status of the response, 200 when left out. */
    status?: number;
}

{{#if ROUTER}}
/**
 * Serializes the render options for an inline `<script>`, as unicode escapes for the
 * characters that could close the tag (`</script>`) or break older JavaScript parsers.
 * @param options - Per-request options.
 * @returns JSON safe to embed into an inline script.
 */
function serializeOptions(options: { url: string }): string {
    return JSON.stringify(options).replace(
        /[<>&\u2028\u2029]/g,
        char => `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`
    );
}

{{#endif}}
/**
 * Server-side render function.
 * @param {{#if ROUTER}}url{{#else}}_url{{#endif}} - Request URL
 */
export {{#if ROUTER}}async {{#endif}}function render({{#if ROUTER}}url{{#else}}_url{{#endif}}: string): {{#if ROUTER}}Promise<RenderResult>{{#else}}RenderResult{{#endif}} {
{{#if ROUTER}}
    // Rendering is synchronous, so it waits for routing to set the page.
    const { model, router } = await route(url);
{{#endif}}
    // Numbering uids from the start on every request keeps the markup short and deterministic.
    Component.resetUid();
{{#if ROUTER}}
    const html = new App({ model, router }).toString();
    // `location` is null for a URL no route matches.
    const status = model.location ? 200 : 404;
    const options = { url };
    // The client hydrates with the same options.
    const script = `<script>window.__APP_OPTIONS__=${serializeOptions(options)}</script>`;
{{#if CSSFUN}}
    // <style> tags for every style sheet the app modules registered on import, theme and every page included.
    return { html, head : StyleSheet.toString() + script, title : getTitleForUrl(url), bodyClassName : theme.classes.root, status };
{{#else}}
    return { html, head : script, title : getTitleForUrl(url), status };
{{#endif}}
{{#else}}
    const html = new App().toString();
{{#if CSSFUN}}
    // <style> tags for every style sheet the app modules registered on import, theme included.
    return { html, head : StyleSheet.toString(), bodyClassName : theme.classes.root };
{{#else}}
    return { html };
{{#endif}}
{{#endif}}
}
