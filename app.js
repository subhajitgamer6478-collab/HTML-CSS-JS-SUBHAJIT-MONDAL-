document.addEventListener('DOMContentLoaded', () => {
    // Function to show custom warning popup
    function showWarning(message) {
        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'warning-overlay';

        // Create warning modal
        const modal = document.createElement('div');
        modal.className = 'warning-modal';

        // Create close button
        const closeBtn = document.createElement('button');
        closeBtn.className = 'warning-close';
        closeBtn.innerHTML = '&times;';
        closeBtn.addEventListener('click', () => {
            overlay.remove();
        });

        // Create message
        const messageEl = document.createElement('p');
        messageEl.className = 'warning-message';
        messageEl.textContent = message;

        // Create OK button
        const okBtn = document.createElement('button');
        okBtn.className = 'warning-ok-btn';
        okBtn.textContent = 'OK';
        okBtn.addEventListener('click', () => {
            overlay.remove();
        });

        // Assemble the modal
        modal.appendChild(closeBtn);
        modal.appendChild(messageEl);
        modal.appendChild(okBtn);
        overlay.appendChild(modal);

        // Add to page and ensure it's visible
        document.body.appendChild(overlay);
    }

    // Select all "Read more" buttons
    const buttons = document.querySelectorAll('.read-more');

    // Add a click event listener to each button
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            showWarning('⚠️ SORRY, This button is under development!');
        });
    });
});