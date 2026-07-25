import React from 'react';
import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../api/axios';
import '../styles/profile.css';

const Profile = () => {
    const { user, updateUser } = useContext(AuthContext);
    const [name, setName] = useState(user?.name || '');
    const [image, setImage] = useState(user?.profileImage || '');
    const [msg, setMsg] = useState('');

    const handleImage = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => setImage(reader.result);
        reader.readAsDataURL(file);
    };

    const save = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.put('/profile', { name, profileImage: image });
            updateUser(data);
            setMsg('Profile updated ✅');
        } catch (err) { setMsg('Update failed'); }
    };

    const avatar = image || `https://ui-avatars.com/api/?name=${user?.name}&background=4f46e5&color=fff`;

    return (
        <section className="profile-page">
            <div className="profile-card">
                <h3>👤 My Profile</h3>
                <div className="profile-image">
                    <img src={avatar} alt="avatar" />
                    <input type="file" accept="image/*" onChange={handleImage} />
                </div>
                {msg && <div className="success">{msg}</div>}
                <form className="profile-form" onSubmit={save}>
                    <label>Name</label>
                    <input value={name} onChange={e => setName(e.target.value)} required />
                    <label>Email (cannot change)</label>
                    <input value={user?.email} disabled />
                    <button type="submit">Save Profile</button>
                </form>
            </div>
        </section>
    );
};


export default Profile;