const form = document.getElementById('form')
const nameInput = document.getElementById('name')
const urlInput = document.getElementById('url')
const priceInput = document.getElementById('price')
const countInput = document.getElementById('count')
const isSaleCheckbox = document.getElementById('isSale')
const saleInput = document.getElementById('sale')
const cardsListEl = document.getElementById('cards-list')
const saleBox = document.querySelector('.sale')

const submitBtn = document.querySelector('.submit')

let cards = []
let updateId = null

form.addEventListener('submit', (e) => {
    e.preventDefault()

    if (updateId) {
        update()
    } else {
        addCard()
    }

})

window.addEventListener('DOMContentLoaded', () => {
    loadCards()
    renderCards()
})

const allInputs = [nameInput, urlInput, priceInput, countInput];
[...allInputs, saleInput].forEach(input => {
    input.addEventListener('input', () => {
        if (input.value.trim() !== '') {
            input.classList.remove('error');
        } else {
            input.classList.add('error');
        }
    });
});


function addCard() {
    let isValid = true;

    allInputs.forEach(input => {
        if (input.value.trim() === '') {
            input.classList.add('error');
            isValid = false;
        }
    });

    if (isSaleCheckbox.checked) {
        const saleValue = +saleInput.value
        if (saleInput.value.trim() === '' || saleValue < 0 || saleValue > 100) {
            saleInput.classList.add('error');
            isValid = false;
        }
    } else {
        saleInput.classList.remove('error');
    }

    if (!isValid) return;

    const newCard = {
        id: Date.now(),
        name: nameInput.value,
        url: urlInput.value,
        price: +priceInput.value,
        count: countInput.value,
        isSale: isSaleCheckbox.checked,
        sale: isSaleCheckbox.checked ? +saleInput.value / 100 : 0,
    };

    cards.push(newCard)
    renderCards()

    // 🔹 Formani tozalaymiz
    form.reset();
    [...allInputs, saleInput].forEach(input => input.classList.remove('error'));
    saleBox.style.display = "none";
}

isSaleCheckbox.addEventListener('change', () => {
    if (isSaleCheckbox.checked) {
        saleBox.style.display = "flex";
        saleInput.focus();
    } else {
        saleBox.style.display = "none";
        saleInput.value = '';
        saleInput.classList.remove('error');
    }
});

function deleteCard(id) {
    console.log(id);
    cards = cards.filter((card) => card.id !== id)

    renderCards()
}

function editCard(id) {
    updateId = id;

    submitBtn.innerHTML = "O'zgartirish"

    const card = cards.find((c) => c.id === updateId)

    nameInput.value = card.name
    urlInput.value = card.url
    priceInput.value = card.price
    countInput.value = card.count
    isSaleCheckbox.checked = card.isSale
    saleInput.value = card.sale * 100

    saleBox.style.display = card.isSale ? "flex" : "none";
}

function update() {
    const card = cards.find((c) => c.id === updateId)

    const saleValue = +saleInput.value;
    if (isSaleCheckbox.checked && (saleValue < 0 || saleValue > 100)) {
        saleInput.classList.add('error');
        return;
    }

    card.name = nameInput.value;
    card.url = urlInput.value;
    card.price = +priceInput.value;
    card.count = countInput.value;
    card.isSale = isSaleCheckbox.checked;
    card.sale = isSaleCheckbox.checked ? saleValue / 100 : 0;

    cards = cards.map((c) => (c.id === updateId ? { ...card } : c))
    renderCards()

    // Formani tozalash
    form.reset()
    submitBtn.innerHTML = "Saqlash"
    saleBox.style.display = "none"
    updateId = null
}


function renderCards() {
    if (cards.length === 0) {
        cardsListEl.innerHTML = `
        <tr>
            <td class="product-none" colspan="6">Mahsulot mavjud emas</td>
        </tr>
        <tr>
            <td class="product-enter" colspan="6"> Birinchi mahsulotingizni qo'shing</td>
        </tr>`

        return;
    }

    saveStorage()

    cardsListEl.innerHTML = cards.map(card => {
        return (
            `<tr class="product-row">
                <td>
                <img src="${card.url}" alt="${card.name}">
                </td>
                <td>${card.name}</td>
                <td>${card.price * (1 - card.sale)} so'm</td>
                <td>${card.count} ta</td>
                <td>
                    <p>${card.sale * 100}%</p>
                </td>
                <td class="actions">
                    <button class="edit-btn" onclick="editCard(${card.id})">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button class="delete-btn" onclick="deleteCard(${card.id})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            </tr> `
        )
    }).join('');
}

function saveStorage() {
    localStorage.setItem('cards', JSON.stringify(cards))
}

function loadCards() {
    const saved = JSON.parse(localStorage.getItem('cards'));
    cards = saved ? saved : [];
}
