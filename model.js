const animals = [
  { id: 1, name: 'Панда', order: 'бамбук', status: 'ожидает' },
  { id: 2, name: 'Лев', order: 'мясо', status: 'ожидает' },
  { id: 3, name: 'Обезьяна', order: 'бананы', status: 'ожидает' },
  { id: 4, name: 'Жираф', order: 'листья', status: 'ожидает' },
  { id: 5, name: 'Пингвин', order: 'рыба', status: 'ожидает' },
  { id: 6, name: 'Зебра', order: 'трава', status: 'ожидает' },
  { id: 7, name: 'Кенгуру', order: 'зерно', status: 'ожидает' }
];

export function getAnimals() {
  return animals;
}

export function updateStatus(id, status) {
  const animal = animals.find(a => a.id === id);
  if (animal) {
    animal.status = status;
    return true;
  }
  return false;
}