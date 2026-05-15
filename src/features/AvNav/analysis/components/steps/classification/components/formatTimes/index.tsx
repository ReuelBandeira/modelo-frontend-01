export function formatTimeToHHMMSSCC(time: string): string {
  const normalized = String(time ?? '').replace(',', '.').trim();
  if (!normalized) return '00:00:00.00';

  const parts = normalized.split(':');

  let totalSeconds = 0;

  if (parts.length === 3) {
    const [hh = '0', mm = '0', ss = '0'] = parts;
    const hours = Number(hh) || 0;
    const minutes = Number(mm) || 0;
    const secondsFloat = Number(ss);

    if (Number.isNaN(secondsFloat)) return '00:00:00.00';

    totalSeconds = hours * 3600 + minutes * 60 + secondsFloat;
  } else if (parts.length === 2) {
    const [mm = '0', ss = '0'] = parts;
    const minutes = Number(mm) || 0;
    const secondsFloat = Number(ss);

    if (Number.isNaN(secondsFloat)) return '00:00:00.00';

    totalSeconds = minutes * 60 + secondsFloat;
  } else {
    const secondsFloat = Number(parts[0]);

    if (Number.isNaN(secondsFloat)) return '00:00:00.00';

    totalSeconds = secondsFloat;
  }

  const totalCentiseconds = Math.round((totalSeconds + Number.EPSILON) * 100);

  const hours = Math.floor(totalCentiseconds / (3600 * 100));
  const minutes = Math.floor((totalCentiseconds % (3600 * 100)) / (60 * 100));
  const seconds = Math.floor((totalCentiseconds % (60 * 100)) / 100);
  const centiseconds = totalCentiseconds % 100;

  const pad = (num: number, size = 2) => String(num).padStart(size, '0');

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
}

export function formatHHMMSSCCToSeconds(time: string): string {
  const normalized = time.replace(',', '.');

  const [hh = '0', mm = '0', sscc = '0'] = normalized.split(':');

  const hours = parseInt(hh, 10) || 0;
  const minutes = parseInt(mm, 10) || 0;
  const secondsFloat = parseFloat(sscc) || 0;

  const totalSeconds = hours * 3600 + minutes * 60 + secondsFloat;

  return `00:00:${totalSeconds.toFixed(6)}`;
}

export function formatHHMMSSMillisecondsToSSCC(time: string): string {
  if (!time) return '00,00';

  const normalized = time.replace(',', '.');
  const [hh = '0', mm = '0', ss = '0'] = normalized.split(':');
  const hours = Number(hh) || 0;
  const minutes = Number(mm) || 0;
  const secondsFloat = Number(ss) || 0;

  const totalCentiseconds = Math.round(
    ((hours * 3600 + minutes * 60 + secondsFloat) + Number.EPSILON) * 100
  );
  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const centiseconds = totalCentiseconds % 100;

  const pad = (num: number, size = 2) => String(num).padStart(size, '0');

  return `${pad(totalSeconds)},${pad(centiseconds)}`;
}

export function toDisplaySSCC(val: string): string {
  if (!val || val === 'undefined') return '';
  const normalized = val.replace(',', '.').trim();

  if (normalized.includes(':')) {
    const [hh = '0', mm = '0', ss = '0'] = normalized.split(':');
    const hours = Number(hh) || 0;
    const minutes = Number(mm) || 0;
    const secondsFloat = Number(ss) || 0;

    const totalCentiseconds = Math.round(
      ((hours * 3600 + minutes * 60 + secondsFloat) + Number.EPSILON) * 100
    );
    const totalSeconds = Math.floor(totalCentiseconds / 100);
    const centiseconds = totalCentiseconds % 100;

    return `${String(totalSeconds).padStart(2, '0')},${String(centiseconds).padStart(2, '0')}`;
  }

  const [sec = '0', cent = '0'] = normalized.split('.');
  return `${sec},${cent.padEnd(2, '0').slice(0, 2)}`;
}
