import CircleIcon from "@mui/icons-material/Circle";

/**
 * Componente separador com ícone circular, recebe classes para customização.
 * @component
 * @param {Object} props
 * @param {string} [props.className] - Classe CSS para o container do separador.
 * @param {string} [props.iconClassName] - Classe CSS para o ícone.
 * @returns {JSX.Element}
 */
const Separator = ({ className, iconClassName }) => (
    <div className={className.trim()}>
        <CircleIcon className={iconClassName.trim()} />
    </div>
);

export default Separator;
