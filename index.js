// index.js
import express from "express";

const app = express();

// Stap 2: De array met data die we gaan serveren
const notes = [
    { id: 1, title: "Eerste server note", body: "Dit komt nu van MIJN server mapangpang!", author: "Bas" },
    { id: 2, title: "Tweede server note", body: "Nog steeds lorem ipsum shit", author: "Piet" },
    { id: 3, title: "Derde server note", body: "slay, we zijn live", author: "Jan" },
];

// Stap 3: Een simpele route om te testen
app.get("/", (req, res) => {
    res.json({ message: "Hello World! ofzo lol" });
});

// Stap 4: De collectie route
app.get("/notes", (req, res) => {
    console.log("Iemand wil alle fucking notes zien, hier iguess");
    res.json(notes);
});

// Stap 5: De detail route
app.get("/notes/:id", (req, res) => {
    const noteId = req.params.id;
    console.log(`Iemand zoekt note nummer ${noteId}`);

    const note = notes.find(n => n.id === parseInt(noteId));

    if (note) {
        res.json(note);
    } else {
        res.status(404).json({ error: "Note niet gevonden bro" });
    }
});

// Stap 6: De server aanzetten
const port = process.env.EXPRESS_PORT || 8000;

app.listen(port, () => {
    console.log(`slayyy, server luistert nu op poort ${port}`);
});