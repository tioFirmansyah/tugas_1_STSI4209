// Tracking form
const trackingForm = document.getElementById('trackingForm');
if (trackingForm) {
    trackingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Hide previous results
        document.getElementById('trackingResult').style.display = 'none';
        document.getElementById('trackingEmpty').style.display = 'none';

        const nomorDO = document.getElementById('nomorDO').value;
        const data = dataTracking[nomorDO];

        if (data) {
            document.getElementById('nama').textContent = data.nama;
            document.getElementById('status').textContent = data.status;
            document.getElementById('ekspedisi').textContent = data.ekspedisi;
            document.getElementById('tanggalKirim').textContent = data.tanggalKirim;
            document.getElementById('paket').textContent = data.paket;
            document.getElementById('total').textContent = data.total;

            // Update progress bar
            const progressEl = document.getElementById('progress');
            if (progressEl) {
                if (data.status === 'Dalam Perjalanan') {
                    progressEl.style.width = '50%';
                } else if (data.status === 'Dikirim') {
                    progressEl.style.width = '100%';
                } else {
                    progressEl.style.width = '0%';
                }
            }

            // Create visual timeline
            createTrackingTimeline(data.perjalanan, data.status);

            document.getElementById('trackingResult').style.display = 'block';
        } else {
            // Show empty state instead of modal
            document.getElementById('trackingEmpty').style.display = 'block';
        }
    });
}

// Create visual tracking timeline
function createTrackingTimeline(perjalanan, currentStatus) {
    const timelineEl = document.getElementById('trackingTimeline');
    if (!timelineEl) return;

    timelineEl.innerHTML = '';

    const statusOrder = ['Pesanan Diterima', 'Diproses', 'Dalam Perjalanan', 'Dikirim'];
    const currentStatusIndex = statusOrder.indexOf(currentStatus);

    statusOrder.forEach((status, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';

        const isCompleted = index <= currentStatusIndex;
        const isCurrent = index === currentStatusIndex;

        timelineItem.classList.add(isCompleted ? 'completed' : 'pending');
        if (isCurrent) timelineItem.classList.add('current');

        // Find corresponding perjalanan data
        const perjalananData = perjalanan.find(p => p.status === status);

        timelineItem.innerHTML = `
            <div class="timeline-point ${isCompleted ? 'active' : ''} ${isCurrent ? 'current' : ''}">
                ${isCompleted ? '✓' : index + 1}
            </div>
            <div class="timeline-content">
                <h5>${status}</h5>
                ${perjalananData ? `<p>${perjalananData.waktu}: ${perjalananData.keterangan}</p>` : '<p>Menunggu...</p>'}
            </div>
        `;

        timelineEl.appendChild(timelineItem);
    });
}

// Modal functionality for not found
const notFoundModal = document.getElementById('notFoundModal');
if (notFoundModal) {
    document.querySelectorAll('.close').forEach(close => {
        close.addEventListener('click', function() {
            notFoundModal.style.display = 'none';
        });
    });
}