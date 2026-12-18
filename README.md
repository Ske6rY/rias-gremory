# Rias Gremory — A Princesa Carmesim

Site de fã em português brasileiro, dedicado à personagem de *High School DxD*. Construído com React, Vite, GSAP, ScrollTrigger, Lenis e Lucide React, com foco em direção de arte, animações e navegação fluida.

**Desenvolvimento:** ecrYyt, com assistência do ChatGPT. Consulte [AUTHORS.md](AUTHORS.md) para os créditos completos.

## Executar no Windows

O projeto requer Node.js compatível com o Vite 8 (20.19+ ou 22.12+).

Extraia o ZIP e abra a pasta `rias-gremory`. Para iniciar, execute o arquivo **INICIAR.cmd** ou use o terminal do VS Code:

```powershell
npm.cmd ci
npm.cmd run dev
```

O terminal informa o endereço local do site. Utilize `npm.cmd` no PowerShell para não depender da permissão de execução de scripts PowerShell.

## Organização do projeto

```text
rias-gremory/
├── public/                   # Arquivos públicos, como o ícone da aba
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── powers/       # Ilustrações das habilidades
│   │       ├── peerage/      # Retratos dos integrantes
│   │       ├── rias-hero.webp
│   │       └── rias-portrait.webp
│   ├── features/
│   │   ├── hero/             # Apresentação, partículas e parallax
│   │   ├── about/            # História e retrato real
│   │   ├── powers/           # Arsenal, dados e transições
│   │   ├── peerage/          # Grupo, perfis e dados dos integrantes
│   │   └── gallery/          # Galeria, filtros e visualizador
│   ├── shared/
│   │   ├── components/       # Cursor, preloader e círculo mágico
│   │   ├── hooks/            # Rolagem, revelação, tilt e visibilidade
│   │   ├── layout/           # Navegação, capítulos e rodapé
│   │   └── utils/            # Funções utilitárias
│   ├── App.jsx               # Composição e ordem das seções
│   ├── App.css               # Estilos da aplicação
│   ├── index.css             # Variáveis, fontes e estilos globais
│   └── main.jsx              # Inicialização do React
├── dist/                     # Gerada pelo build (não versionada)
├── .gitignore                # Exclusões de segurança e arquivos gerados
├── AUTHORS.md                # Créditos e autoria
├── index.html
├── INICIAR.cmd
└── package.json
```

As funcionalidades ficam agrupadas por seção. Os componentes, CSS, dados e hooks específicos de uma funcionalidade ficam próximos uns dos outros. Elementos reutilizados em várias seções ficam em `shared/`.

## Onde editar

| Alteração | Arquivo |
|---|---|
| Título e descrição da apresentação | `src/features/hero/Hero.jsx` |
| Imagem, tamanho ou posicionamento da Rias no Hero | `src/features/hero/Hero.css` e `src/assets/images/rias-hero.webp` |
| História, frase e informações da personagem | `src/features/about/About.jsx` |
| Dados, imagens e cores das habilidades | `src/features/powers/powers.js` |
| Animação de troca de habilidades | `src/features/powers/useAbilityTransition.js` |
| Integrantes, títulos e retratos do grupo | `src/features/peerage/peerage.js` |
| Imagens, categorias e filtros da galeria | `src/features/gallery/Gallery.jsx` |
| Itens do menu e nomes dos capítulos | `src/shared/layout/chapters.js` |
| Créditos e rodapé | `src/shared/layout/SiteFooter.jsx` |
| Paleta, tipografia e estilos globais | `src/index.css` |
| Animação inicial do conteúdo | `src/App.jsx` |
| Rolagem suave | `src/shared/hooks/useSmoothScroll.js` |
| Revelações durante a rolagem | `src/shared/hooks/useScrollReveal.js` |
| Tela de carregamento | `src/shared/components/Preloader.jsx` |

### Convenções

- Componentes React em PascalCase; hooks começam com `use`; funções e variáveis em camelCase.
- Mantemos nomes técnicos e identificadores em inglês para consistência com o projeto de origem; todo texto da interface está em português brasileiro, exceto nomes próprios e nomes oficiais.
- Adicione novos recursos em `features/`; mova para `shared/` somente o que tiver reutilização real.
- Mantenha os dados de habilidades e integrantes nos módulos de dados, sem duplicar os textos dentro do JSX.
- Para inserir imagens, prefira WebP com transparência se necessária. As ilustrações principais usam `object-fit: contain` para evitar recortes do cabelo e das asas.
- Preserve o suporte a `prefers-reduced-motion` nas animações novas e sempre confira layouts menores.
- Não edite diretamente a pasta `dist/`; ela é produzida automaticamente.

## Verificação e publicação

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

O primeiro comando verifica o código. O segundo recria `dist/`; o terceiro abre a versão compilada por meio de um servidor local. Para hospedar, envie o conteúdo de `dist/` a uma hospedagem de sites estáticos (a configuração padrão utiliza a raiz do domínio).

## Imagens, animações e acessibilidade

- As seis ilustrações originais do projeto foram preservadas e convertidas para WebP (qualidade 91), mantendo suas proporções e transparência quando existente.
- Os cinco retratos novos do grupo foram gerados por IA em uma prancha original com cinco colunas e separados em arquivos individuais. Direção artística: retratos anime de Akeno, Kiba, Koneko, Asia e Issei, com uniforme discreto, iluminação cinematográfica carmesim e fundos escuros, mantendo o cabelo visível.
- O site inclui navegação por capítulos, progresso de leitura, suporte a movimento reduzido, botões com rótulos acessíveis e galeria navegável pelo teclado. A introdução pode ser pulada.
- As fontes externas podem usar fallback se o navegador estiver offline.
- As frases poéticas são textos autorais do site, não traduções de citações canônicas. Os nomes e referências pertencem aos titulares de direitos de *High School DxD*; trata-se de uma homenagem não oficial.

## Dependências

Para manter a instalação simples, as dependências originais foram preservadas. A pasta `node_modules/` não acompanha o ZIP; `npm.cmd ci` a restaura a partir do arquivo de lock.


## Repositório público e segurança

Este projeto é um front-end estático e não necessita de senhas, tokens, credenciais ou arquivos de ambiente para funcionar. O arquivo `.gitignore` exclui as dependências, o build, configurações locais, chaves e arquivos potencialmente sensíveis.

Antes de cada publicação:

1. Execute `npm.cmd run lint` e `npm.cmd run build`.
2. Revise `git status` e `git diff --cached --stat` antes de confirmar o commit.
3. Confira os arquivos preparados com `git diff --cached --name-only` e não envie credenciais, dados pessoais, arquivos locais ou backups.
4. Mantenha qualquer segredo exclusivamente no ambiente privado de um servidor: variáveis usadas no front-end podem ficar visíveis no navegador.
5. Use um e-mail de commit de privacidade disponibilizado pelo GitHub, caso não queira expor seu endereço pessoal no histórico.

Não há licença de reutilização adicionada a este projeto; os créditos não concedem direitos sobre a obra original ou sobre recursos de terceiros. Confira as respectivas permissões antes de distribuir as ilustrações.
