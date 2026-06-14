document.addEventListener("DOMContentLoaded", () => {
    const App = {
        init() {
            this.initMobileMenu();
            this.initContactForm();
            this.initLazyLoading();
            this.initModals();
            this.initStepsObserver();
            this.initTestimonialSlider();
            this.initCatalogFilter();
            this.initPerformanceOptimizations();
        },

        initMobileMenu() {
            const btn = document.getElementById('mobile-menu-button');
            const menu = document.getElementById('mobile-menu');
            if (!btn || !menu) return;

            btn.addEventListener('click', () => menu.classList.toggle('hidden'));
            menu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => menu.classList.add('hidden'));
            });
        },

        initContactForm() {
            const form = document.getElementById('contact-form');
            if (!form) return;

            form.addEventListener('submit', async (e) => {
                e.preventDefault();

                const submitButton = form.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;

                try {
                    submitButton.disabled = true;
                    submitButton.textContent = 'Отправляем...';

                    const formData = new FormData(form);
                    const data = {
                        name: formData.get('name'),
                        phone: formData.get('phone'),
                        comment: formData.get('comment')
                    };

                    // Валидация данных
                    if (!data.name || !data.phone) {
                        throw new Error('Пожалуйста, заполните обязательные поля');
                    }

                    // Отправка данных через API
                    const response = await this.sendContactForm(data);

                    if (response.success) {
                        this.showNotification('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
                        form.reset();
                    } else {
                        throw new Error(response.message || 'Ошибка отправки');
                    }

                } catch (error) {
                    this.showNotification(error.message || 'Произошла ошибка при отправке. Пожалуйста, попробуйте позже.', 'error');
                } finally {
                    submitButton.disabled = false;
                    submitButton.textContent = originalText;
                }
            });
        },

        async sendContactForm(data) {
            try {
                // Инициализация EmailJS
                emailjs.init({
                    publicKey: "Q0N1x93pxr7q5XgTF", // Замените на ваш Public Key
                });

                // Параметры для отправки email
                const templateParams = {
                    name: data.name,
                    phone: data.phone,
                    comment: data.comment || 'Комментарий не указан',
                    date: new Date().toLocaleDateString('ru-RU'),
                    time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
                    to_email: 'aranbel@mail.ru', // Email получателя
                    reply_to: 'aranbel@mail.ru'
                };

                // Отправка email через EmailJS
                const response = await emailjs.send(
                    'service_bok9ybt', // Замените на ваш Service ID
                    'template_3rg8ovr', // Замените на ваш Template ID
                    templateParams
                );

                console.log('EMAIL SENT!', response.status, response.text);
                return {
                    success: true,
                    message: 'Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.'
                };

            } catch (error) {
                console.error('FAILED...', error);
                return {
                    success: false,
                    message: 'Ошибка при отправке заявки. Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.'
                };
            }
        },

        initLazyLoading(container = document) {
            const lazyImages = container.querySelectorAll('img[data-src]');

            if ('IntersectionObserver' in window) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            const src = img.dataset.src;

                            // Создаем новое изображение для предзагрузки
                            const newImg = new Image();
                            newImg.onload = () => {
                                img.src = src;
                                img.removeAttribute('data-src');
                                img.classList.add('lazy-loaded');
                            };
                            newImg.src = src;

                            observer.unobserve(img);
                        }
                    });
                }, {
                    rootMargin: "0px 0px 300px 0px",
                    threshold: 0.01
                });

                lazyImages.forEach(img => observer.observe(img));
            } else {
                // Fallback для старых браузеров
                lazyImages.forEach(img => {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                });
            }
        },

        initModals() {
            document.querySelectorAll('[data-modal-target]').forEach(trigger => {
                trigger.addEventListener('click', () => {
                    const modalId = trigger.dataset.modalTarget;
                    if (!modalId) return;

                    const modal = document.getElementById(modalId);
                    if (modal) {
                        modal.classList.add('active');
                        this.initLazyLoading(modal);
                        document.documentElement.classList.add('no-scroll');
                    }
                });
            });

            document.querySelectorAll('.modal-close, .modal').forEach(el => {
                el.addEventListener('click', (e) => {
                    if (e.target === el) {
                        const modal = el.closest('.modal');
                        modal.classList.remove('active');
                        document.documentElement.classList.remove('no-scroll');
                    }
                });
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === "Escape") {
                    document.querySelectorAll('.modal.active').forEach(modal => {
                        modal.classList.remove('active');
                        document.documentElement.classList.remove('no-scroll');
                    });
                }
            });
        },

        initStepsObserver() {
            const stepsContent = document.querySelector('.steps-content');
            if (stepsContent && 'IntersectionObserver' in window) {
                const steps = stepsContent.querySelectorAll('.step');
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        entry.target.classList.toggle('is-active', entry.isIntersecting);
                    });
                }, {
                    root: null,
                    rootMargin: "-45% 0px -45% 0px",
                    threshold: 0.1
                });

                steps.forEach(step => observer.observe(step));
            }
        },

        initTestimonialSlider() {
            const slider = document.getElementById('testimonial-slider');
            const prevBtn = document.getElementById('testimonial-prev');
            const nextBtn = document.getElementById('testimonial-next');

            if (!slider || !prevBtn || !nextBtn) return;

            const testimonials = [
                {
                    img: 'attached_assets/otzyvydetskaja_1750948380838_1750949890774.webp',
                    text: "Заказывали светлые римские шторы в детскую. Хотелось, чтобы в комнате было светло, но без прямых солнечных лучей. Получилось очень нежно и уютно, мы довольны!",
                    author: 'Анна, г. Лида'
                },
                {
                    img: 'attached_assets/otzyvydiennoch_1750948354770_1750949890774.webp',
                    text: "Установили шторы 'день-ночь' на кухню. Очень практично: и светло, и можно скрыться от соседей. Мастер приехал вечером, как и договаривались, все сделал быстро и чисто.",
                    author: 'Виктор, г. Гродно'
                },
                {
                    img: 'attached_assets/otzyvyvanna_1750948324035_1750949890774.webp',
                    text: "У нас ванная комната с большим окном и видом на сад. Деревянные жалюзи вписались идеально! Создают атмосферу спа, не боятся влажности. Спасибо за нестандартное решение!",
                    author: 'Елена и Сергей, г. Лида'
                },
                {
                    img: 'attached_assets/panoramoknootyzvy_1750948137937_1750949890774.webp',
                    text: 'Спасибо за помощь с оформлением панорамного окна в зале. Было сложно подобрать что-то элегантное и не громоздкое. Результат превзошел все ожидания, комната преобразилась!',
                    author: 'Марина, г. Гродно'
                },
                {
                    img: 'attached_assets/officeshtoryotzyvy_1750948094884_1750949890774.webp',
                    text: 'Заказывали шторы для всего офиса, больше 10 окон. Справились очень быстро, буквально за несколько дней. Выглядит стильно и профессионально. Отличная работа!',
                    author: 'Андрей, г. Лида'
                }
            ];

            const totalSlides = testimonials.length;
            const slides = [...testimonials, ...testimonials, ...testimonials];

            slides.forEach(item => {
                const slide = document.createElement('div');
                slide.className = 'testimonial-slide p-2';
                slide.innerHTML = `
                    <div class="card testimonial-card h-full flex flex-col overflow-hidden">
                        <img data-src="${item.img}" alt="Отзыв от ${item.author}" class="lazy w-full h-56 object-cover">
                        <div class="p-6 flex flex-col flex-grow">
                            <p class="text-slate-600 italic flex-grow">"${item.text}"</p>
                            <p class="mt-4 font-bold text-right">- ${item.author}</p>
                        </div>
                    </div>
                `;
                slider.appendChild(slide);
            });

            this.initLazyLoading(slider);

            let currentIndex = totalSlides;
            let isMoving = false;

            const updateSlider = (withTransition = true) => {
                if (!slider.querySelector('.testimonial-slide')) return;
                const slideWidth = slider.querySelector('.testimonial-slide').offsetWidth;
                slider.style.transition = withTransition ? 'transform 0.5s ease-in-out' : 'none';
                slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
            };

            const moveSlider = (direction) => {
                if (isMoving) return;
                isMoving = true;
                currentIndex += direction;
                updateSlider();
            };

            nextBtn.addEventListener('click', () => moveSlider(1));
            prevBtn.addEventListener('click', () => moveSlider(-1));

            slider.addEventListener('transitionend', () => {
                isMoving = false;
                if (currentIndex >= totalSlides * 2) {
                    currentIndex = totalSlides;
                    updateSlider(false);
                }
                if (currentIndex <= totalSlides - 1) {
                    currentIndex = totalSlides * 2 - 1;
                    updateSlider(false);
                }
            });

            let resizeTimer;
            window.addEventListener('resize', () => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(() => updateSlider(false), 100);
            });

            setTimeout(() => updateSlider(false), 0);
        },

        initCatalogFilter() {
            const filtersContainer = document.getElementById('catalog-filters');
            const catalogItems = document.querySelectorAll('#catalog-grid .catalog-item');
            const loadMoreButton = document.getElementById('load-more-button');
            const loadMoreContainer = document.getElementById('load-more-container');

            if (!filtersContainer || !catalogItems.length || !loadMoreButton) return;

            const itemsToShowInitially = 3;
            let currentFilter = 'all';

            const applyFilterAndPagination = () => {
                const visibleItems = [];

                catalogItems.forEach(item => {
                    const itemCategory = item.dataset.category;
                    if (currentFilter === 'all' || itemCategory === currentFilter) {
                        item.classList.remove('hidden');
                        visibleItems.push(item);
                    } else {
                        item.classList.add('hidden');
                    }
                });

                visibleItems.forEach((item, index) => {
                    if (index >= itemsToShowInitially) {
                        item.classList.add('hidden');
                    }
                });

                if (visibleItems.length > itemsToShowInitially) {
                    loadMoreContainer.classList.remove('hidden');
                } else {
                    loadMoreContainer.classList.add('hidden');
                }
            };

            filtersContainer.addEventListener('click', (e) => {
                if (e.target.tagName !== 'BUTTON') return;

                filtersContainer.querySelector('.active').classList.remove('active');
                e.target.classList.add('active');
                currentFilter = e.target.dataset.filter;
                applyFilterAndPagination();
            });

            loadMoreButton.addEventListener('click', () => {
                catalogItems.forEach(item => {
                    const itemCategory = item.dataset.category;
                    if (currentFilter === 'all' || itemCategory === currentFilter) {
                        item.classList.remove('hidden');
                    }
                });
                loadMoreContainer.classList.add('hidden');
            });

            applyFilterAndPagination();
        },

        showNotification(message, type = 'info') {
            // Создаём элемент уведомления
            const notification = document.createElement('div');
            notification.className = `notification fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300 ${
                type === 'success' ? 'bg-green-500 text-white' : 
                type === 'error' ? 'bg-red-500 text-white' : 
                'bg-blue-500 text-white'
            }`;
            notification.innerHTML = `
                <div class="flex items-center justify-between">
                    <span>${message}</span>
                    <button class="ml-4 text-white hover:text-gray-200 text-xl" onclick="this.parentElement.parentElement.remove()">×</button>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Показываем уведомление
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);
            
            // Автоматически скрываем через 5 секунд
            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => notification.remove(), 300);
            }, 5000);
        },

        initPerformanceOptimizations() {
            // Предзагрузка критических изображений
            const criticalImages = [
                'attached_assets/homefotoinherosection_1750948584527_1750949890773.webp',
                'attached_assets/katalogdennoch_1750948532471_1750949890773.webp',
                'attached_assets/katalogblackout_1750948510282_1750949890773.webp'
            ];

            criticalImages.forEach(src => {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.as = 'image';
                link.href = src;
                document.head.appendChild(link);
            });

            // Оптимизация прокрутки
            let ticking = false;
            const scrollHandler = () => {
                if (!ticking) {
                    requestAnimationFrame(() => {
                        // Здесь можно добавить логику для прокрутки
                        ticking = false;
                    });
                    ticking = true;
                }
            };

            window.addEventListener('scroll', scrollHandler, { passive: true });
        }
    };

    App.init();
});