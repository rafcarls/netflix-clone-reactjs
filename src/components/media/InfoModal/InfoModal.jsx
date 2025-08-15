import { useCallback, useEffect, useState } from "react";
import "./InfoModal.css";
import Separator from "../../common/Separator/Separator.jsx";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { getMediaInfo, getPosterUrl, getTmdbMediaUrl } from "../../../services/tmdbService";

import {
    getMediaTitle,
    getMainTitle,
    formatMediaRating,
    formatGenresList,
    extractReleaseYear,
    isSeries,
    getSeasonLabel,
} from "../../../utils/utils.js";

/**
 * Componente Modal que exibe informações detalhadas sobre uma mídia (filme ou série).
 * @component
 * @param {Object} props
 * @param {Object} props.media - Objeto contendo informações básicas da mídia selecionada.
 * @param {Function} props.onClose - Função chamada quando o modal é fechado.
 * @returns {JSX.Element|null} Estrutura do modal ou `null` se não houver dados.
 */
const Modal = ({ media, onClose }) => {
    /**
     * @state {boolean} isVisible - Controla se o modal está visível com animação aplicada.
     */
    const [isVisible, setIsVisible] = useState(false);

    /**
     * @state {Object|null} mediaDetails - Detalhes completos da mídia obtidos via API.
     */
    const [mediaDetails, setMediaDetails] = useState(null);

    /**
     * @state {number|null} mediaId - ID da mídia atual selecionada no TMDB.
     */
    const [mediaId, setmediaId] = useState(null);

    /**
     * @state {string|null} mediaType - Tipo da mídia atual selecionada, podendo ser `"movie"` ou `"tv"`. 
     */
    const [mediaType, setmediaType] = useState(null);

    /**
     * @state {boolean} isImageLoaded - Controla se a imagem de fundo foi carregada, habilitando a animação de entrada.
     */
    const [isImageLoaded, setIsImageLoaded] = useState(false);

    /**
     * Fecha o modal com animação de saída antes de remover do DOM.
     */
    const handleClose = useCallback(() => {
        setIsVisible(false);
        setTimeout(() => onClose(), 300);
    }, [onClose]);

    /**
     * Componente auxiliar para agrupar elementos em linhas dentro do modal.
     */
    const InfoRow = ({ children }) => <div className="info-modal__row">{children}</div>;

    /**
     * Efeito responsável por buscar as informações completas da mídia.
     */
    useEffect(() => {
        const fetchMediaInfo = async () => {
            const mediaId = media.id;
            const mediaType = media.media_type || "movie";
            const details = await getMediaInfo(mediaId, mediaType);

            setmediaId(mediaId);
            setmediaType(mediaType)
            setMediaDetails(details);
            setIsImageLoaded(false);
        };

        fetchMediaInfo();
        setIsVisible(false);
    }, [media]);

    /**
     * Efeito responsável por adicionar e remover o listener para fechar o modal com a tecla "Escape".
     */
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") handleClose();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [handleClose]);

    /**
     * Efeito que torna o modal visível somente após a imagem ter carregado.
     */
    useEffect(() => {
        if (isImageLoaded) setIsVisible(true);
    }, [isImageLoaded]);

    /**
     * Efeito que adiciona ou remove a classe "is-modal-open" no `body`,
     * para impedir scroll da página enquanto o modal está aberto.
     */
    useEffect(() => {
        const bodyElement = document.body;

        if (isVisible) bodyElement.classList.add("is-modal-open");
        else bodyElement.classList.remove("is-modal-open");

        return () => bodyElement.classList.remove("is-modal-open");
    }, [isVisible]);

    if (!mediaDetails) return null;

    const modalClass = isVisible ? "is-open" : "is-close";
    const backdrop = getPosterUrl(media.backdrop_path, "w780");
    const mediaTitle = getMediaTitle(mediaDetails);
    const mainTitle = getMainTitle(mediaDetails);
    const mediaRating = formatMediaRating(Number(mediaDetails.vote_average));
    const genresList = formatGenresList(mediaDetails.genres);
    const releaseYear = extractReleaseYear(mediaDetails);
    const hasMultipleSeasons = isSeries(mediaDetails.number_of_seasons);
    const seasonLabel = getSeasonLabel(mediaDetails.number_of_seasons);
    const language = mediaDetails.original_language.toUpperCase();
    const popularity = mediaDetails.popularity;
    const overview = mediaDetails.overview;

    return (
        <div className={`info-modal__backdrop ${modalClass}`} onClick={handleClose}>
            <div className={`info-modal ${modalClass}`} onClick={(e) => e.stopPropagation()}>
                <div className="info-modal__poster-wrapper">
                    <div className="info-modal__overlay"></div>

                    <img
                        src={backdrop}
                        alt={mediaTitle}
                        className="info-modal__poster"
                        onLoad={() => setIsImageLoaded(true)}
                    />

                    <button className="info-modal__close" onClick={handleClose}>
                        &times;
                    </button>
                </div>

                <div className="info-modal__description">
                    <div className="info-modal__title-wrapper">
                        <span className="info-modal__title">
                            {mediaTitle}
                            {mainTitle && <span className="info-modal__main-title">({mainTitle})</span>}
                        </span>
                    </div>

                    <InfoRow>
                        <span className="info-modal__rating">{mediaRating}</span>

                        <Separator className="info-modal__separator" iconClassName="info-modal__separator-icon" />

                        <span className="info-modal__year">{releaseYear}</span>
                        {
                            hasMultipleSeasons && (
                                <>
                                    <Separator
                                        className="info-modal__separator"
                                        iconClassName="info-modal__separator-icon"
                                    />
                                    <span className="info-modal__seasons">{seasonLabel}</span>
                                </>
                            )
                        }
                    </InfoRow>

                    <InfoRow>
                        <span className="info-modal__language">{language}</span>

                        <Separator className="info-modal__separator" iconClassName="info-modal__separator-icon" />

                        <span className="info-modal__popularity">Popularidade: {popularity}</span>
                    </InfoRow>

                    <InfoRow>
                        <p className="info-modal__overview">{overview}</p>
                    </InfoRow>

                    <InfoRow>
                        <span className="info-modal__genres">Gêneros: {genresList}</span>
                    </InfoRow>

                    <InfoRow>
                        <a href="/" className="info-modal__action-go">
                            Vamos lá <ChevronRightIcon className="info-modal__icon--go" />
                        </a>

                        <a
                            href={getTmdbMediaUrl(mediaType, mediaId)}
                            target="_blank" className="info-modal__action-link-tmdb"
                            title="Abrir página no TMDB"
                        >
                            TMDB
                        </a>
                    </InfoRow>
                </div>
            </div>
        </div>
    );
};

export default Modal;
