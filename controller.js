import { getAnimals, updateStatus } from './model.js';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function deliverFood(animal) {
  try {
    updateStatus(animal.id, 'в пути');
    const deliveryTime = 1000 + Math.random() * 4000;
    await delay(deliveryTime);
    
    if (Math.random() < 0.1) {
      throw new Error('Ошибка доставки');
    }
    
    updateStatus(animal.id, 'доставлено');
    return { success: true, animalId: animal.id };
  } catch (error) {
    updateStatus(animal.id, 'ошибка');
    return { success: false, animalId: animal.id };
  }
}

let deliveryInProgress = false;

export async function startDelivery() {
  if (deliveryInProgress) return;
  
  const animals = getAnimals();
  deliveryInProgress = true;
  
  const deliveryPromises = animals.map(animal => deliverFood(animal));
  await Promise.allSettled(deliveryPromises);
  
  deliveryInProgress = false;
}

export async function retryFailedDeliveries() {
  if (deliveryInProgress) return;
  
  const animals = getAnimals();
  const failedAnimals = animals.filter(a => a.status === 'ошибка');
  if (failedAnimals.length === 0) return;
  
  deliveryInProgress = true;
  
  const retryPromises = failedAnimals.map(animal => deliverFood(animal));
  await Promise.allSettled(retryPromises);
  
  deliveryInProgress = false;
}

export function getDeliveryProgress() {
  const animals = getAnimals();
  const total = animals.length;
  const delivered = animals.filter(a => a.status === 'доставлено').length;
  const failed = animals.filter(a => a.status === 'ошибка').length;
  
  return {
    total,
    delivered,
    failed,
    progress: total > 0 ? (delivered / total) : 0
  };
}

export function isDeliveryInProgress() {
  return deliveryInProgress;
}