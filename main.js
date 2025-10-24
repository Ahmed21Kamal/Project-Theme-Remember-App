let toggleBtn = document.getElementById('toggleBtn');
let body = document.querySelector('body');

// ✅ أول ما الصفحة تفتح، نقرأ المود المحفوظ
let savedMode = localStorage.getItem('mode');
if (savedMode) {
    body.classList.add(savedMode);
}

// ✅ لما نضغط على الزر
toggleBtn.onclick = function() {
    if (body.classList.contains('dark')) {
        body.classList.remove('dark');
        body.classList.add('light');
        localStorage.setItem('mode', 'light');
    } else {
        body.classList.remove('light');
        body.classList.add('dark');
        localStorage.setItem('mode', 'dark');
    }
};

