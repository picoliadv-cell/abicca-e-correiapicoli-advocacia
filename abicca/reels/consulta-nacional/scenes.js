// Piloto ABICCA: como participar da Consulta Nacional da ABNT.
import { backdrop, beats, fact, hookFrame, payoff, punch } from './format.js';

export default {
  hook(s) {
    s.camera(punch(s, '#custo', { zoom: 1.12 }));
    hookFrame(s, 'Opine na *norma* antes da publicação', { icon: 'file-text', color: 'blue' });
    fact(s, '*Qualquer pessoa*', { at: 'pessoa', out: '#antes' });
    fact(s, '*Custo zero*', { at: '#custo' });
  },
  etapa(s) {
    s.camera(punch(s, '#soc', { zoom: 1.12 }));
    backdrop(s);
    beats(s, [
      { at: '#nome', icon: 'megaphone', label: 'Consulta Nacional', color: 'yellow' },
      { at: '#comissao', icon: 'users', label: 'Comissão prepara', color: 'blue' },
      { at: '#abre', icon: 'book-open', label: 'ABNT abre o texto', color: 'green' },
    ]);
  },
  passos(s) {
    backdrop(s);
    beats(s, [
      { at: '#site', icon: 'globe', label: 'Entre no site', color: 'blue' },
      { at: '#cad', icon: 'user-plus', label: 'Cadastro gratuito', color: 'green' },
      { at: '#busca', icon: 'search', label: 'Ache o comitê', color: 'purple' },
      { at: '#ler', icon: 'file-text', label: 'Leia o projeto', color: 'orange' },
      { at: '#prazo', icon: 'calendar', label: 'Confira o prazo', color: 'red' },
    ]);
  },
  resposta(s) {
    backdrop(s);
    beats(s, [
      { at: '#tres', icon: 'list-checks', label: 'Três respostas', color: 'yellow' },
      { at: '#a1', icon: 'circle-check', label: 'Texto como está', color: 'green' },
      { at: '#a2', icon: 'pencil', label: 'Sugestões de forma', color: 'blue' },
      { at: '#a3', icon: 'circle-x', label: 'Objeções técnicas', color: 'red' },
    ]);
  },
  consenso(s) {
    s.camera(punch(s, '#arg', { zoom: 1.12 }));
    backdrop(s, { glow: '#f59f00', pattern: 'rays' });
    beats(s, [
      { at: '#cons', icon: 'handshake', label: 'Consenso', color: 'yellow' },
      { at: '#voto', icon: 'vote', label: 'Não é contagem', color: 'red' },
      { at: '#arg', icon: 'message-square', label: 'Argumento técnico', color: 'blue' },
      { at: '#reuniao', icon: 'send', label: 'Envie a recomendação', color: 'purple' },
      { at: '#conv', icon: 'users', label: 'Reunião de análise', color: 'green' },
    ]);
  },
  final(s) {
    payoff(s, 'Participe', [
      { text: 'Site: abntonline.com.br', at: 1.2 },
      { text: 'Conteúdo: ABICCA', at: '#info' },
      { text: 'Consulta: ABNT', at: '#quem' },
    ]);
  },
};
