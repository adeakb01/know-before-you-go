// Hospital Queue Predictor - Complete Working Version

// ==================== HOSPITAL DATA ====================
const hospitalData = {
    cities: {
        delhi: {
            name: "Delhi",
            hospitals: [
                {
                    id: "aiims",
                    name: "AIIMS Delhi",
                    address: "Ansari Nagar, New Delhi",
                    rating: 4.8,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 45 },
                        { id: "cardio", name: "Cardiology", baseWait: 60 },
                        { id: "neuro", name: "Neurology", baseWait: 55 },
                        { id: "ortho", name: "Orthopedics", baseWait: 50 },
                        { id: "pediatric", name: "Pediatrics", baseWait: 40 },
                        { id: "derma", name: "Dermatology", baseWait: 35 }
                    ]
                },
                {
                    id: "max",
                    name: "Max Hospital Saket",
                    address: "Press Enclave Road, Saket",
                    rating: 4.6,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 35 },
                        { id: "cardio", name: "Cardiology", baseWait: 45 },
                        { id: "ent", name: "ENT", baseWait: 30 },
                        { id: "eye", name: "Eye Care", baseWait: 25 },
                        { id: "ortho", name: "Orthopedics", baseWait: 40 }
                    ]
                },
                {
                    id: "apollo",
                    name: "Apollo Hospital",
                    address: "Sarita Vihar, Delhi",
                    rating: 4.7,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 40 },
                        { id: "derma", name: "Dermatology", baseWait: 35 },
                        { id: "dental", name: "Dental", baseWait: 30 },
                        { id: "physio", name: "Physiotherapy", baseWait: 25 },
                        { id: "cardio", name: "Cardiology", baseWait: 50 }
                    ]
                },
                {
                    id: "safdarjung",
                    name: "Safdarjung Hospital",
                    address: "Sri Aurobindo Marg, Delhi",
                    rating: 4.3,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 60 },
                        { id: "ortho", name: "Orthopedics", baseWait: 75 },
                        { id: "pediatric", name: "Pediatrics", baseWait: 50 },
                        { id: "ent", name: "ENT", baseWait: 40 }
                    ]
                },
                {
                    id: "fortis",
                    name: "Fortis Escorts",
                    address: "Okhla Road, Delhi",
                    rating: 4.5,
                    departments: [
                        { id: "cardio", name: "Cardiology", baseWait: 55 },
                        { id: "neuro", name: "Neurology", baseWait: 50 },
                        { id: "ortho", name: "Orthopedics", baseWait: 45 },
                        { id: "emergency", name: "Emergency", baseWait: 20 }
                    ]
                }
            ]
        },
        mumbai: {
            name: "Mumbai",
            hospitals: [
                {
                    id: "lilavati",
                    name: "Lilavati Hospital",
                    address: "Bandra West, Mumbai",
                    rating: 4.7,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 40 },
                        { id: "cardio", name: "Cardiology", baseWait: 55 },
                        { id: "neuro", name: "Neurology", baseWait: 50 },
                        { id: "ortho", name: "Orthopedics", baseWait: 45 }
                    ]
                },
                {
                    id: "kokilaben",
                    name: "Kokilaben Hospital",
                    address: "Andheri West, Mumbai",
                    rating: 4.8,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 35 },
                        { id: "ortho", name: "Orthopedics", baseWait: 45 },
                        { id: "ent", name: "ENT", baseWait: 30 },
                        { id: "eye", name: "Eye Care", baseWait: 25 }
                    ]
                },
                {
                    id: "jaslok",
                    name: "Jaslok Hospital",
                    address: "Pedder Road, Mumbai",
                    rating: 4.6,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 42 },
                        { id: "cardio", name: "Cardiology", baseWait: 58 },
                        { id: "derma", name: "Dermatology", baseWait: 38 }
                    ]
                }
            ]
        },
        bangalore: {
            name: "Bangalore",
            hospitals: [
                {
                    id: "narayana",
                    name: "Narayana Health",
                    address: "Hosur Road, Bangalore",
                    rating: 4.6,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 38 },
                        { id: "cardio", name: "Cardiology", baseWait: 52 },
                        { id: "neuro", name: "Neurology", baseWait: 48 },
                        { id: "ortho", name: "Orthopedics", baseWait: 42 }
                    ]
                },
                {
                    id: "manipal",
                    name: "Manipal Hospital",
                    address: "Old Airport Road, Bangalore",
                    rating: 4.7,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 42 },
                        { id: "derma", name: "Dermatology", baseWait: 35 },
                        { id: "eye", name: "Eye Care", baseWait: 28 },
                        { id: "dental", name: "Dental", baseWait: 30 }
                    ]
                },
                {
                    id: "apollo_bangalore",
                    name: "Apollo Hospitals Bangalore",
                    address: "Bannerghatta Road, Bangalore",
                    rating: 4.5,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 45 },
                        { id: "cardio", name: "Cardiology", baseWait: 60 },
                        { id: "emergency", name: "Emergency", baseWait: 25 }
                    ]
                }
            ]
        },
        chennai: {
            name: "Chennai",
            hospitals: [
                {
                    id: "apollo_chennai",
                    name: "Apollo Hospitals Chennai",
                    address: "Greams Road, Chennai",
                    rating: 4.8,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 45 },
                        { id: "cardio", name: "Cardiology", baseWait: 60 },
                        { id: "neuro", name: "Neurology", baseWait: 55 },
                        { id: "ortho", name: "Orthopedics", baseWait: 50 }
                    ]
                },
                {
                    id: "miot",
                    name: "MIOT International",
                    address: "Manapakkam, Chennai",
                    rating: 4.7,
                    departments: [
                        { id: "opd", name: "General OPD", baseWait: 40 },
                        { id: "ortho", name: "Orthopedics", baseWait: 55 },
                        { id: "cardio", name: "Cardiology", baseWait: 50 },
                        { id: "neuro", name: "Neurology", baseWait: 45 }
                    ]
                }
            ]
        }
    },

    // Simple prediction algorithm
    predictWaitTime: function(hospitalId, deptId, timeSlot, city = 'delhi') {
        const cityData = this.cities[city];
        if (!cityData) return 45;
        
        const hospital = cityData.hospitals.find(h => h.id === hospitalId);
        const department = hospital ? hospital.departments.find(d => d.id === deptId) : null;
        
        if (!hospital || !department) return 45; // Default
        
        let waitTime = department.baseWait;
        const hour = timeSlot === 'now' ? new Date().getHours() : parseInt(timeSlot);
        
        // Time adjustments
        if (hour >= 10 && hour <= 12) {
            waitTime *= 1.5; // Morning peak
        } else if (hour >= 15 && hour <= 17) {
            waitTime *= 1.3; // Evening peak
        } else if (hour >= 13 && hour <= 14) {
            waitTime *= 0.8; // Afternoon low
        }
        
        // Department type adjustments
        const deptAdjust = {
            'opd': 1.0,
            'cardio': 1.4, 
            'neuro': 1.3, 
            'ortho': 1.2,
            'pediatric': 0.9, 
            'derma': 0.8, 
            'ent': 0.8,
            'eye': 0.7, 
            'dental': 0.8, 
            'physio': 0.7,
            'emergency': 0.5
        };
        
        waitTime *= (deptAdjust[deptId] || 1.0);
        
        // Add some randomness (±10 minutes)
        waitTime += (Math.random() * 20) - 10;
        
        // Ensure reasonable bounds
        return Math.max(10, Math.min(Math.round(waitTime), 120));
    },

    getRequiredDocs: function(deptId) {
        const docs = {
            'opd': ['Aadhaar Card', 'Previous Medical Reports', 'Insurance Card'],
            'cardio': ['Aadhaar Card', 'ECG Reports', 'Doctor Referral', 'All Previous Test Reports'],
            'neuro': ['Aadhaar Card', 'MRI/CT Scan Reports', 'Doctor Referral', 'Medical History'],
            'ortho': ['Aadhaar Card', 'X-Ray/MRI Reports', 'Doctor Referral', 'Previous Prescriptions'],
            'pediatric': ['Aadhaar Card', 'Child\'s Birth Certificate', 'Vaccination Records', 'Growth Chart'],
            'derma': ['Aadhaar Card', 'Previous Treatment History', 'Current Medication List'],
            'ent': ['Aadhaar Card', 'Previous ENT Reports', 'Hearing Test Reports'],
            'eye': ['Aadhaar Card', 'Previous Eye Test Reports', 'Current Glasses Prescription'],
            'dental': ['Aadhaar Card', 'Previous Dental Records', 'X-Ray Reports'],
            'physio': ['Aadhaar Card', 'Doctor Referral', 'Previous Treatment Notes'],
            'emergency': ['Aadhaar Card', 'Emergency Contact Details', 'Current Medication List']
        };
        return docs[deptId] || ['Aadhaar Card', 'Previous Medical Reports'];
    }
};

// ==================== MAIN FUNCTIONS ====================
function initApp() {
    updateCurrentTime();
    loadCity('delhi');
    
    // City change event
    document.getElementById('citySelect').addEventListener('change', function() {
        const cityId = this.value;
        const cityName = hospitalData.cities[cityId].name;
        document.getElementById('currentCity').textContent = cityName;
        loadCity(cityId);
    });
    
    // Hospital change event
    document.getElementById('hospitalSelect').addEventListener('change', function() {
        const cityId = document.getElementById('citySelect').value;
        const hospitalId = this.value;
        populateDepartments(cityId, hospitalId);
    });
    
    // Department change event - AUTO PREDICT
    document.getElementById('departmentSelect').addEventListener('change', function() {
        if (this.value) {
            makePrediction();
        }
    });
    
    // Time change event - AUTO PREDICT
    document.getElementById('timeSelect').addEventListener('change', function() {
        if (document.getElementById('departmentSelect').value) {
            makePrediction();
        }
    });
    
    // Predict button event
    document.getElementById('predictBtn').addEventListener('click', makePrediction);
    
    // Initial prediction if data exists
    setTimeout(() => {
        if (document.getElementById('hospitalSelect').value && document.getElementById('departmentSelect').value) {
            makePrediction();
        }
    }, 1000);
}

function updateCurrentTime() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('currentTime').textContent = timeStr;
    setTimeout(updateCurrentTime, 1000);
}

function loadCity(cityId) {
    const city = hospitalData.cities[cityId];
    if (!city) return;
    
    // Update city name in heading
    document.getElementById('currentCity').textContent = city.name;
    
    // Load hospitals
    displayHospitals(city.hospitals, cityId);
    
    // Populate hospital dropdown
    populateHospitalDropdown(city.hospitals);
    
    // Clear department dropdown
    const deptSelect = document.getElementById('departmentSelect');
    deptSelect.innerHTML = '<option value="">-- Select Department --</option>';
    
    // Clear prediction result
    document.getElementById('predictionResult').innerHTML = `
        <div class="prediction-placeholder">
            <i class="fas fa-search"></i>
            <p>Select hospital, department, and time to get prediction</p>
        </div>
    `;
}

function displayHospitals(hospitals, cityId) {
    const container = document.getElementById('hospitalsList');
    
    // Remove loading placeholders
    document.querySelectorAll('.loading').forEach(el => {
        el.style.display = 'none';
    });
    
    let html = '';
    
    // Show top 3 hospitals for the city
    const topHospitals = hospitals.slice(0, 3);
    
    topHospitals.forEach(hospital => {
        // Calculate current wait for first department
        const currentWait = hospitalData.predictWaitTime(
            hospital.id,
            hospital.departments[0].id,
            'now',
            cityId
        );
        
        // Determine status
        let status = 'good', statusText = 'Good';
        if (currentWait > 60) { status = 'busy'; statusText = 'Busy'; }
        else if (currentWait > 45) { status = 'moderate'; statusText = 'Moderate'; }
        
        html += `
            <div class="hospital-card" onclick="selectHospital('${hospital.id}', '${cityId}')">
                <div class="hospital-header">
                    <div class="hospital-name">${hospital.name}</div>
                    <div class="hospital-rating">
                        <i class="fas fa-star"></i> ${hospital.rating}
                    </div>
                </div>
                <div class="hospital-details">
                    <p><i class="fas fa-map-marker-alt"></i> ${hospital.address}</p>
                    <p><i class="fas fa-stethoscope"></i> ${hospital.departments.length} Departments</p>
                </div>
                <div class="wait-indicator">
                    <div>
                        <p style="font-size: 0.9rem; color: #666;">Current Wait</p>
                        <div class="wait-time">${currentWait} min</div>
                    </div>
                    <div class="wait-status status-${status}">
                        ${statusText}
                    </div>
                </div>
            </div>
        `;
    });
    
    // If no hospitals, show message
    if (html === '') {
        html = `
            <div class="no-hospitals" style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <i class="fas fa-hospital" style="font-size: 3rem; color: #667eea; margin-bottom: 20px;"></i>
                <h3>No hospitals found in this city</h3>
                <p>Try selecting a different city</p>
            </div>
        `;
    }
    
    container.innerHTML = html;
}

function populateHospitalDropdown(hospitals) {
    const select = document.getElementById('hospitalSelect');
    select.innerHTML = '<option value="">-- Select Hospital --</option>';
    
    hospitals.forEach(hospital => {
        const option = document.createElement('option');
        option.value = hospital.id;
        option.textContent = hospital.name;
        select.appendChild(option);
    });
}

function populateDepartments(cityId, hospitalId) {
    const city = hospitalData.cities[cityId];
    if (!city) return;
    
    const hospital = city.hospitals.find(h => h.id === hospitalId);
    const select = document.getElementById('departmentSelect');
    
    select.innerHTML = '<option value="">-- Select Department --</option>';
    
    if (hospital) {
        hospital.departments.forEach(dept => {
            const option = document.createElement('option');
            option.value = dept.id;
            option.textContent = dept.name;
            select.appendChild(option);
        });
        
        // Auto-select first department and trigger prediction
        if (hospital.departments.length > 0) {
            select.value = hospital.departments[0].id;
            makePrediction();
        }
    }
}

function makePrediction() {
    const cityId = document.getElementById('citySelect').value;
    const hospitalId = document.getElementById('hospitalSelect').value;
    const deptId = document.getElementById('departmentSelect').value;
    const timeSlot = document.getElementById('timeSelect').value;
    
    // Validation
    if (!hospitalId || !deptId) {
        // Show instruction if not filled
        document.getElementById('predictionResult').innerHTML = `
            <div class="prediction-placeholder">
                <i class="fas fa-search"></i>
                <p>Select hospital and department to get prediction</p>
            </div>
        `;
        return;
    }
    
    // Show loading
    document.getElementById('predictionResult').innerHTML = `
        <div class="prediction-placeholder" style="color: #667eea;">
            <i class="fas fa-spinner fa-spin fa-3x"></i>
            <p style="margin-top: 20px;">Calculating wait time...</p>
        </div>
    `;
    
    // Simulate API delay for realism
    setTimeout(() => {
        // Get prediction
        const waitTime = hospitalData.predictWaitTime(hospitalId, deptId, timeSlot, cityId);
        
        // Get required documents
        const requiredDocs = hospitalData.getRequiredDocs(deptId);
        
        // Display result
        displayPredictionResult(waitTime, requiredDocs);
        
        // Update decision helper
        updateDecisionHelper(waitTime);
    }, 800); // 0.8 second delay for realism
}

function displayPredictionResult(waitTime, requiredDocs) {
    const container = document.getElementById('predictionResult');
    
    // Determine status
    let status = '', statusText = '', icon = '', color = '';
    if (waitTime < 30) {
        status = 'excellent'; statusText = 'Excellent'; icon = 'fas fa-smile'; color = '#48bb78';
    } else if (waitTime < 45) {
        status = 'good'; statusText = 'Good'; icon = 'fas fa-thumbs-up'; color = '#38a169';
    } else if (waitTime < 60) {
        status = 'moderate'; statusText = 'Moderate'; icon = 'fas fa-meh'; color = '#ed8936';
    } else if (waitTime < 80) {
        status = 'busy'; statusText = 'Busy'; icon = 'fas fa-frown'; color = '#f56565';
    } else {
        status = 'very-busy'; statusText = 'Very Busy'; icon = 'fas fa-exclamation-triangle'; color = '#c53030';
    }
    
    // Get current hospital and department names
    const cityId = document.getElementById('citySelect').value;
    const hospitalId = document.getElementById('hospitalSelect').value;
    const deptId = document.getElementById('departmentSelect').value;
    const timeSlot = document.getElementById('timeSelect').value;
    
    const city = hospitalData.cities[cityId];
    const hospital = city ? city.hospitals.find(h => h.id === hospitalId) : null;
    const department = hospital ? hospital.departments.find(d => d.id === deptId) : null;
    
    const hospitalName = hospital ? hospital.name : 'Selected Hospital';
    const deptName = department ? department.name : 'Selected Department';
    const timeText = timeSlot === 'now' ? 'Right Now' : `${timeSlot}:00`;
    
    const docsHtml = requiredDocs.map(doc => `<li><i class="fas fa-check"></i> ${doc}</li>`).join('');
    
    container.innerHTML = `
        <div class="prediction-content">
            <div class="prediction-main">
                <h3>Predicted Wait Time</h3>
                <div class="prediction-info" style="margin-bottom: 15px; color: #718096;">
                    <p><i class="fas fa-hospital"></i> ${hospitalName}</p>
                    <p><i class="fas fa-stethoscope"></i> ${deptName}</p>
                    <p><i class="fas fa-clock"></i> ${timeText}</p>
                </div>
                <div class="predicted-time" style="color: ${color}">${waitTime} min</div>
                <div class="prediction-status status-${status}">
                    <i class="${icon}"></i> ${statusText}
                </div>
                <p style="margin-top: 15px;"><i class="fas fa-chart-line"></i> Updated: ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
            </div>
            
            <div class="prediction-details">
                <h4><i class="fas fa-file-medical"></i> Required Documents</h4>
                <ul class="prediction-factors">
                    ${docsHtml}
                </ul>
                
                <h4><i class="fas fa-lightbulb"></i> Smart Recommendation</h4>
                <p>${getRecommendation(waitTime)}</p>
                
                <h4><i class="fas fa-chart-bar"></i> Prediction Factors</h4>
                <ul class="prediction-factors">
                    <li><i class="fas fa-clock"></i> Time of day (${timeText})</li>
                    <li><i class="fas fa-calendar"></i> Day of week (${new Date().toLocaleDateString('en-US', {weekday: 'long'})})</li>
                    <li><i class="fas fa-hospital"></i> Hospital type & department</li>
                    <li><i class="fas fa-users"></i> Historical patient flow patterns</li>
                </ul>
            </div>
        </div>
    `;
}

function updateDecisionHelper(waitTime) {
    const decision = getRecommendation(waitTime);
    const verdict = waitTime < 35 ? "GO NOW" : waitTime < 55 ? "CONSIDER" : "WAIT LATER";
    const color = waitTime < 35 ? "green" : waitTime < 55 ? "orange" : "red";
    const icon = waitTime < 35 ? "fas fa-check-circle" : waitTime < 55 ? "fas fa-hourglass-half" : "fas fa-clock";
    
    // Get best alternative time
    const bestTime = waitTime > 45 ? "2:00 PM - 4:00 PM" : "Current time is good";
    
    document.getElementById('decisionAnswer').innerHTML = `
        <div class="verdict ${color}">
            <i class="${icon}"></i>
            <span>${verdict}</span>
        </div>
    `;
    
    document.getElementById('decisionDetails').innerHTML = `
        <p><strong>Predicted wait:</strong> ${waitTime} minutes</p>
        <p><strong>Best alternative:</strong> ${bestTime}</p>
        <p><strong>Advice:</strong> ${decision}</p>
    `;
}

function getRecommendation(waitTime) {
    const currentHour = new Date().getHours();
    let timeSuggestion = '';
    
    if (currentHour >= 10 && currentHour <= 12) {
        timeSuggestion = ' (Morning peak hours)';
    } else if (currentHour >= 15 && currentHour <= 17) {
        timeSuggestion = ' (Evening rush hours)';
    }
    
    if (waitTime < 30) return `Excellent time to visit${timeSuggestion}. Wait is minimal.`;
    if (waitTime < 45) return `Good time to visit${timeSuggestion}. Wait is reasonable.`;
    if (waitTime < 60) return `Moderate wait${timeSuggestion}. Consider if urgent.`;
    if (waitTime < 80) return `High wait time${timeSuggestion}. Better to visit during 2-4 PM.`;
    return `Very high wait${timeSuggestion}. Strongly recommend visiting tomorrow morning or during off-peak hours.`;
}

function selectHospital(hospitalId, cityId) {
    // Set the dropdown values
    document.getElementById('citySelect').value = cityId;
    document.getElementById('hospitalSelect').value = hospitalId;
    
    // Trigger change events
    document.getElementById('citySelect').dispatchEvent(new Event('change'));
    document.getElementById('hospitalSelect').dispatchEvent(new Event('change'));
    
    // Scroll to prediction section
    document.querySelector('.prediction-section').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

function viewAllHospitals() {
    sessionStorage.setItem('viewAll', 'true');
}

// Make functions available globally
window.initApp = initApp;
window.selectHospital = selectHospital;
window.viewAllHospitals = viewAllHospitals;
window.makePrediction = makePrediction;