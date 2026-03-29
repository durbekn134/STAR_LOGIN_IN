const token = localStorage.getItem('token')
const user  = JSON.parse(localStorage.getItem('user'))

if (!token || !user) {
    window.location.href = './index.html'
}

const fieldLabels = {
    fullname:  "To'liq ism",
    phone:     'Telefon raqam',
    email:     'Email',
    username:  'Foydalanuvchi nomi',
    role:      'Rol',
    id:        'ID',
    createdAt: "Ro'yxatdan o'tgan sana",
    updatedAt: 'Yangilangan sana',
}

function getAvatar(user) {
    if (user.role === 'admin') return '👑'
    const avatars = ['😊','🧑','👨‍💻','🙋','🎯','⭐']
    return avatars[Math.floor(Math.random() * avatars.length)]
}

function formatValue(key, value) {
    if (!value && value !== 0) return '—'
    if (key === 'createdAt' || key === 'updatedAt') {
        const d = new Date(value)
        return isNaN(d) ? value : d.toLocaleDateString('uz-UZ', { year:'numeric', month:'long', day:'numeric' })
    }
    return String(value)
}

function renderProfile() {
    document.getElementById('profileName').textContent = user.fullname || user.username || "Noma'lum"
    document.getElementById('avatarEmoji').textContent  = getAvatar(user)
    document.getElementById('profileRole').textContent  = user.role || 'Foydalanuvchi'

    const grid = document.getElementById('infoGrid')
    const skipKeys = ['password', '__v', 'accessToken']

    let html = ''
    for (const key in user) {
        if (skipKeys.includes(key)) continue
        const label = fieldLabels[key] || key
        const value = formatValue(key, user[key])
        html += `
            <div class="info-item">
                <div class="info-label">${label}</div>
                <div class="info-value">${value}</div>
            </div>
        `
    }

    if (token) {
        const shortToken = token.substring(0, 24) + '...'
        html += `
            <div class="info-item" style="grid-column: 1 / -1">
                <div class="info-label">Access Token</div>
                <div class="info-value" style="font-size:12px; opacity:0.7">${shortToken}</div>
            </div>
        `
    }

    grid.innerHTML = html
}

function logout() {
    localStorage.clear()
    window.location.href = './index.html'
}

renderProfile()