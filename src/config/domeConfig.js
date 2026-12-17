export const domeConfig = Object.freeze({
  whatsappNumber: '5531972238506',
  whatsappMessage: 'Olá! Gostaria de agendar uma avaliação para conhecer o Método Assinatura DOME.',
});

if (typeof window !== 'undefined') {
  window.DOME_CONFIG = domeConfig;
}
