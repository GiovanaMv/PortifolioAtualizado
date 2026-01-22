import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`

* {
  margin: 0px;
  padding: 0px;
  box-sizing: border-box;
}

:root {
  font-family: 'Google Sans', sans-serif;
  color-scheme: light dark;
  background-color: var(--background-color);
  
  /* Paleta padrão (dark mode) */
  --text-color: #f5f5f5;
  --subtitle-color: #979797;
  --background-color: #242424;
}

body {
  background-color: var(--background-color);
  color: var(--subtitle-color);

  margin-bottom: 0px;
  padding-bottom: 0px;
}

main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width:100%
  margin-bottom: 0px;
  padding-bottom: 0px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }

}

.Informaçoes {
  display: grid;
  grid-template-columns: 280px 200px;
  margin-bottom: 0px;
  padding-bottom: 0px;

  @media (max-width: 768px) {
    grid-template-columns: auto auto;
    }
}

h1 {
  font-size: 2rem;
  line-height: 1.1;
}

@media (prefers-color-scheme: light) {
  :root {
    --text-color: #13283b;
    --subtitle-color: #13283b;
    --background-color: #ffffff;

    margin-bottom: 0px;
  padding-bottom: 0px;
}
`;





