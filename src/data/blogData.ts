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
,{
    slug: 'seguro-auto-carro-popular-curitiba',
    title: 'Seguro Auto para Carro Popular em Curitiba: Como Proteger sem Pagar Caro',
    summary: 'Guia para donos de carro popular em Curitiba: por que o seguro tradicional encarece, como funciona a assinatura mensal Loovi sem análise de perfil e o que conferir antes de contratar.',
    category: 'Economia & Dicas',
    date: '2026-12-13',
    author: 'Barbara Duraes',
    readTime: '7 min de leitura',
    keywords: ['seguro auto carro popular curitiba', 'seguro carro popular barato', 'seguro hatch popular curitiba', 'seguro auto sem analise de perfil curitiba'],
    image: '/blog/seguro-auto-carro-popular-curitiba.svg',
    faq: [
      { q: 'Carro popular paga seguro mais barato?', a: 'Depende do modelo e das coberturas escolhidas. Na Loovi, os planos começam a partir de R$ 98,56 por mês e o valor varia conforme o veículo e as coberturas, como Danos a Terceiros de R$ 100 mil, Carro Reserva ou Vidros. A cotação com a consultora mostra o valor do seu carro antes de qualquer compromisso.' },
      { q: 'Quem mora no Pinheirinho ou no Sítio Cercado paga mais caro na Loovi?', a: 'Não. A Loovi não faz análise de perfil do condutor: idade, gênero, estado civil e o CEP do bairro não alteram o valor da mensalidade, e não há consulta ao SPC ou Serasa.' },
      { q: 'Carro popular antigo é aceito?', a: 'Sim. São aceitos veículos fabricados a partir de 1986, incluindo carros rebaixados, com kit GNV, com passagem por leilão e modificados, com vistoria digital pelo aplicativo.' },
      { q: 'A indenização de carro popular é de 100% da FIPE?', a: 'Sim. Em caso de perda total, roubo ou furto, a indenização publicada é de 100% do valor da Tabela FIPE, inclusive para motoristas de Uber, 99 e táxi.' },
      { q: 'Como faço a cotação do meu carro popular?', a: 'Fale com a consultora autorizada Bárbara Durães no WhatsApp (41) 99232-8005. A cotação é sem compromisso e leva menos de 3 minutos, informando o modelo e o ano do veículo.' }
    ],
    content: `
# Seguro Auto para Carro Popular em Curitiba: Como Proteger sem Pagar Caro

Quem tem um carro popular em Curitiba conhece o dilema: o veículo é o meio de transporte da família, do trabalho e, muitas vezes, a ferramenta de renda — mas o seguro tradicional costuma custar uma fração alta do valor do próprio carro. Resultado: muita gente roda sem proteção no Centro, no Portão, no Boqueirão e em toda a Região Metropolitana, assumindo sozinha o risco de uma colisão, de um roubo ou de um dano a terceiros.

Neste guia, a consultora autorizada Bárbara Durães explica por que o seguro do carro popular encarece nas seguradoras tradicionais e como o modelo da Loovi muda essa conta, sem abrir mão das coberturas essenciais.

---

## 1. Por que o seguro tradicional pesa tanto no carro popular

Nas seguradoras tradicionais, o preço não depende só do carro. Entram na conta a idade do condutor, o estado civil, o bairro onde o veículo dorme, a existência de garagem coberta e até o histórico de crédito. Para quem mora no Sítio Cercado, no Tatuquara ou na Cidade Industrial (CIC), por exemplo, o CEP pode encarecer a apólice mesmo que o carro seja um hatch popular de valor modesto.

Some a isso o modelo de apólice anual: o valor do ano inteiro é lançado no cartão de crédito de uma vez, bloqueando o limite que a família precisaria para outras emergências. É essa combinação — análise de perfil mais pagamento anual travando o cartão — que faz o seguro parecer inviável para o dono do carro popular.

---

## 2. Como a Loovi trata o carro popular

A Loovi inverte a lógica em três pontos publicados no site da consultora:

**Sem análise de perfil.** Idade, gênero, estado civil e CEP do bairro não alteram a mensalidade, e não há consulta ao SPC ou Serasa. Quem mora no Pinheirinho paga pelas mesmas regras de quem mora no Batel.

**Assinatura mensal recorrente.** Em vez de uma apólice anual bloqueando o limite, o pagamento é mensal e recorrente no cartão de crédito, sem bloquear o limite total, ou via Pix. Os planos começam a partir de R$ 98,56 por mês, variando conforme o modelo do veículo e as coberturas escolhidas.

**Aceitação ampla.** São aceitos veículos fabricados a partir de 1986, incluindo rebaixados, com kit GNV, com passagem por leilão e modificados. Ou seja: o popular mais antigo, que as tradicionais recusam ou encarecem, tem caminho de contratação com vistoria digital pelo aplicativo.

---

## 3. As coberturas que importam para quem depende do carro

Preço baixo sem cobertura não protege ninguém. Para o dono de carro popular, as coberturas publicadas da Loovi que fazem diferença no dia a dia são:

- **Colisão e perda total com 100% da Tabela FIPE**, com franquia reduzida de 5% da FIPE, conforme as condições gerais da apólice.
- **Roubo e furto com 100% da FIPE**, com comunicação 24 horas pelo 0800 607 2007 e rastreador inteligente fornecido e instalado sem custo.
- **Danos a terceiros de até R$ 100 mil**, para danos materiais e corporais causados a outras pessoas — um custo que, sem seguro, sai direto do bolso da família.
- **Assistência 24 horas em todo o Brasil** pelo 0800 948 4888: guincho, socorro mecânico, pane elétrica, pane seca, chaveiro, troca de pneus, recarga de bateria e hotel para os ocupantes.
- **Vidros, faróis, lanternas e retrovisores** e **carro reserva de 7 ou 15 dias**, conforme o plano contratado — itens decisivos para quem não pode ficar a pé.

---

## 4. Carro popular também é carro de trabalho

Muita gente usa o popular para rodar de Uber, 99 ou táxi em Curitiba e na Região Metropolitana. Na Loovi, o uso comercial declarado não reduz a indenização: motoristas de aplicativo e taxistas também têm 100% da Tabela FIPE. Para quem fatura com o carro, a opção de carro reserva de 7 ou 15 dias ajuda a não perder dias de trabalho enquanto o veículo está na oficina.

---

## 5. Regulamentação: quem garante o seguro

A Loovi (CW Technology Ltda, CNPJ 34.504.257/0001-00) atua como representante de seguros da LTI Seguros S.A. (CNPJ 47.006.254/0001-80), seguradora autorizada pela SUSEP na 2ª edição do Sandbox Regulatório (Processo nº 15414.649321/2021-55). As coberturas e indenizações têm, portanto, lastro e garantia regulatória oficial no Brasil.

---

## 6. Como cotar o seu carro popular

A cotação é feita direto com a consultora autorizada Bárbara Durães, pelo WhatsApp (41) 99232-8005, sem compromisso e em menos de 3 minutos: basta informar o modelo e o ano do veículo. Ela atende todos os 75 bairros de Curitiba e as 15 cidades da Região Metropolitana, acompanha a contratação e a vistoria digital e segue disponível no acionamento.

Não espere o imprevisto para descobrir quanto custa andar sem seguro. Fale com a Bárbara no WhatsApp (41) 99232-8005 e receba a cotação do seu carro popular.

---

## Perguntas frequentes

### Carro popular paga seguro mais barato?

Depende do modelo e das coberturas escolhidas. Na Loovi, os planos começam a partir de R$ 98,56 por mês e o valor varia conforme o veículo e as coberturas, como Danos a Terceiros de R$ 100 mil, Carro Reserva ou Vidros. A cotação com a consultora mostra o valor do seu carro antes de qualquer compromisso.

### Quem mora no Pinheirinho ou no Sítio Cercado paga mais caro na Loovi?

Não. A Loovi não faz análise de perfil do condutor: idade, gênero, estado civil e o CEP do bairro não alteram o valor da mensalidade, e não há consulta ao SPC ou Serasa.

### Carro popular antigo é aceito?

Sim. São aceitos veículos fabricados a partir de 1986, incluindo carros rebaixados, com kit GNV, com passagem por leilão e modificados, com vistoria digital pelo aplicativo.

### A indenização de carro popular é de 100% da FIPE?

Sim. Em caso de perda total, roubo ou furto, a indenização publicada é de 100% do valor da Tabela FIPE, inclusive para motoristas de Uber, 99 e táxi.

### Como faço a cotação do meu carro popular?

Fale com a consultora autorizada Bárbara Durães no WhatsApp (41) 99232-8005. A cotação é sem compromisso e leva menos de 3 minutos, informando o modelo e o ano do veículo.
`
  },
  {
    slug: 'franquia-seguro-auto-como-funciona-5-fipe',
    title: 'Franquia do Seguro Auto: O Que É e Como Funciona a de 5% da FIPE',
    summary: 'Entenda o que é a franquia do seguro auto, quando ela é cobrada, como calcular a franquia reduzida de 5% da Tabela FIPE da Loovi e em quais situações ela não se aplica.',
    category: 'Avaliação & Guia',
    date: '2026-12-13',
    author: 'Barbara Duraes',
    readTime: '7 min de leitura',
    keywords: ['franquia seguro auto como funciona', 'franquia 5% fipe loovi', 'o que e franquia seguro carro', 'franquia reduzida seguro auto curitiba'],
    image: '/blog/franquia-seguro-auto-5-fipe.svg',
    faq: [
      { q: 'O que é a franquia do seguro auto?', a: 'É a parte do custo do reparo que fica por conta do segurado em caso de colisão com dano parcial ao próprio veículo. A seguradora cobre o restante do conserto, conforme as condições gerais da apólice.' },
      { q: 'Como funciona a franquia de 5% da FIPE da Loovi?', a: 'A franquia publicada da Loovi é reduzida: 5% do valor do veículo na Tabela FIPE. Como exemplo ilustrativo, em um carro avaliado em R$ 40.000 na FIPE, 5% correspondem a R$ 2.000. O valor exato do seu caso é confirmado na cotação e nas condições gerais da apólice.' },
      { q: 'A franquia é cobrada em caso de roubo ou perda total?', a: 'A franquia se aplica ao reparo de danos parciais ao próprio veículo. Em perda total, roubo ou furto, a indenização publicada da Loovi é de 100% do valor da Tabela FIPE, conforme as condições gerais da apólice.' },
      { q: 'Preciso pagar franquia para acionar a assistência 24h?', a: 'A assistência 24 horas — guincho, pane elétrica, pane seca, chaveiro, troca de pneus e recarga de bateria — é acionada pela central 0800 948 4888 e não é o reparo de colisão ao qual a franquia se refere. Confira sempre as condições do plano contratado.' },
      { q: 'Como descubro a franquia do meu carro?', a: 'Fale com a consultora autorizada Bárbara Durães no WhatsApp (41) 99232-8005. Na cotação sem compromisso, ela apresenta o plano, as coberturas e a franquia correspondente ao seu veículo.' }
    ],
    content: `
# Franquia do Seguro Auto: O Que É e Como Funciona a de 5% da FIPE

Poucas palavras geram tanta dúvida na hora de contratar um seguro auto quanto "franquia". Muita gente só descobre o que ela significa depois da primeira batida — e é aí que vêm as surpresas. Neste guia, a consultora autorizada Bárbara Durães explica o que é a franquia, quando ela é cobrada e como funciona a franquia reduzida de 5% da Tabela FIPE publicada pela Loovi.

---

## 1. O que é a franquia do seguro auto

A franquia é a parte do custo do reparo que fica por conta do segurado quando o próprio veículo sofre um dano parcial em uma colisão. A seguradora cobre o restante do conserto, conforme as condições gerais da apólice.

Um exemplo ilustrativo ajuda: imagine um reparo de funilaria e pintura orçado em R$ 6.000 e uma franquia de R$ 2.000. Nesse cenário, o segurado arca com R$ 2.000 e a seguradora cobre os outros R$ 4.000 do reparo. Se o dano for pequeno e ficar abaixo do valor da franquia, em geral compensa pagar o conserto por conta própria, sem acionar o seguro.

É por isso que conhecer a franquia antes de contratar é tão importante quanto conhecer a mensalidade: ela define quanto sai do seu bolso no dia do imprevisto.

---

## 2. Como funciona a franquia de 5% da FIPE da Loovi

A franquia publicada da Loovi é **reduzida: 5% do valor do veículo na Tabela FIPE**, conforme as condições gerais da apólice. Como ela é um percentual do valor do carro, acompanha a categoria do veículo — carro popular, franquia proporcionalmente menor.

Exemplos ilustrativos de cálculo (apenas a conta dos 5%, sem considerar outras condições da apólice):

- Veículo avaliado em R$ 30.000 na FIPE: 5% correspondem a R$ 1.500.
- Veículo avaliado em R$ 40.000 na FIPE: 5% correspondem a R$ 2.000.
- Veículo avaliado em R$ 60.000 na FIPE: 5% correspondem a R$ 3.000.

O valor exato aplicável ao seu carro é apresentado na cotação e confirmado nas condições gerais da apólice antes da contratação.

---

## 3. Quando a franquia se aplica — e quando não

**Dano parcial ao próprio veículo (colisão):** é a situação clássica da franquia. Você paga a franquia e a seguradora cobre o restante do reparo.

**Perda total, roubo ou furto:** a indenização publicada da Loovi é de 100% do valor da Tabela FIPE, inclusive para motoristas de Uber, 99 e táxi. A comunicação de roubo ou furto é 24 horas pelo 0800 607 2007.

**Danos a terceiros:** a cobertura publicada é de até R$ 100 mil para danos materiais e corporais causados a outras pessoas. Ela protege o seu patrimônio quando o prejuízo é do outro veículo ou de terceiros.

**Assistência 24 horas:** guincho, socorro mecânico, pane elétrica, pane seca, chaveiro, troca de pneus, recarga de bateria e hotel para os ocupantes são acionados pela central 0800 948 4888, em todo o Brasil. Não é o reparo de colisão ao qual a franquia se refere.

**Vidros, faróis, lanternas e retrovisores:** a cobertura existe conforme o plano contratado, assim como a opção de carro reserva de 7 ou 15 dias. Confira na cotação quais itens entram no seu plano.

---

## 4. Franquia menor nem sempre é o melhor negócio

Ao comparar seguros, olhe o conjunto: mensalidade, franquia, indenização e coberturas. Um seguro com franquia aparentemente baixa, mas com indenização de apenas parte da FIPE ou com análise de perfil que encarece a mensalidade pelo seu bairro, pode sair mais caro no ano.

Na Loovi, o conjunto publicado é: planos a partir de R$ 98,56 por mês em assinatura mensal recorrente (sem bloquear o limite total do cartão) ou Pix, sem análise de perfil e sem consulta ao SPC ou Serasa, indenização de 100% da FIPE, terceiros de R$ 100 mil, rastreador inteligente fornecido e instalado sem custo e franquia reduzida de 5% da FIPE.

---

## 5. Quem garante a apólice

A Loovi (CW Technology Ltda, CNPJ 34.504.257/0001-00) é representante de seguros da LTI Seguros S.A. (CNPJ 47.006.254/0001-80), seguradora autorizada pela SUSEP na 2ª edição do Sandbox Regulatório (Processo nº 15414.649321/2021-55). Contratar com a consultora autorizada Bárbara Durães significa ter acompanhamento na cotação, na contratação, na vistoria digital e no acionamento, em todos os 75 bairros de Curitiba e nas 15 cidades da Região Metropolitana.

Quer saber a franquia e a mensalidade do seu carro? Fale com a Bárbara no WhatsApp (41) 99232-8005 e faça a cotação sem compromisso.

---

## Perguntas frequentes

### O que é a franquia do seguro auto?

É a parte do custo do reparo que fica por conta do segurado em caso de colisão com dano parcial ao próprio veículo. A seguradora cobre o restante do conserto, conforme as condições gerais da apólice.

### Como funciona a franquia de 5% da FIPE da Loovi?

A franquia publicada da Loovi é reduzida: 5% do valor do veículo na Tabela FIPE. Como exemplo ilustrativo, em um carro avaliado em R$ 40.000 na FIPE, 5% correspondem a R$ 2.000. O valor exato do seu caso é confirmado na cotação e nas condições gerais da apólice.

### A franquia é cobrada em caso de roubo ou perda total?

A franquia se aplica ao reparo de danos parciais ao próprio veículo. Em perda total, roubo ou furto, a indenização publicada da Loovi é de 100% do valor da Tabela FIPE, conforme as condições gerais da apólice.

### Preciso pagar franquia para acionar a assistência 24h?

A assistência 24 horas — guincho, pane elétrica, pane seca, chaveiro, troca de pneus e recarga de bateria — é acionada pela central 0800 948 4888 e não é o reparo de colisão ao qual a franquia se refere. Confira sempre as condições do plano contratado.

### Como descubro a franquia do meu carro?

Fale com a consultora autorizada Bárbara Durães no WhatsApp (41) 99232-8005. Na cotação sem compromisso, ela apresenta o plano, as coberturas e a franquia correspondente ao seu veículo.
`
  }
,{
    slug: 'assistencia-24h-guincho-seguro-auto-curitiba',
    title: 'Assistência 24h do Seguro Auto: Guincho, Pane Seca, Chaveiro e Hotel em Curitiba',
    summary: 'Guia da assistência 24 horas da Loovi: como acionar o guincho pelo 0800 948 4888, o que está incluído (pane elétrica, pane seca, chaveiro, troca de pneus, recarga de bateria e hotel) e como se preparar para uma emergência em Curitiba e em todo o Brasil.',
    category: 'Avaliação & Guia',
    date: '2026-12-20',
    author: 'Barbara Duraes',
    readTime: '7 min de leitura',
    keywords: ['assistencia 24h seguro auto curitiba', 'guincho 24h seguro auto', 'seguro auto com guincho curitiba', '0800 948 4888 loovi'],
    image: '/blog/assistencia-24h-guincho-seguro-auto.svg',
    faq: [
      { q: 'Como aciono a assistência 24h da Loovi?', a: 'Pela central nacional 0800 948 4888, que atende emergências e assistência 24 horas em todo o Brasil. Para comunicação de roubo ou furto, o canal 24 horas é o 0800 607 2007. Deixe os dois números salvos no celular antes de precisar.' },
      { q: 'O que a assistência 24h inclui?', a: 'Conforme o publicado no site: reboque (guincho), socorro mecânico, pane elétrica, pane seca (falta de combustível), chaveiro, troca de pneus, recarga de bateria, táxi ou transporte alternativo e hotel para os ocupantes, conforme as condições do plano contratado.' },
      { q: 'A assistência 24h atende fora de Curitiba?', a: 'Sim. A assistência publicada é nacional, em todo o Brasil, pelo 0800 948 4888 — vale em Curitiba, nos 75 bairros, nas 15 cidades da Região Metropolitana e em viagens para outros estados.' },
      { q: 'Preciso pagar franquia para usar o guincho?', a: 'A franquia se refere ao reparo de danos parciais ao próprio veículo em caso de colisão. O acionamento da assistência 24 horas segue as condições do plano contratado; na dúvida, confirme com a consultora Bárbara Durães no WhatsApp (41) 99232-8005.' },
      { q: 'Quem ainda não tem seguro pode cotar a Loovi com assistência 24h?', a: 'Sim. A cotação é feita com a consultora autorizada Bárbara Durães pelo WhatsApp (41) 99232-8005, sem compromisso. Os planos começam a partir de R$ 98,56 por mês, conforme o veículo e as coberturas escolhidas, sem análise de perfil e sem consulta ao SPC ou Serasa.' }
    ],
    content: `
# Assistência 24h do Seguro Auto: Guincho, Pane Seca, Chaveiro e Hotel em Curitiba

Pane não escolhe hora nem lugar: pode ser na Linha Verde no fim da tarde, no Contorno Sul de madrugada ou no meio de uma viagem pela BR-376. É nessas horas que a assistência 24 horas do seguro auto mostra o seu valor — e é sobre ela que este guia trata: o que está incluído na assistência publicada da Loovi, como acionar e como se preparar antes da emergência.

---

## 1. O número que resolve: 0800 948 4888

A central de emergência e assistência 24 horas da Loovi é nacional: **0800 948 4888**. É por ela que você aciona o guincho e os demais serviços de socorro, em Curitiba, na Região Metropolitana e em qualquer lugar do Brasil.

Para **roubo ou furto**, a comunicação 24 horas é pelo **0800 607 2007**.

Salve os dois números no celular agora, com os nomes "Loovi Assistência 24h" e "Loovi Roubo e Furto". Na hora do aperto, ninguém lembra de número decorado — e procurar no meio da rodovia, com o carro parado no acostamento, é o pior cenário.

---

## 2. O que a assistência 24h inclui

Conforme o publicado no site da consultora, a assistência 24 horas da Loovi inclui:

- **Reboque (guincho)** para o veículo que não pode rodar.
- **Socorro mecânico** no local, quando o problema pode ser resolvido na hora.
- **Pane elétrica** e **recarga de bateria**.
- **Pane seca** — acabou o combustível no caminho, a assistência socorre.
- **Chaveiro**, para chave perdida, quebrada ou trancada dentro do carro.
- **Troca de pneus** em caso de furo.
- **Táxi ou transporte alternativo** para você não ficar parado no local.
- **Hotel para os ocupantes** (publicado: até 5 pessoas), quando a emergência acontece longe de casa e o veículo não pode seguir viagem.

As condições de cada item seguem o plano contratado e as condições gerais da apólice — confira o seu plano na cotação ou com a consultora.

---

## 3. Passo a passo na hora da emergência

**1. Pare em local seguro.** Ligue o pisca-alerta, sinalize com o triângulo e, se possível, saia do veículo pelo lado oposto ao fluxo.

**2. Ligue para 0800 948 4888.** Informe onde você está (rua, bairro, rodovia e km, ponto de referência), o que aconteceu e a placa do veículo.

**3. Aguarde no local combinado.** A central direciona o prestador mais próximo — em Curitiba, o atendimento cobre os 75 bairros, do Centro ao Tatuquara, do Cabral ao Sítio Cercado.

**4. Fale com a consultora.** A Bárbara Durães acompanha os clientes dela também no acionamento: avise pelo WhatsApp (41) 99232-8005 para ela registrar e acompanhar o seu caso.

---

## 4. Assistência não é a mesma coisa que cobertura de colisão

Vale separar os conceitos, porque eles se complementam:

A **assistência 24h** resolve a emergência imediata: tirar você e o carro da situação de risco. Já as **coberturas** tratam do prejuízo: colisão e perda total com indenização de 100% da Tabela FIPE, roubo e furto com 100% da FIPE, danos a terceiros de até R$ 100 mil e vidros, faróis, lanternas e retrovisores, conforme o plano.

Ou seja: o guincho tira você da rodovia; a cobertura garante que o prejuízo do conserto ou da perda do veículo não saia do seu bolso, nas condições da apólice.

---

## 5. Quem garante o atendimento

A Loovi (CW Technology Ltda, CNPJ 34.504.257/0001-00) é representante de seguros da LTI Seguros S.A. (CNPJ 47.006.254/0001-80), seguradora autorizada pela SUSEP na 2ª edição do Sandbox Regulatório (Processo nº 15414.649321/2021-55). A consultora autorizada em Curitiba é Bárbara Hanna Alves Durães (CNPJ 40.404.570/0001-61), com atendimento no Cabral e 100% online para todo o Brasil.

Os planos começam a partir de R$ 98,56 por mês, em assinatura mensal recorrente no cartão (sem bloquear o limite total) ou Pix, sem análise de perfil e sem consulta ao SPC ou Serasa.

Quer rodar com o 0800 da assistência no seu nome? Faça a cotação sem compromisso com a Bárbara no WhatsApp (41) 99232-8005.

---

## Perguntas frequentes

### Como aciono a assistência 24h da Loovi?

Pela central nacional 0800 948 4888, que atende emergências e assistência 24 horas em todo o Brasil. Para comunicação de roubo ou furto, o canal 24 horas é o 0800 607 2007. Deixe os dois números salvos no celular antes de precisar.

### O que a assistência 24h inclui?

Conforme o publicado no site: reboque (guincho), socorro mecânico, pane elétrica, pane seca (falta de combustível), chaveiro, troca de pneus, recarga de bateria, táxi ou transporte alternativo e hotel para os ocupantes, conforme as condições do plano contratado.

### A assistência 24h atende fora de Curitiba?

Sim. A assistência publicada é nacional, em todo o Brasil, pelo 0800 948 4888 — vale em Curitiba, nos 75 bairros, nas 15 cidades da Região Metropolitana e em viagens para outros estados.

### Preciso pagar franquia para usar o guincho?

A franquia se refere ao reparo de danos parciais ao próprio veículo em caso de colisão. O acionamento da assistência 24 horas segue as condições do plano contratado; na dúvida, confirme com a consultora Bárbara Durães no WhatsApp (41) 99232-8005.

### Quem ainda não tem seguro pode cotar a Loovi com assistência 24h?

Sim. A cotação é feita com a consultora autorizada Bárbara Durães pelo WhatsApp (41) 99232-8005, sem compromisso. Os planos começam a partir de R$ 98,56 por mês, conforme o veículo e as coberturas escolhidas, sem análise de perfil e sem consulta ao SPC ou Serasa.
`
  },
  {
    slug: 'seguro-auto-carro-com-gnv-curitiba',
    title: 'Seguro Auto para Carro com GNV em Curitiba: Aceitação, Vistoria e Coberturas',
    summary: 'Carro com kit GNV costuma ser recusado ou encarecido no seguro tradicional. Entenda como a Loovi aceita veículos com GNV, rebaixados, de leilão e modificados, como é a vistoria digital e quais coberturas valem para esses carros em Curitiba.',
    category: 'Especialidades',
    date: '2026-12-20',
    author: 'Barbara Duraes',
    readTime: '7 min de leitura',
    keywords: ['seguro auto carro com gnv curitiba', 'seguro para carro a gas veicular', 'seguro carro modificado curitiba', 'seguro auto veiculo de leilao gnv'],
    image: '/blog/seguro-auto-carro-gnv-curitiba.svg',
    faq: [
      { q: 'Carro com kit GNV é aceito no seguro Loovi?', a: 'Sim. Entre os veículos aceitos publicados no site estão os com kit GNV, além de rebaixados, com passagem por leilão, modificados e fabricados a partir de 1986, com vistoria digital pelo aplicativo e conforme as condições gerais da apólice.' },
      { q: 'O GNV encarece a mensalidade?', a: 'A Loovi não faz análise de perfil do condutor (idade, gênero, estado civil e CEP não alteram o valor) e não consulta SPC ou Serasa. Os planos começam a partir de R$ 98,56 por mês e o valor do seu carro é apresentado na cotação com a consultora, conforme o veículo e as coberturas escolhidas.' },
      { q: 'Como é a vistoria do carro com GNV?', a: 'A vistoria é digital, feita pelo aplicativo com fotos do veículo, sem precisar ir a um pátio. A consultora Bárbara Durães acompanha o passo a passo pelo WhatsApp (41) 99232-8005.' },
      { q: 'A indenização de carro com GNV é de 100% da FIPE?', a: 'A indenização publicada para colisão com perda total, roubo ou furto é de 100% do valor da Tabela FIPE, inclusive para motoristas de Uber, 99 e táxi, conforme as condições gerais da apólice.' },
      { q: 'Como cotar o seguro do meu carro com GNV?', a: 'Fale com a consultora autorizada Bárbara Durães no WhatsApp (41) 99232-8005, informando modelo, ano e que o veículo tem kit GNV. A cotação é sem compromisso.' }
    ],
    content: `
# Seguro Auto para Carro com GNV em Curitiba: Aceitação, Vistoria e Coberturas

Quem instalou kit GNV para economizar no combustível conhece a outra ponta do problema: na hora de fazer seguro, muita seguradora tradicional recusa o veículo, exclui o kit da cobertura ou cobra tão caro que a economia do gás vai embora. Neste guia, a consultora autorizada Bárbara Durães explica como funciona a aceitação de carros com GNV na Loovi e o que conferir antes de contratar.

---

## 1. Por que o seguro tradicional complica para o carro com GNV

O kit GNV é uma alteração das características originais do veículo — e o mercado tradicional trata qualquer modificação como risco extra. Na prática, o dono de carro a gás enfrenta três barreiras: recusa direta da proposta, exigência de vistoria presencial em pátio credenciado ou mensalidade majorada pelo perfil do condutor e pelo CEP onde o carro dorme, como no Boqueirão, no Cajuru ou na Cidade Industrial (CIC).

Para quem roda muito — motorista de aplicativo, taxista, representante comercial ou quem cruza a Região Metropolitana todo dia — ficar sem seguro não é opção: o carro é a ferramenta de trabalho.

---

## 2. Como a Loovi trata o carro com GNV

A aceitação publicada da Loovi é ampla. São aceitos:

- Veículos **com kit GNV**.
- Veículos **rebaixados** e **modificados**.
- Veículos **com passagem por leilão**.
- Veículos fabricados **a partir de 1986**, antigos incluídos.

E sem as barreiras do perfil: **sem análise de perfil** do condutor (idade, gênero, estado civil e CEP do bairro não alteram a mensalidade) e **sem consulta ao SPC ou Serasa**. O pagamento é por assinatura mensal recorrente no cartão, sem bloquear o limite total, ou via Pix, com planos a partir de R$ 98,56 por mês, conforme o veículo e as coberturas escolhidas.

---

## 3. Vistoria digital, sem pátio

A vistoria do carro com GNV é **digital, pelo aplicativo**: você fotografa o veículo conforme as orientações e envia, sem deslocamento a pátio de vistoria. A consultora acompanha o processo e tira as dúvidas pelo WhatsApp — importante para quem usa o carro o dia todo e não pode perdê-lo por horas numa fila de vistoria presencial.

Mantenha a documentação do kit GNV em dia (a regularização do kit é exigência legal de trânsito, independentemente do seguro) e informe a existência do kit já na cotação: transparência na contratação é o que garante uma indenização sem discussão depois.

---

## 4. As coberturas para quem roda a gás

As coberturas publicadas da Loovi valem também para o carro com GNV, conforme o plano contratado:

- **Colisão e perda total com 100% da Tabela FIPE**, com franquia reduzida de 5% da FIPE para veículos de passeio (mínimo de R$ 2.500), conforme as condições gerais.
- **Roubo e furto com 100% da FIPE**, comunicação 24 horas pelo 0800 607 2007 e rastreador inteligente fornecido e instalado sem custo.
- **Danos a terceiros de até R$ 100 mil**, para danos materiais e corporais.
- **Assistência 24 horas em todo o Brasil** pelo 0800 948 4888: guincho, pane elétrica, pane seca, chaveiro, troca de pneus e recarga de bateria.
- **Vidros, faróis, lanternas e retrovisores** e **carro reserva de 7 ou 15 dias**, conforme o plano — essencial para quem fatura com o carro, inclusive motoristas de Uber, 99 e táxi, que também têm 100% da FIPE.

---

## 5. Regulamentação

A Loovi (CW Technology Ltda, CNPJ 34.504.257/0001-00) é representante de seguros da LTI Seguros S.A. (CNPJ 47.006.254/0001-80), seguradora autorizada pela SUSEP na 2ª edição do Sandbox Regulatório (Processo nº 15414.649321/2021-55). Em Curitiba e na Região Metropolitana, o atendimento é da consultora autorizada Bárbara Hanna Alves Durães (CNPJ 40.404.570/0001-61), no Cabral, para todos os 75 bairros e as 15 cidades da RMC.

Tem carro com GNV e quer saber o valor do seu seguro? Faça a cotação sem compromisso com a Bárbara no WhatsApp (41) 99232-8005, informando modelo, ano e o kit GNV.

---

## Perguntas frequentes

### Carro com kit GNV é aceito no seguro Loovi?

Sim. Entre os veículos aceitos publicados no site estão os com kit GNV, além de rebaixados, com passagem por leilão, modificados e fabricados a partir de 1986, com vistoria digital pelo aplicativo e conforme as condições gerais da apólice.

### O GNV encarece a mensalidade?

A Loovi não faz análise de perfil do condutor (idade, gênero, estado civil e CEP não alteram o valor) e não consulta SPC ou Serasa. Os planos começam a partir de R$ 98,56 por mês e o valor do seu carro é apresentado na cotação com a consultora, conforme o veículo e as coberturas escolhidas.

### Como é a vistoria do carro com GNV?

A vistoria é digital, feita pelo aplicativo com fotos do veículo, sem precisar ir a um pátio. A consultora Bárbara Durães acompanha o passo a passo pelo WhatsApp (41) 99232-8005.

### A indenização de carro com GNV é de 100% da FIPE?

A indenização publicada para colisão com perda total, roubo ou furto é de 100% do valor da Tabela FIPE, inclusive para motoristas de Uber, 99 e táxi, conforme as condições gerais da apólice.

### Como cotar o seguro do meu carro com GNV?

Fale com a consultora autorizada Bárbara Durães no WhatsApp (41) 99232-8005, informando modelo, ano e que o veículo tem kit GNV. A cotação é sem compromisso.
`
  }
,{
    slug: 'seguro-auto-carro-hibrido-eletrico-curitiba',
    title: 'Seguro Auto para Carros Híbridos e Elétricos em Curitiba: O Que Conferir Antes de Contratar',
    summary: 'Híbridos e elétricos têm valor de mercado alto e peças caras. Veja o que conferir no seguro desses carros em Curitiba: indenização de 100% da FIPE, franquia de veículos diferenciados e importados, assistência 24h e vistoria digital.',
    category: 'Especialidades',
    date: '2026-12-27',
    author: 'Barbara Duraes',
    readTime: '7 min de leitura',
    keywords: ['seguro auto carro hibrido curitiba', 'seguro carro eletrico curitiba', 'seguro auto veiculo eletrico', 'seguro hibrido 100 fipe'],
    image: '/blog/seguro-auto-carro-hibrido-eletrico.svg',
    faq: [
      { q: 'Carro híbrido ou elétrico pode fazer o seguro Loovi?', a: 'A aceitação publicada da Loovi é ampla — veículos a partir de 1986, modificados e de leilão estão entre os aceitos — e a confirmação do seu modelo específico é feita na cotação com a consultora Bárbara Durães, pelo WhatsApp (41) 99232-8005, conforme as condições gerais da apólice.' },
      { q: 'A indenização de híbrido e elétrico é de 100% da FIPE?', a: 'A indenização publicada para colisão com perda total, roubo ou furto é de 100% do valor da Tabela FIPE, conforme as condições gerais da apólice — o ponto mais importante para carros de valor alto, como híbridos e elétricos.' },
      { q: 'Qual é a franquia de um carro híbrido ou elétrico?', a: 'Conforme o publicado em /coberturas: veículos diferenciados têm franquia reduzida de 8% da Tabela FIPE (mínimo de R$ 3.500) e importados, 10% da FIPE (mínimo de R$ 5.000). A classificação do seu modelo é confirmada na cotação.' },
      { q: 'A assistência 24h atende carro elétrico sem bateria?', a: 'A assistência 24 horas publicada inclui reboque (guincho), socorro mecânico, pane elétrica, recarga de bateria, pane seca, chaveiro e troca de pneus, pelo 0800 948 4888 em todo o Brasil, conforme o plano contratado. Para o elétrico descarregado, o guincho leva o veículo ao ponto de recarga ou local seguro indicado pela central.' },
      { q: 'Como cotar o seguro do meu híbrido ou elétrico?', a: 'Fale com a consultora autorizada Bárbara Durães no WhatsApp (41) 99232-8005, informando modelo, ano e versão do veículo. Os planos começam a partir de R$ 98,56 por mês, conforme o veículo e as coberturas escolhidas, sem análise de perfil e sem consulta ao SPC ou Serasa.' }
    ],
    content: `
# Seguro Auto para Carros Híbridos e Elétricos em Curitiba: O Que Conferir Antes de Contratar

Curitiba está cheia de híbridos e elétricos novos: no Cabral, no Batel, no Água Verde e nas garagens com wallbox que se multiplicam pela cidade. São carros de valor alto, com peças e reparos caros — e é justamente por isso que o seguro deles pede uma leitura mais cuidadosa. Neste guia, a consultora autorizada Bárbara Durães mostra o que conferir antes de contratar.

---

## 1. Por que o seguro de híbrido e elétrico merece atenção redobrada

Três características mudam o jogo nesses carros:

- **Valor de mercado alto.** Um sinistro de perda total sem indenização integral vira um prejuízo difícil de repor. O primeiro item a conferir é se a indenização é de **100% da Tabela FIPE**.
- **Reparo mais caro.** Faróis, sensores, para-choques com radar e componentes eletrônicos custam mais do que nos carros a combustão equivalentes. A franquia e a cobertura de vidros, faróis, lanternas e retrovisores pesam mais na decisão.
- **Rede de reparo menor.** Em caso de colisão, o tempo de conserto pode ser maior — o **carro reserva** deixa de ser detalhe e vira item importante do plano.

---

## 2. O que a Loovi publica para esses veículos

As coberturas publicadas no site valem conforme o plano contratado e as condições gerais da apólice:

- **Colisão e perda total com 100% da Tabela FIPE.**
- **Roubo e furto com 100% da FIPE**, com comunicação 24 horas pelo 0800 607 2007 e rastreador inteligente fornecido e instalado sem custo.
- **Danos a terceiros de até R$ 100 mil**, materiais e corporais.
- **Vidros, faróis, lanternas e retrovisores** — itens caros em híbridos e elétricos.
- **Carro reserva de 7 ou 15 dias**, conforme o plano.
- **Assistência 24 horas em todo o Brasil** pelo 0800 948 4888: guincho, socorro mecânico, pane elétrica, recarga de bateria, chaveiro e troca de pneus.

E sem as barreiras do seguro tradicional: **sem análise de perfil** do condutor (idade, gênero, estado civil e CEP não alteram a mensalidade) e **sem consulta ao SPC ou Serasa**. A confirmação de aceitação do modelo específico é feita na cotação, com a consultora.

---

## 3. Franquia: diferenciados e importados

A franquia publicada em /coberturas é reduzida e varia por tipo de veículo: 5% da Tabela FIPE para passeio (mínimo de R$ 2.500), **8% para veículos diferenciados (mínimo de R$ 3.500)** e **10% para importados (mínimo de R$ 5.000)**. Muitos híbridos e elétricos se enquadram como diferenciados ou importados — pergunte a classificação exata do seu modelo na cotação, antes de assinar, para não ter surpresa no sinistro.

---

## 4. Vistoria digital, sem tirar o carro da garagem

A vistoria é **digital, pelo aplicativo**, com fotos do veículo — sem pátio e sem perder o carro por horas. Para quem carrega o carro em casa e usa o veículo todos os dias, é um processo que se resolve do celular, com o acompanhamento da consultora pelo WhatsApp.

---

## 5. Regulamentação

A Loovi (CW Technology Ltda, CNPJ 34.504.257/0001-00) é representante de seguros da LTI Seguros S.A. (CNPJ 47.006.254/0001-80), seguradora autorizada pela SUSEP na 2ª edição do Sandbox Regulatório (Processo nº 15414.649321/2021-55). Em Curitiba e na Região Metropolitana, o atendimento é da consultora autorizada Bárbara Hanna Alves Durães (CNPJ 40.404.570/0001-61), no Cabral, para os 75 bairros e as 15 cidades da RMC.

Tem um híbrido ou elétrico e quer saber o valor e as condições do seu seguro? Faça a cotação sem compromisso com a Bárbara no WhatsApp (41) 99232-8005, informando modelo, ano e versão.

---

## Perguntas frequentes

### Carro híbrido ou elétrico pode fazer o seguro Loovi?

A aceitação publicada da Loovi é ampla — veículos a partir de 1986, modificados e de leilão estão entre os aceitos — e a confirmação do seu modelo específico é feita na cotação com a consultora Bárbara Durães, pelo WhatsApp (41) 99232-8005, conforme as condições gerais da apólice.

### A indenização de híbrido e elétrico é de 100% da FIPE?

A indenização publicada para colisão com perda total, roubo ou furto é de 100% do valor da Tabela FIPE, conforme as condições gerais da apólice — o ponto mais importante para carros de valor alto, como híbridos e elétricos.

### Qual é a franquia de um carro híbrido ou elétrico?

Conforme o publicado em /coberturas: veículos diferenciados têm franquia reduzida de 8% da Tabela FIPE (mínimo de R$ 3.500) e importados, 10% da FIPE (mínimo de R$ 5.000). A classificação do seu modelo é confirmada na cotação.

### A assistência 24h atende carro elétrico sem bateria?

A assistência 24 horas publicada inclui reboque (guincho), socorro mecânico, pane elétrica, recarga de bateria, pane seca, chaveiro e troca de pneus, pelo 0800 948 4888 em todo o Brasil, conforme o plano contratado. Para o elétrico descarregado, o guincho leva o veículo ao ponto de recarga ou local seguro indicado pela central.

### Como cotar o seguro do meu híbrido ou elétrico?

Fale com a consultora autorizada Bárbara Durães no WhatsApp (41) 99232-8005, informando modelo, ano e versão do veículo. Os planos começam a partir de R$ 98,56 por mês, conforme o veículo e as coberturas escolhidas, sem análise de perfil e sem consulta ao SPC ou Serasa.
`
  },
  {
    slug: 'seguro-auto-nome-negativado-sem-consulta-spc-serasa',
    title: 'Seguro Auto para Quem Está com Nome Negativado: Sem Consulta ao SPC e Serasa',
    summary: 'Nome sujo não precisa significar carro desprotegido. Entenda como funciona o seguro auto sem consulta ao SPC e Serasa da Loovi, o pagamento por assinatura mensal e como cotar em Curitiba mesmo com restrição no CPF.',
    category: 'Economia & Dicas',
    date: '2026-12-27',
    author: 'Barbara Duraes',
    readTime: '7 min de leitura',
    keywords: ['seguro auto nome negativado', 'seguro auto sem consulta spc serasa', 'seguro para negativado curitiba', 'seguro auto nome sujo'],
    image: '/blog/seguro-auto-nome-negativado.svg',
    faq: [
      { q: 'Quem está com o nome negativado pode fazer o seguro Loovi?', a: 'Sim. Conforme o publicado no site, a Loovi não faz consulta ao SPC ou Serasa na contratação, e também não faz análise de perfil do condutor. A cotação é feita com a consultora Bárbara Durães pelo WhatsApp (41) 99232-8005.' },
      { q: 'A restrição no CPF aumenta a mensalidade?', a: 'Não há análise de perfil: idade, gênero, estado civil, CEP e restrição de crédito não entram no cálculo publicado. Os planos começam a partir de R$ 98,56 por mês, conforme o veículo e as coberturas escolhidas.' },
      { q: 'Como é o pagamento do seguro?', a: 'Por assinatura mensal recorrente no cartão de crédito, sem bloquear o limite total do cartão, ou via Pix, conforme o publicado no site — sem fidelidade, com cancelamento quando quiser, nas condições do plano.' },
      { q: 'As coberturas são as mesmas de quem não tem restrição?', a: 'Sim, as coberturas publicadas são as do plano contratado: colisão e perda total com 100% da Tabela FIPE, roubo e furto com 100% da FIPE, terceiros até R$ 100 mil, assistência 24h em todo o Brasil e vidros, faróis, lanternas e retrovisores, conforme as condições gerais da apólice.' },
      { q: 'Preciso de fiador ou comprovar renda para contratar?', a: 'A contratação publicada é digital, com vistoria pelo aplicativo e sem consulta ao SPC ou Serasa. Para confirmar os documentos do seu caso, fale com a consultora Bárbara Durães no WhatsApp (41) 99232-8005 — a cotação é sem compromisso.' }
    ],
    content: `
# Seguro Auto para Quem Está com Nome Negativado: Sem Consulta ao SPC e Serasa

Passar por um aperto financeiro já é difícil. Ficar com o carro — muitas vezes a ferramenta de trabalho — sem nenhuma proteção, por causa de uma restrição no CPF, torna tudo pior: um roubo, um furto ou uma batida sem seguro pode significar perder o veículo e a renda junto. Neste guia, a consultora autorizada Bárbara Durães explica como funciona o seguro auto sem consulta ao SPC e Serasa.

---

## 1. Por que o seguro tradicional barra quem está negativado

No modelo tradicional, a contratação passa por análise de crédito e de perfil: a seguradora consulta SPC e Serasa, avalia idade, gênero, estado civil e o CEP onde o carro dorme. Quem está com o nome restrito costuma receber recusa direta ou uma mensalidade tão alta que o seguro fica inviável — justamente quando a pessoa menos pode correr o risco de ficar sem carro.

---

## 2. Como a Loovi trata quem tem restrição no CPF

O modelo publicado da Loovi é o oposto: **sem consulta ao SPC ou Serasa** e **sem análise de perfil** do condutor. Idade, gênero, estado civil e CEP do bairro — no Pinheirinho, no Boqueirão, no Sítio Cercado ou em qualquer um dos 75 bairros de Curitiba — não alteram a mensalidade.

O pagamento também foi pensado para caber no orçamento apertado: **assinatura mensal recorrente no cartão de crédito, sem bloquear o limite total**, ou **via Pix**, com planos a partir de R$ 98,56 por mês, conforme o veículo e as coberturas escolhidas.

---

## 3. As coberturas são completas, não um plano reduzido

Não se trata de um seguro de segunda linha. As coberturas publicadas são as mesmas dos demais clientes, conforme o plano contratado:

- **Colisão e perda total com 100% da Tabela FIPE**, com franquia reduzida de 5% da FIPE para veículos de passeio (mínimo de R$ 2.500).
- **Roubo e furto com 100% da FIPE**, comunicação 24 horas pelo 0800 607 2007 e rastreador inteligente fornecido e instalado sem custo.
- **Danos a terceiros de até R$ 100 mil.**
- **Assistência 24 horas em todo o Brasil** pelo 0800 948 4888: guincho, pane elétrica, pane seca, chaveiro, troca de pneus e recarga de bateria.
- **Vidros, faróis, lanternas e retrovisores** e **carro reserva de 7 ou 15 dias**, conforme o plano — essencial para quem trabalha com o carro, inclusive motoristas de Uber, 99 e táxi.

A aceitação também é ampla: veículos a partir de 1986, rebaixados, com GNV, de leilão e modificados, com vistoria digital pelo aplicativo.

---

## 4. Como contratar, passo a passo

**1. Chame a consultora no WhatsApp (41) 99232-8005** e informe modelo e ano do veículo. Não é preciso mencionar a restrição: ela não é consultada.

**2. Receba a cotação** com o valor do seu carro e as coberturas do plano, sem compromisso.

**3. Faça a vistoria digital** pelo aplicativo, com fotos do veículo, sem sair de casa.

**4. Ative a assinatura mensal** no cartão (sem bloquear o limite) ou no Pix e rode protegido.

---

## 5. Regulamentação

A Loovi (CW Technology Ltda, CNPJ 34.504.257/0001-00) é representante de seguros da LTI Seguros S.A. (CNPJ 47.006.254/0001-80), seguradora autorizada pela SUSEP na 2ª edição do Sandbox Regulatório (Processo nº 15414.649321/2021-55). Em Curitiba e na Região Metropolitana, o atendimento é da consultora autorizada Bárbara Hanna Alves Durães (CNPJ 40.404.570/0001-61), no Cabral.

Está com o nome restrito e o carro desprotegido? Faça a cotação sem compromisso com a Bárbara no WhatsApp (41) 99232-8005.

---

## Perguntas frequentes

### Quem está com o nome negativado pode fazer o seguro Loovi?

Sim. Conforme o publicado no site, a Loovi não faz consulta ao SPC ou Serasa na contratação, e também não faz análise de perfil do condutor. A cotação é feita com a consultora Bárbara Durães pelo WhatsApp (41) 99232-8005.

### A restrição no CPF aumenta a mensalidade?

Não há análise de perfil: idade, gênero, estado civil, CEP e restrição de crédito não entram no cálculo publicado. Os planos começam a partir de R$ 98,56 por mês, conforme o veículo e as coberturas escolhidas.

### Como é o pagamento do seguro?

Por assinatura mensal recorrente no cartão de crédito, sem bloquear o limite total do cartão, ou via Pix, conforme o publicado no site — sem fidelidade, com cancelamento quando quiser, nas condições do plano.

### As coberturas são as mesmas de quem não tem restrição?

Sim, as coberturas publicadas são as do plano contratado: colisão e perda total com 100% da Tabela FIPE, roubo e furto com 100% da FIPE, terceiros até R$ 100 mil, assistência 24h em todo o Brasil e vidros, faróis, lanternas e retrovisores, conforme as condições gerais da apólice.

### Preciso de fiador ou comprovar renda para contratar?

A contratação publicada é digital, com vistoria pelo aplicativo e sem consulta ao SPC ou Serasa. Para confirmar os documentos do seu caso, fale com a consultora Bárbara Durães no WhatsApp (41) 99232-8005 — a cotação é sem compromisso.
`
  }
];
