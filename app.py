from flask import Flask, request, jsonify, render_template
import re

app = Flask(__name__, template_folder='public', static_folder='public', static_url_path='')

@app.route('/')
def home():
    # index.html file serve karega
    return render_template('index.html')

@app.route('/api/analyze', methods=['POST'])
def analyze_url():
    data = request.get_json()
    url = data.get('url', '').strip()

    if not url:
        return jsonify({"error": "URL is required"}), 400

    score = 0
    reasons = []

    # 1. Insecure HTTP Check
    if url.startswith('http://'):
        score += 30
        reasons.append("Uses insecure HTTP protocol.")

    # 2. Suspicious Keywords Check
    suspicious_keywords = ['login', 'verify', 'bank', 'secure', 'update', 'free', 'giftcard', 'paypal']
    for keyword in suspicious_keywords:
        if keyword in url.lower():
            score += 25
            reasons.append(f"Contains high-risk keyword: '{keyword}'.")

    # 3. IP Address Check (Basic Pattern Matching)
    if re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url):
        score += 40
        reasons.append("Uses an IP address directly instead of a domain name.")

    if score > 100:
        score = 100

    status = "Phishing" if score >= 50 else "Safe"

    return jsonify({
        "url": url,
        "score": score,
        "reasons": reasons,
        "status": status
    })

if __name__ == '__main__':
    # Server running on http://127.0.0.1:5000
    app.run(debug=True, port=5000)