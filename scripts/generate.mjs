import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import asciidoctor from "@asciidoctor/core"
import { indexGuide } from "./knowledge.mjs"

const adoc = asciidoctor()
const sections = []

function render(block) {
    const kind = block.getContext()
    if (kind === "preamble" || kind === "section") {
        const heading = kind === "section" ? "#".repeat(block.getLevel() + 1) + " " + block.getTitle() + "\n\n" : ""
        return heading + block.getBlocks().map(render).join("\n\n")
    }
    if (kind === "listing") {
        const language = block.getAttribute("language") || "text"
        const code = block.getSource()
        return ["```" + language, code, "```"].join("\n")
    }
    return "<div v-pre>\n" + block.convert() + "\n</div>"
}

mkdirSync("docs", { recursive: true })
const files = readdirSync("guides").filter(file => file.endsWith(".adoc")).sort()
for (const file of files) {
    const doc = adoc.load(readFileSync("guides/" + file, "utf8"), { safe: "secure" })
    const body = doc.getBlocks().map(render).join("\n\n")
    const header = file === "index.adoc"
        ? "---\n" + readFileSync("guides/home.yaml", "utf8").trim() + "\n---"
        : "# " + doc.getDocumentTitle()
    const page = header + "\n\n" + body + "\n"
    const content = file === "index.adoc" ? body : page
    sections.push(...indexGuide(file.slice(0, -5), doc.getDocumentTitle(), content))
    writeFileSync("docs/" + file.replace(/\.adoc$/, ".md"), page)
}
mkdirSync("docs/public", { recursive: true })
const knowledge = { schemaVersion: 1, sections }
writeFileSync("docs/public/knowledge.json", JSON.stringify(knowledge, null, 2) + "\n")
console.log(files.length, "guides generated,", sections.length, "sections indexed")
