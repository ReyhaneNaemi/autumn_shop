/* =========================================================
   🍂 AUTUMN PARTICLES — Hand-Painted Realistic Leaves
   ========================================================= */

export function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.id = 'autumn-particles';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '0';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    // 🎯 تنظیمات
    const PARTICLE_COUNT = 35; // کمی کمتر چون برگ‌ها بزرگ‌ترن
    const COLORS = [
        { dark: '#4a0a0a', mid: '#8b1a1a', light: '#c0392b', edge: '#2e0505' }, // قرمز تیره
        { dark: '#5c1f0a', mid: '#ac4628', light: '#d4693a', edge: '#3a1205' }, // نارنجی سوخته
        { dark: '#7a3f08', mid: '#cc7025', light: '#e89b3c', edge: '#4a2505' }, // نارنجی طلایی
        { dark: '#8a6000', mid: '#f4b400', light: '#ffd95e', edge: '#5c4000' }, // زرد طلایی
        { dark: '#4a2208', mid: '#8f4a1e', light: '#b8682e', edge: '#2e1505' }  // قهوه‌ای
    ];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    /* ---------------------------------------------------------
       رسم برگ با جزئیات کامل نقاشی‌گونه
       - لبه‌های دندانه‌دار
       - رگبرگ مرکزی واضح با انشعابات
       - رگبرگ‌های فرعی منحنی
       - حاشیه تیره (edge) برای عمق
       - بافت نقطه‌ای برای حس نقاشی
    --------------------------------------------------------- */
    function drawLeaf(ctx, leaf) {
        const len = leaf.size * 7.5;      // 🎯 بزرگ‌تر شد
        const wid = leaf.size * 3.2;      // 🎯 بزرگ‌تر شد
        const tipX = len * 0.5;
        const baseX = -len * 0.5;
        const color = leaf.color;

        // ─── ۱. مسیر لبه‌ی دندانه‌دار برگ ───
        // با استفاده از نقاط کنترل روی منحنی برای ایجاد دندانه
        ctx.beginPath();
        ctx.moveTo(baseX, 0);

        // لبه‌ی بالایی با دندانه‌ها
        const topPoints = [
            { x: baseX + len * 0.08, y: -wid * 0.18 },
            { x: baseX + len * 0.18, y: -wid * 0.55 },
            { x: baseX + len * 0.30, y: -wid * 0.80 },
            { x: baseX + len * 0.40, y: -wid * 1.00 },
            { x: baseX + len * 0.52, y: -wid * 1.08 },
            { x: baseX + len * 0.64, y: -wid * 1.00 },
            { x: baseX + len * 0.74, y: -wid * 0.82 },
            { x: baseX + len * 0.85, y: -wid * 0.58 },
            { x: baseX + len * 0.93, y: -wid * 0.30 },
            { x: tipX, y: 0 }
        ];
        // منحنی بالا با دندانه‌های ریز
        for (let i = 0; i < topPoints.length; i++) {
            const p = topPoints[i];
            if (i === 0) {
                ctx.lineTo(p.x, p.y);
            } else {
                const prev = topPoints[i - 1];
                const midX = (prev.x + p.x) / 2;
                const midY = (prev.y + p.y) / 2;
                // دندانه: یک نقطه بیرون‌زده بین دو نقطه
                const notchX = midX + (p.x - prev.x) * 0.15;
                const notchY = midY + (p.y - prev.y) * 0.15 - wid * 0.06;
                ctx.quadraticCurveTo(notchX, notchY, p.x, p.y);
            }
        }

        // لبه‌ی پایینی (قرینه)
        const bottomPoints = topPoints.map(p => ({ x: p.x, y: -p.y })).reverse();
        for (let i = 1; i < bottomPoints.length; i++) {
            const p = bottomPoints[i];
            const prev = bottomPoints[i - 1];
            const midX = (prev.x + p.x) / 2;
            const midY = (prev.y + p.y) / 2;
            const notchX = midX + (p.x - prev.x) * 0.15;
            const notchY = midY + (p.y - prev.y) * 0.15 + wid * 0.06;
            ctx.quadraticCurveTo(notchX, notchY, p.x, p.y);
        }
        ctx.closePath();

        // ─── ۲. گرادیان رنگ بدنه ───
        const grad = ctx.createRadialGradient(
            baseX + len * 0.3, 0, 0,
            baseX + len * 0.3, 0, len * 0.6
        );
        grad.addColorStop(0, color.light);
        grad.addColorStop(0.45, color.mid);
        grad.addColorStop(1, color.dark);
        ctx.fillStyle = grad;
        ctx.fill();

        // ─── ۳. حاشیه‌ی تیره (edge) برای عمق ───
        ctx.strokeStyle = color.edge;
        ctx.lineWidth = Math.max(0.6, leaf.size * 0.25);
        ctx.lineJoin = 'round';
        ctx.stroke();

        // ─── ۴. رگبرگ مرکزی (main vein) ───
        ctx.beginPath();
        ctx.moveTo(baseX + len * 0.02, 0);
        ctx.quadraticCurveTo(
            baseX + len * 0.45, -wid * 0.04,
            tipX - len * 0.04, 0
        );
        ctx.strokeStyle = color.edge;
        ctx.lineWidth = Math.max(0.8, leaf.size * 0.32);
        ctx.lineCap = 'round';
        ctx.stroke();

        // هایلایت روی رگبرگ مرکزی
        ctx.beginPath();
        ctx.moveTo(baseX + len * 0.02, -leaf.size * 0.15);
        ctx.quadraticCurveTo(
            baseX + len * 0.45, -wid * 0.04 - leaf.size * 0.15,
            tipX - len * 0.04, -leaf.size * 0.15
        );
        ctx.strokeStyle = 'rgba(255, 220, 180, 0.25)';
        ctx.lineWidth = Math.max(0.4, leaf.size * 0.12);
        ctx.stroke();

        // ─── ۵. رگبرگ‌های فرعی منحنی (۶ جفت) ───
        const veinCount = 6;
        for (let i = 1; i <= veinCount; i++) {
            const t = i / (veinCount + 1);
            const vx = baseX + len * (0.12 + t * 0.78);
            const spread = wid * (1.05 - t * 0.6) * (0.85 + Math.random() * 0.15);
            const reach = len * 0.16 * (1 - t * 0.4);
            const baseY = -wid * 0.02;

            // رگبرگ بالا
            ctx.beginPath();
            ctx.moveTo(vx, baseY);
            ctx.quadraticCurveTo(
                vx + reach * 0.6, -spread * 0.5,
                vx + reach, -spread
            );
            ctx.strokeStyle = color.edge;
            ctx.lineWidth = Math.max(0.4, leaf.size * 0.14);
            ctx.stroke();

            // رگبرگ پایین
            ctx.beginPath();
            ctx.moveTo(vx, baseY);
            ctx.quadraticCurveTo(
                vx + reach * 0.6, spread * 0.5,
                vx + reach, spread
            );
            ctx.strokeStyle = color.edge;
            ctx.lineWidth = Math.max(0.4, leaf.size * 0.14);
            ctx.stroke();
        }

        // ─── ۶. رگبرگ‌های ریز (شبکه‌ای) ───
        ctx.strokeStyle = 'rgba(40, 15, 5, 0.18)';
        ctx.lineWidth = Math.max(0.25, leaf.size * 0.06);
        for (let i = 0; i < 8; i++) {
            const t = Math.random();
            const startX = baseX + len * (0.2 + t * 0.6);
            const startY = (Math.random() - 0.5) * wid * 0.5;
            const endX = startX + (Math.random() - 0.5) * len * 0.12;
            const endY = startY + (Math.random() - 0.5) * wid * 0.6;
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();
        }

        // ─── ۷. بافت نقطه‌ای برای حس نقاشی ───
        ctx.fillStyle = 'rgba(255, 200, 150, 0.08)';
        for (let i = 0; i < 12; i++) {
            const px = baseX + Math.random() * len * 0.85;
            const py = (Math.random() - 0.5) * wid * 1.2;
            const r = Math.random() * leaf.size * 0.4 + 0.3;
            ctx.beginPath();
            ctx.arc(px, py, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // ─── ۸. دنباله (stem) ───
        ctx.beginPath();
        ctx.moveTo(baseX, 0);
        ctx.quadraticCurveTo(
            baseX - leaf.size * 1.8, leaf.size * 0.3,
            baseX - leaf.size * 2.8, leaf.size * 0.8
        );
        ctx.strokeStyle = color.edge;
        ctx.lineWidth = Math.max(0.8, leaf.size * 0.35);
        ctx.lineCap = 'round';
        ctx.stroke();
    }

    class Leaf {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height - height;
            this.size = Math.random() * 3 + 1.5; 
            this.speedY = Math.random() * 0.8 + 0.3;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.35 + 0.35; // کمی شفاف‌تر ولی واضح‌تر
            this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
            this.angle = Math.random() * Math.PI * 2;
            this.spin = Math.random() * 0.015 - 0.0075;

            // چرخش سه‌بعدی
            this.spinY = Math.random() * 0.02 + 0.008;
            this.angleY = Math.random() * Math.PI * 2;

            this.shapeBias = 0.9 + Math.random() * 0.25;
            this.wavePhase = Math.random() * Math.PI * 2;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin((this.y + this.wavePhase) * 0.01) * 0.6;
            this.angle += this.spin;
            this.angleY += this.spinY;

            if (this.y > height + 40) {
                this.reset();
                this.y = -40;
            }
            if (this.x > width + 40) this.x = -40;
            if (this.x < -40) this.x = width + 40;
        }

        draw() {
            const scaleX = Math.cos(this.angleY);
            const absScaleX = Math.abs(scaleX) < 0.1
                ? (scaleX < 0 ? -0.1 : 0.1)
                : scaleX;

            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.scale(absScaleX * this.shapeBias, 1);
            ctx.globalAlpha = this.opacity;

            drawLeaf(ctx, this);

            ctx.restore();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Leaf());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    animate();
}