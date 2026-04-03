import '../css/style.css'; 

const createApp = () => {
    const app = document.querySelector('#body'); 
    
    const container = document.createElement('div');
    container.classList.add('test-card');
    
    const title = document.createElement('h1');
    title.textContent = 'Setup erfolgreich!';
    
    const message = document.createElement('p');
    message.textContent = 'CSS und JS sind nun miteinander verknüpft.';
    
    container.appendChild(title);
    container.appendChild(message);
    app.appendChild(container);
    
    console.log("Dummy UI wurde geladen und CSS ist verknüpft.");
};

// App starten
createApp();