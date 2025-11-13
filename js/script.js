const form = document.getElementById('generate-form');
const qr = document.getElementById('qrcode');

const onGenerateSubmit = (e) => {
    e.preventDefault();

    document.getElementById("result-section").style.display = "block";

    clearUI();

    const url = document.getElementById('url').value;
    const size = document.getElementById('size').value;


    if (url === ''){
        alert('Please enter a URL')
    }
    else{
        showSpinner();

        setTimeout(() => {
            hideSpinner();

            generateQRCode(url, size);

            setTimeout(() => {
                const saveUrl = qr.querySelector('img').src;
                createSaveBtn(saveUrl);
            }, 50);
        }, 1000);
    }
};

const generateQRCode = (url, size) => {
    new QRCode('qrcode', {
        text: url,
        width: size,
        height: size,
        correctLevel: QRCode.CorrectLevel.L 
    });
};


const showSpinner = () => {
    document.getElementById('spinner').style.display = 'block';
};

const hideSpinner = () => {
    document.getElementById('spinner').style.display = 'none';
};

 
const clearUI = () => {
    qr.innerHTML = '';
    const saveLink = document.getElementById('save-link');
    if(saveLink)
        saveLink.remove();
};

const createSaveBtn = (saveUrl) => {
    const link = document.createElement('a');
    link.id = 'save-link';
    link.style.display = 'inline-block';
    link.style.backgroundColor = '#333';
    link.style.color = '#fff';
    link.style.padding = '10px';
    link.style.fontSize = '1rem';
    link.style.border = '1px solid #ccc';
    link.style.borderRadius = '6px';
    link.style.textAlign = 'center';
    link.style.width = '100%';
    link.style.cursor = 'pointer';
    link.style.textDecoration = 'none'; // link altı çizgi olmasın
    link.style.transition = '0.3s';
    link.addEventListener('mouseenter', () => {
        link.style.backgroundColor = '#555';
    });
    link.addEventListener('mouseleave', () => {
        link.style.backgroundColor = '#333';
    });
    link.href = saveUrl;
    link.download = 'qrcode';
    link.innerHTML = 'Save Image'
    document.getElementById('generated').appendChild(link);
};

hideSpinner();

form.addEventListener('submit', onGenerateSubmit);