import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildHeroScene, buildRoomById } from './roomBuilders.js';

class StageManager {
  constructor() {
    this.renderer = null;
    this.envTex = null;
    this.hero = null;
    this.heroCanvas = null;
    this.heroCamera = new THREE.PerspectiveCamera(34, 2, 0.1, 40);
    this.heroCamera.position.set(0, 0.15, 5.5);
    this.heroCamera.lookAt(0, 0, 0);

    this.rooms = new Map();
    this.cardCanvases = new Map();
    this.visibleIds = new Set();
    this.observer = null;

    this.modalRoomId = null;
    this.modalMount = null;
    this.defaultHalfH = 4.08;
    this.modalHalfH = 4.08;
    this.modalCamera = new THREE.OrthographicCamera(
      -this.defaultHalfH * 1.33,
      this.defaultHalfH * 1.33,
      this.defaultHalfH,
      -this.defaultHalfH,
      0.1,
      60
    );
    this.modalSpherical = { azimuth: Math.PI / 4, polar: 0.9553, radius: 14 };
    this.modalTargetSpherical = { azimuth: Math.PI / 4, polar: 0.9553, radius: 14 };
    this.modalTargetZoom = 1.72;
    this.modalLook = new THREE.Vector3(0.04, 1.32, 0.04);
    this.modalTargetLook = new THREE.Vector3(0.04, 1.32, 0.04);
    this.modalCleanupDrag = null;

    this.resultCanvas = null;
    this.resultRoomId = null;

    this.gridCamera = new THREE.OrthographicCamera(
      (-this.defaultHalfH * 4) / 3,
      (this.defaultHalfH * 4) / 3,
      this.defaultHalfH,
      -this.defaultHalfH,
      0.1,
      60
    );
    this.offscreenW = 680;
    this.offscreenH = 510;

    this.rafId = null;
    this.lastTime = performance.now();
    this.elapsed = 0;
    this.lastGridDraw = 0;
    this.snowEnabled = true;

    this.ensureObserver();
  }

  ensureRenderer() {
    if (this.renderer) return this.renderer;
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(this.offscreenW, this.offscreenH, false);

    // Build shared soft studio IBL for Spline-like velvety clay shading
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.renderer = renderer;
    return renderer;
  }

  ensureObserver() {
    if (typeof IntersectionObserver === 'undefined') return;
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.dataset.roomId;
          if (!id) continue;
          if (e.isIntersecting) {
            this.visibleIds.add(id);
          } else {
            this.visibleIds.delete(id);
          }
        }
      },
      { rootMargin: '160px 0px' }
    );
  }

  getOrBuildRoom(id) {
    if (!this.rooms.has(id)) {
      this.ensureRenderer();
      const room = buildRoomById(id);
      if (this.envTex) {
        room.scene.environment = this.envTex;
        room.scene.environmentIntensity = 0.24;
      }
      room.setSnowVisible(this.snowEnabled);
      this.rooms.set(id, room);
    }
    return this.rooms.get(id);
  }

  start() {
    if (this.rafId) return;
    this.lastTime = performance.now();
    const tick = (now) => {
      this.rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - this.lastTime) / 1000, 0.08);
      this.lastTime = now;
      this.elapsed += dt;
      this.renderFrame(now, dt);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  setHeroCanvas(canvas) {
    this.heroCanvas = canvas;
    if (canvas && !this.hero) {
      this.ensureRenderer();
      this.hero = buildHeroScene();
      if (this.envTex) {
        this.hero.scene.environment = this.envTex;
        this.hero.scene.environmentIntensity = 0.8;
      }
    }
    this.start();
  }

  clearGallery() {
    if (this.observer) {
      for (const c of this.cardCanvases.values()) {
        this.observer.unobserve(c);
      }
    }
    this.cardCanvases.clear();
    this.visibleIds.clear();
  }

  registerCardCanvas(id, canvas) {
    this.getOrBuildRoom(id);
    canvas.dataset.roomId = id;
    this.cardCanvases.set(id, canvas);
    this.visibleIds.add(id);
    if (this.observer) {
      this.observer.observe(canvas);
    }
    this.start();
  }

  setResultCanvas(canvas, roomId) {
    this.resultCanvas = canvas;
    this.resultRoomId = roomId;
    if (canvas && roomId) {
      this.getOrBuildRoom(roomId);
    }
    this.start();
  }

  setSnowVisible(vis) {
    this.snowEnabled = vis;
    for (const room of this.rooms.values()) {
      room.setSnowVisible(vis);
    }
  }

  openModal(id, mountEl) {
    const renderer = this.ensureRenderer();
    this.modalRoomId = id;
    this.modalMount = mountEl;

    const room = this.getOrBuildRoom(id);
    room.setDetailFactor(1);

    const ov = room.cameraPresets.overview;
    const inside = room.cameraPresets.inside;
    this.modalSpherical = { azimuth: ov.azimuth, polar: ov.polar, radius: ov.radius ?? 14 };
    this.modalTargetSpherical = { azimuth: inside.azimuth, polar: inside.polar, radius: inside.radius ?? 14 };
    this.modalHalfH = inside.halfH ?? this.defaultHalfH;
    this.modalCamera.zoom = ov.zoom ?? 1.0;
    this.modalTargetZoom = inside.zoom ?? 1.72;
    this.modalLook.set(...ov.target);
    this.modalTargetLook.set(...inside.target);

    mountEl.innerHTML = '';
    const dom = renderer.domElement;
    dom.style.width = '100%';
    dom.style.height = '100%';
    dom.style.display = 'block';
    mountEl.appendChild(dom);

    this.resizeModal();
    this.attachDrag(mountEl, room);
    this.start();
  }

  setModalPreset(presetName) {
    if (!this.modalRoomId) return;
    const room = this.getOrBuildRoom(this.modalRoomId);
    const preset = room.cameraPresets[presetName] || room.cameraPresets.inside;
    this.modalTargetSpherical = { azimuth: preset.azimuth, polar: preset.polar, radius: preset.radius ?? 14 };
    this.modalTargetZoom = preset.zoom ?? 1.72;
    this.modalTargetLook.set(...preset.target);
  }

  updateOrthoAspect(cam, halfH, aspect) {
    cam.left = -halfH * aspect;
    cam.right = halfH * aspect;
    cam.top = halfH;
    cam.bottom = -halfH;
    cam.updateProjectionMatrix();
  }

  resizeModal() {
    if (!this.renderer || !this.modalMount) return;
    const w = Math.max(240, this.modalMount.clientWidth || 520);
    const h = Math.max(220, this.modalMount.clientHeight || 420);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    this.updateOrthoAspect(this.modalCamera, this.modalHalfH || this.defaultHalfH, w / h);
  }

  attachDrag(el, room) {
    if (this.modalCleanupDrag) this.modalCleanupDrag();
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let moved = 0;

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      moved = 0;
      el.setPointerCapture?.(e.pointerId);
    };

    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      moved += Math.hypot(dx, dy);

      this.modalTargetSpherical.azimuth = Math.max(
        -0.25,
        Math.min(Math.PI / 2 + 0.25, this.modalTargetSpherical.azimuth - dx * 0.0085)
      );
      this.modalTargetSpherical.polar = Math.max(
        0.52,
        Math.min(1.32, this.modalTargetSpherical.polar - dy * 0.0065)
      );
    };

    const onUp = (e) => {
      if (!dragging) return;
      dragging = false;
      el.releasePointerCapture?.(e.pointerId);
      if (moved < 7) {
        room.triggerTap();
      }
    };

    const onWheel = (e) => {
      e.preventDefault();
      this.modalTargetZoom = Math.max(
        0.85,
        Math.min(3.2, this.modalTargetZoom - e.deltaY * 0.0022)
      );
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    el.addEventListener('wheel', onWheel, { passive: false });

    this.modalCleanupDrag = () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      el.removeEventListener('wheel', onWheel);
    };
  }

  closeModal() {
    if (this.modalCleanupDrag) {
      this.modalCleanupDrag();
      this.modalCleanupDrag = null;
    }
    if (this.modalRoomId && this.rooms.has(this.modalRoomId)) {
      this.rooms.get(this.modalRoomId).setDetailFactor(0);
    }
    if (this.renderer && this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
    this.modalRoomId = null;
    this.modalMount = null;
    if (this.renderer) {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.setSize(this.offscreenW, this.offscreenH, false);
    }
  }

  blitToCanvas(targetCanvas) {
    const src = this.renderer.domElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rectW = Math.max(160, Math.round(targetCanvas.clientWidth * dpr));
    const rectH = Math.max(120, Math.round(targetCanvas.clientHeight * dpr));
    if (targetCanvas.width !== rectW || targetCanvas.height !== rectH) {
      targetCanvas.width = rectW;
      targetCanvas.height = rectH;
    }
    const ctx = targetCanvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
    ctx.drawImage(src, 0, 0, targetCanvas.width, targetCanvas.height);
  }

  positionCameraFromSpherical(cam, sph, lookVec) {
    const sinP = Math.sin(sph.polar);
    cam.position.set(
      lookVec.x + sph.radius * sinP * Math.sin(sph.azimuth),
      lookVec.y + sph.radius * Math.cos(sph.polar),
      lookVec.z + sph.radius * sinP * Math.cos(sph.azimuth)
    );
    cam.lookAt(lookVec);
  }

  renderFrame(now, dt) {
    const renderer = this.ensureRenderer();

    // 1. Modal Zoomed-In View (60fps priority)
    if (this.modalRoomId && this.modalMount) {
      this.resizeModal();
      const room = this.getOrBuildRoom(this.modalRoomId);
      room.update(this.elapsed, dt);

      const ease = Math.min(1, dt * 7.5);
      this.modalSpherical.azimuth += (this.modalTargetSpherical.azimuth - this.modalSpherical.azimuth) * ease;
      this.modalSpherical.polar += (this.modalTargetSpherical.polar - this.modalSpherical.polar) * ease;
      this.modalSpherical.radius += (this.modalTargetSpherical.radius - this.modalSpherical.radius) * ease;
      this.modalLook.lerp(this.modalTargetLook, ease);

      if (Math.abs(this.modalCamera.zoom - this.modalTargetZoom) > 0.002) {
        this.modalCamera.zoom += (this.modalTargetZoom - this.modalCamera.zoom) * ease;
        this.modalCamera.updateProjectionMatrix();
      }

      this.positionCameraFromSpherical(this.modalCamera, this.modalSpherical, this.modalLook);
      renderer.setClearColor(0x181314, 1);
      renderer.render(room.scene, this.modalCamera);
      return;
    }

    // Throttle offscreen blitting cleanly to ~30fps
    if (now - this.lastGridDraw < 30) return;
    const gridDt = Math.max(dt, 0.032);
    this.lastGridDraw = now;

    // 2. Hero Canvas
    if (this.heroCanvas && this.heroCanvas.isConnected && this.hero) {
      const w = 640;
      const h = 320;
      if (renderer.domElement.width !== w || renderer.domElement.height !== h) {
        renderer.setPixelRatio(1);
        renderer.setSize(w, h, false);
      }
      this.heroCamera.aspect = this.heroCanvas.clientWidth / Math.max(1, this.heroCanvas.clientHeight);
      this.heroCamera.updateProjectionMatrix();
      this.hero.update(this.elapsed, gridDt);
      renderer.setClearColor(0x000000, 0);
      renderer.render(this.hero.scene, this.heroCamera);
      this.blitToCanvas(this.heroCanvas);
      return;
    }

    // 3. Result Preview Canvas
    if (this.resultCanvas && this.resultCanvas.isConnected && this.resultRoomId) {
      const w = 720;
      const h = 405;
      if (renderer.domElement.width !== w || renderer.domElement.height !== h) {
        renderer.setPixelRatio(1);
        renderer.setSize(w, h, false);
      }
      const room = this.getOrBuildRoom(this.resultRoomId);
      room.setDetailFactor(0.8);
      room.update(this.elapsed, gridDt);
      const ov = room.cameraPresets.inside;
      const gentleAz = ov.azimuth + Math.sin(this.elapsed * 0.4) * 0.07;
      const aspect = this.resultCanvas.clientWidth / Math.max(1, this.resultCanvas.clientHeight);
      this.gridCamera.zoom = (ov.zoom ?? 1.72) * 0.84;
      this.updateOrthoAspect(this.gridCamera, ov.halfH ?? this.defaultHalfH, aspect);
      this.positionCameraFromSpherical(
        this.gridCamera,
        { azimuth: gentleAz, polar: ov.polar - 0.05, radius: ov.radius ?? 14 },
        new THREE.Vector3(...ov.target)
      );
      renderer.setClearColor(0x181314, 1);
      renderer.render(room.scene, this.gridCamera);
      this.blitToCanvas(this.resultCanvas);
      return;
    }

    // 4. Gallery Cards (only visible cards in viewport)
    if (this.cardCanvases.size > 0) {
      if (renderer.domElement.width !== this.offscreenW || renderer.domElement.height !== this.offscreenH) {
        renderer.setPixelRatio(1);
        renderer.setSize(this.offscreenW, this.offscreenH, false);
      }
      renderer.setClearColor(0x181314, 1);

      for (const [id, canvas] of this.cardCanvases.entries()) {
        if (!canvas.isConnected || !this.visibleIds.has(id)) continue;
        const room = this.getOrBuildRoom(id);
        room.update(this.elapsed, gridDt);
        const ov = room.cameraPresets.overview;
        const aspect = canvas.clientWidth && canvas.clientHeight ? canvas.clientWidth / canvas.clientHeight : 4 / 3;
        this.gridCamera.zoom = ov.zoom ?? 1.0;
        this.updateOrthoAspect(this.gridCamera, ov.halfH ?? this.defaultHalfH, aspect);
        const swayAz = ov.azimuth + Math.sin(this.elapsed * 0.35 + id.length) * 0.032;
        this.positionCameraFromSpherical(
          this.gridCamera,
          { azimuth: swayAz, polar: ov.polar, radius: ov.radius ?? 14 },
          new THREE.Vector3(...ov.target)
        );
        renderer.render(room.scene, this.gridCamera);
        this.blitToCanvas(canvas);
      }
    }
  }
}

export const stageManager = new StageManager();
