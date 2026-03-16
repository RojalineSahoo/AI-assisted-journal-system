import Journal from "../models/Journal.js"
import analyzeText from "../services/llmService.js"

export const createJournal = async (req, res) => {

try {

const { userId, ambience, text } = req.body

const journal = new Journal({
userId,
ambience,
text
})

await journal.save()

const result = await analyzeText(text)

journal.emotion = result.emotion
journal.keywords = result.keywords
journal.summary = result.summary

await journal.save()

res.status(201).json(journal)

} catch (error) {

res.status(500).json({ error: error.message })

}

}

export const getEntries = async (req,res)=>{

try{

const entries = await Journal.find({
userId:req.params.userId
})

res.json(entries)

}catch(error){

res.status(500).json({error:error.message})

}

}

export const analyzeJournal = async (req, res) => {

try {

const { text, journalId } = req.body

const result = await analyzeText(text)

if (journalId) {

await Journal.findByIdAndUpdate(
journalId,
{
emotion: result.emotion,
keywords: result.keywords,
summary: result.summary
}
)

}

res.json(result)

} catch(error){

res.status(500).json({ error: error.message })

}

}

export const getInsights = async (req, res) => {

try {

const entries = await Journal.find({
userId: req.params.userId
})

const totalEntries = entries.length

const emotionCount = {}
const ambienceCount = {}
let keywords = []

entries.forEach(entry => {

if(entry.emotion){
emotionCount[entry.emotion] =
(emotionCount[entry.emotion] || 0) + 1
}

if(entry.ambience){
ambienceCount[entry.ambience] =
(ambienceCount[entry.ambience] || 0) + 1
}

if(entry.keywords){
keywords.push(...entry.keywords)
}

})

const topEmotion =
Object.keys(emotionCount).reduce((a,b)=>
emotionCount[a] > emotionCount[b] ? a : b,
Object.keys(emotionCount)[0]
)

const mostUsedAmbience =
Object.keys(ambienceCount).reduce((a,b)=>
ambienceCount[a] > ambienceCount[b] ? a : b,
Object.keys(ambienceCount)[0]
)

const recentKeywords = keywords.slice(-5)

res.json({
totalEntries,
topEmotion,
mostUsedAmbience,
recentKeywords
})

} catch(error){

res.status(500).json({ error: error.message })

}

}

export const deleteEntry = async (req, res) => {

try {

await Journal.findByIdAndDelete(req.params.id)

res.json({ message: "Entry deleted successfully" })

} catch (error) {

res.status(500).json({ error: error.message })

}

}