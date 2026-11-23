document.querySelectorAll('.carousel').forEach(frame=>{
  const slides=Array.from(frame.querySelectorAll('.slide'));
  let current=0;
  function move(step){
    slides[current].hidden=true;
    current=(current+step+slides.length)%slides.length;
    slides[current].hidden=false;
    frame.querySelector('output').textContent=(current+1)+' / '+slides.length;
    window.dispatchEvent(new Event('resize'));
  }
  frame.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>move(Number(button.dataset.step))));
  frame.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();
      move(event.key==='ArrowLeft'?-1:1);
    }
  });
});
