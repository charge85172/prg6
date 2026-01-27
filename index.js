import express from "express";
import mongoose from "mongoose";
import { faker } from '@faker-js/faker';
import Note from "./models/Note.js";

const app = express();

// --- MIDDLEWARE ---

// 1. CORS: HANDMATIG (Geen package nodig, wij zijn pro's)
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*"); // Iedereen mag binnenkomen, gezellig!
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

// 2. Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Opdracht 6.1: Alleen JSON accepteren
app.use((req, res, next) => {
    if (req.method !== "OPTIONS" && req.headers.accept !== "application/json") {
        return res.status(406).json({ error: "Alleen application/json wordt geaccepteerd, sorry babes." });
    }
    next();
});

// Verbinding maken
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("ze blootoof dewais is connecteda succesfullay"))
    .catch(e => console.log("Database verbinding is naar de tering:", e));

// --- ROUTES ---

// OPTIONS
app.options("/notes", (req, res) => {
    res.header("Allow", "GET,POST,OPTIONS");
    res.header("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    res.status(204).send();
});

app.options("/notes/:id", (req, res) => {
    res.header("Allow", "GET,PUT,DELETE,OPTIONS");
    res.header("Access-Control-Allow-Methods", "GET,PUT,DELETE,OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    res.status(204).send();
});

// GET: Alle notes ophalen met FILTERING & PAGINATION (Les 7 Upgrade!)
app.get("/notes", async (req, res) => {
    try {
        // --- 1. PAGINATION SETUP ---
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;

        // --- 2. FILTERING SETUP ---
        const query = {};
        if (req.query.author) {
            query.author = { $regex: req.query.author, $options: "i" };
        }

        // --- 3. DATABASE ACTIE ---
        const totalItems = await Note.countDocuments(query);
        const totalPages = Math.ceil(totalItems / limit);
        const skip = (page - 1) * limit;

        const notes = await Note.find(query)
            .skip(skip)
            .limit(limit)
            .select("title author");

        // --- 4. RESPONSE BOUWEN ---
        const baseUrl = "http://145.24.237.24:8000/notes"; // Pas aan naar jouw IP als dat moet!

        // NIEUW VOOR LES 7: Caching Header
        // Dit vertelt de browser: "Je mag dit 60 seconden onthouden"
        res.header("Cache-Control", "public, max-age=60");

        res.json({
            items: notes,
            _links: {
                self: { href: baseUrl },
                collection: { href: baseUrl }
            },
            pagination: {
                currentPage: page,
                currentItems: notes.length,
                totalPages: totalPages,
                totalItems: totalItems,
                _links: {
                    first: {
                        page: 1,
                        href: `${baseUrl}?page=1&limit=${limit}`
                    },
                    last: {
                        page: totalPages,
                        href: `${baseUrl}?page=${totalPages}&limit=${limit}`
                    },
                    previous: page > 1 ? {
                        page: page - 1,
                        href: `${baseUrl}?page=${page - 1}&limit=${limit}`
                    } : null,
                    next: page < totalPages ? {
                        page: page + 1,
                        href: `${baseUrl}?page=${page + 1}&limit=${limit}`
                    } : null
                }
            }
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Ophalen mislukt, fuck my fucking chungus life." });
    }
});

// GET detail
app.get("/notes/:id", async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({ error: "Note niet gevonden, heb je wel goed gekeken?" });
        }
        res.json(note);
    } catch (e) {
        res.status(404).json({ error: "Note niet gevonden of ID is not living la vida loca." });
    }
});

// POST
app.post("/notes", async (req, res) => {
    try {
        const newNote = await Note.create(req.body);
        res.status(201).json(newNote);
    } catch (e) {
        res.status(400).json({ error: "Aanmaken mislukt, kun je kijken ofnie?" });
    }
});

// SEED
app.post("/notes/seed", async (req, res) => {
    try {
        await Note.deleteMany({});
        const amount = req.body.amount || 10;

        for (let i = 0; i < amount; i++) {
            await Note.create({
                title: faker.lorem.sentence(),
                body: faker.lorem.paragraph(),
                author: faker.person.fullName(),
                date: faker.date.past(),
                status: faker.helpers.arrayElement(['draft', 'published', 'archived']),
                views: faker.number.int({ min: 0, max: 5000 }),
                category: faker.word.noun()
            });
        }
        res.status(201).json({ message: `${amount} notes erin gesmeten, slay!` });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Seeding mislukt, Faker snapt er niks van." });
    }
});

// PUT
app.put("/notes/:id", async (req, res) => {
    try {
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedNote) {
            return res.status(404).json({ error: "Bitch i cant see!! open yo eyes, bitch... i cant seeeee." });
        }
        res.status(200).json(updatedNote);
    } catch (e) {
        res.status(400).json({ error: "Update mislukt." });
    }
});

// DELETE
app.delete("/notes/:id", async (req, res) => {
    try {
        const deleted = await Note.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: "bruh note bestond al niet meer." });
        }
        res.status(204).send();
    } catch (e) {
        res.status(400).json({ error: "Verwijderen mislukt." });
    }
});

// --- SERVER STARTEN ---
const port = process.env.EXPRESS_PORT || 8000;
app.listen(port, () => {
    console.log(`slayyy, server luistert nu op poort ${port}`);
});