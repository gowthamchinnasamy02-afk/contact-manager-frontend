import React from "react";
import API from "../api/axios";
import "../styles/importexport.css";

const ImportExport = () => {

    const exportData = async () => {
        const { data } = await API.get('/contacts/export');

        const blob = new Blob(
            [JSON.stringify(data, null, 2)],
            { type: 'application/json' }
        );

        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `contacts_${Date.now()}.json`;
        a.click();

        URL.revokeObjectURL(url);
    };


    const importData = async (e) => {

        const file = e.target.files[0];

        if (!file) return;

        try {

            const text = await file.text();
            const contacts = JSON.parse(text);

            const { data } = await API.post(
                '/contacts/import',
                contacts
            );

            alert(data.message);

        } catch(err){
            alert("Invalid JSON file");
        }

    };


    return (

        <section className="import-page">

            <div className="import-card">

                <div className="import-icon">
                    📤
                </div>

                <h3>
                    Export Contacts
                </h3>

                <p>
                    Download all your contacts as a JSON file.
                </p>

                <button 
                    className="export-btn"
                    onClick={exportData}
                >
                    Export as JSON
                </button>

            </div>



            <div className="import-card">

                <div className="import-icon">
                    📥
                </div>

                <h3>
                    Import Contacts
                </h3>

                <p>
                    Upload a previously exported JSON file.
                </p>


                <label className="upload-box">

                    Choose JSON File

                    <input
                        type="file"
                        accept=".json"
                        onChange={importData}
                    />

                </label>

            </div>


        </section>

    );
};


export default ImportExport;