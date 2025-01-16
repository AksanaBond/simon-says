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
newGameButton.style.display = 'none';
const repeatButton = document.createElement('button');
repeatButton.classList.add('button');
repeatButton.textContent = 'Repeat the sequence';
repeatButton.style.display = 'none';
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
roundHeading.classList.add('round-heading');
roundHeading.textContent = 'Round:';
const roundNumber = document.createElement('span');
roundNumber.classList.add('round');
roundNumber.textContent = '1';
const congratulation = document.createElement('h2');
congratulation.textContent = 'COOL!';
congratulation.classList.add('congratulation');
congratulation.style.display = 'none';
const roundCongratulation = document.createElement('div');
roundCongratulation.classList.add('wrapper');
const textKeys = document.createElement('div');
textKeys.classList.add('text');
const inputkeys = document.createElement('span');
inputkeys.classList.add('inputsequence');

// add elements in DOM
container.appendChild(startButton);
container.appendChild(newGameButton);
container.appendChild(repeatButton);
container.appendChild(levelsDiv);
container.appendChild(roundCongratulation);
roundCongratulation.appendChild(roundHeading);
roundCongratulation.appendChild(congratulation);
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
    key.setAttribute('data-name', keys[i]);
    keyboard.appendChild(key);
  }
}
// load web easy level down
createkeyboard('easy');
// change levels
levelsDiv.addEventListener('change', (event) => {
  createkeyboard(event.target.value);
  const keysOnkeyboard = document.querySelectorAll('.key');
  // disable keys
  keysOnkeyboard.forEach((re) => re.classList.add('disable'));
});
//random generate sequence
let sequence = [];

let isRepeatButton = true;

function generateSequence(level, round) {
  sequence = [];
  let symbolsFromLevel;
  switch (level) {
    case 'easy':
      symbolsFromLevel = easyLevel;
      break;
    case 'medium':
      symbolsFromLevel = mediumLevel;
      break;
    case 'hard':
      symbolsFromLevel = hardLevel;
      break;
  }
  const symbolsLength = round * 2;
  for (let i = 0; i < symbolsLength; i++) {
    const randomIndex = Math.floor(Math.random() * symbolsFromLevel.length);
    sequence.push(symbolsFromLevel[randomIndex]);
  }
  console.log(sequence);
  return sequence;
}
// display sequence
async function displaySequence(sequence) {
  const keys = document.querySelectorAll('.key');
  const buttons = document.querySelectorAll('.button');

  // disable keys
  keys.forEach((key) => key.classList.add('disable'));
  // disable buttons
  buttons.forEach((button) => (button.disabled = true));

  for (let i = 0; i < sequence.length; i++) {
    const keyToHighlight = [...keys].find(
      (key) => key.textContent == sequence[i],
    );

    if (keyToHighlight) {
      keyToHighlight.classList.add('hightlight');
      await delay(400); // pause 0.4
      keyToHighlight.classList.remove('hightlight');
      await delay(200); // pause between highlight
    }
  }

  // Делаем кнопки активными после показа последовательности
  keys.forEach((key) => key.classList.remove('disable'));
  buttons.forEach((button) => (button.disabled = false));
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// start the game
const levels = document.querySelectorAll('input[type="radio"]');
startButton.addEventListener('click', async () => {
  startButton.style.display = 'none';
  newGameButton.style.display = 'inline';
  repeatButton.style.display = 'inline';
  const round = 1;
  const level = document.querySelector('input[name="level"]:checked').value;
  [...levels].forEach((ev) => {
    ev.disabled = true;
  });
  const sequence = generateSequence(level, round);
  await displaySequence(sequence);
});
// input sequence virtual keyboard
let userSequence = [];
keyboard.addEventListener('click', (event) => {
  if (event.target.classList.contains('key') && !event.target.disabled) {
    const key = event.target;
    key.classList.add('input-hightlight');
    setTimeout(() => key.classList.remove('input-hightlight'), 200);
    inputkeys.textContent += key.textContent;
    userSequence.push(key.textContent);
    ckeckAnswer();
  }
});
// input sequence physical keyboard
let keyPressed = false; // флаг для определения нажата или нет уже клавиатура
document.addEventListener('keydown', (event) => {
  const buttonKey = document.querySelector('.key');

  if (
    !keyPressed &&
    !buttonKey.classList.contains('disable') &&
    event.key?.length <= 1
  ) {
    keyPressed = true;
    const key = event.key.toUpperCase(); // Привести  к верхнему регистру

    const keys = document.querySelectorAll('.key');
    const keyOnVirtualKeyboard = [...keys].find(
      // ПОИСК СИМВОЛА НА ВИРТУАЛЬНОЙ КЛАВИАТУРЕ
      (symbol) => symbol.textContent == key,
    );
    if (keyOnVirtualKeyboard && !keyOnVirtualKeyboard.disabled) {
      keyOnVirtualKeyboard.classList.add('input-hightlight');
      setTimeout(
        () => keyOnVirtualKeyboard.classList.remove('input-hightlight'),
        100,
      );
      inputkeys.textContent += keyOnVirtualKeyboard.textContent;
      userSequence.push(key);
      ckeckAnswer();
    }
    document.addEventListener(
      'keyup',
      () => {
        keyPressed = false;
      },
      { once: true },
    );
  }
});
// checkAnswer
function ckeckAnswer() {
  for (let i = 0; i < userSequence.length; i++) {
    if (userSequence[i] != sequence[i]) {
      congratulation.textContent = 'ERROR';
      congratulation.style.display = 'block';
      const keysOnkeyboard = document.querySelectorAll('.key');
      // disable keys
      keysOnkeyboard.forEach((re) => re.classList.add('disable'));
      return;
    }
  }
  if (userSequence.length === sequence.length && round < 5) {
    congratulation.textContent = 'COOL!';
    congratulation.style.display = 'block';
    repeatButton.textContent = 'Next';
    repeatButton.disabled = false;
    isRepeatButton = false;
    sequence = [];
    userSequence = [];
    const keysOnkeyboard = document.querySelectorAll('.key');
    // disable keys
    keysOnkeyboard.forEach((re) => re.classList.add('disable'));
  }
  if (userSequence.length === sequence.length && round == 5) {
    congratulation.style.display = 'block';
    congratulation.textContent = 'Congratulations! You won!';
    repeatButton.disabled = true;
    [...levels].forEach((ev) => {
      ev.disabled = true;
    });
    const keysOnkeyboard = document.querySelectorAll('.key');
    // disable keys
    keysOnkeyboard.forEach((re) => re.classList.add('disable'));
    sequence = [];
    userSequence = [];
  }
}
// next round
let round = 1;
repeatButton.addEventListener('click', async () => {
  if (isRepeatButton) {
    // repeat
    inputkeys.textContent = '';
    userSequence = [];
    congratulation.style.display = 'none';
    await displaySequence(sequence);
    repeatButton.disabled = true;
  } else {
    // next
    round++;
    roundNumber.textContent = round;
    repeatButton.textContent = 'Repeat the sequence';
    isRepeatButton = true;
    inputkeys.textContent = '';
    congratulation.style.display = 'none';
    const level = document.querySelector('input[name="level"]:checked').value;
    generateSequence(level, round);
    await displaySequence(sequence);
  }
});
// newGameButton
newGameButton.addEventListener('click', () => {
  round = 1;
  roundNumber.textContent = round;
  repeatButton.textContent = 'Repeat the sequence';
  isRepeatButton = true;
  inputkeys.textContent = '';
  congratulation.style.display = 'none';
  startButton.style.display = 'inline';
  newGameButton.style.display = 'none';
  repeatButton.style.display = 'none';
  [...levels].forEach((ev) => {
    ev.disabled = false;
  });
});
const keysOnkeyboard = document.querySelectorAll('.key');
// disable keys
keysOnkeyboard.forEach((re) => re.classList.add('disable'));
