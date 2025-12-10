import { getAnimals } from './model.js';
import { startDelivery, retryFailedDeliveries, getDeliveryProgress, isDeliveryInProgress } from './controller.js';

let refreshInterval;

export function render() {
  const animals = getAnimals();
  const container = document.getElementById('animals');
  const progressElement = document.getElementById('progress');
  const progressInfo = getDeliveryProgress();
  
  container.innerHTML = '';
  
  animals.forEach(animal => {
    const card = document.createElement('div');
    card.className = 'animal-card';
    
    const emoji = {
      'Панда': '🐼',
      'Лев': '🦁',
      'Обезьяна': '🐵',
      'Жираф': '🦒',
      'Пингвин': '🐧',
      'Зебра': '🦓',
      'Кенгуру': '🦘'
    }[animal.name] || '🐾';
    
    card.innerHTML = `
      <div class="animal-name">${emoji} ${animal.name}</div>
      <div class="animal-info">
        <div><span class="animal-label">Заказ:</span> <span class="animal-value">${animal.order}</span></div>
      </div>
      <div class="status status-${animal.status}">${animal.status}</div>
    `;
    
    container.appendChild(card);
  });
  
  progressElement.value = progressInfo.delivered;
  progressElement.max = progressInfo.total;
}

export function setupDeliveryButton() {
  const startButton = document.getElementById('start-delivery');
  const retryButton = document.getElementById('retry-failed');
  
  startButton.addEventListener('click', async () => {
    if (isDeliveryInProgress()) return;
    
    startButton.disabled = true;
    startButton.textContent = 'Доставка...';
    
    refreshInterval = setInterval(render, 100);
    
    try {
      await startDelivery();
    } finally {
      clearInterval(refreshInterval);
      render();
      startButton.disabled = false;
      startButton.textContent = 'Начать доставку';
    }
  });
  
  retryButton.addEventListener('click', async () => {
    if (isDeliveryInProgress()) return;
    
    const progress = getDeliveryProgress();
    if (progress.failed === 0) return;
    
    retryButton.disabled = true;
    retryButton.textContent = 'Повтор...';
    
    refreshInterval = setInterval(render, 100);
    
    try {
      await retryFailedDeliveries();
    } finally {
      clearInterval(refreshInterval);
      render();
      retryButton.disabled = false;
      retryButton.textContent = 'Повторить неудачные';
    }
  });
}