export function stackAndContact(t,assets,email) {
  const tags=[t('Mechanical Design','机械设计'),t('Electrical Design','电气设计'),t('System Integration','系统集成'),'CMOS PLL','ADC / DAC','DC–DC'];
  const contacts=[
    ['LinkedIn','linkedin.com/in/zehao-yuan','https://www.linkedin.com/in/zehao-yuan-02960b29b/'],
    ['GitHub','github.com/Tonyyzh','https://github.com/Tonyyzh'],
    [t('Email','邮箱'),email,'mailto:'+email],
    [t('Resume','简历'),t('Download resume · PDF','下载简历 · PDF'),assets+'/reports/Yuan_Zehao_Resume_2025.pdf']
  ];
  return `<section id="skills"><h2>${t('Tech Stack','技术栈')}</h2><div class="skill-list">${tags.map(x=>`<span class="skill-badge">${x}</span>`).join('')}</div></section><section id="contact"><h2>${t('Let’s Connect','联系我')}</h2><div class="connect-grid">${contacts.map(([title,label,link])=>`<a href="${link}"${link.endsWith('.pdf')?' download':''}><strong>${title}</strong><small>${label}</small></a>`).join('')}</div></section>`;
}
