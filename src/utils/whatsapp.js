import { domeConfig } from '../config/domeConfig.js';

export function buildWhatsAppUrl(config = domeConfig) {
  const number = String(config.whatsappNumber ?? '').replace(/\D/g, '');
  if (!/^55[1-9][0-9][0-9]{8,9}$/.test(number)) {
    return '';
  }

  const url = new URL(`https://wa.me/${number}`);
  const message = String(config.whatsappMessage ?? '').trim();
  if (message) {
    url.searchParams.set('text', message);
  }

  return url.href;
}

export function connectWhatsAppButtons(container = document) {
  if (!container) {
    return () => {};
  }

  const activeConfig = typeof window !== 'undefined' && window.DOME_CONFIG
    ? window.DOME_CONFIG
    : domeConfig;
  const url = buildWhatsAppUrl(activeConfig);
  const buttons = container.querySelectorAll('[data-whatsapp]');
  const status = container.querySelector('#whatsapp-status');

  const handleClick = (event) => {
    if (url) {
      return;
    }

    event.preventDefault();
    if (status) {
      status.textContent = 'O WhatsApp de agendamento ainda está sendo configurado.';
    }
  };

  buttons.forEach((button) => {
    if (url) {
      button.href = url;
      button.target = '_blank';
      button.rel = 'noopener noreferrer';
    }
    button.addEventListener('click', handleClick);
  });

  return () => {
    buttons.forEach((button) => {
      button.removeEventListener('click', handleClick);
    });
  };
}
