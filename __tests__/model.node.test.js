import assert from 'node:assert';
import { getAnimals, updateStatus } from '../model.js';

console.log('Тест: getAnimals возвращает массив животных');
const list = getAnimals();
assert(Array.isArray(list), 'getAnimals должен возвращать массив');
assert(list.length > 0, 'Массив животных не должен быть пустым');
console.log('✔ getAnimals работает корректно');

console.log('Тест: updateStatus меняет статус животного');
updateStatus(1, 'в пути');
const panda = getAnimals().find((a) => a.id === 1);
assert(panda.status === 'в пути', 'updateStatus должен менять статус');
console.log('✔ updateStatus работает корректно');

console.log('Все тесты для model.js прошли успешно!');
