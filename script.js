// إضافة وظائف بسيطة للأزرار
// يمكن إضافة المزيد من الوظائف حسب الحاجة

document.addEventListener('DOMContentLoaded', function() {
    var callBtn = document.querySelector('.call-btn');
    var whatsappBtn = document.querySelector('.whatsapp-btn');

    callBtn.addEventListener('click', function() {
        // يمكن إضافة تتبع أو رسالة ترحيب هنا
        console.log('تم الضغط على زر الاتصال');
    });

    whatsappBtn.addEventListener('click', function() {
        // يمكن إضافة تتبع أو رسالة ترحيب هنا
        console.log('تم الضغط على زر واتساب');
    });
});
