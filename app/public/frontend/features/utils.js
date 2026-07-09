import * as ui from '../ui/product.ui.js';
import * as productService from '../service/product.service.js';

export function showMessage(toast) {
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3000);
}

// export async function onlyChangedFields(id) {
//     const originalProduct = await productService.getProduct(id);
//     const current = {
//         name: document.getElementById('name').value.trim(),
//         url: document.getElementById('url').value.trim(),
//         price: parseFloat(document.getElementById('price').value)
//     }

//     const changedFields = {};
//     for (let key of Object.keys(current)) {
//         if (current[key] != originalProduct[key]) {
//             changedFields[key] = current[key];
//         }
//     }

//     return changedFields;
// }

// export function setDateFormat(timestamp) {
//     const date = new Date(timestamp);
    

//     const formatter = new Intl.DateTimeFormat('ru-RU', {
//         year: 'numeric',
//         month: 'long',
//         day: 'numeric',
//         hour: '2-digit',
//         minute: '2-digit',
//         timeZoneName: 'short'
//     });

//     return formatter.format(date);
// }

// export function createDateFormat(time) {
//     time = new Date(time);

//     const options = {
//         weekday: 'short', year: 'numeric', month: 'long', day: 'numeric',
//         hour: 'numeric', minute: 'numeric', second: 'numeric'
//     }

//     return time = new Intl.DateTimeFormat('ru-RU', options).format(time);
// }