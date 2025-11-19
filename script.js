const cart = []
const regex = /^[A-Za-z0-9]+$/;


const addItem = () => {
const value = item.value.trim();  
    if (!regex.test(value)) {
        errorMsg.style.display = 'block';
        errorMsg.textContent = 'Input not acceptable.!!! Enter the right value please...';
        return;
    }

    cart.push(value);
    document.getElementById('item').value = '';
    console.log(cart);

    if (cart.length >= 1) {
        errorMsg.style.display = 'none';
    }

    displayItem();
}


const deleteFirstItem = () => {
    if (cart.length >= 1) {
        cart.shift(); 
        displayItem();
    }
};


const deleteLastItem = () => {
    if (cart.length >= 1) {
        cart.pop();
        displayItem();
    }
};

const deleteAnyItem = () => {
    if (cart.length >= 1) {
        const userValue = Number(prompt('Enter the number of the item you wish to delete'));
        if (userValue < 1 || userValue > cart.length) {
            alert('Invalid number!');
        } else {
            cart.splice(userValue - 1, 1);
            displayItem();
        }
    }
};


const editItem = () => {
    if (cart.length >= 1) {
        const userIndex = Number(prompt('Enter the number of the item you wish to edit'));
        if (userIndex < 1 || userIndex > cart.length) {
            alert('Invalid number!');
        } 
        else {
            const newValue = prompt('Enter new value');
            if (newValue) {
                cart[userIndex - 1] = newValue;
                displayItem();
            }
        }
    }
};


const addItemToStart = () => {
    const newItem = prompt('Enter item to add to start');
    if (newItem) {
        cart.unshift(newItem);
        displayItem();
    }
};


const deleteAllItem = () => {
    if (confirm('Are you sure you want to delete all items?')) {
        cart.length = 0;
        displayItem();
    }
};


// const displayItem = () => {
//     show.innerHTML = ''
//     cart.map((data, index) =>{
//         console.log(data);
//     show.innerHTML +=`<p>${index+1}. ${data}</p>`
//     }) 
// }

const displayItem = () => {
    show.innerHTML = '';

    if (cart.length === 0) {
        show.innerHTML = '<p>Your cart is empty.</p>';
    }
    show.innerHTML = `<table>
            <thead>
                <tr>
                    <th>S/N</th>
                    <th>Product</th>
                </tr>
            </thead>
            <tbody>
                ${cart.map((data, index) => 
                    `<tr>
                        <td>${index + 1}</td>
                        <td>${data}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>`;
}