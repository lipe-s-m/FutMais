@use "@angular/material" as mat;
@include mat.core();

/_ 1. Escolha suas Paletas _/
/_ --- 1. DEFINIÇÃO DA COR PRIMÁRIA (Laranja Deep Orange) --- _/
$my-primary: mat.m2-define-palette(mat.$m2-deep-orange-palette);

/_ --- 2. CRIAÇÃO DA PALETA ROXO AMEIXA (#5D3359) --- _/
/_ Como essa cor não existe no padrão, criamos ela manualmente _/
$roxo-ameixa-palette: (
50: #efe0ed,
100: #d6b3d1,
200: #bb80b2,
300: #9f4d93,
400: #8a267c,
/_ 500 é a cor PRINCIPAL que você pediu _/ 500: #5d3359,
600: #552e51,
700: #4b2748,
800: #42203e,
900: #31142f,
/_ Cores de Accent (A100, A200...) usadas em botões flutuantes (FAB) e seletores _/
A100: #ff80ab,
/_ Um rosa claro pra contraste (opcional) _/ A200: #5d3359,
/_ Usamos sua cor aqui também _/ A400: #451f41,
/_ Um tom mais escuro _/ A700: #31142f,
contrast: (
/_ Define que texto em cima desse roxo deve ser BRANCO _/ 500: white,
A100: black,
A200: white,
A400: white,
A700: white,
),
);

/_ Define o Accent usando nossa paleta customizada _/
$my-accent: mat.m2-define-palette($roxo-ameixa-palette, A200, A100, A400);
/_ 1. CRIA O TEMA CLARO (LIGHT) _/
$my-light-theme: mat.m2-define-light-theme(
  (
    color: (
      primary: $my-primary,
      accent: $my-accent,
      warn: mat.m2-define-palette(mat.$m2-red-palette),
),
)
);

/_ 2. CRIA O TEMA ESCURO (DARK) _/
$my-dark-theme: mat.m2-define-dark-theme(
  (
    color: (
      primary: $my-primary,
      accent: $my-accent,
      warn: mat.m2-define-palette(mat.$m2-red-palette),
),
)
);
.dark-form {
@include mat.all-component-colors($my-dark-theme);

/_ Opcional: define o fundo do container escuro para contraste _/
background-color: #303030;
color: white; /_ Garante que o texto customizado fique branco _/
border-radius: 12px;
padding: 24px;
}
/_ 3. APLICA O TEMA CLARO COMO PADRÃO GLOBAL _/
/_ O seletor ':root' aplica ao site inteiro _/
@include mat.all-component-themes($my-light-theme);

/_ 4. DEFINE A CLASSE PARA O TEMA ESCURO (SCOPE) _/
/_ Tudo que estiver dentro da classe 'dark-form' usará o tema escuro. _/

@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap");

html,
body {
height: 100%;
margin: 0;
padding: 0;
box-sizing: border-box;
font-family: "montserrat", sans-serif;
overflow-x: hidden;
background-color: white;
}

.mat-mdc-snack-bar-container {
padding: 0 !important;
--mdc-snackbar-container-color: transparent; // remove cinza
}
.snackbar-success {
--mdc-snackbar-container-color: #4caf50 !important;
--mdc-snackbar-supporting-text-color: white !important;
}

/_ Erro _/
.snackbar-error {
--mdc-snackbar-container-color: #f44336 !important;
--mdc-snackbar-supporting-text-color: white !important;
}

/_ Aviso _/
.snackbar-warning {
--mdc-snackbar-container-color: #ff9800 !important;
--mdc-snackbar-supporting-text-color: black !important;
}

/_ Informação _/
.snackbar-info {
--mdc-snackbar-container-color: #2196f3 !important;
--mdc-snackbar-supporting-text-color: white !important;
}

/_ ================================================ 6. POSIÇÃO ESTILO TOASTR (OPCIONAL)
================================================ _/
