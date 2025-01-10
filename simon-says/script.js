const easyLevel = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const mediumLevel = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'G',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
];
const hardLevel = [
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'G',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
];
const heading = document.createElement('h1');
heading.textContent = 'Simon Says';
heading.classList.add('title');
const container = document.createElement('div');
container.classList.add('container');
const keyboard = document.createElement('div');
keyboard.classList.add('keyboard');
const startButton = document.createElement('button');
startButton.classList.add('button');
startButton.textContent = 'Start';
const newGameButton = document.createElement('button');
newGameButton.classList.add('button');
newGameButton.textContent = 'New game';
const repeatButton = document.createElement('button');
repeatButton.classList.add('button');
repeatButton.textContent = 'Repeat the sequence';
const levelsDiv = document.createElement('div');
levelsDiv.classList.add('levels');
const easyInput = document.createElement('input');
easyInput.type = 'radio';
easyInput.id = 'easy-level';
easyInput.value = 'easy';
easyInput.checked = true;
easyInput.name = 'level';
const easyLabel = document.createElement('label');
easyLabel.setAttribute('for', 'easy-level');
easyLabel.textContent = 'Easy';
const mediumInput = document.createElement('input');
mediumInput.type = 'radio';
mediumInput.id = 'medium-level';
mediumInput.value = 'medium';
mediumInput.name = 'level';
const mediumLabel = document.createElement('label');
mediumLabel.setAttribute('for', 'medium-level');
mediumLabel.textContent = 'Medium';
const hardInput = document.createElement('input');
hardInput.type = 'radio';
hardInput.id = 'hard-level';
hardInput.value = 'hard';
hardInput.name = 'level';
const hardLabel = document.createElement('label');
hardLabel.setAttribute('for', 'hard-level');
hardLabel.textContent = 'Hard';
const roundHeading = document.createElement('h3');
roundHeading.classList.add('round');
roundHeading.textContent = 'Round:';
const roundNumber = document.createElement('span');
roundNumber.textContent = '1';
const textKeys = document.createElement('div');
textKeys.classList.add('text');
const inputkeys = document.createElement('span');
inputkeys.textContent = 'ABS';
// add elements in DOM
container.appendChild(startButton);
container.appendChild(newGameButton);
container.appendChild(repeatButton);
container.appendChild(levelsDiv);
container.appendChild(roundHeading);
container.appendChild(textKeys);
container.appendChild(keyboard);
levelsDiv.appendChild(easyInput);
levelsDiv.appendChild(easyLabel);
levelsDiv.appendChild(mediumInput);
levelsDiv.appendChild(mediumLabel);
levelsDiv.appendChild(hardInput);
levelsDiv.appendChild(hardLabel);
roundHeading.appendChild(roundNumber);
textKeys.appendChild(inputkeys);
document.body.prepend(container);
document.body.prepend(heading);
// random order keys in keyboard
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let randomIndex = Math.floor(Math.random() * (i + 1));
    let k = array[i];
    array[i] = array[randomIndex];
    array[randomIndex] = k;
  }
  return array;
}
shuffle(easyLevel);
// create keyboard
function createkeyboard(level) {
  keyboard.innerHTML = '';
  let keys;
  switch (level) {
    case 'easy':
      keys = shuffle(easyLevel);
      break;
    case 'medium':
      keys = shuffle(mediumLevel);
      break;
    case 'hard':
      keys = shuffle(hardLevel);
      break;
  }

  for (let i = 0; i < keys.length; i++) {
    const key = document.createElement('button');
    key.classList.add('key');
    key.textContent = keys[i];
    keyboard.appendChild(key);
  }
}
// load web easy level down
createkeyboard('easy');
// change levels
levelsDiv.addEventListener('change', (event) => {
  createkeyboard(event.target.value);
});
