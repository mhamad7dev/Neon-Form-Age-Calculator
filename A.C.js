function showToast(msg) {
            const toast = document.getElementById('toast');
            const toastMsg = document.getElementById('toastMessage');
            toastMsg.innerText = msg;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4000);
        }

        function resetForm() {
            document.getElementById('inputDay').value = '';
            document.getElementById('inputMonth').value = '';
            document.getElementById('inputYear').value = '';
            document.getElementById('resultsContainer').classList.add('hidden');
            document.getElementById('toast').classList.remove('show');
        }

        function adjustNumber(id, amount, minimum, maximum) {
            const input = document.getElementById(id);
            const current = parseInt(input.value);
            let next;
            if (!Number.isInteger(current)) {
                next = amount > 0 ? minimum : maximum;
            } else {
                next = current + amount;
            }
            next = Math.max(minimum, Math.min(maximum, next));
            input.value = next;
            input.dispatchEvent(new Event('input', { bubbles: true }));
        }

        function calculateAge(e) {
            e.preventDefault();
            
            const day = parseInt(document.getElementById('inputDay').value);
            const month = parseInt(document.getElementById('inputMonth').value);
            const year = parseInt(document.getElementById('inputYear').value);

            if (!day || !month || !year) {
                showToast('يرجى تعبئة جميع الحقول (اليوم، الشهر، والسنة)!');
                return;
            }

            if (year < 1900 || year > new Date().getFullYear()) {
                showToast(`يرجى كتابة سنة ميلاد صحيحة بين 1900 و ${new Date().getFullYear()}`);
                return;
            }

            // Validate actual valid date (e.g. Feb 30th is invalid)
            const birthDate = new Date(year, month - 1, day);
            if (
                birthDate.getFullYear() !== year ||
                birthDate.getMonth() !== (month - 1) ||
                birthDate.getDate() !== day
            ) {
                showToast('التاريخ الذي أدخلته غير موجود في التقويم (مثل 31 فبراير)!');
                return;
            }

            const today = new Date();

            if (birthDate > today) {
                showToast('تاريخ الميلاد لا يمكن أن يكون في المستقبل!');
                return;
            }

            // 1. Calculate Exact Age (Years, Months, Days)
            let years = today.getFullYear() - birthDate.getFullYear();
            let months = today.getMonth() - birthDate.getMonth();
            let days = today.getDate() - birthDate.getDate();

            if (days < 0) {
                months--;
                // Get days in previous month
                const prevMonthDate = new Date(today.getFullYear(), today.getMonth(), 0);
                days += prevMonthDate.getDate();
            }

            if (months < 0) {
                years--;
                months += 12;
            }

            // 2. Animate and Display Core Results
            animateValue('resYears', 0, years, 800);
            animateValue('resMonths', 0, months, 800);
            animateValue('resDays', 0, days, 800);

            // 3. Day of the Week Born
            const daysOfWeekAr = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
            const bornDayName = daysOfWeekAr[birthDate.getDay()];
            document.getElementById('dayOfWeekText').innerText = `يوم ${bornDayName}`;

            // 4. Zodiac Sign Calculation
            const zodiac = getZodiacSign(day, month);
            document.getElementById('zodiacSignText').innerText = `البرج الفلكي: ${zodiac}`;

            // 5. Next Birthday Calculation
            let nextBday = new Date(today.getFullYear(), month - 1, day);
            if (today > nextBday) {
                nextBday.setFullYear(today.getFullYear() + 1);
            }
            
            const diffTime = Math.abs(nextBday - today);
            const diffDaysTotal = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            let nbMonths = Math.floor(diffDaysTotal / 30.4375);
            let nbDays = Math.floor(diffDaysTotal % 30.4375);
            
            document.getElementById('nextBirthdayText').innerText = `${nbMonths} شهر و ${nbDays} يوم`;
            const nextBdayDayName = daysOfWeekAr[nextBday.getDay()];
            document.getElementById('nextBirthdaySub').innerText = `سيكون في يوم ${nextBdayDayName}`;

            // 6. Additional Time Stats
            const totalTimeDiff = today - birthDate;
            const totalDaysVal = Math.floor(totalTimeDiff / (1000 * 60 * 60 * 24));
            const totalMonthsVal = (years * 12) + months;
            const totalWeeksVal = Math.floor(totalDaysVal / 7);
            const totalHoursVal = totalDaysVal * 24;

            document.getElementById('totalMonths').innerText = totalMonthsVal.toLocaleString('ar-EG');
            document.getElementById('totalWeeks').innerText = totalWeeksVal.toLocaleString('ar-EG');
            document.getElementById('totalDays').innerText = totalDaysVal.toLocaleString('ar-EG');
            document.getElementById('totalHours').innerText = totalHoursVal.toLocaleString('ar-EG');

            // Show results section
            document.getElementById('resultsContainer').classList.remove('hidden');
        }

        // Animated numbers for smooth counters
        function animateValue(id, start, end, duration) {
            const obj = document.getElementById(id);
            if (start === end) {
                obj.innerHTML = end;
                return;
            }
            let range = end - start;
            let current = start;
            let increment = end > start ? 1 : -1;
            let stepTime = Math.abs(Math.floor(duration / range));
            stepTime = Math.max(stepTime, 20); // Clamp minimum speed
            
            let timer = setInterval(function() {
                current += increment;
                obj.innerHTML = current;
                if (current == end) {
                    clearInterval(timer);
                }
            }, stepTime);
        }

        // Simple Zodiac Helper Function
        function getZodiacSign(day, month) {
            if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return "الدلو ♒";
            if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "الحوت ♓";
            if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "الحمل ♈";
            if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "الثور ♉";
            if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "الجوزاء ♊";
            if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "السرطان ♋";
            if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "الأسد ♌";
            if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "العذراء ♍";
            if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "الميزان ♎";
            if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "العقرب ♏";
            if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "القوس ♐";
            if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) return "الجديل ♑";
            return "--";
        }