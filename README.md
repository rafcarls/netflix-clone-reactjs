# Netflix Clone

Clone simplificado da interface da **Netflix**, desenvolvido com **ReactJS**.

## Sobre

Este é um projeto de estudos feito por hobby, focado no consumo da API **TMDB**, na componentização com React e no uso de hooks.

Foi inspirado no [tutorial](https://www.youtube.com/watch?v=tBweoUiMsDg&t=11054s) disponível no YouTube, criado por Bonieky Lacerda.

Além do conteúdo original, o projeto foi migrado para Vite. Todos os componentes foram reescritos, com melhorias na interface, inclusão de modal de detalhamento da mídia, adição de estruturas de services e utils, e documentação com JSDoc.

## Tecnologias

-   [ReactJS](https://reactjs.org/) – Biblioteca JavaScript para construção de interfaces de usuário.
-   [Vite](https://vitejs.dev/) – Bundler para desenvolvimento frontend.
-   [TMDB API](https://developers.themoviedb.org/3) – API para acesso a dados de filmes e séries.
-   [BEM](http://getbem.com/introduction/) – Metodologia para organização e nomenclatura de classes CSS.
-   [Material Icons](https://mui.com/material-ui/material-icons/) – Biblioteca de ícones para interfaces.

## Estrutura do Projeto

```
netflix-clone-reactjs/
│
├── public/                  # Arquivos estáticos servidos diretamente
│
├── src/                     # Código-fonte da aplicação
│ ├── assets/                # Recursos estáticos usados no código
│ │ ├── images/              # Imagens comuns
│ │ ├── svgs/                # Ícones e gráficos vetoriais
│ │ └── fonts/               # Fontes customizadas
│ │
│ ├── components/            # Componentes React reutilizáveis
│ │ ├── app/
│ │ │   ├── App.jsx          # Container principal que gerencia o estado global e monta o layout
│ │ │   └── App.css
│ │ │
│ │ ├── common/              # Componentes genéricos usados em várias partes
│ │ │ └── Separator/
│ │ │   ├── Separator.jsx    # Pequeno componente visual de separação
│ │ │   └── Separator.css
│ │ │
│ │ ├── layout/              # Componentes que estruturam a página
│ │ │ ├── Footer/
│ │ │ │ ├── Footer.jsx       # Rodapé da aplicação
│ │ │ │ └── Footer.css
│ │ │ ├── Header/
│ │ │ │ ├── Header.jsx       # Cabeçalho da aplicação
│ │ │ │ └── Header.css
│ │ │ ├── Loader/
│ │ │ │ ├── Loader.jsx       # Indicador visual de carregamento
│ │ │ │ └── Loader.css
│ │ │ └── Main/
│ │ │   ├── Main.jsx         # Container principal
│ │ │   └── Main.css
│ │ │
│ │ └── media/               # Componentes relacionados à exibição de mídias
│ │   ├── Hero/
│ │   │ ├── Hero.jsx         # Banner principal
│ │   │ └── Hero.css
│ │   ├── InfoModal/
│ │   │ ├── InfoModal.jsx    # Modal detalhado da mídia
│ │   │ └── InfoModal.css
│ │   └── MediaRow/
│ │     ├── MediaRow.jsx     # Linha de exibição horizontal de mídias
│ │     └── MediaRow.css
│ │
│ ├── services/
│ │ └── tmdbService.js       # Integração com a API do TMDB e funções para requisição de dados
│ │
│ └── utils/
│   └── utils.js             # Funções utilitárias para tratamento de dados de mídia
│
├── .env                     # Variáveis de ambiente
├── eslint.config.js         # Configuração do ESLint
├── index.html               # Arquivo HTML raiz da aplicação
├── package.json             # Gerenciador de pacotes e scripts npm
├── README.md                # Documentação do projeto
└── vite.config.js           # Configuração do bundler Vite
```

## Como Executar

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` na raiz com sua chave da **TMDB**:

```env
VITE_TMDB_API_KEY=chave
```

Execute em modo desenvolvimento:

```bash
npm run dev
```

Acesse: http://localhost:5173

## Licença

Projeto desenvolvido apenas para fins de aprendizagem. Todos os direitos pertencem à **Netflix**.

## Autor

Rafael Carls
