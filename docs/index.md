---
layout: home
title: MFront
titleTemplate: Application guides
hero:
  name: MFront
  text: Build your first view.
  tagline: Start with a working React page. Add layouts, connect an API and switch languages as your application grows.
  image:
    src: /mark.svg
    alt: MFront
  actions:
    - theme: brand
      text: Get started
      link: /start
    - theme: alt
      text: Explore the starter
      link: /walkthrough
features:
  - title: Application setup
    details: Connect the registry, adapter and routes in one boot call.
    link: /registry
    linkText: Set up the registry
  - title: Environment values
    details: Choose development, staging or production from package.json.
    link: /environment
    linkText: Configure scripts
  - title: Routes and layouts
    details: Open a student record in a shared layout and read its URL parameters.
    link: /routes
    linkText: Register a page
  - title: Hooks
    details: Choose the right hook for a page, toolbar or shared component.
    link: /hooks
    linkText: Browse hooks
  - title: HTTP requests
    details: Fetch records, submit JSON and handle errors with callbacks or await.
    link: /http
    linkText: Make a request
  - title: Language switching
    details: Register English and Bangla labels and update a view when the language changes.
    link: /localization
    linkText: Translate a page
---

<div v-pre>
<div class="paragraph">
<p>Start with <a href="./start.html">a working page</a> or open the <a href="./walkthrough.html">starter walkthrough</a> to try navigation, HTTP and language switching without a backend. The examples use TypeScript and native HTML controls.</p>
</div>
</div>

## Find an example

<div v-pre>
<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">I want to…</th>
<th class="tableblock halign-left valign-top">Read</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Make a GET request with a page number</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./http.html">HTTP requests, promises and callbacks</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Send a file or download a report</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./files.html">Upload progress and downloads</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Choose a hook for a component</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./hooks.html">Hook reference</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Read an API URL or a typed flag</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./configuration.html">Application settings</a> and <a href="./environment.html">environment readers</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keep navigation links in one place</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./static-config.html">Static configuration</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connect services at startup</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./registry.html">Registry and boot</a> and <a href="./adapter.html">adapter methods</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Put a page inside a layout</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./routes.html">Routes, layouts and PageSlot</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Register a whole feature</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./modules.html">Feature modules</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Change the tab title or query string</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./navigation.html">useRoute</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Share state or save a preference</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./context.html">Context</a>, <a href="./store.html">stores</a> and <a href="./storage.html">browser storage</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Translate a label</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./localization.html">Languages and translations</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Supply my own components</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="./ui.html">UI adapters</a></p></td>
</tr>
</tbody>
</table>
</div>

## How to use the examples

<div v-pre>
<div class="paragraph">
<p>The first application is a complete entry file. Later guides show independent variations. Replace the corresponding class or method when trying a variation. Keep only one boot call per application. Example API paths such as <code>/students</code> describe an expected server contract. The framework does not create those endpoints.</p>
</div>
</div>

<div v-pre>
<div class="paragraph">
<p>Use the search box with a symbol such as <code>setStaticConfig</code>, <code>useRoute</code> or <code>onUploadProgress</code>. The <a href="./recipes.html">recipes</a> combine several APIs into small working components.</p>
</div>
</div>
