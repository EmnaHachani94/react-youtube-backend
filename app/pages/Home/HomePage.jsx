import { useState, useEffect } from "react";
import Inscription from "@/components/FormInscription/FormInscription";
import "./Home.css";

export default function HomePage() {
    const [connecte, setConnecte] = useState(false); // pour savoir si l'utilisateur est connecté

    useEffect(() => {
        const token = sessionStorage.getItem("authToken");
        const pseudo = sessionStorage.getItem("userPseudo");

        if (token && pseudo) {
            setConnecte(true);
        }
    }, []);

    return (
        <div className="home-page">
            <div className="home-content">
                <div className="left-side">
                    <h1>Bienvenue !</h1>
                    <p> </p>
                </div>
                <div className="right-side">
                    {/* Affiche le formulaire seulement si l'utilisateur n'est pas connecté */}
                    {!connecte && <Inscription />}
                </div>
            </div>
        </div>
    );
}
