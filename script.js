const CLOUD_NAME = "daee5x4fc";
const UPLOAD_PRESET = "OmarCruz";

const fileInput = document.querySelector('#fileInput');
const btnUpload = document.querySelector('#btnUpload');
const statusLabel = document.querySelector('#statusLabel');
const imagePreview = document.querySelector('#imagePreview');
const resultContainer = document.querySelector('#resultContainer');

fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            imagePreview.style.display = 'block';
            btnUpload.disabled = false;
        };
        reader.readAsDataURL(file);
    }
});

btnUpload.addEventListener('click', () => {
    const file = fileInput.files[0];
    if (!file) return;

    btnUpload.disabled = true;
    statusLabel.innerText = "Subiendo imagen...";
    statusLabel.classList.add('loading');
    resultContainer.classList.add('hidden');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', UPLOAD_PRESET);

    fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Error en la respuesta del servidor");
        }
        return response.json();
    })
    .then(data => {
        statusLabel.innerText = "¡Carga completada!";
        statusLabel.classList.remove('loading');
        
        resultContainer.classList.remove('hidden');
        document.querySelector('#resultUrl').href = data.secure_url;
        document.querySelector('#resultUrl').innerText = data.secure_url;
        
        const finalImg = document.createElement('img');
        finalImg.src = data.secure_url;
        document.querySelector('#finalImageContainer').innerHTML = '';
        document.querySelector('#finalImageContainer').appendChild(finalImg);
    })
    .catch(error => {
        console.error("Error detectado:", error);
        statusLabel.innerText = "Error al subir la imagen. Intenta de nuevo.";
        statusLabel.classList.remove('loading');
        btnUpload.disabled = false;
    });

});
