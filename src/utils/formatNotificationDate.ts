export function formatDate(dataString: string): string {
  const data = new Date(dataString);
  if (isNaN(data.getTime())) {
    // data inválida
    return 'Invalid Date';
  }

  // Forçar UTC para evitar fuso horário local alterar o dia
  const formatado = data.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

  let resultado = formatado.replace(/\sde\s/g, ' ').replace(/\.$/, '');

  const partes = resultado.split(' ');
  if (partes.length > 1) {
    partes[1] = partes[1].charAt(0).toUpperCase() + partes[1].slice(1);
  }

  return partes.join(' ');
}
