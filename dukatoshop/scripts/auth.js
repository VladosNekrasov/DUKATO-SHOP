class Auth {
    constructor() {
        this.db = db;
        this.currentUser = null;
        this.initElements();
        this.bindEvents();
    }

    initElements() {
        // Модальное окно
        this.authModal = document.getElementById('authModal');
        this.closeModalBtn = document.querySelector('.auth-modal__close');
        
        // Формы
        this.loginForm = document.getElementById('loginForm');
        this.registerForm = document.getElementById('registerForm');
        
        // Кнопки переключения
        this.showRegisterBtn = document.getElementById('showRegister');
        this.showLoginBtn = document.getElementById('showLogin');
        
        // Кнопки отправки
        this.loginBtn = document.getElementById('loginBtn');
        this.registerBtn = document.getElementById('registerBtn');
        
        // Поля ввода
        this.loginUsername = document.getElementById('loginUsername');
        this.loginPassword = document.getElementById('loginPassword');
        this.regUsername = document.getElementById('regUsername');
        this.regEmail = document.getElementById('regEmail');
        this.regPassword = document.getElementById('regPassword');
        this.regConfirmPassword = document.getElementById('regConfirmPassword');
        
        // Ошибки
        this.loginError = document.getElementById('loginError');
        this.registerError = document.getElementById('registerError');
    }

    bindEvents() {
        // Закрытие модального окна
        this.closeModalBtn.addEventListener('click', () => this.closeModal());
        window.addEventListener('click', (e) => {
            if (e.target === this.authModal) {
                this.closeModal();
            }
        });
        
        // Переключение между формами
        this.showRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showRegisterForm();
        });
        
        this.showLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showLoginForm();
        });
        
        // Отправка форм
        this.loginBtn.addEventListener('click', () => this.handleLogin());
        this.registerBtn.addEventListener('click', () => this.handleRegister());
        
        // Обработка нажатия Enter
        this.loginPassword.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleLogin();
        });
        
        this.regConfirmPassword.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleRegister();
        });
    }

    showModal() {
        this.authModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        this.showLoginForm();
    }

    closeModal() {
        this.authModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        this.clearForms();
    }

    showLoginForm() {
        this.loginForm.classList.add('active');
        this.registerForm.classList.remove('active');
        this.clearErrors();
    }

    showRegisterForm() {
        this.registerForm.classList.add('active');
        this.loginForm.classList.remove('active');
        this.clearErrors();
    }

    clearForms() {
        this.loginUsername.value = '';
        this.loginPassword.value = '';
        this.regUsername.value = '';
        this.regEmail.value = '';
        this.regPassword.value = '';
        this.regConfirmPassword.value = '';
        this.clearErrors();
    }

    clearErrors() {
        this.loginError.textContent = '';
        this.registerError.textContent = '';
    }

    handleLogin() {
        const username = this.loginUsername.value.trim();
        const password = this.loginPassword.value.trim();
        
        if (!username || !password) {
            this.loginError.textContent = 'Пожалуйста, заполните все поля';
            return;
        }
        
        const result = this.db.validateUser(username, password);
        
        if (result.success) {
            this.currentUser = result.user;
            this.showNotification('Вы успешно вошли в систему!', 'success');
            this.closeModal();
            // Здесь можно добавить перенаправление или обновление интерфейса
        } else {
            this.loginError.textContent = result.message;
        }
    }

    handleRegister() {
        const username = this.regUsername.value.trim();
        const email = this.regEmail.value.trim();
        const password = this.regPassword.value.trim();
        const confirmPassword = this.regConfirmPassword.value.trim();
        
        // Валидация
        if (!username || !email || !password || !confirmPassword) {
            this.registerError.textContent = 'Пожалуйста, заполните все поля';
            return;
        }
        
        if (password !== confirmPassword) {
            this.registerError.textContent = 'Пароли не совпадают';
            return;
        }
        
        if (password.length < 6) {
            this.registerError.textContent = 'Пароль должен содержать минимум 6 символов';
            return;
        }
        
        if (!this.validateEmail(email)) {
            this.registerError.textContent = 'Пожалуйста, введите корректный email';
            return;
        }
        
        const newUser = {
            username,
            email,
            password,
            createdAt: new Date().toISOString()
        };
        
        const result = this.db.addUser(newUser);
        
        if (result.success) {
            this.currentUser = result.user;
            this.showNotification('Регистрация прошла успешно!', 'success');
            this.showLoginForm();
            this.loginUsername.value = username;
            this.loginPassword.value = password;
        } else {
            this.registerError.textContent = result.message;
        }
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    showNotification(message, type) {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = 'notification';
        notification.classList.add(type);
        
        setTimeout(() => {
            notification.classList.remove(type);
        }, 3000);
    }
}

const auth = new Auth();