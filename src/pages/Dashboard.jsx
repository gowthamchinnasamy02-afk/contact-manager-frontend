import React, { useEffect, useState } from "react";
import API from "../api/axios";
import "../styles/dashboard.css";

const Dashboard = () => {
    const [stats, setStats] = useState({
        total: 0,
        favorites: 0,
        recentAdded: 0,
        recentUpdated: [],
    });

    const [catSummary, setCatSummary] = useState([]);

    useEffect(() => {
        loadStats();
        loadCategorySummary();
    }, []);

    const loadStats = async () => {
        const { data } = await API.get("/contacts/dashboard");
        setStats(data);
    };

    const loadCategorySummary = async () => {
        const { data: cats } = await API.get("/categories");
        const { data: contacts } = await API.get("/contacts");

        const summary = cats.map((c) => ({
            name: c.name,
            count: contacts.filter((x) => x.category?._id === c._id).length,
        }));
        setCatSummary(summary);
    };

    return (
        <section className="dashboard">

            <h2 className="dashboard-title">Dashboard</h2>

            <div className="card-container">

                <div className="card">
                    <h3>Total Contacts</h3>
                    <p>{stats.total}</p>
                </div>

                <div className="card">
                    <h3>Favorites</h3>
                    <p>{stats.favorites}</p>
                </div>

                <div className="card">
                    <h3>Categories</h3>
                    <p>{catSummary.length}</p>
                </div>

                <div className="card">
                    <h3>Added (7 Days)</h3>
                    <p>{stats.recentAdded}</p>
                </div>

            </div>

            <div className="dashboard-grid">

                <div className="dashboard-box">
                    <h3>Recently Updated</h3>

                    <ul>
                        {stats.recentUpdated.map((x) => (
                            <li key={x._id}>
                                <strong>{x.firstname} {x.lastname}</strong>
                                <br />
                                {x.phone}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="dashboard-box">
                    <h3>Category Summary</h3>

                    <ul>
                        {catSummary.map((x, i) => (
                            <li key={i}>
                                {x.name}
                                <span>{x.count}</span>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

        </section>
    );
};

export default Dashboard;