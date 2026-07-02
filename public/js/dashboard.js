document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    const userStr = sessionStorage.getItem('user');
    if (!userStr) {
        window.location.href = '/';
        return;
    }

    const user = JSON.parse(userStr);
    const usernameDisplay = document.getElementById('usernameDisplay');
    const logoutBtn = document.getElementById('logoutBtn');
    const adminPanel = document.getElementById('adminPanel');
    const addDishForm = document.getElementById('addDishForm');

    usernameDisplay.textContent = `Welcome, ${user.username}`;

    // Show admin panel if admin
    if (user.role === 'admin') {
        adminPanel.style.display = 'block';
    }

    // Logout functionality
    logoutBtn.addEventListener('click', () => {
        sessionStorage.clear();
        window.location.href = '/';
    });

    // Load dishes
    loadTrendingDishes();
    loadDishesByCategory('Meals', 'mealsDishes');
    loadDishesByCategory('Drinks', 'drinksDishes');
    loadDishesByCategory('Refreshments', 'refreshmentsDishes');
    loadDishesByCategory('Chinese', 'chineseDishes');

    // Admin: Add dish
    if (addDishForm) {
        addDishForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('dishName').value.trim();
            const category = document.getElementById('dishCategory').value;
            const waitTime = document.getElementById('dishWaitTime').value;

            if (!name || !category || !waitTime) {
                alert('Please fill all fields');
                return;
            }

            try {
                const userStr = sessionStorage.getItem('user');
                const user = JSON.parse(userStr);

                const response = await fetch('/api/admin/add-dish', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name,
                        category,
                        wait_time: waitTime,
                        username: user.username,
                        adminToken: sessionStorage.getItem('adminToken') || ''
                    })
                });

                const data = await response.json();

                if (data.success) {
                    alert('Dish added successfully!');
                    addDishForm.reset();
                    // Reload dishes
                    loadTrendingDishes();
                    loadDishesByCategory('Meals', 'mealsDishes');
                    loadDishesByCategory('Drinks', 'drinksDishes');
                    loadDishesByCategory('Refreshments', 'refreshmentsDishes');
                    loadDishesByCategory('Chinese', 'chineseDishes');
                } else {
                    alert(data.error || 'Failed to add dish');
                }
            } catch (error) {
                console.error('Error adding dish:', error);
                alert('An error occurred. Please try again.');
            }
        });
    }

    async function loadTrendingDishes() {
        try {
            const response = await fetch('/api/dishes/trending');
            const data = await response.json();

            if (data.success) {
                displayDishes(data.dishes, 'trendingDishes', true);
            }
        } catch (error) {
            console.error('Error loading trending dishes:', error);
        }
    }

    async function loadDishesByCategory(category, containerId) {
        try {
            const response = await fetch(`/api/dishes/category/${category}`);
            const data = await response.json();

            if (data.success) {
                displayDishes(data.dishes, containerId, false);
            }
        } catch (error) {
            console.error(`Error loading ${category} dishes:`, error);
        }
    }

    function displayDishes(dishes, containerId, isTrending) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '';

        if (dishes.length === 0) {
            container.innerHTML = '<p>No dishes available</p>';
            return;
        }

        dishes.forEach(dish => {
            const dishCard = createDishCard(dish, isTrending);
            container.appendChild(dishCard);
        });
    }

    function createDishCard(dish, isTrending) {
        const card = document.createElement('div');
        card.className = 'dish-card';
        card.onclick = () => {
            window.location.href = `/chatroom?dishId=${dish.id}&dishName=${encodeURIComponent(dish.name)}`;
        };

        const rating = dish.average_rating ? dish.average_rating.toFixed(1) : '0.0';
        const stars = '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating));

        card.innerHTML = `
            <h3>${dish.name}</h3>
            <div class="wait-time">⏱️ ${dish.wait_time || 'N/A'}</div>
            <div class="rating">${stars} (${rating})</div>
            ${isTrending ? `<div class="message-count">${dish.message_count || 0} msgs</div>` : ''}
        `;

        // Add delete button for admin
        const userStr = sessionStorage.getItem('user');
        const user = JSON.parse(userStr);
        if (user.role === 'admin') {
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-danger delete-btn';
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = async (e) => {
                e.stopPropagation();
                if (confirm(`Are you sure you want to delete ${dish.name}?`)) {
                    await deleteDish(dish.id);
                }
            };
            card.appendChild(deleteBtn);
        }

        return card;
    }

    async function deleteDish(dishId) {
        try {
            const userStr = sessionStorage.getItem('user');
            const user = JSON.parse(userStr);

            const response = await fetch(`/api/admin/delete-dish/${dishId}`, {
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
                alert('Dish deleted successfully!');
                // Reload dishes
                loadTrendingDishes();
                loadDishesByCategory('Meals', 'mealsDishes');
                loadDishesByCategory('Drinks', 'drinksDishes');
                loadDishesByCategory('Refreshments', 'refreshmentsDishes');
                loadDishesByCategory('Chinese', 'chineseDishes');
            } else {
                alert(data.error || 'Failed to delete dish');
            }
        } catch (error) {
            console.error('Error deleting dish:', error);
            alert('An error occurred. Please try again.');
        }
    }
});

