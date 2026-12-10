(() => {
    'use strict';

    const experiences = [
        { role: 'Analista Desenvolvedor', company: 'ESIG Software e Consultoria', start: 'Abr 2025', end: 'Out 2026', mode: 'Híbrido', url: 'https://site.esig.com.br/' },
        { role: 'Desenvolvedor Back-end PHP', company: 'Maxmeio Tecnologia', start: 'Ago 2024', end: 'Mar 2025', mode: 'Presencial', url: 'https://www.maxmeio.com/' },
        { role: 'Desenvolvedor Back-end PHP', company: 'InoDev Tecnologia', start: 'Jul 2024', end: 'Ago 2024', mode: 'Híbrido' },
        { role: 'Desenvolvedor Back-end PHP', company: 'Metrópole Digital / SESAP-RN', start: 'Set 2023', end: 'Out 2024', mode: 'Remoto', url: 'https://www.metropoledigital.ufrn.br/portal/' }
    ];

    const container = document.getElementById('card-experiencias-container');
    if (!container) return;

    container.innerHTML = experiences.map((experience) => `
        <article class="experience-item">
            <h4>${experience.role}</h4>
            <p class="experience-item__company">${experience.url
                ? `<a href="${experience.url}" target="_blank" rel="noopener noreferrer">${experience.company}<span class="sr-only"> (abre em nova aba)</span></a>`
                : experience.company}</p>
            <p class="experience-item__dates"><span>${experience.start} — ${experience.end}</span><span>${experience.mode}</span></p>
        </article>
    `).join('');
})();
