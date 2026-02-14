// ハンバーガーメニュー
let ham = document.querySelector(".ham");/* 最初に出てきたclass名を反映 */
let nav = document.getElementById("nav");/* id付与の場合 */
ham.addEventListener("click", function () {
  ham.classList.toggle("active");
  nav.classList.toggle("active");
});

nav.addEventListener("click", function () {
  this.classList.remove("active");
  ham.classList.remove("active");
});


// Scrollで下からふわっと
// window.addEventListener("scroll", function () {
//   const scrElement = document.querySelector(".scrElement");/* クラス名を取得 */
//   const triggerPosition = window.innerHeight * 0.5;
//   let rect = scrElement.getBoundingClientRect().top;/* 要素の表示位置を取得(topからどれだけ離れているか) */

//   if (rect <= triggerPosition) {
//     scrElement.classList.add("show");
//   }
// });

// const scr = window.scrollY; /* Y値取得 */
// const height = window.innerHeight;/* ウィンドウ高さ取得 */
// const position = window.pageYOffset;/* 現在のScroll位置を取得 */



// 幅800px以下　data-aos-delay="000"をnone
let w = window.innerWidth;
if (w <= 800) {
  let elms = document.querySelectorAll('[data-aos-delay]')
  elms.forEach(function (elm) {
    elm.removeAttribute('data-aos-delay');
  });
} else {
  if (w >= 800) {
    elm.setAttribute('data-aos-delay');
  }
}


