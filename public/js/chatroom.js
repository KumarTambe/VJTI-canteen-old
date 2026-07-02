document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    const userStr = sessionStorage.getItem('user');
    if (!userStr) {
        window.location.href = '/';
        return;
    }

    const user = JSON.parse(userStr);
    const usernameDisplay = document.getElementById('usernameDisplay');
    const dishNameEl = document.getElementById('dishName');
    const waitTimeEl = document.getElementById('waitTime');
    const averageRatingEl = document.getElementById('averageRating');
    const ratingStars = document.getElementById('ratingStars');
    const messagesContainer = document.getElementById('messagesContainer');
    const messageForm = document.getElementById('messageForm');
    const messageInput = document.getElementById('messageInput');

    // Get dish ID and name from URL
    const urlParams = new URLSearchParams(window.location.search);
    const dishId = urlParams.get('dishId');
    const dishName = urlParams.get('dishName');

    if (!dishId) {
        alert('Invalid dish ID');
        window.location.href = '/dashboard';
        return;
    }

    usernameDisplay.textContent = `Welcome, ${user.username}`;
    dishNameEl.textContent = dishName || 'Dish Chatroom';

    // Load dish info and messages
    loadDishInfo();
    loadMessages();
    loadUserRating();

    // Set up rating stars
    setupRatingStars();

    // Send message
    messageForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const message = messageInput.value.trim();

        if (!message) return;

        try {
            const response = await fetch(`/api/chat/${dishId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: user.username,
                    message
                })
            });

            const data = await response.json();

            if (data.success) {
                messageInput.value = '';
                loadMessages();
                // Reload dish info to update message count
                loadDishInfo();
            } else {
                alert(data.error || 'Failed to send message');
            }
        } catch (error) {
            console.error('Error sending message:', error);
            alert('An error occurred. Please try again.');
        }
    });

    // Auto-refresh messages every 5 seconds
    setInterval(() => {
        loadMessages();
    }, 5000);

    async function loadDishInfo() {
        try {
            const response = await fetch(`/api/dishes`);
            const data = await response.json();

            if (data.success) {
                const dish = data.dishes.find(d => d.id == dishId);
                if (dish) {
                    waitTimeEl.textContent = dish.wait_time || 'N/A';
                    const rating = dish.average_rating ? dish.average_rating.toFixed(1) : '0.0';
                    averageRatingEl.textContent = `${rating} / 5.0`;
                }
            }
        } catch (error) {
            console.error('Error loading dish info:', error);
        }
    }

    async function loadMessages() {
        try {
            const response = await fetch(`/api/chat/${dishId}`);
            const data = await response.json();

            if (data.success) {
                displayMessages(data.messages);
            }
        } catch (error) {
            console.error('Error loading messages:', error);
        }
    }

    function displayMessages(messages) {
        messagesContainer.innerHTML = '';

        if (messages.length === 0) {
            messagesContainer.innerHTML = '<p style="text-align: center; color: #999;">No messages yet. Be the first to comment!</p>';
            return;
        }

        messages.forEach(msg => {
            const messageEl = createMessageElement(msg);
            messagesContainer.appendChild(messageEl);
        });

        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function createMessageElement(msg) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message';

        const timestamp = new Date(msg.timestamp).toLocaleString();

        messageDiv.innerHTML = `
            <div class="message-header">
                <span class="message-username">${msg.username}</span>
                <span class="message-timestamp">${timestamp}</span>
            </div>
            <div class="message-text">${escapeHtml(msg.message)}</div>
        `;

        // Add delete button for admin
        if (user.role === 'admin') {
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-danger delete-btn';
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = async () => {
                if (confirm('Are you sure you want to delete this message?')) {
                    await deleteMessage(msg.id);
                }
            };
            messageDiv.appendChild(deleteBtn);
        }

        return messageDiv;
    }

    async function deleteMessage(messageId) {
        try {
            const userStr = sessionStorage.getItem('user');
            const user = JSON.parse(userStr);

            const response = await fetch(`/api/admin/delete-message/${messageId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: user.username,
                    adminToken: sessionStorage.getItem('adminToken') || ''
                })
            });

            const data = await response.json();

            if (data.success) {
                loadMessages();
                loadDishInfo();
            } else {
                alert(data.error || 'Failed to delete message');
            }
        } catch (error) {
            console.error('Error deleting message:', error);
            alert('An error occurred. Please try again.');
        }
    }

    function setupRatingStars() {
        const stars = ratingStars.querySelectorAll('.star');
        
        stars.forEach(star => {
            star.addEventListener('click', async () => {
                const rating = parseInt(star.dataset.rating);
                await submitRating(rating);
            });
        });
    }

    async function loadUserRating() {
        try {
            const response = await fetch(`/api/chat/${dishId}/rating?username=${user.username}`);
            const data = await response.json();

            if (data.success && data.rating) {
                highlightStars(data.rating);
            }
        } catch (error) {
            console.error('Error loading user rating:', error);
        }
    }

    async function submitRating(rating) {
        try {
            const response = await fetch(`/api/chat/${dishId}/rate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: user.username,
                    rating
                })
            });

            const data = await response.json();

            if (data.success) {
                highlightStars(rating);
                loadDishInfo(); // Update average rating display
            } else {
                alert(data.error || 'Failed to save rating');
            }
        } catch (error) {
            console.error('Error submitting rating:', error);
            alert('An error occurred. Please try again.');
        }
    }

    function highlightStars(rating) {
        const stars = ratingStars.querySelectorAll('.star');
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.add('active');
                star.textContent = '★';
            } else {
                star.classList.remove('active');
                star.textContent = '☆';
            }
        });
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});

