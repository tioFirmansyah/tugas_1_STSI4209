// Global variable to store current data
let currentStokData = [...dataBahanAjar];

// Populate table
const tbody = document.getElementById('stokBody');
if (tbody) {
    currentStokData.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.kodeLokasi}</td>
            <td>${item.kodeBarang}</td>
            <td>${item.namaBarang}</td>
            <td>${item.jenisBarang}</td>
            <td>${item.edisi}</td>
            <td>${item.stok}</td>
            <td><img src="${item.cover}" alt="Cover" width="50" onerror="this.src='img/placeholder.jpg'"></td>
            <td class="action-buttons">
                <button class="edit-btn" onclick="editRow(${index})">✏️</button>
                <button class="delete-btn" onclick="deleteRow(${index})">🗑️</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Function to edit a row
function editRow(index) {
    const tbody = document.getElementById('stokBody');
    const rows = tbody.querySelectorAll('tr');

    // Remove any existing edit row
    const existingEditRow = tbody.querySelector('.edit-row');
    if (existingEditRow) {
        existingEditRow.remove();
    }

    const item = currentStokData[index];
    const editRow = document.createElement('tr');
    editRow.className = 'edit-row';
    editRow.innerHTML = `
        <td><input type="text" value="${item.kodeLokasi}" id="edit-kodeLokasi"></td>
        <td><input type="text" value="${item.kodeBarang}" id="edit-kodeBarang"></td>
        <td><input type="text" value="${item.namaBarang}" id="edit-namaBarang"></td>
        <td><select id="edit-jenisBarang">
            <option value="BMP" ${item.jenisBarang === 'BMP' ? 'selected' : ''}>BMP</option>
            <option value="Buku" ${item.jenisBarang === 'Buku' ? 'selected' : ''}>Buku</option>
            <option value="Modul" ${item.jenisBarang === 'Modul' ? 'selected' : ''}>Modul</option>
        </select></td>
        <td><input type="text" value="${item.edisi}" id="edit-edisi"></td>
        <td><input type="number" value="${item.stok}" id="edit-stok"></td>
        <td><input type="text" value="${item.cover}" id="edit-cover" placeholder="URL gambar"></td>
        <td class="action-buttons">
            <button class="save-btn" onclick="saveEdit(${index})">💾</button>
            <button class="cancel-btn" onclick="cancelEdit()">❌</button>
        </td>
    `;

    // Insert edit row after the current row
    rows[index].after(editRow);
}

// Function to save edit
function saveEdit(index) {
    const newData = {
        kodeLokasi: document.getElementById('edit-kodeLokasi').value,
        kodeBarang: document.getElementById('edit-kodeBarang').value,
        namaBarang: document.getElementById('edit-namaBarang').value,
        jenisBarang: document.getElementById('edit-jenisBarang').value,
        edisi: document.getElementById('edit-edisi').value,
        stok: parseInt(document.getElementById('edit-stok').value),
        cover: document.getElementById('edit-cover').value
    };

    currentStokData[index] = newData;
    refreshTable();
    showNotification('Data berhasil diperbarui!', 'success');
}

// Function to cancel edit
function cancelEdit() {
    const editRow = document.querySelector('.edit-row');
    if (editRow) {
        editRow.remove();
    }
}

// Function to delete a row
function deleteRow(index) {
    showDeleteModal(index);
}

// Function to refresh table
function refreshTable() {
    const tbody = document.getElementById('stokBody');
    tbody.innerHTML = '';

    currentStokData.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.kodeLokasi}</td>
            <td>${item.kodeBarang}</td>
            <td>${item.namaBarang}</td>
            <td>${item.jenisBarang}</td>
            <td>${item.edisi}</td>
            <td>${item.stok}</td>
            <td><img src="${item.cover}" alt="Cover" width="50" onerror="this.src='img/placeholder.jpg'"></td>
            <td class="action-buttons">
                <button class="edit-btn" onclick="editRow(${index})">✏️</button>
                <button class="delete-btn" onclick="deleteRow(${index})">🗑️</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Function to show notification
// ...existing code... (notification defined once at the end of the file)

// Add new row
const addRowBtn = document.getElementById('addRow');
if (addRowBtn) {
    addRowBtn.addEventListener('click', function() {
        // Check if there's already an editing row
        const existingEditRow = tbody.querySelector('.edit-row');
        if (existingEditRow) {
            existingEditRow.remove();
        }

        const row = document.createElement('tr');
        row.className = 'edit-row';
        row.innerHTML = `
            <td><input type="text" id="inputKodeLokasi" placeholder="Kode Lokasi" required></td>
            <td><input type="text" id="inputKodeBarang" placeholder="Kode Barang" required></td>
            <td><input type="text" id="inputNamaBarang" placeholder="Nama Barang" required></td>
            <td>
                <select id="inputJenisBarang" required>
                    <option value="">Pilih Jenis</option>
                    <option value="BMP">BMP</option>
                    <option value="Modul">Modul</option>
                    <option value="Buku">Buku</option>
                </select>
            </td>
            <td><input type="text" id="inputEdisi" placeholder="Edisi" required></td>
            <td><input type="number" id="inputStok" placeholder="Stok" min="0" required></td>
            <td><input type="url" id="inputCover" placeholder="Cover URL" required></td>
            <td class="action-buttons">
                <button class="save-btn" onclick="saveNewRow(this)">Simpan</button>
                <button class="cancel-btn" onclick="cancelNewRow(this)">Batal</button>
            </td>
        `;
        tbody.appendChild(row);

        // Focus on first input
        document.getElementById('inputKodeLokasi').focus();
    });
}

// Save new row function
function saveNewRow(button) {
    const row = button.closest('tr');
    const inputs = row.querySelectorAll('input, select');

    // Validate inputs
    let isValid = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            input.style.borderColor = '#28a745';
        }
    });

    if (!isValid) {
        alert('Mohon lengkapi semua field yang diperlukan.');
        return;
    }

    // Get values
    const kodeLokasi = document.getElementById('inputKodeLokasi').value;
    const kodeBarang = document.getElementById('inputKodeBarang').value;
    const namaBarang = document.getElementById('inputNamaBarang').value;
    const jenisBarang = document.getElementById('inputJenisBarang').value;
    const edisi = document.getElementById('inputEdisi').value;
    const stok = document.getElementById('inputStok').value;
    const cover = document.getElementById('inputCover').value;

    // Prepare new index (current length) and create the data row element
    const newIndex = currentStokData.length;

    // Create new row with data
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td>${kodeLokasi}</td>
        <td>${kodeBarang}</td>
        <td>${namaBarang}</td>
        <td>${jenisBarang}</td>
        <td>${edisi}</td>
        <td>${stok}</td>
        <td><img src="${cover}" alt="Cover" width="50" onerror="this.src='img/placeholder.jpg'"></td>
        <td class="action-buttons">
            <button class="edit-btn" onclick="editRow(${newIndex})">✏️</button>
            <button class="delete-btn" onclick="deleteRow(${newIndex})">🗑️</button>
        </td>
    `;

    // Add to data array (single push)
    currentStokData.push({
        kodeLokasi,
        kodeBarang,
        namaBarang,
        jenisBarang,
        edisi,
        stok: parseInt(stok),
        cover
    });

    // Replace edit row with data row
    row.parentNode.replaceChild(newRow, row);

    // Show success message
    showNotification('Data stok berhasil ditambahkan!', 'success');
}

// Cancel new row function
function cancelNewRow(button) {
    const row = button.closest('tr');
    row.remove();
}

// Notification function
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Add to page
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);

    // Hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Modal for delete confirmation
let deleteIndex = -1;

const deleteModal = document.getElementById('deleteModal');
const confirmDelete = document.getElementById('confirmDelete');
const cancelDelete = document.getElementById('cancelDelete');

if (deleteModal && confirmDelete && cancelDelete) {
    // Function to show delete modal
    window.showDeleteModal = function(index) {
        deleteIndex = index;
        deleteModal.style.display = 'block';
    };

    // Confirm delete
    confirmDelete.addEventListener('click', function() {
        if (deleteIndex !== -1) {
            currentStokData.splice(deleteIndex, 1);
            refreshTable();
            showNotification('Data berhasil dihapus!', 'success');
            deleteIndex = -1;
        }
        deleteModal.style.display = 'none';
    });

    // Cancel delete
    cancelDelete.addEventListener('click', function() {
        deleteIndex = -1;
        deleteModal.style.display = 'none';
    });

    // Close modal when clicking outside or on close button
    document.querySelectorAll('#deleteModal .close').forEach(close => {
        close.addEventListener('click', function() {
            deleteIndex = -1;
            deleteModal.style.display = 'none';
        });
    });

    window.addEventListener('click', function(event) {
        if (event.target === deleteModal) {
            deleteIndex = -1;
            deleteModal.style.display = 'none';
        }
    });
}