import { createMarkdownRenderer } from "vitepress"
import ts from "typescript"

const markdown = await createMarkdownRenderer(process.cwd())

function plainText(html) {
    return html.replace(/<[^>]*>/g, " ")
        .replace(/&#8203;/g, "").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
        .replace(/&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/&#(?:39|8217);/g, "'")
        .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
        .replace(/\s+/g, " ").replace(/ +([.,?!])/g, "$1").trim()
}

function collectSymbols(code, language, section) {
    const source = ts.createSourceFile("example." + language, code, ts.ScriptTarget.Latest, true)
    if (source.parseDiagnostics.length) {
        throw new Error(section.url + " " + source.parseDiagnostics[0].messageText)
    }

    const imports = new Map()
    const receivers = new Map()
    function visit(node) {
        if (ts.isImportDeclaration(node) && /^mfront(?:-|\/|$)/.test(node.moduleSpecifier.text)) {
            const names = node.importClause?.namedBindings
            if (names && ts.isNamedImports(names)) {
                for (const item of names.elements) {
                    const name = (item.propertyName ?? item.name).text
                    imports.set(item.name.text, name)
                    section.symbols.add(name)
                }
            }
        }
        if (ts.isVariableDeclaration(node) && node.initializer && ts.isCallExpression(node.initializer)) {
            const hook = imports.get(node.initializer.expression.getText(source))
            const owner = hook === "useHTTPClient" ? "HTTPClient" : hook === "useRoute" ? "RouteInfo" : undefined
            if (owner && ts.isIdentifier(node.name)) {
                receivers.set(node.name.text, owner)
            }
            if (owner && ts.isObjectBindingPattern(node.name)) {
                for (const field of node.name.elements) {
                    section.symbols.add(owner + "." + (field.propertyName ?? field.name).getText(source))
                }
            }
        }
        if (ts.isParameter(node) && imports.get(node.type?.getText(source)) === "HTTPClient") {
            receivers.set(node.name.getText(source), "HTTPClient")
        }
        if (ts.isPropertyAccessExpression(node)) {
            const receiver = node.expression.getText(source).replace(/^this\./, "")
            const owner = receivers.get(receiver) ?? imports.get(receiver)
            if (owner) {
                section.symbols.add(owner + "." + node.name.text)
            }
        }
        ts.forEachChild(node, visit)
    }
    visit(source)
}

function keywords(section) {
    const terms = [section.guide, section.title, ...section.symbols].join(" ")
    const words = terms.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []
    const tags = new Set([...section.keywords, ...words.filter(word => word.length > 1)])
    if (section.symbols.has("HTTPClient.get")) {
        tags.add("fetch")
        tags.add("retrieve")
    }
    if (/\bonSuccess\b/.test(section.examples.map(example => example.code).join(" "))) {
        tags.add("callback")
    }
    return [...tags]
}

export function indexGuide(slug, guide, page) {
    const tokens = markdown.parse(page, {})
    const sections = []
    let current
    function start(title, anchor) {
        const url = slug + ".html" + (anchor ? "#" + anchor : "")
        current = { id: url, guide, title, url, description: "", symbols: new Set(), keywords: new Set(), examples: [] }
        sections.push(current)
    }

    for (const [index, token] of tokens.entries()) {
        if (token.type === "heading_open") {
            start(tokens[index + 1].content, token.tag === "h1" ? "" : token.attrGet("id"))
        } else if (token.type === "html_block") {
            if (!current) {
                start(guide, "")
            }
            for (const [, name] of token.content.matchAll(/<code>([A-Za-z_]\w*(?:\.\w+)*)(?:\(\))?<\/code>/g)) {
                if (/[a-z][A-Z]|\./.test(name)) {
                    current.keywords.add(name.toLowerCase())
                }
            }
            current.description += (current.description ? "\n" : "") + plainText(token.content)
        } else if (token.type === "fence") {
            if (!current) {
                start(guide, "")
            }
            const language = token.info.trim()
            const code = token.content.trimEnd()
            if (language === "ts" || language === "tsx") {
                collectSymbols(code, language, current)
            }
            current.examples.push({ language, code })
        }
    }
    return sections.map(section => ({
        ...section,
        symbols: [...section.symbols],
        keywords: keywords(section),
    }))
}
