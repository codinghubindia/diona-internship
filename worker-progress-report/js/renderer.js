window.renderDocument = (data) => {
    // 1. Populate data into the staging area
    populateData(data);

    // 2. Perform Pagination
    paginate();

    // 3. Update Footers
    updateFooters(data);
};

const populateData = (data) => {
    // Header
    setText('hdr-claim', data.claimNumber);
    setText('worker-name', data.workerName);

    // Return to Work
    setCheckbox('chk-rtw-not-missed', data.returnToWork.status === 'not_missed');
    setCheckbox('chk-rtw-not-returned', data.returnToWork.status === 'not_returned');
    setCheckbox('chk-rtw-returned', data.returnToWork.status === 'returned');
    setText('val-rtw-date', data.returnToWork.date);

    // Working Status
    setCheckbox('chk-duty-full-reg', data.workingStatus.fullDutiesRegularHours);
    setCheckbox('chk-duty-full-red', data.workingStatus.fullDutiesReducedHours);
    setCheckbox('chk-duty-mod-reg', data.workingStatus.modifiedDutiesRegularHours);
    setCheckbox('chk-duty-mod-red', data.workingStatus.modifiedDutiesReducedHours);
    setCheckbox('chk-duty-other', data.workingStatus.other);
    setText('val-duty-other', data.workingStatus.otherDescription);

    setText('val-rtw-progress', data.returnToWorkProgress);
    setText('val-exp-rtw-date', data.expectedReturnDate);
    setText('val-rtw-concerns', data.returnToWorkConcerns);

    setText('val-emp-contact-name', data.employerContact.name);
    setText('val-emp-contact-date', data.employerContact.date);

    // Recovery
    setCheckbox('chk-rec-not-fully', !data.recovery.fullyRecovered);
    setCheckbox('chk-rec-fully', data.recovery.fullyRecovered);
    setText('val-rec-comments', data.recovery.comments);

    // Pain Scale
    renderPainScale(data.painLevel);

    // Medical Treatment
    setCheckbox('chk-med-not-cont', !data.medicalTreatment.receivingTreatment);
    setCheckbox('chk-med-cont', data.medicalTreatment.receivingTreatment);
    setText('val-med-provider-type', data.medicalTreatment.providerType);
    setText('val-med-last-date', data.medicalTreatment.lastTreatmentDate);
    setText('val-med-last-name', data.medicalTreatment.lastProviderName);
    setText('val-med-next-date', data.medicalTreatment.nextTreatmentDate);
    setText('val-med-next-name', data.medicalTreatment.nextProviderName);
    setText('val-med-physio-freq', data.medicalTreatment.physiotherapyFrequency);

    // Medication
    setCheckbox('chk-rx-not-taking', !data.medication.takingMedication);
    setCheckbox('chk-rx-taking', data.medication.takingMedication);
    setText('val-rx-name', data.medication.name);

    // Home Exercises
    setCheckbox('chk-ex-not-doing', !data.homeExercises.doingExercises);
    setCheckbox('chk-ex-doing', data.homeExercises.doingExercises);
    setText('val-ex-list', data.homeExercises.exercises);

    // Other Information
    setText('val-other-info', data.additionalInformation);
};

const paginate = () => {
    const container = document.getElementById('document-container');
    container.innerHTML = ''; // Clear previous pages

    const template = document.getElementById('page-template');
    const stagingArea = document.getElementById('staging-area');
    
    // We get all section blocks. We clone them so we don't destroy the staging area.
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
        const block = blockTemplate.cloneNode(true);
        currentContent.appendChild(block);

        // Check if it overflows
        // We use scrollHeight vs clientHeight. clientHeight represents the inner height including padding, 
        // scrollHeight represents the height of the content.
        // Wait, if currentContent has flex-grow, it might stretch. We want to check if the total height
        // of children exceeds the available height. 
        // To accurately measure, we check if scrollHeight > clientHeight.
        
        // A small buffer (2px) to account for rounding errors in browsers
        if (currentContent.scrollHeight > currentContent.clientHeight + 2) {
            // It overflowed.
            
            // If it's the ONLY block on the page, it's just too big for any page, so we leave it.
            if (currentContent.children.length > 1) {
                // Remove from current page
                currentContent.removeChild(block);
                
                // Create new page and add it there
                createNewPage();
                currentContent.appendChild(block);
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

const setText = (id, text) => {
    const staging = document.getElementById('staging-area');
    const el = staging.querySelector('#' + id);
    if (el) {
        el.innerText = text || '';
    }
};

const setCheckbox = (id, isChecked) => {
    const staging = document.getElementById('staging-area');
    const el = staging.querySelector('#' + id);
    if (el) {
        if (isChecked) {
            el.classList.add('checked');
        } else {
            el.classList.remove('checked');
        }
    }
};

const renderPainScale = (selectedLevel) => {
    const staging = document.getElementById('staging-area');
    const container = staging.querySelector('#pain-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let i = 1; i <= 10; i++) {
        const group = document.createElement('div');
        group.className = 'checkbox-group align-center';
        
        const chk = document.createElement('div');
        chk.className = 'checkbox';
        if (i === selectedLevel) {
            chk.classList.add('checked');
        }
        
        const label = document.createElement('span');
        label.innerText = i;
        
        group.appendChild(chk);
        group.appendChild(label);
        container.appendChild(group);
    }
};
