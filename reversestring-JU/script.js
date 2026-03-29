const input = document.getElementById('inputText');
const button = document.getElementById('reverseBtn');
const result = document.getElementById('result');

function reverseString(str) {
    return str.split('').reverse().join('');
}

function handleReverse() {
    const value = input.value.trim();

    if (value === '') {
        result.textContent = '';
        return;
    }

    const reversed = reverseString(value);
    result.textContent = reversed;
}

button.addEventListener('click', handleReverse);

// Optional UX improvement: allow Enter key
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleReverse();
    }
});