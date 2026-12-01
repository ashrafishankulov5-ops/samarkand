/* Интерактивная фотогалерея.
   При наведении мыши на миниатюру её картинка и подпись (alt) появляются
   в большом блоке с id="image"; когда мышь уходит, блок возвращается к исходному виду. */

function upDate(previewPic) {
  // 3.1. Проверяем, что событие срабатывает
  console.log("Событие mouseover сработало");

  // 3.2. Смотрим, какие данные несёт миниатюра: подпись и адрес картинки
  console.log("alt: " + previewPic.alt);
  console.log("src: " + previewPic.src);

  var image = document.getElementById("image");

  // 3.3. Текст блока #image становится подписью миниатюры
  image.textContent = previewPic.alt;

  // 3.5. Фоном блока #image становится картинка миниатюры
  image.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  console.log("Событие mouseout сработало: возвращаем исходный вид");

  var image = document.getElementById("image");

  // 4.1. Возвращаем исходный фон: background-image: url('')
  image.style.backgroundImage = "url('')";

  // 4.2. Возвращаем исходный текст
  image.textContent = "Наведите курсор на изображение ниже, чтобы отобразить его здесь";
}
