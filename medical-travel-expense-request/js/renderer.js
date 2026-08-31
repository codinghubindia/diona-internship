window.renderDocument = (data) => {
    populateData(data);
    paginate();
    updateFooters(data);
};

const setText = (id, text) => {
    const staging = document.getElementById('staging-area');
    const el = staging.querySelector('#' + id);
    if (el) {
        el.innerText = text || '';
    }
};

const populateData = (data) => {
    setText('hdr-claim', data.claimNumber);
    setText('worker-name', data.workerName);

    populateTable('tbody-prescription-drugs', data.prescriptionDrugs, (row) => [
        row.drugName,
        row.prescriptionDate,
        row.datePurchased,
        row.healthcareProviderName,
        row.paidAmount
    ]);

    populateTable('tbody-otc-drugs', data.otcDrugs, (row) => [
        row.drugName,
        row.datePurchased,
        row.paidAmount,
        row.sellersName,
        row.reasonForPurchasing
    ]);

    populateTable('tbody-medical-supplies', data.medicalSupplies, (row) => [
        row.itemPurchased,
        row.datePurchased,
        row.wasPrescribed,
        row.healthcareProviderName,
        row.paidAmount,
        row.sellersName
    ]);

    populateTable('tbody-parking', data.parking, (row) => [
        row.address,
        row.date,
        row.paidAmount,
        row.meterUsed,
        row.meterNumber
    ]);

    populateTable('tbody-mileage', data.mileage, (row) => [
        row.appointmentDate,
        row.facilityAddress,
        row.workplaceAddress,
        row.numberOfKm
    ]);

    populateTable('tbody-bus-taxi', data.busTaxi, (row) => [
        row.appointmentDate,
        row.startingAddress,
        row.facilityAddress,
        row.busOrTaxi,
        row.totalFarePaid
    ]);
};

const populateTable = (tbodyId, rowsData, cellMapper) => {
    const staging = document.getElementById('staging-area');
    const tbody = staging.querySelector('#' + tbodyId);
    if (!tbody) return;

    tbody.innerHTML = '';
    
    if (rowsData && rowsData.length > 0) {
        rowsData.forEach(rowData => {
            const tr = document.createElement('tr');
            const cells = cellMapper(rowData);
            cells.forEach(cellText => {
                const td = document.createElement('td');
                td.innerText = cellText || '';
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
    }
};

const paginate = () => {
    const container = document.getElementById('document-container');
    container.innerHTML = ''; 

    const template = document.getElementById('page-template');
    const stagingArea = document.getElementById('staging-area');
    
    const blocks = Array.from(stagingArea.querySelectorAll('.section-block'));

    let currentPage = null;
    let currentContent = null;

    const createNewPage = () => {
        const clone = template.content.cloneNode(true);
        const pageEl = clone.querySelector('.pdf-page');
        container.appendChild(pageEl);
        currentPage = pageEl;
        currentContent = pageEl.querySelector('.page-content');
    };

    createNewPage();

    blocks.forEach((blockTemplate) => {
        // Deep clone so we can manipulate it without affecting staging area
        let block = blockTemplate.cloneNode(true);
        currentContent.appendChild(block);

        // A small buffer (2px) to account for rounding errors in browsers
        if (currentContent.scrollHeight > currentContent.clientHeight + 2) {
            
            // If there are other blocks on this page, move THIS entire block to next page first
            if (currentContent.children.length > 1) {
                currentContent.removeChild(block);
                createNewPage();
                currentContent.appendChild(block);
            }
            
            // Check if it STILL overflows (meaning it's too big for a single page, usually a huge table)
            while (currentContent.scrollHeight > currentContent.clientHeight + 2) {
                const tbody = block.querySelector('tbody');
                if (!tbody || tbody.children.length === 0) break; // Not a table or no rows, can't split

                const rowsToMove = [];
                // Remove rows from bottom until it fits
                while (currentContent.scrollHeight > currentContent.clientHeight + 2 && tbody.children.length > 0) {
                    rowsToMove.unshift(tbody.lastElementChild);
                    tbody.removeChild(tbody.lastElementChild);
                }

                // If we removed all rows and it still doesn't fit, it means the table header itself 
                // is too big. We have to put at least one row back to avoid an empty table.
                if (tbody.children.length === 0 && rowsToMove.length > 0) {
                    tbody.appendChild(rowsToMove.shift());
                }

                if (rowsToMove.length > 0) {
                    createNewPage();
                    // Clone the original block structure (headers, etc.)
                    let nextBlock = blockTemplate.cloneNode(true);
                    let nextTbody = nextBlock.querySelector('tbody');
                    nextTbody.innerHTML = ''; // Clear original rows
                    
                    // Append moved rows
                    rowsToMove.forEach(r => nextTbody.appendChild(r));
                    currentContent.appendChild(nextBlock);
                    
                    // Set block to the new one in case it ALSO overflows and needs further splitting
                    block = nextBlock; 
                } else {
                    // Can't move any more rows (e.g., 1 huge row), have to accept overflow
                    break;
                }
            }
        }
    });
};

const updateFooters = (data) => {
    const pages = document.querySelectorAll('#document-container .pdf-page');
    const totalPages = pages.length;

    pages.forEach((page, index) => {
        const pageNum = index + 1;
        
        const appIdEl = page.querySelector('.ftr-app-id');
        if (appIdEl) appIdEl.innerText = data.workerAppId || '';

        const submittedEl = page.querySelector('.ftr-submitted');
        if (submittedEl) submittedEl.innerText = data.submittedAt || '';

        const pageEl = page.querySelector('.ftr-page');
        if (pageEl) pageEl.innerText = pageNum;

        const totalEl = page.querySelector('.ftr-total');
        if (totalEl) totalEl.innerText = totalPages;
    });
};
