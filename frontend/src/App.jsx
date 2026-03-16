import { useState, useEffect } from "react";
import axios from "axios";

function App() {

const [text, setText] = useState("");
const [ambience, setAmbience] = useState("forest");
const [entries, setEntries] = useState([]);
const [insights, setInsights] = useState(null);
const [loading, setLoading] = useState(false);

const userId = "123";

// Load entries when page opens
useEffect(() => {

const fetchEntries = async () => {

try {

const res = await axios.get(
`http://localhost:5000/api/journal/${userId}`
);

setEntries(res.data);

} catch (err) {
console.error(err);
}

};

fetchEntries();

}, []);

// Save journal entry
const saveJournal = async () => {

if (!text.trim()) return;

try {

const res = await axios.post(
"http://localhost:5000/api/journal",
{
userId,
ambience,
text
}
);

setEntries([...entries, res.data]);
setText("");

} catch (err) {
console.error(err);
}

};

// Analyze entry
const analyzeEntry = async (entry) => {

try {

await axios.post(
"http://localhost:5000/api/journal/analyze",
{
text: entry.text,
journalId: entry._id
}
);

alert("Analysis completed");

} catch (err) {
console.error(err);
}

};

// Delete entry
const deleteEntry = async (id) => {

try {

await axios.delete(
`http://localhost:5000/api/journal/${id}`
);

setEntries(entries.filter(entry => entry._id !== id));

} catch (err) {
console.error(err);
}

};

// Load insights
const loadInsights = async () => {

try {

setLoading(true);

const res = await axios.get(
`http://localhost:5000/api/journal/insights/${userId}`
);

setInsights(res.data);

setLoading(false);

} catch (err) {
console.error(err);
}

};

return (

<div style={{ padding: "40px", fontFamily: "Arial" }}>

<h2>AI Journal</h2>

<h4>Select Ambience</h4>

<select
value={ambience}
onChange={(e) => setAmbience(e.target.value)}

>

<option value="forest">Forest</option>
<option value="ocean">Ocean</option>
<option value="mountain">Mountain</option>

</select>

<br /><br />

<textarea
value={text}
onChange={(e) => setText(e.target.value)}
rows="5"
cols="50"
placeholder="Write your journal..."
/>


<br /><br />


<button onClick={saveJournal}>
Save Entry
</button>


<hr />


<h3>Entries</h3>

{entries.length === 0 && <p>No entries yet.</p>}

{entries.map((entry) => (

<div key={entry._id} style={{ marginBottom: "20px" }}>

<p>{entry.text}</p>

<p>
<b>Ambience:</b> {entry.ambience}
</p>

<p>
<b>Date:</b> {new Date(entry.createdAt).toLocaleString()}
</p>

<button onClick={() => analyzeEntry(entry)}>
Analyze
</button>

<button
onClick={() => deleteEntry(entry._id)}
style={{ marginLeft: "10px", color: "red" }}
>
Delete
</button>

</div>

))}


<hr />


<button onClick={loadInsights}>
Load Insights
</button>


{loading && <p>Loading insights...</p>}


{insights && (

<div style={{ marginTop: "20px" }}>

<p>Total Entries: {insights.totalEntries}</p>

<p>Top Emotion: {insights.topEmotion}</p>

<p>Most Used Ambience: {insights.mostUsedAmbience}</p>

<p>Keywords: {insights.recentKeywords.join(", ")}</p>

</div>

)}

</div>

);

}

export default App;
