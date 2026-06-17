const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const year = document.querySelector("#year");
const courseButtons = document.querySelectorAll(".course-item");
const courseTitle = document.querySelector("#course-title");
const courseDescription = document.querySelector("#course-description");

const courseContent = {
  "course-1": {
    title: "資料科學入門",
    description:
      "協助同學建立資料整理、探索、視覺化與基礎分析的觀念，並理解資料科學在醫藥健康領域中的應用方式。"
  },
  "course-2": {
    title: "生醫訊號分析",
    description:
      "從實際訊號資料出發，練習資料前處理、特徵擷取、模式辨識與結果解讀。"
  },
  "course-3": {
    title: "智慧醫療專題",
    description:
      "歡迎對資料科學、生醫訊號分析、健康資料應用、智慧醫療學程或跨領域研究有興趣的同學一起討論題目。"
  }
};

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

courseButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCourse = courseContent[button.dataset.course];

    courseButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    courseTitle.textContent = selectedCourse.title;
    courseDescription.textContent = selectedCourse.description;
  });
});
