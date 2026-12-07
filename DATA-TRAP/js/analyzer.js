// Обрабатываем только выбранные категории. Никакие введённые личные сведения не запрашиваются.
const form = document.getElementById('risk-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!document.getElementById('consent').checked) return;
  const selected = [...form.querySelectorAll('input[name="data"]:checked')].map(input => input.value);
  // Передаём в адрес результата только короткие технические метки категорий.
  const params = new URLSearchParams();
  if (selected.length) params.set('categories', selected.join(','));
  window.location.href = `result.html${params.toString() ? '?' + params.toString() : ''}`;
});
