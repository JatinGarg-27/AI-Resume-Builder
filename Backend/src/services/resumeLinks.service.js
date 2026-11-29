const ALLOWED_PROTOCOLS = new Set([ "http:", "https:", "mailto:", "tel:" ])
const MAX_LINKS = 40
const MAX_URL_LENGTH = 2048
const MAX_LABEL_LENGTH = 100

/**
 * @description Reads the link annotations (label + URL) and the page count from a PDF.
 * pdf-parse's getText() drops the hidden link targets, so they have to be read with getInfo().
 * `parser` is a pdf-parse PDFParse instance.
 */
async function extractPdfMeta(parser) {
    const info = await parser.getInfo({ parsePageInfo: true })

    const seen = new Set()
    const links = []

    for (const page of info.pages || []) {
        for (const link of page.links || []) {
            const url = typeof link.url === "string" ? link.url.trim() : ""
            if (!url || url.length > MAX_URL_LENGTH) continue

            let protocol
            try {
                protocol = new URL(url).protocol
            } catch {
                continue
            }
            if (!ALLOWED_PROTOCOLS.has(protocol)) continue

            const text = typeof link.text === "string"
                ? link.text.replace(/\s+/g, " ").trim().slice(0, MAX_LABEL_LENGTH)
                : ""

            const key = `${text}\u0000${url}`
            if (seen.has(key)) continue
            seen.add(key)

            links.push({ text, url })
            if (links.length >= MAX_LINKS) break
        }
    }

    return { links, pageCount: info.total || undefined }
}

function decodeHtmlAttribute(value) {
    return value
        .replace(/&amp;/gi, "&")
        .replace(/&quot;/gi, "\"")
        .replace(/&#0*39;|&apos;/gi, "'")
        .replace(/&#x0*26;/gi, "&")
        .replace(/&lt;/gi, "<")
        .replace(/&gt;/gi, ">")
        .trim()
}

/**
 * @description Removes every href in the generated HTML that is not one of the extracted URLs.
 * The anchor text stays; only the unverified link target is dropped. With no saved links
 * (old reports) every href is removed, so a URL can never be invented.
 */
function stripUnknownHrefs(html, allowedUrls = []) {
    const allowed = new Set(allowedUrls.map((u) => u.trim()))
    const removed = []

    // Any opening tag (<a>, <link>, <base>, <area>, svg <a>…) can carry an href.
    const cleaned = html.replace(/<[a-z][^>]*>/gi, (tag) => {
        // Match href="…", href='…' or href=… ; also catches odd spacing / casing.
        return tag.replace(/\s+(?:xlink:)?href\s*=\s*("([^"]*)"|'([^']*)'|[^\s>]+)/gi, (whole, raw, dq, sq) => {
            const value = decodeHtmlAttribute(dq ?? sq ?? raw)
            if (allowed.has(value)) return whole
            removed.push(value)
            return ""
        })
    })

    return { html: cleaned, removed }
}

module.exports = { extractPdfMeta, stripUnknownHrefs }
