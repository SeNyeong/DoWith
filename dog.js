// dog.js (최종 수정본)

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.removeItem("theme");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }

  // --- 이미지 확대 팝업 (라이트박스) ---
  const modal = document.getElementById("image-modal");
  const modalImg = document.getElementById("expanded-image");
  const closeBtn = document.querySelector(".close-btn");

  // 이미지 클릭 이벤트
  document.querySelectorAll(".gallery-item img").forEach((img) => {
    img.addEventListener("click", function () {
      // 1. 모달에 'show' 클래스 추가 (CSS에서 flex로 보임)
      modal.classList.add("show");
      // 2. 이미지 주소 연결
      modalImg.src = this.src;
    });
  });

  // 닫기 버튼 클릭
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("show");
    });
  }

  // 배경 클릭 시 닫기
  if (modal) {
    modal.addEventListener("click", (event) => {
      // 이미지가 아닌 검은 배경을 눌렀을 때만 닫기
      if (event.target === modal) {
        modal.classList.remove("show");
      }
    });
  }
});
