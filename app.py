from flask import Flask, render_template, request, redirect, url_for, flash
import os
from werkzeug.utils import secure_filename
from werkzeug.exceptions import RequestEntityTooLarge

app = Flask(__name__)
app.secret_key = 'your_secret_key'

# Set file upload limit to 100 MB
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024 * 1024  # 5 GB
 # 100 MB limit

UPLOAD_FOLDER = 'static/uploads'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.errorhandler(RequestEntityTooLarge)
def handle_large_file(e):
    flash('Total upload size exceeded. Try uploading fewer files or smaller sizes.')
    return redirect(request.url)

@app.route('/', methods=['GET', 'POST'])
def index():
    if request.method == 'POST':
        # Check if the POST request has files part
        if 'files[]' not in request.files:
            flash('No file part')
            return redirect(request.url)

        # Get the list of files
        files = request.files.getlist('files[]')

        # Iterate through each file
        for file in files:
            if file.filename == '':
                flash('No selected file')
                return redirect(request.url)

            try:
                # Secure the filename and save the file
                filename = secure_filename(file.filename)
                file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                file.save(file_path)

                flash(f'File {filename} uploaded successfully!')
            except RequestEntityTooLarge:
                flash('File is too large. Please upload files under 100 MB each.')
                return redirect(request.url)
            except Exception as e:
                flash(f'Error during file upload: {e}')
                return redirect(request.url)

    # Load and display uploaded files
    files = []
    for fname in os.listdir(UPLOAD_FOLDER):
        if fname.lower().endswith((
            '.png', '.jpg', '.jpeg', '.gif', '.bmp', '.webp',
            '.mp4', '.avi', '.mov', '.mkv',
            '.pdf', '.doc', '.docx'
        )):
            files.append({'name': fname})

    return render_template('index.html', files=files)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
