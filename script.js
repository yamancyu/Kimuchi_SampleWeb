document.addEventListener("DOMContentLoaded", () => {
  // GSAP ScrollTrigger の初期化
  gsap.registerPlugin(ScrollTrigger);

  // 1. ファーストビュー：静かで贅沢なふわっとしたフェードイン
  gsap.from(".js-split", {
    y: 40,
    opacity: 0,
    duration: 1.4,
    stagger: 0.2,
    ease: "power3.out"
  });

  gsap.from(".js-fade", {
    opacity: 0,
    duration: 1.2,
    delay: 0.6,
    ease: "power2.out"
  });

  // 2. スクロールに合わせたなめらかな登場アニメーション
  const slideUpElements = document.querySelectorAll(".js-slide-up");
  slideUpElements.forEach((el) => {
    gsap.from(el, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    });
  });

  // 3. アコーディオンFAQ
  const faqRows = document.querySelectorAll(".faq-row");
  faqRows.forEach((row) => {
    const head = row.querySelector(".faq-head");
    const body = row.querySelector(".faq-body");

    head.addEventListener("click", () => {
      const isActive = row.classList.contains("active");

      // 全て閉じる
      faqRows.forEach((r) => {
        r.classList.remove("active");
        r.querySelector(".faq-body").style.maxHeight = null;
      });

      // クリックした箇所のみ開く
      if (!isActive) {
        row.classList.add("active");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });
});
