async function analyzeURL() {
    const urlInput = document.getElementById('urlInput').value.trim();
    const resultBox = document.getElementById('resultBox');
    const loadingSpinner = document.getElementById('loadingSpinner');

    if (urlInput === "") {
        alert("Please enter a URL to check!");
        return;
    }

    resultBox.classList.add('hidden');
    loadingSpinner.classList.remove('hidden');

    try {
        // ACTUAL BACKEND API CALL 🚀
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url: urlInput })
        });

        const data = await response.json();

        // Loading spinner hatao
        loadingSpinner.classList.add('hidden');
        resultBox.classList.remove('hidden');

        const riskScore = document.getElementById('riskScore');
        const resultText = document.getElementById('resultText');
        riskScore.innerText = `${data.score}%`;

        let badgeClass = "";

        if (data.score >= 50) {
            resultBox.className = "result-box phishing";
            resultText.innerHTML = `<strong>Warning: This URL looks Suspicious!</strong><br>Reasons:<br>• ${data.reasons.join('<br>• ')}`;
            badgeClass = "badge-phishing";
        } else {
            resultBox.className = "result-box safe";
            resultText.innerHTML = `<strong>Safe: This URL appears to be safe.</strong><br>Our backend AI simulator did not find strong indicators of phishing.`;
            badgeClass = "badge-safe";
        }

        // Add to Scan History Table
        addToHistory(data.url, data.score, data.status, badgeClass);

    } catch (error) {
        loadingSpinner.classList.add('hidden');
        alert("Error connecting to backend server!");
        console.error(error);
    }
}

function addToHistory(url, score, status, badgeClass) {
    const historyBody = document.getElementById('historyBody');
    const row = document.createElement('tr');
    row.innerHTML = `
        <td style="word-break: break-all; color: #94a3b8;">${url}</td>
        <td style="font-weight: bold; color: ${score >= 50 ? '#f87171' : '#4ade80'}">${score}%</td>
        <td><span class="status-badge ${badgeClass}">${status}</span></td>
    `;
    historyBody.insertBefore(row, historyBody.firstChild);
}