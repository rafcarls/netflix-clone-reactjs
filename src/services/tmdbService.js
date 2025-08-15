/**
 * Configurações e utilitários para consumir a API do TMDB.
 */
const tmdbConfig = {
    apiKey: import.meta.env.VITE_TMDB_API_KEY,
    apiBaseUrl: "https://api.themoviedb.org/3",
    imageBaseUrl: "https://image.tmdb.org/t/p/",
    requestOptions: {
        method: "GET",
        headers: { accept: "application/json" },
    },
};

/**
 * Faz uma requisição GET à API do TMDB.
 * @async
 * @param {string} endpoint - O endpoint da API, incluindo parâmetros iniciais (`?` ou `&`), mas sem `language` ou `api key`.
 * @returns {Promise<Object>} Resposta JSON da API.
 * @throws {Error} Caso a resposta não seja `ok`.
 * @example
 * const data = await fetchData("/movie/top_rated?");
 */
const fetchData = async (endpoint) => {
    const url = `${tmdbConfig.apiBaseUrl}${endpoint}language=pt-BR&api_key=${tmdbConfig.apiKey}`;
    const response = await fetch(url, tmdbConfig.requestOptions);

    if (!response.ok) throw new Error(response.statusText);

    return await response.json();
};

/**
 * Obtém a lista de produções originais da Netflix (filmes e séries).
 * Adiciona manualmente a propriedade `media_type` para cada item.
 * @async
 * @returns {Promise<Array<Object>>} Lista de itens originais da Netflix.
 */
const getNetflixOriginals = async () => {
    const netflixTvShows = await fetchData(`/discover/tv?with_network=213&`);
    const netflixMovies = await fetchData(`/discover/movie?with_network=213&`);

    return [
        ...netflixTvShows.results.map((item) => ({ ...item, media_type: "tv" })),
        ...netflixMovies.results.map((item) => ({ ...item, media_type: "movie" })),
    ];
};

/**
 * Obtém as categorias de mídia para exibição no catálogo.
 * @async
 * @returns {Promise<Array<{slug: string, title: string, items: Object}>>}
 * Lista de categorias, cada uma com identificador `slug`, título e itens.
 */
export const getCategories = async () => {
    const netflixOriginals = await getNetflixOriginals();

    return [
        {
            slug: "originals",
            title: "Originais da Netflix",
            items: { results: netflixOriginals },
        },
        {
            slug: "trending",
            title: "Recomendados para Você",
            items: await fetchData(`/trending/all/week?`),
        },
        {
            slug: "top-rated",
            title: "Em Alta",
            items: await fetchData(`/movie/top_rated?`),
        },
        {
            slug: "action",
            title: "Ação",
            items: await fetchData(`/discover/movie?with_genres=28&`),
        },
        {
            slug: "comedy",
            title: "Comédia",
            items: await fetchData(`/discover/movie?with_genres=35&`),
        },
        {
            slug: "horror",
            title: "Terror",
            items: await fetchData(`/discover/movie?with_genres=27&`),
        },
        {
            slug: "romance",
            title: "Romance",
            items: await fetchData(`/discover/movie?with_genres=10749&`),
        },
        {
            slug: "documentary",
            title: "Documentários",
            items: await fetchData(`/discover/movie?with_genres=99&`),
        },
    ];
};

/**
 * Obtém informações detalhadas de um filme ou série a partir do TMDB.
 * @async
 * @param {number|string} mediaId - ID do filme ou série no TMDB.
 * @param {"movie"|"tv"} mediaType - Tipo da mídia.
 * @returns {Promise<Object|undefined>} Dados detalhados da mídia ou `undefined` se parâmetros inválidos.
 */
export const getMediaInfo = async (mediaId, mediaType) => {
    if (!mediaId || !mediaType) return;
    if (mediaType === "movie") return await fetchData(`/movie/${mediaId}?`);
    return await fetchData(`/tv/${mediaId}?`);
};

/**
 * Retorna a URL completa de um `backdrop` (imagem de fundo) do TMDB.
 * @param {string} backdropPath - Caminho da imagem (ex.: `/abc123.jpg`).
 * @returns {string|null} URL completa ou `null` se inválido.
 */
export const getBackdropUrl = (backdropPath) => {
    if (!backdropPath || typeof backdropPath !== "string") return null;
    return `${tmdbConfig.imageBaseUrl}original${backdropPath}`;
};

/**
 * Retorna a URL completa de um poster do TMDB.
 * @param {string} posterPath - Caminho da imagem (ex.: `/xyz789.jpg`).
 * @param {string} size - Tamanho desejado, ex: "w300", "w500", "w780", "w1280", "original" (default: "w300").
 * @returns {string|null} URL completa ou `null` se inválido.
 */
export const getPosterUrl = (posterPath, size = "w300") => {
    if (!posterPath || typeof posterPath !== "string") return null;
    return `${tmdbConfig.imageBaseUrl}${size}${posterPath}`;
};

/**
 * Gera a URL da página da mídia no site oficial do TMDB.
 * @param {string} mediaType - Tipo da mídia (`"movie"` ou `"tv"`).
 * @param {number|string} mediaId - ID da mídia no TMDB.
 * @returns {string} URL para acessar a página da mídia no TMDB.
 */
export const getTmdbMediaUrl = (mediaType, mediaId) => {
    if (!mediaType || !mediaId) return;
    return `https://www.themoviedb.org/${mediaType}/${mediaId}`;
};
