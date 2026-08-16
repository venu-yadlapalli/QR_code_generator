// Step 1: Select HTML elements using DOM element IDs
const qrInput = document.getElementById('qr-input');
const inputLabel = document.getElementById('input-label');
const inputPrefix = document.getElementById('input-prefix');
const generateBtn = document.getElementById('generate-btn');
const clearBtn = document.getElementById('clear-btn');
const downloadBtn = document.getElementById('download-btn');
const errorMsg = document.getElementById('error-msg');

const emptyState = document.getElementById('empty-state');
const qrcodeWrapper = document.getElementById('qrcode-wrapper');
const qrcodeContainer = document.getElementById('qrcode');
const downloadBox = document.getElementById('download-box');

const tabUrl = document.getElementById('tab-url');
const tabText = document.getElementById('tab-text');

// Track active mode ('url' or 'text')
let activeMode = 'url';
let qrcodeObj = null;

// Step 2: Tab Switching Logic
tabUrl.addEventListener('click', function () {
  activeMode = 'url';
  tabUrl.classList.add('active');
  tabText.classList.remove('active');
  inputLabel.innerText = 'Enter Website URL';
  inputPrefix.innerText = 'https://';
  qrInput.placeholder = 'google.com or enter URL';
  errorMsg.innerText = '';
});

tabText.addEventListener('click', function () {
  activeMode = 'text';
  tabText.classList.add('active');
  tabUrl.classList.remove('active');
  inputLabel.innerText = 'Enter Plain Text';
  inputPrefix.innerText = 'txt';
  qrInput.placeholder = 'Type your message or notes here...';
  errorMsg.innerText = '';
});

// Step 3: Function to generate QR Code
function generateQRCode() {
  let text = qrInput.value.trim();

  // Validation: Check if input is empty
  if (text === '') {
    errorMsg.innerText = 'Please enter text or a URL first!';
    return;
  }

  // If in URL mode, ensure URL has http:// or https:// prefix
  if (activeMode === 'url') {
    if (!text.startsWith('http://') && !text.startsWith('https://')) {
      text = 'https://' + text;
    }
  }

  // Clear error message and previous QR code
  errorMsg.innerText = '';
  qrcodeContainer.innerHTML = '';

  // Generate QR code image using QRCode.js library
  qrcodeObj = new QRCode(qrcodeContainer, {
    text: text,            // Web link or text to encode
    width: 180,            // QR Code width in pixels
    height: 180,           // QR Code height in pixels
    colorDark: '#000000',  // Dot color
    colorLight: '#ffffff', // Background color
    correctLevel: QRCode.CorrectLevel.H // High error correction
  });

  // Show QR code display & download button, hide empty state placeholder
  emptyState.classList.add('hidden');
  qrcodeWrapper.classList.remove('hidden');
  downloadBox.classList.remove('hidden');
}

// Step 4: Function to download QR code image
function downloadQRCode() {
  const imgElement = qrcodeContainer.querySelector('img');
  const canvasElement = qrcodeContainer.querySelector('canvas');

  let imageSrc = '';
  if (imgElement && imgElement.src) {
    imageSrc = imgElement.src;
  } else if (canvasElement) {
    imageSrc = canvasElement.toDataURL('image/png');
  }

  if (!imageSrc) return;

  // Create temporary invisible link to trigger image download
  const downloadLink = document.createElement('a');
  downloadLink.href = imageSrc;
  downloadLink.download = 'qrcode.png';
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
}

// Step 5: Function to clear input and reset state
function clearAll() {
  qrInput.value = '';
  qrcodeContainer.innerHTML = '';
  errorMsg.innerText = '';

  // Hide QR code display & download button, show empty state
  qrcodeWrapper.classList.add('hidden');
  downloadBox.classList.add('hidden');
  emptyState.classList.remove('hidden');
  qrInput.focus();
}

// Step 6: Add Event Listeners
generateBtn.addEventListener('click', generateQRCode);
clearBtn.addEventListener('click', clearAll);
downloadBtn.addEventListener('click', downloadQRCode);

// Allow generating when user presses Enter key in input field
qrInput.addEventListener('keypress', function (event) {
  if (event.key === 'Enter') {
    generateQRCode();
  }
});
