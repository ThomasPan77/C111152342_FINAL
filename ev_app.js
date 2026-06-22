document.addEventListener('DOMContentLoaded', async () => {
    let evChart = null;
    let rawData = [];
    
    const totalStationsEl = document.getElementById('total-stations-count');
    const topDistrictEl = document.getElementById('top-district');
    const totalPilesEl = document.getElementById('total-piles');
    const districtCountEl = document.getElementById('district-count');
    const controlBtns = document.querySelectorAll('.control-btn');

    try {
        const response = await fetch('ev_data.json');
        if (!response.ok) throw new Error('Data not found');
        rawData = await response.json();
        
        processAndRender(rawData, 'count');
        updateInsights(rawData);
    } catch (error) {
        console.error('Error fetching EV data:', error);
        totalStationsEl.textContent = '載入失敗';
    }

    controlBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            controlBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            const metric = e.target.getAttribute('data-metric');
            processAndRender(rawData, metric);
        });
    });

    function processAndRender(data, metric) {
        const districtData = {};
        
        data.forEach(station => {
            const dist = station.district;
            if (!districtData[dist]) {
                districtData[dist] = { count: 0, piles: 0 };
            }
            districtData[dist].count += 1;
            districtData[dist].piles += station.total_piles;
        });

        const sortedDistricts = Object.keys(districtData).sort((a, b) => {
            return districtData[b][metric] - districtData[a][metric];
        });

        const labels = sortedDistricts;
        const values = sortedDistricts.map(d => districtData[d][metric]);

        renderChart(labels, values, metric);
    }

    function renderChart(labels, values, metric) {
        const ctx = document.getElementById('evChart').getContext('2d');
        
        const primaryColor = metric === 'count' ? '#3b82f6' : '#8b5cf6';
        const primaryColorAlpha = metric === 'count' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(139, 92, 246, 0.2)';
        
        if (evChart) {
            evChart.destroy();
        }

        const gradientFill = ctx.createLinearGradient(0, 0, 0, 400);
        gradientFill.addColorStop(0, primaryColorAlpha);
        gradientFill.addColorStop(1, 'rgba(0, 0, 0, 0)');

        const labelText = metric === 'count' ? '充電站點數 (座)' : '總充電樁數 (格)';

        evChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: labelText,
                    data: values,
                    borderColor: primaryColor,
                    backgroundColor: gradientFill,
                    borderWidth: 2,
                    borderRadius: 5,
                    hoverBackgroundColor: primaryColor
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(9, 10, 21, 0.95)',
                        titleColor: '#fff',
                        bodyColor: '#e2e8f0',
                        borderColor: 'rgba(255,255,255,0.06)',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.03)' },
                        ticks: { color: '#94a3b8' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                },
                interaction: { intersect: false, mode: 'index' }
            }
        });
    }

    function updateInsights(data) {
        const totalStations = data.length;
        let highestDistrict = '';
        let highestCount = 0;
        let totalPiles = 0;
        
        const districtCountMap = {};

        data.forEach(station => {
            totalPiles += station.total_piles;
            const dist = station.district;
            districtCountMap[dist] = (districtCountMap[dist] || 0) + 1;
            
            if (districtCountMap[dist] > highestCount) {
                highestCount = districtCountMap[dist];
                highestDistrict = dist;
            }
        });

        animateNumber(totalStationsEl, 0, totalStations, 1200);
        
        topDistrictEl.textContent = `${highestDistrict} (${highestCount}座)`;
        totalPilesEl.textContent = totalPiles.toLocaleString();
        districtCountEl.textContent = Object.keys(districtCountMap).length.toString();
    }
    
    function animateNumber(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentVal = Math.floor(progress * (end - start) + start);
            element.innerHTML = currentVal;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.innerHTML = end;
            }
        };
        window.requestAnimationFrame(step);
    }
});