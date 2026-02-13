from flask import Flask, send_file, request, jsonify
import os

app = Flask(__name__)

# Serve the main HTML file
@app.route('/')
def index():
    return send_file('index.html')

# Serve CSS
@app.route('/style.css')
def css():
    return send_file('style.css')

# Serve JS
@app.route('/script.js')
def js():
    return send_file('script.js')

# Serve images
@app.route('/images/<filename>')
def serve_image(filename):
    return send_file(f'images/{filename}')

# API endpoint for contact form
@app.route('/contact', methods=['POST'])
def contact():
    try:
        data = request.json
        name = data.get('name', '')
        email = data.get('email', '')
        subject = data.get('subject', '')
        message = data.get('message', '')
        
        if not all([name, email, subject, message]):
            return jsonify({
                'success': False,
                'message': 'Please fill in all required fields.'
            }), 400
        
        print(f"Contact form: {name} ({email}) - {subject}")
        print(f"Message: {message}")
        
        return jsonify({
            'success': True,
            'message': f'Thank you, {name}! Your message has been sent.'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': 'Server error. Please try again.'
        }), 500

if __name__ == '__main__':
    print("Cafe Bliss Website")
    print("Running on: http://localhost:5000")
    app.run(debug=True, port=5000)