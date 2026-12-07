const descriptions = {
  name: ['Имя и фамилия', 'В сочетании с открытыми профилями имя может помочь составить более персонализированное обращение. Не публикуйте лишние сведения о себе.'],
  email: ['Электронная почта', 'Адрес почты может использоваться для нежелательных рассылок и фишинговых сообщений. Проверяйте адрес отправителя и не открывайте сомнительные вложения.'],
  phone: ['Номер телефона', 'Телефон может стать каналом для спама и попыток социальной инженерии. Не сообщайте по звонку коды подтверждения.'],
  location: ['Город или адрес', 'Информация о местоположении может раскрыть привычные места и повлиять на личную безопасность. Не публикуйте точный адрес и геометки в открытом доступе.'],
  birthday: ['Дата рождения', 'Дата рождения иногда используется как часть проверочных сведений. Не размещайте её публично и не используйте как пароль.'],
  interests: ['Интересы и увлечения', 'Интересы позволяют делать сообщения более убедительными и персонализированными. Осторожно относитесь к неожиданным предложениям на знакомые темы.']
};
const weights = {name:10,email:20,phone:22,location:20,birthday:12,interests:10};
const params = new URLSearchParams(window.location.search);
const selected = (params.get('categories') || '').split(',').filter(key => descriptions[key]);
const score = Math.min(100, selected.reduce((sum,key) => sum + weights[key], 0));
document.getElementById('score').textContent = score;
const status = score >= 60 ? 'Повышенный уровень открытости' : score >= 30 ? 'Умеренный уровень открытости' : score > 0 ? 'Низкий уровень открытости' : 'Минимум выбранных категорий';
document.getElementById('score-status').textContent = status;
document.getElementById('score-ring').style.borderColor = score >= 60 ? '#e5b3a5' : score >= 30 ? '#e4d1a1' : '#a9cdb6';
const details = document.getElementById('risk-details');
if (!selected.length) {
  details.innerHTML = '<div class="empty-result">Вы не выбрали ни одной категории. Это тоже полезный результат: чем меньше сведений раскрывается без необходимости, тем лучше для приватности.</div>';
} else {
  details.innerHTML = selected.map(key => `<article class="risk-detail"><span class="tag">ВОЗМОЖНЫЙ СЦЕНАРИЙ</span><h3>${descriptions[key][0]}</h3><p>${descriptions[key][1]}</p></article>`).join('');
}
