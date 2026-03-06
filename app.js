// Data structure to store app state
let appData = {
    members: [],
    expenses: [],
    selectedCarOwner: null
};

// Load data from localStorage on page load
window.onload = function() {
    loadData();
    updateUI();
};

// Save data to localStorage
function saveData() {
    localStorage.setItem('carpoolData', JSON.stringify(appData));
}

// Load data from localStorage
function loadData() {
    const savedData = localStorage.getItem('carpoolData');
    if (savedData) {
        appData = JSON.parse(savedData);
    }
}

// Add a new member
function addMember() {
    const memberInput = document.getElementById('memberName');
    const memberName = memberInput.value.trim();
    
    if (!memberName) {
        alert('Please enter a member name');
        return;
    }
    
    if (appData.members.includes(memberName)) {
        alert('Member already exists');
        return;
    }
    
    appData.members.push(memberName);
    memberInput.value = '';
    saveData();
    updateUI();
}

// Remove a member
function removeMember(memberName) {
    if (confirm(`Are you sure you want to remove ${memberName}?`)) {
        appData.members = appData.members.filter(m => m !== memberName);
        
        // Remove expenses by this member
        appData.expenses = appData.expenses.filter(e => e.member !== memberName);
        
        // Clear car selection if it was this member's car
        if (appData.selectedCarOwner === memberName) {
            appData.selectedCarOwner = null;
        }
        
        saveData();
        updateUI();
    }
}

// Select car for the month
function selectCar() {
    const carSelect = document.getElementById('carOwnerSelect');
    const selectedOwner = carSelect.value;
    
    if (!selectedOwner) {
        alert('Please select a car owner');
        return;
    }
    
    appData.selectedCarOwner = selectedOwner;
    saveData();
    updateUI();
}

// Add an expense
function addExpense() {
    const memberSelect = document.getElementById('expenseMember');
    const amountInput = document.getElementById('expenseAmount');
    const descriptionInput = document.getElementById('expenseDescription');
    const dateInput = document.getElementById('expenseDate');
    
    const member = memberSelect.value;
    const amount = parseFloat(amountInput.value);
    const description = descriptionInput.value.trim();
    const dateValue = dateInput.value;
    
    if (!member) {
        alert('Please select a member');
        return;
    }
    
    if (!amount || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    
    if (!dateValue) {
        alert('Please select a date');
        return;
    }
    
    // Format the date for display
    const selectedDate = new Date(dateValue);
    const formattedDate = selectedDate.toLocaleDateString();
    
    const expense = {
        id: Date.now(),
        member: member,
        amount: amount,
        description: description || 'General expense',
        date: formattedDate
    };
    
    appData.expenses.push(expense);
    
    // Clear inputs
    amountInput.value = '';
    descriptionInput.value = '';
    dateInput.value = '';
    
    saveData();
    updateUI();
}

// Remove an expense
function removeExpense(expenseId) {
    if (confirm('Are you sure you want to remove this expense?')) {
        appData.expenses = appData.expenses.filter(e => e.id !== expenseId);
        saveData();
        updateUI();
    }
}

// Calculate totals and per person amount
function calculateSummary() {
    const totalExpenses = appData.expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const memberCount = appData.members.length;
    const perPerson = memberCount > 0 ? totalExpenses / memberCount : 0;
    
    // Calculate individual contributions and balances
    const individualData = {};
    appData.members.forEach(member => {
        const memberExpenses = appData.expenses
            .filter(e => e.member === member)
            .reduce((sum, e) => sum + e.amount, 0);
        
        individualData[member] = {
            paid: memberExpenses,
            shouldPay: perPerson,
            balance: memberExpenses - perPerson
        };
    });
    
    return {
        totalExpenses,
        perPerson,
        individualData
    };
}

// Reset month data
function resetMonth() {
    if (confirm('Are you sure you want to reset all expenses for this month? Members and car selection will be kept.')) {
        appData.expenses = [];
        saveData();
        updateUI();
    }
}

// Update all UI elements
function updateUI() {
    updateMembersList();
    updateCarSelection();
    updateExpensesList();
    updateSummary();
}

// Update members list display
function updateMembersList() {
    const membersList = document.getElementById('membersList');
    
    if (appData.members.length === 0) {
        membersList.innerHTML = '<p class="empty-state">No members added yet</p>';
        return;
    }
    
    membersList.innerHTML = appData.members.map(member => `
        <div class="member-item">
            <span class="member-name">${member}</span>
            <button onclick="removeMember('${member}')" class="btn-remove">Remove</button>
        </div>
    `).join('');
}

// Update car selection dropdowns
function updateCarSelection() {
    const carOwnerSelect = document.getElementById('carOwnerSelect');
    const expenseMemberSelect = document.getElementById('expenseMember');
    const selectedCarDiv = document.getElementById('selectedCar');
    
    // Update car owner select
    carOwnerSelect.innerHTML = '<option value="">Select car owner</option>' +
        appData.members.map(member => 
            `<option value="${member}">${member}</option>`
        ).join('');
    
    // Update expense member select
    expenseMemberSelect.innerHTML = '<option value="">Select member</option>' +
        appData.members.map(member => 
            `<option value="${member}">${member}</option>`
        ).join('');
    
    // Display selected car
    if (appData.selectedCarOwner) {
        selectedCarDiv.innerHTML = `
            <div class="car-info">
                <strong>Current car owner:</strong> ${appData.selectedCarOwner}
            </div>
        `;
    } else {
        selectedCarDiv.innerHTML = '<p class="empty-state">No car selected for this month</p>';
    }
}

// Update expenses list display
function updateExpensesList() {
    const expensesList = document.getElementById('expensesList');
    
    if (appData.expenses.length === 0) {
        expensesList.innerHTML = '<p class="empty-state">No expenses added yet</p>';
        return;
    }
    
    expensesList.innerHTML = appData.expenses.map(expense => `
        <div class="expense-item">
            <div class="expense-info">
                <div class="expense-header">
                    <strong>${expense.member}</strong>
                    <span class="expense-amount">₹${expense.amount.toFixed(2)}</span>
                </div>
                <div class="expense-details">
                    <span class="expense-description">${expense.description}</span>
                    <span class="expense-date">${expense.date}</span>
                </div>
            </div>
            <button onclick="removeExpense(${expense.id})" class="btn-remove">Remove</button>
        </div>
    `).join('');
}

// Update summary display
function updateSummary() {
    const summary = calculateSummary();
    
    document.getElementById('totalExpenses').textContent = `₹${summary.totalExpenses.toFixed(2)}`;
    document.getElementById('perPerson').textContent = `₹${summary.perPerson.toFixed(2)}`;
    
    const individualSummaryDiv = document.getElementById('individualSummary');
    
    if (appData.members.length === 0) {
        individualSummaryDiv.innerHTML = '';
        return;
    }
    
    individualSummaryDiv.innerHTML = '<h3>Individual Breakdown:</h3>' +
        Object.entries(summary.individualData).map(([member, data]) => {
            const statusClass = data.balance > 0 ? 'positive' : data.balance < 0 ? 'negative' : 'neutral';
            const statusText = data.balance > 0 
                ? `Will receive ₹${Math.abs(data.balance).toFixed(2)}` 
                : data.balance < 0 
                    ? `Needs to pay ₹${Math.abs(data.balance).toFixed(2)}`
                    : 'Settled';
            
            return `
                <div class="individual-item">
                    <div class="individual-name">${member}</div>
                    <div class="individual-details">
                        <span>Paid: ₹${data.paid.toFixed(2)}</span>
                        <span>Should pay: ₹${data.shouldPay.toFixed(2)}</span>
                    </div>
                    <div class="individual-status ${statusClass}">${statusText}</div>
                </div>
            `;
        }).join('');
}

// Made with Bob
