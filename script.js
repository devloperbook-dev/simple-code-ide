// Get elements
const htmlEditor = document.getElementById('htmlEditor');
const cssEditor = document.getElementById('cssEditor');
const jsEditor = document.getElementById('jsEditor');
const preview = document.getElementById('preview');
const tabBtns = document.querySelectorAll('.tab-btn');
const editors = document.querySelectorAll('.editor');
const runBtn = document.getElementById('runBtn');
const clearBtn = document.getElementById('clearBtn');
const downloadBtn = document.getElementById('downloadBtn');

// Tab switching
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        
        // Remove active class from all buttons and editors
        tabBtns.forEach(b => b.classList.remove('active'));
        editors.forEach(e => e.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Show corresponding editor
        document.getElementById(tabName + 'Editor').classList.add('active');
    });
});

// Update preview
function updatePreview() {
    const htmlCode = htmlEditor.value;
    const cssCode = `<style>${cssEditor.value}</style>`;
    const jsCode = `<script>${jsEditor.value}</script>`;
    
    const completeHTML = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Preview</title>
            ${cssCode}
        </head>
        <body>
            ${htmlCode}
            ${jsCode}
        </body>
        </html>
    `;
    
    preview.srcdoc = completeHTML;
}

// Event listeners for live preview
htmlEditor.addEventListener('input', updatePreview);
cssEditor.addEventListener('input', updatePreview);
jsEditor.addEventListener('input', updatePreview);

// Run button
runBtn.addEventListener('click', updatePreview);

// Clear button
clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all code?')) {
        htmlEditor.value = '';
        cssEditor.value = '';
        jsEditor.value = '';
        updatePreview();
    }
});

// Download button
downloadBtn.addEventListener('click', () => {
    const htmlCode = htmlEditor.value;
    const cssCode = cssEditor.value;
    const jsCode = jsEditor.value;
    
    const completeHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Project</title>
    <style>
${cssCode}
    </style>
</head>
<body>
${htmlCode}
    <script>
${jsCode}
    </script>
</body>
</html>`;
    
    const blob = new Blob([completeHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Load sample code on first load
window.addEventListener('load', () => {
    htmlEditor.value = `<div class="container">
    <h1>Welcome to Simple Code IDE</h1>
    <p>Edit the HTML, CSS, and JavaScript to see live changes!</p>
    <button id="myBtn">Click Me</button>
</div>`;
    
    cssEditor.value = `.container {
    max-width: 800px;
    margin: 50px auto;
    padding: 20px;
    text-align: center;
    font-family: Arial, sans-serif;
}

h1 {
    color: #667eea;
    margin-bottom: 15px;
}

p {
    color: #666;
    font-size: 16px;
    margin-bottom: 20px;
}

#myBtn {
    background: #667eea;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
    transition: background 0.3s ease;
}

#myBtn:hover {
    background: #764ba2;
}`;
    
    jsEditor.value = `document.getElementById('myBtn').addEventListener('click', function() {
    alert('Hello! You clicked the button.');
    this.style.background = '#4CAF50';
});`;
    
    updatePreview();
});

// Auto-save to localStorage
setInterval(() => {
    localStorage.setItem('htmlCode', htmlEditor.value);
    localStorage.setItem('cssCode', cssEditor.value);
    localStorage.setItem('jsCode', jsEditor.value);
}, 5000);

// Load from localStorage
window.addEventListener('beforeunload', () => {
    localStorage.setItem('htmlCode', htmlEditor.value);
    localStorage.setItem('cssCode', cssEditor.value);
    localStorage.setItem('jsCode', jsEditor.value);
});