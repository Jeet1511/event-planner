const budget = document.querySelector('#sample-budget');
const total = document.querySelector('#budget-total');
const allocations = document.querySelectorAll('[data-share]');
const format = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function showBudget() {
  const amount = budget.valueAsNumber;
  const formatted = format.format(amount);
  total.value = formatted;
  budget.setAttribute('aria-valuetext', formatted);
  for (const allocation of allocations) {
    allocation.textContent = format.format(amount * Number(allocation.dataset.share) / 100);
  }
}

budget.addEventListener('input', showBudget);
showBudget();
