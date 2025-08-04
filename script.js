const form = document.querySelector(".form");
form.addEventListener("submit", (event) => {
  // Предотвращает действие браузера по умолчанию. В данном случае — отправку формы
  // https://learn.javascript.ru/default-browser-action
  event.preventDefault();
fetch(`https://polinashneider.space/user`, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': 'Bearer: Katsiaryna0212'
    },
    body: JSON.stringify({
      "name": document.querySelector('#name').value,
      "secondName": document.querySelector('#secondName').value,
      "phone": document.querySelector('#phone').value,
      "email": document.querySelector('#email').value,
      "agree": document.querySelector('#agree').checked
    }),
})
.then(result => {
  if (result.ok) {
    form.reset();
    alert('Ваши данные отправлены!');
  } else {
    alert('ОШИБКА: данные не отправлены!')
  }
})
.catch(error => {
  console.log(error);
})
  // Здесь твой код
});
