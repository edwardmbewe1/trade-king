const assets = {
  BTC: { name: 'Bitcoin', code: 'BTC / USD', icon: '₿', price: '$103,812.40', change: '↗ 2.34%', positive: true, point: 22, path: 'M0 160 C38 153 48 127 80 136 S126 159 158 126 S203 142 235 109 S282 126 316 98 S360 114 395 90 S441 104 470 78 S518 96 548 69 S596 82 626 54 S676 67 710 34 S744 43 760 22' },
  NVDA: { name: 'NVIDIA', code: 'NVDA', icon: 'N', price: '$135.40', change: '↗ 1.82%', positive: true, point: 46, path: 'M0 145 C38 160 55 132 82 138 S128 112 158 126 S202 91 235 106 S281 118 316 83 S359 103 395 76 S441 98 470 66 S518 80 548 54 S596 74 626 48 S676 63 710 35 S744 45 760 46' },
  TSLA: { name: 'Tesla', code: 'TSLA', icon: 'T', price: '$343.82', change: '−0.64%', positive: false, point: 145, path: 'M0 48 C38 37 52 62 82 54 S128 78 158 66 S203 88 235 75 S281 102 316 84 S360 110 395 98 S441 121 470 102 S518 128 548 118 S596 140 626 126 S676 153 710 139 S744 156 760 145' },
  ETH: { name: 'Ethereum', code: 'ETH / USD', icon: '◆', price: '$2,541.16', change: '↗ 0.91%', positive: true, point: 63, path: 'M0 130 C38 141 52 105 82 117 S128 99 158 110 S203 82 235 96 S281 115 316 78 S360 93 395 72 S441 91 470 60 S518 75 548 50 S596 68 626 41 S676 57 710 34 S744 52 760 63' }
};

const toast = document.querySelector('#toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function selectAsset(symbol) {
  const asset = assets[symbol];
  if (!asset) return;
  document.querySelectorAll('.watchlist-row').forEach(row => row.classList.toggle('selected', row.dataset.symbol === symbol));
  document.querySelector('#asset-icon').textContent = asset.icon;
  document.querySelector('#asset-icon').className = `asset-icon ${symbol.toLowerCase()}`;
  document.querySelector('#asset-name').innerHTML = `${asset.name} <span class="asset-code">${asset.code}</span>`;
  document.querySelector('#asset-price').textContent = asset.price;
  const change = document.querySelector('#asset-change');
  change.textContent = `${asset.change} `;
  change.className = `chart-change ${asset.positive ? 'positive' : 'negative'}`;
  const today = document.createElement('small');
  today.textContent = 'today';
  change.append(today);
  document.querySelector('#chart-line').setAttribute('d', asset.path);
  document.querySelector('#chart-fill').setAttribute('d', `${asset.path} V220 H0Z`);
  document.querySelector('.chart-point').setAttribute('cy', asset.point);
  document.querySelector('.price-chart').setAttribute('aria-label', `Illustrative ${asset.name} price chart`);
}

document.querySelectorAll('.watchlist-row').forEach(row => {
  row.addEventListener('click', () => selectAsset(row.dataset.symbol));
});

document.querySelectorAll('.time-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.time-tab').forEach(item => item.classList.remove('active'));
    tab.classList.add('active');
    showToast(`${tab.textContent} view selected · sample chart`);
  });
});

const alertDialog = document.querySelector('#alert-dialog');
function openAlertDialog() {
  alertDialog.showModal();
}
document.querySelectorAll('#chart-alert, #new-alert').forEach(button => button.addEventListener('click', openAlertDialog));
document.querySelector('#alert-form').addEventListener('submit', event => {
  event.preventDefault();
  const asset = document.querySelector('#alert-asset').value;
  const condition = document.querySelector('#alert-condition').value;
  const price = Number(document.querySelector('#alert-price').value);
  if (!Number.isFinite(price) || price <= 0) {
    document.querySelector('#alert-price').focus();
    return;
  }
  alertDialog.close();
  event.currentTarget.reset();
  showToast(`Demo alert set: ${asset} ${condition} $${price.toLocaleString()}`);
});

document.querySelector('#add-watchlist').addEventListener('click', () => showToast('Watchlist editing will be available when you connect an account.'));
document.querySelector('#all-alerts').addEventListener('click', () => showToast('You have 2 sample alerts. Connect a notification service to receive them.'));
document.querySelector('#notification-button').addEventListener('click', () => showToast('You’re all caught up.'));
document.querySelector('#help-button').addEventListener('click', () => showToast('Explore the Academy below to get started.'));
document.querySelector('#brief-button').addEventListener('click', () => showToast('This sample market brief is illustrative, not live AI analysis.'));
document.querySelector('#journal-button').addEventListener('click', () => showToast('Trade journal coming soon.'));
document.querySelector('#disclaimer-link').addEventListener('click', event => {
  event.preventDefault();
  showToast('Educational content only. Not financial advice. Trading involves risk.');
});
document.querySelectorAll('.alert-menu').forEach(button => button.addEventListener('click', () => showToast('Alert options are available in the full product.')));
document.querySelectorAll('.lesson-card').forEach(card => card.addEventListener('click', event => {
  event.preventDefault();
  showToast('Learning lesson coming soon.');
}));
