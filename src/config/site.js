/**
 * CONFIGURAÇÃO CENTRAL DO SITE
 * Altere aqui: marca, contatos, redes, serviços, fotos, horários, depoimentos e FAQ.
 * Itens marcados com "TODO" precisam ser preenchidos com dados reais.
 */

export const brand = {
  name: 'Lari V Braids',
  shortName: 'Lari V',
  tagline: 'Beleza • Estilo • Autenticidade',
  heroText: 'Tranças que realçam sua beleza, contam sua história e elevam sua autoestima.',
  // Se houver logo oficial, coloque o arquivo em /public/images/logo.png e preencha:
  logo: null,
  creditName: 'Yaw Tech',
}

export const contact = {
  // DDI + DDD + número, somente dígitos
  whatsapp: '556195663083',
  instagram: 'https://www.instagram.com/larivbraids/',
  // Deixe vazio ('') para ocultar no rodapé
  address: '',
  hours: '',
}

export const images = {
  // TODO: substituir pelas fotos reais em /public/images (hero.jpg = modelo principal, about.jpg = foto da trancista)
  hero: '/images/hero.jpg',
  about: '/images/p5.jpg', // PLACEHOLDER: trocar pela foto da trancista
}

export const services = [
  { id: 'box-braids', name: 'Box Braids', image: '/images/p1.jpg', description: 'Divisões em quadrados bem definidos, clássicas e versáteis.', price: null },
  { id: 'knotless', name: 'Knotless Braids', image: '/images/p3.jpg', description: 'Raiz leve e natural, com acabamento macio e movimento.', price: null },
  { id: 'goddess', name: 'Goddess Braids', image: '/images/p5.jpg', description: 'Tranças com cachos soltos para um visual romântico e marcante.', price: null },
  { id: 'nago', name: 'Nagô', image: '/images/p4.jpg', description: 'Tranças rente ao couro cabeludo com desenhos personalizados.', price: null },
  { id: 'fulani', name: 'Fulani Braids', image: '/images/p6.jpg', description: 'Estilo inspirado na tradição fulani, com detalhes e acessórios.', price: null },
  { id: 'boho', name: 'Boho Braids', image: '/images/p3.jpg', description: 'Mistura de tranças e fios ondulados para um look livre e sofisticado.', price: null },
  { id: 'twists', name: 'Twists', image: '/images/p2.jpg', description: 'Torções elegantes, leves e cheias de textura.', price: null },
  { id: 'custom', name: 'Penteados personalizados', image: '/images/p6.jpg', description: 'Criamos um penteado único, pensado para você.', price: null },
]

export const priceFallback = 'Consulte o valor'

// category deve ser o id de um serviço (usado nos filtros do portfólio)
export const portfolio = [
  { id: 1, src: '/images/p1.jpg', alt: 'Box braids bordô', category: 'box-braids' },
  { id: 2, src: '/images/p2.jpg', alt: 'Tranças com divisões em quadrados, vista de costas', category: 'twists' },
  { id: 3, src: '/images/p3.jpg', alt: 'Boho braids com fios ondulados', category: 'boho' },
  { id: 4, src: '/images/p4.jpg', alt: 'Nagô com cachos soltos', category: 'nago' },
  { id: 5, src: '/images/p5.jpg', alt: 'Goddess braids', category: 'goddess' },
  { id: 6, src: '/images/p6.jpg', alt: 'Fulani braids com coque', category: 'fulani' },
  // TODO: adicionar mais fotos reais. Itens além do 6º aparecem em "Ver mais trabalhos".
  { id: 7, src: '/images/p3.jpg', alt: 'Knotless braids', category: 'knotless' },
  { id: 8, src: '/images/p1.jpg', alt: 'Box braids', category: 'box-braids' },
  { id: 9, src: '/images/p6.jpg', alt: 'Penteado personalizado', category: 'custom' },
]
export const portfolioInitialCount = 6

export const lengths = ['Curta', 'Média', 'Longa', 'Extra longa', 'Ainda não sei'] 

export const timeSlots = ['Manhã', 'Tarde', 'Noite', 'Indiferente']

// Deixe a lista vazia ([]) para ocultar a seção. Use SOMENTE avaliações reais.
// Formato: { name: 'Nome', text: 'Texto', rating: 5, photo: '/images/cliente.jpg' }
export const testimonials = []

// TODO: ajustar as respostas conforme as orientações reais da profissional
export const faq = [
  { q: 'Quanto tempo demora para fazer as tranças?', a: 'O tempo varia conforme o estilo, o comprimento e a espessura escolhidos. Informe o que deseja ao consultar a disponibilidade e a profissional confirmará a duração estimada.' },
  { q: 'Preciso levar o material?', a: 'Essa informação depende da política de atendimento. Pergunte pelo WhatsApp ao solicitar o horário.' },
  { q: 'Como devo preparar meu cabelo?', a: 'Em geral, recomenda-se chegar com o cabelo limpo, hidratado e desembaraçado. A profissional pode passar orientações específicas para o seu caso.' },
  { q: 'Quanto tempo duram as tranças?', a: 'A durabilidade depende do estilo, dos cuidados diários e do tipo de cabelo. Combine os detalhes durante o atendimento.' },
  { q: 'Como funciona o agendamento?', a: 'Você preenche o formulário e envia a solicitação pelo WhatsApp. O horário só é confirmado após a resposta da profissional.' },
  { q: 'Quais cuidados devo ter após o procedimento?', a: 'Após o atendimento, você receberá as orientações de manutenção, como hidratação do couro cabeludo e proteção durante o sono.' },
  { q: 'Existe política de cancelamento?', a: 'Consulte as condições de remarcação e cancelamento diretamente com a profissional ao solicitar o horário.' },
]

export const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Agendamento', href: '#agendamento' },
]

export const aboutText = {
  title: 'Muito além das tranças.',
  body: 'Cada trança carrega identidade, cultura e personalidade. Meu trabalho é transformar fios em arte, valorizando sua beleza natural e criando experiências que fortalecem sua autoestima.',
}

export const steps = [
  { title: 'Escolha seu estilo', text: 'Navegue pelos modelos e encontre o que combina com você.' },
  { title: 'Consulte os horários', text: 'Envie sua preferência de data e período.' },
  { title: 'Confirme seu agendamento', text: 'A profissional responde e confirma o horário.' },
  { title: 'Venha transformar seu visual', text: 'Relaxe e aproveite a experiência.' },
]

export function whatsappUrl(message = '') {
  const base = `https://wa.me/${contact.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
