export default class Collapse {
  constructor(element) {
    this.element = element;
    this.header = element.querySelector('.collapse__header');
    this.content = element.querySelector('.content');
    this.isOpen = false;
    

    this.content.style.maxHeight = '0px';
    this.content.style.overflow = 'hidden';
    this.content.style.transition = 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease';
    this.content.style.opacity = '0'

    this.header.addEventListener('click', () => this.toggle());
  }



  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }
    open() {
    this.content.style.maxHeight = this.content.scrollHeight + 'px';
    this.content.style.opacity = '1';
    this.isOpen = true;
    this.element.classList.add('is-open'); 
    }

    close() {
      this.content.style.maxHeight = '0px';
      this.content.style.opacity = '0';
      this.isOpen = false;
      this.element.classList.remove('is-open');
    }
  }
