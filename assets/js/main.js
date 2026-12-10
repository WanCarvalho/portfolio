(() => {
    'use strict';

    document.documentElement.classList.add('js');

    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const links = document.querySelectorAll('.nav__link');
    const mobile = window.matchMedia('(max-width: 600px)');

    function setMenu(open) {
        if (!toggle || !menu) return;
        menu.classList.toggle('show', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }

    toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    links.forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', (event) => {
        if (!event.target.closest('.nav')) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
            setMenu(false);
            toggle.focus();
        }
    });
    // Close the menu after keyboard focus leaves it, and reset it when resizing.
    menu?.addEventListener('focusout', (event) => {
        if (mobile.matches && !menu.contains(event.relatedTarget) && event.relatedTarget !== toggle) setMenu(false);
    });
    mobile.addEventListener('change', () => setMenu(false));

    const sections = [...document.querySelectorAll('main > section[id]')];
    let scrollPending = false;
    function updateActiveLink() {
        const offset = (document.querySelector('.header')?.offsetHeight || 88) + 90;
        let current = sections[0]?.id;
        for (const section of sections) {
            if (section.getBoundingClientRect().top <= offset) current = section.id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
        links.forEach((link) => {
            const active = link.getAttribute('href') === `#${current}`;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
        scrollPending = false;
    }
    window.addEventListener('scroll', () => {
        if (scrollPending) return;
        scrollPending = true;
        window.requestAnimationFrame(updateActiveLink);
    }, { passive: true });
    window.addEventListener('resize', updateActiveLink);
    window.addEventListener('load', updateActiveLink);
    updateActiveLink();

    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    const copy = document.getElementById('copy-email');
    const status = document.getElementById('copy-status');
    if (copy && status && navigator.clipboard?.writeText && window.isSecureContext) {
        copy.hidden = false;
        copy.addEventListener('click', async () => {
            copy.disabled = true;
            try {
                await navigator.clipboard.writeText('wandersoncarvalho.1501@gmail.com');
                status.textContent = 'E-mail copiado. Vamos conversar!';
            } catch {
                status.textContent = 'Não foi possível copiar. Selecione o endereço ou clique para enviar um e-mail.';
            } finally {
                copy.disabled = false;
            }
        });
    }
})();
