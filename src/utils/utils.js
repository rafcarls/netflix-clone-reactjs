/**
 * Calcula a largura total da lista de mídia para o scroll horizontal.
 * @param {number} itemCount - Quantidade de itens na lista.
 * @param {number} posterWidth - Largura de cada pôster em pixels.
 * @param {number} scrollMargin - Margem extra para scroll em pixels.
 * @returns {number} Largura total calculada da lista.
 */
export const calculateTotalListWidth = (itemCount, posterWidth, scrollMargin) => itemCount * posterWidth + scrollMargin;

/**
 * Extrai o ano de lançamento ou estreia da mídia.
 * @param {Object} mediaItem
 * @returns {number} Ano de lançamento ou estreia
 */
export const extractReleaseYear = (mediaItem) => {
    if (mediaItem.first_air_date) return new Date(mediaItem.first_air_date).getFullYear();
    return new Date(mediaItem.release_date).getFullYear();
};

/**
 * Extrai e formata os nomes dos gêneros de um array de objetos gênero.
 * @param {Array<{name: string}>} genres - Array de objetos gênero contendo a propriedade `name`.
 * @returns {string} Lista de nomes dos gêneros separados por vírgula, ou string vazia se não houver gêneros.
 */
export const formatGenresList = (genres) => {
    if (!Array.isArray(genres) || genres.length === 0) return "";
    return genres.map((genre) => genre.name).join(", ");
};

/**
 * Formata a avaliação média da mídia para uma string no formato "X.X/10".
 * @param {number} voteAverage - Avaliação média da mídia (ex: 8.145).
 * @returns {string} Avaliação formatada com uma casa decimal seguida de "/10".
 */
export const formatMediaRating = (voteAverage) => {
    if (typeof voteAverage !== "number") return "N/A";
    return `${voteAverage.toFixed(1)}/10`;
};

/**
 * Gera um slug a partir de um título, removendo acentos, substituindo espaços por hífens e convertendo para minúsculas.
 * @param {string} title - Texto a ser convertido em slug.
 * @returns {string} Slug gerado a partir do título.
 */
export const generateSlug = (title) => title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll(" ", "-")
    .toLowerCase();

/**
 * Retorna o título principal de uma mídia, verificando várias propriedades possíveis.
 * @param {Object} mediaItem - Objeto contendo dados da mídia.
 * @param {string} [mediaItem.title] - Título da mídia (filme).
 * @param {string} [mediaItem.name] - Nome da mídia (série).
 * @param {string} [mediaItem.original_title] - Título original da mídia.
 * @param {string} [mediaItem.original_name] - Nome original da mídia.
 * @returns {string} O título da mídia ou "Sem título" caso não exista.
 */
export const getMediaTitle = (mediaItem) =>
    mediaItem?.title ||
    mediaItem?.name ||
    mediaItem?.original_title ||
    mediaItem?.original_name ||
    "Sem título";

/**
 * Obtém o título principal da mídia, preferindo o título original ou nome original.
 * @param {Object} mediaDetails - Objeto contendo os detalhes da mídia.
 * @param {string} [mediaDetails.original_title] - Título original da mídia.
 * @param {string} [mediaDetails.original_name] - Nome original da mídia.
 * @returns {string} O título principal ou "Sem título" se não houver nenhum disponível.
 */
export const getMainTitle = (mediaDetails) => mediaDetails?.original_title || mediaDetails?.original_name || "Sem título";

/**
 * Seleciona aleatoriamente um item da categoria "originals" e retorna seus detalhes.
 * @param {Array} categories - Lista de categorias com mídias.
 * @param {Function} getMediaInfo - Função assíncrona para obter detalhes da mídia.
 * @returns {Promise<Object>} Objeto com informações detalhadas do item escolhido.
 */
export const getRandomOriginalsMediaInfo = async (categories, getMediaInfo) => {
    const originalsCategory = categories.find((category) => category.slug === "originals");
    if (!originalsCategory || !originalsCategory.items?.results?.length) return null;

    const results = originalsCategory.items.results;
    const randomIndex = Math.floor(Math.random() * results.length);
    const randomItem = results[randomIndex];

    const mediaInfo = await getMediaInfo(randomItem.id, randomItem.media_type);
    return mediaInfo;
};

/**
 * Gera label para temporadas, considerando pluralização.
 * @param {number} seasonsCount
 * @returns {string} Exemplo: "3 Temporadas"
 */
export const getSeasonLabel = (seasonsCount) => `${seasonsCount} Temporada${seasonsCount > 1 ? "s" : ""}`;

/**
 * Limita o tamanho da descrição.
 * @param {string} overview
 * @param {number} limit
 * @returns {string}
 */
export const getShortDescription = (overview, limit = 350) => {
    if (!overview) return "";
    return overview.length > limit ? `${overview.substring(0, limit)}...` : overview;
};

/**
 * Verifica se a mídia é uma série (possui uma ou mais temporadas).
 * @param {number | undefined | null} numberOfSeasons - Número de temporadas da mídia.
 * @returns {boolean} Retorna `true` se for série, `false` se for filme ou não informado.
 */
export const isSeries = (numberOfSeasons) => (numberOfSeasons ?? 0) > 0;
