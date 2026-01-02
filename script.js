/**
 * CFI Pro - Executive CV Engine v2.0
 * Features: High-Impact Summary Refiner, Multi-Template, AR/EN, Dark Theme
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial State & Executive Demo Data
    let state = {
        personal: {
            name: "Alexander J. Sterling",
            job: "Chief Operations & Strategy Officer",
            email: "a.sterling@executive-leads.com",
            phone: "+44 20 7946 0012",
            location: "London | UAE | Singapore",
            summary: "Visionary Operations Executive with over 20 years of spearheading multi-billion dollar digital transformations. Expert in architecting resilient, high-scale ecosystems and leading global engineering divisions to deliver market-disrupting products. Proven track record in orchestrating strategic M&A technical due diligence and fostering cultures of high-performance innovation.",
            photo: "assets/placeholder-user.png"
        },
        experience: [
            { id: 1, company: "NexGen Global Systems", role: "Chief Operating Officer (COO)", duration: "2018 - Present", desc: "Orchestrating the technology roadmap for a $500M ARR enterprise. Implemented AI-driven automation reducing operational overhead by 40%. Leading a cross-continental team of 450+ professionals." },
            { id: 2, company: "Quantum Solutions", role: "VP of Engineering", duration: "2010 - 2018", desc: "Spearheaded the migration of legacy architecture to a microservices ecosystem, enabling 500% user growth. Directed the development of high-frequency trading platforms processing $10B daily." }
        ],
        education: [
            { id: 1, school: "Stanford University", degree: "Global Executive MBA", year: "2012" },
            { id: 2, school: "MIT", degree: "B.Sc. in Computer Science & Strategic Management", year: "2004" }
        ],
        skills: [
            { id: 1, name: "Strategic Digital Transformation", proficiency: 98 },
            { id: 2, name: "Executive Leadership & Board Governance", proficiency: 95 },
            { id: 3, name: "Cross-Functional P&L Management", proficiency: 92 }
        ],
        hobbies: [
            { id: 1, name: "Venture Capital Mentorship" },
            { id: 2, name: "Offshore Sailing" },
            { id: 3, name: "Philanthropic Orchestration" }
        ],
        documents: [
            { id: 1, name: "Board Portfolio 2024.pdf" },
            { id: 2, name: "Strategic Vision Case Study.link" }
        ],
        design: {
            theme: 'dark',
            lang: 'en',
            template: 'executive',
            primaryColor: '#6366f1',
            zoom: 100
        }
    };

    // 2. Localization
    const i18n = {
        en: {
            'nav.personal': 'Personal Info', 'nav.experience': 'Experience', 'nav.education': 'Education',
            'nav.skills': 'Expertise', 'nav.hobbies': 'Interests', 'nav.documents': 'Portfolio', 'nav.design': 'Executive Style'
        },
        ar: {
            'nav.personal': 'المعلومات الشخصية', 'nav.experience': 'الخبرة العملية', 'nav.education': 'المؤهلات العلمية',
            'nav.skills': 'الخبرات والمهارات', 'nav.hobbies': 'الهوايات والاهتمامات', 'nav.documents': 'المرفقات والملفات', 'nav.design': 'نمط التصميم'
        }
    };

    const translateUI = () => {
        const lang = state.design.lang;
        document.body.classList.toggle('rtl', lang === 'ar');
        document.getElementById('lang-toggle').textContent = lang === 'ar' ? 'English' : 'AR (عربي)';

        navBtns.forEach(btn => {
            const section = btn.getAttribute('data-section');
            btn.querySelector('span').textContent = i18n[lang][`nav.${section}`];
        });
    };

    // 3. Persistence
    const save = () => localStorage.setItem('cfi_pro_v2', JSON.stringify(state));
    const load = () => {
        const saved = localStorage.getItem('cfi_pro_v2');
        if (saved) state = JSON.parse(saved);
        initializeUI();
    };

    // 3. UI Selectors
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.form-section');
    const preview = document.getElementById('cv-preview');
    const zoomText = document.getElementById('zoom-level');

    // 4. Core Logic: Dynamic Item UI
    const createItemUI = (type, itemData) => {
        const template = document.getElementById('item-template');
        const clone = template.content.cloneNode(true);
        const itemDiv = clone.querySelector('.dynamic-item');
        const fieldsDiv = clone.querySelector('.item-fields');

        const config = {
            experience: ['company', 'role', 'duration', 'desc'],
            education: ['school', 'degree', 'year'],
            skills: ['name', 'proficiency'],
            hobbies: ['name'],
            documents: ['name']
        }[type];

        config.forEach(field => {
            const wrapper = document.createElement('div');
            wrapper.className = 'input-group' + (field === 'desc' ? ' full-width' : '');
            wrapper.innerHTML = `<label>${field}</label>`;

            let input;
            if (field === 'desc') {
                input = document.createElement('textarea');
                input.className = 'executive-textarea';
            } else {
                input = document.createElement('input');
                input.className = 'executive-input';
                if (field === 'proficiency') {
                    input.type = 'range';
                    input.min = 0; input.max = 100;
                } else {
                    input.type = 'text';
                }
            }

            input.value = itemData[field] || (field === 'proficiency' ? 80 : '');
            input.oninput = (e) => {
                itemData[field] = e.target.value;
                save(); renderPreview();
            };

            wrapper.appendChild(input);
            fieldsDiv.appendChild(wrapper);
        });

        itemDiv.querySelector('.delete-item').onclick = () => {
            state[type] = state[type].filter(i => i.id !== itemData.id);
            itemDiv.remove();
            save(); renderPreview();
        };

        return itemDiv;
    };

    // 5. Executive Summary Refiner
    const refineText = (text) => {
        if (!text) return text;
        const executiveMap = [
            { find: /experienced/gi, replace: 'Seasoned executive' },
            { find: /leadership/gi, replace: 'Strategic stewardship' },
            { find: /managed/gi, replace: 'Orchestrated and governed' },
            { find: /improved/gi, replace: 'Optimized and accelerated' },
            { find: /responsible for/gi, replace: 'Accountable for high-impact decision-making in' },
            { find: /helped/gi, replace: 'Catalyzed' },
            { find: /worked on/gi, replace: 'Spearheaded' },
        ];
        let refined = text;
        executiveMap.forEach(m => refined = refined.replace(m.find, m.replace));

        if (!refined.includes('20+ years') && !refined.includes('two decades')) {
            refined = "With over two decades of transformative leadership, " + refined.charAt(0).toLowerCase() + refined.slice(1);
        }
        return refined;
    };

    // 6. Rendering Logic
    const renderPreview = () => {
        const p = state.personal;
        const color = state.design.primaryColor;
        const lang = state.design.lang;
        const tpl = state.design.template;

        preview.className = `cv-document tpl-${tpl}`;

        let html = '';

        if (tpl === 'executive') {
            html = `
                <div class="header-flex">
                    <div class="render-header" style="border-left: 8px solid ${color}; padding-left: 20px;">
                        <h1>${p.name}</h1>
                        <h3 style="color: ${color}">${p.job}</h3>
                        <div class="preview-contact">
                            <span>${p.email}</span> | <span>${p.phone}</span> | <span>${p.location}</span>
                        </div>
                    </div>
                    <div class="preview-photo-wrap">
                        <img src="${p.photo}" alt="Profile">
                    </div>
                </div>
                
                <div class="preview-section">
                    <div class="preview-section-title">${lang === 'ar' ? 'الملخص التنفيذي' : 'Executive Profile'}</div>
                    <p>${p.summary}</p>
                </div>

                <div class="preview-section">
                    <div class="preview-section-title">${lang === 'ar' ? 'المسيرة المهنية' : 'Professional Milestones'}</div>
                    ${state.experience.map(exp => `
                        <div class="exp-item">
                            <div class="exp-row-1"><span>${exp.company}</span><span>${exp.duration}</span></div>
                            <div class="exp-role" style="color:${color}; font-weight:600; margin:5px 0;">${exp.role}</div>
                            <div class="exp-desc" style="font-size:13px; color:#555;">${exp.desc}</div>
                        </div>
                    `).join('')}
                </div>

                <div class="preview-section">
                    <div class="preview-section-title">${lang === 'ar' ? 'المؤهلات العلمية' : 'Academic & Professional Credentials'}</div>
                    ${state.education.map(edu => `
                        <div class="exp-item">
                            <div class="exp-row-1"><span>${edu.school}</span><span>${edu.year}</span></div>
                            <div class="exp-role" style="color:${color}; font-weight:600; margin:5px 0;">${edu.degree}</div>
                        </div>
                    `).join('')}
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
                    <div class="preview-section">
                        <div class="preview-section-title">${lang === 'ar' ? 'الكفاءات الأساسية' : 'Core Competencies'}</div>
                        ${state.skills.map(s => `
                            <div style="margin-bottom: 12px;">
                                <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:5px;">
                                    <span style="font-weight:600">${s.name}</span><span>${s.proficiency}%</span>
                                </div>
                                <div style="height:6.5px; background:#f1f5f9; border-radius:10px; overflow:hidden;">
                                    <div style="width:${s.proficiency}%; height:100%; background:${color}; border-radius:10px;"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="preview-section">
                        <div class="preview-section-title">${lang === 'ar' ? 'الاهتمامات الاستراتيجية' : 'Strategic Interests'}</div>
                        <div style="display:flex; flex-wrap:wrap; gap:8px;">
                            ${state.hobbies.map(h => `<span style="background:#f8fafc; border:1px solid #e2e8f0; padding:6px 14px; border-radius:20px; font-size:12px; font-weight:500;">${h.name}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `;
        } else if (tpl === 'modern') {
            html = `
                <div style="text-align:center; margin-bottom:40px;">
                    <div class="preview-photo-wrap" style="margin: 0 auto 20px; border-radius: 50%; width:100px; height:100px;">
                        <img src="${p.photo}" alt="Profile">
                    </div>
                    <h1 style="font-size:42px;">${p.name}</h1>
                    <h3 style="color:${color}; letter-spacing:2px;">${p.job}</h3>
                    <div style="margin-top:15px; font-size:13px; color:#666;">
                        ${p.email} | ${p.phone} | ${p.location}
                    </div>
                </div>
                <div class="preview-section">
                    <p style="text-align:center; font-style:italic; font-size:15px;">${p.summary}</p>
                </div>
                <div class="preview-section">
                    <div class="preview-section-title" style="text-align:center;">Experience</div>
                    ${state.experience.map(exp => `
                        <div style="margin-bottom:25px;">
                            <div style="display:flex; justify-content:space-between; font-weight:700;">
                                <span>${exp.role}</span><span>${exp.duration}</span>
                            </div>
                            <div style="color:${color}; font-size:14px; margin-bottom:8px;">${exp.company}</div>
                            <p style="font-size:13px;">${exp.desc}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        } else { // creative
            html = `
                <div style="display:grid; grid-template-columns: 250px 1fr; gap:40px; min-height:100%;">
                    <div style="background:#f8fafc; margin:-50px 0 -50px -50px; padding:50px; border-right:1px solid #eee;">
                         <div class="preview-photo-wrap" style="width:150px; height:150px; margin-bottom:30px;">
                            <img src="${p.photo}" alt="Profile">
                        </div>
                        <div class="preview-section">
                            <div class="preview-section-title">Contact</div>
                            <p style="font-size:12px;">${p.email}<br>${p.phone}<br>${p.location}</p>
                        </div>
                        <div class="preview-section">
                            <div class="preview-section-title">Skills</div>
                            ${state.skills.map(s => `<div style="font-size:12px; margin-bottom:5px;">${s.name}</div>`).join('')}
                        </div>
                    </div>
                    <div>
                        <h1 style="font-size:48px; margin-bottom:10px;">${p.name}</h1>
                        <h3 style="color:${color}; margin-bottom:30px;">${p.job}</h3>
                        <div class="preview-section">
                            <div class="preview-section-title">Profile</div>
                            <p>${p.summary}</p>
                        </div>
                        <div class="preview-section">
                            <div class="preview-section-title">Experience</div>
                            ${state.experience.map(exp => `
                                <div style="margin-bottom:20px;">
                                    <div style="font-weight:700;">${exp.company}</div>
                                    <div style="font-size:13px; color:${color}">${exp.role} | ${exp.duration}</div>
                                    <p style="font-size:12px;">${exp.desc}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        preview.innerHTML = html;
        document.getElementById('cv-photo-preview').src = p.photo;
    };

    // 7. Event Handlers
    const initializeUI = () => {
        // Nav switching
        navBtns.forEach(btn => {
            btn.onclick = () => {
                navBtns.forEach(b => b.classList.remove('active'));
                sections.forEach(s => s.classList.remove('active'));
                btn.classList.add('active');
                const targetId = `${btn.getAttribute('data-section')}-form`;
                document.getElementById(targetId).classList.add('active');

                // Update header
                document.getElementById('section-title').textContent = btn.querySelector('span').textContent;
            };
        });

        // Theme Toggle
        document.getElementById('theme-toggle').onclick = () => {
            state.design.theme = state.design.theme === 'dark' ? 'light' : 'dark';
            document.body.setAttribute('data-theme', state.design.theme);
            save();
        };

        // Language Toggle
        document.getElementById('lang-toggle').onclick = () => {
            state.design.lang = state.design.lang === 'en' ? 'ar' : 'en';
            translateUI();
            save();
        };

        // Personal Inputs
        ['full-name', 'job-title', 'email', 'phone', 'location', 'summary'].forEach(id => {
            const el = document.getElementById(id);
            const key = id === 'full-name' ? 'name' : id === 'job-title' ? 'job' : id;
            el.value = state.personal[key];
            el.oninput = (e) => {
                state.personal[key] = e.target.value;
                save(); renderPreview();
            };
        });

        // Add Items
        document.querySelectorAll('.add-item').forEach(btn => {
            btn.onclick = () => {
                const type = btn.getAttribute('data-type');
                const realType = type === 'hobby' ? 'hobbies' : type === 'skill' ? 'skills' : type;
                const newItem = { id: Date.now() };
                state[realType].push(newItem);
                const listEl = document.getElementById(`${realType}-list`);
                if (listEl) listEl.appendChild(createItemUI(realType, newItem));
                save(); renderPreview();
            };
        });

        // Populate lists
        ['experience', 'education', 'skills', 'hobbies', 'documents'].forEach(type => {
            const listEl = document.getElementById(`${type}-list`);
            if (listEl) {
                listEl.innerHTML = '';
                state[type].forEach(item => listEl.appendChild(createItemUI(type, item)));
            }
        });

        // Template Selection
        document.querySelectorAll('.tpl-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.tpl-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.design.template = btn.getAttribute('data-tpl');
                save(); renderPreview();
            };
        });

        // Color Selection
        document.querySelectorAll('.swatch').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.swatch').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.design.primaryColor = btn.getAttribute('data-color');
                save(); renderPreview();
            };
        });

        document.getElementById('custom-color').oninput = (e) => {
            state.design.primaryColor = e.target.value;
            save(); renderPreview();
        };

        // Refine Summary
        document.getElementById('refine-summary').onclick = () => {
            state.personal.summary = refineText(state.personal.summary);
            document.getElementById('summary').value = state.personal.summary;
            save(); renderPreview();
        };

        // Photo Upload
        document.getElementById('photo-dropzone').onclick = () => document.getElementById('photo-input').click();
        document.getElementById('photo-input').onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    state.personal.photo = ev.target.result;
                    save(); renderPreview();
                };
                reader.readAsDataURL(file);
            }
        };

        // Zoom & Print
        document.getElementById('zoom-in').onclick = () => { state.design.zoom += 10; updateZoom(); };
        document.getElementById('zoom-out').onclick = () => { state.design.zoom -= 10; updateZoom(); };
        document.getElementById('print-cv').onclick = () => window.print();
        document.getElementById('download-pdf').onclick = () => window.print();

        const updateZoom = () => {
            preview.style.transform = `scale(${state.design.zoom / 100})`;
            zoomText.textContent = `${state.design.zoom}% `;
            save();
        };

        document.body.setAttribute('data-theme', state.design.theme);
        translateUI();
        renderPreview();
        updateZoom();
    };

    load();
});
