import "../Home/Home.css";
import Login from "@/components/FormConnexion/FormConnexion";


import { useState, useEffect } from "react";

export default function PlaylistPage() {
    const [connecte, setConnecte] = useState(false);
    const [nomUtilisateur, setNomUtilisateur] = useState("");

    useEffect(() => {
        const token = sessionStorage.getItem("authToken");
        const pseudo = sessionStorage.getItem("userPseudo");

        if (token && pseudo) {
            setConnecte(true);
            setNomUtilisateur(pseudo);
        }
    }, []);

    // Si l'utilisateur n'est pas connecté
     if (!connecte) {
            return (

                <div>
                    <Login/>
                </div>
            );
        }

    // Si connecté, afficher le contenu de la page
    return (
        <div className="home-page">
            <div className="home-content">
            <div className="left-side">         
                <p>Playliste de {nomUtilisateur}</p>
            </div>
        </div>
         </div>
    );
}
