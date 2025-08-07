const yesBtn = document.querySelector('.yes-btn');
const noBtn = document.querySelector('.no-btn');
const questionContainer = document.querySelector('.question-container');
const resultContainer = document.querySelector('.result-container');
const videoScreen = document.querySelector('.video-fullscreen');
const video = document.getElementById('love-video');

yesBtn.addEventListener('click', () => {
  questionContainer.classList.add('hidden');
  videoScreen.classList.remove('hidden');
  video.play();

  video.onended = () => {
    videoScreen.classList.add('hidden');
    resultContainer.classList.remove('hidden');
  };
});

// Move the "No" button randomly (crush can't click it!)
noBtn.addEventListener('touchstart', moveNo);
noBtn.addEventListener('mouseover', moveNo);

function moveNo() {
  const maxX = window.innerWidth - 100;
  const maxY = window.innerHeight - 50;
  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.position = 'absolute';
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
}
