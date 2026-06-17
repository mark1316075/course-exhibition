// charts.js — 数据看板雷达图（Chart.js）
(function() {
  'use strict';

  let radarChart = null;
  let hasRendered = false;

  // 渲染数据卡片（由 index.html 调用填充）
  function renderStatCards() {
    const container = document.getElementById('stat-cards');
    if (!container) return;
    container.innerHTML = COURSE_DATA.stats.map(s => `
      <div class="stat-card fade-in-up stagger-${COURSE_DATA.stats.indexOf(s) + 1}">
        <div class="number" data-count="${s.value}">${s.value}</div>
        <div class="label">${s.label}</div>
      </div>
    `).join('');
  }

  // 渲染雷达图（仅一次）
  function renderCharts() {
    const canvas = document.getElementById('radar-chart');
    if (!canvas || hasRendered) return;
    hasRendered = true;

    const ctx = canvas.getContext('2d');
    radarChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: COURSE_DATA.radarLabels,
        datasets: [{
          label: '技能掌握度',
          data: COURSE_DATA.radarData,
          backgroundColor: 'rgba(224, 192, 128, 0.12)',
          borderColor: '#e0c080',
          borderWidth: 2,
          pointBackgroundColor: '#e0c080',
          pointBorderColor: '#1a1a2e',
          pointBorderWidth: 2,
          pointRadius: 4,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: {
              stepSize: 20,
              color: 'rgba(255,255,255,0.3)',
              font: { size: 10 },
            },
            grid: { color: 'rgba(255,255,255,0.08)' },
            angleLines: { color: 'rgba(255,255,255,0.08)' },
            pointLabels: {
              color: 'rgba(255,255,255,0.7)',
              font: { size: 11 },
            },
          }
        }
      }
    });
  }

  // 暴露给 main.js 调用
  window.renderCharts = renderCharts;
  window.renderStatCards = renderStatCards;

  // 页面加载时先渲染数据卡片
  if (document.readyState === 'complete') renderStatCards();
  else window.addEventListener('load', renderStatCards);
})();
