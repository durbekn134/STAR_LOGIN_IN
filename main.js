const API = 'https://zuhr-star-back-new-production.up.railway.app/api'

const form      = document.getElementById('loginForm')
const result    = document.getElementById('result')
const btnText   = document.querySelector('.btn-text')
const btnLoader = document.querySelector('.btn-loader')
const btnLogin  = document.querySelector('.btn-login')

function togglePassword() {
    const pwInput = document.getElementById('password')
    pwInput.type = pwInput.type === 'password' ? 'text' : 'password'
}

async function loginUser() {
    const phone    = document.getElementById('phone').value.trim()
    const password = document.getElementById('password').value.trim()

    if (!phone || !password) {
        showResult(false, 'Telefon va parolni kiriting!')
        return
    }

    btnLogin.disabled = true
    btnText.style.display = 'none'
    btnLoader.style.display = 'inline'
    result.innerHTML = ''

    try {
        const res  = await fetch(`${API}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, password })
        })
        const data = await res.json()

        if (data.accessToken) {
            localStorage.setItem('token', data.accessToken)
            localStorage.setItem('user', JSON.stringify(data.user))

            showResult(true, "Muvaffaqiyatli! Profilingizga o'tilmoqda...")

            setTimeout(() => {
                window.location.href = './profile.html'
            }, 800)
        } else {
            const msg = data.message || "Telefon yoki parol noto'g'ri"
            showResult(false, msg)
        }
    } catch (err) {
        showResult(false, "Server bilan bog'lanib bo'lmadi")
    } finally {
        btnLogin.disabled = false
        btnText.style.display = 'inline'
        btnLoader.style.display = 'none'
    }
}

function showResult(isSuccess, message) {
    result.innerHTML = `
        <div class="card ${isSuccess ? 'success' : 'error'}">
            <p>${isSuccess ? '✅' : '❌'} ${message}</p>
        </div>
    `
}

form.addEventListener('submit', (e) => {
    e.preventDefault()
    loginUser()
})