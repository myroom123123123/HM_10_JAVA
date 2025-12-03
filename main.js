const colorButton = document.getElementById('colorButton');

colorButton.addEventListener('click', function() {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = randomColor;
});

const textInput = document.getElementById('textInput');
const textList = document.getElementById('textList');

textInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        const text = textInput.value.trim();
        
        if (text !== '') {
            const listItem = document.createElement('li');
            listItem.textContent = text;
            textList.appendChild(listItem);
            textInput.value = '';
        }
    }
});

const hoverImage = document.getElementById('hoverImage');

const originalImage = 'img/1.jpg';
const hoverImageSrc = 'img/2.webp';

hoverImage.addEventListener('mouseenter', function() {
    hoverImage.src = hoverImageSrc;
});

hoverImage.addEventListener('mouseleave', function() {
    hoverImage.src = originalImage;
});