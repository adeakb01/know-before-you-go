// hospital-data.js - Separate data file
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
            'cardio': 1.4, 'neuro': 1.3, 'ortho': 1.2,
            'pediatric': 0.9, 'derma': 0.8, 'ent': 0.8,
            'eye': 0.7, 'dental': 0.8, 'physio': 0.7
        };
        
        waitTime *= (deptAdjust[deptId] || 1.0);
        
        // Add some randomness (±10 minutes)
        waitTime += (Math.random() * 20) - 10;
        
        // Ensure reasonable bounds
        return Math.max(15, Math.min(Math.round(waitTime), 120));
    },

    getRequiredDocs: function(deptId) {
        const docs = {
            'opd': ['Aadhaar Card', 'Previous Reports', 'Insurance Card'],
            'cardio': ['Aadhaar Card', 'ECG Reports', 'Doctor Referral', 'All Test Reports'],
            'neuro': ['Aadhaar Card', 'MRI/CT Reports', 'Doctor Referral', 'Medical History'],
            'ortho': ['Aadhaar Card', 'X-Ray Reports', 'Doctor Referral', 'Previous Prescriptions'],
            'pediatric': ['Aadhaar Card', 'Birth Certificate', 'Vaccination Records', 'Growth Chart'],
            'derma': ['Aadhaar Card', 'Treatment History', 'Medication List', 'Previous Prescriptions'],
            'ent': ['Aadhaar Card', 'Previous ENT Reports', 'Hearing Test Reports'],
            'eye': ['Aadhaar Card', 'Eye Test Reports', 'Glasses Prescription', 'Previous Records'],
            'dental': ['Aadhaar Card', 'Previous Dental Records', 'X-Ray Reports'],
            'physio': ['Aadhaar Card', 'Doctor Referral', 'Previous Treatment Notes', 'X-Ray/MRI Reports']
        };
        return docs[deptId] || ['Aadhaar Card', 'Previous Medical Reports'];
    },

    getHospitalById: function(hospitalId, cityId = 'delhi') {
        const cityData = this.cities[cityId];
        if (!cityData) return null;
        return cityData.hospitals.find(h => h.id === hospitalId);
    },

    getAllCities: function() {
        return Object.keys(this.cities).map(cityId => ({
            id: cityId,
            name: this.cities[cityId].name
        }));
    }
};