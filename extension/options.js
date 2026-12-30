const saveOptions = () => {
    const isEnabled = document.getElementById('enabled').checked;
    browser.storage.sync.set({ isEnabled }, () => {
        const status = document.getElementById('status');
        status.textContent = 'Options saved.';
        setTimeout(() => {
            status.textContent = '';
        }, 750);
    });
}

const restoreOptions = () => {
    browser.storage.sync.get({ isEnabled: true }, (items) => {
        document.getElementById('enabled').checked = items.isEnabled;
    });
}

document.addEventListener('DOMContentLoaded', restoreOptions);
document.getElementById('save').addEventListener('click', saveOptions);