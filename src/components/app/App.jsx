import { useState } from "react";
import "./App.css";
import Header from "../layout/Header/Header";
import Main from "../layout/Main/Main";
import Footer from "../layout/Footer/Footer";
import Loader from "../layout/Loader/Loader";

/**
 * Responsável por renderizar o layout principal, incluindo o cabeçalho, conteúdo principal,
 * rodapé e o indicador de carregamento (Loader).
 * @component
 * @returns {JSX.Element} Estrutura principal da aplicação.
 */
const App = () => {
    /**
     * Estado que indica se a aplicação ainda está carregando.
     * @type {[boolean, Function]}
     */
    const [isLoading, setIsLoading] = useState(true);

    /**
     * Manipulador chamado quando o carregamento é concluído.
     * Define o estado `isLoading` como `false`, removendo o Loader da tela.
     */
    const handleLoadingComplete = () => setIsLoading(false);

    return (
        <>
            <Header />
            <Main onLoadingComplete={handleLoadingComplete} />
            <Footer />
            {isLoading && <Loader />}
        </>
    );
};

export default App;
