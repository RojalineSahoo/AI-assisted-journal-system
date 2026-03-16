import express from "express"

import {
createJournal,
getEntries,
analyzeJournal,
getInsights,
deleteEntry
} from "../controllers/journalController.js"

const router = express.Router()

router.post("/", createJournal)

router.get("/:userId", getEntries)

router.post("/analyze", analyzeJournal)

router.get("/insights/:userId", getInsights)

router.delete("/:id", deleteEntry)

export default router