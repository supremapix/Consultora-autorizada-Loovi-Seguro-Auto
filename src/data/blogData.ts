export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  content: string; // Markdown formatted or HTML
  keywords: string[];
  image?: string;
  faq?: { q: string; a: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'como-economizar-no-seguro-auto-curitiba',
    title: 'Como Economizar no Seguro Auto em Curitiba sem Perder Coberturas',
    summary: 'Descubra estratégias reais para reduzir o valor do seguro do seu carro em Curitiba e Região Metropolitana, eliminando taxas abusivas e optando pela assinatura mensal sem fidelidade.',
    category: 'Economia & Dicas',
    date: '2026-07-28',
    author: 'Barbara Duraes',
    readTime: '5 min de leitura',
    keywords: ['como economizar seguro auto curitiba', 'seguro auto barato curitiba', 'cotar seguro barato', 'seguro sem limite no cartão'],
    content: `
# Como Economizar no Seguro Auto em Curitiba sem Perder Coberturas

Manter um automóvel em Curitiba exige planejamento financeiro. Entre IPVA, combustível, manutenção e estacionamentos no Centro, Batel ou Água Verde, o **seguro auto** costuma ser um dos custos mais temidos.

Porém, andar desprotegido no trânsito curitibano é um risco enorme. Todos os dias ocorrem colisões na Linha Verde, na Avenida das Torres e na Visconde de Guarapuava.

Neste guia, revelamos as melhores dicas para você economizar até 60% no seguro veicular.

---

## 1. Abandone a Análise de Perfil Tradicional

As seguradoras tradicionais cobram preços exorbitantes de jovens com menos de 25 anos, moradores de bairros periféricos como Sítio Cercado, Cidade Industrial (CIC) ou Tatuquara, ou pessoas sem garagem coberta.

A **Loovi Seguro Auto** inovou ao eliminar a análise de perfil do condutor. Na Loovi:
- Idade não altera a mensalidade.
- Gênero e estado civil não aumentam o valor.
- O bairro onde você mora não encarece sua proteção.

## 2. Escolha o Pagamento Mensal Recorrente (Estilo Assinatura)

Em vez de comprometer R$ 3.000 ou R$ 5.000 do limite do seu cartão de crédito com uma apólice anual, opte pela **assinatura mensal recorrente**.

A Loovi debita mês a mês no seu cartão (assim como a Netflix ou Spotify) sem bloquear seu limite para outras compras ou emergências.

## 3. Exija 100% da Tabela FIPE e Rastreador Gratuito

Algumas associações e proteções cobram taxas extras para instalar rastreador ou pagam apenas 80% do valor da Tabela FIPE em caso de roubo.

Na Loovi:
- O rastreador inteligente é **fornecido e instalado sem custo**.
- A indenização é de **100% da Tabela FIPE**, inclusive para motoristas da Uber, 99 e Táxi.

## 4. Faça sua Cotação Direta com Consultora Autorizada em Curitiba

Para receber atendimento rápido, tirar dúvidas e fazer a cotação sem compromisso em menos de 3 minutos, fale diretamente com a executiva **Bárbara Durães**.

Envie uma mensagem pelo WhatsApp **(41) 99232-8005** e proteja seu veículo hoje mesmo!
`
  },
  {
    slug: 'seguro-loovi-vale-a-pena-guia-completo',
    title: 'Seguro Auto Loovi Vale a Pena? Análise Completa e SUSEP',
    summary: 'Análise detalhada sobre a Loovi Seguro Auto: como funciona, garantia da LTI Seguros, aprovação SUSEP, abrangência do socorro 24h e depoimentos de clientes em Curitiba.',
    category: 'Avaliação & Guia',
    date: '2026-07-27',
    author: 'Barbara Duraes',
    readTime: '7 min de leitura',
    keywords: ['seguro loovi vale a pena', 'loovi e confiavel', 'loovi susep', 'lti seguros loovi', 'loovi curitiba opinioes'],
    content: `
# Seguro Auto Loovi Vale a Pena? Análise Completa em Curitiba

Se você está pesquisando uma alternativa moderna, transparente e sem burocracia para proteger seu veículo em Curitiba ou Região Metropolitana, provavelmente já ouviu falar da **Loovi**.

Mas a pergunta principal é: **Seguro Loovi vale a pena? É confiável e regulamentado?**

Neste artigo completo, analisamos a regulamentação, as coberturas e a experiência dos clientes em Curitiba.

---

## Regulamentação SUSEP e LTI Seguros S.A.

A Loovi (CW Technology Ltda, CNPJ 34.504.257/0001-00) é representante oficial de seguros da **LTI Seguros S.A.** (CNPJ 47.006.254/0001-80).

A LTI Seguros é uma seguradora aprovada pela **SUSEP** (Superintendência de Seguros Privados) na 2ª edição do Sandbox Regulatório (Processo nº 15414.649321/2021-55).

Isso significa que todas as indenizações, coberturas contra terceiros e sinistros possuem lastro e garantia regulatória oficial no Brasil.

---

## Principais Vantagens do Seguro Loovi

1. **Atendimento 100% Digital**: Faça vistoria pelo celular sem perder horas em oficinas.
2. **Sem Análise de Perfil**: Idade, sexo e local de moradia não influenciam no valor.
3. **Aceitação Ampla**: Carros a partir do ano 1986, modificados, rebaixados, com GNV e com passagem por leilão.
4. **Proteção para Uber e 99**: 100% da Tabela FIPE sem letras miúdas.
5. **Assistência 24 Horas Nacional**: Guincho 0800, hotel, chaveiro, pane elétrica, pane seca e troca de pneus.

---

## Quanto Custa o Seguro Loovi?

Os planos começam **a partir de R$ 98,56/mês**, variando conforme o modelo do veículo e as coberturas escolhidas (como inclusão de Danos a Terceiros de R$ 100 mil, Carro Reserva ou Vidros).

## Conclusão: Vale a Pena?

**Sim, vale muito a pena!** É a solução perfeita para quem busca economia, agilidade no acionamento e segurança regulamentada pela SUSEP.

Fale com a executiva **Bárbara Durães** pelo WhatsApp **(41) 99232-8005** e simule sem compromisso.
`
  },
  {
    slug: 'seguro-para-uber-99-curitiba-guia-sem-analise-perfil',
    title: 'Seguro para Uber e 99 em Curitiba: 100% FIPE Sem Análise de Perfil',
    summary: 'Guia definitivo para motoristas de aplicativo (Uber, 99, Indrive e Táxi) em Curitiba e RMC. Como garantir 100% da FIPE em caso de colisão ou roubo sem pagar fortunas.',
    category: 'Motoristas de App',
    date: '2026-07-26',
    author: 'Barbara Duraes',
    readTime: '6 min de leitura',
    keywords: ['seguro uber curitiba', 'seguro 99 curitiba', 'seguro motorista aplicativo curitiba', 'seguro 100 fipe uber'],
    content: `
# Seguro para Uber e 99 em Curitiba: 100% FIPE e Sem Análise de Perfil

Rodar como motorista de aplicativo em Curitiba é desafiador. Entre longas jornadas na Rodovia do Xisto, Linha Verde, Centro e Aeroporto de Afonso Pena em São José dos Pinhais, os riscos de batida, furto ou pneu furado de madrugada são constantes.

Muitas seguradoras tradicionais recusam motoristas de app ou cobram valores exorbitantes. A **Loovi veio para mudar essa realidade**.

---

## Por que a Loovi é o Melhor Seguro para Uber e 99 em Curitiba?

### 1. Garantia de 100% da Tabela FIPE
Enquanto outras empresas aplicam depreciação ou reduzem a indenização para 80% do valor da FIPE quando descobrem uso comercial, a **Loovi garante 100% da Tabela FIPE** em caso de perda total ou roubo sem pegadinhas.

### 2. Sem Análise de Idade do Condutor
Se você tem 21, 25 ou 60 anos, o valor da sua mensalidade é exatamente o mesmo.

### 3. Pagamento Recorrente Mensal
Pague mês a mês sem bloquear o limite do seu cartão de crédito. Se precisar trocar de carro ou dar uma pausa nas corridas, o cancelamento é transparente.

### 4. Carro Reserva por 7 ou 15 Dias
Ficar com o carro parado na oficina significa zero faturamento. Com o adicional de carro reserva da Loovi, você continua rodando e faturando normalmente.

---

## Depoimento de Motorista em Curitiba

> *"Rodo na Uber e 99 no Sítio Cercado e Pinheirinho. Outras seguradoras queriam R$ 450 por mês. Com a Bárbara Durães na Loovi, fechei por menos da metade com 100% FIPE!"*  
> — **A.L.P., Motorista de App em Curitiba/PR**

---

## Solicite Cotação para seu Uber/99 em Curitiba

Chame a consultora **Bárbara Durães** no WhatsApp **(41) 99232-8005** e receba sua cotação em 3 minutos.
`
  },
  {
    slug: 'diferenca-entre-seguro-tradicional-e-loovi',
    title: 'Diferença entre Seguro Tradicional, Proteção Veicular e Loovi',
    summary: 'Compare as diferenças entre seguradoras tradicionais, associações de proteção veicular e a Loovi Seguro Auto regulada pela SUSEP.',
    category: 'Comparativo',
    date: '2026-07-25',
    author: 'Barbara Duraes',
    readTime: '5 min de leitura',
    keywords: ['diferenca seguro e protecao veicular', 'loovi e protecao veicular', 'seguro regulado susep loovi'],
    content: `
# Diferença entre Seguro Tradicional, Proteção Veicular e Loovi

Na hora de proteger seu carro em Curitiba, surgem muitas dúvidas entre três modelos principais:
1. Seguradoras Tradicionais
2. Associações de Proteção Veicular
3. **Loovi Seguro Auto (Insurtech SUSEP)**

Veja a tabela comparativa abaixo para entender qual a melhor escolha:

| Característica | Seguro Tradicional | Associação de Proteção | Loovi Seguro Auto |
| :--- | :--- | :--- | :--- |
| **Regulamentação SUSEP** | Sim | Não (Rateio) | **Sim (LTI Seguros S.A.)** |
| **Análise de Perfil** | Rigorosa e Cara | Varia | **Sem Análise de Perfil** |
| **Pagamento** | Anual (Cartão/Boleto) | Mensal com Rateio variável | **Mensal Fixo sem prender cartão** |
| **Aceitação de Carros Antigos** | Raramente (> 10 anos recusa) | Aceita | **Aceita a partir de 1986** |
| **100% FIPE para Uber** | Exige apólice cara | Reduz indenização | **100% FIPE Garantido** |
| **Rastreador** | Cobrado à parte | Varia | **Instalação Grátis** |

Fale com a executiva **Bárbara Durães** no WhatsApp **(41) 99232-8005** e tire suas dúvidas.
`
  },
  {
    slug: 'seguro-para-carros-antigos-rebaixados-leilao-curitiba',
    title: 'Seguro para Carros Antigos, Rebaixados, GNV e Leilão em Curitiba',
    summary: 'Saiba como fazer o seguro do seu veículo fabricado a partir de 1986, rebaixado, envelopado, com kit GNV ou com passagem por leilão sem complicação.',
    category: 'Especialidades',
    date: '2026-07-24',
    author: 'Barbara Duraes',
    readTime: '5 min de leitura',
    keywords: ['seguro carro antigo curitiba', 'seguro carro leilao curitiba', 'seguro carro rebaixado gnv'],
    content: `
# Seguro para Carros Antigos, Rebaixados, GNV e Leilão em Curitiba

Proprietários de carros fabricados nos anos 1990, 2000, veículos adaptados com Kit GNV, rebaixados ou com histórico de leilão enfrentam recusas constantes nas corretoras tradicionais em Curitiba.

A **Loovi acredita que todo motorista merece andar protegido**. Por isso, aceitamos:

- **Veículos a partir de 1986**: Gol, Uno, Corsa, Palio, Santana, Opala, Escort, etc.
- **Carros com Passagem por Leilão**: Vistoria digital transparente.
- **Veículos com Kit GNV e Modificados**: Cobertura para o carro e acessórios.
- **Veículos Rebaixados e Envelopados**.

Cotar seu carro antigo ou modificado é rápido com a executiva **Bárbara Durães** no WhatsApp **(41) 99232-8005**.
`
  },
  {
    slug: 'como-funciona-seguro-auto-loovi-contratacao-vistoria',
    title: 'Como Funciona o Seguro Auto Loovi: Contratação, Vistoria Digital e Acionamento',
    summary: 'Guia completo de como funciona o seguro auto Loovi em Curitiba: cotação com a consultora autorizada, contratação sem análise de perfil, vistoria digital pelo aplicativo e como acionar a assistência 24h.',
    category: 'Avaliação & Guia',
    date: '2026-12-06',
    author: 'Barbara Duraes',
    readTime: '7 min de leitura',
    keywords: ['como funciona seguro loovi', 'contratar seguro loovi curitiba', 'vistoria digital loovi', 'acionar seguro loovi', 'seguro auto sem analise de perfil'],
    image: '/blog/como-funciona-seguro-auto-loovi.svg',
    faq: [
      {
        q: 'Como funciona a contratação do seguro Loovi?',
        a: 'A contratação começa com uma cotação pelo WhatsApp com a consultora autorizada. Depois de escolher o plano, o pagamento é mensal e recorrente no cartão de crédito ou via Pix, e a vistoria é feita de forma digital, pelo aplicativo da Loovi.'
      },
      {
        q: 'Preciso passar por análise de perfil ou consulta ao SPC?',
        a: 'Não. A Loovi não faz análise de perfil do condutor — idade, gênero, estado civil e CEP não alteram o valor — e não consulta SPC ou Serasa.'
      },
      {
        q: 'Como é feita a vistoria do carro?',
        a: 'A vistoria é digital, feita pelo aplicativo da Loovi no seu celular. Você fotografa o carro nos ângulos indicados e confirma os dados, sem sair de casa e sem agendar oficina.'
      },
      {
        q: 'O que fazer se o carro quebrar ou for roubado?',
        a: 'Para assistência 24 horas, ligue para a central de emergência 0800 948 4888. Para comunicar roubo ou furto, o telefone é 0800 607 2007, também 24 horas. A consultora Bárbara Durães também acompanha pelo WhatsApp (41) 99232-8005.'
      },
      {
        q: 'O seguro Loovi é regulamentado pela SUSEP?',
        a: 'Sim. As coberturas são operadas pela LTI Seguros S.A., seguradora autorizada pela SUSEP na 2ª edição do Sandbox Regulatório (Processo nº 15414.649321/2021-55). A Loovi atua como representante de seguros da LTI.'
      }
    ],
    content: `
# Como Funciona o Seguro Auto Loovi: Contratação, Vistoria Digital e Acionamento

Contratar um seguro auto em Curitiba costuma significar formulários longos, análise de perfil do condutor, consulta ao SPC e Serasa e uma apólice anual que trava milhares de reais no limite do cartão de crédito. A Loovi nasceu para fazer o caminho inverso: um seguro 100% digital, sem análise de perfil e com pagamento mensal recorrente.

Neste guia, a executiva autorizada Bárbara Durães explica, passo a passo, como funciona o seguro auto Loovi — da cotação até o acionamento da assistência 24 horas.

---

## 1. O que é a Loovi

A Loovi (CW Technology Ltda, CNPJ 34.504.257/0001-00) é uma insurtech brasileira que atua como representante de seguros da LTI Seguros S.A. (CNPJ 47.006.254/0001-80). A LTI Seguros é uma seguradora autorizada pela SUSEP na 2ª edição do Sandbox Regulatório (Processo nº 15414.649321/2021-55). Na prática, isso significa que as coberturas e indenizações da Loovi têm lastro e garantia regulatória oficial no Brasil.

A proposta da Loovi é simples: seguro auto sem análise de perfil do condutor, sem consulta ao SPC ou Serasa, sem alienação do veículo e com indenização de 100% da Tabela FIPE.

---

## 2. Passo a passo da contratação

**Passo 1 — Cotação pelo WhatsApp.** Você fala direto com a consultora autorizada Bárbara Durães no WhatsApp (41) 99232-8005. A cotação é sem compromisso e leva menos de 3 minutos: basta informar o modelo e o ano do veículo.

**Passo 2 — Escolha do plano.** Os planos começam a partir de R$ 98,56 por mês, variando conforme o modelo do veículo e as coberturas escolhidas, como Danos a Terceiros de R$ 100 mil, Carro Reserva ou Vidros. A consultora apresenta as opções e tira todas as dúvidas antes de você decidir.

**Passo 3 — Pagamento mensal recorrente.** Em vez de uma apólice anual que compromete o limite do cartão, a Loovi trabalha com assinatura mensal recorrente no cartão de crédito, sem bloquear o limite total para outras compras, ou pagamento via Pix.

**Passo 4 — Vistoria digital pelo aplicativo.** A vistoria é feita pelo celular, no aplicativo da Loovi, sem sair de casa e sem agendar oficina. Você fotografa o carro nos ângulos indicados, confirma os dados e pronto.

---

## 3. Quem pode contratar

A Loovi não faz análise de perfil: idade, gênero, estado civil e o CEP do bairro não alteram o valor da mensalidade. Também não há consulta ao SPC ou Serasa. São aceitos veículos fabricados a partir de 1986, incluindo carros rebaixados, com kit GNV, com passagem por leilão e modificados. Motoristas de Uber, 99 e táxi também são aceitos, com 100% da Tabela FIPE mesmo com uso comercial declarado.

---

## 4. Como acionar o seguro

**Assistência 24 horas.** Para guincho, pane elétrica, pane mecânica, pane seca, chaveiro, troca de pneus ou recarga de bateria, a central de emergência da Loovi atende 24 horas em todo o Brasil pelo 0800 948 4888.

**Roubo ou furto.** A comunicação de roubo ou furto também é 24 horas, pelo 0800 607 2007. Em caso de perda total, roubo ou furto, a indenização é de 100% do valor da Tabela FIPE.

**Colisão.** Em caso de colisão, a indenização segue a Tabela FIPE, com franquia reduzida de 5% da FIPE, conforme as condições gerais da apólice.

---

## 5. Por que contratar com uma consultora autorizada em Curitiba

Contratar com a executiva Bárbara Durães significa ter uma pessoa acompanhando a cotação, a contratação e o acionamento — pelo WhatsApp, em português claro e sem robôs. Ela atende todos os 75 bairros de Curitiba e as 15 cidades da Região Metropolitana.

Fale com a consultora Bárbara Durães no WhatsApp (41) 99232-8005 e faça sua cotação sem compromisso.

---

## Perguntas frequentes

### Como funciona a contratação do seguro Loovi?

A contratação começa com uma cotação pelo WhatsApp com a consultora autorizada. Depois de escolher o plano, o pagamento é mensal e recorrente no cartão de crédito ou via Pix, e a vistoria é feita de forma digital, pelo aplicativo da Loovi.

### Preciso passar por análise de perfil ou consulta ao SPC?

Não. A Loovi não faz análise de perfil do condutor — idade, gênero, estado civil e CEP não alteram o valor — e não consulta SPC ou Serasa.

### Como é feita a vistoria do carro?

A vistoria é digital, feita pelo aplicativo da Loovi no seu celular. Você fotografa o carro nos ângulos indicados e confirma os dados, sem sair de casa e sem agendar oficina.

### O que fazer se o carro quebrar ou for roubado?

Para assistência 24 horas, ligue para a central de emergência 0800 948 4888. Para comunicar roubo ou furto, o telefone é 0800 607 2007, também 24 horas. A consultora Bárbara Durães também acompanha pelo WhatsApp (41) 99232-8005.

### O seguro Loovi é regulamentado pela SUSEP?

Sim. As coberturas são operadas pela LTI Seguros S.A., seguradora autorizada pela SUSEP na 2ª edição do Sandbox Regulatório (Processo nº 15414.649321/2021-55). A Loovi atua como representante de seguros da LTI.
`
  },
  {
    slug: 'o-que-cobre-seguro-auto-loovi-colisao-roubo-terceiros',
    title: 'O Que o Seguro Auto Loovi Cobre: Colisão, Roubo, Terceiros e Vidros',
    summary: 'Guia completo das coberturas do seguro auto Loovi: colisão e perda total com 100% da FIPE, roubo e furto, danos a terceiros de R$ 100 mil, vidros e faróis, assistência 24h e carro reserva.',
    category: 'Especialidades',
    date: '2026-12-06',
    author: 'Barbara Duraes',
    readTime: '7 min de leitura',
    keywords: ['o que cobre seguro loovi', 'cobertura seguro auto loovi', 'seguro colisao roubo terceiros curitiba', 'seguro vidros farois loovi', 'assistencia 24h loovi'],
    image: '/blog/o-que-cobre-seguro-auto-loovi.svg',
    faq: [
      {
        q: 'O seguro Loovi cobre colisão?',
        a: 'Sim. A cobertura de colisão inclui o reparo do veículo e, em caso de perda total, a indenização de 100% do valor da Tabela FIPE, com franquia reduzida de 5% da FIPE, conforme as condições gerais da apólice.'
      },
      {
        q: 'Roubo e furto estão cobertos?',
        a: 'Sim, roubo e furto estão cobertos, com indenização de 100% da Tabela FIPE. A comunicação é 24 horas pelo 0800 607 2007.'
      },
      {
        q: 'Qual é o limite da cobertura de danos a terceiros?',
        a: 'O limite publicado é de R$ 100.000,00 para danos materiais e corporais causados a terceiros.'
      },
      {
        q: 'A cobertura de vidros inclui faróis e lanternas?',
        a: 'Sim. A cobertura inclui reparo e substituição de para-brisa, vidros laterais e traseiro, faróis, lanternas e retrovisores, conforme o plano contratado.'
      },
      {
        q: 'O que a assistência 24 horas inclui?',
        a: 'A assistência 24 horas inclui guincho, socorro mecânico, pane elétrica, pane seca (falta de combustível), chaveiro, troca de pneus, recarga de bateria e hotel para os ocupantes, em todo o Brasil, pela central 0800 948 4888.'
      }
    ],
    content: `
# O Que o Seguro Auto Loovi Cobre: Colisão, Roubo, Terceiros e Vidros

Antes de contratar qualquer seguro auto, a pergunta mais importante é: o que ele realmente cobre quando você mais precisa? Neste guia, explicamos cada cobertura do seguro auto Loovi, com os valores e condições publicados pela consultora autorizada Bárbara Durães em Curitiba.

---

## 1. Colisão e perda total: 100% da Tabela FIPE

Em caso de colisão, a Loovi cobre o reparo do veículo ou, em caso de perda total, paga 100% do valor da Tabela FIPE. A franquia é reduzida: 5% do valor FIPE, conforme as condições gerais da apólice. A cobertura vale também para motoristas de Uber, 99 e táxi, sem desconto por uso comercial.

---

## 2. Roubo e furto: 100% da Tabela FIPE

Roubo e furto estão cobertos, com indenização de 100% da Tabela FIPE. A comunicação é feita 24 horas pelo 0800 607 2007. O rastreador inteligente é fornecido e instalado sem custo, o que ajuda na localização e na recuperação do veículo.

---

## 3. Danos a terceiros: até R$ 100 mil

A cobertura de danos a terceiros protege você contra os custos de danos materiais e corporais causados a outras pessoas em um acidente. O limite publicado é de R$ 100.000,00 para danos materiais e corporais.

---

## 4. Vidros, faróis, lanternas e retrovisores

A cobertura de vidros inclui reparo e substituição de para-brisa, vidros laterais e traseiro, faróis, lanternas e retrovisores, conforme o plano contratado. É um dos itens mais acionados no dia a dia — uma pedra no para-brisa na Linha Verde ou um farol quebrado no estacionamento não precisam virar um gasto inesperado.

---

## 5. Assistência 24 horas em todo o Brasil

A assistência 24 horas funciona em todo o território nacional e inclui guincho pelo 0800, socorro mecânico, pane elétrica, pane seca (falta de combustível), chaveiro, troca de pneus, recarga de bateria e hotel para os ocupantes. O telefone da central de emergência é o 0800 948 4888.

---

## 6. Carro reserva por 7 ou 15 dias

Quem depende do carro para trabalhar sabe o custo de ficar parado. A Loovi oferece a opção de carro reserva de 7 ou 15 dias, para que você continue rodando enquanto o seu veículo está na oficina. A opção é especialmente importante para motoristas de aplicativo, que perdem faturamento a cada dia sem o carro.

---

## 7. O que os planos incluem

Os planos começam a partir de R$ 98,56 por mês, variando conforme o modelo do veículo e as coberturas escolhidas, como Danos a Terceiros de R$ 100 mil, Carro Reserva ou Vidros. A consultora apresenta as opções na cotação, sem compromisso.

Para receber a cotação do seu carro, fale com a executiva Bárbara Durães no WhatsApp (41) 99232-8005.

---

## Perguntas frequentes

### O seguro Loovi cobre colisão?

Sim. A cobertura de colisão inclui o reparo do veículo e, em caso de perda total, a indenização de 100% do valor da Tabela FIPE, com franquia reduzida de 5% da FIPE, conforme as condições gerais da apólice.

### Roubo e furto estão cobertos?

Sim, roubo e furto estão cobertos, com indenização de 100% da Tabela FIPE. A comunicação é 24 horas pelo 0800 607 2007.

### Qual é o limite da cobertura de danos a terceiros?

O limite publicado é de R$ 100.000,00 para danos materiais e corporais causados a terceiros.

### A cobertura de vidros inclui faróis e lanternas?

Sim. A cobertura inclui reparo e substituição de para-brisa, vidros laterais e traseiro, faróis, lanternas e retrovisores, conforme o plano contratado.

### O que a assistência 24 horas inclui?

A assistência 24 horas inclui guincho, socorro mecânico, pane elétrica, pane seca (falta de combustível), chaveiro, troca de pneus, recarga de bateria e hotel para os ocupantes, em todo o Brasil, pela central 0800 948 4888.
`
  }
];
