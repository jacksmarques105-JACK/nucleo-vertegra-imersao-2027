export const whatsappNumber = "5524998572121";

export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const event = {
  name: "Imersão de Planejamento 2027",
  organization: "Núcleo Vértegra",
  dateLabel: "09 de janeiro de 2027",
  shortDate: "09 JAN 2027",
  city: "Niterói, RJ",
  capacity: 13,
  price: "R$ 297",
  contactUrl: whatsappLink(
    "Olá! Quero me inscrever na Imersão de Planejamento 2027 do Núcleo Vértegra, em 09/01, em Niterói. Pode me enviar o link de pagamento e as orientações de acesso?",
  ),
};

export const questions = [
  {
    question: "Preciso fazer parte do Núcleo para participar?",
    answer: "A proposta é receber também quem está chegando agora ao Núcleo Vértegra. Se você ainda não conhece a comunidade, este encontro é uma oportunidade para se aproximar. Converse com a equipe para entender se a imersão faz sentido para o seu momento.",
  },
  {
    question: "Quando e onde será o encontro?",
    answer: "A data prevista é 09 de janeiro de 2027, em Niterói (RJ). O endereço e o horário ainda serão confirmados pela organização. Consulte essas informações antes de concluir a inscrição.",
  },
  {
    question: "Qual é o investimento e como me inscrevo?",
    answer: "O investimento informado é de R$ 297 por pessoa, para uma turma de até 13 participantes. A equipe do Núcleo orienta a inscrição e informa a disponibilidade atual de vagas. A consulta pelo WhatsApp não confirma nem reserva uma vaga.",
  },
  {
    question: "Posso parcelar? E se eu precisar cancelar?",
    answer: "As condições de parcelamento, cancelamento e eventual reembolso ainda precisam ser confirmadas pela organização. Solicite essas condições por escrito antes de realizar o pagamento.",
  },
  {
    question: "Vai ter um modelo de planejamento no Notion?",
    answer: "O blueprint de planejamento no Notion faz parte da proposta do encontro. A versão final do material e a forma de acesso serão confirmadas pela equipe. Não é preciso comprar ou configurar uma ferramenta para solicitar informações sobre a imersão.",
  },
  {
    question: "Haverá outros encontros em 2027?",
    answer: "Sim, a proposta é construir um calendário de treinamentos do Núcleo. Janeiro também tem um workshop de PGRS previsto para 23/01. A agenda detalhada e os demais temas serão divulgados após confirmação.",
  },
];

export const calendarEvents = [
  {
    id: "imersao",
    day: "09",
    month: "JAN",
    category: "Planejamento",
    title: "Imersão de Planejamento 2027",
    description: "Um encontro para olhar para o seu negócio e dar direção ao próximo ciclo.",
    details: "Niterói, RJ · até 13 participantes",
    price: "R$ 297",
    status: "Data prevista",
    href: "/#inscricao",
    action: "Conhecer a imersão",
  },
  {
    id: "pgrs",
    day: "23",
    month: "JAN",
    category: "Gestão ambiental",
    title: "Workshop de PGRS",
    description: "Encontro proposto sobre plano de gerenciamento e classificação de resíduos.",
    details: "4 horas previstas · local e horário a confirmar",
    price: "R$ 297",
    status: "Em preparação",
    href: whatsappLink("Olá! Gostaria de receber informações sobre o workshop de PGRS do Núcleo Vértegra previsto para 23/01/2027."),
    action: "Consultar detalhes",
  },
];
