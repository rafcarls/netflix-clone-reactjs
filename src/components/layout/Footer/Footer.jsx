import "./Footer.css";

/**
 * Componente que exibe informações sobre a aplicação.
 * @component
 * @returns {JSX.Element} Rodapé da aplicação.
 */
const Footer = () => {
    return (
        <footer className="footer">
            <p className="footer__copyright">
                Todos os direitos de imagens pertencem à <span className="footer__netflix-brand">Netflix</span>.
            </p>

            <p className="footer__attribution">
                Os dados das mídias foram obtidos através da API do{" "}
                <a
                    href="https://www.themoviedb.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__tmdb-link"
                >
                    TMDB (The Movie Database)
                </a>
                .
            </p>

            <p className="footer__disclaimer">Este projeto é apenas para fins educacionais.</p>
        </footer>
    );
};

export default Footer;
