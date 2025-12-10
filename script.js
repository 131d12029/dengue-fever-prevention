// ========== 載入動畫 ==========
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loading-screen');
    
    // 延遲 1.5 秒後隱藏載入畫面
    setTimeout(function() {
        loadingScreen.classList.add('hidden');
        
        // 載入完成後觸發首頁動畫
        setTimeout(function() {
            const homeElements = document.querySelectorAll('#home .scroll-animate');
            homeElements.forEach(element => {
                element.classList.add('animated');
            });
        }, 100);
    }, 1500);
});

// ========== 回到頂部按鈕 ==========
const backToTopButton = document.getElementById('back-to-top');

// 監聽滾動事件
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

// 點擊回到頂部
backToTopButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========== 滾動動畫 ==========
function checkScroll() {
    const animateElements = document.querySelectorAll('.scroll-animate:not(.animated)');
    
    animateElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;
        
        // 當元素進入視窗時觸發動畫
        if (elementTop < windowHeight * 0.85 && elementBottom > 0) {
            element.classList.add('animated');
        }
    });
}

// 監聽滾動事件以觸發動畫
window.addEventListener('scroll', checkScroll);

// 頁面載入時檢查一次
window.addEventListener('load', checkScroll);

// ========== 頁面跳轉功能 ==========
document.addEventListener('DOMContentLoaded', function() {
    // 取得所有導航連結和按鈕
    const navLinks = document.querySelectorAll('.nav-link');
    const buttons = document.querySelectorAll('.btn');
    const pages = document.querySelectorAll('.page');

    // 顯示指定頁面的函數
    function showPage(pageId) {
        // 隱藏所有頁面
        pages.forEach(page => {
            page.classList.remove('active');
        });

        // 移除所有導航連結的 active 狀態
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // 顯示目標頁面
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            
            // 重置該頁面的滾動動畫
            const pageAnimateElements = targetPage.querySelectorAll('.scroll-animate');
            pageAnimateElements.forEach(element => {
                element.classList.remove('animated');
            });
            
            // 延遲後觸發動畫
            setTimeout(function() {
                checkScroll();
            }, 100);
        }

        // 將對應的導航連結設為 active
        const activeNavLink = document.querySelector(`.nav-link[href="#${pageId}"]`);
        if (activeNavLink) {
            activeNavLink.classList.add('active');
        }

        // 滾動到頁面頂部
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // 處理導航連結點擊
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('href').substring(1);
            showPage(pageId);
        });
    });

    // 處理按鈕點擊
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('href').substring(1);
            showPage(pageId);
        });
    });

    // 處理瀏覽器前進後退按鈕
    window.addEventListener('hashchange', function() {
        const pageId = window.location.hash.substring(1) || 'home';
        showPage(pageId);
    });

    // 頁面載入時檢查 URL hash
    const initialHash = window.location.hash.substring(1);
    if (initialHash) {
        showPage(initialHash);
    } else {
        showPage('home');
    }
});

// ========== 數據統計功能 ==========
let dengueData = [];
let dengueChart = null;

// 簡單的 CSV 解析函數
function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    result.push(current.trim());
    
    return result;
}

// 載入 CSV 數據
async function loadCSVData() {
    try {
        console.log('🔄 開始載入 CSV 檔案...');
        console.log('📁 檔案路徑: 20241-202550-20231231-20.csv');
        
        // 嘗試從 CSV 檔案載入
        const response = await fetch('20241-202550-20231231-20.csv');
        
        if (!response.ok) {
            console.warn('⚠️ CSV 載入失敗，使用備用數據');
            throw new Error(`HTTP 錯誤! 狀態碼: ${response.status}`);
        }
        
        const csvText = await response.text();
        console.log('✅ CSV 檔案載入成功！');
        console.log('📏 檔案大小:', csvText.length, '字元');
        
        // 解析 CSV
        const lines = csvText.trim().split('\n');
        console.log('📊 總行數:', lines.length);
        
        // 顯示標題行
        console.log('📋 標題行:', lines[0]);
        
        // 跳過標題行，解析數據
        dengueData = [];
        
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;
            
            const values = parseCSVLine(line);
            
            if (values.length >= 6) {
                const data = {
                    week: values[0],
                    excluded: parseInt(values[1]) || 0,
                    testing: parseInt(values[2]) || 0,
                    confirmed: parseInt(values[3]) || 0,
                    warning: parseFloat(values[4]) || 0,
                    threshold: parseFloat(values[5]) || 0
                };
                dengueData.push(data);
            }
        }
        
        console.log('✅ 成功解析', dengueData.length, '筆數據');
        console.log('📊 範例數據（第1筆）:', dengueData[0]);
        console.log('📊 範例數據（第2筆）:', dengueData[1]);
        console.log('📊 範例數據（最後一筆）:', dengueData[dengueData.length - 1]);
        
        if (dengueData.length === 0) {
            throw new Error('沒有成功解析到任何數據');
        }
        
        // 更新統計卡片
        console.log('🔢 更新統計卡片...');
        updateStatCards();
        
        // 建立圖表
        console.log('📈 建立圖表...');
        createChart('all');
        
        // 更新高峰資訊
        console.log('⭐ 更新高峰資訊...');
        updatePeakInfo();
        
        console.log('🎉 所有數據載入完成！');
        return Promise.resolve();
        
    } catch (error) {
        console.error('❌ CSV 載入失敗:', error.message);
        console.log('💡 嘗試使用備用數據...');
        
        // 使用備用數據
        if (typeof backupDengueData !== 'undefined' && backupDengueData.length > 0) {
            console.log('✅ 使用備用數據');
            dengueData = backupDengueData;
            
            console.log('📊 備用數據筆數:', dengueData.length);
            console.log('📊 範例數據:', dengueData[0]);
            
            // 更新統計卡片
            console.log('🔢 更新統計卡片...');
            updateStatCards();
            
            // 建立圖表
            console.log('📈 建立圖表...');
            createChart('all');
            
            // 更新高峰資訊
            console.log('⭐ 更新高峰資訊...');
            updatePeakInfo();
            
            console.log('🎉 使用備用數據載入完成！');
            return Promise.resolve();
        } else {
            console.error('❌ 備用數據也不可用');
            alert('數據載入失敗，請確認檔案是否正確');
            return Promise.reject(error);
        }
    }
}

// 更新統計卡片（帶動畫計數器）
function updateStatCards() {
    const total2024 = dengueData.filter(d => d.week.startsWith('2024')).reduce((sum, d) => sum + d.confirmed, 0);
    const total2025 = dengueData.filter(d => d.week.startsWith('2025')).reduce((sum, d) => sum + d.confirmed, 0);
    const totalAll = total2024 + total2025;
    const lastData = dengueData[dengueData.length - 1];
    const testing = lastData ? lastData.testing : 0;
    
    console.log('統計數據:', {
        total2024,
        total2025,
        totalAll,
        testing
    });
    
    // 設定目標值
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length >= 4) {
        statNumbers[0].dataset.target = totalAll;
        statNumbers[1].dataset.target = total2024;
        statNumbers[2].dataset.target = total2025;
        statNumbers[3].dataset.target = testing;
    }
}

// 數字動畫計數器
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// 啟動計數器動畫
function startCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(element => {
        const target = parseInt(element.dataset.target);
        animateCounter(element, target);
    });
}

// 建立圖表
function createChart(year = 'all') {
    const canvas = document.getElementById('dengueChart');
    if (!canvas) {
        console.error('找不到圖表 canvas 元素');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    // 過濾數據
    let filteredData = dengueData;
    if (year === '2024') {
        filteredData = dengueData.filter(d => d.week.startsWith('2024'));
    } else if (year === '2025') {
        filteredData = dengueData.filter(d => d.week.startsWith('2025'));
    }
    
    console.log(`顯示 ${year} 年數據，共 ${filteredData.length} 筆`);
    
    // 準備圖表資料
    const labels = filteredData.map(d => {
        const weekNum = d.week.slice(-2);
        const yearNum = d.week.slice(0, 4);
        return `${yearNum}-W${weekNum}`;
    });
    
    const confirmedCases = filteredData.map(d => d.confirmed);
    const warningValues = filteredData.map(d => d.warning);
    const thresholdValues = filteredData.map(d => d.threshold);
    
    console.log('確診病例範圍:', Math.min(...confirmedCases), '-', Math.max(...confirmedCases));
    
    // 銷毀舊圖表
    if (dengueChart) {
        dengueChart.destroy();
    }
    
    // 建立新圖表
    dengueChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '確定病例數',
                    data: confirmedCases,
                    borderColor: '#ff6b6b',
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true,
                    pointRadius: 4,
                    pointHoverRadius: 6
                },
                {
                    label: '預警值',
                    data: warningValues,
                    borderColor: '#ffc107',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    tension: 0,
                    pointRadius: 0
                },
                {
                    label: '流行閾值',
                    data: thresholdValues,
                    borderColor: '#f44336',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [10, 5],
                    tension: 0,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: {
                            size: 14,
                            family: "'Microsoft JhengHei', Arial, sans-serif"
                        },
                        padding: 15,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        title: function(context) {
                            return '週別：' + context[0].label;
                        },
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.datasetIndex === 0) {
                                label += context.parsed.y + ' 例';
                            } else {
                                label += context.parsed.y.toFixed(1);
                            }
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100, // 設置最大值以便更好地顯示數據
                    ticks: {
                        font: {
                            size: 12
                        },
                        stepSize: 10
                    },
                    title: {
                        display: true,
                        text: '病例數',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 10
                        },
                        maxRotation: 45,
                        minRotation: 45,
                        autoSkip: true,
                        maxTicksLimit: 20
                    },
                    title: {
                        display: true,
                        text: '週別',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

// 更新高峰資訊
function updatePeakInfo() {
    const data2024 = dengueData.filter(d => d.week.startsWith('2024'));
    const data2025 = dengueData.filter(d => d.week.startsWith('2025'));
    
    if (data2024.length === 0 || data2025.length === 0) {
        console.error('數據不足，無法計算高峰');
        return;
    }
    
    // 找出最高峰
    const peak2024 = data2024.reduce((max, d) => d.confirmed > max.confirmed ? d : max, data2024[0]);
    const peak2025 = data2025.reduce((max, d) => d.confirmed > max.confirmed ? d : max, data2025[0]);
    
    console.log('2024年最高峰:', peak2024);
    console.log('2025年最高峰:', peak2025);
    
    const peak2024Element = document.getElementById('peak2024');
    const peak2025Element = document.getElementById('peak2025');
    
    if (peak2024Element) {
        peak2024Element.textContent = 
            `第${peak2024.week.slice(-2)}週 - ${peak2024.confirmed}例確診`;
    }
    
    if (peak2025Element) {
        peak2025Element.textContent = 
            `第${peak2025.week.slice(-2)}週 - ${peak2025.confirmed}例確診`;
    }
}

// 圖表按鈕切換
document.addEventListener('DOMContentLoaded', function() {
    const chartButtons = document.querySelectorAll('.chart-btn');
    
    chartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有 active 狀態
            chartButtons.forEach(btn => btn.classList.remove('active'));
            // 添加 active 狀態到當前按鈕
            this.classList.add('active');
            
            // 更新圖表
            const year = this.dataset.year;
            createChart(year);
        });
    });
});

// 當切換到統計頁面時載入數據
document.addEventListener('DOMContentLoaded', function() {
    // 監聽所有指向統計頁面的連結
    const statsLinks = document.querySelectorAll('a[href="#statistics"]');
    
    statsLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('點擊統計頁面連結');
            
            // 延遲載入數據，確保頁面已切換
            setTimeout(() => {
                if (dengueData.length === 0) {
                    console.log('開始載入 CSV 數據');
                    loadCSVData().then(() => {
                        // 數據載入完成後啟動計數器
                        setTimeout(() => {
                            startCounters();
                        }, 300);
                    });
                } else {
                    console.log('數據已存在，啟動計數器');
                    startCounters();
                }
            }, 100);
        });
    });
    
    // 如果直接進入統計頁面
    if (window.location.hash === '#statistics') {
        console.log('直接進入統計頁面');
        setTimeout(() => {
            loadCSVData().then(() => {
                setTimeout(() => {
                    startCounters();
                }, 300);
            });
        }, 500);
    }
});

// 監聽滾動以觸發計數器動畫
window.addEventListener('scroll', function() {
    const statsGrid = document.querySelector('#statistics .stats-grid');
    if (statsGrid && statsGrid.classList.contains('animated') && !statsGrid.dataset.counted && dengueData.length > 0) {
        statsGrid.dataset.counted = 'true';
        startCounters();
    }
});