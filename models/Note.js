import mongoose from "mongoose";

const NoteSchema = new mongoose.Schema({
    title: { type: String, required: true },
    body: { type: String, required: true },
    author: { type: String, required: true },
    date: { type: Date },
    status: { type: String },
    views: { type: Number },
    category: { type: String }
}, {
    // 👇 DIT IS DE MAGIE VOOR LES 7
    timestamps: true,
    toJSON: {
        virtuals: true,
        versionKey: false,
        transform: (doc, ret) => {
            // Pas deze aan naar jouw IP
            const baseUrl = "http://145.24.237.24:8000";
            ret._links = {
                self: { href: `${baseUrl}/notes/${ret._id}` },
                collection: { href: `${baseUrl}/notes` }
            };
            delete ret._id;
        }
    }
});

const Note = mongoose.model("Note", NoteSchema);
export default Note;