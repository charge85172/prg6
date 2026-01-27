import { useState, useEffect } from "react";
import { createBrowserRouter, RouterProvider, Link, Outlet, useParams, useNavigate, useSearchParams } from "react-router";

// --- SLAY COMMENTS & CONFIG ---
// Yasss queen, we scheiden de layout van de logica!
function Layout() {
    return (
        <div className="max-w-2xl mx-auto p-8 bg-pink-50 min-h-screen font-sans">
            <nav className="mb-8 border-b border-pink-200 pb-4 flex gap-4">
                <Link to="/" className="text-pink-600 font-bold hover:text-pink-800 transition">✨ Alle Notes</Link>
                <Link to="/create" className="text-pink-600 font-bold hover:text-pink-800 transition">💅 Nieuwe Note Bakken</Link>
            </nav>
            <main>
                <Outlet />
            </main>
        </div>
    );
}

// --- COMPONENTS ---

// De Detail Pagina
function NoteDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [note, setNote] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({ title: '', body: '', author: '' });

    useEffect(() => {
        async function fetchNote() {
            try {
                const response = await fetch(`https://notes.basboot.nl/notes/${id}`, {
                    headers: { 'Accept': 'application/json' }
                });
                const data = await response.json();
                setNote(data);
                setEditForm({ title: data.title, body: data.body, author: data.author });
            } catch (error) {
                console.error("Die ene note ophalen is mislukt bestie:", error);
            }
        }
        fetchNote();
    }, [id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditForm({ ...editForm, [name]: value });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`https://notes.basboot.nl/notes/${id}`, {
                method: 'PUT',
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify(editForm)
            });
            if (response.ok) {
                const updatedNote = await response.json();
                setNote(updatedNote);
                setIsEditing(false);
            }
        } catch (error) {
            console.error("Update ging ff niet lekker:", error);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Zeker weten slopen?")) return;
        try {
            const response = await fetch(`https://notes.basboot.nl/notes/${id}`, {
                method: 'DELETE',
                headers: { 'Accept': 'application/json' }
            });
            if (response.ok) navigate("/");
        } catch (error) {
            console.error("Verwijderen is fubar:", error);
        }
    };

    if (!note) return <p className="text-pink-500 animate-pulse">Ff geduld, die note komt eraan...</p>;

    return (
        <div className="p-6 border-2 border-pink-100 rounded-xl shadow-lg bg-white">
            {isEditing ? (
                <form onSubmit={handleUpdate}>
                    <input name="title" value={editForm.title} onChange={handleInputChange} className="w-full p-3 border-2 border-pink-100 rounded-lg mb-4 font-bold text-xl focus:border-pink-400 outline-none" />
                    <textarea name="body" value={editForm.body} onChange={handleInputChange} className="w-full p-3 border-2 border-pink-100 rounded-lg mb-4 h-32 focus:border-pink-400 outline-none" />
                    <input name="author" value={editForm.author} onChange={handleInputChange} className="w-full p-3 border-2 border-pink-100 rounded-lg mb-4 text-sm focus:border-pink-400 outline-none" />
                    <div className="flex gap-2">
                        <button type="submit" className="bg-green-400 text-white px-6 py-2 rounded-full font-bold hover:bg-green-500 transition">Opslaan!</button>
                        <button type="button" onClick={() => setIsEditing(false)} className="bg-gray-300 px-6 py-2 rounded-full font-bold hover:bg-gray-400 transition">Annuleren</button>
                    </div>
                </form>
            ) : (
                <>
                    <h2 className="text-3xl font-extrabold mb-4 text-gray-800">{note.title}</h2>
                    <p className="text-gray-600 mb-6 whitespace-pre-wrap leading-relaxed">{note.body}</p>
                    <p className="text-sm font-medium text-pink-400 mb-6 text-right">✨ Geschreven door: {note.author}</p>
                    <div className="flex gap-4">
                        <button onClick={() => navigate("/")} className="text-pink-500 font-bold hover:underline">&larr; Terug</button>
                        <button onClick={() => setIsEditing(true)} className="bg-yellow-400 text-white px-4 py-2 rounded-lg font-bold hover:bg-yellow-500 transition">Aanpassen</button>
                        <button onClick={handleDelete} className="bg-red-400 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-500 transition">Wegflikkeren</button>
                    </div>
                </>
            )}
        </div>
    );
}

// De Home component (Nu met AUTHOR FILTER - Les 7)
function Home() {
    const [notes, setNotes] = useState([]);
    const [pagination, setPagination] = useState({});
    const [searchParams, setSearchParams] = useSearchParams();

    // We halen de params uit de URL
    const currentPage = parseInt(searchParams.get("page")) || 1;
    const currentSearch = searchParams.get("search") || "";
    const currentAuthor = searchParams.get("author") || ""; // NIEUW: Author filter!

    async function fetchNotes() {
        try {
            // Slay! We voegen de author parameter toe aan de fetch URL
            let url = `https://notes.basboot.nl/notes?page=${currentPage}&limit=5&search=${currentSearch}`;
            if (currentAuthor) {
                url += `&author=${currentAuthor}`;
            }

            const response = await fetch(url, {
                method: 'GET',
                headers: { 'Accept': 'application/json' }
            });
            const data = await response.json();
            setNotes(data.items);
            setPagination(data.pagination);
        } catch (error) {
            console.error("Lijst ophalen wasnt living la vida loca:", error);
        }
    }

    useEffect(() => {
        fetchNotes();
    }, [currentPage, currentSearch, currentAuthor]); // Trigger fetch als author verandert

    const handleSearch = (e) => {
        setSearchParams({ search: e.target.value, author: currentAuthor, page: 1 });
    };

    const handleAuthorFilter = (e) => {
        // Update de URL met de nieuwe author, reset naar pagina 1
        setSearchParams({ search: currentSearch, author: e.target.value, page: 1 });
    };

    return (
        <div>
            {/* Filters Section */}
            <div className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-pink-100">
                <h2 className="text-xl font-bold text-pink-600 mb-4">🔍 Vind je notes</h2>
                <div className="flex flex-col md:flex-row gap-4">
                    <input
                        type="text"
                        placeholder="Zoek op inhoud..."
                        value={currentSearch}
                        onChange={handleSearch}
                        className="flex-1 p-3 border-2 border-pink-100 rounded-lg focus:border-pink-400 outline-none transition"
                    />
                    {/* NIEUW: Author Filter Input */}
                    <input
                        type="text"
                        placeholder="Filter op auteur (bijv. SlayQueen)"
                        value={currentAuthor}
                        onChange={handleAuthorFilter}
                        className="flex-1 p-3 border-2 border-pink-100 rounded-lg focus:border-pink-400 outline-none transition"
                    />
                </div>
            </div>

            <ul className="space-y-4">
                {notes.length > 0 ? (
                    notes.map((note) => <Article key={note.id} item={note} />)
                ) : (
                    <div className="text-center py-10 text-gray-400">
                        <p>Geen notes gevonden bestie... 💅</p>
                    </div>
                )}
            </ul>

            {/* Pagination */}
            <div className="mt-8 flex justify-center gap-4 items-center">
                <button
                    disabled={currentPage <= 1}
                    onClick={() => setSearchParams({ search: currentSearch, author: currentAuthor, page: currentPage - 1 })}
                    className="bg-pink-100 text-pink-600 px-4 py-2 rounded-lg font-bold disabled:opacity-30 hover:bg-pink-200 transition"
                >
                    Vorige
                </button>
                <span className="font-bold text-gray-600">Pagina {currentPage} van {pagination.totalPages}</span>
                <button
                    disabled={currentPage >= pagination.totalPages}
                    onClick={() => setSearchParams({ search: currentSearch, author: currentAuthor, page: currentPage + 1 })}
                    className="bg-pink-100 text-pink-600 px-4 py-2 rounded-lg font-bold disabled:opacity-30 hover:bg-pink-200 transition"
                >
                    Volgende
                </button>
            </div>
        </div>
    );
}

function NoteForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ title: '', body: '', author: '' });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("https://notes.basboot.nl/notes", {
                method: 'POST',
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) navigate("/");
        } catch (error) {
            console.error("Nieuwe note was too stunned to speak :", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 border-2 border-pink-100 rounded-xl bg-white shadow-lg">
            <h3 className="font-bold mb-6 text-2xl text-pink-600">💅 Nieuwe Note Bakken</h3>
            <input name="title" placeholder="Titel" value={formData.title} onChange={handleInputChange} className="w-full p-3 border-2 border-pink-100 rounded-lg mb-4 focus:border-pink-400 outline-none" />
            <textarea name="body" placeholder="Spill the tea..." value={formData.body} onChange={handleInputChange} className="w-full p-3 border-2 border-pink-100 rounded-lg mb-4 h-32 focus:border-pink-400 outline-none" />
            <input name="author" placeholder="Wie ben je?" value={formData.author} onChange={handleInputChange} className="w-full p-3 border-2 border-pink-100 rounded-lg mb-4 focus:border-pink-400 outline-none" />
            <button type="submit" className="w-full bg-pink-500 text-white px-4 py-3 rounded-lg font-bold hover:bg-pink-600 transition shadow-md">Hoppa, opslaan</button>
        </form>
    );
}

function Article({ item }) {
    return (
        <li>
            <article className="p-6 border border-gray-100 rounded-xl shadow-sm bg-white hover:shadow-md transition duration-300 border-l-4 border-l-pink-400 group">
                <Link to={`/notes/${item.id}`} className="font-bold text-xl mb-2 text-gray-800 group-hover:text-pink-500 transition">
                    {item.title}
                </Link>
                <p className="text-gray-600 truncate mt-2">{item.body}</p>
                <p className="text-xs font-bold text-pink-400 mt-4 text-right uppercase tracking-wide">✨ {item.author}</p>
            </article>
        </li>
    );
}

// --- ROUTER CONFIG ---

const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/create", element: <NoteForm /> },
            { path: "/notes/:id", element: <NoteDetail /> },
        ],
    },
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;