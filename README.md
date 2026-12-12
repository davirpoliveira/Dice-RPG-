Dice RPG!

Site simples para rolar dados de RPG, com histórico das rolagens e troca de tema entre claro e escuro.

Site no ar: https://davirpoliveira.github.io/Dice-RPG/

Funcionalidades

Rolagem de dados: clique nos dados que quiser (d4, d6, d8, d10, d12 e d20) para montá-los no grupo e role quando estiver pronto.

Amount: define quantos dados são adicionados a cada clique.

Modifier: soma ou subtrai pontos do resultado final.

Dado customizado: adicione um dado com qualquer número de lados (de 2 a 1000).

Resultado em destaque: o resultado aparece num card, com a fórmula e o detalhe de cada dado. Se todos os dados saírem 1, o card treme e o total fica azul. Se todos saírem o valor máximo, o total fica verde.

Histórico: as últimas 10 rolagens ficam guardadas no menu lateral.

Tema claro e escuro: a escolha fica salva no navegador.

Layout responsivo: funciona em celular, tablet e computador.

Tecnologias
HTML5
CSS3
JavaScript (módulos ES)
Bootstrap 5

Estrutura do projeto
Dice-RPG/
├── index.html
└── src/
    ├── assets/        imagens (logo e ícone)
    ├── css/
    │   └── index.css  estilos próprios
    └── js/
        ├── index.js     conecta os botões às funções
        ├── elements.js  elementos do HTML
        ├── pool.js      grupo de dados escolhidos
        ├── roll.js      lógica da rolagem
        ├── tela.js      exibição do pool, do resultado e do histórico
        └── history.js   histórico das rolagens
        
Como rodar localmente

O projeto usa módulos JavaScript, então abrir o index.html direto no navegador não funciona. É preciso servir a pasta por um servidor local, por exemplo:

Instale a extensão Live Server no VS Code.
Abra a pasta do projeto no VS Code.
Clique com o botão direito no index.html e escolha Open with Live Server.

Autor

Desenvolvido por davirpoliveira.
