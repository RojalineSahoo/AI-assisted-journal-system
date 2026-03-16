import { pipeline } from "@xenova/transformers"

let classifier = null

// cache for repeated analysis
const cache = new Map()

async function analyzeText(text) {

if (cache.has(text)) {
return cache.get(text)
}

if (!classifier) {
classifier = await pipeline(
"text-classification",
"Xenova/distilbert-base-uncased-finetuned-sst-2-english"
)
}

const result = await classifier(text)

const emotion = result[0].label.toLowerCase()

const keywords = text
.toLowerCase()
.replace(/[^\w\s]/g, "")
.split(" ")
.filter(word => word.length > 3)
.slice(0,5)

const output = {
emotion,
keywords,
summary: `User expressed ${emotion} sentiment`
}

// store in cache
cache.set(text, output)

return output

}

export default analyzeText