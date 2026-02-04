const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');
const mainGif = document.getElementById('main-gif');

// 1. When the "No" button is hovered (or touched)
noBtn.addEventListener('mouseover', () => {
    // Calculate random positions
    // We subtract the button width/height so it stays inside the screen
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = 'absolute';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// 2. When the "Yes" button is clicked
yesBtn.addEventListener('click', () => {
    question.innerHTML = "Yay! See you on the 14th! 😘";
    mainGif.src = "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExeWdoZThvZG4zajNoYTRtYzc1MmZvY3Fqd2ljbzU0czhsamxhcWJlMyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/VEYHP7oZMTYtPq2aGd/giphy.gif"; // Happy GIF
    
    // Hide the No button
    noBtn.style.display = 'none';
    yesBtn.style.display = 'none';
});
