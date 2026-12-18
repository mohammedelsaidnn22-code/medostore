* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Cairo', sans-serif;
}

@property --angle {
    syntax: '<angle>';
    initial-value: 0deg;
    inherits: false;
}

body {
    background: #030306;
    color: #f3f4f6;
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 28px 16px;
    position: relative;
    overflow-x: hidden;
}

/* خلفية 3D */
#bg-3d {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    z-index: 0;
    pointer-events: none;
}

/* إشعار النسخ */
.toast {
    position: fixed;
    top: 22px;
    left: 50%;
    transform: translateX(-50%) translateY(-120px);
    background: linear-gradient(135deg, #fff1b8, #d4af37, #8f650b);
    color: #050505;
    padding: 12px 24px;
    border-radius: 999px;
    font-weight: 900;
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 14px 34px rgba(212, 175, 55, 0.55);
    z-index: 999;
    transition: transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.toast.show {
    transform: translateX(-50%) translateY(0);
}

/* الحاوية الرئيسية - حافة متحركة */
.container {
    --angle: 0deg;
    width: 100%;
    max-width: 520px;
    padding: 3.5px;
    border-radius: 34px;
    position: relative;
    z-index: 2;
    transform-style: preserve-3d;
    will-change: transform;
    transition: transform 0.16s ease-out;
    background: conic-gradient(
        from var(--angle),
        transparent 0deg,
        #d4af37 32deg,
        #fff4c2 62deg,
        transparent 108deg,
        transparent 185deg,
        #00f3ff 218deg,
        #d4af37 252deg,
        transparent 300deg
    );
    animation: spinEdge 4.2s linear infinite;
    box-shadow:
        0 35px 90px rgba(0, 0, 0, 0.95),
        0 0 38px rgba(212, 175, 55, 0.18);
}

.container::before {
    content: '';
    position: absolute;
    inset: -7px;
    border-radius: 40px;
    background: conic-gradient(
        from var(--angle),
        transparent 0deg,
        rgba(212, 175, 55, 0.55) 60deg,
        transparent 140deg,
        rgba(0, 243, 255, 0.35) 230deg,
        transparent 320deg
    );
    filter: blur(20px);
    opacity: 0.65;
    z-index: -1;
    pointer-events: none;
}

@keyframes spinEdge {
    to {
        --angle: 360deg;
    }
}

/* فصلنا الـ blur عن preserve-3d عشان العمق يشتغل بجد */
.container-inner {
    background: linear-gradient(165deg, rgba(10, 10, 16, 0.82), rgba(4, 4, 8, 0.90));
    backdrop-filter: blur(11px);
    -webkit-backdrop-filter: blur(11px);
    border-radius: 31px;
    padding: 36px 26px;
    position: relative;
    transform: translateZ(0);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

.layer-3d {
    position: relative;
}

/* الهيدر */
.profile-header {
    text-align: center;
    margin-bottom: 30px;
}

.avatar-container {
    position: relative;
    width: 132px;
    height: 132px;
    margin: 0 auto 18px;
}

.store-logo {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #f0cf6b;
    position: relative;
    z-index: 2;
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.9);
}

.glow-effect {
    --angle: 0deg;
    position: absolute;
    inset: -7px;
    border-radius: 50%;
    background: conic-gradient(from var(--angle), #fff4c2, #d4af37, #00f3ff, #fff4c2);
    filter: blur(11px);
    opacity: 0.85;
    z-index: 1;
    animation: spinEdge 3.2s linear infinite;
}

.store-title-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-bottom: 6px;
}

.profile-header h1 {
    font-size: 32px;
    font-weight: 900;
    letter-spacing: 2px;
    text-transform: uppercase;
    background: linear-gradient(135deg, #ffffff 0%, #fff1b8 50%, #d4af37 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.verified-badge-motion {
    width: 24px;
    height: 24px;
    background: linear-gradient(135deg, #fff1b8, #d4af37);
    color: #050505;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    box-shadow: 0 0 18px rgba(212, 175, 55, 0.8);
    animation: badgePulse 2s ease-in-out infinite alternate;
}

@keyframes badgePulse {
    0% { transform: scale(0.95); }
    100% { transform: scale(1.12); box-shadow: 0 0 26px rgba(212, 175, 55, 1); }
}

.tagline {
    font-size: 14px;
    color: #c4c7d0;
    margin-bottom: 16px;
    font-weight: 600;
}

.status-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(16, 185, 129, 0.14);
    border: 1px solid rgba(16, 185, 129, 0.45);
    padding: 6px 18px;
    border-radius: 999px;
    font-size: 12px;
    color: #34d399;
    font-weight: 700;
}

.pulse {
    width: 8px;
    height: 8px;
    background-color: #34d399;
    border-radius: 50%;
    animation: pulseAnim 1.5s infinite;
}

@keyframes pulseAnim {
    0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.75); }
    70% { box-shadow: 0 0 0 8px rgba(52, 211, 153, 0); }
    100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); }
}

/* الأقسام */
.links-section {
    margin-bottom: 22px;
}

.links-section h2 {
    font-size: 14px;
    color: #f0cf6b;
    margin-bottom: 12px;
    font-weight: 800;
    display: flex;
    align-items: center;
    gap: 8px;
    padding-right: 4px;
}

/* الأزرار */
.custom-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(255, 255, 255, 0.045);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-right: 4px solid #d4af37;
    padding: 15px 18px;
    border-radius: 16px;
    color: #fff;
    text-decoration: none;
    margin-bottom: 11px;
    transition: all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
    font-weight: 700;
    font-size: 15px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
}

.custom-btn i:first-child {
    font-size: 20px;
    width: 30px;
    text-align: center;
}

.custom-btn span {
    flex: 1;
    text-align: right;
    padding-right: 12px;
}

.arrow {
    font-size: 12px;
    color: #888d9c;
    transition: transform 0.25s ease, color 0.25s ease;
}

.custom-btn:hover {
    background: rgba(212, 175, 55, 0.14);
    border-color: rgba(255, 244, 194, 0.65);
    transform: translateY(-3px);
    box-shadow: 0 16px 28px rgba(0, 0, 0, 0.6), 0 0 18px rgba(212, 175, 55, 0.22);
}

.custom-btn:hover .arrow {
    transform: translateX(-5px);
    color: #fff4c2;
}

.whatsapp-btn { border-right-color: #25D366; }
.whatsapp-btn i:first-child { color: #25D366; }

.channel-btn { border-right-color: #00f3ff; }
.channel-btn i:first-child { color: #00f3ff; }

.fb-btn { border-right-color: #1877F2; }
.fb-btn i:first-child { color: #1877F2; }

.insta-btn { border-right-color: #e1306c; }
.insta-btn i:first-child { color: #e1306c; }

.telegram-btn { border-right-color: #0088cc; }
.telegram-btn i:first-child { color: #0088cc; }

.instapay-link-btn { border-right-color: #a855f7; }
.instapay-link-btn i:first-child { color: #c084fc; }

.guarantee-btn { border-right-color: #d4af37; }
.guarantee-btn i:first-child { color: #fff4c2; }

/* صناديق الدفع */
.copy-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(255, 255, 255, 0.045);
    border: 1px solid rgba(212, 175, 55, 0.26);
    padding: 13px 16px;
    border-radius: 16px;
    margin-bottom: 11px;
    transition: all 0.25s ease;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
}

.copy-box:hover {
    border-color: rgba(255, 244, 194, 0.7);
    background: rgba(255, 255, 255, 0.075);
}

.copy-box .info {
    display: flex;
    align-items: center;
    gap: 12px;
}

.copy-box .info i {
    font-size: 22px;
    color: #f0cf6b;
    width: 28px;
    text-align: center;
}

.copy-box .label {
    display: block;
    font-size: 11px;
    color: #9ca3af;
    font-weight: 600;
}

.copy-box .value {
    display: block;
    font-size: 15px;
    font-weight: 800;
    color: #fff;
    letter-spacing: 0.5px;
}

.copy-btn {
    background: linear-gradient(135deg, #fff1b8, #d4af37, #8f650b);
    border: none;
    color: #050505;
    padding: 8px 16px;
    border-radius: 10px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 900;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    display: flex;
    align-items: center;
    gap: 6px;
}

.copy-btn:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px rgba(212, 175, 55, 0.6);
}

/* الفوتر */
footer {
    text-align: center;
    margin-top: 24px;
    padding-top: 18px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 12px;
    color: #9398a6;
}

footer span {
    color: #f0cf6b;
    font-weight: 800;
}

/* الموبايل */
@media (max-width: 480px) {
    .container {
        border-radius: 28px;
    }
    .container-inner {
        padding: 26px 16px;
        border-radius: 25px;
    }
    .profile-header h1 {
        font-size: 26px;
    }
    .avatar-container {
        width: 112px;
        height: 112px;
    }
    .custom-btn {
        padding: 13px 14px;
        font-size: 14px;
    }
}
