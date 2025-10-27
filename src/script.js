document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.collapsible-section');
    const totalSections = sections.length;

    // Função para abrir uma seção específica
    function openSection(index) {
        if (index < 0 || index >= totalSections) {
            return; // Ignora índices fora do limite
        }

        // Fecha todas as outras seções
        sections.forEach((otherSection, otherIndex) => {
            if (otherIndex !== index) {
                const content = otherSection.querySelector('.collapsible-content');
                const title = otherSection.querySelector('.topic-title');
                content.style.maxHeight = '0px';
                title.classList.remove('active');
                title.querySelector('.topic-toggle-icon').style.transform = 'rotate(0deg)';
            }
        });

        // Abre a seção alvo
        const targetSection = sections[index];
        const content = targetSection.querySelector('.collapsible-content');
        const title = targetSection.querySelector('.topic-title');

        content.style.maxHeight = content.scrollHeight + 'px';
        title.classList.add('active');
        title.querySelector('.topic-toggle-icon').style.transform = 'rotate(45deg)';

        // Rola suavemente para o título da seção que abriu
        // Adiciona um pequeno delay para garantir que o layout se ajustou
        setTimeout(() => {
            title.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 300); // 300ms de delay
    }

    // Função para fechar uma seção
    function closeSection(index) {
        const targetSection = sections[index];
        const content = targetSection.querySelector('.collapsible-content');
        const title = targetSection.querySelector('.topic-title');

        content.style.maxHeight = '0px';
        title.classList.remove('active');
        title.querySelector('.topic-toggle-icon').style.transform = 'rotate(0deg)';
    }

    // Adiciona eventos de clique aos TÍTULOS
    sections.forEach((section, index) => {
        const title = section.querySelector('.topic-title');
        const content = section.querySelector('.collapsible-content');

        title.addEventListener('click', () => {
            // Verifica se já está aberto
            const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';

            if (isOpen) {
                closeSection(index);
            } else {
                openSection(index);
            }
        });
    });

    // Adiciona eventos aos botões de NAVEGAÇÃO INTERNA
    const nextButtons = document.querySelectorAll('.next-button');
    const prevButtons = document.querySelectorAll('.prev-button');

    nextButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation(); // Impede que o clique feche o tópico
            const currentIndex = parseInt(button.closest('.collapsible-section').dataset.index);
            openSection(currentIndex + 1);
        });
    });

    prevButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation(); // Impede que o clique feche o tópico
            const currentIndex = parseInt(button.closest('.collapsible-section').dataset.index);
            openSection(currentIndex - 1);
        });
    });
});