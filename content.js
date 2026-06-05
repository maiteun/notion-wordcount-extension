const widget = document.createElement('div');
widget.id = 'notion-wordcount';
widget.innerHTML = '✏️ 글자수: 0';
document.body.appendChild(widget);

function getCount(text) {
  return {
    withSpace: text.length,
    noSpace: text.replace(/\s/g, '').length
  };
}

function countAll() {
  const selectors = [
    '.notranslate',
    '[data-block-id]',
    '.notion-page-content [contenteditable]',
    '[contenteditable="true"]'
  ];
  
  let text = '';
  for (const sel of selectors) {
    const blocks = document.querySelectorAll(sel);
    if (blocks.length > 0) {
      blocks.forEach(el => text += (el.innerText || '') + '\n');
      break;
    }
  }
  
  const { withSpace, noSpace } = getCount(text.trim());
  widget.innerHTML = `✏️ 전체<br>공백제외: ${noSpace.toLocaleString()}자<br>공백포함: ${withSpace.toLocaleString()}자`;
}

function checkSelection() {
  const selected = window.getSelection().toString();
  if (selected.trim().length > 0) {
    const { withSpace, noSpace } = getCount(selected);
    widget.innerHTML = `🔍 선택 영역<br>공백제외: ${noSpace.toLocaleString()}자<br>공백포함: ${withSpace.toLocaleString()}자`;
  } else {
    countAll();
  }
}

document.addEventListener('selectionchange', () => {
  clearTimeout(window._notionWCTimer);
  window._notionWCTimer = setTimeout(checkSelection, 200);
});

setInterval(() => {
  if (!window.getSelection().toString()) countAll();
}, 1000);
