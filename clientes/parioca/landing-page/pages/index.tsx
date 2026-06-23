import Head from 'next/head';
import { useState } from 'react';

const WHATSAPP_LINK = 'https://wa.me/5521980221052?text=Oi%20Parioca%2C%20quero%20fazer%20um%20pedido%21';
const MAPS_LINK = 'https://maps.google.com/?q=Parioca+Padaria+e+Mercearia+Arraial+do+Cabo';

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function HeartIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  );
}

function MapPinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
  );
}

function SnowflakeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m-6.364-4.5l12.728-12.728M5.636 5.636l12.728 12.728M3 12h18m-4.5 6.364L5.636 5.636m12.728 0L5.636 18.364"/>
    </svg>
  );
}

function BreadIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16c0 2.5 2 4 4 4h8c2 0 4-1.5 4-4 0-3-3-6-8-6s-8 3-8 6z"/>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 10V7"/>
    </svg>
  );
}

function ChevronDownIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
    </svg>
  );
}

function ClockIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
  );
}

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'Vocês entregam em casa?',
      a: 'Temos delivery informal para clientes do bairro, atendido pelo WhatsApp. Não temos entregador dedicado, então a entrega depende da disponibilidade do dia. Para pedidos rápidos, recomendamos vir até a loja — estamos na RJ-12, próximo à entrada de Arraial do Cabo.',
    },
    {
      q: 'Os preços são mais caros que o supermercado?',
      a: 'Alguns itens podem custar poucos centavos a mais que em grandes redes, mas aqui você economiza tempo e gasolina. Ir ao supermercado distante por 5 itens custa 40 minutos e gasolina. Na Parioca você resolve em 15 minutos, andando, sem sair do bairro. É conveniência com preço justo.',
    },
    {
      q: 'Vocês vendem gelo? Sempre tem estoque?',
      a: 'Sim, temos sacos de gelo de 5kg disponíveis durante todo o ano. Garantimos estoque mesmo nos picos de alta temporada como Carnaval e verão — vendemos 600 sacos no último Carnaval. Para reservar, mande mensagem no WhatsApp que a Thais separa para você.',
    },
    {
      q: 'Onde fica a Parioca? Tem estacionamento?',
      a: 'Ficamos na RJ-12, próximo à entrada de Arraial do Cabo. É fácil de encontrar — temos fachada com o coração das bandeiras do Pará e do Rio. Temos espaço para estacionamento no local. Se você vem da praia ou da lagoa, estamos a poucos minutos de distância.',
    },
    {
      q: 'A Parioca tem açougue?',
      a: 'Não trabalhamos com açougue — essa é uma decisão estratégica de margem e estrutura. Mas temos frios variados como presunto, queijo, mortadela e salame, fatiados e prontos para consumo. Para reposição rápida de frios, pão, bebidas e gelo, a gente resolve em uma parada só aqui no bairro.',
    },
  ];

  return (
    <>
      <Head>
        <title>Parioca — Padaria e Mercearia em Arraial do Cabo | Do pão ao gelo, no bairro</title>
        <meta name="description" content="A única padaria e mercearia completa de Arraial do Cabo. Pão fresco, frios, bebidas geladas e gelo — tudo numa parada só, a 5 minutos de você. Peça pelo WhatsApp!" />
        <meta property="og:title" content="Chega. A Parioca já resolveu." />
        <meta property="og:description" content="Do pão da manhã ao gelo do churrasco — a única loja completa do bairro em Arraial do Cabo. Peça pelo WhatsApp." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110"
        aria-label="Fazer pedido no WhatsApp"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>

      {/* HERO */}
      <section className="bg-dark text-white min-h-[90vh] flex flex-col justify-center items-center px-6 py-16 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-para" />
          <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-rio" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-1">
              <HeartIcon className="w-8 h-8 text-para" />
              <HeartIcon className="w-8 h-8 text-rio" />
            </div>
          </div>

          <h1 className="font-script text-4xl md:text-6xl mb-6 leading-tight">
            Chega. A Parioca já resolveu.
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed">
            A única padaria e mercearia completa de Arraial do Cabo. Do pão fresco de manhã ao gelo do churrasco à noite — tudo numa parada só, a 5 minutos de onde você está.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-colors"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Fazer pedido no WhatsApp
            </a>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-full text-lg transition-colors border border-white/20"
            >
              <MapPinIcon className="w-5 h-5" />
              Ver onde fica
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-2 text-sm text-gray-400">
            <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Aberto agora — 6h às 20h
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-16 md:py-24 px-6 bg-ice">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-dark text-center mb-12">
            Chegar em Arraial e não saber onde abastecer é frustrante
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Geladeira vazia na chegada',
                body: 'Você chega de sexta à noite com a família, abre a geladeira e... nada. Não sabe se tem padaria aberta perto, nem se vai encontrar gelo e cerveja gelada.',
              },
              {
                title: 'Ir longe por coisa pouca',
                body: 'Pegar o carro, enfrentar a RJ-12, gastar gasolina e 40 minutos de fila só para comprar pão, leite e gelo. Para 5 itens, não deveria ser tão complicado.',
              },
              {
                title: 'Lojas que não têm tudo',
                body: 'A padaria não tem bebida. O mercadinho não tem pão fresco. Você para em 2 ou 3 lugares e ainda assim não resolve tudo — e o fim de semana começa cansado.',
              },
            ].map((card, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-dark mb-3">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="py-16 md:py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-dark text-center mb-12">
            Na Parioca você resolve tudo em uma parada só
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: <BreadIcon className="w-8 h-8" />,
                title: 'Pão fresco todo dia',
                body: 'Saindo do forno às 6h da manhã. Pão francês, de forma e especiais — quentinho, crocante por fora, macio por dentro.',
                color: 'text-para',
              },
              {
                icon: <SnowflakeIcon className="w-8 h-8" />,
                title: 'Gelo e cerveja gelada garantidos',
                body: 'Saco de gelo de 5kg sempre no freezer. Cerveja, refrigerante e água sempre gelados — mesmo nos picos de temporada.',
                color: 'text-rio',
              },
              {
                icon: <MapPinIcon className="w-8 h-8" />,
                title: 'A 5 minutos de qualquer ponto do bairro',
                body: 'Ficamos na RJ-12, entrada de Arraial do Cabo. Sem precisar pegar carro, sem fila, sem sair do bairro. Resolve e volta para curtir.',
                color: 'text-para',
              },
              {
                icon: <HeartIcon className="w-8 h-8" />,
                title: 'Atendimento de vizinho, não de cliente avulso',
                body: 'A Thais conhece os clientes de vista, lembra do que você compra e às vezes já separa. Parioca é Paraense + Carioca — uma história real no bairro.',
                color: 'text-rio',
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className={`shrink-0 mt-1 ${item.color}`}>{item.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-dark mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 md:py-24 px-6 bg-dark text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Como funciona</h2>

          <div className="space-y-8">
            {[
              {
                num: '01',
                title: 'Manda mensagem no WhatsApp',
                body: 'Clique no botão, confirme disponibilidade de gelo, cerveja e frios — ou peça para reservar. A Thais responde em minutos.',
              },
              {
                num: '02',
                title: 'Passe na loja ou peça entrega',
                body: 'Venha buscar na RJ-12 ou peça entrega no bairro. Pague no PIX, cartão ou dinheiro — do jeito que for mais fácil para você.',
              },
              {
                num: '03',
                title: 'Aproveite o fim de semana',
                body: 'Geladeira cheia, churrasco garantido, café da manhã resolvido. Você ganhou tempo para curtir Arraial em vez de ficar indo e voltando de carro.',
              },
            ].map((step, i) => (
              <div key={i} className="flex gap-6 items-start">
                <span className="text-4xl font-extrabold text-para shrink-0">{step.num}</span>
                <div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-16 md:py-24 px-6 bg-ice">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-dark text-center mb-12">
            O que você encontra aqui
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { title: 'Pão fresco', benefit: 'Todo dia, saindo do forno às 6h' },
              { title: 'Frios e embutidos', benefit: 'Presunto, queijo, mortadela fatiados na hora' },
              { title: 'Bebidas geladas', benefit: 'Cerveja, refrigerante, água, sucos sempre no ponto' },
              { title: 'Gelo 5kg', benefit: 'Estoque garantido o ano todo, inclusive no Carnaval' },
              { title: 'Mercearia completa', benefit: 'Arroz, feijão, óleo, temperos — sem sair do bairro' },
              { title: 'Produtos de limpeza', benefit: 'Reposição rápida do dia a dia' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-dark mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-16 md:py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-dark text-center mb-12">
            O bairro já escolheu
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { number: '2+', label: 'anos sendo a loja do bairro' },
              { number: '5x', label: 'crescimento em 2 anos' },
              { number: '70%', label: 'dos vizinhos já cadastrados' },
              { number: '600', label: 'sacos de gelo no último Carnaval' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-para mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                text: 'Não preciso mais pegar carro para ir ao mercadão. Pão, leite, cerveja e gelo — resolvo tudo aqui em 10 minutos a pé.',
                name: 'Moradora do bairro',
                role: 'Cliente frequente',
              },
              {
                text: 'Chego de sexta e já venho direto pra cá. Geladeira cheia em uma parada só, e ainda sobra tempo de praia no sábado de manhã.',
                name: 'Veranista de Botafogo',
                role: 'Cliente de fim de semana',
              },
            ].map((t, i) => (
              <div key={i} className="bg-ice rounded-2xl p-8">
                <p className="text-gray-700 leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-dark text-white flex items-center justify-center font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-dark text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 px-6 bg-ice">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-dark text-center mb-12">
            Perguntas frequentes
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-dark pr-4">{faq.q}</span>
                  <ChevronDownIcon
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 md:py-24 px-6 bg-dark text-white text-center">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-1">
              <HeartIcon className="w-10 h-10 text-para" />
              <HeartIcon className="w-10 h-10 text-rio" />
            </div>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Chegou em Arraial? A Parioca já resolveu.
          </h2>

          <p className="text-lg text-gray-300 mb-10 leading-relaxed">
            Aberto todos os dias das 6h às 20h. Na RJ-12, entrada de Arraial do Cabo. Manda mensagem agora — a Thais confirma o estoque antes de você sair de casa.
          </p>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-5 px-10 rounded-full text-xl transition-colors"
          >
            <WhatsAppIcon className="w-7 h-7" />
            Fazer pedido no WhatsApp
          </a>

          <p className="mt-4 text-sm text-gray-400">
            Resposta em minutos — atendimento de segunda a domingo
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-dark text-gray-400 py-12 px-6 border-t border-white/10">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <div className="font-script text-2xl text-white mb-2">Parioca</div>
            <p className="text-sm">Padaria e Mercearia</p>
            <p className="text-sm mt-2">Paraense + Carioca = Parioca</p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3">Endereço e horário</h4>
            <p className="text-sm mb-1">RJ-12, próximo à entrada de Arraial do Cabo — RJ</p>
            <p className="text-sm flex items-center gap-1">
              <ClockIcon className="w-4 h-4" />
              Todos os dias: 6h às 20h
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3">Contato</h4>
            <a href={WHATSAPP_LINK} className="text-sm text-green-400 hover:text-green-300 flex items-center gap-1 mb-1">
              <WhatsAppIcon className="w-4 h-4" />
              (21) 98022-1052
            </a>
            <p className="text-sm">@parioca.padariaemercearia</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-10 pt-6 border-t border-white/10 text-xs text-center">
          <p>© 2026 Parioca — Padaria e Mercearia. Todos os direitos reservados.</p>
          <p className="mt-1">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            {' · '}
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </p>
        </div>
      </footer>
    </>
  );
}
