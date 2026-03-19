// 等待 live2d-widget 加载完成
window.addEventListener('load', function() {
  if (typeof L2Dwidget !== 'undefined') {
    L2Dwidget.init({
      model: {
        jsonPath: 'https://unpkg.com/live2d-widget-model-shizuku@1.0.5/assets/shizuku.model.json',
        scale: 1
      },
      display: {
        position: 'right',
        width: 150,
        height: 300,
        hOffset: 0,
        vOffset: -20
      },
      mobile: {
        show: true,
        scale: 0.8
      },
      react: {
        opacity: 0.8
      }
    });
  }
});