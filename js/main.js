document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            // Toggle functionality
            mobileMenu.classList.toggle('open');
            const icon = mobileBtn.querySelector('.material-symbols-outlined');
            if (mobileMenu.classList.contains('open')) {
                icon.textContent = 'close';
            } else {
                icon.textContent = 'menu';
            }
        });
    }

    // 2. Scroll Progress Indicator
    const progressBar = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;

        if (progressBar) {
            progressBar.style.width = `${scrolled}%`;
        }

        // Sticky Header Shadow
        const header = document.querySelector('.header');
        if (scrollTop > 10) {
            header.style.boxShadow = 'var(--shadow-subtle)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // 3. Intersection Observer for Fade-ins
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // 4. Product Search & Filter
    const searchInput = document.getElementById('product-search');
    const filterPills = document.querySelectorAll('.filter-pill');
    const productCards = document.querySelectorAll('.product-grid .product-card');
    const noResultsMsg = document.getElementById('no-results');

    if (searchInput || filterPills.length > 0) {

        function filterProducts() {
            const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
            const activeCategory = document.querySelector('.filter-pill.active')?.dataset.filter || 'all';
            let visibleCount = 0;

            productCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const desc = card.querySelector('p').textContent.toLowerCase();
                const category = card.dataset.category;

                const matchesSearch = title.includes(searchTerm) || desc.includes(searchTerm);
                const matchesCategory = activeCategory === 'all' || category === activeCategory;

                if (matchesSearch && matchesCategory) {
                    card.style.display = 'flex';
                    setTimeout(() => card.style.opacity = '1', 10);
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                }
            });

            if (noResultsMsg) {
                noResultsMsg.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        }

        if (searchInput) {
            searchInput.addEventListener('input', filterProducts);
        }

        filterPills.forEach(pill => {
            pill.addEventListener('click', () => {
                filterPills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                filterProducts();
            });
        });
    }

    // 5. Dynamic Product Details (Simple Routing)
    const pTitle = document.getElementById('p-title');
    if (pTitle) {
        const params = new URLSearchParams(window.location.search);
        const productData = {
            'flow': {
                title: 'Nexora Flow',
                desc: 'Automate your entire organization with a visual workflow builder that connects your people and apps.',
                features: ['Visual Builder', '500+ Integrations', 'Conditional Logic', 'Error Handling', 'Audit Logs', 'Team Permissions']
            },
            'insight': {
                title: 'Nexora Insight',
                desc: 'Turn raw data into business intelligence with AI-driven analytics and predictive modeling.',
                features: ['Predictive AI', 'Real-time Dashboards', 'Data Blending', 'Automated Reporting', 'Data Governance', 'SQL Interface']
            },
            'sync': {
                title: 'Nexora Sync',
                desc: 'The central nervous system for your team. Docs, whiteboards, and tasks in one fluid interface.',
                features: ['Real-time Collab', 'Infinite Canvas', 'Task Tracking', 'Knowledge Base', 'Version History', 'Offline Mode']
            },
            'secure': {
                title: 'Nexora Secure',
                desc: 'Enterprise-grade security and compliance management for modern cloud infrastructure.',
                features: ['Threat Detection', 'Identity Management', 'Compliance Mapping', 'Zero Trust Architecture', 'API Security', 'Encryption Mgmt']
            },
            'connect': {
                title: 'Nexora Connect',
                desc: 'Unified API gateway for seamless internal and external service integration.',
                features: ['API Gateway', 'Rate Limiting', 'Service Mesh', 'GraphQL Support', 'Legacy Bridge', 'Traffic Control']
            },
            'build': {
                title: 'Nexora Build',
                desc: 'Developer platform for shipping code faster with automated CI/CD pipelines.',
                features: ['Auto-scaling', 'Container Registry', 'Pipeline Config', 'Preview Envs', 'Secret Mgmt', 'Rollback Control']
            },
            'default': {
                title: 'Nexora Product',
                desc: 'Select a product to view details.',
                features: ['High Performance', 'Secure', 'Scalable', 'User Friendly']
            }
        };

        const productId = params.get('product') || 'default';
        const data = productData[productId] || productData['default'];

        pTitle.textContent = data.title;
        document.getElementById('p-desc').textContent = data.desc;
        document.title = `${data.title} | NEXORA Suite`;

        const featureContainer = document.getElementById('p-features');
        if (featureContainer && data.features) {
            featureContainer.innerHTML = data.features.map(f => `
                <div class="feature-item">
                    <span class="material-symbols-outlined" style="color: var(--blue);">check_circle</span>
                    <h3>${f}</h3>
                    <p>Experience the power of ${f} in your daily workflow.</p>
                </div>
            `).join('');
        }

        // Sticky Nav Active State on Scroll
        const sections = document.querySelectorAll('.content-section');
        const navLinks = document.querySelectorAll('.side-link');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= (sectionTop - 150)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').includes(current)) {
                    link.classList.add('active');
                }
            });
        });
    }

});
