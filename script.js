document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('error-message');
    const loginPage = document.getElementById('login-page');
    const dashboardPage = document.getElementById('dashboard-page');
    const logoutBtn = document.getElementById('logout-btn');
    const txList = document.getElementById('transaction-list');

    // Transfer logic elements
    const balanceValueEl = document.getElementById('balance-value');
    const transferModal = document.getElementById('transfer-modal');
    const openTransferBtn = document.getElementById('open-transfer-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const transferForm = document.getElementById('transfer-form');
    const transferRecipientInput = document.getElementById('transfer-recipient');
    const transferAmountInput = document.getElementById('transfer-amount');
    const transferError = document.getElementById('transfer-error');

    let currentBalance = 50000.00;

    const formatBalance = (num) => {
        return num.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    const updateBalanceUI = () => {
        if (balanceValueEl) {
            balanceValueEl.textContent = formatBalance(currentBalance);
        }
    };

    // Expected Credentials
    const EXPECTED_EMAIL = 'lleblanc926@gmail.com';
    const EXPECTED_PASS = '1234';

    // Transactions Data to inject
    const transactions = [
        {
            title: 'Carrefour - Courses Quotidiennes',
            date: 'Aujourd\'hui, 14:32',
            amount: -84.50,
            type: 'expense',
            iconClass: 'icon-groceries',
            icon: 'fa-shopping-basket'
        },
        {
            title: 'Le Bistrot Parisien',
            date: 'Hier, 20:15',
            amount: -45.00,
            type: 'expense',
            iconClass: 'icon-restaurant',
            icon: 'fa-utensils'
        },
        {
            title: 'Amazon - Électronique',
            date: '18 Avr 2026, 10:05',
            amount: -129.99,
            type: 'expense',
            iconClass: 'icon-shopping',
            icon: 'fa-box'
        },
        {
            title: 'Abonnement Netflix',
            date: '18 Avr 2026, 08:00',
            amount: -15.99,
            type: 'expense',
            iconClass: 'icon-entertainment',
            icon: 'fa-film'
        },
        {
            title: 'Uber Ride',
            date: '17 Avr 2026, 23:40',
            amount: -18.20,
            type: 'expense',
            iconClass: 'icon-transport',
            icon: 'fa-car'
        },
        {
            title: 'Virement de Marie',
            date: '15 Avr 2026, 09:12',
            amount: 250.00,
            type: 'income',
            iconClass: 'icon-transfer',
            icon: 'fa-arrow-down'
        },
        {
            title: 'EDF - Facture Électricité',
            date: '12 Avr 2026, 07:30',
            amount: -65.40,
            type: 'expense',
            iconClass: 'icon-utilities',
            icon: 'fa-bolt'
        },
        {
            title: 'Boulangerie Paul',
            date: '10 Avr 2026, 08:30',
            amount: -6.50,
            type: 'expense',
            iconClass: 'icon-restaurant',
            icon: 'fa-coffee'
        }
    ];

    // Handle Login Submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const pwd = passwordInput.value;

        if (email === EXPECTED_EMAIL && pwd === EXPECTED_PASS) {
            // Success
            errorMessage.classList.remove('show');
            navigateToDashboard();
        } else {
            // Error
            errorMessage.textContent = 'Email ou mot de passe incorrect.';
            errorMessage.classList.add('show');
            
            // Add shake animation to the form
            const card = document.querySelector('.login-card');
            card.style.transform = 'translateX(-10px)';
            setTimeout(() => card.style.transform = 'translateX(10px)', 100);
            setTimeout(() => card.style.transform = 'translateX(-10px)', 200);
            setTimeout(() => card.style.transform = 'translateX(0)', 300);
        }
    });

    // Handle Logout
    logoutBtn.addEventListener('click', () => {
        navigateToLogin();
    });

    // Handle Transfer Modal
    openTransferBtn.addEventListener('click', () => {
        transferModal.classList.remove('hidden');
    });

    closeModalBtn.addEventListener('click', () => {
        transferModal.classList.add('hidden');
        transferForm.reset();
        transferError.classList.remove('show');
    });

    transferForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = parseFloat(transferAmountInput.value);
        const recipient = transferRecipientInput.value.trim();

        if (isNaN(amount) || amount <= 0) {
            transferError.textContent = 'Montant invalide.';
            transferError.classList.add('show');
            return;
        }

        if (amount > currentBalance) {
            transferError.textContent = 'Solde insuffisant.';
            transferError.classList.add('show');
            return;
        }

        // Deduct balance
        currentBalance -= amount;
        updateBalanceUI();

        // Add to transactions
        const newTx = {
            title: `Virement à ${recipient}`,
            date: 'À l\'instant',
            amount: -amount,
            type: 'expense',
            iconClass: 'icon-transfer',
            icon: 'fa-paper-plane'
        };

        transactions.unshift(newTx);
        renderTransactions();

        // Close and reset
        transferModal.classList.add('hidden');
        transferForm.reset();
        transferError.classList.remove('show');
    });

    function navigateToDashboard() {
        loginPage.classList.remove('active');
        loginPage.classList.add('hidden');
        updateBalanceUI();

        
        setTimeout(() => {
            dashboardPage.classList.remove('hidden');
            dashboardPage.classList.add('active');
            renderTransactions(); // Show transactions dynamically
        }, 300);
    }

    function navigateToLogin() {
        dashboardPage.classList.remove('active');
        dashboardPage.classList.add('hidden');
        
        // Reset form inputs
        loginForm.reset();
        
        setTimeout(() => {
            loginPage.classList.remove('hidden');
            loginPage.classList.add('active');
            txList.innerHTML = ''; // Clear transactions from DOM
        }, 300);
    }

    // Render Transactions Dynamically with Animation
    function renderTransactions() {
        txList.innerHTML = '';
        
        transactions.forEach((tx, index) => {
            const txEl = document.createElement('div');
            txEl.className = 'transaction-item';
            
            // Initial state for animation (hidden)
            txEl.style.opacity = '0';
            txEl.style.transform = 'translateY(15px)';
            txEl.style.transition = `opacity 0.4s ease ${index * 0.08}s, transform 0.4s ease ${index * 0.08}s`;
            
            const formatAmount = (num) => {
                const pre = num > 0 ? '+' : '';
                return pre + num.toFixed(2).replace('.', ',') + ' €';
            };

            txEl.innerHTML = `
                <div class="tx-icon ${tx.iconClass}">
                    <i class="fas ${tx.icon}"></i>
                </div>
                <div class="tx-info">
                    <div class="tx-title">${tx.title}</div>
                    <div class="tx-date">${tx.date}</div>
                </div>
                <div class="tx-amount ${tx.type}">
                    ${formatAmount(tx.amount)}
                </div>
            `;
            
            txList.appendChild(txEl);
            
            // Trigger animation
            setTimeout(() => {
                txEl.style.opacity = '1';
                txEl.style.transform = 'translateY(0)';
            }, 50);
        });
    }
});
