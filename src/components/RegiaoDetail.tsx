import React from 'react';
import { Helmet } from 'react-helmet-async';
import { RegiaoInfo } from '../data/regioesData';
import { CONSULTANT_INFO } from '../constants';
import { getInsuranceAgencySchema, getBreadcrumbSchema, getFaqSchema, getServiceSchema } from '../data/seoSchemas';
import { MapPin, Phone, MessageCircle, Clock, ShieldCheck, ArrowRight, HelpCircle } from 'lucide-react';
import { QuizCotacao } from './QuizCotacao';
import { HomeImagesShowcase } from './HomeImagesShowcase';

interface Props {
  regiao: RegiaoInfo;
  onNavigate: (path: string) => void;
}

export const RegiaoDetail: React.FC<Props> = ({ regiao, onNavigate }) => {
  const pageTitle = `Seguro Auto Loovi na ${regiao.name} (${regiao.parentBairro}) | Bárbara Durães`;
  const pageDescription = `Seguro veicular na ${regiao.name}, região do ${regiao.parentBairro} em Curitiba. 100% digital, sem análise de perfil, com Guincho 24h e 100% da FIPE. Cotar via WhatsApp.`;
  const canonicalUrl = `https://www.consultoraloovi.com.br/regiao/${regiao.slug}`;

  const breadcrumbItems = [
    { name: 'Início', url: 'https://www.consultoraloovi.com.br/' },
    { name: 'Bairros de Curitiba', url: 'https://www.consultoraloovi.com.br/bairros-curitiba' },
    { name: regiao.name, url: canonicalUrl }
  ];


  const regiaoFaqs = [
    {
      q: `Como acionar a assistência 24h na ${regiao.name}?`,
      a: `Ligue para o 0800 948 4888 ou acione pelo aplicativo da Loovi para socorro imediato. O tempo médio de chegada do guincho na ${regiao.name} é de cerca de ${regiao.avgArrivalMinutes} minutos.`
    },
    {
      q: `A Loovi aceita motoristas de app Uber e 99 na ${regiao.name}?`,
      a: 'Sim. Motoristas de Uber, 99 e táxi são aceitos com indenização de 100% da Tabela FIPE, mesmo com uso comercial declarado, e opção de carro reserva de 7 ou 15 dias conforme o plano contratado.'
    },
    {
      q: `Quem mora na ${regiao.name} paga mais caro pelo seguro Loovi?`,
      a: `Não. A Loovi não faz análise de perfil do condutor: idade, gênero, estado civil e o CEP do bairro não alteram o valor da mensalidade, e não há consulta ao SPC ou Serasa. Os planos começam a partir de R$ 98,56 por mês, variando conforme o modelo do veículo e as coberturas escolhidas.`
    },
    {
      q: 'O que o seguro Loovi cobre?',
      a: 'Colisão e perda total com 100% da Tabela FIPE e franquia reduzida de 5% da FIPE, roubo e furto com 100% da FIPE, danos a terceiros de até R$ 100 mil, assistência 24 horas em todo o Brasil e, conforme o plano, vidros, faróis, lanternas, retrovisores e carro reserva.'
    },
    {
      q: `Como faço a cotação morando na ${regiao.name}?`,
      a: 'Fale com a consultora autorizada Bárbara Durães no WhatsApp (41) 99232-8005. A cotação é sem compromisso e leva menos de 3 minutos, informando o modelo e o ano do veículo.'
    }
  ];

  const whatsappMessage = encodeURIComponent(`Olá Bárbara! Moro na região da ${regiao.name} (${regiao.parentBairro}) e gostaria de cotar o Seguro Loovi para o meu carro.`);
  const whatsappLink = `https://wa.me/${CONSULTANT_INFO.whatsappRaw}?text=${whatsappMessage}`;

  return (
    <div className="bg-white text-slate-900 min-h-screen pt-24 pb-16">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={`seguro auto ${regiao.name}, seguro de carro ${regiao.name} ${regiao.parentBairro}, loovi seguro ${regiao.name}, guincho 24h ${regiao.name}`} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />

        <script type="application/ld+json">{JSON.stringify(getInsuranceAgencySchema(canonicalUrl, pageTitle, pageDescription))}</script>
        <script type="application/ld+json">{JSON.stringify(getBreadcrumbSchema(breadcrumbItems))}</script>
        <script type="application/ld+json">{JSON.stringify(getServiceSchema(`Seguro Auto Loovi na ${regiao.name}`, pageDescription, `${regiao.name}, Curitiba - PR`))}</script>
        <script type="application/ld+json">{JSON.stringify(getFaqSchema(regiaoFaqs))}</script>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs sm:text-sm text-slate-600 flex items-center gap-2 flex-wrap">
        <button onClick={() => onNavigate('/')} className="hover:text-[#6D2DBF] font-medium transition-colors">Início</button>
        <span>/</span>
        <button onClick={() => onNavigate('/bairros-curitiba')} className="hover:text-[#6D2DBF] font-medium transition-colors">Bairros de Curitiba</button>
        <span>/</span>
        <span className="text-[#6D2DBF] font-bold">{regiao.name}</span>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="bg-gradient-to-br from-purple-900 via-[#481773] to-[#6D2DBF] border border-purple-200 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-xl text-white">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2ED9A0] text-slate-950 text-xs font-bold uppercase tracking-wider mb-6 shadow-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>Região Popular do {regiao.parentBairro} • Curitiba</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-sora text-white tracking-tight leading-tight mb-4">
            Seguro Auto Loovi na <span className="text-[#2ED9A0]">{regiao.name}</span>
          </h1>

          <p className="text-slate-100 text-base sm:text-xl leading-relaxed max-w-3xl mb-8 font-medium">
            {regiao.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 mb-8">
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-3">
              <Clock className="w-8 h-8 text-[#2ED9A0] shrink-0" />
              <div>
                <span className="text-xs text-slate-200 block font-medium">Atendimento Guincho</span>
                <span className="text-sm font-bold text-white">~{regiao.avgArrivalMinutes} min na {regiao.name}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-[#2ED9A0] shrink-0" />
              <div>
                <span className="text-xs text-slate-200 block font-medium">Indenização FIPE</span>
                <span className="text-sm font-bold text-white">100% Tabela FIPE</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-3">
              <Phone className="w-8 h-8 text-[#2ED9A0] shrink-0" />
              <div>
                <span className="text-xs text-slate-200 block font-medium">Atendimento Direct</span>
                <span className="text-sm font-bold text-white">Executiva Bárbara Durães</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl bg-[#2ED9A0] hover:bg-[#25B886] text-slate-950 font-extrabold text-base transition-all transform hover:-translate-y-0.5 shadow-md flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Simular Seguro na {regiao.name} via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-bold font-sora text-slate-900 mb-4">
              Proteção para Motoristas e Famílias na {regiao.name}
            </h2>
            <p className="text-slate-700 leading-relaxed mb-6 font-medium">
              A comunidade da {regiao.name}, localizada no {regiao.parentBairro}, conta com socorro mecânico rápido, cobertura de vidros completa, carro reserva e rastreador gratuito da Loovi. Faça sua cotação sem consulta ao SPC/Serasa e sem burocracia.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 text-base mb-1">Proteção Total de Roubo e Furto</h3>
                <p className="text-xs text-slate-600">Ressarcimento de até 100% da Tabela FIPE com rastreamento ativo.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 text-base mb-1">Danos a Terceiros até R$ 100 mil</h3>
                <p className="text-xs text-slate-600">Sua garantia contra batidas em outros veículos nas ruas da {regiao.name}.</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-bold font-sora text-slate-900 mb-4 flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-[#00875A]" />
              Perguntas frequentes sobre o seguro Loovi na {regiao.name}
            </h2>
            <div className="space-y-4">
              {regiaoFaqs.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-1">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#6D2DBF] to-[#481773] p-6 rounded-3xl border border-purple-200 text-white shadow-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2ED9A0] block mb-2">Atendimento Direto</span>
            <h3 className="text-xl font-extrabold font-sora mb-2">{CONSULTANT_INFO.name}</h3>
            <p className="text-xs text-slate-200 mb-6">{CONSULTANT_INFO.role}</p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-[#2ED9A0] text-slate-950 font-extrabold text-sm text-center flex items-center justify-center gap-2 hover:bg-[#25B886] transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Showcase de Imagens da Home */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HomeImagesShowcase
          title={`Galeria de Imagens e Coberturas na ${regiao.name}`}
          subtitle={`Acompanhe em fotos o socorro 24h, coberturas e tecnologia Loovi para quem mora na ${regiao.name}.`}
        />
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuizCotacao />
        </div>
      </section>
    </div>
  );
};
