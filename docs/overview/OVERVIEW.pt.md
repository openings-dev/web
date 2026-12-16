# Visão geral do openings.dev

O Openings indexa vagas abertas publicadas em issues públicas de comunidades selecionadas no GitHub. O resumo pode incluir cargo, empresa, localização, modalidade e tecnologias. O índice exclui a descrição original, a remuneração e os contatos pessoais.

O front-end usa o Next.js App Router e é exportado como páginas estáticas. Ele não armazena dados de vagas localmente. A aplicação consome arquivos JSON brutos publicados pelo repositório separado `openings-dev/data-pipeline` como uma interface pública de dados estáticos.

## O que a plataforma faz

- Lista vagas de tecnologia abertas publicadas em repositórios públicos configurados no GitHub.
- Oferece filtros por repositório, região, país, tags e autores no GitHub, além de opções de ordenação e visualização.
- Gera páginas estáticas de comunidades e autores com base nos dados remotos. Os detalhes de uma vaga são abertos na rota de descoberta pelo parâmetro `?job=<id>`.
- Abra `/jobs/<id>` para ver o resumo e os links de origem. Confira a issue original antes de se candidatar.
- Renderiza a documentação do projeto e as páginas de políticas a partir de arquivos Markdown locais.
- Preserva a procedência dos dados com links para o anúncio público e o repositório de origem.

## Fluxo de dados

1. O pipeline `openings-dev/data-pipeline` lê os repositórios públicos do GitHub configurados.
2. O pipeline normaliza os anúncios públicos, cria as facetas, grava os arquivos paginados e os publica no GitHub.
3. O front-end lê esses arquivos em `raw.githubusercontent.com`.
4. A filtragem e a paginação da interface resolvem IDs, páginas e grupos de detalhes de vagas por meio dos dados estáticos remotos.
5. Os parâmetros estáticos das páginas de comunidades e autores são gerados a partir dos mesmos dados durante o build.

## Limites atuais

- Front-end: `openings-dev/web`.
- Pipeline e dados estáticos brutos: `openings-dev/data-pipeline`.
- Arquivos locais de dados de vagas no front-end: nenhum.
- Rota local de API para vagas: nenhuma.
- O Openings indexa issues públicas do GitHub de repositórios aprovados no catálogo.

## Resumo da arquitetura

- `app/` contém as rotas e as telas específicas de cada rota.
- `components/` contém a estrutura compartilhada da aplicação e os componentes de interface reutilizáveis.
- `lib/opportunities/` contém os serviços de dados remotos, os helpers de roteamento e os tipos do domínio de vagas.
- `lib/utils/` contém utilitários independentes de framework.
- Os arquivos Markdown em `docs/` fornecem o conteúdo das páginas de documentação e políticas nos seis idiomas.

## Escopo atual

O projeto facilita a descoberta de vagas públicas de tecnologia que já foram publicadas em repositórios de comunidades. Ele não é um ATS empresarial, uma plataforma de currículos nem um substituto para o repositório de origem.
