import { useState, useEffect } from "react";
import FormConnexion from "@/components/FormConnexion/FormConnexion";
import Login from "@/components/FormConnexion/FormConnexion";

export default function HistoriquePage() {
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

    // Si pas connecté → afficher le login
    if (!connecte) {
        return (
            <div>
                <Login/>
            </div>
        );
    }

    // Si connecté → afficher le contenu de la page
    return (
       <div className="home-page">
            <div className="home-content">
            <div className="left-side">         
                <p>Historique de {nomUtilisateur}</p>
            </div>
        </div>
         </div>
    );
}
