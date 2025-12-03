// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });
    }
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Handler
document.getElementById('serviceForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const emirate = formData.get('emirate');
    const service = formData.get('service');
    const description = formData.get('description');
    
    // Create WhatsApp message
    const message = `السلام عليكم، أرغب في طلب خدمة:
الاسم: ${name}
الهاتف: ${phone}
الإمارة: ${getEmirateArabicName(emirate)}
نوع الخدمة: ${getServiceArabicName(service)}
الوصف: ${description || 'لا يوجد وصف إضافي'}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/971588407511?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappURL, '_blank');
    
    // Show success message
    showNotification('تم إرسال طلبكم بنجاح! سيتم التواصل معكم قريباً', 'success');
    
    // Reset form
    this.reset();
});

// Helper functions for Arabic names
function getEmirateArabicName(emirate) {
    const emirateNames = {
        'dubai': 'دبي',
        'abudhabi': 'أبوظبي',
        'sharjah': 'الشارقة',
        'ajman': 'عجمان',
        'fujairah': 'الفجيرة',
        'rak': 'رأس الخيمة',
        'uaq': 'أم القيوين'
    };
    return emirateNames[emirate] || emirate;
}

function getServiceArabicName(service) {
    const serviceNames = {
        'winch': 'ونش السيارات',
        'repair': 'إصلاح السيارات',
        'maintenance': 'صيانة السيارات',
        'emergency': 'خدمات الطوارئ'
    };
    return serviceNames[service] || service;
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        backgroundColor: type === 'success' ? '#27ae60' : '#3498db',
        color: 'white',
        padding: '15px 20px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        zIndex: '10000',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        maxWidth: '400px',
        fontSize: '16px',
        fontWeight: '500'
    });
    
    // Style close button
    const closeBtn = notification.querySelector('.notification-close');
    Object.assign(closeBtn.style, {
        background: 'none',
        border: 'none',
        color: 'white',
        fontSize: '20px',
        cursor: 'pointer',
        padding: '0',
        lineHeight: '1'
    });
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Close button functionality
    closeBtn.addEventListener('click', () => notification.remove());
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.remove();
        }
    }, 5000);
}

// Phone Number Formatting
function formatPhoneNumber(input) {
    // Remove all non-digits
    let value = input.value.replace(/\D/g, '');
    
    // Format as UAE number
    if (value.length > 0) {
        if (value.startsWith('971')) {
            value = '+' + value;
        } else if (value.startsWith('0')) {
            value = '+971' + value.substring(1);
        } else if (value.length === 9) {
            value = '+971' + value;
        }
    }
    
    input.value = value;
}

// Add phone formatting to phone inputs
document.addEventListener('DOMContentLoaded', function() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('blur', () => formatPhoneNumber(input));
    });
});

// Scroll to Top Functionality
function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '↑';
    scrollBtn.title = 'العودة إلى الأعلى';
    
    Object.assign(scrollBtn.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '50px',
        height: '50px',
        backgroundColor: '#3498db',
        color: 'white',
        border: 'none',
        borderRadius: '50%',
        fontSize: '20px',
        cursor: 'pointer',
        opacity: '0',
        visibility: 'hidden',
        transition: 'all 0.3s ease',
        zIndex: '999',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
    });
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top functionality
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll to top button
document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// Loading Animation
function showLoading() {
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.innerHTML = `
        <div class="loader-spinner"></div>
        <p>جاري التحميل...</p>
    `;
    
    Object.assign(loader.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.8)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: '10000',
        color: 'white',
        fontSize: '18px'
    });
    
    // Add spinner styles
    const spinnerStyle = document.createElement('style');
    spinnerStyle.textContent = `
        .loader-spinner {
            width: 50px;
            height: 50px;
            border: 4px solid rgba(255,255,255,0.2);
            border-top: 4px solid #3498db;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 20px;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(spinnerStyle);
    document.body.appendChild(loader);
}

function hideLoading() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.remove();
    }
}

// Page Generation Functions
const uaeData = {
    emirates: {
        dubai: {
            name: 'دبي',
            areas: [
                'ديرة', 'بر دبي', 'جميرا', 'الخليج التجاري', 'مدينة دبي الطبية',
                'داون تاون دبي', 'دبي مارينا', 'جميرا بيتش ريزيدنس', 'النهضة',
                'الكرامة', 'أود ميثاء', 'البرشاء', 'الصفوح', 'أم سقيم',
                'الجداف', 'مدينة دبي للإنترنت', 'مدينة دبي للإعلام', 'موتور سيتي'
            ],
            services: [
                'ونش دبي', 'إصلاح السيارات دبي', 'صيانة السيارات دبي',
                'خدمات الطوارئ دبي', 'سحب السيارات دبي'
            ]
        },
        abudhabi: {
            name: 'أبوظبي',
            areas: [
                'أبوظبي', 'العين', 'الظفرة', 'جزيرة ياس', 'مدينة زايد',
                'الكورنيش', 'الخالدية', 'الزعفرانة', 'المقطع', 'شخبوط سيتي',
                'الريمان', 'الشهامة', 'بني ياس', 'المشرف', 'الخبيصي'
            ],
            services: [
                'ونش أبوظبي', 'إصلاح السيارات أبوظبي', 'صيانة السيارات أبوظبي',
                'خدمات الطوارئ أبوظبي', 'سحب السيارات أبوظبي'
            ]
        },
        sharjah: {
            name: 'الشارقة',
            areas: [
                'الشارقة', 'الذيد', 'كلباء', 'خورفكان', 'دبا الحصن',
                'النهدة', 'الطيبة', 'الرولة', 'السيوح', 'الرمرام',
                'المجاز', 'القاسمية', 'الغافية', 'الخالدية', 'السلامة'
            ],
            services: [
                'ونش الشارقة', 'إصلاح السيارات الشارقة', 'صيانة السيارات الشارقة',
                'خدمات الطوارئ الشارقة', 'سحب السيارات الشارقة'
            ]
        },
        ajman: {
            name: 'عجمان',
            areas: [
                'عجمان', 'الراشدية', 'الحميدية', 'الجرف', 'مصفوت',
                'النعيمية', 'الروضة', 'العالية', 'الزوراء'
            ],
            services: [
                'ونش عجمان', 'إصلاح السيارات عجمان', 'صيانة السيارات عجمان',
                'خدمات الطوارئ عجمان', 'سحب السيارات عجمان'
            ]
        },
        fujairah: {
            name: 'الفجيرة',
            areas: [
                'الفجيرة', 'دبا الفجيرة', 'البدية', 'قدفع', 'الحيل',
                'السكمكم', 'الطويين', 'مربح', 'القريا'
            ],
            services: [
                'ونش الفجيرة', 'إصلاح السيارات الفجيرة', 'صيانة السيارات الفجيرة',
                'خدمات الطوارئ الفجيرة', 'سحب السيارات الفجيرة'
            ]
        },
        rak: {
            name: 'رأس الخيمة',
            areas: [
                'رأس الخيمة', 'الرمس', 'الجزيرة الحمراء', 'الحمرانية',
                'النخيل', 'الظيت', 'الخران', 'معيريض'
            ],
            services: [
                'ونش رأس الخيمة', 'إصلاح السيارات رأس الخيمة', 'صيانة السيارات رأس الخيمة',
                'خدمات الطوارئ رأس الخيمة', 'سحب السيارات رأس الخيمة'
            ]
        },
        uaq: {
            name: 'أم القيوين',
            areas: [
                'أم القيوين', 'الراشد', 'فلج المعلا', 'السنية'
            ],
            services: [
                'ونش أم القيوين', 'إصلاح السيارات أم القيوين', 'صيانة السيارات أم القيوين',
                'خدمات الطوارئ أم القيوين', 'سحب السيارات أم القيوين'
            ]
        }
    }
};

// Generate page content for specific emirate/area/service
function generatePageContent(emirate, area = null, service = null) {
    const emirateData = uaeData.emirates[emirate];
    if (!emirateData) return null;
    
    let title, description, keywords, content;
    
    if (service && area) {
        // Service + Area specific page
        title = `${service} في ${area} - ${emirateData.name} | 0588407511`;
        description = `أفضل خدمات ${service} في ${area}، ${emirateData.name}. اتصل الآن 0588407511 للحصول على خدمة سريعة ومحترفة على مدار 24 ساعة`;
        keywords = `${service} ${area}, ${service} ${emirateData.name}, خدمات السيارات ${area}, طوارئ السيارات ${emirateData.name}`;
        
        content = `
            <h1>${service} في ${area} - ${emirateData.name}</h1>
            <p>نقدم أفضل خدمات ${service} في منطقة ${area} بإمارة ${emirateData.name}. فريقنا المتخصص متاح على مدار الساعة لتقديم خدمات عالية الجودة.</p>
            
            <h2>لماذا نحن الخيار الأفضل في ${area}؟</h2>
            <ul>
                <li>استجابة سريعة في جميع أنحاء ${area}</li>
                <li>فريق محترف ومدرب</li>
                <li>أسعار تنافسية</li>
                <li>خدمة على مدار 24 ساعة</li>
                <li>ضمان على جودة الخدمة</li>
            </ul>
            
            <h2>خدماتنا في ${area}</h2>
            <p>نوفر جميع أنواع خدمات السيارات في ${area} بما في ذلك:</p>
            ${emirateData.services.map(s => `<li>${s}</li>`).join('')}
            
            <h2>اتصل بنا الآن في ${area}</h2>
            <p>للحصول على خدمة فورية في ${area}، اتصل بنا على الرقم 0588407511 أو تواصل معنا عبر الواتساب.</p>
        `;
    } else if (area) {
        // Area specific page
        title = `خدمات السيارات في ${area} - ${emirateData.name} | 0588407511`;
        description = `خدمات شاملة للسيارات في ${area}، ${emirateData.name}. ونش، إصلاح، صيانة وخدمات طوارئ متاحة 24/7. اتصل الآن 0588407511`;
        keywords = `خدمات السيارات ${area}, ونش ${area}, إصلاح السيارات ${area}, ${emirateData.name}`;
        
        content = `
            <h1>خدمات السيارات في ${area} - ${emirateData.name}</h1>
            <p>منطقة ${area} في إمارة ${emirateData.name} تحتاج إلى خدمات سيارات موثوقة، ونحن هنا لتلبية جميع احتياجاتكم.</p>
            
            <h2>خدماتنا الشاملة في ${area}</h2>
            <div class="services-list">
                ${emirateData.services.map(service => `
                    <div class="service-item">
                        <h3>${service}</h3>
                        <p>خدمة محترفة ومتاحة على مدار الساعة في ${area}</p>
                    </div>
                `).join('')}
            </div>
            
            <h2>تغطية شاملة في ${area}</h2>
            <p>نغطي جميع الشوارع والأحياء في ${area} مع ضمان الوصول السريع إلى موقعكم.</p>
            
            <h2>اتصل بنا</h2>
            <p>📞 هاتف: <a href="tel:0588407511">0588407511</a></p>
            <p>💬 واتساب: <a href="https://wa.me/971588407511">0588407511</a></p>
        `;
    } else {
        // Emirate main page
        title = `خدمات السيارات في ${emirateData.name} | ونش وإصلاح | 0588407511`;
        description = `أفضل خدمات السيارات في إمارة ${emirateData.name}. ونش، إصلاح، صيانة وخدمات طوارئ في جميع المناطق. متاح 24/7 - اتصل 0588407511`;
        keywords = `خدمات السيارات ${emirateData.name}, ونش ${emirateData.name}, إصلاح السيارات ${emirateData.name}`;
        
        content = `
            <h1>خدمات السيارات في إمارة ${emirateData.name}</h1>
            <p>نقدم خدمات شاملة للسيارات في جميع أنحاء إمارة ${emirateData.name} مع فريق محترف متاح على مدار الساعة.</p>
            
            <h2>المناطق التي نغطيها في ${emirateData.name}</h2>
            <div class="areas-grid">
                ${emirateData.areas.map(area => `
                    <div class="area-card">
                        <h3><a href="${emirate}-${area.replace(/\s+/g, '-')}.html">${area}</a></h3>
                        <p>خدمات السيارات الشاملة في ${area}</p>
                    </div>
                `).join('')}
            </div>
            
            <h2>خدماتنا في ${emirateData.name}</h2>
            <div class="services-showcase">
                ${emirateData.services.map(service => `
                    <div class="service-showcase">
                        <h3>${service}</h3>
                        <p>متاح في جميع مناطق ${emirateData.name}</p>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    return { title, description, keywords, content };
}

// Analytics and tracking
function initAnalytics() {
    // Track phone calls
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', function() {
            console.log('Phone call initiated:', this.href);
            // Add analytics tracking code here
        });
    });
    
    // Track WhatsApp clicks
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', function() {
            console.log('WhatsApp click:', this.href);
            // Add analytics tracking code here
        });
    });
    
    // Track form submissions
    document.addEventListener('submit', function(e) {
        if (e.target.id === 'serviceForm') {
            console.log('Service form submitted');
            // Add analytics tracking code here
        }
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initAnalytics();
    
    // Add loading animation on page transitions
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.hostname === window.location.hostname) {
                showLoading();
                // Loading will be hidden when new page loads
            }
        });
    });
    
    // Hide loading animation
    window.addEventListener('load', hideLoading);
});

// Export functions for use in generated pages
window.CarServicesUAE = {
    generatePageContent,
    uaeData,
    showNotification,
    formatPhoneNumber,
    showLoading,
    hideLoading
};
