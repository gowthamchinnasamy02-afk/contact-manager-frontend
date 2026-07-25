import React from "react";
import { useEffect, useState } from "react";
import API from "../api/axios";
import "../styles/favorites.css";

const Favorites = () => {
    const [contacts, setContacts] = useState([]);

    useEffect(() => { load(); }, []);

    const load = async () => {
        const { data } = await API.get('/contacts', { params: { favorites: 'true' } });
        setContacts(data);
    };

    const toggleFav = async (id) => {
        await API.patch(`/contacts/${id}/favorite`);
        load();
    };

    return (
        <section className="favorites-page">
            <h2 className="page-title">
⭐              Favorite Contacts
            </h2>
            <div className="favorites-grid">
                {contacts.length === 0 && <p className="empty">No favorite contacts yet.</p>}
                {contacts.map(c => (
                    <div className="favorite-card" key={c._id}>
                        <div className="favorite-header">
                            <div className="avatar">{c.firstName[0]}{c.lastName[0]}</div>
                                <button className="fav-btn" onClick={() => toggleFav(c._id)}>⭐</button>
                            </div>
                            <h3>{c.firstName} {c.lastName}</h3>
                            <p>📞 {c.phone}</p>
                            <p>✉️ {c.email}</p>
                            {c.company && <p>{c.company}</p>}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Favorites;