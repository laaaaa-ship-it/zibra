import assert from 'node:assert';
import { animals, updateStatus } from '../model.js';
import { deliverFood, deliverAll } from '../controller.js';

async function testDeliverFood() {
  const testAnimal = {
    id: 99, name: 'Тест', order: 'еда', status: 'ожидает',
  };
  animals.push(testAnimal);
  const result = await deliverFood(testAnimal);
  assert(['доставлено', 'ошибка'].includes(result), 'deliverFood должен вернуть корректный статус');
  assert(['доставлено', 'ошибка'].includes(testAnimal.status), 'Статус животного должен обновиться');
  console.log('✔ deliverFood работает корректно');
}

async function testDeliverAll() {
  animals.forEach((a) => updateStatus(a.id, 'ожидает'));
  const results = await deliverAll(animals);
  assert(Array.isArray(results), 'deliverAll должен вернуть массив');
  assert(results.length === animals.length, 'Должно быть столько результатов, сколько животных');
  console.log('✔ deliverAll работает корректно');
}

(async () => {
  await testDeliverFood();
  await testDeliverAll();
  console.log('Все тесты для доставки прошли успешно!');
})();
