import * as productService from '../frontend/service/product.service.js';
import * as ui from '../frontend//ui/product.ui.js';
import * as utils from '../frontend/features/utils.js';




const selectAllCheckbox = document.getElementById('selectAll');
const colCheckboxes = document.querySelectorAll('.checkbox');

let editingProductId = null;


// Инициализация
const tableBody = document.getElementById('tableBody');
document.addEventListener('DOMContentLoaded', async () => {
  await refreshTable();
});
async function refreshTable() {
    try {
        const products = await productService.loadProducts();
        ui.renderProducts(products, tableBody);
    } catch (err) {
        ui.setMessage(err.message, 'error');
    }
}


// Обработчик панели инструментов
const tools = document.getElementById('toolbar');
const dialog = document.getElementById('dialog');
const form = document.getElementById('form__wrapper');
tools.addEventListener('click', (event) => {
  if (event.target.closest('.btnAdd')) {
    form.reset();
    const unitSelect = document.getElementById('unit');
    resetCustomSelect(unitSelect);
    dialog.showModal();
  }
})

// Обработчик кликов в диалоговом окне
dialog.addEventListener('click', (event) => {
    if (event.target.closest('.dialog__btnClose')) {
        dialog.close();
    }

    if (event.target === dialog) {
        dialog.close();
    }

    if (event.target.closest('.form__cancel')) {
        dialog.close();
    }
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const openModal = document.querySelector('.modal.open');
    if (openModal) {
      openModal.classList.remove('open');
    }
  }
});


// Обработчик формы
dialog.addEventListener('submit', (event) => {
  if (event.target.id === 'form__wrapper') {
    event.preventDefault();
    handleSubmit(event);
  }
});
async function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  console.log('Собранные поля по порядку:', data);

  // Добавь инициализацию обязательно, ну пожалуйста!

  await productService.addProduct(data);
  await refreshTable();

  form.reset();
  dialog.close();
  ui.setMessage('Товар добавлен', 'success');
}


// Обработчик кнопок таблицы
tableBody.addEventListener('click', async (e) => {
  
  // Обработка клика по кнопке "меню"
  const btnActions = e.target.closest('.btnActions');
  if (btnActions) {
    e.stopPropagation();
    const menu = btnActions.parentElement.querySelector('.table__dropdown-menu');
    if (!menu) return;

    const isHidden = menu.classList.contains('hidden');

    // Закрываем все другие меню
    document.querySelectorAll('.table__dropdown-menu').forEach(m => m.classList.add('hidden'));

    // Если целевое меню было скрыто — открываем его, иначе оставляем скрытым
    if (isHidden) {
      menu.classList.remove('hidden');
    }
  }

  // Обработка кнопки "Удалить"
  const delBtn = e.target.closest('.table__btnDelete');
  if (delBtn) {
    const rowId = delBtn.dataset.rowId;
    const numericId = parseInt(rowId, 10);
    removeProduct([numericId]);
  }

  // Обработка кнопки "Редактировать"
  const editBtn = e.target.closest('.btnEdit');

  if (editBtn) {
    

    const editBtn = e.target.closest('.btnEdit');
    if (!editBtn) return;

    const rowElement = editBtn.closest('.tableRow');
    const editingRow = document.querySelector('.tableRow.editing-row');

    // Если редактируется ДРУГАЯ строка
    if (editingRow && editingRow !== rowElement) {
      console.log('Сначала закончите редактирование текущей строки');
      return;
    }

    const rowId = rowElement.dataset.productId;

    if (rowElement.classList.contains('editing-row')) {
      saveRow(rowElement);
    } else {
      rowElement.classList.add('editing-row'); 
      editRow(rowId); // Вызов функции редактирования строки
      editToggle(editBtn); // Вызов функции переключения кнопки
    }
  }

})

// Закрытие всех меню при клике вне
document.addEventListener('click', (e) => {
  if (!e.target.closest('.actions')) {
    document.querySelectorAll('.table__dropdown-menu').forEach(m => m.classList.add('hidden'));
  }
});

async function removeProduct(ids) {
    if (!Array.isArray(ids) || ids.length === 0) return;

    if (confirm(`Удалить ${ids.length} товар(ов)?`)) {
        try {
            await productService.removeProduct(ids);
            ui.setMessage('Товары удалены', 'success');
            refreshTable();
        } catch (err) {
            ui.setMessage(err.message, 'error');
        }
    }
}

function resetCustomSelect(selectElement) {
  // Находим родительский .custom-select
  const customSelect = selectElement.closest('.custom-select');
  if (!customSelect) return;

  // Сбрасываем нативный select на первую опцию (Unit)
  selectElement.selectedIndex = 0;

  // Находим div с классом select-selected и обновляем его текст
  const selectedDiv = customSelect.querySelector('.select-selected');
  if (selectedDiv) {
    selectedDiv.innerHTML = selectElement.options[0].innerHTML; // "Unit"
  }

  // Убираем подсветку "выбранного" с любых опций в выпадающем списке
  const items = customSelect.querySelectorAll('.select-items div');
  items.forEach(item => item.classList.remove('same-as-selected'));

  // Если выпадающий список был открыт — закрываем его
  const itemsDiv = customSelect.querySelector('.select-items');
  if (itemsDiv && !itemsDiv.classList.contains('select-hide')) {
    itemsDiv.classList.add('select-hide');
  }
  // Также убираем класс активности у стрелки
  if (selectedDiv) {
    selectedDiv.classList.remove('select-arrow-active');
  }
}

const mainCheckbox = document.getElementById('mainCheckbox');
// Чекбоксы таблицы
mainCheckbox.addEventListener('change', function() {
    const checkboxes = tableBody.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = this.checked);
});

tableBody.addEventListener('change', function(event) {
    if (event.target.type === 'checkbox') {
        updateSelectAllCheckbox();
    }
});

function updateSelectAllCheckbox() {
    const allCheckboxes = tableBody.querySelectorAll('input[type="checkbox"]');
    const checked = tableBody.querySelectorAll('input[type="checkbox"]:checked').length;

    mainCheckbox.checked = (checked === allCheckboxes.length);
    mainCheckbox.indeterminate = (checked > 0 && checked < allCheckboxes.length);
}


// Показываем кнопку "actions" при наведении на строку
tableBody.addEventListener('mouseover', (e) => {
    const row = e.target.closest('.tableRow');
    if (row) row.classList.add('row-hovered');
});
tableBody.addEventListener('mouseout', (e) => {
    const row = e.target.closest('.tableRow');
    if (!row) return;
    // Проверяем, ушла ли мышь в другую строку или за пределы
    const related = e.relatedTarget;
    if (related && row.contains(related)) return;
    row.classList.remove('row-hovered');
});

const FIELD_SETTINGS = {
    purchase_price: { type: 'number', step: '0.01' },
    sale_price: { type: 'number', step: '0.01' },
    quantity: { type: 'number', step: '1' }
}
const UNITS = [
  { id: 1, name: 'шт' },
  { id: 2, name: 'кг' },
  { id: 3, name: 'г' },
  { id: 4, name: 'т' },
  { id: 5, name: 'л' },
  { id: 6, name: 'мл' },
  { id: 7, name: 'м' },
  { id: 8, name: 'см' },
  { id: 9, name: 'мм' },
  { id: 10, name: 'м²' },
  { id: 11, name: 'м³' }
];
const CATEGORIES = [
  { id: 1, name: 'Еда' },
  { id: 2, name: 'Электроника' },
  { id: 3, name: 'Одежда' },
  { id: 4, name: 'Обувь' },
  { id: 5, name: 'Аксессуары' },
  { id: 6, name: 'Книги' },
  { id: 7, name: 'Игрушки' },
  { id: 8, name: 'Косметика' },
  { id: 9, name: 'Продукты' },
  { id: 10, name: 'Канцтовары' },
  { id: 11, name: 'Бытовая химия' },
  { id: 12, name: 'Другое' },
];
function editRow(id) {
    const row = document.getElementById(`product-${id}`);
    const cells = row.querySelectorAll('.cell');
    const editBtn = row.querySelector('.btnEdit');

    cells.forEach(cell => {
        const field = cell.dataset.field;

        // Пропускаем служебные ячейки
        if (
            field === 'checkbox' ||
            field === 'index' ||
            field === 'btnEdit' ||
            field === 'actions'
        ) return;

        const div = cell.querySelector('.cellContent');

        const editor = createEditor(field, div.textContent.replace('p', '').trim());

        editor.classList.add('cellContent');

        // Заменяем div на editor
        div.replaceWith(editor);
    });
}
function createEditor(field, value) {
  switch (field) {
    case 'unit':
      const select = document.createElement('select');

      UNITS.forEach(unit => {
        const option = document.createElement('option');

        option.value = unit.id;
        option.textContent = unit.name;

        if (unit.name === value) {
          option.selected = true;
        }

        select.appendChild(option);
      });

      return select;

    case 'category':
      const categorySelect = document.createElement('select');

      CATEGORIES.forEach(category => {
        const option = document.createElement('option');

        option.value = category.id;
        option.textContent = category.name;

        if (category.name === value) {
          option.selected = true;
        }

        categorySelect.appendChild(option);
      });

      return categorySelect;

    case 'purchase_price':
    case 'sale_price':
      const priceInput = document.createElement('input');
      priceInput.type = 'number';
      priceInput.step = '0.01';
      priceInput.value = value;

      return priceInput;

    case 'quantity':
      const quantityInput = document.createElement('input');
      quantityInput.type = 'number';
      quantityInput.step = '1';
      quantityInput.value = value;

      return quantityInput;

    default:
      const textInput = document.createElement('input');
      textInput.type = 'text';
      textInput.value = value;

      return textInput;
  }
}

function editToggle(button) {
  const icon = button.querySelector('i');

  if (icon.classList.contains('fa-pencil')) {
    icon.classList.replace('fa-pencil', 'fa-check');
  } else {
    icon.classList.replace('fa-check', 'fa-pencil');
  }
}

function isEditing(row) {
  const editingRow = document.querySelector('.tableRow.editing-row');

  // Если уже есть другая редактируемая строка — выходим
  if (editingRow && editingRow !== row) {
    // Можно показать сообщение (alert или кастомное)
    console.log('Завершите редактирование текущей строки');
    return false;
  }

  return true;
}

async function saveRow(rowElement) {
  const productId = rowElement.dataset.productId;
  const data = {};

  const allowedFields = ['article', 'name', 'category', 'purchase_price', 'sale_price', 'quantity', 'unit'];
  // Собираем все edit-input внутри строки
  allowedFields.forEach(field => {
    const cell = rowElement.querySelector(`.cell.${field}`);
    if (!cell) return;

    // Ищем либо input, либо select
    const input = cell.querySelector('input');
    const select = cell.querySelector('select');

    if (input) {
      data[field] = input.value;
    } else if (select) {
      // Для селекта берём текст выбранной опции (название)
      const selectedOption = select.options[select.selectedIndex];
      data[field] = selectedOption ? selectedOption.textContent.trim() : '';
    }
  });

  console.log('Собранные данные:', data);

  try {
    await productService.updateProduct(productId, data);
    console.log('Сохранено успешно');
    refreshTable();
  } catch (err) {
    console.error('Ошибка сохранения:', err);
    alert('Не удалось сохранить изменения');
  }
}




















// Кастомный селектор (работает для любого селектора на странице)
var x, i, j, l, ll, selElmnt, a, b, c;
/* ищем любой элемент с классом "custom-select" */
x = document.getElementsByClassName("custom-select");
l = x.length;
for (i = 0; i < l; i++) {
  selElmnt = x[i].getElementsByTagName("select")[0];
  ll = selElmnt.length;
  /* для каждого элемента создаем новый элемент DIV, который будет работать как элемент выбора */
  a = document.createElement("DIV");
  a.setAttribute("class", "select-selected");
  a.innerHTML = selElmnt.options[selElmnt.selectedIndex].innerHTML;
  x[i].appendChild(a);
  /* для каждого элемента создаем новый элемент DIV, который будет содержать список опций */
  b = document.createElement("DIV");
  b.setAttribute("class", "select-items select-hide");
  for (j = 1; j < ll; j++) {
    /* для каждой опции в оригинальном выпадающем списке
	создаем новый элемент DIV, который будет работать как опция */
    c = document.createElement("DIV");
    c.innerHTML = selElmnt.options[j].innerHTML;
    c.addEventListener("click", function(e) {
        /* когда на элемент кликают, обновляем оригинальный выпадающий список
		и выбранный элемент */
        var y, i, k, s, h, sl, yl;
        s = this.parentNode.parentNode.getElementsByTagName("select")[0];
        sl = s.length;
        h = this.parentNode.previousSibling;
        for (i = 0; i < sl; i++) {
          if (s.options[i].innerHTML == this.innerHTML) {
            s.selectedIndex = i;
            h.innerHTML = this.innerHTML;
            y = this.parentNode.getElementsByClassName("same-as-selected");
            yl = y.length;
            for (k = 0; k < yl; k++) {
              y[k].removeAttribute("class");
            }
            this.setAttribute("class", "same-as-selected");
            break;
          }
        }
        h.click();
    });
    b.appendChild(c);
  }
  x[i].appendChild(b);
  a.addEventListener("click", function(e) {
      /* когда на выпадающий список кликают, закрываем другие элементы выбора
	  и открываем/закрываем текущий элемент выбора */
      e.stopPropagation();
      closeAllSelect(this);
      this.nextSibling.classList.toggle("select-hide");
      this.classList.toggle("select-arrow-active");
    });
}
function closeAllSelect(elmnt) {
  /* функция, которая закрывает все элементы выбора в документе
  кроме текущего */
  var x, y, i, xl, yl, arrNo = [];
  x = document.getElementsByClassName("select-items");
  y = document.getElementsByClassName("select-selected");
  xl = x.length;
  yl = y.length;
  for (i = 0; i < yl; i++) {
    if (elmnt == y[i]) {
      arrNo.push(i)
    } else {
      y[i].classList.remove("select-arrow-active");
    }
  }
  for (i = 0; i < xl; i++) {
    if (arrNo.indexOf(i)) {
      x[i].classList.add("select-hide");
    }
  }
}
/* если пользователь кликает за пределами выпадающего списка,
то все элементы выбора закрываются */
document.addEventListener("click", closeAllSelect);