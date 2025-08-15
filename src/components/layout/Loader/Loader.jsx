import "./Loader.css";
import Loading from "../../../assets/images/loading.gif";

/**
 * Componente que exibe um indicador visual de carregamento (loading spinner).
 * @component
 * @returns {JSX.Element} Loader animado.
 */
const Loader = () => {
    return (
        <div className="loader">
            <img
                src={Loading}
                alt="Carregando"
                className="loader__image" />
        </div>
    );
};

export default Loader;
