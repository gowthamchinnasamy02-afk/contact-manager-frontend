import React from "react";
import { useEffect, useState } from "react";
import API from "../api/axios";
import "../styles/categories.css";

const Categories = () => {
    const [cats, setCats] = useState([]);
    const [name, setName] = useState('');
    const [editId, setEditId] = useState(null);

    useEffect(() => { load(); }, []);

    const load = async () => {
        const { data } = await API.get('/categories');
        setCats(data);
    };

    const save = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        if (editId) await API.put(`/categories/${editId}`, { name });
        else await API.post('/categories', { name });
        setName(''); setEditId(null); load();
    };

    const edit = (c) => { setName(c.name); setEditId(c._id); };

    const del = async (id) => {
        if (!window.confirm('Delete this category?')) return;
        await API.delete(`/categories/${id}`); load();
    };

    return (
        <section className="categories-page">

            <div className="category-form-card">
                <form className="category-form" onSubmit={save}>
                    <input
                        placeholder="Category name..."
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <button type="submit">
                        {editId ? "Update" : "+ Add"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => {
                                setEditId(null);
                                setName("");
                            }}>Cancel
                        </button>
                    )}
                </form>
            </div>

            <div className="category-grid">
                {cats.map((c) => (
                    <div key={c._id} className="category-card">

                        <h3>{c.name}</h3>

                        <div className="category-actions">

                            <button
                                className="edit-btn"
                                onClick={() => edit(c)}
                            >✏️ Edit
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => del(c._id)}
                            >🗑 Delete
                            </button>

                        </div>

                    </div>
                ))}
            </div>

        </section>
    );
};


export default Categories;