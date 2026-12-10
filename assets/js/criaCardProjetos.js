(() => {
    'use strict';

    const projects = [
        {
            id: 'gestao-candidaturas',
            title: 'JobTracker - Gestão de Candidaturas',
            description: 'Uma interface de administração para organizar e gerenciar o conteúdo dinâmico de um site.',
            details: 'API REST para registrar e acompanhar candidaturas de emprego. Backend em Java 21 + Spring Boot 3.4.5.',
            company: 'Projeto Acadêmico',
            type: 'Gestão de candidaturas',
            context: 'Projeto Acadêmico',
            technologies: ['Java', 'Spring Boot', 'Angular 21', 'PostgreSQL'],
            image: './assets/img/jobtracker.png',
            imageAlt: 'Interface do painel construído com Angular 21.',
            category: 'web',
            color: '#eee9df',
            link: 'https://jobtracker-api.pages.dev/'
        },
        {
            id: 'gestao-materias-faculdade',
            title: 'minhagrade - Gestão de Semestres na Faculdade',
            description: 'Gerenciador de matérias da faculdade feito apenas com HTML, CSS e JavaScript. Sem servidor, instalação de dependências ou etapa de build.',
            details: 'Gerenciador de matérias da faculdade feito apenas com HTML, CSS e JavaScript. Sem servidor, instalação de dependências ou etapa de build.',
            company: 'Projeto Pessoal',
            type: 'Gestão de semestre da faculdade',
            context: 'Projeto Pessoal',
            technologies: ['HTML', 'CSS', 'JavaScript'],
            image: './assets/img/minhagrade.png',
            imageAlt: 'Interface do sistema.',
            category: 'web',
            color: '#eee9df',
            link: 'https://wancarvalho.github.io/gestao-materias-faculdade/'
        },
        {
            id: 'informe-rn',
            title: 'Informe RN',
            description: 'Portal de notícias desenvolvido sob medida, com gestão de conteúdo em Laravel e Filament.',
            details: 'Blog de notícias desenvolvido como projeto freelancer. A aplicação utiliza PHP e Laravel, com Filament para a administração do conteúdo e PostgreSQL como banco de dados.',
            company: 'Projeto freelancer',
            type: 'Portal de conteúdo',
            context: 'Projeto freelancer',
            technologies: ['Laravel', 'PHP', 'Filament', 'PostgreSQL'],
            image: './assets/img/informern.png',
            imageAlt: 'Página inicial do portal Informe RN, com manchetes e notícias',
            category: 'web',
            color: '#e7eaf0',
            link: 'https://informern.com.br/'
        },
        {
            id: 'painel-administrativo',
            title: 'Painel administrativo',
            description: 'Uma interface de administração para organizar e gerenciar o conteúdo dinâmico de um site.',
            details: 'Painel administrativo desenvolvido como projeto freelancer para gerenciar o conteúdo dinâmico de um site. Construído com PHP, Laravel e Filament, utilizando MySQL para o armazenamento dos dados.',
            company: 'Projeto freelancer',
            type: 'Gestão de conteúdo',
            context: 'Projeto freelancer',
            technologies: ['Laravel', 'PHP', 'Filament', 'MySQL'],
            image: './assets/img/adm filament.png',
            imageAlt: 'Interface do painel administrativo construído com Filament',
            category: 'web',
            color: '#eee9df'
        },
        {
            id: 'tindog',
            title: 'Tindog',
            description: 'Landing page para apresentar um aplicativo de encontros para pets, com foco na experiência visual.',
            details: 'Projeto pessoal de front-end: uma landing page de apresentação para um aplicativo de encontros para pets. Desenvolvido com HTML, CSS e JavaScript.',
            company: 'Projeto pessoal',
            type: 'Landing page',
            context: 'Projeto pessoal',
            technologies: ['HTML', 'CSS', 'JavaScript'],
            image: './assets/img/post tindog.png',
            imageAlt: 'Apresentação do aplicativo Tindog em uma composição com celular e fundo coral',
            category: 'frontend',
            color: '#f4e2de',
            link: 'https://wancarvalho.github.io/tin-dog/'
        },
                {
            id: 'sost',
            title: 'SOST',
            description: 'Gestão de pessoas, vigilância e saúde do trabalhador em uma aplicação para a rede SESAP/RN.',
            details: 'Sistema voltado à gestão de pessoas no contexto da vigilância, segurança e saúde do trabalhador da rede SESAP. O projeto reúne uma aplicação Laravel e PHP, banco de dados PostgreSQL e interações com JavaScript, jQuery e Ajax.',
            company: 'SESAP/RN & Instituto Metrópole Digital',
            type: 'Sistema de gestão',
            context: 'Projeto institucional',
            technologies: ['Laravel', 'PHP', 'PostgreSQL', 'JavaScript', 'jQuery', 'Ajax'],
            image: './assets/img/sost.png',
            imageAlt: 'Tela de acesso do sistema SOST, da Secretaria de Saúde do Rio Grande do Norte',
            category: 'web',
            color: '#e7eddf'
        }
    ];

    const container = document.getElementById('card-projetos-container');
    if (!container) return;

    // Templates use only the local project data above, never user input.
    const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
    const technologyList = (project) => `<ul class="tech-list" aria-label="Tecnologias utilizadas">${project.technologies.map((tech) => `<li>${tech}</li>`).join('')}</ul>`;

    container.innerHTML = projects.map((project, index) => `
        <article class="project-card" data-category="${project.category}" aria-labelledby="title-${project.id}">
            <button type="button" class="project-card__preview" style="--preview-bg:${project.color}" data-project="${project.id}" aria-label="Ver detalhes de ${project.title}" aria-haspopup="dialog">
                <span class="preview-label">${project.type}</span>
                <img src="${project.image}" alt="${project.imageAlt}" loading="lazy" decoding="async" width="640" height="360">
                <span class="preview-open">${icon('external')}</span>
            </button>
            <div class="project-card__body">
                <div class="project-card__meta"><span>${project.context}</span><span>${String(index + 1).padStart(2, '0')} / 06</span></div>
                <h3 id="title-${project.id}">${project.title}</h3>
                <p class="project-card__description">${project.description}</p>
                ${technologyList(project)}
                <div class="project-card__footer">
                    <span>${project.type}</span>
                    ${project.link
                        ? `<a class="project-link" href="${project.link}" target="_blank" rel="noopener noreferrer" aria-label="Visitar ${project.title} (abre em nova aba)">Visitar projeto ${icon('external')}</a>`
                        : `<button class="project-link" type="button" data-project="${project.id}" aria-haspopup="dialog" aria-label="Ver detalhes de ${project.title}">Conheça o projeto ${icon('arrow')}</button>`}
                </div>
            </div>
        </article>
    `).join('');

    const count = document.getElementById('project-count');
    const filters = document.querySelectorAll('[data-filter]');
    const cards = container.querySelectorAll('.project-card');

    filters.forEach((button) => {
        button.addEventListener('click', () => {
            filters.forEach((filter) => {
                const selected = filter === button;
                filter.classList.toggle('active', selected);
                filter.setAttribute('aria-pressed', String(selected));
            });
            let visible = 0;
            cards.forEach((card) => {
                card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
                if (!card.hidden) visible += 1;
            });
            if (count) count.textContent = `${visible} ${visible === 1 ? 'projeto' : 'projetos'}`;
        });
    });

    const dialog = document.getElementById('project-dialog');
    const dialogContent = document.getElementById('project-dialog-content');
    if (!dialog || !dialogContent) return;

    let opener = null;
    container.addEventListener('click', (event) => {
        const button = event.target.closest('[data-project]');
        if (!button) return;
        const project = projects.find((item) => item.id === button.dataset.project);
        if (!project) return;

        opener = button;
        dialogContent.innerHTML = `
            <img class="dialog__image" src="${project.image}" alt="${project.imageAlt}">
            <div class="dialog__body">
                <p class="eyebrow">${project.company} · ${project.type}</p>
                <h2 id="dialog-title">${project.title}</h2>
                <p>${project.details}</p>
                ${technologyList(project)}
                ${project.link
                    ? `<a class="button button--primary" href="${project.link}" target="_blank" rel="noopener noreferrer">Visitar projeto ${icon('external')}<span class="sr-only"> (abre em nova aba)</span></a>`
                    : '<p class="dialog__notice">Este projeto não possui um link público disponível no portfólio.</p>'}
            </div>`;
        dialog.showModal();
        dialog.scrollTop = 0;
        document.body.classList.add('dialog-open');
    });

    dialog.querySelector('.dialog__close')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
        // A queued close event must not reset a dialog that was already reopened.
        if (dialog.open) return;
        document.body.classList.remove('dialog-open');
        opener?.focus({ preventScroll: true });
    });
})();
