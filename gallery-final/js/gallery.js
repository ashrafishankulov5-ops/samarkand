/* Доступная фотогалерея.
   - mouseover и focus: картинка и подпись миниатюры появляются в блоке #image;
   - mouseleave и blur: блок возвращается к исходному виду;
   - load: всем миниатюрам добавляется tabindex, чтобы до них можно было дойти клавишей Tab. */

function upDate(previewPic) {
  console.log("upDate: " + previewPic.alt);

  var image = document.getElementById("image");
  image.textContent = previewPic.alt;                              // текст рамки = alt миниатюры
  image.style.backgroundImage = "url('" + previewPic.src + "')";   // фон рамки = картинка миниатюры
}

function unDo() {
  console.log("unDo: возвращаем исходный вид");

  var image = document.getElementById("image");
  image.style.backgroundImage = "none";                            // исходный фон из CSS: без картинки
  image.textContent = "Наведите курсор на миниатюру или выберите её клавишей Tab, чтобы увидеть её здесь";
}

/* 9. Новая функция: её вызывает слушатель onload у тега body */
function addTabFocus() {
  // 9.1. Проверяем, что событие load сработало
  console.log("Страница загружена: добавляем tabindex миниатюрам");

  var images = document.querySelectorAll(".preview");

  // 9.2. Цикл for перебирает все миниатюры
  for (var i = 0; i < images.length; i++) {
    // 9.3. tabindex="0" ставит картинку в обычный порядок обхода клавишей Tab
    images[i].setAttribute("tabindex", "0");
  }

  console.log("tabindex добавлен: " + images.length + " изображений");
}
