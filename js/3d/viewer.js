// viewer.js — Three.js 3D 模型查看器
(function() {
  'use strict';

  let scene, camera, renderer, controls;
  let currentModel = null;
  let modelIndex = 0;
  let autoRotate = true;
  let initialized = false;
  let loadAttempted = false;

  function initThreeViewer() {
    const container = document.getElementById('three-container');
    if (!container || initialized) return;
    initialized = true;

    const rect = container.getBoundingClientRect();
    const width = container.clientWidth || rect.width || 300;
    const height = container.clientHeight || rect.height || 300;

    // Scene
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2, 1.5, 3);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2.0;
    controls.minDistance = 1.5;
    controls.maxDistance = 8;
    controls.target.set(0, 0, 0);

    // Lights
    const ambient = new THREE.AmbientLight(0x404060, 0.6);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xe0c080, 1.2);
    dirLight.position.set(2, 4, 3);
    scene.add(dirLight);
    const fillLight = new THREE.DirectionalLight(0x4466aa, 0.5);
    fillLight.position.set(-2, 1, -2);
    scene.add(fillLight);

    // Environmental light
    const hemi = new THREE.HemisphereLight(0x4466aa, 0x0a0a1a, 0.6);
    scene.add(hemi);

    // 占位几何体（无模型时显示）
    loadPlaceholderModel();

    // Handle resize
    window.addEventListener('resize', onResize);

    // Start loop
    animate();

    // 渲染缩略图
    renderThumbnails();

    document.getElementById('auto-rotate-btn')?.addEventListener('click', toggleAutoRotate);
    document.getElementById('prev-model')?.addEventListener('click', () => switchModel(-1));
    document.getElementById('next-model')?.addEventListener('click', () => switchModel(1));
  }

  function loadPlaceholderModel() {
    if (currentModel) { scene.remove(currentModel); currentModel = null; }
    const geo = new THREE.TorusKnotGeometry(0.8, 0.3, 100, 16);
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xe0c080,
      metalness: 0.8,
      roughness: 0.2,
      envMapIntensity: 1.0,
    });
    currentModel = new THREE.Mesh(geo, mat);
    currentModel.castShadow = true;
    scene.add(currentModel);
    document.getElementById('model-loading')?.classList.add('hidden');
  }

  function loadGLBModel(index) {
    if (!MODELS_3D[index]) { loadPlaceholderModel(); return; }

    const modelData = MODELS_3D[index];
    document.getElementById('model-loading')?.classList.remove('hidden');
    document.getElementById('model-name')?.classList.add('hidden');

    // Remove current
    if (currentModel) { scene.remove(currentModel); currentModel = null; }

    // Try to load .glb — if fails, fallback to placeholder
    const loader = new THREE.GLTFLoader();
    loader.load(
      modelData.file,
      (gltf) => {
        if (currentModel) scene.remove(currentModel);
        currentModel = gltf.scene;
        currentModel.scale.set(1, 1, 1);
        scene.add(currentModel);
        document.getElementById('model-loading')?.classList.add('hidden');
        document.getElementById('model-name')?.classList.remove('hidden');
        document.getElementById('model-name').textContent = modelData.name;
      },
      undefined,
      (err) => {
        console.warn('Failed to load 3D model, using placeholder:', err);
        loadPlaceholderModel();
        document.getElementById('model-loading')?.classList.add('hidden');
      }
    );
  }

  function switchModel(dir) {
    if (!MODELS_3D.length) return;
    modelIndex = (modelIndex + dir + MODELS_3D.length) % MODELS_3D.length;
    loadGLBModel(modelIndex);
    updateThumbnails();
  }

  function toggleAutoRotate() {
    autoRotate = !autoRotate;
    if (controls) controls.autoRotate = autoRotate;
    document.getElementById('auto-rotate-btn').textContent = autoRotate ? '⟳ 自动旋转' : '⟳ 已暂停';
  }

  function animate() {
    requestAnimationFrame(animate);
    if (controls) controls.update();
    if (renderer && scene && camera) renderer.render(scene, camera);
  }

  function onResize() {
    const container = document.getElementById('three-container');
    if (!container || !renderer) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function renderThumbnails() {
    const container = document.getElementById('model-thumbnails');
    if (!container) return;
    container.innerHTML = MODELS_3D.map((m, i) => `
      <div class="model-thumb ${i === modelIndex ? 'active' : ''}" data-index="${i}">${m.name.slice(0, 2)}</div>
    `).join('');

    container.querySelectorAll('.model-thumb').forEach(el => {
      el.addEventListener('click', () => {
        modelIndex = parseInt(el.dataset.index);
        loadGLBModel(modelIndex);
        updateThumbnails();
      });
    });
  }

  function updateThumbnails() {
    document.querySelectorAll('.model-thumb').forEach((el, i) => {
      el.classList.toggle('active', i === modelIndex);
    });
  }

  window.initThreeViewer = initThreeViewer;
})();
