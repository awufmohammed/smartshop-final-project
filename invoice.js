// Calculate the invoice using jQuery.

// Original JavaScript selectors
// const amounts = [...document.querySelectorAll('.amount')];
// const taxRate = document.getElementById('taxRate');
// const otherCosts = document.getElementById('otherCosts');

// jQuery selectors
const amounts = $('.amount').toArray();
const taxRate = $('#taxRate')[0];
const otherCosts = $('#otherCosts')[0];

const fields = [...amounts, taxRate, otherCosts];

const money = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
});

function calculateInvoice() {

    // Original JavaScript selectors
    // const subtotalOutput = document.getElementById('subtotal');
    // const totalOutput = document.getElementById('totalCost');
    // const error = document.getElementById('error');

    // jQuery selectors and DOM traversal
    const form = $('#invoiceForm');
    const subtotalOutput = form.find('#subtotal');
    const totalOutput = form.find('#totalCost');
    const error = form.find('#error');

    if (fields.some(field => !field.validity.valid ||
        !Number.isFinite(Number(field.value)))) {

        // Original JavaScript
        // error.textContent = 'Enter nonnegative amounts and a tax rate from 0 to 100, using up to two decimal places.';
        // subtotalOutput.textContent = totalOutput.textContent = '—';

        error.text('Enter nonnegative amounts and a tax rate from 0 to 100, using up to two decimal places.');

        subtotalOutput.text('—');
        totalOutput.text('—');

        // jQuery CSS method
        error.css('color', 'red');

        return;
    }

    // error.textContent = '';
    error.text('');

    // Calculate amounts in cents
    const subtotal = amounts.reduce((sum, field) =>
        sum + Math.round(Number(field.value) * 100), 0);

    const tax = Math.round(subtotal * Number(taxRate.value) / 100);
    const other = Math.round(Number(otherCosts.value) * 100);
    const total = subtotal + tax + other;

    // Original JavaScript
    // subtotalOutput.textContent = money.format(subtotal / 100);
    // totalOutput.textContent = money.format(total / 100);

    // jQuery methods
    subtotalOutput.text(money.format(subtotal / 100));
    totalOutput.text(money.format(total / 100));
}

// Calculate whenever an input changes
$('.amount, #taxRate, #otherCosts').on('input change', calculateInvoice);

calculateInvoice();
