class Database {
    constructor() {
        this.dbName = 'db.json';
        this.data = {
            users: []
        };
        this.loadDatabase();
    }

    loadDatabase() {
        try {
            const savedData = localStorage.getItem(this.dbName);
            if (savedData) {
                this.data = JSON.parse(savedData);
            } else {
                this.saveDatabase();
            }
        } catch (e) {
            console.error('Error loading database:', e);
            this.saveDatabase();
        }
    }

    saveDatabase() {
        try {
            localStorage.setItem(this.dbName, JSON.stringify(this.data));
        } catch (e) {
            console.error('Error saving database:', e);
        }
    }

    getUserByUsername(username) {
        return this.data.users.find(user => user.username === username);
    }

    getUserByEmail(email) {
        return this.data.users.find(user => user.email === email);
    }

    addUser(user) {
        if (this.getUserByUsername(user.username)) {
            return { success: false, message: 'Пользователь с таким логином уже существует' };
        }
        
        if (this.getUserByEmail(user.email)) {
            return { success: false, message: 'Пользователь с таким email уже существует' };
        }
        
        this.data.users.push(user);
        this.saveDatabase();
        return { success: true, user };
    }

    validateUser(username, password) {
        const user = this.getUserByUsername(username);
        if (!user) {
            return { success: false, message: 'Пользователь с таким логином не найден' };
        }
        
        if (user.password !== password) {
            return { success: false, message: 'Неверный пароль' };
        }
        
        return { success: true, user };
    }
}

const db = new Database();