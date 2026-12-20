// Форма записи: собирает сообщение и открывает WhatsApp садика.
(function () {
  var PHONE = '77007779822'; // WhatsApp для записи из Instagram садика
  var form = document.getElementById('visitForm');
  var error = form.querySelector('.form__error');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var age = form.elements.age.value.trim();
    if (!name || !age) {
      error.hidden = false;
      (name ? form.elements.age : form.elements.name).focus();
      return;
    }
    error.hidden = true;
    var text =
      'Здравствуйте! Хочу записаться на экскурсию в BalaSiti.\n' +
      'Меня зовут: ' + name + '\n' +
      'Возраст ребёнка: ' + age + '\n' +
      'Филиал: ' + form.elements.branch.value;
    window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });

  var strip = document.querySelector('.strip');
  document.querySelectorAll('.arrow').forEach(function (b) {
    b.addEventListener('click', function () {
      strip.scrollBy({ left: Number(b.dataset.dir) * strip.clientWidth * 0.8, behavior: 'smooth' });
    });
  });

  window.addEventListener('load', function () { document.body.classList.remove('preload'); });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
