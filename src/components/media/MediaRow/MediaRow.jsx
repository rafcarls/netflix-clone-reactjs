import { useEffect, useState } from "react";
import "./MediaRow.css";
import { getPosterUrl } from "../../../services/tmdbService";
import { calculateTotalListWidth, generateSlug } from "../../../utils/utils";
import InfoModal from "../InfoModal/InfoModal";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

/**
 * Componente que exibe uma linha de mídia (filmes/séries) com rolagem horizontal e modal de detalhes.
 * @component
 * @param {Object} props
 * @param {string} props.title - Título da categoria exibida (ex: "Originais Netflix").
 * @param {Object} props.items - Objeto contendo a lista de mídias para exibir.
 * @param {Array} props.items.results - Array de objetos de mídia, cada um representando um filme ou série.
 * @returns {JSX.Element|null} Retorna o componente renderizado ou null caso não haja itens.
 */
const MediaRow = ({ title, items }) => {
    /**
     * Estado que controla a posição horizontal da lista para efeito de scroll.
     * @type {[number, function]}
     */
    const [scrollX, setScrollX] = useState(0);

    /**
     * Estado que indica se o modal de detalhes está aberto.
     * @type {[boolean, function]}
     */
    const [isModalOpen, setIsModalOpen] = useState(false);

    /**
     * Estado que armazena a mídia selecionada para exibição no modal.
     * @type {[Object|null, function]}
     */
    const [selectedMedia, setSelectedMedia] = useState(null);

    useEffect(() => {
        /**
         * Clica em todos os botões de navegação esquerda quando a janela é redimensionada.
         */
        const handleResize = () => {
            const leftNavButtons = document.querySelectorAll(".media-row__left");
            leftNavButtons.forEach((button) => button.click());
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    if (!items?.results?.length) return null;

    const categorySlug = generateSlug(title);
    const scrollMargin = 60;
    const totalListWidth = calculateTotalListWidth(items.results.length, 150, scrollMargin);
    const isInfoModalVisible = isModalOpen && selectedMedia;

    /**
     * Controla o scroll horizontal da lista.
     *
     * @param {string} direction - Direção do scroll, "left" ou "right".
     */
    const scrollMediaRow = (direction) => {
        const scrollStep = Math.round(window.innerWidth / 2);

        let newScrollX = direction === "left" ? scrollX + scrollStep : scrollX - scrollStep;

        if (direction === "left" && newScrollX > 0) newScrollX = 0;
        else if (direction === "right" && window.innerWidth - totalListWidth > newScrollX)
            newScrollX = window.innerWidth - totalListWidth - scrollMargin;

        setScrollX(newScrollX);
    };

    /**
     * Fecha o modal de detalhes e limpa o item selecionado.
     */
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedMedia(null);
    };

    /**
     * Abre o modal com os detalhes da mídia selecionada.
     *
     * @param {Object} item - Objeto da mídia selecionada.
     */
    const handleMediaClick = (item) => {
        setSelectedMedia(item);
        setIsModalOpen(true);
    };

    return (
        <div className="media-row" data-category={categorySlug}>
            <h2 className="media-row__title">{title}</h2>

            <div className="media-row__container">
                <div className="media-row__list-wrapper">
                    <ul className="media-row__list" style={{ marginLeft: scrollX, width: totalListWidth }}>
                        {
                            items.results.map((item) => (
                                <li
                                    className="media-row__item"
                                    data-media-id={item.id}
                                    key={item.id}
                                    onClick={() => handleMediaClick(item)}
                                >
                                    <img
                                        className="media-row__item-image"
                                        src={getPosterUrl(item.poster_path)}
                                        alt={item.title || item.name}
                                    />
                                </li>
                            ))
                        }
                    </ul>
                </div>

                <div className="media-row__left" onClick={() => scrollMediaRow("left")}>
                    <NavigateBeforeIcon className="media-row__icon" />
                </div>

                <div className="media-row__right" onClick={() => scrollMediaRow("right")}>
                    <NavigateNextIcon className="media-row__icon" />
                </div>
            </div>

            {isInfoModalVisible && <InfoModal media={selectedMedia} onClose={handleCloseModal} />}
        </div>
    );
};

export default MediaRow;
