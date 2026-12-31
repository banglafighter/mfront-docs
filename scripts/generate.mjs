import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import asciidoctor from "@asciidoctor/core"
import ts from "typescript"

const adoc = asciidoctor()
let examples = 0

function render(block, file) {
    const kind = block.getContext()
    if (kind === "preamble" || kind === "section") {
        const heading = kind === "section" ? "#".repeat(block.getLevel() + 1) + " " + block.getTitle() + "\n\n" : ""
        return heading + block.getBlocks().map(child => render(child, file)).join("\n\n")
    }
    if (kind === "listing") {
        const language = block.getAttribute("language") || "text"
        const code = block.getSource()
        if (language === "ts" || language === "tsx") {
            const source = ts.createSourceFile("sample." + language, code, ts.ScriptTarget.Latest, true)
            if (source.parseDiagnostics.length) {
                throw new Error(file + " " + source.parseDiagnostics[0].messageText)
            }
            examples++
        }
        return ["```" + language, code, "```"].join("\n")
    }
    return "<div v-pre>\n" + block.convert() + "\n</div>"
}

mkdirSync("docs", { recursive: true })
const files = readdirSync("guides").filter(file => file.endsWith(".adoc")).sort()
for (const file of files) {
    const doc = adoc.load(readFileSync("guides/" + file, "utf8"), { safe: "secure" })
    const body = doc.getBlocks().map(block => render(block, file)).join("\n\n")
    const header = file === "index.adoc"
        ? "---\n" + readFileSync("guides/home.yaml", "utf8").trim() + "\n---"
        : "# " + doc.getDocumentTitle()
    const page = header + "\n\n" + body + "\n"
    writeFileSync("docs/" + file.replace(/\.adoc$/, ".md"), page)
}
console.log(files.length, "guides generated,", examples, "TypeScript examples parsed")
