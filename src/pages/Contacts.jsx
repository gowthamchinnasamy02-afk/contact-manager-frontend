import React from "react";
import { useEffect, useState } from "react";
import API from "../api/axios";
import "../styles/contacts.css";

const Contacts = () => {
    const [contacts, setContacts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState('');
    const [filterCat, setFilterCat] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editContact, setEditContact] = useState(null);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        firstName: '', lastName: '', phone: '', email: '', company: '', address: '', notes: '', category: ''
    });

    useEffect(() => {
        loadAll();
    }, [search, filterCat]);

    const loadAll = async () => {
        setLoading(true);
        try {
            const params = {};
            if (search) params.search = search;
            if (filterCat) params.category = filterCat;

            const resp = await API.get('/contacts', { params });
            const data = resp.data;
            setContacts(Array.isArray(data) ? data : (data.contacts || data));

            const catsResp = await API.get('/categories');
            const catsData = catsResp.data;
            setCategories(Array.isArray(catsData) ? catsData : (catsData.categories || catsData));
        } catch (err) {
            console.error('Load error', err);
            alert(err.response?.data?.message || 'Failed to load contacts/categories');
        } finally {
            setLoading(false);
        }
    };

    const openAdd = () => {
        setEditContact(null);
        setForm({
            firstName: '', lastName: '', phone: '', email: '', company: '', address: '', notes: '', category: ''
        });
        setShowModal(true);
    };

    const openEdit = (c) => {
        setEditContact(c);
        setForm({
        firstName: c.firstName || '',
        lastName: c.lastName || '',
        phone: c.phone || '',
        email: c.email || '',
        company: c.company || '',
        address: c.address || '',
        notes: c.notes || '',
        category: c.category?._id || c.category || ''
        });
        setShowModal(true);
    };

    const save = async (e) => {
        e.preventDefault();
        try {
        if (editContact) {
            await API.put(`/contacts/${editContact._id || editContact.id}`, form);
        } else {
            await API.post('/contacts', form);
        }
        setShowModal(false);
        await loadAll();
        } catch (err) {
            console.error('Save error', err);
            alert(err.response?.data?.message || 'Save failed');
        }
    };

    const del = async (id) => {
        if (!window.confirm('Delete this contact?')) return;
        try {
            await API.delete(`/contacts/${id}`);
            await loadAll();
        } catch (err) {
            console.error('Delete error', err);
            alert(err.response?.data?.message || 'Delete failed');
        }
    };

    const toggleFav = async (id) => {
        try {
            await API.patch(`/contacts/${id}/favorite`);
            await loadAll();
        } catch (err) {
            console.error('Toggle favorite error', err);
            alert(err.response?.data?.message || 'Action failed');
        }
    };

    return (
        <section className="contacts-page">
            <div className="contacts-toolbar">
                <input
                    className="search-input"
                    placeholder="Search name, phone, email, company..."
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                />

                <select className="category-filter" value={filterCat} onChange={(e)=>setFilterCat(e.target.value)}>
                    <option value="">All Categories</option>
                    {categories.map(c =>
                    <option key={c._id || c.id} value={c._id || c.id}>{c.name}</option>)}
                </select>

                <button className="add-btn" onClick={openAdd}>
                    + Add Contact
                </button>
            </div>

                {loading && <p>Loading...</p>}

            <div className="contact-list">
                {contacts.map(c => (
                    <div key={c._id} className="contact-card">
                        <div className="contact-header" >
                            <div className="contact-user" >
                                <div className="avatar">   
                                    {(c.firstName?.[0] || '').toUpperCase()}{(c.lastName?.[0] || '').toUpperCase()}                            
                                </div>
                                <div>
                                    <h3 className="contact-name">{c.firstName} {c.lastName}</h3>
                                    {c.category &&<span className="badge">{c.category.name}</span>}
                                </div>
                            </div>

                            <div>
                                <button className="fav-btn" onClick={() => toggleFav(c._id)} >
                                {c.isFavorite ? '⭐' : '☆'}
                                </button>
                            </div>
                        </div>

                        <p className="contact-info">📞 {c.phone}</p>
                        <p className="contact-info">✉️ {c.email}</p>
                        {c.company && <p className="contact-info">🏢 {c.company}</p>}

                        <div className="card-actions">
                            <button className="contact-edit-btn" onClick={() => openEdit(c)} >Edit</button>
                            <button className="contact-delete-btn" onClick={() => del(c._id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="modal-overlay" >
                    <div className="modal">
                        <div className="modal-header">
                            <h2 >{editContact ? 'Edit Contact' : 'Add Contact'}</h2>
                            <button onClick={() => setShowModal(false)}> × </button>
                        </div>

                        <form onSubmit={save} className="contact-form">
                            <div className="form-grid" >
                                <input placeholder="First Name " value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })}/>
                                <input placeholder="Last Name " value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} />
                                <input placeholder="Phone " value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                                <input placeholder="Email " value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                                <input placeholder="Company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />

                                <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                                    <option value="">-- No Category --</option>
                                    {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                                </select>
                                <input placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
                                <textarea placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
                            </div>

                            <div className="modal-actions" >
                                <button type="button" onClick={() => setShowModal(false)} >Cancel</button>
                                <button type="submit">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Contacts;