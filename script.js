// Função para alternar seções (expandir/colapsar)
function toggleSection(sectionId) {
    const section = document.getElementById(sectionId);
    const header = section.querySelector('.section-header');
    const content = section.querySelector('.section-content');
    
    header.classList.toggle('collapsed');
    content.classList.toggle('collapsed');
}

// Animação de entrada para os cards
document.addEventListener('DOMContentLoaded', function() {
    // Adiciona animação aos cards quando a página carrega
    const cards = document.querySelectorAll('.exam-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Animação para as barras de progresso
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 500 + (index * 50));
    });

    // Adiciona efeito de hover nos cards de resumo
    const summaryCards = document.querySelectorAll('.summary-card');
    summaryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Scroll suave para seções
    const sectionHeaders = document.querySelectorAll('.section-header');
    sectionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const section = this.closest('.section');
            setTimeout(() => {
                section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 300);
        });
    });

    // Destacar valores anormais ao passar o mouse
    const alertCards = document.querySelectorAll('.exam-card.alert');
    alertCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 10px 25px rgba(239, 68, 68, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
});

// Função para calcular e atualizar barras de progresso baseado nos valores reais
function calculateProgress(value, min, max) {
    if (value < min) return 0;
    if (value > max) return 100;
    return ((value - min) / (max - min)) * 100;
}

// Atualiza as barras de progresso com valores reais (opcional - pode ser implementado)
document.addEventListener('DOMContentLoaded', function() {
    // Exemplo de como calcular progresso real (descomente e ajuste conforme necessário)
    /*
    const examData = [
        { id: 'hemacias', value: 4.83, min: 4.5, max: 5.9 },
        { id: 'hemoglobina', value: 13.50, min: 13.5, max: 17.5 },
        // ... outros valores
    ];
    
    examData.forEach(data => {
        const progress = calculateProgress(data.value, data.min, data.max);
        const bar = document.querySelector(`#${data.id} .progress-fill`);
        if (bar) {
            bar.style.width = `${progress}%`;
        }
    });
    */
});

// Adiciona tooltip informativo (opcional)
function showTooltip(element, message) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = message;
    tooltip.style.cssText = `
        position: absolute;
        background: #1e293b;
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 0.85rem;
        z-index: 1000;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.3s;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    
    setTimeout(() => {
        tooltip.style.opacity = '1';
    }, 10);
    
    setTimeout(() => {
        tooltip.style.opacity = '0';
        setTimeout(() => tooltip.remove(), 300);
    }, 2000);
}


