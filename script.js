// Referencias a elementos
const rRange = document.getElementById('rangeR');
const gRange = document.getElementById('rangeG');
const bRange = document.getElementById('rangeB');
const rNum = document.getElementById('numR');
const gNum = document.getElementById('numG');
const bNum = document.getElementById('numB');
const colorPicker = document.getElementById('colorPicker');
const colorDisplay = document.getElementById('colorDisplay');
const hexText = document.getElementById('hexText');
const rgbText = document.getElementById('rgbText');

function updateColor(r, g, b) {
    // Asegurar que los valores sean enteros y estén en rango 0-255
    r = Math.floor(Math.max(0, Math.min(255, r)));
    g = Math.floor(Math.max(0, Math.min(255, g)));
    b = Math.floor(Math.max(0, Math.min(255, b)));

    const rgb = `rgb(${r}, ${g}, ${b})`;
    const hex = "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
    
    // Actualizar visualizador y textos
    colorDisplay.style.backgroundColor = rgb;
    hexText.innerText = hex;
    rgbText.innerText = rgb;
    colorPicker.value = hex;

    // Sincronizar controles numéricos y sliders
    rRange.value = r; rNum.value = r;
    gRange.value = g; gNum.value = g;
    bRange.value = b; bNum.value = b;
}

// Escuchar cambios en sliders y números
[rRange, gRange, bRange, rNum, gNum, bNum].forEach(input => {
    input.addEventListener('input', () => {
        updateColor(rNum.value, gNum.value, bNum.value);
    });
});

// Escuchar cambios en el Color Picker
colorPicker.addEventListener('input', (e) => {
    const hex = e.target.value;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    updateColor(r, g, b);
});

// Iniciar con el color por defecto
updateColor(127, 127, 127);