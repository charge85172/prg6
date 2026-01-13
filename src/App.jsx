//LES 1


// import { useState} from "react";
//
// function Article({item}){
//     {/*hierzo zet je dus een li met de component({voorwaarde})
//         dus dan is het li component.title
//         <li>{item.title}</li> wordt nu aangepast met tailwind styling enzo
//
//         OH EN DOE GEEN COMMENTS IN JE BARE RETURN DAN DOET REACT FF CRASHOUT
//     */}
//     return(
//         <li className={"mb-4"}> {/*ff wat afstand tussen de lijst items doen*/}
//             <article className="p-4 border rounded shadow bg-white">
//                 {/*de titel van de artikel wordt dan een h2 met tailwind styling*/}
//                 <h2 className="font-bold text-xl mb-2">{item.title}</h2>
//
//                 {/*en dan de content in een paragraftakkes wlehh*/}
//                 <p className="text-gray-700">{item.content}</p>
//             </article>
//         </li>
//     )
// }
//
// //nu een functie voor de add article knop,
// //deze ff stylen naar blauw met tailwind
// //onAdd is een event listener, die vangt de prop op.
// //onAdd in onClick is de functie doorgeven aan de knop
// function AddArticleButton({onAdd}){
//     return(
//         <button
//             onClick={onAdd}
//             className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
//             Artikel toevoegen
//         </button>
//     )
// }
//
// function App() {
//     //nu ff de variabele veranderen naar STATE,
//     // dit zorgt er voor dat als ik straks setarticles ga gebruiken,
//     //react de lijst automatisch opnieuw rendert
//     const [articles, setArticles] = useState([
//         {title: "Eerste artikel", content: "Ff lorem ipsum enz jatoch"},
//         {title: "Tweede artikel", content: "Ff lorem ipsum enz jatoch"},
//         {title: "Derde artikel", content: "Ff lorem ipsum enz jatoch"},
//     ]);
//     function addArticle(){
//         const newArticle = {
//             title: "Nieuw Artikel " + (articles.length + 1),
//             content: "Nieuwe lorum impostor?!!!"
//         };
//         //oke dit heet dus spread operator,
//         //je kopieert de oude lijst
//         //en daarna voeg je de nieuwe lijst toe
//         setArticles([...articles, newArticle]);
//     }
//
//     return (
//         <div className="p-8">
//         <ul>
//             {/*nu maak ik dan een lijst,
//             waarin er items komen zolang er nieuwe articles zijn in die array.
//             elke item laat de titel van dat artikel zien
//
//             de code is dus:
//             {array.map((arrayitemding, index) => ( <li key={index}>{array.title}</li>))}
//             .map() pakt dus je array variabele en maakt een soort undercover array
//             die is dan weer soortvan geseed met je shit die je geschreven hebt
//             en dan heb je dus een soort forloop
//             best cool i guess
//
//             oke nu haal ik die shit weer weg en zet ik het in een andere function
//             dit is dan de component, en hierzo in de map schrijf je dan
//             component, key(waar die dus in gaat), en de item, die doorgegeven wordt naar
//             de component, en in de component gebeurt dan iets anders, daar zet ik dan weer comments
//
//             */}
//             {articles.map((article, index) => (
//                 // Vervang <li> door component Article.
//                 // Geef de data door via item={} en de key via key={}
//                 <Article key={index} item={article} />
//             ))}
//         </ul>
//             {/*en dan ofc de knop wel gewoon toevoegen
//             oh en de add functie door geven als prop genaamd onAdd
//             */}
//         <AddArticleButton onAdd={addArticle}/>
//         </div>
//         );
// }
//
// export default App

//LES 2

// import { useState, useEffect } from "react";
//
// // 1. Het Formulier Component
// function NoteForm({ onNoteAdded }) { // We vangen de callback-functie op als prop
//     const [formData, setFormData] = useState({
//         title: '',
//         body: '',
//         author: ''
//     });
//
//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({
//             ...formData,
//             [name]: value
//         });
//     };
//
//     const handleSubmit = async (e) => {
//         e.preventDefault(); // Niet de pagina verversen, we doen dit met AJAX/Fetch!
//
//         try {
//             // DE MAGIE: Data opsturen naar de server
//             const response = await fetch("https://notes.basboot.nl/notes", {
//                 method: 'POST', // We maken een nieuwe note aan
//                 headers: {
//                     'Accept': 'application/json',
//                     'Content-Type': 'application/json' // Server moet weten dat we JSON sturen
//                 },
//                 body: JSON.stringify(formData) // Ons object naar een string omzetten
//             });
//
//             if (response.ok) {
//                 // 1. Vertel de App dat er een note bij is, zodat hij fetchNotes() uitvoert
//                 onNoteAdded();
//
//                 // 2. Formulier leegmaken voor de volgende ronde
//                 setFormData({ title: '', body: '', author: '' });
//
//                 console.log("Note succesvol opgeslagen!");
//             }
//         } catch (error) {
//             console.error("Fout bij opslaan:", error);
//         }
//     };
//
//     return (
//         <form onSubmit={handleSubmit} className="mb-8 p-4 border rounded bg-gray-50 shadow-sm">
//             <h3 className="font-bold mb-2">Nieuwe Note Toevoegen</h3>
//             <div className="mb-4">
//                 <input
//                     name="title"
//                     placeholder="Titel"
//                     value={formData.title}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded"
//                 />
//             </div>
//             <div className="mb-4">
//                 <textarea
//                     name="body"
//                     placeholder="Inhoud"
//                     value={formData.body}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded"
//                 />
//             </div>
//             <div className="mb-4">
//                 <input
//                     name="author"
//                     placeholder="Auteur"
//                     value={formData.author}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded"
//                 />
//             </div>
//             <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition">
//                 Note Opslaan
//             </button>
//         </form>
//     );
// }
//
// // 2. Het Artikel Component
// function Article({ item }) {
//     return (
//         <li className={"mb-4"}>
//             <article className="p-4 border rounded shadow bg-white">
//                 <h2 className="font-bold text-xl mb-2">{item.title}</h2>
//                 <p className="text-gray-700">{item.body}</p>
//                 {item.author && (
//                     <p className="text-sm italic text-gray-500 mt-2 text-right">- {item.author}</p>
//                 )}
//             </article>
//         </li>
//     );
// }
//
// // 3. De Hoofd App
// function App() {
//     const [notes, setNotes] = useState([]);
//
//     // We halen fetchNotes uit de useEffect zodat we hem vaker kunnen gebruiken
//     async function fetchNotes() {
//         try {
//             const response = await fetch("https://notes.basboot.nl/notes", {
//                 method: 'GET',
//                 headers: { 'Accept': 'application/json' }
//             });
//             const data = await response.json();
//             setNotes(data);
//         } catch (error) {
//             console.error("Lijst ophalen mislukt:", error);
//         }
//     }
//
//     // Alleen aanroepen bij de allereerste keer laden
//     useEffect(() => {
//         fetchNotes();
//     }, []);
//
//     return (
//         <div className="max-w-2xl mx-auto p-8">
//             <h1 className="text-3xl font-bold mb-6 text-blue-600">Mijn Note App</h1>
//
//             {/* We geven fetchNotes door aan het formulier als 'onNoteAdded' prop */}
//             <NoteForm onNoteAdded={fetchNotes} />
//
//             <hr className="my-8" />
//
//             <ul>
//                 {notes.length > 0 ? (
//                     notes.map((note, index) => (
//                         <Article key={note.id || index} item={note} />
//                     ))
//                 ) : (
//                     <p>Laden van de notes...</p>
//                 )}
//             </ul>
//         </div>
//     );
// }
//
// export default App;

//LES 3
//
// import { useState, useEffect } from "react";
// import { createBrowserRouter, RouterProvider, Link, Outlet, useParams, useNavigate, useSearchParams } from "react-router";
//
// // --- COMPONENTS ---
//
// function Layout() {
//     return (
//         <div className="max-w-2xl mx-auto p-8">
//             <nav className="mb-8 border-b pb-4 flex gap-4">
//                 <Link to="/" className="text-blue-500 hover:underline">Alle Notes</Link>
//                 <Link to="/create" className="text-blue-500 hover:underline">Nieuwe Note Bakken</Link>
//             </nav>
//             <main>
//                 <Outlet />
//             </main>
//         </div>
//     );
// }
//
// // De Detail Pagina (met die PUT en DELETE acties van net)
// function NoteDetail() {
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const [note, setNote] = useState(null);
//     const [isEditing, setIsEditing] = useState(false);
//     const [editForm, setEditForm] = useState({ title: '', body: '', author: '' });
//
//     useEffect(() => {
//         async function fetchNote() {
//             try {
//                 const response = await fetch(`https://notes.basboot.nl/notes/${id}`, {
//                     headers: { 'Accept': 'application/json' }
//                 });
//                 const data = await response.json();
//                 setNote(data);
//                 setEditForm({ title: data.title, body: data.body, author: data.author });
//             } catch (error) {
//                 console.error("Die ene note ophalen is mislukt bro:", error);
//             }
//         }
//         fetchNote();
//     }, [id]);
//
//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setEditForm({ ...editForm, [name]: value });
//     };
//
//     const handleUpdate = async (e) => {
//         e.preventDefault();
//         try {
//             const response = await fetch(`https://notes.basboot.nl/notes/${id}`, {
//                 method: 'PUT',
//                 headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
//                 body: JSON.stringify(editForm)
//             });
//             if (response.ok) {
//                 const updatedNote = await response.json();
//                 setNote(updatedNote);
//                 setIsEditing(false);
//             }
//         } catch (error) {
//             console.error("Update ging ff niet lekker:", error);
//         }
//     };
//
//     const handleDelete = async () => {
//         if (!window.confirm("Zeker weten slopen?")) return;
//         try {
//             const response = await fetch(`https://notes.basboot.nl/notes/${id}`, {
//                 method: 'DELETE',
//                 headers: { 'Accept': 'application/json' }
//             });
//             if (response.ok) navigate("/");
//         } catch (error) {
//             console.error("Verwijderen is fubar:", error);
//         }
//     };
//
//     if (!note) return <p>Ff geduld, die note komt eraan...</p>;
//
//     return (
//         <div className="p-4 border rounded shadow bg-white">
//             {isEditing ? (
//                 <form onSubmit={handleUpdate}>
//                     <input name="title" value={editForm.title} onChange={handleInputChange} className="w-full p-2 border rounded mb-4 font-bold text-xl" />
//                     <textarea name="body" value={editForm.body} onChange={handleInputChange} className="w-full p-2 border rounded mb-4 h-32" />
//                     <input name="author" value={editForm.author} onChange={handleInputChange} className="w-full p-2 border rounded mb-4 text-sm" />
//                     <div className="flex gap-2">
//                         <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Opslaan!</button>
//                         <button type="button" onClick={() => setIsEditing(false)} className="bg-gray-300 px-4 py-2 rounded">Annuleren</button>
//                     </div>
//                 </form>
//             ) : (
//                 <>
//                     <h2 className="text-2xl font-bold mb-4">{note.title}</h2>
//                     <p className="text-gray-700 mb-6 whitespace-pre-wrap">{note.body}</p>
//                     <p className="text-sm italic text-gray-500 mb-6">Door: {note.author}</p>
//                     <div className="flex gap-4">
//                         <button onClick={() => navigate("/")} className="text-blue-500 hover:underline">&larr; Terug</button>
//                         <button onClick={() => setIsEditing(true)} className="bg-yellow-500 text-white px-4 py-2 rounded">Aanpassen</button>
//                         <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded">Wegflikkeren</button>
//                     </div>
//                 </>
//             )}
//         </div>
//     );
// }
//
// // De Home component (Nu met Zoeken en Pagination - Opdracht 3.5 & 3.6)
// function Home() {
//     const [notes, setNotes] = useState([]);
//     const [pagination, setPagination] = useState({}); // Om bij te houden hoeveel pagina's er zijn
//     const [searchParams, setSearchParams] = useSearchParams(); // Voor die zoekterm in de URL
//
//     // We halen de huidige pagina en zoekterm uit de URL, of we pakken de default
//     const currentPage = parseInt(searchParams.get("page")) || 1;
//     const currentSearch = searchParams.get("search") || "";
//
//     async function fetchNotes() {
//         try {
//             // We plakken de page, limit en search in de URL voor de API
//             const response = await fetch(`https://notes.basboot.nl/notes?page=${currentPage}&limit=5&search=${currentSearch}`, {
//                 method: 'GET',
//                 headers: { 'Accept': 'application/json' }
//             });
//             const data = await response.json();
//             setNotes(data.items); // De notes zelf
//             setPagination(data.pagination); // De info over de pagina's
//         } catch (error) {
//             console.error("Lijst ophalen is mislukt:", error);
//         }
//     }
//
//     useEffect(() => {
//         fetchNotes();
//     }, [currentPage, currentSearch]); // Als je een andere pagina kiest of zoekt, moet 'ie opnieuw laden
//
//     const handleSearch = (e) => {
//         // We updaten de URL met je zoekterm, dan gaat die useEffect vanzelf draaien
//         setSearchParams({ search: e.target.value, page: 1 }); // Terug naar pagina 1 bij nieuw zoeken
//     };
//
//     return (
//         <div>
//             {/* Zoekbalkje fixen (Opdracht 3.6) */}
//             <div className="mb-6">
//                 <input
//                     type="text"
//                     placeholder="Zoek een note..."
//                     value={currentSearch}
//                     onChange={handleSearch}
//                     className="w-full p-2 border rounded shadow-sm focus:ring-2 focus:ring-blue-300 outline-none"
//                 />
//             </div>
//
//             <ul>
//                 {notes.length > 0 ? (
//                     notes.map((note) => <Article key={note.id} item={note} />)
//                 ) : (
//                     <p>Geen notes gevonden met deze zoekterm...</p>
//                 )}
//             </ul>
//
//             {/* Pagination knoppen (Opdracht 3.5) */}
//             <div className="mt-8 flex justify-center gap-4 items-center">
//                 <button
//                     disabled={currentPage <= 1}
//                     onClick={() => setSearchParams({ search: currentSearch, page: currentPage - 1 })}
//                     className="bg-gray-200 px-4 py-2 rounded disabled:opacity-30"
//                 >
//                     Vorige
//                 </button>
//                 <span className="font-bold text-gray-600">Pagina {currentPage} van {pagination.totalPages}</span>
//                 <button
//                     disabled={currentPage >= pagination.totalPages}
//                     onClick={() => setSearchParams({ search: currentSearch, page: currentPage + 1 })}
//                     className="bg-gray-200 px-4 py-2 rounded disabled:opacity-30"
//                 >
//                     Volgende
//                 </button>
//             </div>
//         </div>
//     );
// }
//
// function NoteForm() {
//     const navigate = useNavigate();
//     const [formData, setFormData] = useState({ title: '', body: '', author: '' });
//
//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({ ...formData, [name]: value });
//     };
//
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const response = await fetch("https://notes.basboot.nl/notes", {
//                 method: 'POST',
//                 headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
//                 body: JSON.stringify(formData)
//             });
//             if (response.ok) navigate("/");
//         } catch (error) {
//             console.error("Nieuwe note bakken mislukt:", error);
//         }
//     };
//
//     return (
//         <form onSubmit={handleSubmit} className="p-4 border rounded bg-gray-50 shadow-sm">
//             <h3 className="font-bold mb-4 text-xl text-blue-600">Nieuwe Note Bakken</h3>
//             <input name="title" placeholder="Titel" value={formData.title} onChange={handleInputChange} className="w-full p-2 border rounded mb-4" />
//             <textarea name="body" placeholder="Wat wil je kwijt?" value={formData.body} onChange={handleInputChange} className="w-full p-2 border rounded mb-4" />
//             <input name="author" placeholder="Wie ben je?" value={formData.author} onChange={handleInputChange} className="w-full p-2 border rounded mb-4" />
//             <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded font-bold hover:bg-green-600 transition">Hoppa, opslaan</button>
//         </form>
//     );
// }
//
// function Article({ item }) {
//     return (
//         <li className="mb-4">
//             <article className="p-4 border rounded shadow bg-white hover:bg-gray-50 transition border-l-4 border-l-blue-500">
//                 <Link to={`/notes/${item.id}`} className="font-bold text-xl mb-2 text-blue-600 hover:underline">
//                     {item.title}
//                 </Link>
//                 <p className="text-gray-700 truncate">{item.body}</p>
//                 <p className="text-sm italic text-gray-500 mt-2 text-right">- {item.author}</p>
//             </article>
//         </li>
//     );
// }
//
// // --- ROUTER CONFIG ---
//
// const router = createBrowserRouter([
//     {
//         element: <Layout />,
//         children: [
//             { path: "/", element: <Home /> },
//             { path: "/create", element: <NoteForm /> },
//             { path: "/notes/:id", element: <NoteDetail /> },
//         ],
//     },
// ]);
//
// function App() {
//     return <RouterProvider router={router} />;
// }
//
// export default App;

// LES 4: Je eigen server bakken met Express!
// Stap 1: Express importeren. Dit is de motor van je server
import express from "express";

const app = express();

// Stap 2: De array met data die we gaan serveren (je oude vertrouwde lijst)
const notes = [
    { id: 1, title: "Eerste server note", body: "Dit komt nu van MIJN eigen server!", author: "Bas" },
    { id: 2, title: "Tweede server note", body: "Nog steeds lorem ipsum troep", author: "Piet" },
    { id: 3, title: "Derde server note", body: "Hoppa, we zijn live", author: "Jan" },
];

// Stap 3: Een simpele route maken om te testen of de boel niet ontploft
// Als je naar http://localhost:PORT/ gaat, krijg je dit JSON object terug
app.get("/", (req, res) => {
    // We sturen het terug als JSON, want dat vreet die front-end het liefst
    res.json({ message: "Hello World! De server draait als een zonnetje" });
});

// Stap 4: De collectie route. Hier trekken we de hele lijst uit de kast
app.get("/notes", (req, res) => {
    console.log("Iemand wil alle notes zien, hier heb je ze!");
    res.json(notes);
});

// Stap 5: De detail route. We gebruiken :id om een specifiek ding te pakken
app.get("/notes/:id", (req, res) => {
    const noteId = req.params.id; // Pakt dat ID uit de URL balk
    console.log(`Iemand zoekt note nummer ${noteId}`);

    // We zoeken in onze array naar de note met het juiste ID
    const note = notes.find(n => n.id === parseInt(noteId));

    if (note) {
        res.json(note); // Gevonden! Stuur die hap terug
    } else {
        // Als je onzin intypt krijg je een dikke 404
        res.status(404).json({ error: "Note niet gevonden bro" });
    }
});

// Stap 6: De server aanzetten en laten luisteren op een poort
// We gebruiken process.env om het poortnummer uit je .env bestand te vissen
const port = process.env.EXPRESS_PORT || 8000;

app.listen(port, () => {
    console.log(`Hoppa! Je server luistert nu op poort ${port}`);
});