export type CaseStudy = {
  id: string;
  label: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  tags: string[];
};

export const cases: CaseStudy[] = [
  {
    id: 'orgao-publico',
    label: 'Órgão público',
    title: 'Portal do colaborador + IA no WhatsApp',
    problem:
      'Um órgão público de fomento e desenvolvimento centralizava informações do quadro de colaboradores em processos manuais, e o RH gastava horas respondendo às mesmas dúvidas todos os dias.',
    solution:
      'Construímos um portal interno com login seguro: contracheque digital com histórico de holerites, cofre de senhas criptografado, feed interno, mensagens e chamados de suporte. Junto, uma IA de atendimento no WhatsApp que responde dúvidas e faz triagem automática.',
    result:
      'Menos trabalho manual do RH, atendimento disponível 24 horas e toda a informação centralizada em um só lugar.',
    tags: ['Portal interno', 'Login seguro', 'IA no WhatsApp', 'Contracheque digital'],
  },
  {
    id: 'concessionaria-toyota',
    label: 'Concessionária Toyota',
    title: 'Site + ERP sob demanda para gestão de vendas',
    problem:
      'O gerente de uma concessionária Toyota precisava de presença digital e de uma ferramenta única para organizar estoque, vendas e clientes, tudo estava espalhado em planilhas e anotações.',
    solution:
      'Entregamos um site institucional e um ERP com painel administrativo, construído do zero a partir do que o cliente pediu: gestão de estoque de veículos, controle de vendas, cadastro de clientes, relatórios e acompanhamento de negociações.',
    result:
      'Processo de vendas centralizado em uma única ferramenta feita sob medida para a operação da concessionária.',
    tags: ['Site institucional', 'ERP', 'Painel admin', 'Gestão de estoque'],
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    title: 'Loja virtual completa com pagamentos automatizados',
    problem:
      'Um cliente queria vender online com uma operação que funcionasse sozinha, do pagamento à confirmação do pedido, sem depender de conferência manual.',
    solution:
      'Desenvolvemos uma loja virtual completa com integração de pagamento (Mercado Pago), cálculo de frete e webhooks de confirmação de pedido, garantindo que cada compra fosse processada de ponta a ponta.',
    result:
      'Loja online operando com pagamentos e pedidos automatizados, sem intervenção manual a cada venda.',
    tags: ['E-commerce', 'Mercado Pago', 'Cálculo de frete', 'Webhooks'],
  },
];
