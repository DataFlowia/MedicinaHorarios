// Estado global de la aplicación usando variables en memoria
let pacienteInfo = {};
let medicamentos = [];
let alimentacion = [];
let hidratacion = [];
let signosVitales = [];
let chartPresion = null;
let chartTemperatura = null;

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    loadExampleData();
    initializeApp();
});

function loadExampleData() {
    // Datos de ejemplo del paciente
    pacienteInfo = {
        nombre: "Juan Pérez García",
        edad: 65,
        documento: "15.234.567-K",
        telefono: "+56912345678",
        email: "juan.perez@email.com",
        contactoEmergencia: "María Pérez",
        relacion: "Hija"
    };

    // Medicamentos de ejemplo
    medicamentos = [
        {
            id: 1,
            nombre: "Metformina",
            dosis: "500 mg",
            frecuencia: "2 veces al día",
            via: "Oral",
            fechaInicio: "2025-01-15",
            fechaFin: "",
            nota: "Diabetes tipo 2",
            estado: "Activo",
            timestamp: 1733139600000
        },
        {
            id: 2,
            nombre: "Losartán",
            dosis: "50 mg",
            frecuencia: "1 vez al día",
            via: "Oral",
            fechaInicio: "2024-06-20",
            fechaFin: "",
            nota: "Hipertensión",
            estado: "Activo",
            timestamp: 1733139600000
        },
        {
            id: 3,
            nombre: "Atorvastatina",
            dosis: "20 mg",
            frecuencia: "1 vez al día",
            via: "Oral",
            fechaInicio: "2024-03-10",
            fechaFin: "",
            nota: "Colesterol",
            estado: "Activo",
            timestamp: 1733139600000
        }
    ];

    // Signos vitales de ejemplo
    signosVitales = [
        {
            id: 1,
            fecha: "2025-12-01",
            hora: "08:30",
            sistolica: 140,
            diastolica: 90,
            frecuenciaCardiaca: 75,
            temperatura: 36.8,
            oxigeno: 98,
            hgt: 125,
            observaciones: "Medida matutina normal",
            timestamp: 1733139600000
        },
        {
            id: 2,
            fecha: "2025-11-30",
            hora: "18:00",
            sistolica: 135,
            diastolica: 88,
            frecuenciaCardiaca: 72,
            temperatura: 37.0,
            oxigeno: 97,
            hgt: 130,
            observaciones: "Presión un poco elevada",
            timestamp: 1733053200000
        },
        {
            id: 3,
            fecha: "2025-11-29",
            hora: "08:15",
            sistolica: 138,
            diastolica: 87,
            frecuenciaCardiaca: 76,
            temperatura: 36.9,
            oxigeno: 98,
            hgt: 128,
            observaciones: "Estable",
            timestamp: 1732966800000
        },
        {
            id: 4,
            fecha: "2025-11-28",
            hora: "09:00",
            sistolica: 142,
            diastolica: 89,
            frecuenciaCardiaca: 74,
            temperatura: 36.7,
            oxigeno: 98,
            hgt: 122,
            observaciones: "Normal",
            timestamp: 1732880400000
        },
        {
            id: 5,
            fecha: "2025-11-27",
            hora: "08:45",
            sistolica: 136,
            diastolica: 86,
            frecuenciaCardiaca: 73,
            temperatura: 36.8,
            oxigeno: 99,
            hgt: 126,
            observaciones: "Buena evolución",
            timestamp: 1732794000000
        },
        {
            id: 6,
            fecha: "2025-11-26",
            hora: "08:30",
            sistolica: 139,
            diastolica: 88,
            frecuenciaCardiaca: 75,
            temperatura: 36.9,
            oxigeno: 98,
            hgt: 124,
            observaciones: "Estable",
            timestamp: 1732707600000
        },
        {
            id: 7,
            fecha: "2025-11-25",
            hora: "09:15",
            sistolica: 141,
            diastolica: 90,
            frecuenciaCardiaca: 77,
            temperatura: 37.0,
            oxigeno: 97,
            hgt: 129,
            observaciones: "Temperatura ligeramente elevada",
            timestamp: 1732621200000
        }
    ];
}

function initializeApp() {
    updatePatientSummary();
    renderMedicationsTable();
    renderAlimentacionTable();
    renderHidratacionTable();
    renderVitalsTable();
    updateCharts();
    setTodayDates();
}

function setTodayDates() {
    const today = new Date().toISOString().split('T')[0];
    const inputs = document.querySelectorAll('input[type="date"]');
    inputs.forEach(input => {
        if (!input.value) {
            input.value = today;
        }
    });
}

// ============ GESTIÓN DE PACIENTE ============

function updatePatientSummary() {
    document.getElementById('summaryNombre').textContent = pacienteInfo.nombre || '-';
    document.getElementById('summaryEdad').textContent = pacienteInfo.edad || '-';
    document.getElementById('summaryDocumento').textContent = pacienteInfo.documento || '-';
    document.getElementById('summaryTelefono').textContent = pacienteInfo.telefono || '-';
    document.getElementById('summaryEmail').textContent = pacienteInfo.email || '-';
    document.getElementById('summaryContacto').textContent = pacienteInfo.contactoEmergencia || '-';
    document.getElementById('summaryRelacion').textContent = pacienteInfo.relacion || '-';
}

function openPatientModal() {
    document.getElementById('patientNombre').value = pacienteInfo.nombre || '';
    document.getElementById('patientEdad').value = pacienteInfo.edad || '';
    document.getElementById('patientDocumento').value = pacienteInfo.documento || '';
    document.getElementById('patientTelefono').value = pacienteInfo.telefono || '';
    document.getElementById('patientEmail').value = pacienteInfo.email || '';
    document.getElementById('patientContacto').value = pacienteInfo.contactoEmergencia || '';
    document.getElementById('patientRelacion').value = pacienteInfo.relacion || '';
    document.getElementById('patientModal').classList.add('active');
}

function closePatientModal() {
    document.getElementById('patientModal').classList.remove('active');
}

function savePatient() {
    const nombre = document.getElementById('patientNombre').value.trim();
    const edad = parseInt(document.getElementById('patientEdad').value);
    const documento = document.getElementById('patientDocumento').value.trim();
    const email = document.getElementById('patientEmail').value.trim();

    // Validaciones
    if (!nombre) {
        alert('El nombre es obligatorio');
        return;
    }

    if (!edad || edad < 0 || edad > 120) {
        alert('La edad debe ser un número válido entre 0 y 120');
        return;
    }

    if (!documento) {
        alert('El documento es obligatorio');
        return;
    }

    if (email && !validateEmail(email)) {
        alert('El formato del email no es válido');
        return;
    }

    // Guardar datos
    pacienteInfo = {
        nombre: nombre,
        edad: edad,
        documento: documento,
        telefono: document.getElementById('patientTelefono').value.trim(),
        email: email,
        contactoEmergencia: document.getElementById('patientContacto').value.trim(),
        relacion: document.getElementById('patientRelacion').value.trim()
    };

    updatePatientSummary();
    closePatientModal();
    alert('✅ Datos del paciente guardados correctamente');
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ============ GESTIÓN DE MEDICAMENTOS ============

function renderMedicationsTable() {
    const tbody = document.getElementById('medicationsTableBody');
    
    if (medicamentos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="empty-state">No hay medicamentos registrados</td></tr>';
        return;
    }

    tbody.innerHTML = medicamentos.map(med => `
        <tr>
            <td>${med.fechaInicio}</td>
            <td><strong>${med.nombre}</strong></td>
            <td>${med.dosis}</td>
            <td>${med.frecuencia}</td>
            <td>${med.via}</td>
            <td>${med.fechaFin || '-'}</td>
            <td>${med.nota || '-'}</td>
            <td><span class="status ${getStatusClass(med.estado)}">${med.estado}</span></td>
            <td>
                <button class="action-btn" onclick="editMedication(${med.id})">📝</button>
                <button class="action-btn action-btn--danger" onclick="deleteMedication(${med.id})">🗑️</button>
            </td>
        </tr>
    `).join('');
}

function getStatusClass(estado) {
    switch(estado) {
        case 'Activo': return 'status--success';
        case 'Inactivo': return 'status--info';
        case 'Suspendido': return 'status--warning';
        default: return '';
    }
}

function openMedicationModal(id = null) {
    const modal = document.getElementById('medicationModal');
    const title = document.getElementById('medicationModalTitle');
    
    if (id) {
        title.textContent = '💊 Editar Medicamento';
        const med = medicamentos.find(m => m.id === id);
        if (med) {
            document.getElementById('medicationId').value = med.id;
            document.getElementById('medicationNombre').value = med.nombre;
            document.getElementById('medicationDosis').value = med.dosis;
            document.getElementById('medicationFrecuencia').value = med.frecuencia;
            document.getElementById('medicationVia').value = med.via;
            document.getElementById('medicationFechaInicio').value = med.fechaInicio;
            document.getElementById('medicationFechaFin').value = med.fechaFin;
            document.getElementById('medicationNota').value = med.nota;
            document.getElementById('medicationEstado').value = med.estado;
        }
    } else {
        title.textContent = '💊 Agregar Medicamento';
        document.getElementById('medicationId').value = '';
        document.getElementById('medicationNombre').value = '';
        document.getElementById('medicationDosis').value = '';
        document.getElementById('medicationFrecuencia').value = '';
        document.getElementById('medicationVia').value = 'Oral';
        document.getElementById('medicationFechaInicio').value = new Date().toISOString().split('T')[0];
        document.getElementById('medicationFechaFin').value = '';
        document.getElementById('medicationNota').value = '';
        document.getElementById('medicationEstado').value = 'Activo';
    }
    
    modal.classList.add('active');
}

function closeMedicationModal() {
    document.getElementById('medicationModal').classList.remove('active');
}

function saveMedication() {
    const nombre = document.getElementById('medicationNombre').value.trim();
    const dosis = document.getElementById('medicationDosis').value.trim();
    const frecuencia = document.getElementById('medicationFrecuencia').value.trim();
    const via = document.getElementById('medicationVia').value;
    const fechaInicio = document.getElementById('medicationFechaInicio').value;
    const id = document.getElementById('medicationId').value;

    // Validaciones
    if (!nombre || !dosis || !frecuencia || !fechaInicio) {
        alert('Por favor, complete todos los campos obligatorios');
        return;
    }

    const medicationData = {
        nombre,
        dosis,
        frecuencia,
        via,
        fechaInicio,
        fechaFin: document.getElementById('medicationFechaFin').value,
        nota: document.getElementById('medicationNota').value.trim(),
        estado: document.getElementById('medicationEstado').value,
        timestamp: Date.now()
    };

    if (id) {
        // Editar existente
        const index = medicamentos.findIndex(m => m.id === parseInt(id));
        if (index !== -1) {
            medicamentos[index] = { ...medicamentos[index], ...medicationData };
        }
    } else {
        // Agregar nuevo
        medicationData.id = medicamentos.length > 0 ? Math.max(...medicamentos.map(m => m.id)) + 1 : 1;
        medicamentos.push(medicationData);
    }

    renderMedicationsTable();
    closeMedicationModal();
    alert('✅ Medicamento guardado correctamente');
}

function editMedication(id) {
    openMedicationModal(id);
}

function deleteMedication(id) {
    if (confirm('¿Está seguro de eliminar este medicamento?')) {
        medicamentos = medicamentos.filter(m => m.id !== id);
        renderMedicationsTable();
        alert('✅ Medicamento eliminado');
    }
}

// ============ ALIMENTACIÓN ============

function addAlimentacion() {
    const fecha = document.getElementById('alimentacionFecha').value;
    const sesion = document.getElementById('alimentacionSesion').value;
    const cantidad = parseInt(document.getElementById('alimentacionCantidad').value);

    if (!fecha || !cantidad || cantidad < 0 || cantidad > 100) {
        alert('Por favor, complete todos los campos correctamente (0-100%)');
        return;
    }

    const id = alimentacion.length > 0 ? Math.max(...alimentacion.map(a => a.id)) + 1 : 1;
    alimentacion.push({ id, fecha, sesion, cantidad, timestamp: Date.now() });
    
    renderAlimentacionTable();
    document.getElementById('alimentacionCantidad').value = '';
    alert('✅ Registro de alimentación guardado');
}

function renderAlimentacionTable() {
    const tbody = document.getElementById('alimentacionTableBody');
    
    if (alimentacion.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="empty-state">Sin registros</td></tr>';
        return;
    }

    tbody.innerHTML = alimentacion.map(a => `
        <tr>
            <td>${a.fecha}</td>
            <td>${a.sesion}</td>
            <td>${a.cantidad}%</td>
            <td>
                <button class="action-btn action-btn--danger" onclick="deleteAlimentacion(${a.id})">🗑️</button>
            </td>
        </tr>
    `).join('');
}

function deleteAlimentacion(id) {
    if (confirm('¿Eliminar este registro?')) {
        alimentacion = alimentacion.filter(a => a.id !== id);
        renderAlimentacionTable();
    }
}

// ============ HIDRATACIÓN ============

function addHidratacion() {
    const fecha = document.getElementById('hidratacionFecha').value;
    const cantidad = parseInt(document.getElementById('hidratacionCantidad').value);

    if (!fecha || !cantidad || cantidad < 0) {
        alert('Por favor, complete todos los campos correctamente');
        return;
    }

    const id = hidratacion.length > 0 ? Math.max(...hidratacion.map(h => h.id)) + 1 : 1;
    hidratacion.push({ id, fecha, cantidad, timestamp: Date.now() });
    
    renderHidratacionTable();
    document.getElementById('hidratacionCantidad').value = '';
    alert('✅ Registro de hidratación guardado');
}

function renderHidratacionTable() {
    const tbody = document.getElementById('hidratacionTableBody');
    
    if (hidratacion.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="empty-state">Sin registros</td></tr>';
        return;
    }

    tbody.innerHTML = hidratacion.map(h => `
        <tr>
            <td>${h.fecha}</td>
            <td>${h.cantidad} ml</td>
            <td>
                <button class="action-btn action-btn--danger" onclick="deleteHidratacion(${h.id})">🗑️</button>
            </td>
        </tr>
    `).join('');
}

function deleteHidratacion(id) {
    if (confirm('¿Eliminar este registro?')) {
        hidratacion = hidratacion.filter(h => h.id !== id);
        renderHidratacionTable();
    }
}

// ============ SIGNOS VITALES ============

function renderVitalsTable() {
    const tbody = document.getElementById('vitalsTableBody');
    
    if (signosVitales.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="empty-state">No hay registros de signos vitales</td></tr>';
        return;
    }

    tbody.innerHTML = signosVitales.map(v => `
        <tr>
            <td>${v.fecha}</td>
            <td>${v.hora}</td>
            <td>${v.sistolica || '-'}/${v.diastolica || '-'}</td>
            <td>${v.frecuenciaCardiaca || '-'}</td>
            <td>${v.temperatura || '-'}</td>
            <td>${v.oxigeno || '-'}</td>
            <td>${v.hgt || '-'}</td>
            <td>${v.observaciones || '-'}</td>
            <td>
                <button class="action-btn" onclick="editVitals(${v.id})">📝</button>
                <button class="action-btn action-btn--danger" onclick="deleteVitals(${v.id})">🗑️</button>
            </td>
        </tr>
    `).join('');
}

function openVitalsModal(id = null) {
    const modal = document.getElementById('vitalsModal');
    const title = document.getElementById('vitalsModalTitle');
    
    if (id) {
        title.textContent = '❤️ Editar Signos Vitales';
        const vital = signosVitales.find(v => v.id === id);
        if (vital) {
            document.getElementById('vitalsId').value = vital.id;
            document.getElementById('vitalsFecha').value = vital.fecha;
            document.getElementById('vitalsHora').value = vital.hora;
            document.getElementById('vitalsSistolica').value = vital.sistolica || '';
            document.getElementById('vitalsDiastolica').value = vital.diastolica || '';
            document.getElementById('vitalsFrecuencia').value = vital.frecuenciaCardiaca || '';
            document.getElementById('vitalsTemperatura').value = vital.temperatura || '';
            document.getElementById('vitalsOxigeno').value = vital.oxigeno || '';
            document.getElementById('vitalsHGT').value = vital.hgt || '';
            document.getElementById('vitalsObservaciones').value = vital.observaciones || '';
        }
    } else {
        title.textContent = '❤️ Registrar Signos Vitales';
        document.getElementById('vitalsId').value = '';
        document.getElementById('vitalsFecha').value = new Date().toISOString().split('T')[0];
        document.getElementById('vitalsHora').value = new Date().toTimeString().slice(0, 5);
        document.getElementById('vitalsSistolica').value = '';
        document.getElementById('vitalsDiastolica').value = '';
        document.getElementById('vitalsFrecuencia').value = '';
        document.getElementById('vitalsTemperatura').value = '';
        document.getElementById('vitalsOxigeno').value = '';
        document.getElementById('vitalsHGT').value = '';
        document.getElementById('vitalsObservaciones').value = '';
    }
    
    modal.classList.add('active');
}

function closeVitalsModal() {
    document.getElementById('vitalsModal').classList.remove('active');
}

function saveVitals() {
    const fecha = document.getElementById('vitalsFecha').value;
    const hora = document.getElementById('vitalsHora').value;
    const id = document.getElementById('vitalsId').value;

    if (!fecha || !hora) {
        alert('La fecha y hora son obligatorias');
        return;
    }

    const vitalsData = {
        fecha,
        hora,
        sistolica: parseInt(document.getElementById('vitalsSistolica').value) || null,
        diastolica: parseInt(document.getElementById('vitalsDiastolica').value) || null,
        frecuenciaCardiaca: parseInt(document.getElementById('vitalsFrecuencia').value) || null,
        temperatura: parseFloat(document.getElementById('vitalsTemperatura').value) || null,
        oxigeno: parseInt(document.getElementById('vitalsOxigeno').value) || null,
        hgt: parseInt(document.getElementById('vitalsHGT').value) || null,
        observaciones: document.getElementById('vitalsObservaciones').value.trim(),
        timestamp: Date.now()
    };

    if (id) {
        // Editar existente
        const index = signosVitales.findIndex(v => v.id === parseInt(id));
        if (index !== -1) {
            signosVitales[index] = { ...signosVitales[index], ...vitalsData };
        }
    } else {
        // Agregar nuevo
        vitalsData.id = signosVitales.length > 0 ? Math.max(...signosVitales.map(v => v.id)) + 1 : 1;
        signosVitales.push(vitalsData);
    }

    renderVitalsTable();
    updateCharts();
    closeVitalsModal();
    alert('✅ Signos vitales guardados correctamente');
}

function editVitals(id) {
    openVitalsModal(id);
}

function deleteVitals(id) {
    if (confirm('¿Está seguro de eliminar este registro?')) {
        signosVitales = signosVitales.filter(v => v.id !== id);
        renderVitalsTable();
        updateCharts();
        alert('✅ Registro eliminado');
    }
}

// ============ GRÁFICOS ============

function updateCharts() {
    updatePresionChart();
    updateTemperaturaChart();
}

function updatePresionChart() {
    const last7 = signosVitales.slice(-7).reverse();
    const labels = last7.map(v => `${v.fecha}`);
    const sistolica = last7.map(v => v.sistolica || 0);
    const diastolica = last7.map(v => v.diastolica || 0);

    const ctx = document.getElementById('chartPresion').getContext('2d');
    
    if (chartPresion) {
        chartPresion.destroy();
    }

    chartPresion = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Sistólica',
                    data: sistolica,
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.3
                },
                {
                    label: 'Diastólica',
                    data: diastolica,
                    borderColor: '#FFC185',
                    backgroundColor: 'rgba(255, 193, 133, 0.1)',
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 60,
                    max: 160
                }
            }
        }
    });
}

function updateTemperaturaChart() {
    const last7 = signosVitales.slice(-7).reverse();
    const labels = last7.map(v => `${v.fecha}`);
    const temperatura = last7.map(v => v.temperatura || 0);

    const ctx = document.getElementById('chartTemperatura').getContext('2d');
    
    if (chartTemperatura) {
        chartTemperatura.destroy();
    }

    chartTemperatura = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Temperatura (°C)',
                    data: temperatura,
                    borderColor: '#B4413C',
                    backgroundColor: 'rgba(180, 65, 60, 0.1)',
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 35,
                    max: 39
                }
            }
        }
    });
}

// ============ INFORME ============

function openReportModal() {
    generateReportContent();
    document.getElementById('reportModal').classList.add('active');
}

function closeReportModal() {
    document.getElementById('reportModal').classList.remove('active');
}

function generateReportContent() {
    const fechaGeneracion = new Date().toLocaleDateString('es-CL', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    let html = `
        <div class="report-header">
            <h2>🏥 INFORME MÉDICO COMPLETO</h2>
            <p><strong>Fecha de Generación:</strong> ${fechaGeneracion}</p>
        </div>

        <div class="report-section">
            <h3>👤 Datos del Paciente</h3>
            <p><strong>Nombre:</strong> ${pacienteInfo.nombre || 'No especificado'}</p>
            <p><strong>Edad:</strong> ${pacienteInfo.edad || 'No especificado'} años</p>
            <p><strong>RUT/Documento:</strong> ${pacienteInfo.documento || 'No especificado'}</p>
            <p><strong>Teléfono:</strong> ${pacienteInfo.telefono || 'No especificado'}</p>
            <p><strong>Email:</strong> ${pacienteInfo.email || 'No especificado'}</p>
            <p><strong>Contacto de Emergencia:</strong> ${pacienteInfo.contactoEmergencia || 'No especificado'} (${pacienteInfo.relacion || '-'})</p>
        </div>

        <div class="report-section">
            <h3>💊 Medicamentos (Histórico Completo)</h3>
    `;

    if (medicamentos.length > 0) {
        html += '<table class="data-table"><thead><tr><th>Medicamento</th><th>Dosis</th><th>Frecuencia</th><th>Vía</th><th>Fecha Inicio</th><th>Fecha Fin</th><th>Estado</th><th>Nota</th></tr></thead><tbody>';
        medicamentos.forEach(med => {
            html += `<tr>
                <td>${med.nombre}</td>
                <td>${med.dosis}</td>
                <td>${med.frecuencia}</td>
                <td>${med.via}</td>
                <td>${med.fechaInicio}</td>
                <td>${med.fechaFin || 'Continuo'}</td>
                <td>${med.estado}</td>
                <td>${med.nota || '-'}</td>
            </tr>`;
        });
        html += '</tbody></table>';
    } else {
        html += '<p>No hay medicamentos registrados.</p>';
    }

    html += '</div><div class="report-section"><h3>🔬 Tratamiento Actual</h3>';
    
    const medicamentosActivos = medicamentos.filter(m => m.estado === 'Activo');
    if (medicamentosActivos.length > 0) {
        html += '<ul>';
        medicamentosActivos.forEach(med => {
            html += `<li><strong>${med.nombre}</strong> - ${med.dosis} - ${med.frecuencia} (${med.via})</li>`;
        });
        html += '</ul>';
    } else {
        html += '<p>No hay tratamientos activos en este momento.</p>';
    }

    html += '</div><div class="report-section"><h3>❤️ Signos Vitales (Histórico Completo)</h3>';
    
    if (signosVitales.length > 0) {
        html += '<table class="data-table"><thead><tr><th>Fecha</th><th>Hora</th><th>Presión (mmHg)</th><th>FC (bpm)</th><th>Temp (°C)</th><th>SpO2 (%)</th><th>HGT (mg/dL)</th><th>Observaciones</th></tr></thead><tbody>';
        signosVitales.forEach(v => {
            html += `<tr>
                <td>${v.fecha}</td>
                <td>${v.hora}</td>
                <td>${v.sistolica || '-'}/${v.diastolica || '-'}</td>
                <td>${v.frecuenciaCardiaca || '-'}</td>
                <td>${v.temperatura || '-'}</td>
                <td>${v.oxigeno || '-'}</td>
                <td>${v.hgt || '-'}</td>
                <td>${v.observaciones || '-'}</td>
            </tr>`;
        });
        html += '</tbody></table>';
    } else {
        html += '<p>No hay registros de signos vitales.</p>';
    }

    html += '</div>';

    document.getElementById('reportContent').innerHTML = html;
}

// ============ EXPORTACIONES ============

function exportToExcel() {
    try {
        const wb = XLSX.utils.book_new();

        // Hoja 1: Paciente
        const wsPatient = XLSX.utils.json_to_sheet([pacienteInfo]);
        XLSX.utils.book_append_sheet(wb, wsPatient, "Paciente");

        // Hoja 2: Medicamentos
        if (medicamentos.length > 0) {
            const wsMeds = XLSX.utils.json_to_sheet(medicamentos);
            XLSX.utils.book_append_sheet(wb, wsMeds, "Medicamentos");
        }

        // Hoja 3: Signos Vitales
        if (signosVitales.length > 0) {
            const wsVitals = XLSX.utils.json_to_sheet(signosVitales);
            XLSX.utils.book_append_sheet(wb, wsVitals, "Signos Vitales");
        }

        // Hoja 4: Alimentación
        if (alimentacion.length > 0) {
            const wsAlim = XLSX.utils.json_to_sheet(alimentacion);
            XLSX.utils.book_append_sheet(wb, wsAlim, "Alimentación");
        }

        // Hoja 5: Hidratación
        if (hidratacion.length > 0) {
            const wsHidr = XLSX.utils.json_to_sheet(hidratacion);
            XLSX.utils.book_append_sheet(wb, wsHidr, "Hidratación");
        }

        XLSX.writeFile(wb, `Informe_Medico_${pacienteInfo.nombre || 'Paciente'}_${new Date().toISOString().split('T')[0]}.xlsx`);
        alert('✅ Archivo Excel exportado correctamente');
    } catch (error) {
        alert('❌ Error al exportar a Excel: ' + error.message);
    }
}

function exportToWord() {
    alert('ℹ️ La exportación a Word requiere librerías adicionales. Se generará un archivo HTML compatible.');
    
    const content = document.getElementById('reportContent').innerHTML;
    const fullHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Informe Médico - ${pacienteInfo.nombre}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; }
                h2 { color: #217D8D; }
                h3 { color: #333; margin-top: 20px; border-bottom: 2px solid #217D8D; padding-bottom: 5px; }
                table { border-collapse: collapse; width: 100%; margin: 15px 0; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f0f0f0; }
                .report-header { background: #e6f7fa; padding: 20px; margin-bottom: 20px; border-radius: 8px; }
            </style>
        </head>
        <body>${content}</body>
        </html>
    `;
    
    const blob = new Blob([fullHtml], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Informe_Medico_${pacienteInfo.nombre || 'Paciente'}_${new Date().toISOString().split('T')[0]}.doc`;
    a.click();
    URL.revokeObjectURL(url);
}

function exportToPDF() {
    const element = document.getElementById('reportContent');
    const opt = {
        margin: 10,
        filename: `Informe_Medico_${pacienteInfo.nombre || 'Paciente'}_${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2canvas(element, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 190;
        const pageHeight = 277;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 10;

        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft >= 0) {
            position = heightLeft - imgHeight + 10;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        pdf.save(opt.filename);
        alert('✅ Archivo PDF exportado correctamente');
    }).catch(error => {
        alert('❌ Error al exportar a PDF: ' + error.message);
    });
}