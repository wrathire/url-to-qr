document.getElementById('generateBtn').addEventListener('click', function() {
    const url = document.getElementById('urlInput').value.trim();
    const messageElement = document.getElementById('message');
    const outputBox = document.getElementById('qrCodeOutput');

    // Simple URL validation
    if (url === "") {
        alert("Please enter a URL.");
        return;
    }

    // Check if it looks like a valid URL (basic check)
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        alert("Please enter a valid URL, including http:// or https://");
        return;
    }

    // Reset previous outputs and show loading message
    outputBox.innerHTML = '<p>Generating QR Code...</p>';
    messageElement.textContent = 'QR Code is being generated...';
    messageElement.style.display = 'block';
    messageElement.style.color = '#ffff00'; // Yellow for 'pending'

    // --- API CALL TO PYTHON BACKEND ---
    fetch('/generate-qr', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url: url })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Server error or invalid response.');
            }
            // The server is sending back an image stream
            return response.blob();
        })
        .then(imageBlob => {
            // Create a URL from the image data
            const imageUrl = URL.createObjectURL(imageBlob);

            // Update the output box with the actual image
            outputBox.innerHTML = `
            <img src="${imageUrl}" alt="Generated QR Code" style="width: 200px; height: 200px; border: 5px solid #00ffff; border-radius: 5px;">
            <p style="margin-top: 10px; color: #99ffff;">Right-click and save image to download.</p>
        `;

            // Update success message
            messageElement.textContent = 'QR Code created successfully!';
            messageElement.style.color = '#00ff00';
        })
        .catch(error => {
            console.error('Fetch error:', error);
            outputBox.innerHTML = '<p style="color: red;">Error: Could not generate QR Code. Check server logs.</p>';
            messageElement.textContent = '';
            messageElement.style.display = 'none';
        });
});