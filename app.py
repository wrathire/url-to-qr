from flask import Flask, request, send_file, render_template
import qrcode
import io
import os

app = Flask(__name__)

# Route to serve the main HTML page
@app.route('/')
def index():
    # This will serve the index.html file we created
    return render_template('index.html')

# API Route to generate the QR Code
@app.route('/generate-qr', methods=['POST'])
def generate_qr():
    # Get the URL from the front-end request
    data = request.get_json()
    url = data.get('url', '')
    
    if not url:
        return {"error": "No URL provided"}, 400

    try:
        
        qr_img = qrcode.make(url)
        
        
        buffer = io.BytesIO()
        qr_img.save(buffer, 'PNG')
        buffer.seek(0)
        
        
        return send_file(buffer, mimetype='image/png')
        
    except Exception as e:
        print(f"Error during QR code generation: {e}")
        return {"error": "Failed to generate QR code"}, 500

if __name__ == '__main__':
    
    app.run(debug=True)