// الكود البرمجي الخاص بموقع Fast Food Bechar
document.addEventListener("DOMContentLoaded", () => {
    // المود باس الصحيح مخفي داخل الكود هنا بدلاً من الواجهة
    const correctPassword = "8584786839"; 
    
    // جلب العناصر من صفحة HTML
    const passwordInput = document.querySelector('input[type="password"]') || document.querySelector('#password-input');
    const verifyButton = document.querySelector('button') || document.querySelector('#verify-btn');
    
    if (verifyButton && passwordInput) {
        verifyButton.addEventListener("click", (e) => {
            e.preventDefault(); // منع الصفحة من إعادة التحميل العشوائي
            
            const userEnteredPassword = passwordInput.value.trim();
            
            if (userEnteredPassword === correctPassword) {
                alert("✅ تم التحقق بنجاح! يمكنك الآن إضافة المطعم.");
                // هنا يمكنك إضافة الأكواد التي تفتح نموذج إضافة المطعم
            } else if (userEnteredPassword === "") {
                alert("⚠️ الرجاء إدخال المود باس أولاً!");
            } else {
                alert("❌ المود باس غير صحيح! حاول مرة أخرى.");
                passwordInput.value = ""; // تفريغ الخانة لإعادة المحاولة
            }
        });
    }
});
