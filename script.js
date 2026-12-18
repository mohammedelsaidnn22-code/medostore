// 1. دالة نسخ الأرقام مع إشعار Toast
function copyText(elementId, btnElement) {
    const textToCopy = document.getElementById(elementId).innerText.trim();

    const onSuccess = () => {
        const originalHTML = btnElement.innerHTML;
        btnElement.innerHTML = '<i class="fa-solid fa-check"></i> تم';
        btnElement.style.background = '#15803d';
        btnElement.style.color = '#fff';

        const toast = document.getElementById('toast');
        toast.classList.add('show');

        setTimeout(() => {
            btnElement.innerHTML = originalHTML;
            btnElement.style.background = '';
            btnElement.style.color = '';
            toast.classList.remove('show');
        }, 2000);
    };

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy).then(onSuccess).catch(() => fallbackCopy(textToCopy, onSuccess));
    } else {
        fallbackCopy(textToCopy, onSuccess);
    }
}

function fallbackCopy(text, onSuccess) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
        onSuccess();
    } catch (err) {
        console.error('فشل النسخ:', err);
    }
    document.body.removeChild(ta);
}

// 2. إمالة 3D ناعمة للكارت مع الماوس
const card = document.getElementById('tiltCard');
if (card && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        card.style.transform = `perspective(1600px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });

    document.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1600px) rotateY(0deg) rotateX(0deg)';
    });
}

// 3. خلفية 3D من index_3.html (حلقات ذهبية متقاطعة + نجوم كروية بعمق)
(function initThreeBackground() {
    const canvas = document.getElementById('bg-3d');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 26;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setClearColor(0x030306, 1);

    const group = new THREE.Group();
    scene.add(group);

    const ringMat = new THREE.MeshBasicMaterial({
        color: 0xf5b942,
        wireframe: true,
        transparent: true,
        opacity: 0.22
    });

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(11, 0.25, 16, 90), ringMat);
    const innerRingMat = ringMat.clone();
    innerRingMat.color.setHex(0xffc95e);
    innerRingMat.opacity = 0.2;
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.16, 12, 70), innerRingMat);
    innerRing.rotation.x = Math.PI / 3;
    group.add(outerRing, innerRing);

    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
        const radius = 8 + Math.random() * 18;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        positions[i] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i + 2] = radius * Math.cos(phi);
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
        color: 0xffd166,
        size: 0.28,
        transparent: true,
        opacity: 0.75
    });
    const stars = new THREE.Points(pointsGeo, pointsMat);
    group.add(stars);

    let targetX = 0;
    let targetY = 0;
    let scrollOffset = 0;

    window.addEventListener('mousemove', (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 1.4;
        targetY = (e.clientY / window.innerHeight - 0.5) * 1.4;
    });

    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            targetX = (e.touches[0].clientX / window.innerWidth - 0.5) * 1.4;
            targetY = (e.touches[0].clientY / window.innerHeight - 0.5) * 1.4;
        }
    }, { passive: true });

    window.addEventListener('scroll', () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        scrollOffset = window.scrollY / max;
    }, { passive: true });

    function updateSize() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(w, h, false);
    }

    window.addEventListener('resize', updateSize);
    updateSize();

    function render() {
        group.rotation.y += 0.0022;
        group.rotation.x += 0.0009;
        outerRing.rotation.z -= 0.0015;

        const targetCamY = -targetY * 4 - scrollOffset * 3.5;
        camera.position.x += (targetX * 4 - camera.position.x) * 0.04;
        camera.position.y += (targetCamY - camera.position.y) * 0.04;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
        requestAnimationFrame(render);
    }
    render();
})();
