import { useEffect, useState, useRef } from "react";
import { getMediaInfo, getCategories } from "../../../services/tmdbService";
import { getRandomOriginalsMediaInfo } from "../../../utils/utils";
import Hero from "../../media/Hero/Hero";
import MediaRow from "../../media/MediaRow/MediaRow";

/**
 * Componente principal da aplicação que carrega e exibe categorias de mídia e o destaque principal (Hero).
 * @component
 * @param {Object} props
 * @param {Function} [props.onLoadingComplete] - Callback opcional chamado quando o carregamento dos dados termina.
 * @returns {JSX.Element} Componente principal com Hero e listas de categorias.
 */
const Main = ({ onLoadingComplete }) => {
    /**
     * Estado que armazena as categorias de mídia carregadas da API.
     * @type {[Array, Function]}
     */
    const [categories, setCategories] = useState([]);

    /**
     * Estado que guarda os dados da mídia selecionada para exibição no destaque (Hero).
     * @type {[Object|null, Function]}
     */
    const [heroData, setheroData] = useState(null);

    /**
     * Ref para garantir que o carregamento do destaque (Hero) ocorra apenas uma vez.
     * @type {Object}
     */
    const alreadyLoaded = useRef(false);

    useEffect(() => {
        /**
         * Função assíncrona que carrega um item aleatório da categoria "originals" para exibir no destaque.
         * @param {Array} categories - Lista de categorias de mídia.
         */
        const loadHero = async (categories) => {
            if (alreadyLoaded.current) return;
            alreadyLoaded.current = true;

            const chosenItemInfo = await getRandomOriginalsMediaInfo(categories, getMediaInfo);
            setheroData(chosenItemInfo);

            if (onLoadingComplete) onLoadingComplete();
        };

        /**
         * Função assíncrona que busca as categorias de mídia da API e carrega os dados do destaque.
         */
        const loadMediaCategories = async () => {
            const categories = await getCategories();
            setCategories(categories);

            await loadHero(categories);
        };

        loadMediaCategories();
    }, [onLoadingComplete]);

    const hasheroData = heroData !== null;

    return (
        <main className="main">
            {hasheroData && <Hero item={heroData} />}

            <section className="main__media-categories">
                {
                    categories.map((item, index) => (
                        <MediaRow title={item.title} items={item.items} key={index} />
                    ))
                }
            </section>
        </main>
    );
};

export default Main;
