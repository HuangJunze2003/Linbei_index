// 卡片拖拽系统
function initCards() {
  const cards = document.querySelectorAll('.card');
  const isMobile = window.innerWidth <= 768;

  if (isMobile) return; // 移动端不启用拖拽

  cards.forEach(card => {
    const cardId = card.dataset.card;

    // 从 localStorage 恢复位置
    const savedPos = localStorage.getItem(`card-${cardId}`);
    if (savedPos) {
      const { left, top } = JSON.parse(savedPos);
      card.style.left = left;
      card.style.top = top;
    }

    // 拖拽开始
    card.addEventListener('mousedown', startDrag);
  });

  let draggedCard = null;
  let offsetX = 0;
  let offsetY = 0;

  function startDrag(e) {
    if (e.target.closest('a, button, img')) return; // 不拖拽交互元素

    draggedCard = this;
    const rect = draggedCard.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    draggedCard.classList.add('dragging');
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', stopDrag);
  }

  function drag(e) {
    if (!draggedCard) return;

    const x = e.clientX - offsetX;
    const y = e.clientY - offsetY;

    draggedCard.style.left = `${x}px`;
    draggedCard.style.top = `${y}px`;
  }

  function stopDrag() {
    if (!draggedCard) return;

    draggedCard.classList.remove('dragging');

    // 保存位置
    const cardId = draggedCard.dataset.card;
    const pos = {
      left: draggedCard.style.left,
      top: draggedCard.style.top
    };
    localStorage.setItem(`card-${cardId}`, JSON.stringify(pos));

    draggedCard = null;
    document.removeEventListener('mousemove', drag);
    document.removeEventListener('mouseup', stopDrag);
  }
}
