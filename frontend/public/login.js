// login.js
const API_BASE_URL = "http://localhost:8081/api/members";

// 공통 통신 함수 (코드 중복 줄이기)
async function request(path, data) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response;
}

async function handleRegister() {
    const memberData = {
        userId: document.getElementById('regUserId').value,
        password: document.getElementById('regPassword').value,
        name: document.getElementById('regName').value
    };

    if (!memberData.userId || !memberData.password || !memberData.name) {
        alert("모든 항목을 입력해주세요.");
        return;
    }

    try {
        const response = await request('/register', memberData);
        if (response.ok) {
            alert("회원가입 성공!");
            // 가입 후 입력창 비우기
            document.getElementById('regUserId').value = "";
            document.getElementById('regPassword').value = "";
            document.getElementById('regName').value = "";
        } else {
            const msg = await response.text();
            alert("가입 실패: " + msg);
        }
    } catch (error) {
        alert("서버와 연결할 수 없습니다.");
    }
}

async function handleLogin() {
    const loginData = {
        userId: document.getElementById('userId').value,
        password: document.getElementById('password').value
    };

    try {
        const response = await request('/login', loginData);
        if (response.ok) {
            const user = await response.json();
            alert(`${user.name}님, 환영합니다!`);
        } else {
            alert("아이디 또는 비밀번호가 틀렸습니다.");
        }
    } catch (error) {
        alert("서버 연결 실패!");
    }
}
}