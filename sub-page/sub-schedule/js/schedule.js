const overlay = document.querySelector('.classinformCard');
const openBtns = document.querySelectorAll('.classCard .btnInner');
const closeBtn = document.querySelector('.classinformCard .topBox .btnInner');

// 카드 클릭 → 오버레이 열기
openBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

// 닫기 버튼 클릭
closeBtn.addEventListener('click', () => {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
});

// 배경 클릭 시 닫기
overlay.addEventListener('click', e => {
  if (e.target === overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
});

const informCard = document.querySelector('.classinformCard');

function checkMobile() {
  if (window.innerWidth <= 768) {
    informCard.classList.add('active');
  } else {
    informCard.classList.remove('active');
  }
}

checkMobile();
window.addEventListener('resize', checkMobile);