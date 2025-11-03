// Select DOM Elements
const galleryItems = document.querySelectorAll('.thumb img, .thumb video');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxVideo = document.getElementById('lightbox-video');
const downloadBtn = document.getElementById('download-btn');
const closeBtn = document.querySelector('.close-lightbox');
const nextBtn = document.querySelector('.lightbox-next');
const prevBtn = document.querySelector('.lightbox-prev');
const uploadArea = document.querySelector('.upload-area');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const fileInput = document.getElementById('file-input');

// Initialize the current index
let currentIndex = 0;

// Function to display media in the lightbox
function showMedia(index) {
    const item = galleryItems[index];
    const src = item.getAttribute('src');

    currentIndex = index;

    // Show Image or Video based on the media type
    if (item.tagName === 'IMG') {
        lightboxImg.src = src;
        lightboxImg.style.display = 'block';
        lightboxVideo.style.display = 'none';
        lightboxVideo.pause();
    } else if (item.tagName === 'VIDEO') {
        lightboxVideo.src = src;
        lightboxVideo.style.display = 'block';
        lightboxImg.style.display = 'none';
    }

    // Set the download link and file name
    downloadBtn.href = src;
    const fileName = src.split('/').pop();
    downloadBtn.setAttribute('download', fileName);

    // Show the lightbox
    lightbox.style.display = 'flex';
}

// Event Listener for clicking on gallery items
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        showMedia(index);
    });
});

// Close the lightbox
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
    lightboxVideo.pause();
    lightboxVideo.currentTime = 0;
});

// Navigate to next media
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    showMedia(currentIndex);
});

// Navigate to previous media
prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    showMedia(currentIndex);
});

// Handle Form Submission and Progress Bar for Upload
function uploadFile(file) {
    const formData = new FormData();
    formData.append('file', file);  // Assuming single file upload

    const xhr = new XMLHttpRequest();

    xhr.upload.onprogress = function(event) {
        if (event.lengthComputable) {
            const percentComplete = (event.loaded / event.total) * 100;
            progressBar.style.width = `${percentComplete}%`;
        }
    };

    xhr.onload = function() {
        window.location.reload();  // Refresh gallery to show newly uploaded media
        progressContainer.style.display = 'none';  // Hide progress bar
    };

    xhr.open('POST', '/'); // Your backend route
    xhr.send(formData);

    progressContainer.style.display = 'flex'; // Show progress bar during upload
}

// Handle Drag-and-Drop functionality
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragging'); // Add feedback on drag
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragging'); // Remove feedback when dragging leaves
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragging'); // Remove feedback on drop

    const files = e.dataTransfer.files;
    if (files.length > 0) {
        uploadFile(files[0]);  // Upload the first file from the drop
    }
});

// Trigger file input click when upload area is clicked
function triggerFileInput() {
    fileInput.click();
}

// Handle file selection from input
fileInput.addEventListener('change', (e) => {
    const files = e.target.files;
    if (files.length > 0) {
        uploadFile(files[0]);  // Upload the selected file
    }
});

// Event listener to clear the progress bar and hide it
document.getElementById('upload-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const formData = new FormData(this);
    const xhr = new XMLHttpRequest();

    xhr.upload.onprogress = function(event) {
        if (event.lengthComputable) {
            const percentComplete = (event.loaded / event.total) * 100;
            progressBar.style.width = `${percentComplete}%`;
        }
    };

    xhr.onload = function() {
        window.location.reload();  // Refresh gallery to show newly uploaded media
        progressContainer.style.display = 'none';  // Hide progress bar
    };

    xhr.open('POST', '/');  // Your backend route
    xhr.send(formData);

    progressContainer.style.display = 'flex';  // Show progress bar during upload
});

// Handle form submission
document.getElementById('upload-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(this);
    const xhr = new XMLHttpRequest();

    xhr.upload.onprogress = function(event) {
        if (event.lengthComputable) {
            const percentComplete = (event.loaded / event.total) * 100;
            progressBar.style.width = `${percentComplete}%`;
        }
    };

    xhr.onload = function() {
        window.location.reload();  // Refresh gallery
        progressContainer.style.display = 'none'; // Hide progress bar
    };

    xhr.open('POST', '/');  // Your backend route
    xhr.send(formData);

    progressContainer.style.display = 'flex';
      // Show progress bar during upload
});
