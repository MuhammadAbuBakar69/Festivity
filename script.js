// ============================================
// PRELOADER ANIMATION
// ============================================
const preloader = document.querySelector('.preloader');
const preloaderChars = document.querySelectorAll('.preloader-text .char');
const preloaderTagline = document.querySelector('.preloader-tagline');
const preloaderCounter = document.querySelector('.preloader-counter');
const preloaderLine = document.querySelector('.preloader-line');
const contentWrapper = document.querySelector('.content-wrapper');

// Animate preloader
const preloaderTl = gsap.timeline();

preloaderTl
  .to(preloaderChars, {
    y: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.05,
    ease: "power3.out"
  })
  .to(preloaderTagline, {
    opacity: 0.6,
    duration: 0.8,
    ease: "power2.out"
  }, "-=0.4");

// Counter animation
let counter = { value: 0 };
gsap.to(counter, {
  value: 100,
  duration: 2.5,
  ease: "power2.inOut",
  onUpdate: () => {
    preloaderCounter.textContent = Math.round(counter.value);
  }
});

gsap.to(preloaderLine, {
  width: "100%",
  duration: 2.5,
  ease: "power2.inOut"
});

// ============================================
// THREE.JS SCENE SETUP
// ============================================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(25, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 24;

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#webgl"),
  antialias: true,
  alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// Orbit Controls
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enableZoom = false;
controls.enablePan = false;
controls.rotateSpeed = 0.3;

// Sphere positions and radii
const radii = [
  1, 0.6, 0.8, 0.4, 0.9, 0.7, 0.9, 0.3, 0.2, 0.5, 0.6, 0.4, 0.5, 0.6, 0.7, 0.3, 0.4, 0.8, 0.7, 0.5,
  0.4, 0.6, 0.35, 0.38, 0.9, 0.3, 0.6, 0.4, 0.2, 0.35, 0.5, 0.15, 0.2, 0.25, 0.4, 0.8, 0.76, 0.8,
  1, 0.8, 0.7, 0.8, 0.3, 0.5, 0.6, 0.55, 0.42, 0.75, 0.66, 0.6, 0.7, 0.5, 0.6, 0.35, 0.35, 0.35,
  0.8, 0.6, 0.7, 0.8, 0.4, 0.89, 0.3, 0.3, 0.6, 0.4, 0.2, 0.52, 0.5, 0.15, 0.2, 0.25, 0.4, 0.8,
  0.76, 0.8, 1, 0.8, 0.7, 0.8, 0.3, 0.5, 0.6, 0.8, 0.7, 0.75, 0.66, 0.6, 0.7, 0.5, 0.6, 0.35,
  0.35, 0.35, 0.8, 0.6, 0.7, 0.8, 0.4, 0.89, 0.3
];

const positions = [
  { x: 0, y: 0, z: 0 }, { x: 1.2, y: 0.9, z: -0.5 }, { x: 1.8, y: -0.3, z: 0 },
  { x: -1, y: -1, z: 0 }, { x: -1, y: 1.62, z: 0 }, { x: -1.65, y: 0, z: -0.4 },
  { x: -2.13, y: -1.54, z: -0.4 }, { x: 0.8, y: 0.94, z: 0.3 }, { x: 0.5, y: -1, z: 1.2 },
  { x: -0.16, y: -1.2, z: 0.9 }, { x: 1.5, y: 1.2, z: 0.8 }, { x: 0.5, y: -1.58, z: 1.4 },
  { x: -1.5, y: 1, z: 1.15 }, { x: -1.5, y: -1.5, z: 0.99 }, { x: -1.5, y: -1.5, z: -1.9 },
  { x: 1.85, y: 0.8, z: 0.05 }, { x: 1.5, y: -1.2, z: -0.75 }, { x: 0.9, y: -1.62, z: 0.22 },
  { x: 0.45, y: 2, z: 0.65 }, { x: 2.5, y: 1.22, z: -0.2 }, { x: 2.35, y: 0.7, z: 0.55 },
  { x: -1.8, y: -0.35, z: 0.85 }, { x: -1.02, y: 0.2, z: 0.9 }, { x: 0.2, y: 1, z: 1 },
  { x: -2.88, y: 0.7, z: 1 }, { x: -2, y: -0.95, z: 1.5 }, { x: -2.3, y: 2.4, z: -0.1 },
  { x: -2.5, y: 1.9, z: 1.2 }, { x: -1.8, y: 0.37, z: 1.2 }, { x: -2.4, y: 1.42, z: 0.05 },
  { x: -2.72, y: -0.9, z: 1.1 }, { x: -1.8, y: -1.34, z: 1.67 }, { x: -1.6, y: 1.66, z: 0.91 },
  { x: -2.8, y: 1.58, z: 1.69 }, { x: -2.97, y: 2.3, z: 0.65 }, { x: 1.1, y: -0.2, z: -1.45 },
  { x: -4, y: 1.78, z: 0.38 }, { x: 0.12, y: 1.4, z: -1.29 }, { x: -1.64, y: 1.4, z: -1.79 },
  { x: -3.5, y: -0.58, z: 0.1 }, { x: -0.1, y: -1, z: -2 }, { x: -4.5, y: 0.55, z: -0.5 },
  { x: -3.87, y: 0, z: 1 }, { x: -4.6, y: -0.1, z: 0.65 }, { x: -3, y: 1.5, z: -0.7 },
  { x: -0.5, y: 0.2, z: -1.5 }, { x: -1.3, y: -0.45, z: -1.5 }, { x: -3.35, y: 0.25, z: -1.5 },
  { x: -4.76, y: -1.26, z: 0.4 }, { x: -4.32, y: 0.85, z: 1.4 }, { x: -3.5, y: -1.82, z: 0.9 },
  { x: -3.6, y: -0.6, z: 1.46 }, { x: -4.55, y: -1.5, z: 1.63 }, { x: -3.8, y: -1.15, z: 2.1 },
  { x: -2.9, y: -0.25, z: 1.86 }, { x: -2.2, y: -0.4, z: 1.86 }, { x: -5.1, y: -0.24, z: 1.86 },
  { x: -5.27, y: 1.24, z: 0.76 }, { x: -5.27, y: 2, z: -0.4 }, { x: -6.4, y: 0.4, z: 1 },
  { x: -5.15, y: 0.95, z: 2 }, { x: -6.2, y: 0.5, z: -0.8 }, { x: -4, y: 0.08, z: 1.8 },
  { x: 2, y: -0.95, z: 1.5 }, { x: 2.3, y: 2.4, z: -0.1 }, { x: 2.5, y: 1.9, z: 1.2 },
  { x: 1.8, y: 0.37, z: 1.2 }, { x: 3.24, y: 0.6, z: 1.05 }, { x: 2.72, y: -0.9, z: 1.1 },
  { x: 1.8, y: -1.34, z: 1.67 }, { x: 1.6, y: 1.99, z: 0.91 }, { x: 2.8, y: 1.58, z: 1.69 },
  { x: 2.97, y: 2.3, z: 0.65 }, { x: -1.3, y: -0.2, z: -2.5 }, { x: 4, y: 1.78, z: 0.38 },
  { x: 1.72, y: 1.4, z: -1.29 }, { x: 2.5, y: -1.2, z: -2 }, { x: 3.5, y: -0.58, z: 0.1 },
  { x: 0.1, y: 0.4, z: -2.42 }, { x: 4.5, y: 0.55, z: -0.5 }, { x: 3.87, y: 0, z: 1 },
  { x: 4.6, y: -0.1, z: 0.65 }, { x: 3, y: 1.5, z: -0.7 }, { x: 2.3, y: 0.6, z: -2.6 },
  { x: 4, y: 1.5, z: -1.6 }, { x: 3.35, y: 0.25, z: -1.5 }, { x: 4.76, y: -1.26, z: 0.4 },
  { x: 4.32, y: 0.85, z: 1.4 }, { x: 3.5, y: -1.82, z: 0.9 }, { x: 3.6, y: -0.6, z: 1.46 },
  { x: 4.55, y: -1.5, z: 1.63 }, { x: 3.8, y: -1.15, z: 2.1 }, { x: 2.9, y: -0.25, z: 1.86 },
  { x: 2.2, y: -0.4, z: 1.86 }, { x: 5.1, y: -0.24, z: 1.86 }, { x: 5.27, y: 1.24, z: 0.76 },
  { x: 5.27, y: 2, z: -0.4 }, { x: 6.4, y: 0.4, z: 1 }, { x: 5.15, y: 0.95, z: 2 },
  { x: 6.2, y: 0.5, z: -0.8 }, { x: 4, y: 0.08, z: 1.8 }
];

// Create material and spheres
const material = new THREE.MeshLambertMaterial({
  color: "#c7a5a5",
  emissive: "red"
});

const group = new THREE.Group();
const spheres = [];

positions.forEach((pos, index) => {
  const radius = radii[index];
  const geometry = new THREE.SphereGeometry(radius, 64, 64);
  const sphere = new THREE.Mesh(geometry, material);
  sphere.position.set(pos.x, pos.y, pos.z);
  sphere.userData = { originalPosition: { ...pos }, radius };
  sphere.castShadow = true;
  sphere.receiveShadow = true;
  spheres.push(sphere);
  group.add(sphere);
});

scene.add(group);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

const spotLight = new THREE.SpotLight(0xffffff, 0.6);
spotLight.position.set(14, 24, 30);
spotLight.castShadow = true;
scene.add(spotLight);

const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.3);
directionalLight1.position.set(0, -4, 0);
scene.add(directionalLight1);

const directionalLight2 = new THREE.DirectionalLight(0xffeedd, 0.2);
directionalLight2.position.set(-10, 10, -10);
scene.add(directionalLight2);

// ============================================
// ANIMATION VARIABLES
// ============================================
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const tempVector = new THREE.Vector3();
const forces = new Map();

const initY = -25;
const revolutionRadius = 4;
const revolutionDuration = 2;
const breathingAmplitude = 0.08;
const breathingSpeed = 0.0015;

// Initialize spheres below screen
spheres.forEach((sphere) => {
  sphere.position.y = initY;
});

// ============================================
// LOADING SEQUENCE
// ============================================
let loadingComplete = false;

function initLoadingAnimation() {
  spheres.forEach((sphere, i) => {
    const delay = i * 0.015;

    gsap.timeline()
      .to(sphere.position, {
        duration: revolutionDuration / 2,
        y: revolutionRadius,
        ease: "power2.out",
        onUpdate: function () {
          const progress = this.progress();
          sphere.position.z = sphere.userData.originalPosition.z + Math.sin(progress * Math.PI) * revolutionRadius;
        },
        delay: delay
      })
      .to(sphere.position, {
        duration: revolutionDuration / 2,
        y: initY / 5,
        ease: "power2.out",
        onUpdate: function () {
          const progress = this.progress();
          sphere.position.z = sphere.userData.originalPosition.z - Math.sin(progress * Math.PI) * revolutionRadius;
        }
      })
      .to(sphere.position, {
        duration: 0.8,
        x: sphere.userData.originalPosition.x,
        y: sphere.userData.originalPosition.y,
        z: sphere.userData.originalPosition.z,
        ease: "power2.out"
      });
  });
}

// Start everything after preloader
setTimeout(() => {
  // Hide preloader
  gsap.to(preloaderChars, {
    y: -100,
    opacity: 0,
    duration: 0.6,
    stagger: 0.03,
    ease: "power3.in"
  });
  
  gsap.to([preloaderTagline, preloaderCounter], {
    opacity: 0,
    duration: 0.4
  });
  
  gsap.to(preloader, {
    yPercent: -100,
    duration: 1,
    delay: 0.5,
    ease: "power3.inOut",
    onComplete: () => {
      preloader.style.display = 'none';
      loadingComplete = true;
      revealContent();
    }
  });
  
  // Start 3D animation
  initLoadingAnimation();
}, 2800);

// ============================================
// CONTENT REVEAL ANIMATION
// ============================================
function revealContent() {
  contentWrapper.classList.add('visible');
  
  const tl = gsap.timeline({ delay: 0.3 });
  
  // Header brand
  tl.to('.navbar-brand .char', {
    y: 0,
    duration: 0.8,
    stagger: 0.03,
    ease: "power3.out"
  })
  // Top description
  .to('.top-desc h5, .top-desc h6', {
    y: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power3.out"
  }, "-=0.4")
  .to('.top-desc .line', {
    scaleX: 1,
    duration: 0.6,
    ease: "power3.out"
  }, "-=0.3")
  // Bottom desc titles
  .to('.bottom-desc h1 span', {
    y: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out"
  }, "-=0.4")
  // Middle text
  .to('.middle-desc h2 span', {
    y: 0,
    duration: 0.6,
    ease: "power3.out"
  }, "-=0.6")
  // Desc inner text
  .to('.desc-inner h5, .desc-inner h6', {
    y: 0,
    duration: 0.5,
    stagger: 0.05,
    ease: "power3.out"
  }, "-=0.4")
  // Social icons
  .to('.right-desc ul li a', {
    opacity: 1,
    y: 0,
    duration: 0.5,
    stagger: 0.08,
    ease: "power3.out"
  }, "-=0.3")
  // Studio info
  .to('.studio-info', {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: "power3.out"
  }, "-=0.3");
}

// ============================================
// CURSOR EFFECTS
// ============================================
const mouseEffect = document.querySelector('.mouse-effect');
const circle = document.querySelector('.circle');
const circleFollow = document.querySelector('.circle-follow');

gsap.set([circle, circleFollow], { xPercent: -50, yPercent: -50 });

let xTo = gsap.quickTo(circle, "x", { duration: 0.15, ease: "power3" });
let yTo = gsap.quickTo(circle, "y", { duration: 0.15, ease: "power3" });
let xFollow = gsap.quickTo(circleFollow, "x", { duration: 0.5, ease: "power3" });
let yFollow = gsap.quickTo(circleFollow, "y", { duration: 0.5, ease: "power3" });

// Magnetic effect for buttons
const magneticElements = document.querySelectorAll('.magnetic, .ham-btn, nav a');
magneticElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    circleFollow.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    circleFollow.classList.remove('hover');
  });
});

// ============================================
// NAV IMAGE PREVIEW ON HOVER
// ============================================
const navMenuItems = document.querySelectorAll('.nav-menu-item[data-menu]');
const navPreviewImages = document.querySelectorAll('.nav-preview-img');
const navPreviewContainer = document.querySelector('.nav-preview-container');
const navPreviewLabel = document.querySelector('.nav-preview-label');
const previewTitle = document.querySelector('.preview-title');

const menuLabels = {
  'projects': 'Our Work',
  'about': 'Who We Are',
  'services': 'What We Do',
  'contact': 'Get In Touch'
};

navMenuItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    const menuType = item.getAttribute('data-menu');
    
    // Hide all images
    navPreviewImages.forEach(img => img.classList.remove('active'));
    
    // Show matching image
    const targetImg = document.querySelector(`.nav-preview-img[data-menu="${menuType}"]`);
    if (targetImg) {
      targetImg.classList.add('active');
      navPreviewContainer.classList.add('animating');
      navPreviewLabel.classList.add('active');
      previewTitle.textContent = menuLabels[menuType] || 'Explore';
      
      // Remove animating class after animation
      setTimeout(() => {
        navPreviewContainer.classList.remove('animating');
      }, 800);
    }
  });
  
  item.addEventListener('mouseleave', () => {
    // Keep the last hovered image visible
  });
});

// Hide images when mouse leaves nav-left completely
const navLeft = document.querySelector('.nav-left');
navLeft.addEventListener('mouseleave', () => {
  navPreviewImages.forEach(img => img.classList.remove('active'));
  navPreviewLabel.classList.remove('active');
});

// Show first image by default when nav opens
const fullscreenNavEl = document.querySelector('.fullscreen-nav');
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.attributeName === 'class') {
      if (fullscreenNavEl.classList.contains('active')) {
        // Show projects image by default after a small delay
        setTimeout(() => {
          const defaultImg = document.querySelector('.nav-preview-img[data-menu="projects"]');
          if (defaultImg) {
            defaultImg.classList.add('active');
            navPreviewLabel.classList.add('active');
            previewTitle.textContent = menuLabels['projects'];
          }
        }, 400);
      } else {
        // Hide all when nav closes
        navPreviewImages.forEach(img => img.classList.remove('active'));
        navPreviewLabel.classList.remove('active');
      }
    }
  });
});

observer.observe(fullscreenNavEl, { attributes: true });



// ============================================
// MOUSE INTERACTION
// ============================================
function onMouseMove(event) {
  if (!loadingComplete) return;

  xTo(event.clientX);
  yTo(event.clientY);
  xFollow(event.clientX);
  yFollow(event.clientY);
  mouseEffect.style.opacity = "1";

  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(spheres);

  if (intersects.length > 0) {
    const hoveredSphere = intersects[0].object;
    const force = new THREE.Vector3();
    force.subVectors(intersects[0].point, hoveredSphere.position)
      .normalize()
      .multiplyScalar(0.15);
    forces.set(hoveredSphere.uuid, force);
  }
}

// ============================================
// COLLISION DETECTION
// ============================================
function handleCollisions() {
  for (let i = 0; i < spheres.length; i++) {
    const sphereA = spheres[i];
    const radiusA = sphereA.userData.radius;

    for (let j = i + 1; j < spheres.length; j++) {
      const sphereB = spheres[j];
      const radiusB = sphereB.userData.radius;

      const distance = sphereA.position.distanceTo(sphereB.position);
      const minDistance = (radiusA + radiusB) * 1.15;

      if (distance < minDistance) {
        tempVector.subVectors(sphereB.position, sphereA.position).normalize();
        const pushStrength = (minDistance - distance) * 0.3;
        sphereA.position.sub(tempVector.clone().multiplyScalar(pushStrength));
        sphereB.position.add(tempVector.clone().multiplyScalar(pushStrength));
      }
    }
  }
}

// ============================================
// ANIMATION LOOP
// ============================================
function animate() {
  requestAnimationFrame(animate);

  if (loadingComplete) {
    const time = Date.now() * breathingSpeed;
    
    spheres.forEach((sphere, i) => {
      const offset = i * 0.15;
      const breathingY = Math.sin(time + offset) * breathingAmplitude;
      const breathingZ = Math.cos(time + offset) * breathingAmplitude * 0.5;

      const force = forces.get(sphere.uuid);
      if (force) {
        sphere.position.add(force);
        force.multiplyScalar(0.92);
        if (force.length() < 0.005) forces.delete(sphere.uuid);
      }

      const originalPos = sphere.userData.originalPosition;
      tempVector.set(originalPos.x, originalPos.y + breathingY, originalPos.z + breathingZ);
      sphere.position.lerp(tempVector, 0.015);
    });

    handleCollisions();
  }

  controls.update();
  renderer.render(scene, camera);
}

// ============================================
// RESPONSIVE CAMERA HANDLING
// ============================================
function updateCameraForScreenSize() {
  const width = window.innerWidth;
  
  // Adjust camera distance based on screen size
  if (width <= 480) {
    camera.position.z = 38; // Much further for very small screens
    camera.fov = 30;
  } else if (width <= 767) {
    camera.position.z = 34; // Further back for mobile
    camera.fov = 28;
  } else if (width <= 991) {
    camera.position.z = 30; // Tablets
    camera.fov = 26;
  } else {
    camera.position.z = 24; // Desktop default
    camera.fov = 25;
  }
  
  camera.updateProjectionMatrix();
}

// Initial camera setup for current screen
updateCameraForScreenSize();

// ============================================
// EVENT LISTENERS
// ============================================
window.addEventListener("mousemove", onMouseMove);
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  updateCameraForScreenSize();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================================
// FULLSCREEN NAVIGATION TOGGLE
// ============================================
const hamBtn = document.querySelector('.ham-btn');
const fullscreenNav = document.querySelector('.fullscreen-nav');
const navMenuAnchors = document.querySelectorAll('.nav-menu-item a');
const headerInner = document.querySelector('.header-inner');

hamBtn.addEventListener('click', () => {
  hamBtn.classList.toggle('active');
  fullscreenNav.classList.toggle('active');
  headerInner.classList.toggle('nav-open');
  
  // Prevent body scroll when menu is open
  if (fullscreenNav.classList.contains('active')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
});

// Close menu when clicking nav items
navMenuAnchors.forEach(item => {
  item.addEventListener('click', () => {
    hamBtn.classList.remove('active');
    fullscreenNav.classList.remove('active');
    headerInner.classList.remove('nav-open');
    document.body.style.overflow = '';
  });
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && fullscreenNav.classList.contains('active')) {
    hamBtn.classList.remove('active');
    fullscreenNav.classList.remove('active');
    headerInner.classList.remove('nav-open');
    document.body.style.overflow = '';
  }
});

// Start animation loop
animate();

// ============================================
// ABOUT SECTION ANIMATION
// ============================================
const aboutSection = document.querySelector('.about-section');

if (aboutSection) {
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        aboutSection.classList.add('in-view');
        playAboutIntro();
        aboutObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  
  aboutObserver.observe(aboutSection);
}

function playAboutIntro() {
  const aboutTexts = document.querySelectorAll('.about-text');
  const aboutBtn = document.querySelector('.about-btn');
  const semiCircle = document.querySelector('.semi-circle');
  const infoCards = document.querySelectorAll('.info-card');
  const shapes = document.querySelectorAll('.abstract-shapes .shape');
  
  const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  
  // Animate description texts
  introTl
    .from(aboutTexts, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.15
    }, 0.5);
  
  // Animate abstract shapes
  if (shapes.length) {
    introTl.from(shapes, {
      scale: 0,
      opacity: 0,
      duration: 1.5,
      stagger: 0.2,
      ease: "elastic.out(1, 0.5)"
    }, 0.3);
  }
  
  // Animate info cards with counter animation
  if (infoCards.length) {
    infoCards.forEach((card, index) => {
      const numberEl = card.querySelector('.card-number');
      if (numberEl) {
        const targetNum = parseInt(numberEl.textContent) || 0;
        const isYear = targetNum > 1900;
        
        // Animate the number counting up
        gsap.fromTo(numberEl, 
          { textContent: isYear ? 2020 : 0 },
          {
            textContent: targetNum,
            duration: 2,
            delay: 0.8 + (index * 0.2),
            ease: "power2.out",
            snap: { textContent: 1 },
            onUpdate: function() {
              numberEl.textContent = Math.round(numberEl.textContent) + (isYear ? '' : '+');
            },
            onComplete: function() {
              numberEl.textContent = targetNum + (isYear ? '' : '+');
            }
          }
        );
      }
    });
  }
    
  // Animate button if exists
  if (aboutBtn) {
    introTl.from(aboutBtn, {
      opacity: 0,
      y: 20,
      duration: 0.6
    }, 0.8);
  }
  
  // Animate semi-circle if exists
  if (semiCircle) {
    introTl.from(semiCircle, {
      y: 50,
      opacity: 0,
      duration: 0.8
    }, 1);
  }
}

// ============================================
// GSAP SCROLL TRIGGER ANIMATIONS
// ============================================
gsap.registerPlugin(ScrollTrigger);

// Typography Words Scroll Animation
const typoWords = document.querySelectorAll('[data-scroll-word]');
if (typoWords.length) {
  typoWords.forEach((word, index) => {
    gsap.fromTo(word, 
      {
        y: 80,
        opacity: 0,
        rotateX: -40
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: word,
          start: "top 85%",
          end: "top 60%",
          toggleActions: "play none none reverse"
        },
        delay: index * 0.1
      }
    );
  });
}

// Info Cards Stagger Animation
const infoCards = document.querySelectorAll('[data-scroll-card]');
if (infoCards.length) {
  gsap.fromTo(infoCards, 
    {
      y: 60,
      opacity: 0,
      scale: 0.95
    },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '.creative-info-grid',
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    }
  );
}

// Second Block - Reveal Text Animation
const aboutBlock2 = document.querySelector('.about-block-2');
const revealWords = document.querySelectorAll('.reveal-word');

if (aboutBlock2 && revealWords.length) {
  // Observer for adding class
  const block2Observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        aboutBlock2.classList.add('in-view');
        block2Observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  
  block2Observer.observe(aboutBlock2);
  
  // GSAP animation for reveal words
  gsap.fromTo(revealWords, 
    {
      y: "100%",
      opacity: 0
    },
    {
      y: "0%",
      opacity: 1,
      duration: 0.8,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: '.reveal-text-section',
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    }
  );
}

// Fade Up Text Animation
const fadeUpTexts = document.querySelectorAll('.fade-up-text');
if (fadeUpTexts.length) {
  gsap.fromTo(fadeUpTexts, 
    {
      y: 30,
      opacity: 0
    },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '.block-2-content',
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    }
  );
}

// Semi-circle Parallax Effect
const semiCircleSection = document.querySelector('[data-scroll-parallax]');
if (semiCircleSection) {
  gsap.fromTo(semiCircleSection, 
    { y: 80 },
    {
      y: -30,
      ease: "none",
      scrollTrigger: {
        trigger: semiCircleSection,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5
      }
    }
  );
}

// Rotating Badge on Scroll
const rotatingBadge = document.querySelector('.rotating-badge');
if (rotatingBadge) {
  gsap.to(rotatingBadge, {
    rotation: 360,
    ease: "none",
    scrollTrigger: {
      trigger: '.creative-showcase',
      start: "top bottom",
      end: "bottom top",
      scrub: 2
    }
  });
}

// Abstract Shapes Parallax
const shapes = document.querySelectorAll('.abstract-shapes .shape');
if (shapes.length) {
  shapes.forEach((shape, index) => {
    const speed = (index + 1) * 0.3;
    gsap.to(shape, {
      y: -100 * speed,
      rotation: (index % 2 === 0) ? 45 : -45,
      ease: "none",
      scrollTrigger: {
        trigger: '.creative-showcase',
        start: "top bottom",
        end: "bottom top",
        scrub: 1 + (index * 0.5)
      }
    });
  });
}

// CTA Button Magnetic Effect
const magneticBtns = document.querySelectorAll('.magnetic-btn');
magneticBtns.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: "power2.out"
    });
  });
  
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.3)"
    });
  });
});

// ============================================
// IMAGE TRAIL ANIMATION - ENHANCED
// ============================================
const imageTrailSection = document.querySelector('.ImageTrail');
const trailChars = document.querySelectorAll('.ImageTrail__text .char');
const trailLabel = document.querySelector('.ImageTrail__label');
const trailLine = document.querySelector('.ImageTrail__line');
const trailSubtitle = document.querySelector('.ImageTrail__subtitle');
const trailCounter = document.querySelector('.ImageTrail__counter');
const counterCurrent = document.querySelector('.counter-current');
const corners = document.querySelectorAll('.corner');

// Intersection Observer for section animations
if (imageTrailSection) {
  const trailObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        playTrailIntro();
        trailObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  
  trailObserver.observe(imageTrailSection);
}

function playTrailIntro() {
  const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  
  introTl
    .to(corners, {
      opacity: 1,
      duration: 0.8,
      stagger: 0.1
    })
    .to(trailLabel, {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, 0.2)
    .to(trailLine, {
      scaleX: 1,
      duration: 1,
      ease: "power2.inOut"
    }, 0.3)
    .to(trailChars, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.03,
      ease: "power4.out",
      onComplete: () => {
        // Start continuous wave animation after intro
        startTextWaveAnimation();
      }
    }, 0.4)
    .to(trailSubtitle, {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, 0.8)
    .to(trailCounter, {
      opacity: 1,
      duration: 0.8
    }, 1);
}

// Continuous wave animation for text
function startTextWaveAnimation() {
  if (!trailChars.length) return;
  
  // Add animated class and custom delay to each char
  trailChars.forEach((char, i) => {
    char.style.animationDelay = `${i * 0.15}s`;
    char.classList.add('animated');
  });
  
  // Create infinite wave animation
  gsap.to(trailChars, {
    y: -15,
    duration: 0.6,
    stagger: {
      each: 0.05,
      repeat: -1,
      yoyo: true
    },
    ease: "sine.inOut"
  });
  
  // Add subtle rotation and scale on each char
  trailChars.forEach((char, i) => {
    gsap.to(char, {
      rotateZ: gsap.utils.random(-3, 3),
      scale: gsap.utils.random(0.98, 1.02),
      duration: gsap.utils.random(2, 4),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: i * 0.05
    });
  });
}

// Enhanced image animation
function playTrailAnimation(img, index) {
  const randomRotation = gsap.utils.random(-25, 25);
  const randomScale = gsap.utils.random(0.9, 1.1);
  const randomX = gsap.utils.random(-100, 100);
  
  let tl = gsap.timeline();

  tl.fromTo(
    img,
    {
      scale: 0,
      rotation: randomRotation - 20,
      filter: "brightness(1.5) saturate(0)"
    },
    {
      scale: randomScale,
      rotation: randomRotation,
      filter: "brightness(1) saturate(1)",
      duration: 0.6,
      ease: "back.out(1.7)"
    }
  ).to(
    img,
    {
      y: "130vh",
      x: `+=${randomX}`,
      rotation: randomRotation + gsap.utils.random(180, 360) * (Math.random() > 0.5 ? 1 : -1),
      scale: 0.5,
      opacity: 0,
      ease: "power2.in",
      duration: 1.5,
      filter: "blur(8px) brightness(0.5)"
    },
    0.4
  );
}

let trailImages = gsap.utils.toArray(".ImageTrail__image");
let trailGap = 120;
let trailIndex = 0;
let trailWrapper = gsap.utils.wrap(0, trailImages.length);

let trailMousePos = { x: 0, y: 0 };
let lastTrailMousePos = { x: 0, y: 0 };
let cachedTrailMousePos = { x: 0, y: 0 };
let isInTrailSection = false;

if (imageTrailSection && trailImages.length > 0) {
  imageTrailSection.addEventListener("mouseenter", () => {
    isInTrailSection = true;
  });
  
  imageTrailSection.addEventListener("mouseleave", () => {
    isInTrailSection = false;
    // Reset chars position when leaving
    gsap.to(trailChars, {
      x: 0,
      duration: 0.5,
      ease: "power2.out"
    });
  });
  
  imageTrailSection.addEventListener("mousemove", (e) => {
    trailMousePos = {
      x: e.clientX,
      y: e.clientY
    };
    
    // Magnetic text effect - chars react to mouse
    if (trailChars.length) {
      trailChars.forEach((char, i) => {
        const rect = char.getBoundingClientRect();
        const charCenterX = rect.left + rect.width / 2;
        const charCenterY = rect.top + rect.height / 2;
        
        const distX = e.clientX - charCenterX;
        const distY = e.clientY - charCenterY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        
        const maxDistance = 300;
        const strength = Math.max(0, 1 - distance / maxDistance);
        
        gsap.to(char, {
          x: distX * strength * 0.15,
          duration: 0.3,
          ease: "power2.out"
        });
      });
    }
  });

  gsap.ticker.add(ImageTrailAnimation);
}

function ImageTrailAnimation() {
  if (!imageTrailSection || !isInTrailSection) return;
  
  let travelDistance = Math.hypot(
    lastTrailMousePos.x - trailMousePos.x,
    lastTrailMousePos.y - trailMousePos.y
  );

  cachedTrailMousePos.x = gsap.utils.interpolate(
    cachedTrailMousePos.x || trailMousePos.x,
    trailMousePos.x,
    0.15
  );
  cachedTrailMousePos.y = gsap.utils.interpolate(
    cachedTrailMousePos.y || trailMousePos.y,
    trailMousePos.y,
    0.15
  );

  if (travelDistance > trailGap) {
    animateTrailImage();
    lastTrailMousePos = { ...trailMousePos };
  }
}

function animateTrailImage() {
  let wrappedIndex = trailWrapper(trailIndex);

  let img = trailImages[wrappedIndex];
  gsap.killTweensOf(img);

  gsap.set(img, {
    clearProps: "all"
  });

  gsap.set(img, {
    opacity: 1,
    left: cachedTrailMousePos.x,
    top: cachedTrailMousePos.y,
    xPercent: -50,
    yPercent: -50,
    zIndex: trailIndex
  });

  playTrailAnimation(img, trailIndex);
  
  // Update counter
  if (counterCurrent) {
    const displayIndex = (wrappedIndex + 1).toString().padStart(2, '0');
    gsap.to(counterCurrent, {
      textContent: displayIndex,
      duration: 0.1,
      snap: { textContent: 1 }
    });
  }

  trailIndex++;
}

// ============================================
// ABOUT STATEMENT ANIMATION
// ============================================

const aboutStatementSection = document.querySelector('.about-statement-section');
const statementWords = document.querySelectorAll('.statement-line .word');
const statementScrollHint = document.querySelector('.statement-scroll-hint');

if (aboutStatementSection && statementWords.length > 0) {
  // Animate each word with stagger
  gsap.timeline({
    scrollTrigger: {
      trigger: aboutStatementSection,
      start: "top 60%",
      end: "center center",
      toggleActions: "play none none reverse"
    }
  })
  .to(statementWords, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.03,
    ease: "power3.out"
  })
  .to(statementScrollHint, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: "power2.out"
  }, "-=0.3");
}

// ============================================
// ABOUT DETAILS ANIMATION
// ============================================

const aboutDetailsSection = document.querySelector('.about-details-section');

if (aboutDetailsSection) {
  const aboutLabel = aboutDetailsSection.querySelector('.about-label');
  const aboutHeading = aboutDetailsSection.querySelector('.about-heading');
  const aboutParagraphs = aboutDetailsSection.querySelectorAll('.about-paragraph');
  const statItems = aboutDetailsSection.querySelectorAll('.stat-item');
  const statNumbers = aboutDetailsSection.querySelectorAll('.stat-number');
  
  // Animate label
  if (aboutLabel) {
    gsap.to(aboutLabel, {
      scrollTrigger: {
        trigger: aboutLabel,
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power2.out"
    });
  }
  
  // Animate heading lines
  if (aboutHeading) {
    const headingLines = aboutHeading.querySelectorAll('.heading-line');
    gsap.fromTo(headingLines, 
      { y: 80, opacity: 0 },
      {
        scrollTrigger: {
          trigger: aboutHeading,
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
      }
    );
  }
  
  // Animate paragraphs
  if (aboutParagraphs.length > 0) {
    gsap.to(aboutParagraphs, {
      scrollTrigger: {
        trigger: aboutParagraphs[0],
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out"
    });
  }
  
  // Animate stat items
  if (statItems.length > 0) {
    gsap.to(statItems, {
      scrollTrigger: {
        trigger: statItems[0],
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: "power2.out"
    });
  }
  
  // Animate counter numbers
  if (statNumbers.length > 0) {
    statNumbers.forEach(num => {
      const targetCount = parseInt(num.dataset.count) || 0;
      
      ScrollTrigger.create({
        trigger: num,
        start: "top 85%",
        onEnter: () => {
          gsap.to(num, {
            textContent: targetCount,
            duration: 2,
            ease: "power2.out",
            snap: { textContent: 1 }
          });
        },
        once: true
      });
    });
  }
}

// ============================================
// ABOUT IMAGES ANIMATION
// ============================================

const aboutImagesSection = document.querySelector('.about-images-section');

if (aboutImagesSection) {
  const imageItems = aboutImagesSection.querySelectorAll('.about-image-item');
  
  imageItems.forEach((item, index) => {
    gsap.to(item, {
      scrollTrigger: {
        trigger: item,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      opacity: 1,
      y: 0,
      duration: 1,
      delay: index * 0.1,
      ease: "power3.out"
    });
    
    // Parallax effect on images
    const img = item.querySelector('img');
    if (img) {
      gsap.to(img, {
        scrollTrigger: {
          trigger: item,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        },
        y: -50,
        ease: "none"
      });
    }
  });
}

// ============================================
// PORTFOLIO SECTION ANIMATION
// ============================================

class PortfolioManager {
  constructor() {
    this.portfolioSection = document.querySelector('.portfolio-section');
    if (!this.portfolioSection) return;
    
    this.projectItems = document.querySelectorAll('.portfolio-section .project-item');
    this.portfolioContainer = document.querySelector('.portfolio-section .portfolio-container');
    
    // Cursor preview elements
    this.cursorPreview = document.getElementById('cursorImagePreview');
    this.cursorPreviewImg = this.cursorPreview?.querySelector('.cursor-preview-img');
    
    this.currentActiveIndex = -1;
    this.originalTexts = new Map();
    this.debounceTimeout = null;
    this.isIdle = true;
    
    // Mouse position tracking with smooth follow
    this.mouseX = 0;
    this.mouseY = 0;
    this.cursorX = 0;
    this.cursorY = 0;
    this.velocityX = 0;
    this.velocityY = 0;

    // Store original texts for scramble effect
    this.projectItems.forEach((item) => {
      const textElements = item.querySelectorAll('.hover-text');
      const texts = Array.from(textElements).map((el) => el.textContent);
      this.originalTexts.set(item, texts);
    });

    this.init();
  }

  init() {
    this.preloadImages();
    this.setupScrollReveal();
    this.setupEventListeners();
    this.setupCursorPreview();
    this.setupMobileInteractions();
    this.setupScrollAnimation();
  }
  
  // New scroll reveal for project items
  setupScrollReveal() {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const item = entry.target;
          const index = Array.from(this.projectItems).indexOf(item);
          
          // Staggered animation
          setTimeout(() => {
            item.classList.add('animate-in');
          }, index * 80);
          
          observer.unobserve(item);
        }
      });
    }, observerOptions);
    
    this.projectItems.forEach(item => {
      observer.observe(item);
    });
  }
  
  // Mobile touch interactions and scroll animations
  setupMobileInteractions() {
    const isMobile = window.innerWidth <= 991 || 'ontouchstart' in window;
    if (!isMobile) return;
    
    // Get mobile preview elements
    this.mobilePreview = document.getElementById('mobileImagePreview');
    this.mobilePreviewImg = this.mobilePreview?.querySelector('.mobile-preview-img');
    this.mobilePreviewTitle = this.mobilePreview?.querySelector('.mobile-preview-title');
    this.mobilePreviewClose = this.mobilePreview?.querySelector('.mobile-preview-close');
    
    // Touch events for interactive feedback
    this.projectItems.forEach((item, index) => {
      const imageUrl = item.dataset.image;
      const projectTitle = item.dataset.title || '';
      const originalTexts = this.originalTexts.get(item);
      const textElements = item.querySelectorAll('.hover-text');
      
      item.addEventListener('touchstart', (e) => {
        item.classList.add('touched');
        
        // Text scramble on touch
        textElements.forEach((element, i) => {
          if (originalTexts && originalTexts[i]) {
            this.scrambleText(element, originalTexts[i]);
          }
        });
      }, { passive: true });
      
      item.addEventListener('touchend', () => {
        setTimeout(() => {
          item.classList.remove('touched');
        }, 400);
      }, { passive: true });
      
      item.addEventListener('touchcancel', () => {
        item.classList.remove('touched');
      }, { passive: true });
      
      // Click/tap to show image preview
      item.addEventListener('click', (e) => {
        if (imageUrl && this.mobilePreview) {
          e.preventDefault();
          this.showMobilePreview(imageUrl, projectTitle);
        }
      });
    });
    
    // Close preview on backdrop tap
    if (this.mobilePreview) {
      this.mobilePreview.addEventListener('click', (e) => {
        if (e.target === this.mobilePreview || 
            e.target.classList.contains('mobile-preview-backdrop') ||
            e.target.closest('.mobile-preview-close')) {
          this.hideMobilePreview();
        }
      });
    }
    
    // Close button handler
    if (this.mobilePreviewClose) {
      this.mobilePreviewClose.addEventListener('click', (e) => {
        e.stopPropagation();
        this.hideMobilePreview();
      });
    }
  }
  
  showMobilePreview(imageUrl, title) {
    if (!this.mobilePreview || !this.mobilePreviewImg) return;
    
    this.mobilePreviewImg.src = imageUrl;
    if (this.mobilePreviewTitle) {
      this.mobilePreviewTitle.textContent = title;
    }
    this.mobilePreview.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add haptic feedback if supported
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
  }
  
  hideMobilePreview() {
    if (!this.mobilePreview) return;
    
    this.mobilePreview.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  setupCursorPreview() {
    if (!this.cursorPreview) return;
    
    // Track mouse movement on portfolio section
    this.portfolioSection.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });
    
    // Smooth cursor follow animation with spring effect
    this.animateCursor();
  }
  
  animateCursor() {
    // Spring-like smooth interpolation
    const ease = 0.12;
    const dx = this.mouseX - this.cursorX;
    const dy = this.mouseY - this.cursorY;
    
    this.velocityX += dx * ease;
    this.velocityY += dy * ease;
    this.velocityX *= 0.85;
    this.velocityY *= 0.85;
    
    this.cursorX += this.velocityX;
    this.cursorY += this.velocityY;
    
    if (this.cursorPreview) {
      // Add slight rotation based on velocity for dynamic feel
      const rotation = (this.velocityX * 0.02).toFixed(2);
      this.cursorPreview.style.left = `${this.cursorX + 25}px`;
      this.cursorPreview.style.top = `${this.cursorY + 25}px`;
      this.cursorPreview.style.transform = this.cursorPreview.classList.contains('active') 
        ? `scale(1) rotate(${rotation}deg)` 
        : `scale(0.8) rotate(-3deg)`;
    }
    
    requestAnimationFrame(() => this.animateCursor());
  }
  
  showCursorPreview(imageUrl) {
    if (!this.cursorPreview || !this.cursorPreviewImg) return;
    
    this.cursorPreviewImg.src = imageUrl;
    this.cursorPreview.classList.add('active');
  }
  
  hideCursorPreview() {
    if (!this.cursorPreview) return;
    this.cursorPreview.classList.remove('active');
  }

  preloadImages() {
    this.projectItems.forEach((item) => {
      const imageUrl = item.dataset.image;
      if (imageUrl) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = imageUrl;
      }
    });
  }

  setupEventListeners() {
    this.projectItems.forEach((item, index) => {
      const textElements = item.querySelectorAll('.hover-text');
      const imageUrl = item.dataset.image;
      const projectTitle = item.dataset.title || '';
      const originalTexts = this.originalTexts.get(item);

      item.addEventListener('mouseenter', () => {
        this.isIdle = false;

        if (this.debounceTimeout) {
          clearTimeout(this.debounceTimeout);
        }

        if (this.currentActiveIndex === index) return;

        this.updateActiveStates(index);
        
        // Add text scramble effect class
        item.classList.add('text-scramble');
        setTimeout(() => item.classList.remove('text-scramble'), 400);

        // Text scramble animation
        textElements.forEach((element, i) => {
          if (originalTexts && originalTexts[i]) {
            gsap.killTweensOf(element);
            this.scrambleText(element, originalTexts[i]);
          }
        });

        if (imageUrl) {
          this.showCursorPreview(imageUrl);
        }
      });

      item.addEventListener('mouseleave', () => {
        this.debounceTimeout = setTimeout(() => {
          textElements.forEach((element, i) => {
            if (originalTexts && originalTexts[i]) {
              gsap.killTweensOf(element);
              element.textContent = originalTexts[i];
            }
          });
        }, 50);
        
        this.hideCursorPreview();
      });
    });

    // Container mouse leave
    if (this.portfolioContainer) {
      this.portfolioContainer.addEventListener('mouseleave', () => {
        if (this.debounceTimeout) {
          clearTimeout(this.debounceTimeout);
        }
        this.clearActiveStates();
        this.hideCursorPreview();
      });
    }
  }

  scrambleText(element, finalText) {
    if (!finalText) return;
    
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let iteration = 0;
    const maxIterations = Math.min(finalText.length * 3, 45);
    
    const interval = setInterval(() => {
      element.textContent = finalText
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iteration / 3) {
            return finalText[index];
          }
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');
      
      iteration += 1;
      
      if (iteration >= maxIterations) {
        clearInterval(interval);
        element.textContent = finalText;
      }
    }, 30);
  }

  setupScrollAnimation() {
    // Header animation - enhanced
    const header = this.portfolioSection.querySelector('.portfolio-header');
    if (header) {
      // Animate header elements individually
      const headerTop = header.querySelector('.portfolio-header-top');
      const titleLines = header.querySelectorAll('.title-line');
      const headerBottom = header.querySelector('.portfolio-header-bottom');
      
      if (headerTop) {
        gsap.fromTo(headerTop,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: this.portfolioSection,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
      
      titleLines.forEach((line, index) => {
        gsap.fromTo(line,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: 0.2 + (index * 0.15),
            ease: 'power3.out',
            scrollTrigger: {
              trigger: this.portfolioSection,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
      
      if (headerBottom) {
        gsap.fromTo(headerBottom,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: this.portfolioSection,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    }

    // List header animation
    const listHeader = this.portfolioSection.querySelector('.portfolio-list-header');
    if (listHeader) {
      gsap.fromTo(listHeader,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: listHeader,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }

    // Corner elements animation
    const corners = this.portfolioSection.querySelectorAll('.corner-item');
    corners.forEach((corner, index) => {
      gsap.fromTo(corner,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.8 + (index * 0.1),
          ease: 'power2.out',
          scrollTrigger: {
            trigger: this.portfolioSection,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
    
    // Background text parallax
    const bgText = this.portfolioSection.querySelector('.portfolio-bg-text');
    if (bgText) {
      gsap.to(bgText, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: this.portfolioSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    }
  }

  updateActiveStates(activeIndex) {
    this.currentActiveIndex = activeIndex;
    if (this.portfolioContainer) {
      this.portfolioContainer.classList.add('has-active');
    }
    
    this.projectItems.forEach((item, index) => {
      if (index === activeIndex) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  clearActiveStates() {
    this.currentActiveIndex = -1;
    if (this.portfolioContainer) {
      this.portfolioContainer.classList.remove('has-active');
    }
    
    this.projectItems.forEach((item) => {
      item.classList.remove('active');
      const textElements = item.querySelectorAll('.hover-text');
      const originalTexts = this.originalTexts.get(item);
      
      if (originalTexts) {
        textElements.forEach((element, i) => {
          gsap.killTweensOf(element);
          if (originalTexts[i]) {
            element.textContent = originalTexts[i];
          }
        });
      }
    });
  }
}


// Initialize Portfolio when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    new PortfolioManager();
  }, 100);
});
