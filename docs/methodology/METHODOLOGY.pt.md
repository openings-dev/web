# Metodologia dos dados

## Objetivo e escopo

O Openings indexa vagas abertas publicadas em issues públicas de comunidades selecionadas no GitHub. O resumo pode incluir cargo, empresa, localização, modalidade e tecnologias. O índice exclui a descrição original, a remuneração e os contatos pessoais.

## Fontes elegíveis

Uma fonte deve ser um repositório público do GitHub cujas issues sejam usadas intencionalmente para publicar vagas de uma comunidade ou organização. Cada fonte é revisada antes de entrar no catálogo. Quando o repositório usa labels de vagas, somente as labels configuradas são coletadas; repositórios dedicados a vagas podem ser coletados sem labels. A inclusão não significa endosso.

## Frequência de sincronização e estado da issue

O pipeline consulta as fontes a cada três horas. Vagas encerradas, indisponíveis ou suspensas saem do índice público após a verificação. Vagas cuja issue está há mais de 90 dias sem atualização ficam ocultas. Falhas e limites do GitHub podem atrasar as mudanças. A página `/status` mostra a última sincronização bem-sucedida, totais, atividade recente e o histórico de 30 dias.

## Geografia

A geografia da fonte e a geografia da vaga são separadas. O país da comunidade descreve a fonte; não comprova onde a vaga está. País, cidade, estado, modalidade e restrições do remoto vêm de campos estruturados explícitos ou de inferência cuidadosa sobre a publicação. Sem evidência suficiente, o valor permanece desconhecido. “Remoto” nunca significa automaticamente “mundo inteiro”.

## Taxonomia

O índice usa um vocabulário controlado para classificar áreas, tecnologias, senioridade, contratação, modalidades e idiomas. As tags vêm dessas categorias. Rótulos livres e anotações de moderação ficam fora do índice.

## Agrupamento de duplicatas

O pipeline agrupa publicações somente com evidência forte em comum, como a mesma URL específica de candidatura ou sinais normalizados e estáveis da vaga. Páginas iniciais de empresas, índices de carreiras, artigos e documentação não bastam. Uma vaga canônica é exibida com links para todas as fontes preservadas. As heurísticas ainda podem deixar passar duplicatas ou agrupar incorretamente um caso extremo.

## Atualidade

A idade é calculada a partir da publicação original na geração do snapshot. Vagas com até 30 dias são `fresh`, de 31 a 90 dias são `aging` e as mais antigas são `stale`. Os filtros de últimos 7, 30 e 90 dias usam o mesmo horário de publicação. Uma data recente não garante que a empresa ainda aceite candidaturas.

## Proveniência dos campos

Para localização, senioridade e modalidade, `declared` indica informação explícita na fonte, `inferred` indica uma dedução a partir dos dados disponíveis e `unknown` indica falta de informação suficiente.

## Links de candidatura

O Openings pode verificar o destino de uma candidatura e seguir links encurtados antes da publicação. Se o resultado for inconclusivo, a vaga pode ficar suspensa. Um link que funciona não garante que a empresa ainda aceita candidaturas.

## Correções e suporte

Para pedir [correção ou remoção](https://openings.dev/copyright/), envie a URL ou o ID da vaga para [support@openings.dev](mailto:support@openings.dev). Evite incluir dados pessoais ou a descrição original em issues públicas.

## Privacidade e observabilidade

O Sentry recebe falhas técnicas higienizadas, com coleta padrão de dados pessoais desativada, sem replay de sessão e sem cabeçalhos ou mensagens brutas de erro do pipeline. O Mixpanel só carrega após consentimento explícito e recebe uma lista pequena de eventos de produto. Não coletamos autocaptura, gravação de sessão, texto bruto da busca, e-mails, URLs completas nem perfis publicitários. Preferências e vagas salvas permanecem no armazenamento local do navegador até o usuário removê-las.

## Limitações e autoridade

A issue original do GitHub é a referência para detalhes e instruções de candidatura. O índice pode apresentar erros ou ficar desatualizado. O Openings não verifica empregadores nem garante o resultado das candidaturas.
