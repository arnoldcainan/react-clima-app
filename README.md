# Clima App ☀️

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

Um aplicativo web moderno de consulta de clima, *mobile-first*, construído com React. O projeto utiliza **Supabase** para autenticação de usuários (incluindo Login com Google) e a API **OpenWeatherMap** para buscar dados de previsão do tempo em tempo real.

O foco do projeto é demonstrar a integração de um sistema de autenticação robusto (BaaS) com uma API de terceiros, tudo dentro de uma interface de usuário limpa, responsiva e com temas (Claro/Escuro).


*(**Nota para você:** Para que as imagens acima funcionem, você precisa fazer o upload dos seus próprios screenshots em algum lugar (como o [Imgur](https://imgur.com/)) e colar o link direto aqui. Eu usei placeholders baseados nas imagens que você me enviou.)*

## ✨ Funcionalidades Principais

* **Autenticação Segura:** Cadastro e Login com Email/Senha.
* **Login Social (OAuth):** Integração com "Login com Google".
* **Rotas Protegidas:** O usuário só pode acessar o dashboard de clima após estar autenticado.
* **Consulta de Clima:** Busca de dados do tempo em tempo real por nome da cidade.
* **Design Responsivo (Mobile-First):** A interface se adapta perfeitamente a celulares e desktops.
* **Tema Dinâmico (Light/Dark Mode ☀️/🌙):** Botão para alternar entre os temas claro e escuro, com a preferência salva no `localStorage`.
* **UI Moderna:**
    * Formulário de login com ícones nos campos (`email`, `senha`).
    * Função de "ver/esconder senha" no campo de senha.
    * Feedback visual para *loading* e *erros*.

## 🛠️ Tecnologias Utilizadas

* **Frontend:**
    * **React (Vite):** Biblioteca principal para a construção da interface.
    * **React Router DOM:** Para gerenciamento de rotas (públicas e privadas).
    * **React Hooks:** Utilização de `useState`, `useEffect` e `useContext`.
    * **Context API:** Para gerenciamento do estado global de autenticação.
* **Backend (BaaS):**
    * **Supabase Auth:** Para gerenciamento completo de usuários, incluindo login com Google (OAuth) e confirmação de e-mail (desabilitada para testes).
* **API Externa:**
    * **OpenWeatherMap API:** Para buscar os dados de clima.
* **Estilização:**
    * **CSS Puro:** Estilização direta com Variáveis CSS para facilitar o *theming* (Light/Dark).

## 🚀 Como Executar o Projeto Localmente

Para rodar este projeto na sua máquina, siga os passos abaixo:

### 1. Pré-requisitos

* [Node.js](https://nodejs.org/en) (v18 ou superior)
* [Git](https://git-scm.com/)
* Conta no [Supabase](https://supabase.com/) (Plano Gratuito)
* Conta no [OpenWeatherMap](https://openweathermap.org/) (Plano Gratuito)

### 2. Clonar o Repositório

```bash
git clone https://https://github.com/arnoldcainan/react-clima-app
cd meu-clima-app