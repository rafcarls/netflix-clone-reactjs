import { useState, useEffect } from "react";
import "./Header.css";
import Logo from "../../../assets/svgs/logo.svg";
import Avatar from "../../../assets/images/avatar.png";

/**
 * Componente que exibe a logo e o avatar do usuário.
 * @component
 * @returns {JSX.Element} Header da aplicação com comportamento de scroll.
 */
const Header = () => {
    /**
     * Estado que controla se o header deve ter o fundo preto.
     * @type {[boolean, function]} isBlack - true se o fundo do header está preto, false caso contrário.
     */
    const [isBlack, setIsBlack] = useState(false);
    const headerClassName = `header ${isBlack ? "header--is-black" : ""}`;

    /**
     * Lida com o evento de scroll da janela para alterar o estado do header.
     * Quando o scroll vertical ultrapassa 10px, o header ganha fundo preto.
     */
    const handleScroll = () => {
        if (window.scrollY > 10) setIsBlack(true);
        else setIsBlack(false);
    };

    /**
     * Efeito que adiciona o listener de scroll na janela quando o componente monta e remove quando desmonta.
     */
    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={headerClassName}>
            <div className="header__logo">
                <a href="/">
                    <img
                        src={Logo}
                        alt="Netflix Logo"
                        className="header__logo-image"
                    />
                </a>
            </div>

            <div className="header__user">
                <a href="/">
                    <img
                        src={Avatar}
                        alt="User Avatar"
                        className="header__user-avatar"
                    />
                </a>
            </div>
        </header>
    );
};

export default Header;
