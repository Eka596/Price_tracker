import * as utils from '../features/utils.js';

function createRow(row, index) {
    const tr = document.createElement('div');
    tr.dataset.productId = row.id;
    tr.classList.add('tableRow');
    tr.id = `product-${row.id}`;


    // 1. Чекбокс
    tr.appendChild(createSpecialCell('checkbox', index));

    // 2. Индекс
    tr.appendChild(createSpecialCell('index', index));

    // 3-9. Ячейки данных
    for (const key of Object.keys(row)) {
        if (key === 'created_at' || key === 'id' || key === 'description') continue;

        const td = document.createElement('div');
        td.classList.add('cell', key);
        td.dataset.field = key;

        const content = document.createElement('div');
        content.classList.add('cellContent');

        // Выбираем выравнивание для элементов внутри
        setAlignment(key, content);

        content.textContent = row[key];
        if (key === 'purchase_price' || key === 'sale_price') content.textContent += 'p';

        td.appendChild(content)
        tr.appendChild(td);
    }

    // 10. Кнопка Edit
    tr.appendChild(createSpecialCell('btnEdit', index, row));

    // 11. Actions
    tr.appendChild(createSpecialCell('actions', index, row));
    
    return tr;
}

function createSpecialCell(key, index, row) {
    const td = document.createElement('div');
    td.classList.add('cell', key);
    td.dataset.field = key;

    let content;

    content = document.createElement('div');
    content.classList.add('cellContent');

    if (key === 'checkbox') {
        td.classList.remove('checkbox');

        content.classList.add('center');

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.classList.add('checkbox');
        content.appendChild(cb);
    }
    if (key === 'index') {
        content.textContent = index + 1;
    }
    if (key === 'btnEdit') {
        content.classList.remove('cellContent'); // Жестко меняем класс без вопросов
        content.classList.add('cellContentSpecial');

        const btnEdit = createBtn(key);
        content.appendChild(btnEdit);
    }
    if (key === 'actions') {
        const btnActions = createBtn(key);
        btnActions.classList.add('btnActions');
        content.appendChild(btnActions);

        const menu = document.createElement('div');
        menu.classList.add('table__dropdown-menu', 'hidden');
        menu.id = `dropdownMenu-${row.id}`;

        const ul = document.createElement('ul');
        ul.classList.add('menu-list');

        const li = document.createElement('li');
        const btnDel = document.createElement('button');
        btnDel.classList.add('table__btnDelete');
        const i = document.createElement('i');
        i.classList.add('fa-solid', 'fa-trash');
        btnDel.appendChild(i);
        const span = document.createElement('span');
        span.textContent = 'Удалить';
        btnDel.appendChild(span);
        btnDel.dataset.rowId = row.id;

        li.appendChild(btnDel);
        ul.appendChild(li);
        menu.appendChild(ul);
        content.appendChild(menu);

    }

    // Выбираем выравнивание для элементов внутри
    setAlignment(key, content);

    td.appendChild(content);
    return td;
}

function setAlignment(key, content) {
    if (key === 'purchase_price' || key === 'sale_price' || key === 'quantity' || key === 'btnEdit') content.classList.add('right');
    if (key === 'name' || key === 'category') {
        content.classList.add('left');
    } else {
        content.classList.add('center');
    }
}


function createBtn(key) {
    const btn = document.createElement('button');
    btn.dataset.field = key;

    if (key === 'btnEdit') {
        btn.classList.add('btn', 'edit');

        const i = document.createElement('i');
        i.classList.add('fa-solid', 'fa-pencil');
        btn.appendChild(i);
    }
    if (key === 'actions') {
        btn.classList.add('btn', 'actions');

        const i = document.createElement('i');
        i.classList.add('fa-solid', 'fa-ellipsis-vertical');
        btn.appendChild(i);
    }

    return btn;
}



export function renderProducts(products, tableBody) {
    tableBody.innerHTML = '';

    products.forEach((row, index) => {
        const tr = createRow(row, index);
        tableBody.appendChild(tr);
    });
}

export function setMessage(message, type) {
    if (!type) return;

    const container = document.getElementById('toast-container');

    if (type == 'success') {
        const toast = document.createElement('div');
        toast.className = 'toast success';
        toast.textContent = message;

        container.appendChild(toast);

        utils.showMessage(toast);

    } else if (type == 'error') {
        const toast = document.createElement('div');
        toast.className = 'toast error';
        toast.textContent = message;

        container.appendChild(toast);

        utils.showMessage(toast);
    }
}

export function showForm() {
    const add = document.getElementById('add');
    const addProductForm = document.getElementById('addProductForm');

    addProductForm.classList.toggle('show');
    if (addProductForm.classList.contains('show')) {    
        add.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
    } else {
        add.innerHTML = `<i class="fa-solid fa-plus"></i>`;
    }
}


