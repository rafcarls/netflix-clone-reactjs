import "./Hero.css";
import Separator from "../../common/Separator/Separator";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import AddIcon from "@mui/icons-material/Add";

import { getBackdropUrl } from "../../../services/tmdbService";

import {
    extractReleaseYear,
    formatGenresList,
    formatMediaRating,
    getMediaTitle,
    getSeasonLabel,
    getShortDescription,
    isSeries,
} from "../../../utils/utils";

/**
 * Componente que exibe a seção principal destacada da mídia.
 * @component
 * @param {Object} props
 * @param {Object} props.item - Objeto contendo dados da mídia a ser exibida.
 * @param {string} [props.item.title] - Título da mídia (filme).
 * @param {string} [props.item.name] - Nome da mídia (série).
 * @param {string} [props.item.original_title] - Título original.
 * @param {string} [props.item.original_name] - Nome original.
 * @param {number} props.item.vote_average - Avaliação média da mídia.
 * @param {string} props.item.first_air_date - Data de estreia (séries).
 * @param {string} props.item.release_date - Data de lançamento (filmes).
 * @param {number} [props.item.number_of_seasons] - Número de temporadas (séries).
 * @param {string} props.item.backdrop_path - Caminho da imagem de fundo.
 * @param {string} props.item.overview - Descrição da mídia.
 * @param {Array<{name: string}>} [props.item.genres] - Lista de gêneros da mídia.
 * @param {number} props.item.id - ID único da mídia.
 * @returns {JSX.Element} Seção destacada da mídia (Hero).
 */
const Hero = ({ item: mediaItem }) => {
    const backdrop = () => `url(${getBackdropUrl(mediaItem.backdrop_path)})`;
    const mediaId = mediaItem.id;
    const mediaTitle = getMediaTitle(mediaItem);
    const mediaRating = formatMediaRating(mediaItem.vote_average);
    const releaseYear = extractReleaseYear(mediaItem);
    const hasMultipleSeasons = isSeries(mediaItem.number_of_seasons);
    const seasonLabel = getSeasonLabel(mediaItem.number_of_seasons);
    const shortDescription = getShortDescription(mediaItem.overview);
    const genresList = formatGenresList(mediaItem.genres);

    return (
        <section className="hero" style={{ backgroundImage: backdrop() }} data-id={mediaId}>
            <div className="hero__gradient--vertical">
                <div className="hero__gradient--horizontal">
                    <div className="hero__content">
                        <h1 className="hero__title">{mediaTitle}</h1>

                        <div className="hero__meta">
                            <div className="hero__rating">{mediaRating}</div>

                            <Separator className="hero__separator" iconClassName="hero__separator-icon" />

                            <div className="hero__year">{releaseYear}</div>

                            {
                                hasMultipleSeasons && (
                                    <>
                                        <Separator className="hero__separator" iconClassName="hero__separator-icon" />

                                        <div className="hero__seasons">{seasonLabel}</div>
                                    </>
                                )
                            }
                        </div>

                        <p className="hero__description">{shortDescription}</p>

                        <div className="hero__actions">
                            <a href="/" className="hero__action hero__action--watch">
                                <PlayArrowIcon className="hero__icon hero__icon--play" /> Assistir
                            </a>

                            <a href="/" className="hero__action hero__action--add">
                                <AddIcon className="hero__icon hero__icon--add" /> Minha Lista
                            </a>
                        </div>

                        <div className="hero__genres">
                            <strong>Gêneros</strong>: {genresList}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
