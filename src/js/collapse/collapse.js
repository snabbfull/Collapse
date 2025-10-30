export default class Collapse {
  constructor(container) {
    // Находим все элементы контейнера
    this.container = container;
    this.collapseContainer = this.container.querySelector('.collaps-container');
    this.collapseText = this.container.querySelector('.text');

    // Привязываем метод к контексту класса
    this.collapseVisible = this.collapseVisible.bind(this);

    // Вешаем обработчик событий
    this.collapseContainer.addEventListener('click', this.collapseVisible);
  }

  collapseVisible() {
    this.collapseText.classList.toggle('visible');
  }
}
