import { createElement } from '@/shared/lib/dom/create-element';
import type { TransactionItemOptions } from '../model/transaction-item-options.interface';
import { createCategoryIcon } from '@/entities/category/ui/category-icon/ui/category-icon';
import { CATEGORY_COLORS } from '@/entities/category/model/config/category-colors';
import { formatSignedMoney } from '@/shared/lib/money';

// The pencil from the Transactions artboard
const EDIT_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4 20h4L19 9l-4-4L4 16z" /></svg>`;

export function createTransactionItem({
  transaction,
  category,
  showCategoryMarker = false,
  highlightIncome = false,
  onEdit,
}: TransactionItemOptions): HTMLLIElement {
  const date = createElement('time', {
    classNames: 'transaction-item__date',
    textContent: transaction.date,
    attributes: {
      dateTime: transaction.date,
    },
  });

  const categoryColors = CATEGORY_COLORS[category?.color ?? 'gray'];

  const iconWrapper = createElement('div', {
    classNames: 'transaction-item__icon-wrapper',
    children: [
      category
        ? createCategoryIcon({
            icon: category.icon,
            classNames: 'transaction-item__icon',
          })
        : createElement('span', {
            classNames: 'transaction-item__icon-fallback',
            textContent: '?',
            attributes: {
              'aria-hidden': 'true',
            },
          }),
    ],
  });

  iconWrapper.style.setProperty('--category-icon-color', categoryColors.icon);
  iconWrapper.style.setProperty('--category-icon-tint', categoryColors.tint);
  iconWrapper.style.setProperty('--category-icon-dark', categoryColors.dark);

  const description = createElement('span', {
    classNames: 'transaction-item__description',
    textContent: transaction.description?.trim() || 'Other',
  });

  const categoryMarker = createElement('span', {
    classNames: `transaction-item__category-marker${
      showCategoryMarker ? ' transaction-item__category-marker--visible' : ''
    }`,
  });

  categoryMarker.style.backgroundColor = CATEGORY_COLORS[category?.color ?? 'gray'].chart;

  const categoryName = createElement('span', {
    classNames: 'transaction-item__category-name',
    textContent: category?.name ?? 'Unknown category',
  });

  const categoryElement = createElement('div', {
    classNames: 'transaction-item__category',
    children: [categoryMarker, categoryName],
  });

  const details = createElement('div', {
    classNames: 'transaction-item__details',
    children: [description, categoryElement],
  });

  const formattedAmount = formatSignedMoney(
    transaction.type === 'income' ? transaction.amount : -transaction.amount,
  );

  const amount = createElement('span', {
    classNames: `transaction-item__amount${
      highlightIncome && transaction.type === 'income' ? ' transaction-item__amount--income' : ''
    }`,
    textContent: formattedAmount,
  });

  const content = createElement('div', {
    classNames: 'transaction-item__content',
    children: [iconWrapper, details, amount],
  });

  if (onEdit) {
    content.append(createEditButton(description.textContent, () => onEdit(transaction)));
  }

  return createElement('li', {
    classNames: 'transaction-item',
    children: [date, content],
  });
}

// An icon button 44×44; the label names the row: "Edit Supermarket, weekly groceries"
function createEditButton(rowName: string, onClick: () => void): HTMLButtonElement {
  const button = createElement('button', {
    classNames: 'icon-button transaction-item__edit',
    attributes: { type: 'button', 'aria-label': `Edit ${rowName}` },
  });

  button.innerHTML = EDIT_ICON; // static markup
  button.addEventListener('click', onClick);

  return button;
}
