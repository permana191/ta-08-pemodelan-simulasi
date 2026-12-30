from flask import Flask, render_template, jsonify
import json
import os

app = Flask(__name__, template_folder='templates', static_folder='static')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/model')
def api_model():
    model_path = os.path.join(os.path.dirname(__file__), 'model', 'euler_model.json')
    if os.path.exists(model_path):
        with open(model_path, 'r', encoding='utf-8') as f:
            return jsonify(json.load(f))
    return jsonify({'error': 'model not found'}), 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)
