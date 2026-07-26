// js/main.js
document.addEventListener("DOMContentLoaded", function() {
    
    const studentForm = document.getElementById("student-form");
    const stepStudentInfo = document.getElementById("step-student-info");
    const stepHostelSelect = document.getElementById("step-hostel-select");
    const stepRoomSelect = document.getElementById("step-room-select");
    const stepBookingInfo = document.getElementById("step-booking-info");
    
    // Back Button element
    const btnBackToHostel = document.getElementById("btn-back-to-hostel");
    
    const hostelCards = document.querySelectorAll(".hostel-card");
    const roomCards = document.querySelectorAll(".room-card");
    
    const selectedHostelTitle = document.getElementById("selected-hostel-title");
    const displayHostelName = document.getElementById("display_hostel_name");
    const displayRoomNo = document.getElementById("display_room_no");
    const displayRoomFee = document.getElementById("display_room_fee");
    
    let chosenHostel = "";

    // ၁။ Student Info ဖြည့်ပြီး 'Next' နှိပ်လျှင် Hostel Select သို့ သွားမည် (Successful Message ပါဝင်ပြီး)
    if (studentForm) {
        studentForm.addEventListener("submit", function(e) {
            e.preventDefault();
            stepStudentInfo.classList.remove("active"); 
            stepHostelSelect.classList.add("active");    
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ၂။ Hostel ရွေးပြီးလျှင် နောက်ထပ် Step ဖြစ်သော Room Select သို့ သွားမည်
    hostelCards.forEach(card => {
        card.addEventListener("click", function() {
            hostelCards.forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            
            chosenHostel = card.getAttribute("data-hostel-name");
            
            selectedHostelTitle.textContent = chosenHostel;
            displayHostelName.value = chosenHostel;
            
            stepHostelSelect.classList.remove("active"); 
            stepRoomSelect.classList.add("active");
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // [အသစ်] ၃။ Back to Hostel Selection နှိပ်လျှင် အခန်းရွေးချယ်မှုမှ အဆောင်ရွေးချယ်မှုသို့ ပြန်သွားရန်
    if (btnBackToHostel) {
        btnBackToHostel.addEventListener("click", function() {
            // အခန်းပြထားတာနဲ့ အစိမ်းရောင် Box (ရှိခဲ့ရင်) ကိုပါ အရင်ဖျောက်မယ်
            stepRoomSelect.classList.remove("active");
            stepBookingInfo.classList.remove("active");
            
            // အခန်းရွေးထားတဲ့ Card အပြာရောင် Border တွေကိုပါ Reset ချပေးမယ်
            roomCards.forEach(c => c.classList.remove("selected"));
            
            // အဆောင်ရွေးတဲ့ အပိုင်းကို ပြန်ဖော်ပေးမယ်
            stepHostelSelect.classList.add("active");
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ၄။ Room ရွေးချယ်ပြီးလျှင် မူရင်းအစိမ်းရောင် Box ကို ပေါ်လာစေခြင်း
    roomCards.forEach(card => {
        const selectButton = card.querySelector(".btn-select-room");
        
        selectButton.addEventListener("click", function(e) {
            e.stopPropagation();
            
            roomCards.forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            
            const roomNo = card.getAttribute("data-room-no");
            const roomFee = card.getAttribute("data-room-fee");
            
            displayRoomNo.value = roomNo;
            displayRoomFee.value = roomFee;
            
            stepBookingInfo.classList.add("active");
            stepBookingInfo.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // ၅။ Booking Form Submit
    const finalBookingForm = document.getElementById("final-booking-form");
    if (finalBookingForm) {
            finalBookingForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const rawFee = displayRoomFee.value.replace(/[^0-9]/g, '');
            localStorage.setItem("pending_payment_amount", rawFee);
            window.location.href = "payments.html";
        });
    }
});