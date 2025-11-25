// Плавная прокрутка для ссылок навигации
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Закрываем мобильное меню после клика
            const nav = document.querySelector('.nav');
            const mobileToggle = document.querySelector('.mobile-menu-toggle');
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        }
    });
});

// Обработка элементов с data-target
document.querySelectorAll('[data-target]').forEach(trigger => {
    trigger.addEventListener('click', function(e) {
        const selector = this.getAttribute('data-target');
        if (!selector) {
            return;
        }
        const target = document.querySelector(selector);
        if (target) {
            e.preventDefault();
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Мобильное меню
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('.nav');

if (mobileMenuToggle && nav) {
    mobileMenuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        this.classList.toggle('active');
    });

    // Закрытие меню при клике вне его
    document.addEventListener('click', function(e) {
        if (!nav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            nav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });
}

// Обработка формы обратной связи
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const honeyField = document.getElementById('website');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Получаем данные формы
        const formData = new FormData(contactForm);
        const name = formData.get('name').trim();
        const phone = formData.get('phone').trim();
        const email = formData.get('email').trim();
        const message = formData.get('message').trim();

        // Валидация
        if (!name || !phone || !message) {
            showFormMessage('Пожалуйста, заполните все обязательные поля', 'error');
            return;
        }

        // Валидация телефона (базовая)
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(phone)) {
            showFormMessage('Пожалуйста, введите корректный номер телефона', 'error');
            return;
        }

        if (honeyField && honeyField.value.trim() !== '') {
            showFormMessage('Мы приняли вашу заявку', 'success');
            contactForm.reset();
            return;
        }

        // Валидация email (если указан)
        if (email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormMessage('Пожалуйста, введите корректный email адрес', 'error');
                return;
            }
        }

        const payload = {
            name,
            phone,
            email,
            message
        };

        showFormMessage('Отправляем сообщение...', 'success');

        fetch('https://formsubmit.co/ajax/info@geos-nsk.ru', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Ошибка отправки формы');
                }
                return response.json();
            })
            .then(() => {
                showFormMessage('Спасибо! Ваша заявка отправлена, мы скоро свяжемся с вами.', 'success');
                contactForm.reset();
                setTimeout(() => hideFormMessage(), 5000);
            })
            .catch(() => {
                showFormMessage('Не удалось отправить сообщение. Попробуйте ещё раз позже или свяжитесь по телефону.', 'error');
            });
    });
}

// Функция для отображения сообщения формы
function showFormMessage(message, type) {
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Прокрутка к сообщению
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Функция для скрытия сообщения формы
function hideFormMessage() {
    if (formMessage) {
        formMessage.style.display = 'none';
        formMessage.className = 'form-message';
    }
}

// Анимация появления элементов при прокрутке
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Применяем анимацию к карточкам услуг и портфолио
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .feature-item, .pricing-card');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
});

// Изменение стиля header при прокрутке
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Маска для телефона (базовая)
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value[0] === '8') {
                value = '7' + value.slice(1);
            }
            if (value[0] !== '7') {
                value = '7' + value;
            }
        }
        // Форматирование: +7 (XXX) XXX-XX-XX
        let formattedValue = '+7';
        if (value.length > 1) {
            formattedValue += ' (' + value.slice(1, 4);
        }
        if (value.length >= 4) {
            formattedValue += ') ' + value.slice(4, 7);
        }
        if (value.length >= 7) {
            formattedValue += '-' + value.slice(7, 9);
        }
        if (value.length >= 9) {
            formattedValue += '-' + value.slice(9, 11);
        }
        e.target.value = formattedValue;
    });
}

// Калькулятор стоимости
const calculatorForm = document.getElementById('calculatorForm');
if (calculatorForm) {
    const serviceCheckboxes = calculatorForm.querySelectorAll('.service-checkbox');
    const areaInput = document.getElementById('areaSize');
    const complexitySelect = document.getElementById('complexity');
    const deadlineSelect = document.getElementById('deadline');
    const totalElement = document.getElementById('calculatorTotal');
    const selectedList = document.getElementById('selectedServicesList');
    const breakdownList = document.getElementById('calculatorBreakdown');
    const resetButton = document.getElementById('calculatorReset');

    const priceMap = {
        topographic: {
            label: 'Топографическая съемка',
            basePrice: 15000,
            includedArea: 1,
            extraPerHectare: 3000,
            minArea: 0.5
        },
        cadastral: {
            label: 'Кадастровые работы',
            basePrice: 8000
        },
        layout: {
            label: 'Разбивочные работы',
            basePrice: 6000
        },
        executive: {
            label: 'Исполнительная съемка',
            basePrice: 7000
        },
        support: {
            label: 'Геодезическое сопровождение строительства',
            basePrice: 12000
        }
    };

    const formatPrice = (value) => {
        const rounded = Math.max(0, Math.round(value / 100) * 100);
        return `${new Intl.NumberFormat('ru-RU').format(rounded)} ₽`;
    };

    const highlightSelectedOptions = () => {
        serviceCheckboxes.forEach(checkbox => {
            const option = checkbox.closest('.service-option');
            if (option) {
                option.classList.toggle('selected', checkbox.checked);
            }
        });
    };

    const updateCalculator = () => {
        let subtotal = 0;
        const selectedServices = [];
        const breakdownItems = [];

        serviceCheckboxes.forEach(checkbox => {
            if (!checkbox.checked) {
                return;
            }

            const config = priceMap[checkbox.value];
            if (!config) {
                return;
            }

            let servicePrice = config.basePrice;
            let description = '';

            if (checkbox.value === 'topographic') {
                const areaValue = Math.max(config.minArea, parseFloat(areaInput.value) || config.includedArea);
                const additionalArea = Math.max(0, areaValue - config.includedArea);
                servicePrice += additionalArea * config.extraPerHectare;
                description = `(${areaValue.toFixed(1)} га)`;
            }

            subtotal += servicePrice;
            selectedServices.push(config.label);
            breakdownItems.push(`${config.label} — ${formatPrice(servicePrice)} ${description}`.trim());
        });

        highlightSelectedOptions();

        if (selectedServices.length === 0) {
            if (totalElement) {
                totalElement.textContent = '0 ₽';
            }
            if (selectedList) {
                selectedList.innerHTML = '<li class="empty">Выберите хотя бы одну услугу</li>';
            }
            if (breakdownList) {
                breakdownList.innerHTML = '<li class="empty">Подберите услуги, чтобы увидеть детали расчета</li>';
            }
            return;
        }

        const complexityMultiplier = complexitySelect ? (parseFloat(complexitySelect.value) || 1) : 1;
        const deadlineMultiplier = deadlineSelect ? (parseFloat(deadlineSelect.value) || 1) : 1;
        const complexityLabel = complexitySelect ? complexitySelect.options[complexitySelect.selectedIndex].text : '';
        const deadlineLabel = deadlineSelect ? deadlineSelect.options[deadlineSelect.selectedIndex].text : '';

        const total = subtotal * complexityMultiplier * deadlineMultiplier;

        if (totalElement) {
            totalElement.textContent = formatPrice(total);
        }

        if (selectedList) {
            selectedList.innerHTML = selectedServices.map(service => `<li>${service}</li>`).join('');
        }

        if (breakdownList) {
            const extraInfo = [];
            if (complexityLabel) {
                extraInfo.push(`Сложность: ${complexityLabel}`);
            }
            if (deadlineLabel) {
                extraInfo.push(`Срок выполнения: ${deadlineLabel}`);
            }
            breakdownList.innerHTML = [...breakdownItems, ...extraInfo].map(item => `<li>${item}</li>`).join('');
        }
    };

    serviceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateCalculator);
    });

    [areaInput, complexitySelect, deadlineSelect].forEach(input => {
        if (!input) {
            return;
        }
        const eventName = input.tagName.toLowerCase() === 'select' ? 'change' : 'input';
        input.addEventListener(eventName, updateCalculator);
    });

    if (resetButton) {
        resetButton.addEventListener('click', () => {
            serviceCheckboxes.forEach(checkbox => {
                checkbox.checked = false;
            });
            if (areaInput) {
                areaInput.value = 1;
            }
            if (complexitySelect) {
                complexitySelect.value = '1';
            }
            if (deadlineSelect) {
                deadlineSelect.value = '1';
            }
            updateCalculator();
        });
    }

    updateCalculator();
}

// FAQ Accordion
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Закрываем все остальные элементы
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Переключаем текущий элемент
                if (isActive) {
                    item.classList.remove('active');
                } else {
                    item.classList.add('active');
                }
            });
        }
    });
});
