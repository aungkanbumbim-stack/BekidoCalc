// Bekido Calc Pro v2 - Logic Engine

function calculate() {
    const lineName = document.getElementById('lineName').value || "Unnamed Line";
    const okCount = parseFloat(document.getElementById('okCount').value) || 0;
    const ngCount = parseFloat(document.getElementById('ngCount').value) || 0;
    const cycleTime = parseFloat(document.getElementById('cycleTime').value) || 0;
    const prodTime = parseFloat(document.getElementById('prodTime').value) || 0;
    const manPower = document.getElementById('manPower').value || "0";

    // Validation
    if (cycleTime <= 0 || prodTime <= 0) {
        alert("กรุณากรอก Cycle Time และ เวลาที่ใช้ผลิตให้ถูกต้อง (ต้องมากกว่า 0)");
        return;
    }

    // Calculation
    const totalSec = prodTime * 60;
    const theoreticalMax = totalSec / cycleTime;
    const bekido = (okCount / theoreticalMax) * 100;
    
    const totalProduced = okCount + ngCount;
    const ngRate = totalProduced > 0 ? (ngCount / totalProduced) * 100 : 0;

    // UI Updates
    displayResults(lineName, bekido, ngRate, okCount, ngCount, cycleTime, prodTime, manPower);
}

function displayResults(line, bekido, ng, ok, ngC, ct, time, man) {
    const resultArea = document.getElementById('resultArea');
    resultArea.style.display = 'block';

    document.getElementById('resLine').innerText = line;
    document.getElementById('resBekido').innerText = bekido.toFixed(1) + "%";
    document.getElementById('resNG').innerText = ng.toFixed(2) + "%";
    document.getElementById('resDetailText').innerText = `OK: ${ok} | NG: ${ngC} | CT: ${ct}s | Time: ${time}m | Man: ${man} Person`;
    
    // Populate Print Report
    document.getElementById('printDate').innerText = new Date().toLocaleString('th-TH');
    document.getElementById('printTableBody').innerHTML = `
        <tr>
            <td style="border: 1px solid #cbd5e1; padding: 8px; text-align: center;">${ok}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px; text-align: center;">${ngC}</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px; text-align: center;">${ct}s</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px; text-align: center;">${time}m</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px; text-align: center;">${man} Person</td>
        </tr>
    `;

    // Update Gauge
    const gauge = document.getElementById('bekidoGauge');
    gauge.style.setProperty('--percentage', Math.min(bekido, 100));
    document.getElementById('gaugeVal').innerText = bekido.toFixed(1) + "%";

    // Scroll to results
    resultArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetForm() {
    document.getElementById('lineName').value = "";
    document.getElementById('okCount').value = "";
    document.getElementById('ngCount').value = "";
    document.getElementById('cycleTime').value = "";
    document.getElementById('prodTime').value = "";
    document.getElementById('manPower').value = "";
    document.getElementById('resultArea').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function exportPDF() {
    if (document.getElementById('resultArea').style.display === 'none') {
        alert("กรุณาทำการคำนวณก่อนออกรายงาน PDF");
        return;
    }
    window.print();
}

// Global scope for onclick
window.calculate = calculate;
window.exportPDF = exportPDF;
window.resetForm = resetForm;
