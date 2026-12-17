import { localText, whatsappHref } from '../utils/text.js';

export function initInvitation(config, root, getLocale) {
  root.querySelector('[data-download-card]').addEventListener('click', () => downloadCard(config, getLocale()));
  root.querySelector('[data-print-card]').addEventListener('click', () => window.print());

  const updateShare = () => {
    const locale = getLocale();
    const message = locale === 'bn'
      ? `অর্ণব ও ঋতুপর্ণার শুভ বিবাহে সাদর আমন্ত্রণ। ${config.meta.siteUrl}`
      : `You are warmly invited to Arnab and Rituparna's wedding. ${config.meta.siteUrl}`;
    root.querySelector('[data-share-whatsapp]').href = whatsappHref(config.contacts.whatsapp, message);
  };
  document.addEventListener('localechange', updateShare);
  updateShare();
}

async function downloadCard(config, locale) {
  await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1600;
  const context = canvas.getContext('2d');
  const isBn = locale === 'bn';

  context.fillStyle = '#FFF8EC';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = '#B3122C';
  context.lineWidth = 22;
  context.strokeRect(38, 38, 1124, 1524);
  context.strokeStyle = '#C9A24B';
  context.lineWidth = 4;
  context.strokeRect(60, 60, 1080, 1480);
  drawCorner(context, 90, 90, 1, 1);
  drawCorner(context, 1110, 90, -1, 1);
  drawCorner(context, 90, 1510, 1, -1);
  drawCorner(context, 1110, 1510, -1, -1);

  context.textAlign = 'center';
  context.fillStyle = '#8A6A1F';
  context.font = isBn ? '38px "Tiro Bangla"' : '600 34px "Cormorant Garamond"';
  context.fillText(localText(config.religion.header, locale), 600, 170);

  context.fillStyle = '#5A0F1E';
  context.font = isBn ? '82px "Galada"' : 'italic 600 78px "Cormorant Garamond"';
  context.fillText(localText(config.couple.groom.name, locale), 600, 335);
  context.fillStyle = '#C9A24B';
  context.font = isBn ? '32px "Tiro Bangla"' : 'italic 600 32px "Cormorant Garamond"';
  context.fillText(isBn ? 'ও' : '&', 600, 395);
  context.fillStyle = '#5A0F1E';
  context.font = isBn ? '82px "Galada"' : 'italic 600 78px "Cormorant Garamond"';
  context.fillText(localText(config.couple.bride.name, locale), 600, 485);

  context.fillStyle = '#1A0F14';
  context.font = isBn ? '34px "Hind Siliguri"' : '32px Inter';
  const lines = localText(config.family.invitation, locale).split('\n');
  let y = 620;
  lines.forEach((line) => {
    wrapText(context, line, 600, y, 920, 55).forEach((wrapped) => {
      context.fillText(wrapped, 600, y);
      y += 55;
    });
    y += 16;
  });

  context.fillStyle = '#B3122C';
  context.font = isBn ? '46px "Tiro Bangla"' : 'italic 600 44px "Cormorant Garamond"';
  context.fillText(localText(config.wedding.gregorianDate, locale), 600, 1230);
  context.fillStyle = '#8A6A1F';
  context.font = isBn ? '34px "Hind Siliguri"' : '30px Inter';
  context.fillText(`${localText(config.wedding.time, locale)} · ${localText(config.venue.name, locale)}`, 600, 1305);
  context.fillStyle = '#5A0F1E';
  context.font = isBn ? '32px "Hind Siliguri"' : '28px Inter';
  context.fillText(localText(config.family.hosts, locale), 600, 1435);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png', .95));
  if (!blob) return;
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'arnab-rituparna-wedding-invitation.png';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function wrapText(context, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (context.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function drawCorner(context, x, y, scaleX, scaleY) {
  context.save();
  context.translate(x, y);
  context.scale(scaleX, scaleY);
  context.strokeStyle = '#C9A24B';
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(0, 110);
  context.bezierCurveTo(10, 45, 45, 10, 110, 0);
  context.moveTo(0, 70);
  context.bezierCurveTo(20, 35, 35, 20, 70, 0);
  context.stroke();
  context.restore();
}
