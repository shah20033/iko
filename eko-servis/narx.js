import { $ } from './common.js?v=261224163940';
import { NARX } from './config.js?v=261224163940';
import { t, write } from './til.js?v=261224163940';
const box=$('narx'), sum=box.querySelector('.summa');
const winter=document.documentElement.classList.contains('qish');
write($('narx-izoh'), winter
  ? "Qishda musor deb sovuqqa chiqmaysiz. Har 2 kunda o'zimiz eshigingizdan olib ketamiz."
  : "Musor deb pastga tushmaysiz. Har 2 kunda o'zimiz eshigingizdan olib ketamiz.");
const [,number,currency]=NARX.match(/^([\d ]+) (.*)$/);
function showPrice() {
  const unit = t(currency), price = number + ' ' + unit;
  for (const el of document.querySelectorAll('[data-narx]')) el.textContent = price;
  let order = 0;
  sum.setAttribute('role', 'text');
  sum.setAttribute('aria-label', price);
  sum.replaceChildren(...[...number.split(' '), unit].map((word, i, all) => {
    const part = document.createElement('span');
    if (i === all.length - 1) part.className = 'birlik';
    for (const letter of i === all.length - 1 ? [word] : word) {
      const piece = document.createElement('i');
      piece.textContent = letter;
      piece.style.setProperty('--n', order++);
      part.append(piece);
    }
    return part;
  }));
}
showPrice();
document.addEventListener('til', showPrice);

for (const button of document.querySelectorAll('[data-narx-och]')) button.addEventListener('click',()=>{
  box.dataset.bosqich='javob'; if(!box.open)box.showModal(); $('narx-hop').focus({preventScroll:true});
});
box.addEventListener('click',event=>{if(event.target.closest('.yop, #narx-hop')||event.target===box)box.close();});
