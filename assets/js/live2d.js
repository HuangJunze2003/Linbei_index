// Live2D 看板娘
window.PIXI = PIXI;

window.addEventListener('load', function() {
  setTimeout(function() {
    const container = document.getElementById('live2d-container');
    const canvas = document.getElementById('live2d-canvas');
    if (!container || !canvas) return;

    const app = new PIXI.Application({
      view: canvas,
      transparent: true,
      backgroundAlpha: 0,
      width: 280,
      height: 350
    });

    const modelUrl = 'https://cdn.jsdelivr.net/gh/guansss/pixi-live2d-display/test/assets/shizuku/shizuku.model.json';

    PIXI.live2d.Live2DModel.from(modelUrl).then(model => {
      app.stage.addChild(model);
      model.scale.set(0.12);
      model.x = 140;
      model.y = 200;

      model.on('hit', areas => {
        if (areas.length > 0) model.motion('tap_body');
      });

      window.live2dModel = model;
    }).catch(err => console.error('Live2D 加载失败:', err));

    document.getElementById('live2d-hide')?.addEventListener('click', () => {
      container.style.display = 'none';
      document.getElementById('live2d-show').style.display = 'block';
      localStorage.setItem('live2d-hidden', 'true');
    });

    document.getElementById('live2d-show')?.addEventListener('click', () => {
      container.style.display = 'block';
      document.getElementById('live2d-show').style.display = 'none';
      localStorage.removeItem('live2d-hidden');
    });

    if (localStorage.getItem('live2d-hidden') === 'true') {
      container.style.display = 'none';
      document.getElementById('live2d-show').style.display = 'block';
    }
  }, 1000);
});
