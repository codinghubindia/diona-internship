document.addEventListener('DOMContentLoaded', async () => {
    const datasetSelect = document.getElementById('dataset-select');
    let datasets = window.DATASETS ? window.DATASETS.samples : [];

    if (!datasets || datasets.length === 0) {
        console.error("Failed to load datasets from window.DATASETS");
        return;
    }

    // Populate dropdown
    datasetSelect.innerHTML = '';
    datasets.forEach(sample => {
        const option = document.createElement('option');
        option.value = sample.id;
        option.innerText = sample.name;
        datasetSelect.appendChild(option);
    });

    const getDataset = (id) => {
        const found = datasets.find(s => s.id === id);
        return found ? found.data : null;
    };

    // Initial render
    const initialData = getDataset(datasetSelect.value);
    if (initialData) {
        window.renderDocument(initialData);
    }

    // Listen for changes
    datasetSelect.addEventListener('change', (e) => {
        const selectedData = getDataset(e.target.value);
        if (selectedData) {
            window.renderDocument(selectedData);
        }
    });
});
