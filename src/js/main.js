document.addEventListener('DOMContentLoaded', () => {
    const reportForm = document.getElementById('reportForm');

    reportForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(reportForm);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/api/reports', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                alert('Report submitted successfully!');
                reportForm.reset();
            } else {
                alert('Failed to submit report. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred while submitting the report.');
        }
    });
});