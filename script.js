document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('ageForm');
    const birthDateInput = document.getElementById('birthDate');
    const resultDiv = document.getElementById('result');
    const ageResult = document.getElementById('ageResult');
    const errorDiv = document.getElementById('dateError');
    
    const today = new Date().toISOString().split('T')[0];
    birthDateInput.max = today;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calculateAge();
    });
    
    function calculateAge() {
        const birthDate = new Date(birthDateInput.value);
        const today = new Date();
        
        if (!birthDateInput.value) {
            showError('Por favor selecciona una fecha');
            return;
        }
        
        if (birthDate > today) {
            showError('La fecha no puede ser futura');
            return;
        }
        
        clearError();
        
        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();
        
        if (days < 0) {
            months--;
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }
        
       
        if (months < 0) {
            years--;
            months += 12;
        }
        
        
        showResult(years, months, days);
    }
    
    function showResult(years, months, days) {
        let result = '';
        
        if (years > 0) {
            result += `${years} ${years === 1 ? 'año' : 'años'}`;
        }
        
        if (months > 0) {
            if (result) result += ', ';
            result += `${months} ${months === 1 ? 'mes' : 'meses'}`;
        }
        
        if (days > 0 || (!years && !months)) {
            if (result) result += ' y ';
            result += `${days} ${days === 1 ? 'día' : 'días'}`;
        }
        
        ageResult.textContent = result;
        resultDiv.style.display = 'block';
    }
    
    function showError(message) {
        errorDiv.textContent = message;
        resultDiv.style.display = 'none';
    }
    
    function clearError() {
        errorDiv.textContent = '';
    }
});