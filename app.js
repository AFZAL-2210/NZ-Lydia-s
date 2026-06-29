/* =========================================================
   SAAS ENGINE CONFIGURATION
   ========================================================= */
const cafeConfig = {
    name: "Lydia's Cafe",
    tagline: "Cozy vibes, fresh ingredients, and the best coffee in Richmond.",
    heroImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Roasted_coffee_beans.jpg/1200px-Roasted_coffee_beans.jpg",
    themeColor: "#8B5A2B",
    cartWordDineIn: "View Table",
    cartWordTakeaway: "Takeaway Bag",
    menu: [
        {
            category: "Breakfast Classics",
            actionWord: "Add to Order",
            items: [
                {
                    name: "Classic Eggs Benedict",
                    description: "Two poached eggs on toasted sourdough with thick-cut bacon and rich hollandaise sauce.",
                    price: 18.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Eggs_Benedict.jpg/800px-Eggs_Benedict.jpg"
                },
                {
                    name: "Avocado Smash",
                    description: "Smashed avocado with feta, cherry tomatoes, and a balsamic glaze on artisan rye.",
                    price: 16.00,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Avocado_toast_with_egg.jpg/800px-Avocado_toast_with_egg.jpg"
                },
                {
                    name: "Crispy Potato Rostie",
                    description: "Our famous house-made potato rostie served with sour cream, sweet chili, and bacon.",
                    price: 19.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/R%C3%B6sti.jpg/800px-R%C3%B6sti.jpg"
                },
                {
                    name: "Three Egg Omelette",
                    description: "Fluffy omelette with spinach, mushrooms, and aged cheddar served with buttered toast.",
                    price: 17.00,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Omelette_with_mushrooms_and_tomatoes.jpg/800px-Omelette_with_mushrooms_and_tomatoes.jpg"
                },
                {
                    name: "Big Breakfast Plate",
                    description: "Eggs your way, sausages, bacon, grilled tomato, mushrooms, and hash browns on sourdough.",
                    price: 24.00,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Full_English_breakfast.jpg/800px-Full_English_breakfast.jpg"
                },
                {
                    name: "Fluffy Buttermilk Pancakes",
                    description: "A stack of three golden pancakes topped with fresh berries, whipped butter, and pure maple syrup.",
                    price: 16.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Blueberry_pancakes_%281%29.jpg/800px-Blueberry_pancakes_%281%29.jpg"
                }
            ]
        },
        {
            category: "Lunch & Bakery",
            actionWord: "Add to Order",
            items: [
                {
                    name: "Signature BLT Toast",
                    description: "Crispy bacon, crisp lettuce, and fresh tomatoes with house mayo on thick cut sourdough.",
                    price: 15.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/BLT_sandwich_on_toast.jpg/800px-BLT_sandwich_on_toast.jpg"
                },
                {
                    name: "Fresh Blueberry Muffin",
                    description: "Baked fresh daily. Warm, fluffy, and packed with wild blueberries.",
                    price: 5.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Blueberry_muffin_%281%29.jpg/800px-Blueberry_muffin_%281%29.jpg"
                },
                {
                    name: "Gourmet Cheese Toastie",
                    description: "A blend of three cheeses melted to perfection between thick sourdough slices.",
                    price: 12.00,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Grilled_cheese_sandwich.jpg/800px-Grilled_cheese_sandwich.jpg"
                }
            ]
        },
        {
            category: "From The Espresso Bar",
            actionWord: "Brew This",
            items: [
                {
                    name: "Flat White",
                    description: "Double shot of premium espresso with perfectly textured velvety milk.",
                    price: 5.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Cappuccino_at_Sightglass_Coffee.jpg/800px-Cappuccino_at_Sightglass_Coffee.jpg"
                },
                {
                    name: "Iced Caramel Macchiato",
                    description: "Chilled espresso over ice, mixed with vanilla syrup and topped with a caramel drizzle.",
                    price: 6.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Caff%C3%A8_macchiato_-_Lazio%2C_Italy.jpg/800px-Caff%C3%A8_macchiato_-_Lazio%2C_Italy.jpg"
                },
                {
                    name: "Classic Cappuccino",
                    description: "Rich espresso layered with frothy milk and a light dusting of cocoa powder.",
                    price: 5.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Cappuccino_at_Sightglass_Coffee.jpg/800px-Cappuccino_at_Sightglass_Coffee.jpg"
                },
                {
                    name: "Long Black",
                    description: "A double shot of espresso poured over hot water for a robust flavor.",
                    price: 4.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Espresso_macchiato_1.jpg/800px-Espresso_macchiato_1.jpg"
                },
                {
                    name: "Classic Mocha",
                    description: "Rich espresso blended with premium cocoa powder and steamed milk, topped with latte art.",
                    price: 6.00,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Mocha_coffee.jpg/800px-Mocha_coffee.jpg"
                },
                {
                    name: "Slow-Steeped Cold Brew",
                    description: "Our signature blend steeped for 18 hours in cold water for a smooth, low-acid finish.",
                    price: 5.00,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Blue_Bottle%2C_Kyoto_Style_Iced_Coffee_%285909775445%29.jpg/800px-Blue_Bottle%2C_Kyoto_Style_Iced_Coffee_%285909775445%29.jpg"
                }
            ]
        },
        {
            category: "Smoothies & Cold Drinks",
            actionWord: "Blend This",
            items: [
                {
                    name: "Green Super Smoothie",
                    description: "Spinach, banana, apple juice, and chia seeds blended with ice.",
                    price: 8.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Green_smoothie_with_spinach%2C_celery%2C_apple_and_ginger.jpg/800px-Green_smoothie_with_spinach%2C_celery%2C_apple_and_ginger.jpg"
                },
                {
                    name: "Berry Blast Smoothie",
                    description: "Mixed wild berries, yogurt, and a touch of honey blended to perfection.",
                    price: 8.50,
                    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Berry_smoothie_%281%29.jpg/800px-Berry_smoothie_%281%29.jpg"
                }
            ]
        }
    ]
};

/* =========================================================
   APPLICATION LOGIC & STATE
   ========================================================= */
let cart = [];
let currentOrderType = "dine-in"; 

function initializeCafe() {
    document.title = cafeConfig.name + " | Order Online";
    document.getElementById('nav-logo').innerText = cafeConfig.name;
    document.getElementById('hero-title').innerText = cafeConfig.name;
    document.getElementById('hero-subtitle').innerText = cafeConfig.tagline;
    
    // Dynamic Footer Setup
    document.getElementById('footer-cafe-name').innerText = cafeConfig.name;
    document.getElementById('current-year').innerText = new Date().getFullYear();
    
    document.documentElement.style.setProperty('--primary-color', cafeConfig.themeColor);
    document.getElementById('hero-section').style.backgroundImage = `url('${cafeConfig.heroImage}')`;

    updateButtonText(); 
    renderMenu();
}

function renderMenu() {
    const menuContainer = document.getElementById('menu-container');
    menuContainer.innerHTML = ''; 
    
    cafeConfig.menu.forEach(categoryData => {
        const categoryTitle = document.createElement('h2');
        categoryTitle.className = 'menu-section-title';
        categoryTitle.innerText = categoryData.category;
        menuContainer.appendChild(categoryTitle);

        const grid = document.createElement('div');
        grid.className = 'menu-grid';

        categoryData.items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            
            const itemJSON = JSON.stringify(item).replace(/"/g, '&quot;');

            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="menu-image">
                <div class="menu-content">
                    <div class="menu-header">
                        <span class="item-name">${item.name}</span>
                        <span class="item-price">$${item.price.toFixed(2)}</span>
                    </div>
                    <p class="item-description">${item.description}</p>
                    <button class="add-btn" onclick="addToCart(${itemJSON})">${categoryData.actionWord}</button>
                </div>
            `;
            grid.appendChild(card);
        });

        menuContainer.appendChild(grid);
    });
}

function updateOrderType() {
    const isDineIn = document.getElementById('dine-in').checked;
    currentOrderType = isDineIn ? "dine-in" : "takeaway";
    
    document.getElementById('cart-title').innerText = isDineIn ? "Your Table" : "Your Takeaway Bag";
    updateButtonText();
}

function updateButtonText() {
    const cartBtn = document.getElementById('cart-button');
    const word = currentOrderType === "dine-in" ? cafeConfig.cartWordDineIn : cafeConfig.cartWordTakeaway;
    cartBtn.innerText = `${word} (${cart.length})`;
}

function addToCart(item) {
    cart.push(item);
    updateButtonText();
    updateCartUI();
    
    const cartBtn = document.getElementById('cart-button');
    cartBtn.style.transform = "scale(1.1)";
    setTimeout(() => {
        cartBtn.style.transform = "scale(1)";
    }, 200);
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your tray is empty.</p>';
        cartTotalPrice.innerText = "0.00";
        return;
    }

    cart.forEach((item, index) => {
        total += item.price;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <a href="#" style="font-size: 12px; color: red; text-decoration: none;" onclick="removeFromCart(${index}); return false;">Remove</a>
            </div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        `;
        cartItemsContainer.appendChild(itemDiv);
    });

    cartTotalPrice.innerText = total.toFixed(2);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateButtonText();
    updateCartUI();
}

function toggleCart() {
    const cartPanel = document.getElementById('cart-panel');
    const overlay = document.getElementById('cart-overlay');
    
    cartPanel.classList.toggle('open');
    overlay.classList.toggle('open');
}

// 5. Checkout Process & Modal Logic
function processCheckout() {
    if (cart.length === 0) {
        alert("Your tray is empty! Add some items before checking out.");
        return;
    }
    
    toggleCart();
    
    const modal = document.getElementById('checkout-modal');
    modal.classList.add('open');
}

function closeModal() {
    const modal = document.getElementById('checkout-modal');
    modal.classList.remove('open');
    
    cart = [];
    updateButtonText();
    updateCartUI();
}

window.onload = initializeCafe;